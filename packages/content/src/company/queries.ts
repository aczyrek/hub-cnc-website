import 'server-only';
import type { Locale } from '@hub-cnc/core';
import { z } from 'zod';
import pl from '../../data/company/pl.json';
import { type Company, companySchema } from './schema';

const sources: Record<Locale, unknown> = { pl };

const cache = new Map<Locale, Company>();

/** Returns validated company data; invalid content throws and fails `next build`. */
export function getCompany(locale: Locale): Company {
  const cached = cache.get(locale);
  if (cached) return cached;
  const result = companySchema.safeParse(sources[locale]);
  if (!result.success) {
    throw new Error(`Invalid content: company/${locale}.json\n${z.prettifyError(result.error)}`);
  }
  cache.set(locale, result.data);
  return result.data;
}
