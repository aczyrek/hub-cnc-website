// Idempotent project installer behind `npm run setup` (spec: .ai/specs/implemented/2026-12-12-setup-installer.md).
// Runs before dependencies exist, so it may only use Node built-ins.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  constants,
  copyFileSync,
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';

/** Directories and files that hold generated output, not build inputs (mirrors `.gitignore`). */
const IGNORED_DIRS = new Set([
  'node_modules',
  '.next',
  'coverage',
  'test-results',
  'playwright-report',
]);
const isIgnoredFile = (name) =>
  name === 'next-env.d.ts' || name === '.DS_Store' || name.endsWith('.tsbuildinfo');

/** @param {string} version e.g. `v24.14.1` or `24` */
export function parseMajor(version) {
  const major = Number.parseInt(version.trim().replace(/^v/, ''), 10);
  return Number.isNaN(major) ? 0 : major;
}

/** Written after a successful install; pnpm's own state files are not stable enough to compare. */
const INSTALL_STAMP = join('node_modules', '.hub-cnc-setup-install');

/** Hash of everything that decides what `pnpm install` produces. */
export function installInputsHash(root) {
  const files = [
    'package.json',
    'pnpm-lock.yaml',
    'pnpm-workspace.yaml',
    ...readdirSync(join(root, 'packages'))
      .sort()
      .map((name) => join('packages', name, 'package.json')),
  ];
  const hash = createHash('sha256');
  for (const file of files) {
    const path = join(root, file);
    hash.update(`${file}\0`);
    hash.update(existsSync(path) ? readFileSync(path) : '\0missing');
  }
  return hash.digest('hex');
}

export function isInstallFresh(root) {
  const stamp = join(root, INSTALL_STAMP);
  return existsSync(stamp) && readFileSync(stamp, 'utf8') === installInputsHash(root);
}

export function markInstalled(root) {
  writeFileSync(join(root, INSTALL_STAMP), installInputsHash(root));
}

/** Newest modification time (ms) of any file under `dir`, skipping generated directories. */
export function newestMtime(dir) {
  let newest = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) newest = Math.max(newest, newestMtime(path));
    } else if (entry.isFile() && !isIgnoredFile(entry.name)) {
      newest = Math.max(newest, statSync(path).mtimeMs);
    }
  }
  return newest;
}

/** The build is fresh when `BUILD_ID` is newer than every source, config and lockfile. */
export function isBuildFresh(root) {
  const buildId = join(root, 'packages', 'app', '.next', 'BUILD_ID');
  if (!existsSync(buildId)) return false;
  const newestInput = Math.max(
    newestMtime(join(root, 'packages')),
    statSync(join(root, 'package.json')).mtimeMs,
    statSync(join(root, 'pnpm-lock.yaml')).mtimeMs,
  );
  return statSync(buildId).mtimeMs > newestInput;
}

/** @param {string} text contents of a dotenv file */
export function parseEnvKeys(text) {
  const keys = [];
  for (const line of text.split(/\r?\n/)) {
    const match = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=/.exec(line);
    if (match?.[1]) keys.push(match[1]);
  }
  return keys;
}

/** Keys declared in `.env.example` but absent from `.env`; values are never returned. */
export function missingEnvKeys(exampleText, envText) {
  const present = new Set(parseEnvKeys(envText));
  return parseEnvKeys(exampleText).filter((key) => !present.has(key));
}

/**
 * Writes `pnpm` / `pnpm.cmd` shims forwarding to `corepack pnpm`, because root scripts such as
 * `build` call `pnpm` themselves and pnpm may not be on PATH yet (no `corepack enable`).
 */
export function createPnpmShim(dir) {
  writeFileSync(join(dir, 'pnpm'), '#!/bin/sh\nexec corepack pnpm "$@"\n', { mode: 0o755 });
  writeFileSync(join(dir, 'pnpm.cmd'), '@corepack pnpm %*\r\n');
}

/** Environment for pnpm: shim directory first on PATH (whatever its casing) and no corepack prompt. */
export function pnpmEnv(baseEnv, shimDir) {
  const pathKey = Object.keys(baseEnv).find((key) => key.toUpperCase() === 'PATH') ?? 'PATH';
  const path = baseEnv[pathKey];
  return {
    ...baseEnv,
    [pathKey]: path ? `${shimDir}${delimiter}${path}` : shimDir,
    COREPACK_ENABLE_DOWNLOAD_PROMPT: '0',
  };
}

/**
 * Runs `pnpm <args>` through corepack, so pnpm does not have to be on PATH yet.
 * @returns {number} the exit code (1 when the process could not start or was killed)
 */
export function runPnpm(args, cwd, spawn = spawnSync) {
  const shimDir = mkdtempSync(join(tmpdir(), 'hub-cnc-pnpm-'));
  try {
    createPnpmShim(shimDir);
    const result = spawn('corepack', ['pnpm', ...args], {
      cwd,
      stdio: 'inherit',
      shell: process.platform === 'win32',
      env: pnpmEnv(process.env, shimDir),
    });
    return result.status ?? 1;
  } finally {
    rmSync(shimDir, { recursive: true, force: true });
  }
}

/**
 * Prepares a fresh checkout and skips every step that is already done.
 * @param {{ root: string, force?: boolean, nodeVersion: string,
 *   exec?: (args: string[], cwd: string) => number, log?: (line: string) => void }} options
 * @returns {number} the process exit code
 */
export function runSetup({ root, force = false, nodeVersion, exec = runPnpm, log = console.log }) {
  const required = parseMajor(readFileSync(join(root, '.nvmrc'), 'utf8'));
  if (parseMajor(nodeVersion) < required) {
    log(`✖ Node: wymagany Node ${required} (.nvmrc), uruchomiono ${nodeVersion}`);
    return 1;
  }
  log(`✔ Node: ${nodeVersion}`);

  if (!force && isInstallFresh(root)) {
    log('↷ zależności: pominięto (lockfile i package.json bez zmian od ostatniej instalacji)');
  } else if (exec(['install', '--frozen-lockfile'], root) !== 0) {
    log('✖ zależności: pnpm install zakończył się błędem');
    return 1;
  } else {
    markInstalled(root);
    log('✔ zależności: zainstalowano');
  }

  const appDir = join(root, 'packages', 'app');
  const envPath = join(appDir, '.env');
  const examplePath = join(appDir, '.env.example');
  if (existsSync(envPath)) {
    const missing = missingEnvKeys(
      readFileSync(examplePath, 'utf8'),
      readFileSync(envPath, 'utf8'),
    );
    const note = missing.length > 0 ? `; brak kluczy z .env.example: ${missing.join(', ')}` : '';
    log(`↷ .env: pominięto (packages/app/.env istnieje${note})`);
  } else {
    // COPYFILE_EXCL: never overwrite a file that appeared in the meantime.
    copyFileSync(examplePath, envPath, constants.COPYFILE_EXCL);
    log('✔ .env: utworzono packages/app/.env z .env.example');
  }

  if (!force && isBuildFresh(root)) {
    log('↷ build: pominięto (packages/app/.next jest nowszy niż źródła)');
  } else if (exec(['build'], root) !== 0) {
    log('✖ build: pnpm build zakończył się błędem');
    return 1;
  } else {
    log('✔ build: zbudowano');
  }

  log(
    'Gotowe. Serwer deweloperski: pnpm dev (http://localhost:3000); bez pnpm w PATH: corepack enable',
  );
  return 0;
}
