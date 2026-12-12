import type { Company } from '@hub-cnc/content';
import { type Locale, localizedPath } from '@hub-cnc/core';
import { PageIntro, Section } from '@hub-cnc/ui';
import Link from 'next/link';
import { t } from '../i18n/t';
export function HomeView({ company, locale }: { company: Company; locale: Locale }) {
  return (
    <>
      <PageIntro title={company.tagline} lead={company.description} />
      <Section id="services" title={t(locale, 'home.services')}>
        <Link
          className="inline-block py-2 font-semibold text-brand underline underline-offset-4"
          href={localizedPath('offer', locale)}
        >
          {t(locale, 'home.offerLink')}
        </Link>
      </Section>
    </>
  );
}
