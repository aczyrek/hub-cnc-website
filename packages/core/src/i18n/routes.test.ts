import { describe, expect, it } from 'vitest';
import { LOCALES } from './config';
import { localizedPath, ROUTES } from './routes';

describe('ROUTES', () => {
  it('defines every route for every locale with a leading and trailing slash', () => {
    for (const [key, paths] of Object.entries(ROUTES)) {
      for (const locale of LOCALES) {
        const path = (paths as Record<string, string>)[locale];
        expect(path, `${key}.${locale}`).toMatch(/^\/(.*\/)?$/);
      }
    }
  });
});

describe('localizedPath', () => {
  it('returns the path for a static route', () => {
    expect(localizedPath('home', 'pl')).toBe('/');
  });

  it('fills and encodes params of a dynamic route', () => {
    expect(localizedPath('offerDetail', 'pl', { slug: 'toczenie-cnc' })).toBe(
      '/oferta/toczenie-cnc/',
    );
    expect(localizedPath('offerDetail', 'pl', { slug: 'a b' })).toBe('/oferta/a%20b/');
  });

  it('rejects a missing param', () => {
    expect(() => localizedPath('offerDetail', 'pl', { slug: '' })).toThrow(/slug/);
  });
});
