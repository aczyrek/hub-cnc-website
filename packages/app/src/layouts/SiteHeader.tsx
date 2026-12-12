import { type Locale, localizedPath } from '@hub-cnc/core';
import { Container } from '@hub-cnc/ui';
import Link from 'next/link';
import { t } from '../i18n/t';

export interface SiteHeaderProps {
  locale: Locale;
  siteName: string;
}

export function SiteHeader({ locale, siteName }: SiteHeaderProps) {
  return (
    <header className="border-b border-surface-alt">
      <Container className="flex min-h-16 items-center justify-between gap-4">
        <Link href={localizedPath('home', locale)} className="text-lg font-bold text-brand">
          {siteName}
        </Link>
        <nav aria-label={t(locale, 'nav.label')}>
          <ul className="flex gap-4">
            <li>
              <Link
                href={localizedPath('home', locale)}
                className="inline-block py-2 text-ink underline-offset-4 hover:underline"
              >
                {t(locale, 'nav.home')}
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
