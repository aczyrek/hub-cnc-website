import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import {
  bumpManifest,
  compareVersions,
  nextVersion,
  parseVersion,
  releaseChangelog,
} from './release.mjs';

test('bumps patch, minor and major from a release or a prerelease', () => {
  assert.equal(nextVersion('1.2.3', 'patch'), '1.2.4');
  assert.equal(nextVersion('1.2.3', 'minor'), '1.3.0');
  assert.equal(nextVersion('1.2.3', 'major'), '2.0.0');
  assert.equal(nextVersion('0.0.0', 'minor'), '0.1.0');
  assert.equal(nextVersion('1.2.3-rc.1', 'patch'), '1.2.4');
});

test('accepts a custom version only when it is valid semver and greater than the current one', () => {
  assert.equal(nextVersion('1.2.3', 'custom', 'v2.0.0-rc.1'), '2.0.0-rc.1');
  assert.equal(nextVersion('2.0.0-rc.1', 'custom', '2.0.0'), '2.0.0');
  assert.equal(nextVersion('1.2.3', 'custom', ' 1.10.0 '), '1.10.0');
  assert.throws(() => nextVersion('1.2.3', 'custom', ''), /not valid semver/);
  assert.throws(() => nextVersion('1.2.3', 'custom', '1.2'), /not valid semver/);
  assert.throws(() => nextVersion('1.2.3', 'custom', '1.2.3; rm -rf /'), /not valid semver/);
  assert.throws(() => nextVersion('1.2.3', 'custom', '01.2.4'), /not valid semver/);
  assert.throws(() => nextVersion('1.2.3', 'custom', '1.2.3'), /must be greater/);
  assert.throws(() => nextVersion('1.2.3', 'custom', '1.2.3-rc.1'), /must be greater/);
  assert.throws(() => nextVersion('1.2.3', 'custom', '1.0.0'), /must be greater/);
  assert.throws(() => nextVersion('1.2.3', 'bogus'), /Unknown bump/);
  assert.throws(() => nextVersion('1.2.3', 'patch', '2.0.0'), /choose "custom"/);
  assert.equal(nextVersion('1.2.3', 'patch', '  '), '1.2.4');
});

test('orders versions by semver precedence', () => {
  const ordered = [
    '1.0.0-alpha',
    '1.0.0-alpha.1',
    '1.0.0-alpha.beta',
    '1.0.0-beta',
    '1.0.0-beta.2',
    '1.0.0-beta.11',
    '1.0.0-rc.1',
    '1.0.0',
    '1.0.1',
    '1.1.0',
    '2.0.0',
  ].map((v) => parseVersion(v));
  for (let i = 1; i < ordered.length; i++) {
    assert.equal(compareVersions(ordered[i - 1], ordered[i]), -1);
    assert.equal(compareVersions(ordered[i], ordered[i - 1]), 1);
  }
});

test('bumps only the version field of a manifest', () => {
  const source = '{\n  "name": "@hub-cnc/ui",\n  "version": "0.0.0",\n  "private": true\n}\n';
  assert.equal(
    bumpManifest(source, '0.1.0'),
    '{\n  "name": "@hub-cnc/ui",\n  "version": "0.1.0",\n  "private": true\n}\n',
  );
  assert.throws(() => bumpManifest('{"name":"x"}', '0.1.0'), /no "version"/);
});

const CHANGELOG = `# Changelog

## [Unreleased]

### Added
- Release workflow.

## [0.1.0] - 2026-12-01

### Added
- First page.

[Unreleased]: https://github.com/acme/site/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/acme/site/releases/tag/v0.1.0
`;

test('moves the Unreleased entry under the new version and returns it as notes', () => {
  const { changelog, notes } = releaseChangelog(CHANGELOG, '0.2.0', '2026-12-12');
  assert.equal(notes, '### Added\n- Release workflow.\n');
  assert.equal(
    changelog,
    `# Changelog

## [Unreleased]

## [0.2.0] - 2026-12-12

### Added
- Release workflow.

## [0.1.0] - 2026-12-01

### Added
- First page.

[Unreleased]: https://github.com/acme/site/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/acme/site/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/acme/site/releases/tag/v0.1.0
`,
  );
});

test('links the first release to its tag', () => {
  const source =
    '# Changelog\n\n## [Unreleased]\n\n- Start.\n\n[Unreleased]: https://github.com/acme/site/commits/HEAD\n';
  const { changelog, notes } = releaseChangelog(source, '0.1.0', '2026-12-12');
  assert.equal(notes, '- Start.\n');
  assert.equal(
    changelog,
    '# Changelog\n\n## [Unreleased]\n\n## [0.1.0] - 2026-12-12\n\n- Start.\n\n' +
      '[Unreleased]: https://github.com/acme/site/compare/v0.1.0...HEAD\n' +
      '[0.1.0]: https://github.com/acme/site/releases/tag/v0.1.0\n',
  );
});

test('refuses a missing or empty Unreleased section and an already released version', () => {
  assert.throws(
    () => releaseChangelog('# Changelog\n', '0.1.0', '2026-12-12'),
    /no "## \[Unreleased\]"/,
  );
  assert.throws(
    () =>
      releaseChangelog('## [Unreleased]\n\n## [0.1.0] - 2026-12-01\n- x\n', '0.2.0', '2026-12-12'),
    /is empty/,
  );
  assert.throws(() => releaseChangelog(CHANGELOG, '0.1.0', '2026-12-12'), /already has a section/);
});

test('CLI bumps every workspace manifest, rewrites the changelog and writes notes and outputs', () => {
  const dir = mkdtempSync(join(tmpdir(), 'release-'));
  cpSync(new URL('./release.mjs', import.meta.url), join(dir, 'release.mjs'));
  const manifest = (name) => `{\n  "name": "${name}",\n  "version": "0.1.0"\n}\n`;
  writeFileSync(join(dir, 'package.json'), manifest('root'));
  for (const name of ['app', 'ui']) {
    mkdirSync(join(dir, 'packages', name), { recursive: true });
    writeFileSync(join(dir, 'packages', name, 'package.json'), manifest(name));
  }
  writeFileSync(join(dir, 'CHANGELOG.md'), CHANGELOG);
  const output = join(dir, 'github-output');
  writeFileSync(output, '');

  const run = (...args) =>
    execFileSync(process.execPath, ['release.mjs', ...args], {
      cwd: dir,
      encoding: 'utf8',
      env: { ...process.env, GITHUB_OUTPUT: output },
      stdio: 'pipe',
    });
  assert.equal(
    run(
      '--bump',
      'custom',
      '--version',
      '0.2.0-rc.1',
      '--date',
      '2026-12-12',
      '--notes-file',
      'n.md',
    ),
    '0.2.0-rc.1\n',
  );
  for (const file of ['package.json', 'packages/app/package.json', 'packages/ui/package.json']) {
    assert.equal(JSON.parse(readFileSync(join(dir, file), 'utf8')).version, '0.2.0-rc.1');
  }
  assert.match(
    readFileSync(join(dir, 'CHANGELOG.md'), 'utf8'),
    /^## \[0\.2\.0-rc\.1\] - 2026-12-12$/m,
  );
  assert.equal(readFileSync(join(dir, 'n.md'), 'utf8'), '### Added\n- Release workflow.\n');
  assert.equal(
    readFileSync(output, 'utf8'),
    'version=0.2.0-rc.1\ntag=v0.2.0-rc.1\nprerelease=true\n',
  );

  // The Unreleased section is now empty, so a second release fails without touching any file.
  assert.throws(() => run('--bump', 'patch'), /is empty/);
  assert.equal(JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')).version, '0.2.0-rc.1');
});
