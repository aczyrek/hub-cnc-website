import type { Offer, Page } from '@hub-cnc/content';
import { type Locale, localizedPath } from '@hub-cnc/core';
import { Container } from '@hub-cnc/ui';
import { PageTemplate } from '../../../views/PageTemplate';
import { OfferCard } from '../components/OfferCard';

export function OfferListView({
  page,
  offers,
  locale,
}: {
  page: Page;
  offers: Offer[];
  locale: Locale;
}) {
  return (
    <PageTemplate title={page.title} lead={page.lead}>
      <Container className="pt-8 sm:pt-18">
        <ul className="grid gap-6 sm:grid-cols-2">
          {offers.map((offer) => (
            <li key={offer.id}>
              <OfferCard
                offer={offer}
                href={localizedPath('offerDetail', locale, { slug: offer.slug })}
              />
            </li>
          ))}
        </ul>
      </Container>
    </PageTemplate>
  );
}
