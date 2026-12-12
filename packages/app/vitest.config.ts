import { defineProject } from 'vitest/config';

export default defineProject({
  test: {
    name: 'app',
    // Playwright specs in e2e/ are run by `playwright test`, not Vitest.
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
