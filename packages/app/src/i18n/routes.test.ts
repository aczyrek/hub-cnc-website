import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LOCALES, ROUTES } from '@hub-cnc/core';
import { describe, expect, it } from 'vitest';

const appDir = fileURLToPath(new URL('../app', import.meta.url));

describe('ROUTES', () => {
  it('has a page file for every route key and locale', () => {
    for (const [key, paths] of Object.entries(ROUTES)) {
      for (const locale of LOCALES) {
        const path = (paths as Record<string, string>)[locale] ?? '';
        const pageFile = `${appDir}${path}page.tsx`;
        expect(existsSync(pageFile), `${key}.${locale} → ${pageFile}`).toBe(true);
      }
    }
  });
});
