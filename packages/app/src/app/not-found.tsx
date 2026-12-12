import { DEFAULT_LOCALE, localizedPath } from '@hub-cnc/core';
import { Container } from '@hub-cnc/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { t } from '../i18n/t';

const locale = DEFAULT_LOCALE;

export const metadata: Metadata = {
  title: t(locale, 'notFound.title'),
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Container className="py-18">
      <h1 className="text-3xl font-bold">{t(locale, 'notFound.title')}</h1>
      <p className="mt-4 text-text-muted">{t(locale, 'notFound.lead')}</p>
      <Link
        href={localizedPath('home', locale)}
        className="mt-6 inline-block min-h-touch min-w-touch py-2 text-action-primary underline"
      >
        {t(locale, 'notFound.backHome')}
      </Link>
    </Container>
  );
}
