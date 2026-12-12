import { LOCALES, seoSchema } from '@hub-cnc/core';
import { z } from 'zod';

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Expected a kebab-case slug');

/** Inquiry form (E04) reserves `other` for requests that match no published offer. */
export const RESERVED_OFFER_IDS = ['other'] as const;

const measure = {
  name: text,
  unit: text,
};

export const offerSchema = z.strictObject({
  /** Stable key referenced by the inquiry form (E04); never changes with the slug. */
  id: slug.refine(
    (id) => !(RESERVED_OFFER_IDS as readonly string[]).includes(id),
    'Reserved offer id',
  ),
  slug,
  locale: z.enum(LOCALES),
  draft: z.boolean(),
  /** Position in the catalog, lowest first. */
  order: z.int().positive(),
  title: text,
  lead: text,
  scope: z.array(text).min(1),
  materials: z.array(text).min(1),
  /** Confirmed limits of the working range, e.g. maximum turning diameter. */
  dimensions: z
    .array(z.strictObject({ ...measure, value: z.number().positive() }))
    .min(1)
    .optional(),
  tolerances: z
    .array(z.strictObject({ ...measure, value: text, conditions: text }))
    .min(1)
    .optional(),
  /** Batch size in pieces. */
  series: z
    .strictObject({ min: z.int().positive(), max: z.int().positive() })
    .refine(({ min, max }) => min <= max, 'Series min must not exceed max')
    .optional(),
  /** Machines from E03; parameters are never copied here. */
  machineIds: z.array(slug).min(1).optional(),
  seo: seoSchema,
});

export type OfferRecord = z.infer<typeof offerSchema>;

/** Offer with its MDX description; the app validates and renders `body`. */
export interface Offer extends OfferRecord {
  body: string;
}
