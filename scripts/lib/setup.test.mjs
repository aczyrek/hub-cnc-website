import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  installInputsHash,
  isBuildFresh,
  isInstallFresh,
  markInstalled,
  missingEnvKeys,
  newestMtime,
  parseEnvKeys,
  parseMajor,
  pnpmEnv,
  runPnpm,
  runSetup,
} from './setup.mjs';

let root = '';

function write(relativePath, content, mtimeSeconds = 1000) {
  const path = join(root, relativePath);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  utimesSync(path, mtimeSeconds, mtimeSeconds);
}

/** A minimal checkout: inputs at t=1000, nothing installed or built yet. */
function scaffold() {
  write('.nvmrc', '24\n');
  write('package.json', '{}');
  write('pnpm-lock.yaml', 'lock-v1');
  write('packages/app/.env.example', '# comment\nSITE_URL=\n');
  write('packages/app/src/page.tsx', 'page');
}

/** Seconds from now, so fake build output is newer than the `.env` the real code just wrote. */
const later = (seconds) => Date.now() / 1000 + seconds;

/** Simulates what `pnpm install` and `pnpm build` leave behind. */
function fakeExec(args) {
  if (args[0] === 'install') mkdirSync(join(root, 'node_modules'), { recursive: true });
  if (args[0] === 'build') write('packages/app/.next/BUILD_ID', 'id', later(60));
  return 0;
}

function setup(options = {}) {
  const lines = [];
  const exec = vi.fn(fakeExec);
  const code = runSetup({
    root,
    nodeVersion: 'v24.14.1',
    exec,
    log: (line) => lines.push(line),
    ...options,
  });
  return { code, lines, exec };
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'hub-cnc-setup-'));
  scaffold();
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe('parseMajor', () => {
  it('reads the major version with or without a leading v', () => {
    expect(parseMajor('v24.14.1')).toBe(24);
    expect(parseMajor('24\n')).toBe(24);
  });

  it('returns 0 for an unparsable version', () => {
    expect(parseMajor('lts')).toBe(0);
  });
});

describe('parseEnvKeys and missingEnvKeys', () => {
  it('ignores comments and blank lines and accepts export prefixes', () => {
    expect(parseEnvKeys('# A=1\n\nSITE_URL=x\r\nexport TOKEN = y\nnot a pair')).toEqual([
      'SITE_URL',
      'TOKEN',
    ]);
  });

  it('lists only the keys missing from .env', () => {
    expect(missingEnvKeys('A=\nB=\n', 'A=secret\n')).toEqual(['B']);
    expect(missingEnvKeys('A=\n', 'A=secret\n')).toEqual([]);
  });
});

describe('isInstallFresh', () => {
  it('is false before the first install', () => {
    expect(isInstallFresh(root)).toBe(false);
  });

  it('is true after markInstalled until an install input changes', () => {
    mkdirSync(join(root, 'node_modules'));
    markInstalled(root);
    expect(isInstallFresh(root)).toBe(true);
    write('packages/app/package.json', '{"dependencies":{}}');
    expect(isInstallFresh(root)).toBe(false);
  });

  it('hashes file names and contents, including missing files', () => {
    const before = installInputsHash(root);
    write('pnpm-workspace.yaml', 'packages: []');
    expect(installInputsHash(root)).not.toBe(before);
  });
});

describe('newestMtime and isBuildFresh', () => {
  it('skips generated directories, generated files and symlinks', () => {
    write('packages/app/node_modules/dep/index.js', 'x', 9000);
    write('packages/app/coverage/index.html', 'x', 9000);
    write('packages/app/next-env.d.ts', 'x', 9000);
    write('packages/app/tsconfig.tsbuildinfo', 'x', 9000);
    write('packages/app/.DS_Store', 'x', 9000);
    symlinkSync(join(root, 'package.json'), join(root, 'packages', 'link'));
    expect(newestMtime(join(root, 'packages'))).toBe(1000 * 1000);
  });

  it('is false without a build', () => {
    expect(isBuildFresh(root)).toBe(false);
  });

  it('is true only while BUILD_ID is newer than every input', () => {
    write('packages/app/.next/BUILD_ID', 'id', 3000);
    expect(isBuildFresh(root)).toBe(true);
    write('packages/app/src/page.tsx', 'changed', 4000);
    expect(isBuildFresh(root)).toBe(false);
  });

  it('treats a changed root lockfile as a stale build', () => {
    write('packages/app/.next/BUILD_ID', 'id', 3000);
    write('pnpm-lock.yaml', 'lock-v1', 4000);
    expect(isBuildFresh(root)).toBe(false);
  });
});

describe('pnpmEnv', () => {
  it('prepends the shim directory to PATH, keeping its casing', () => {
    expect(pnpmEnv({ Path: '/usr/bin' }, '/shim')).toEqual({
      Path: `/shim${delimiter}/usr/bin`,
      COREPACK_ENABLE_DOWNLOAD_PROMPT: '0',
    });
  });

  it('creates PATH when it is missing or empty', () => {
    expect(pnpmEnv({}, '/shim').PATH).toBe('/shim');
    expect(pnpmEnv({ PATH: '' }, '/shim').PATH).toBe('/shim');
  });
});

describe('runPnpm', () => {
  it('runs pnpm through corepack with a pnpm shim on PATH', () => {
    let shimDir = '';
    const spawn = vi.fn((_command, _args, options) => {
      shimDir = options.env.PATH.split(delimiter)[0];
      expect(readFileSync(join(shimDir, 'pnpm'), 'utf8')).toContain('exec corepack pnpm "$@"');
      expect(readFileSync(join(shimDir, 'pnpm.cmd'), 'utf8')).toContain('corepack pnpm %*');
      return { status: 0 };
    });
    expect(runPnpm(['build'], root, spawn)).toBe(0);
    expect(spawn).toHaveBeenCalledWith(
      'corepack',
      ['pnpm', 'build'],
      expect.objectContaining({
        cwd: root,
        stdio: 'inherit',
        env: expect.objectContaining({ COREPACK_ENABLE_DOWNLOAD_PROMPT: '0' }),
      }),
    );
    expect(existsSync(shimDir)).toBe(false);
  });

  it('reports failure when the process could not start', () => {
    expect(runPnpm(['build'], root, () => ({ status: null }))).toBe(1);
  });
});

describe('runSetup', () => {
  it('installs, creates .env and builds a fresh checkout', () => {
    const { code, lines, exec } = setup();
    expect(code).toBe(0);
    expect(exec.mock.calls.map(([args]) => args)).toEqual([
      ['install', '--frozen-lockfile'],
      ['build'],
    ]);
    expect(readFileSync(join(root, 'packages/app/.env'), 'utf8')).toBe('# comment\nSITE_URL=\n');
    expect(lines.at(-1)).toMatch(/^Gotowe/);
  });

  it('skips every step on a second run', () => {
    setup();
    const { code, lines, exec } = setup();
    expect(code).toBe(0);
    expect(exec).not.toHaveBeenCalled();
    expect(lines.filter((line) => line.startsWith('↷'))).toHaveLength(3);
  });

  it('never overwrites an existing .env, even with --force', () => {
    write('packages/app/.env', 'OTHER=secret\n');
    const { lines, exec } = setup({ force: true });
    expect(readFileSync(join(root, 'packages/app/.env'), 'utf8')).toBe('OTHER=secret\n');
    expect(lines).toContain(
      '↷ .env: pominięto (packages/app/.env istnieje; brak kluczy z .env.example: SITE_URL)',
    );
    expect(lines.join('\n')).not.toContain('secret');
    expect(exec).toHaveBeenCalledTimes(2);
  });

  it('rebuilds after a source change', () => {
    setup();
    write('packages/app/src/page.tsx', 'changed', later(120));
    const { exec } = setup();
    expect(exec.mock.calls.map(([args]) => args)).toEqual([['build']]);
  });

  it('stops on an unsupported Node version', () => {
    const { code, lines, exec } = setup({ nodeVersion: 'v22.1.0' });
    expect(code).toBe(1);
    expect(lines).toEqual(['✖ Node: wymagany Node 24 (.nvmrc), uruchomiono v22.1.0']);
    expect(exec).not.toHaveBeenCalled();
  });

  it('stops when pnpm install fails', () => {
    const { code, lines } = setup({ exec: () => 1 });
    expect(code).toBe(1);
    expect(lines.at(-1)).toBe('✖ zależności: pnpm install zakończył się błędem');
  });

  it('stops when the build fails', () => {
    const exec = (args) => (args[0] === 'build' ? 1 : fakeExec(args));
    const { code, lines } = setup({ exec });
    expect(code).toBe(1);
    expect(lines.at(-1)).toBe('✖ build: pnpm build zakończył się błędem');
  });
});
