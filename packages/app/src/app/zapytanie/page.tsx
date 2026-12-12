import { getSite } from '@hub-cnc/content';
import { DEFAULT_LOCALE as locale, localizedPath } from '@hub-cnc/core';
import { Container, PageIntro } from '@hub-cnc/ui';
import { Drawing } from '../../domains/inquiry/Drawing';
import { t } from '../../i18n/t';
export const metadata = {
  title: t(locale, 'inquiry.title'),
  description: t(locale, 'inquiry.preview'),
  alternates: { canonical: localizedPath('inquiry', locale) },
  robots: { index: false },
};
export default function InquiryPage() {
  return (
    <>
      <PageIntro title={t(locale, 'inquiry.title')} lead={t(locale, 'inquiry.preview')} />
      <Container className="py-8">
        <Drawing locale={locale} limit={getSite(locale).limit} />
      </Container>
    </>
  );
}
