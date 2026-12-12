import 'server-only';
import { type Locale, seoSchema } from '@hub-cnc/core';
import { z } from 'zod';
import offerPl from '../data/page/pl/offer.json';

const text = z.string().trim().min(1);
export const pageSchema = z.strictObject({ title: text, lead: text, seo: seoSchema });
export type Page = z.infer<typeof pageSchema>;

/** Route keys whose page intro and SEO live in `data/page/<locale>/<key>.json`. */
export type PageKey = 'offer';
const sources: Record<PageKey, Record<Locale, unknown>> = { offer: { pl: offerPl } };

export function getPage(key: PageKey, locale: Locale): Page {
  const result = pageSchema.safeParse(sources[key][locale]);
  if (!result.success) {
    throw new Error(
      `Invalid content: page/${locale}/${key}.json\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}
