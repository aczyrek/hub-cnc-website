import { seoSchema } from '@hub-cnc/core';
import { z } from 'zod';

const openingHoursSchema = z.object({
  /** Human-readable day range shown on the page, e.g. "Pon.–Pt." */
  days: z.string().min(1),
  opens: z.string().regex(/^\d{2}:\d{2}$/),
  closes: z.string().regex(/^\d{2}:\d{2}$/),
});

export const companySchema = z.object({
  name: z.string().min(1),
  legalName: z.string().min(1).optional(),
  /** Polish NIP, 10 digits; optional until the company provides it. */
  taxId: z
    .string()
    .regex(/^\d{10}$/)
    .optional(),
  tagline: z.string().min(1).max(120),
  description: z.string().min(1),
  address: z.object({
    street: z.string().min(1),
    postalCode: z.string().regex(/^\d{2}-\d{3}$/),
    city: z.string().min(1),
    country: z.string().length(2),
  }),
  email: z.email().optional(),
  phone: z
    .string()
    .regex(/^\+?[\d\s-]{7,20}$/)
    .optional(),
  openingHours: z.array(openingHoursSchema).min(1).optional(),
  seo: seoSchema,
});

export type Company = z.infer<typeof companySchema>;
