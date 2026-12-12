'use client';
import { type Locale, localizedPath } from '@hub-cnc/core';
import { Header } from '@hub-cnc/ui';
import { usePathname } from 'next/navigation';
import { t } from '../i18n/t';
export function SiteHeader({
  locale,
  siteName,
  location,
}: {
  locale: Locale;
  siteName: string;
  location: string;
}) {
  const home = localizedPath('home', locale);
  const path = usePathname();
  const inquiry = localizedPath('inquiry', locale);
  const catalog = localizedPath('offer', locale);
  const back = { href: home, label: t(locale, 'home.back') };
  return (
    <Header
      brand={{ href: home, label: siteName }}
      location={location}
      menuLabel={t(locale, 'home.menu')}
      links={
        path === inquiry
          ? []
          : [
              { href: `${home}#uslugi`, label: t(locale, 'home.services') },
              { href: `${home}#park`, label: t(locale, 'home.machines') },
              { href: `${home}#realizacje`, label: t(locale, 'home.projects') },
              { href: `${home}#kontakt`, label: t(locale, 'home.contact') },
              ...(path === catalog
                ? [{ href: catalog, label: t(locale, 'nav.offer'), current: true }]
                : []),
            ]
      }
      cta={path === inquiry ? back : { href: inquiry, label: t(locale, 'home.inquiry') }}
    />
  );
}
