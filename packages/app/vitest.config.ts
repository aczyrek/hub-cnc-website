import { fileURLToPath } from 'node:url';
import { defineProject } from 'vitest/config';

export default defineProject({
  resolve: {
    // `server-only` throws outside a React Server Components bundle; tests run in plain Node.
    alias: { 'server-only': fileURLToPath(new URL('./test/server-only-stub.ts', import.meta.url)) },
  },
  test: {
    name: 'app',
    // Playwright specs in e2e/ are run by `playwright test`, not Vitest.
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
