import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, isLocale, LOCALES } from './config';

describe('isLocale', () => {
  it('accepts every supported locale', () => {
    for (const locale of LOCALES) {
      expect(isLocale(locale)).toBe(true);
    }
  });

  it('rejects an unsupported locale', () => {
    expect(isLocale('de')).toBe(false);
  });
});

describe('DEFAULT_LOCALE', () => {
  it('is one of the supported locales', () => {
    expect(LOCALES).toContain(DEFAULT_LOCALE);
  });
});
