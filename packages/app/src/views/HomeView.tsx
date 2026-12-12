import type { Company, Offer, Site } from '@hub-cnc/content';
import { type Locale, localizedPath } from '@hub-cnc/core';
import {
  buttonClasses,
  Container,
  DataTable,
  PictureSlot,
  ProcessSteps,
  StickyMobileCta,
} from '@hub-cnc/ui';
import { Drawing } from '../domains/inquiry/Drawing';
import { offerFacts } from '../domains/offer/offer-format';
import { t } from '../i18n/t';

const heading = 'mb-5 text-heading-mobile font-semibold tracking-title sm:text-heading';
const section = 'py-8 sm:py-18';
const link =
  'inline-flex min-h-touch items-center font-semibold text-action-primary underline underline-offset-4';
export function HomeView({
  company,
  site,
  offers,
  locale,
}: {
  company: Company;
  site: Site;
  offers: Offer[];
  locale: Locale;
}) {
  const cta = { label: t(locale, 'home.inquiry'), href: localizedPath('inquiry', locale) };
  const { address, email, phone } = company;
  const services = offers.map((offer) => {
    const facts = offerFacts(offer, locale);
    const dimensions =
      facts
        .slice(0, offer.dimensions?.length ?? 0)
        .map((f) => f.value)
        .join(' × ') || site.missing;
    const tolerance = offer.tolerances?.[0];
    return {
      label: offer.title,
      href: localizedPath('offerDetail', locale, { slug: offer.slug }),
      dimensions,
      materials: offer.materials.join(', '),
      precision: tolerance ? `${tolerance.value} ${tolerance.unit}` : site.missing,
    };
  });
  return (
    <>
      <Container
        as="section"
        className="grid items-center gap-6 py-8 md:grid-cols-2 md:gap-8 lg:gap-14 lg:pt-18 lg:pb-20"
      >
        <div>
          <p className="font-mono text-xs font-medium tracking-eyebrow text-text-muted uppercase sm:text-eyebrow">
            {site.eyebrow}
          </p>
          <h1 className="my-5 text-title-mobile leading-mobile font-bold tracking-title text-balance md:text-heading lg:text-display lg:leading-title">
            {company.tagline}
          </h1>
          <p className="text-body text-text-secondary md:hidden">{site.mobileLead}</p>
          <div className="hidden md:block">
            <p className="mb-7 text-lead text-text-secondary">{company.description}</p>
            <Drawing locale={locale} limit={site.limit} home />
            <p className="mt-4 text-label font-medium">{site.benefits}</p>
            <p className="mt-2 text-sm text-text-muted">{site.privacy}</p>
          </div>
        </div>
        <PictureSlot label={site.picture} />
        <p className="text-label md:hidden">{site.mobileBenefits}</p>
      </Container>
      <section id="uslugi" aria-labelledby="services-title" className="bg-surface-subtle">
        <Container className={section}>
          <h2 id="services-title" className={heading}>
            {t(locale, 'home.services')}
          </h2>
          <p className="mb-6 hidden text-text-muted md:block">{t(locale, 'home.serviceLead')}</p>
          <div className="hidden md:block">
            <DataTable
              caption={t(locale, 'home.services')}
              columns={(
                [
                  'home.service',
                  'home.range',
                  'offer.materials',
                  'home.tolerance',
                  'home.details',
                ] as const
              ).map((key) => t(locale, key))}
              rows={services.map((s) => ({
                label: s.label,
                cells: [
                  s.dimensions,
                  s.materials,
                  s.precision,
                  <a key={s.href} className={link} href={s.href}>
                    {t(locale, 'home.details')}
                    <span className="sr-only"> {s.label}</span> →
                  </a>,
                ],
              }))}
            />
          </div>
          <ul className="divide-y divide-border-default border-t border-border-strong md:hidden">
            {services.map((s) => (
              <li key={s.href}>
                <a className="flex items-center justify-between gap-3 py-4" href={s.href}>
                  <span>
                    <strong>{s.label}</strong>
                    <span className="mt-1 block font-mono text-xs text-text-muted">
                      {s.dimensions} · {s.precision}
                    </span>
                  </span>
                  →
                </a>
              </li>
            ))}
          </ul>
          <a href={localizedPath('offer', locale)} className={`${link} mt-4`}>
            {t(locale, 'home.offerLink')}
          </a>
        </Container>
      </section>
      <Container as="section" className={section}>
        <h2 className={heading}>{t(locale, 'home.process')}</h2>
        <ProcessSteps steps={site.steps} />
      </Container>
      <section id="park" className="bg-surface-inverse text-text-on-inverse">
        <Container className="grid gap-6 py-8 sm:py-20 lg:grid-cols-3 lg:gap-12">
          <div>
            <h2 className={heading}>{t(locale, 'home.machines')}</h2>
            <p className="hidden text-text-on-inverse-muted md:block">
              {t(locale, 'home.machineLead')}
            </p>
          </div>
          <div className="hidden md:block lg:col-span-2">
            <DataTable
              inverse
              caption={t(locale, 'home.machines')}
              columns={[
                t(locale, 'home.machine'),
                t(locale, 'home.kind'),
                t(locale, 'home.capacity'),
              ]}
              rows={site.machines.map((m) => ({
                id: m.type,
                label: m.model,
                cells: [m.type, m.range],
              }))}
            />
          </div>
          <ul className="divide-y divide-border-inverse md:hidden">
            {site.machines.map((m) => (
              <li key={m.type} className="py-4">
                {m.model}
                <span className="block font-mono text-sm text-text-on-inverse-muted">
                  {m.type} · {m.range}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section id="realizacje">
        <Container className={section}>
          <h2 className={heading}>{t(locale, 'home.projects')}</h2>
          <p className="mb-6 text-text-muted">{t(locale, 'home.projectLead')}</p>
          <div className="grid gap-6 md:grid-cols-3">
            {site.projects.map((p) => (
              <figure key={p}>
                <PictureSlot label={p} />
                <figcaption className="mt-4 font-semibold">
                  {site.projectName}
                  <span className="block font-mono text-sm font-normal text-text-muted">
                    {site.projectDetails}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
      <section id="kontakt" aria-labelledby="contact-title" className="bg-surface-subtle">
        <Container className="grid gap-6 py-8 sm:py-18 md:grid-cols-2 md:gap-12">
          <div>
            <h2 id="contact-title" className={heading}>
              {t(locale, 'home.contact')}
            </h2>
            <address className="mb-6 text-body not-italic">
              <strong>{company.name}</strong>
              <br />
              {address.street}
              <br />
              {address.postalCode} {address.city}
              <div className="mt-4">
                {t(locale, 'home.phone')}{' '}
                {phone ? (
                  <a className={link} href={`tel:${phone.replace(/\s/g, '')}`}>
                    {phone}
                  </a>
                ) : (
                  site.missing
                )}
              </div>
              <div>
                {t(locale, 'home.email')}{' '}
                {email ? (
                  <a className={link} href={`mailto:${email}`}>
                    {email}
                  </a>
                ) : (
                  site.missing
                )}
              </div>
              {company.openingHours?.map((h) => (
                <p key={h.days}>
                  {h.days} {h.opens}–{h.closes}
                </p>
              )) ?? site.hours}
            </address>
            <a href={cta.href} className={buttonClasses('primary', 'large')}>
              {cta.label}
            </a>
          </div>
          <a
            className="grid min-h-48 place-content-center gap-3 bg-surface-placeholder p-6 text-center font-mono text-sm"
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address.street}, ${address.postalCode} ${address.city}`)}`}
          >
            {t(locale, 'home.map')} · {address.street}
            <span className="font-semibold underline">{t(locale, 'home.directions')} ↗</span>
          </a>
        </Container>
      </section>
      <StickyMobileCta {...cta} />
    </>
  );
}
