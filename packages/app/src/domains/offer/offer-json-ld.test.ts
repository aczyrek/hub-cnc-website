import type { Offer } from '@hub-cnc/content';
import { expect, it } from 'vitest';
import { offerJsonLd } from './offer-json-ld';

const offer = {
  title: 'Toczenie </script>',
  lead: 'Części obrotowe.',
} as Offer;

it('links the service to the home LocalBusiness and lists breadcrumbs', () => {
  const json = offerJsonLd({
    offer,
    urls: {
      home: 'https://example.org/',
      catalog: 'https://example.org/oferta/',
      offer: 'https://example.org/uslugi/toczenie-cnc/',
    },
    names: { home: 'Strona główna', catalog: 'Oferta' },
  });
  expect(json).not.toContain('<');
  const [service, breadcrumbs] = JSON.parse(json);
  expect(service).toMatchObject({
    '@type': 'Service',
    name: offer.title,
    provider: { '@id': 'https://example.org/#business' },
  });
  expect(breadcrumbs.itemListElement.map((item: { item: string }) => item.item)).toEqual([
    'https://example.org/',
    'https://example.org/oferta/',
    'https://example.org/uslugi/toczenie-cnc/',
  ]);
});
