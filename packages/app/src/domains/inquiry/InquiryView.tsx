import type { Company, Site } from '@hub-cnc/content';
import type { Locale } from '@hub-cnc/core';
import { Container } from '@hub-cnc/ui';
import { t } from '../../i18n/t';
import { InquiryForm } from './InquiryForm';
export function InquiryView({
  token,
  company,
  site,
  locale,
}: {
  token: string;
  company: Company;
  site: Site;
  locale: Locale;
}) {
  return (
    <div className="bg-surface-subtle">
      <Container className="grid items-start gap-6 py-8 lg:grid-cols-3 lg:gap-8 lg:py-14">
        <div className="min-w-0 lg:col-span-2">
          <InquiryForm token={token} locale={locale} limit={site.limit} response={site.response} />
        </div>
        <aside className="grid gap-6">
          <div className="bg-surface-inverse p-7 text-text-on-inverse">
            <h2 className="text-xl font-semibold">{t(locale, 'inquiry.next')}</h2>
            <ol className="mt-5 grid gap-4 text-text-on-inverse-muted">
              {(['inquiry.step1', 'inquiry.step2', 'inquiry.step3'] as const).map((key, i) => (
                <li className="flex gap-4" key={key}>
                  <span className="font-mono text-sm">0{i + 1}</span>
                  {t(locale, key)}
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-border-inverse pt-5 text-sm">{site.privacy}</p>
          </div>
          <div className="border border-border-default bg-surface-page p-7">
            <h2 className="text-xl font-semibold">{t(locale, 'inquiry.call')}</h2>
            {company.phone ? (
              <a
                className="inline-flex min-h-touch items-center underline"
                href={`tel:${company.phone.replace(/\s/g, '')}`}
              >
                {company.phone}
              </a>
            ) : (
              <p className="my-3 font-mono text-sm">
                {t(locale, 'home.phone')} {site.missing}
              </p>
            )}
            <p>
              {company.address.street}, {company.address.postalCode} {company.address.city}
            </p>
          </div>
        </aside>
      </Container>
    </div>
  );
}
