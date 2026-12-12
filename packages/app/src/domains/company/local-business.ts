import type { Company } from '@hub-cnc/content';
import type { LocalBusiness, WithContext } from 'schema-dts';

export function localBusiness(company: Company, url: string) {
  const { address, phone, email, openingHours } = company;
  const hours = openingHours?.flatMap(({ days, opens, closes }) =>
    days === 'Pon.–Pt.' ? [`Mo-Fr ${opens}-${closes}`] : [],
  );
  const data: WithContext<LocalBusiness> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': new URL('#business', url).href,
    name: company.name,
    url,
    ...(phone && { telephone: phone }),
    ...(email && { email }),
    ...(hours?.length && { openingHours: hours }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.city,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
  };
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}
