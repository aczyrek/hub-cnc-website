// Prepares a release: computes the next version, bumps every workspace package.json and moves the
// CHANGELOG.md [Unreleased] section under the new version. Used by .github/workflows/release.yml.
//
//   node scripts/release.mjs --bump patch|minor|major|custom [--version 1.2.3] [--notes-file notes.md]
//
// Prints the new version. Tagging, pushing and publishing the GitHub Release are left to the workflow.
import { appendFileSync, globSync, readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

const SEMVER =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-z-][\da-z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-z-][\da-z-]*))*))?$/i;

// Must match the `packages` globs in pnpm-workspace.yaml (plus the root manifest).
export const MANIFEST_GLOBS = ['package.json', 'packages/*/package.json'];

export function parseVersion(input) {
  const match = SEMVER.exec(input.trim().replace(/^v/, ''));
  if (!match) return null;
  const [, major, minor, patch, prerelease] = match;
  return {
    major: Number(major),
    minor: Number(minor),
    patch: Number(patch),
    prerelease: prerelease ? prerelease.split('.') : [],
  };
}

export function formatVersion({ major, minor, patch, prerelease }) {
  const core = `${major}.${minor}.${patch}`;
  return prerelease.length > 0 ? `${core}-${prerelease.join('.')}` : core;
}

// Semantic Versioning 2.0.0 precedence (section 11).
export function compareVersions(a, b) {
  for (const key of ['major', 'minor', 'patch']) {
    if (a[key] !== b[key]) return a[key] < b[key] ? -1 : 1;
  }
  if (a.prerelease.length === 0 || b.prerelease.length === 0) {
    // A release outranks its prereleases.
    return Math.sign(b.prerelease.length - a.prerelease.length);
  }
  for (let i = 0; i < Math.min(a.prerelease.length, b.prerelease.length); i++) {
    const [x, y] = [a.prerelease[i], b.prerelease[i]];
    if (x === y) continue;
    const [xNum, yNum] = [/^\d+$/.test(x), /^\d+$/.test(y)];
    if (xNum && yNum) return Number(x) < Number(y) ? -1 : 1;
    if (xNum !== yNum) return xNum ? -1 : 1;
    return x < y ? -1 : 1;
  }
  return Math.sign(a.prerelease.length - b.prerelease.length);
}

export function nextVersion(current, bump, custom = '') {
  const from = parseVersion(current);
  if (!from) throw new Error(`Current version "${current}" is not valid semver.`);
  // A typed version with another bump is almost certainly a mistake; never ignore it silently.
  if (bump !== 'custom' && custom.trim() !== '') {
    throw new Error(
      `Version "${custom}" was given with bump "${bump}"; choose "custom" to use it.`,
    );
  }
  let to;
  if (bump === 'major') to = { major: from.major + 1, minor: 0, patch: 0, prerelease: [] };
  else if (bump === 'minor')
    to = { major: from.major, minor: from.minor + 1, patch: 0, prerelease: [] };
  else if (bump === 'patch') to = { ...from, patch: from.patch + 1, prerelease: [] };
  else if (bump === 'custom') {
    to = parseVersion(custom);
    if (!to)
      throw new Error(
        `Version "${custom}" is not valid semver (expected e.g. 1.2.3 or 1.2.3-rc.1).`,
      );
  } else throw new Error(`Unknown bump "${bump}" (expected patch, minor, major or custom).`);
  if (compareVersions(to, from) <= 0) {
    throw new Error(`Version ${formatVersion(to)} must be greater than ${current}.`);
  }
  return formatVersion(to);
}

export function bumpManifest(source, version) {
  const manifest = JSON.parse(source);
  if (typeof manifest.version !== 'string') throw new Error('package.json has no "version" field.');
  manifest.version = version;
  return `${JSON.stringify(manifest, null, 2)}\n`;
}

// Moves the [Unreleased] section under `## [version] - date` and returns it as release notes.
// Keep a Changelog link references ([Unreleased]: https://github.com/o/r/...) are updated too.
export function releaseChangelog(source, version, date) {
  const heading = /^## \[Unreleased\][^\n]*\n/im.exec(source);
  if (!heading) throw new Error('CHANGELOG.md has no "## [Unreleased]" section.');
  const bodyStart = heading.index + heading[0].length;
  const next = /^## |^\[[^\]]+\]:/m.exec(source.slice(bodyStart));
  const bodyEnd = next ? bodyStart + next.index : source.length;
  const notes = source.slice(bodyStart, bodyEnd).trim();
  if (notes === '') {
    throw new Error(
      'The [Unreleased] section of CHANGELOG.md is empty; describe the release first.',
    );
  }
  if (new RegExp(`^## \\[${version.replaceAll('.', '\\.')}\\]`, 'm').test(source)) {
    throw new Error(`CHANGELOG.md already has a section for ${version}.`);
  }
  let changelog = `${source.slice(0, bodyStart)}\n## [${version}] - ${date}\n\n${notes}\n\n${source.slice(bodyEnd)}`;

  const link = /^\[Unreleased\]:\s*(https:\/\/github\.com\/[^/\s]+\/[^/\s]+)\/\S*$/im.exec(
    changelog,
  );
  if (link) {
    const repo = link[1];
    const previous = /^## \[(\d[^\]]*)\]/m.exec(source.slice(bodyEnd))?.[1];
    const versionLink = previous
      ? `${repo}/compare/v${previous}...v${version}`
      : `${repo}/releases/tag/v${version}`;
    changelog = changelog.replace(
      link[0],
      `[Unreleased]: ${repo}/compare/v${version}...HEAD\n[${version}]: ${versionLink}`,
    );
  }
  return { changelog: changelog.replace(/\n{3,}/g, '\n\n'), notes: `${notes}\n` };
}

function main() {
  const { values } = parseArgs({
    options: {
      bump: { type: 'string' },
      version: { type: 'string', default: '' },
      date: { type: 'string', default: new Date().toISOString().slice(0, 10) },
      'notes-file': { type: 'string' },
    },
  });
  const rootManifest = JSON.parse(readFileSync('package.json', 'utf8'));
  const version = nextVersion(rootManifest.version, values.bump ?? '', values.version);

  const { changelog, notes } = releaseChangelog(
    readFileSync('CHANGELOG.md', 'utf8'),
    version,
    values.date,
  );
  for (const file of globSync(MANIFEST_GLOBS)) {
    writeFileSync(file, bumpManifest(readFileSync(file, 'utf8'), version));
  }
  writeFileSync('CHANGELOG.md', changelog);
  if (values['notes-file']) writeFileSync(values['notes-file'], notes);

  if (process.env.GITHUB_OUTPUT) {
    const prerelease = (parseVersion(version)?.prerelease.length ?? 0) > 0;
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      `version=${version}\ntag=v${version}\nprerelease=${prerelease}\n`,
    );
  }
  console.log(version);
}

if (import.meta.main) {
  try {
    main();
  } catch (error) {
    console.error(`release: ${error instanceof Error ? error.message : error}`);
    process.exit(1);
  }
}
