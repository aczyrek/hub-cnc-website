import type { Company } from '@hub-cnc/content';
import type { Locale } from '@hub-cnc/core';
import { t } from '../../../i18n/t';

/** Direct contact without file upload; the quote link arrives with the E04 inquiry route. */
export function OfferContact({ company, locale }: { company: Company; locale: Locale }) {
  const { phone, email } = company;
  return (
    <>
      <p>{t(locale, 'offer.contactLead')}</p>
      {(phone || email) && (
        <ul className="mt-3 flex flex-wrap gap-x-6">
          {phone && (
            <li>
              <a
                className="inline-block py-2 font-semibold text-brand underline"
                href={`tel:${phone.replace(/\s/g, '')}`}
              >
                {phone}
              </a>
            </li>
          )}
          {email && (
            <li>
              <a
                className="inline-block py-2 font-semibold text-brand underline"
                href={`mailto:${email}`}
              >
                {email}
              </a>
            </li>
          )}
        </ul>
      )}
      <p className="mt-3">{t(locale, 'offer.contactFooter')}</p>
    </>
  );
}
