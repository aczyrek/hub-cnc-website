import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    projects: ['packages/*', 'scripts'],
    coverage: {
      provider: 'v8',
      // All source code is measured, including files no test imports yet (AGENTS.md: 100% rule).
      include: ['packages/*/src/**/*.{ts,tsx}', 'scripts/lib/**/*.mjs'],
      exclude: ['**/*.test.{ts,tsx,mjs}', '**/*.d.ts'],
      reporter: ['text', 'html', 'json-summary'],
      thresholds: { lines: 100, branches: 100, functions: 100, statements: 100 },
    },
  },
});
