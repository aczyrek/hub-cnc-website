import type { Company } from '@hub-cnc/content';
import type { Locale } from '@hub-cnc/core';
import { t } from '../../../i18n/t';

export interface CompanyContactProps {
  company: Company;
  locale: Locale;
}

export function CompanyContact({ company, locale }: CompanyContactProps) {
  const { address } = company;
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <section aria-labelledby="footer-contact">
        <h2 id="footer-contact" className="font-semibold">
          {t(locale, 'footer.contactHeading')}
        </h2>
        <address className="mt-2 not-italic text-muted">
          {company.legalName}
          <br />
          {address.street}
          <br />
          {address.postalCode} {address.city}
          <br />
          <a className="inline-block py-1 text-brand underline" href={`mailto:${company.email}`}>
            {company.email}
          </a>
          <br />
          <a
            className="inline-block py-1 text-brand underline"
            href={`tel:${company.phone.replace(/\s/g, '')}`}
          >
            {company.phone}
          </a>
        </address>
      </section>
      <section aria-labelledby="footer-hours">
        <h2 id="footer-hours" className="font-semibold">
          {t(locale, 'footer.hoursHeading')}
        </h2>
        <ul className="mt-2 text-muted">
          {company.openingHours.map((hours) => (
            <li key={hours.days}>
              {hours.days}: {hours.opens}–{hours.closes}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
