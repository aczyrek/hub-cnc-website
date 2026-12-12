import 'server-only';
import { type Locale, seoSchema } from '@hub-cnc/core';
import { z } from 'zod';
import turning from '../data/service/pl/toczenie-cnc.json';

const text = z.string().trim().min(1);
export const serviceSchema = z.strictObject({
  title: text,
  lead: text,
  sections: z
    .array(z.strictObject({ id: z.string().regex(/^[a-z][a-z0-9-]*$/), title: text, text }))
    .min(1)
    .refine(
      (items) => new Set(items.map((item) => item.id)).size === items.length,
      'Duplicate section id',
    ),
  seo: seoSchema,
});
export type Service = z.infer<typeof serviceSchema>;
const sources: Record<Locale, unknown> = { pl: turning };
export function getTurningService(locale: Locale): Service {
  return serviceSchema.parse(sources[locale]);
}
