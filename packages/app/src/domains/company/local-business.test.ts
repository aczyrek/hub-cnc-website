import { getCompany } from '@hub-cnc/content';
import { expect, it, vi } from 'vitest';
import { localBusiness } from './local-business';

vi.mock('server-only', () => ({}));

it('escapes script boundaries and emits only recognized hours', () => {
  const name = '</script><script>';
  const json = localBusiness(
    {
      ...getCompany('pl'),
      name,
      openingHours: ['Pon.–Pt.', 'inne'].map((days) => ({ days, opens: '07:00', closes: '15:00' })),
    },
    'https://example.org/',
  );
  expect(json).not.toContain('<');
  expect(JSON.parse(json)).toMatchObject({ name, openingHours: ['Mo-Fr 07:00-15:00'] });
});
