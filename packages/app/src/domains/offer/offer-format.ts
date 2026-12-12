import type { Offer } from '@hub-cnc/content';
import type { Locale } from '@hub-cnc/core';
import { t } from '../../i18n/t';

const NUMBER_LOCALE: Record<Locale, string> = { pl: 'pl-PL' };

export interface OfferFact {
  term: string;
  value: string;
  note?: string;
}

const numberFormat = (locale: Locale) => new Intl.NumberFormat(NUMBER_LOCALE[locale]);

export function seriesFact(series: NonNullable<Offer['series']>, locale: Locale): OfferFact {
  const number = numberFormat(locale);
  return {
    term: t(locale, 'offer.series'),
    value: `${number.format(series.min)}–${number.format(series.max)} ${t(locale, 'offer.pieces')}`,
  };
}

/** Confirmed parameters of one offer; absent values are omitted, never shown as 0. */
export function offerFacts(offer: Offer, locale: Locale): OfferFact[] {
  const number = numberFormat(locale);
  return [
    ...(offer.dimensions ?? []).map(({ name, value, unit }) => ({
      term: name,
      value: `${number.format(value)} ${unit}`,
    })),
    ...(offer.tolerances ?? []).map(({ name, value, unit, conditions }) => ({
      term: name,
      value: `${value} ${unit}`,
      note: conditions,
    })),
    ...(offer.series ? [seriesFact(offer.series, locale)] : []),
  ];
}

/**
 * Working range for the home page, taken only from published offer records: each distinct
 * dimension (same name, value and unit) once and the combined series span.
 */
export function homeFacts(offers: Offer[], locale: Locale): OfferFact[] {
  const number = numberFormat(locale);
  const seen = new Set<string>();
  const dimensions: OfferFact[] = [];
  for (const { name, value, unit } of offers.flatMap((offer) => offer.dimensions ?? [])) {
    const key = JSON.stringify([name, value, unit]);
    if (seen.has(key)) continue;
    seen.add(key);
    dimensions.push({ term: name, value: `${number.format(value)} ${unit}` });
  }
  const series = offers.flatMap((offer) => (offer.series ? [offer.series] : []));
  return [
    ...dimensions,
    ...(series.length > 0
      ? [
          seriesFact(
            {
              min: Math.min(...series.map(({ min }) => min)),
              max: Math.max(...series.map(({ max }) => max)),
            },
            locale,
          ),
        ]
      : []),
  ];
}
