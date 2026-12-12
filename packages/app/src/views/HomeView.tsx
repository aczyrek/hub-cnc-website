import type { Company } from '@hub-cnc/content';
import type { Locale } from '@hub-cnc/core';
import { Container } from '@hub-cnc/ui';
import { t } from '../i18n/t';

export interface HomeViewProps {
  company: Company;
  locale: Locale;
}

export function HomeView({ company, locale }: HomeViewProps) {
  return (
    <>
      <section className="bg-surface-alt py-16 sm:py-24">
        <Container>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            {company.tagline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">{company.description}</p>
        </Container>
      </section>
      <section aria-labelledby="home-contact" className="py-12">
        <Container>
          <h2 id="home-contact" className="text-2xl font-semibold">
            {t(locale, 'home.contactHeading')}
          </h2>
          <p className="mt-2 text-muted">{t(locale, 'home.contactLead')}</p>
          <a
            href={`mailto:${company.email}`}
            className="mt-6 inline-flex min-h-11 items-center rounded-md bg-brand-strong px-6 font-semibold text-surface hover:bg-brand"
          >
            {company.email}
          </a>
        </Container>
      </section>
    </>
  );
}
