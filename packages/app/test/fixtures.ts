import type { Company } from '@hub-cnc/content';

/** Company data distinct from the real content, so tests prove values come from props. */
export const companyFixture: Company = {
  name: 'Test CNC',
  legalName: 'Test CNC sp. z o.o.',
  tagline: 'Testowe frezowanie',
  description: 'Opis testowej firmy.',
  address: { street: 'ul. Testowa 2', postalCode: '12-345', city: 'Kraków', country: 'PL' },
  email: 'biuro@test.example',
  phone: '+48 12 345 67 89',
  openingHours: [
    { days: 'Pon.–Pt.', opens: '08:00', closes: '16:00' },
    { days: 'Sob.', opens: '09:00', closes: '13:00' },
  ],
  seo: {
    title: 'Test CNC',
    description: 'Opis testowej firmy, który ma wymaganą minimalną długość pięćdziesięciu znaków.',
  },
};
