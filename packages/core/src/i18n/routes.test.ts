import { describe, expect, it } from 'vitest';
import { LOCALES } from './config';
import { fillPathParams, localizedPath, ROUTES } from './routes';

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
});

describe('fillPathParams', () => {
  it('returns a path without params unchanged', () => {
    expect(fillPathParams('/oferta/')).toBe('/oferta/');
  });

  it('replaces every param with its URL-encoded value', () => {
    expect(
      fillPathParams('/realizacje/[slug]/[part]/', { slug: 'wał napędowy', part: 'a/b' }),
    ).toBe('/realizacje/wa%C5%82%20nap%C4%99dowy/a%2Fb/');
  });

  it('throws when a param is missing', () => {
    expect(() => fillPathParams('/realizacje/[slug]/')).toThrow(
      'Missing route param "slug" in path "/realizacje/[slug]/"',
    );
  });

  it('throws when a param is empty', () => {
    expect(() => fillPathParams('/realizacje/[slug]/', { slug: '' })).toThrow(
      'Missing route param "slug"',
    );
  });
});
