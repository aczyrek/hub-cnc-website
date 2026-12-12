import { getCompany, getSite } from '@hub-cnc/content';
import { DEFAULT_LOCALE as locale, localizedPath } from '@hub-cnc/core';
import { InquiryView } from '../../domains/inquiry/InquiryView';
import { t } from '../../i18n/t';
export const metadata = {
  title: t(locale, 'inquiry.title'),
  description: t(locale, 'inquiry.description'),
  alternates: { canonical: localizedPath('inquiry', locale) },
  robots: { index: false },
};
export default function InquiryPage() {
  return <InquiryView company={getCompany(locale)} site={getSite(locale)} locale={locale} />;
}
