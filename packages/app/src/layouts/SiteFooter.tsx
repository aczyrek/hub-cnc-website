import type { Company } from '@hub-cnc/content';
import { type Locale, localizedPath } from '@hub-cnc/core';
import { Footer } from '@hub-cnc/ui';
import { t } from '../i18n/t';
export function SiteFooter({
  company,
  locale,
  missing,
}: {
  company: Company;
  locale: Locale;
  missing: string;
}) {
  return (
    <Footer
      links={[
        { href: localizedPath('home', locale), label: t(locale, 'nav.home') },
        { href: localizedPath('offer', locale), label: t(locale, 'nav.offer') },
        { href: localizedPath('privacy', locale), label: t(locale, 'privacy.link') },
        {
          href: `${localizedPath('privacy', locale)}#cookies`,
          label: t(locale, 'privacy.cookies'),
        },
      ]}
    >
      © {new Date().getFullYear()} {company.name} · {company.address.street},{' '}
      {company.address.postalCode} {company.address.city} · {t(locale, 'footer.taxId')}{' '}
      {company.taxId ?? missing}
    </Footer>
  );
}
