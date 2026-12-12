import { readFileSync } from 'node:fs';
import { getCompany } from '@hub-cnc/content';
import { buildMetadata, DEFAULT_LOCALE, localizedPath } from '@hub-cnc/core';
import { SkipLink } from '@hub-cnc/ui';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { env } from '../env';
import { t } from '../i18n/t';
import { SiteFooter } from '../layouts/SiteFooter';
import { SiteHeader } from '../layouts/SiteHeader';
import './globals.css';

// Single root layout while only PL exists; EN gets route groups with their own root layouts.
const locale = DEFAULT_LOCALE;
const MAIN_ID = 'main';

export function generateMetadata(): Metadata {
  const company = getCompany(locale);
  return {
    metadataBase: new URL(env.SITE_URL),
    ...buildMetadata({
      seo: company.seo,
      siteUrl: env.SITE_URL,
      path: localizedPath('home', locale),
      siteName: company.name,
      locale: 'pl_PL',
    }),
  };
}

// Browser theme metadata needs a literal color and cannot resolve CSS variables.
const themeColor = readFileSync('src/app/globals.css', 'utf8').match(
  /--color-brand:\s*([^;]+)/,
)?.[1];
if (!themeColor) throw new Error('Missing --color-brand in globals.css');

export const viewport: Viewport = { themeColor };

export default function RootLayout({ children }: { children: ReactNode }) {
  const company = getCompany(locale);
  return (
    <html lang={locale}>
      <body className="flex min-h-dvh flex-col">
        <SkipLink targetId={MAIN_ID} label={t(locale, 'a11y.skipToContent')} />
        <SiteHeader locale={locale} siteName={company.name} />
        <main id={MAIN_ID} tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter company={company} locale={locale} />
      </body>
    </html>
  );
}
