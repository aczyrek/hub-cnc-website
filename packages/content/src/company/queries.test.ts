import { describe, expect, it, vi } from 'vitest';
import { getCompany } from './queries';

// Only the postal code is invalid, so the error must name the file and the failing field.
vi.mock('../../data/company/pl.json', async (importOriginal) => {
  const original = await importOriginal<{ default: { address: object } }>();
  return {
    default: { ...original.default, address: { ...original.default.address, postalCode: 'x' } },
  };
});

describe('getCompany with invalid content', () => {
  it('throws an error naming the content file and the invalid field', () => {
    expect(() => getCompany('pl')).toThrow(/Invalid content: company\/pl\.json[\s\S]*postalCode/);
  });
});
