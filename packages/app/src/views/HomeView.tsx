import type { Company, Offer } from '@hub-cnc/content';
import { type Locale, localizedPath } from '@hub-cnc/core';
import { PageIntro, Section } from '@hub-cnc/ui';
import Link from 'next/link';
import { CompanyDirectContact } from '../domains/company/components/CompanyDirectContact';
import { OfferCard } from '../domains/offer/components/OfferCard';
import { OfferFacts } from '../domains/offer/components/OfferFacts';
import { homeFacts } from '../domains/offer/offer-format';
import { t } from '../i18n/t';

/** Project card data from E03; the home page receives it once the credibility epic ships. */
export interface HomeProject {
  id: string;
  title: string;
  summary: string;
}

export interface HomeViewProps {
  company: Company;
  offers: Offer[];
  locale: Locale;
  /** E03 projects; an empty gallery is omitted, at most six cards are shown. */
  projects?: HomeProject[];
  /** E04 quote form URL; omitted until the inquiry route is published. */
  inquiryHref?: string;
}

const LINK_CLASS =
  'inline-block min-h-touch min-w-touch py-2 font-semibold text-action-primary underline underline-offset-4';

export function HomeView({ company, offers, locale, projects = [], inquiryHref }: HomeViewProps) {
  const facts = homeFacts(offers, locale);
  return (
    <>
      <PageIntro variant="home" title={company.tagline} lead={company.description} />
      <Section id="services" title={t(locale, 'home.services')}>
        <p>{t(locale, 'home.servicesLead')}</p>
        <ul className="mt-6 grid gap-6">
          {offers.map((offer) => (
            <li key={offer.id}>
              <OfferCard
                offer={offer}
                headingLevel={3}
                href={localizedPath('offerDetail', locale, { slug: offer.slug })}
              />
            </li>
          ))}
        </ul>
        <Link className={`mt-4 ${LINK_CLASS}`} href={localizedPath('offer', locale)}>
          {t(locale, 'home.offerLink')}
        </Link>
      </Section>
      {facts.length > 0 && (
        <Section id="facts" title={t(locale, 'home.facts')}>
          <OfferFacts facts={facts} />
          <p className="mt-4 text-sm">{t(locale, 'offer.parametersNote')}</p>
        </Section>
      )}
      {projects.length > 0 && (
        <Section id="projects" title={t(locale, 'home.projects')}>
          <ul className="grid gap-6">
            {projects.slice(0, 6).map((project) => (
              <li key={project.id} className="border border-border-default p-6">
                <h3 className="text-xl font-semibold text-text-primary">{project.title}</h3>
                <p className="mt-3">{project.summary}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section id="contact" title={t(locale, 'home.contact')}>
        <CompanyDirectContact
          company={company}
          lead={t(locale, 'home.contactLead')}
          note={t(locale, 'contact.footerNote')}
          pending={t(locale, 'contact.pending')}
          {...(inquiryHref && {
            action: (
              <Link className={LINK_CLASS} href={inquiryHref}>
                {t(locale, 'home.inquiry')}
              </Link>
            ),
          })}
        />
      </Section>
    </>
  );
}
