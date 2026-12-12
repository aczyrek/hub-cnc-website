import 'server-only';
import type { Locale } from '@hub-cnc/core';
import { z } from 'zod';
import pl from '../data/site/pl.json';

const text = z.string().trim().min(1);
const schema = z.object({
  location: text,
  eyebrow: text,
  mobileLead: text,
  picture: text,
  benefits: text,
  mobileBenefits: text,
  privacy: text,
  missing: text,
  hours: text,
  steps: z.array(z.object({ title: text, description: text })).length(4),
  machines: z.array(z.object({ model: text, type: text, range: text })).min(1),
  projects: z.array(text).min(1),
  projectName: text,
  projectDetails: text,
  response: text,
  limit: text,
});
export type Site = z.infer<typeof schema>;
export function getSite(locale: Locale) {
  return schema.parse({ pl }[locale]);
}
