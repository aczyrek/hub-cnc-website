import { describe, expect, it } from 'vitest';
import pl from '../../data/company/pl.json';
import { getCompany } from './queries';
import { companySchema } from './schema';

describe('companySchema', () => {
  it('accepts the Polish company content', () => {
    expect(companySchema.safeParse(pl).success).toBe(true);
  });

  it('rejects an invalid postal code', () => {
    const invalid = { ...pl, address: { ...pl.address, postalCode: '00000' } };
    expect(companySchema.safeParse(invalid).success).toBe(false);
  });

  it('rejects SEO description over 160 characters', () => {
    const invalid = { ...pl, seo: { ...pl.seo, description: 'a'.repeat(161) } };
    expect(companySchema.safeParse(invalid).success).toBe(false);
  });
});

describe('getCompany', () => {
  it('returns validated data for the default locale', () => {
    expect(getCompany('pl').name).toBe('HUB-CNC');
  });

  it('parses the content once and returns the cached object afterwards', () => {
    expect(getCompany('pl')).toBe(getCompany('pl'));
  });
});
