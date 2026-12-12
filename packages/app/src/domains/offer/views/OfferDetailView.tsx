import type { Company, Offer, Site } from '@hub-cnc/content';
import { type Locale, localizedPath } from '@hub-cnc/core';
import {
  buttonClasses,
  Container,
  DataTable,
  MaterialChip,
  PictureSlot,
  StickyMobileCta,
} from '@hub-cnc/ui';
import { t } from '../../../i18n/t';
import { SafeMdx } from '../../../lib/mdx/SafeMdx';
import type { SafeBlock } from '../../../lib/mdx/safe-mdx';
import { offerFacts } from '../offer-format';
export interface OfferDetailViewProps {
  offer: Offer;
  body: SafeBlock[];
  company: Company;
  locale: Locale;
  site: Site;
}
const heading = 'mb-5 text-heading-mobile font-semibold tracking-title sm:text-heading-small';
const link = 'inline-flex min-h-touch min-w-touch items-center underline';
export function OfferDetailView({ offer, body, company, locale, site }: OfferDetailViewProps) {
  const facts = offerFacts(offer, locale);
  const cta = { label: t(locale, 'home.inquiry'), href: localizedPath('inquiry', locale) };
  return (
    <>
      <Container className="pt-4">
        <nav
          aria-label={t(locale, 'offer.breadcrumbs')}
          className="flex flex-wrap items-center gap-2 text-sm text-text-muted"
        >
          <a className={link} href={localizedPath('home', locale)}>
            {t(locale, 'nav.home')}
          </a>{' '}
          /
          <a className={link} href={localizedPath('offer', locale)}>
            {t(locale, 'home.services')}
          </a>{' '}
          / <span aria-current="page">{offer.title}</span>
        </nav>
        <div className="grid items-center gap-8 pt-6 pb-8 md:grid-cols-2 lg:gap-14 lg:pt-12 lg:pb-18">
          <div className="grid gap-6">
            {offer.draft && (
              <p className="font-mono text-status-error">{t(locale, 'offer.draft')}</p>
            )}
            <h1 className="text-title-mobile leading-mobile font-bold tracking-title lg:text-title lg:leading-title">
              {offer.title}
            </h1>
            <p className="text-lead text-text-secondary">{offer.lead}</p>
            <ul aria-label={t(locale, 'offer.scope')} className="grid gap-3 text-body">
              {offer.scope.map((item) => (
                <li className="flex gap-3" key={item}>
                  <span aria-hidden="true" className="text-action-primary">
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-4">
              <a className={buttonClasses('primary', 'large')} href={cta.href}>
                {offer.id === 'turning' ? t(locale, 'offer.turningCta') : cta.label}
              </a>
              {company.phone ? (
                <a className={link} href={`tel:${company.phone.replace(/\s/g, '')}`}>
                  {company.phone}
                </a>
              ) : (
                <span className="text-sm text-text-muted">
                  {t(locale, 'offer.call')}: {site.missing}
                </span>
              )}
              {company.email && (
                <a href={`mailto:${company.email}`} className={link}>
                  {company.email}
                </a>
              )}
            </div>
          </div>
          <PictureSlot label={`${t(locale, 'offer.picture')}: ${offer.title} · ${company.name}`} />
        </div>
      </Container>
      {facts.length > 0 && (
        <section className="bg-surface-subtle">
          <Container className="grid gap-6 py-8 sm:py-18 lg:grid-cols-3 lg:gap-12">
            <div>
              <h2 className={heading}>{t(locale, 'offer.parameters')}</h2>
              <p className="text-text-secondary">{t(locale, 'offer.parametersNote')}</p>
            </div>
            <div className="min-w-0 border border-border-default lg:col-span-2">
              <DataTable
                caption={t(locale, 'offer.parameters')}
                columns={[t(locale, 'offer.parameter'), t(locale, 'offer.value')]}
                rows={facts.map((f) => ({
                  label: f.term,
                  cells: [
                    <span key={f.term}>
                      {f.value}
                      {f.note && (
                        <span className="mt-1 block font-sans text-sm text-text-muted">
                          {f.note}
                        </span>
                      )}
                    </span>,
                  ],
                }))}
              />
            </div>
          </Container>
        </section>
      )}
      <Container as="section" className="py-8 sm:py-18">
        <h2 className={heading}>{t(locale, 'offer.materials')}</h2>
        <ul className="flex flex-wrap gap-3">
          {offer.materials.map((item) => (
            <li key={item}>
              <MaterialChip label={item} />
            </li>
          ))}
        </ul>
        <details className="mt-6 max-w-3xl">
          <summary className="min-h-touch cursor-pointer py-3 font-semibold underline">
            {t(locale, 'offer.more')}
          </summary>
          <SafeMdx blocks={body} />
        </details>
      </Container>
      <section className="bg-surface-inverse text-text-on-inverse">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-8 sm:py-14">
          <div>
            <h2 className={heading}>{t(locale, 'offer.cta')}</h2>
            <p className="text-text-on-inverse-muted">
              {t(locale, 'offer.response').replace('{time}', site.response)}
            </p>
          </div>
          <a href={cta.href} className={buttonClasses('primary', 'large')}>
            {cta.label}
          </a>
        </Container>
      </section>
      <StickyMobileCta {...cta} />
    </>
  );
}
