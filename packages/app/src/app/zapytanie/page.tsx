import { getCompany, getSite } from '@hub-cnc/content';
import { DEFAULT_LOCALE as locale, localizedPath } from '@hub-cnc/core';
import { inquiryToken } from '../../domains/inquiry/csrf';
import { InquiryView } from '../../domains/inquiry/InquiryView';
import { t } from '../../i18n/t';
export const metadata = {
  title: t(locale, 'inquiry.title'),
  description: t(locale, 'inquiry.description'),
  alternates: { canonical: localizedPath('inquiry', locale) },
  robots: { index: false },
};
export default async function InquiryPage() {
  return (
    <InquiryView
      token={(await inquiryToken()) ?? ''}
      company={getCompany(locale)}
      site={getSite(locale)}
      locale={locale}
    />
  );
}
