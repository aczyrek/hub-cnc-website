import type { Offer } from '@hub-cnc/content';
import type { BreadcrumbList, Service, WithContext } from 'schema-dts';
import { serializeJsonLd } from '../../lib/json-ld';
import { businessId } from '../company/local-business';

export interface OfferJsonLdInput {
  offer: Offer;
  /** Absolute URLs of the home page, the catalog and this offer. */
  urls: { home: string; catalog: string; offer: string };
  /** Breadcrumb names of the home page and the catalog. */
  names: { home: string; catalog: string };
}

/** Service with the provider pointing to the LocalBusiness on the home page, plus breadcrumbs. */
export function offerJsonLd({ offer, urls, names }: OfferJsonLdInput): string {
  const service: WithContext<Service> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': new URL('#service', urls.offer).href,
    name: offer.title,
    description: offer.lead,
    url: urls.offer,
    provider: { '@id': businessId(urls.home) },
  };
  const breadcrumbs: WithContext<BreadcrumbList> = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: names.home, item: urls.home },
      { name: names.catalog, item: urls.catalog },
      { name: offer.title, item: urls.offer },
    ].map(({ name, item }, index) => ({
      '@type': 'ListItem' as const,
      position: index + 1,
      name,
      item,
    })),
  };
  return serializeJsonLd([service, breadcrumbs]);
}
