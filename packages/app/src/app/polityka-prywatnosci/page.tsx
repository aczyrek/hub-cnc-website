import { DEFAULT_LOCALE as locale, localizedPath } from '@hub-cnc/core';
import { PageIntro, Section } from '@hub-cnc/ui';
import { t } from '../../i18n/t';
export const metadata = {
  title: t(locale, 'privacy.title'),
  description: t(locale, 'privacy.body'),
  alternates: { canonical: localizedPath('privacy', locale) },
  robots: { index: false },
};
export default function Privacy() {
  return (
    <>
      <PageIntro title={t(locale, 'privacy.title')} lead={t(locale, 'privacy.body')} />
      <Section id="cookies" title={t(locale, 'privacy.cookies')}>
        {t(locale, 'privacy.info')}
      </Section>
    </>
  );
}
