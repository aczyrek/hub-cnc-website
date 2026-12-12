import type { Company } from '@hub-cnc/content';
import type { LocalBusiness, WithContext } from 'schema-dts';
import { serializeJsonLd } from '../../lib/json-ld';

/** Stable @id of the business, referenced by other pages (e.g. Service.provider). */
export function businessId(homeUrl: string): string {
  return new URL('#business', homeUrl).href;
}

export function localBusiness(company: Company, url: string) {
  const { address, phone, email, openingHours } = company;
  const hours = openingHours?.flatMap(({ days, opens, closes }) =>
    days === 'Pon.–Pt.' ? [`Mo-Fr ${opens}-${closes}`] : [],
  );
  const data: WithContext<LocalBusiness> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': businessId(url),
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
  return serializeJsonLd(data);
}
