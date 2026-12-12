import { getCompany, getPage, listOffers } from '@hub-cnc/content';
import { buildMetadata, DEFAULT_LOCALE as locale, localizedPath } from '@hub-cnc/core';
import { OfferListView } from '../../domains/offer/views/OfferListView';
import { env } from '../../env';

export function generateMetadata() {
  return buildMetadata({
    seo: getPage('offer', locale).seo,
    siteUrl: env.SITE_URL,
    path: localizedPath('offer', locale),
    siteName: getCompany(locale).name,
    locale: 'pl_PL',
  });
}

export default function OfferPage() {
  return (
    <OfferListView page={getPage('offer', locale)} offers={listOffers(locale)} locale={locale} />
  );
}
