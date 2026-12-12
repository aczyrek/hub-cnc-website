// Entry point for `npm run setup` (or `pnpm run setup`; plain `pnpm setup` is a built-in pnpm command).
// Usage: npm run setup [-- --force]
import { fileURLToPath } from 'node:url';
import { runSetup } from './lib/setup.mjs';

process.exitCode = runSetup({
  root: fileURLToPath(new URL('..', import.meta.url)),
  force: process.argv.includes('--force'),
  nodeVersion: process.version,
});
