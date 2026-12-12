import { getCompany, getSite } from '@hub-cnc/content';
import { DEFAULT_LOCALE } from '@hub-cnc/core';
import { SkipLink } from '@hub-cnc/ui';
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { DrawingProvider } from '../domains/inquiry/Drawing';
import { env } from '../env';
import { t } from '../i18n/t';
import { SiteFooter } from '../layouts/SiteFooter';
import { SiteHeader } from '../layouts/SiteHeader';
import './globals.css';

// Single root layout while only PL exists; EN gets route groups with their own root layouts.
const sans = IBM_Plex_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--plex-sans',
});
const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--plex-mono',
});
const locale = DEFAULT_LOCALE;
const MAIN_ID = 'main';

export const metadata: Metadata = { metadataBase: new URL(env.SITE_URL) };

export const viewport: Viewport = { themeColor: env.THEME_COLOR };

export default function RootLayout({ children }: { children: ReactNode }) {
  const company = getCompany(locale);
  const site = getSite(locale);
  return (
    <html lang={locale} className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <SkipLink targetId={MAIN_ID} label={t(locale, 'a11y.skipToContent')} />
        <DrawingProvider>
          <SiteHeader location={site.location} locale={locale} siteName={company.name} />
          <main id={MAIN_ID} tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
        </DrawingProvider>
        <SiteFooter missing={site.missing} company={company} locale={locale} />
      </body>
    </html>
  );
}
