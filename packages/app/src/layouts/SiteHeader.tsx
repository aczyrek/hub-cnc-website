import { type Locale, localizedPath } from '@hub-cnc/core';
import { Container } from '@hub-cnc/ui';
import Link from 'next/link';
import { t } from '../i18n/t';
import { Navigation } from './Navigation';

export interface SiteHeaderProps {
  locale: Locale;
  siteName: string;
}

export function SiteHeader({ locale, siteName }: SiteHeaderProps) {
  return (
    <header className="border-b border-border-default">
      <Container className="flex min-h-16 flex-wrap items-center justify-between gap-x-6 py-3">
        <Link
          href={localizedPath('home', locale)}
          className="inline-flex min-h-touch items-center text-lg font-bold text-action-primary"
        >
          {siteName}
        </Link>
        <Navigation
          label={t(locale, 'nav.label')}
          links={[
            { href: localizedPath('home', locale), label: t(locale, 'nav.home') },
            { href: localizedPath('offer', locale), label: t(locale, 'nav.offer') },
          ]}
        />
      </Container>
    </header>
  );
}
