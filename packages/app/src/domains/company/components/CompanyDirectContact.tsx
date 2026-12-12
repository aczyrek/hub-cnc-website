import type { Company } from '@hub-cnc/content';
import type { ReactNode } from 'react';

const LINK_CLASS =
  'inline-block min-h-touch min-w-touch py-2 font-semibold text-action-primary underline';

/**
 * Phone and e-mail as direct links, available regardless of the inquiry form (E04).
 * `action` adds an optional link, e.g. to the quote form once it is published.
 * Without phone and e-mail the visitor is not asked to call or write; `pending` explains why.
 */
export function CompanyDirectContact({
  company,
  lead,
  note,
  pending,
  action,
}: {
  company: Company;
  lead: string;
  note: string;
  pending: string;
  action?: ReactNode;
}) {
  const { phone, email } = company;
  const hasDirect = Boolean(phone || email);
  const hasLinks = hasDirect || Boolean(action);
  return (
    <>
      <p>{hasDirect ? lead : pending}</p>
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
      {hasDirect && <p className="mt-3">{note}</p>}
    </>
  );
}
