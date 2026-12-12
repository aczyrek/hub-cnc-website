import type { Offer } from '@hub-cnc/content';
import type { Locale } from '@hub-cnc/core';
import { t } from '../../../i18n/t';

const NUMBER_LOCALE: Record<Locale, string> = { pl: 'pl-PL' };

/** Definition list of the confirmed parameters; absent values are omitted, never shown as 0. */
export function OfferParameters({ offer, locale }: { offer: Offer; locale: Locale }) {
  const number = new Intl.NumberFormat(NUMBER_LOCALE[locale]);
  const rows: { term: string; value: string; note?: string }[] = [
    ...(offer.dimensions ?? []).map(({ name, value, unit }) => ({
      term: name,
      value: `${number.format(value)} ${unit}`,
    })),
    ...(offer.tolerances ?? []).map(({ name, value, unit, conditions }) => ({
      term: name,
      value: `${value} ${unit}`,
      note: conditions,
    })),
    ...(offer.series
      ? [
          {
            term: t(locale, 'offer.series'),
            value: `${number.format(offer.series.min)}–${number.format(offer.series.max)} ${t(locale, 'offer.pieces')}`,
          },
        ]
      : []),
  ];
  if (rows.length === 0) return null;
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[max-content_1fr]">
      {rows.map(({ term, value, note }) => (
        <div key={term} className="contents">
          <dt className="font-semibold text-ink">{term}</dt>
          <dd>
            {value}
            {note && <span className="block text-sm">{note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
