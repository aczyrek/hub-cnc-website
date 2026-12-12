import type { Company, Offer } from '@hub-cnc/content';
import type { Locale } from '@hub-cnc/core';
import { Container, Section } from '@hub-cnc/ui';
import { t } from '../../../i18n/t';
import { SafeMdx } from '../../../lib/mdx/SafeMdx';
import type { SafeBlock } from '../../../lib/mdx/safe-mdx';
import { PageTemplate } from '../../../views/PageTemplate';
import { OfferContact } from '../components/OfferContact';
import { OfferParameters } from '../components/OfferParameters';

export interface OfferDetailViewProps {
  offer: Offer;
  body: SafeBlock[];
  company: Company;
  locale: Locale;
}

export function OfferDetailView({ offer, body, company, locale }: OfferDetailViewProps) {
  const hasParameters = Boolean(offer.dimensions || offer.tolerances || offer.series);
  return (
    <PageTemplate title={offer.title} lead={offer.lead}>
      <Section id="zakres" title={t(locale, 'offer.scope')}>
        <ul className="list-disc pl-6">
          {offer.scope.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
      <Section id="materialy" title={t(locale, 'offer.materials')}>
        <ul className="list-disc pl-6">
          {offer.materials.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
      {hasParameters && (
        <Section id="parametry" title={t(locale, 'offer.parameters')}>
          <OfferParameters offer={offer} locale={locale} />
          <p className="mt-4 text-sm">{t(locale, 'offer.parametersNote')}</p>
        </Section>
      )}
      <Container className="pt-8">
        <div className="max-w-2xl leading-7 text-muted">
          <SafeMdx blocks={body} />
        </div>
      </Container>
      <Section id="kontakt" title={t(locale, 'offer.contact')}>
        <OfferContact company={company} locale={locale} />
      </Section>
    </PageTemplate>
  );
}
