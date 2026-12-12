import type { Company } from '@hub-cnc/content';
import type { ReactNode } from 'react';

const LINK_CLASS = 'inline-block py-2 font-semibold text-brand underline';

/**
 * Phone and e-mail as direct links, available regardless of the inquiry form (E04).
 * `action` adds an optional link, e.g. to the quote form once it is published.
 */
export function CompanyDirectContact({
  company,
  lead,
  note,
  action,
}: {
  company: Company;
  lead: string;
  note: string;
  action?: ReactNode;
}) {
  const { phone, email } = company;
  const hasLinks = Boolean(phone || email || action);
  return (
    <>
      <p>{lead}</p>
      {hasLinks && (
        <ul className="mt-3 flex flex-wrap gap-x-6">
          {phone && (
            <li>
              <a className={LINK_CLASS} href={`tel:${phone.replace(/\s/g, '')}`}>
                {phone}
              </a>
            </li>
          )}
          {email && (
            <li>
              <a className={LINK_CLASS} href={`mailto:${email}`}>
                {email}
              </a>
            </li>
          )}
          {action && <li>{action}</li>}
        </ul>
      )}
      <p className="mt-3">{note}</p>
    </>
  );
}
