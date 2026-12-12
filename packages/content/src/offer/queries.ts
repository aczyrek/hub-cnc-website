import 'server-only';
import { readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Locale } from '@hub-cnc/core';
import { z } from 'zod';
import { type Offer, offerSchema } from './schema';

// Built from the module path: Next.js treats `new URL(dir, import.meta.url)` as an asset import.
const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'data', 'offer');

function fail(file: string, message: string): never {
  throw new Error(`Invalid content: offer/${file}\n${message}`);
}

/**
 * Reads and validates every offer of a locale, drafts included, so a broken draft
 * fails the build as well. Each `<slug>.json` needs a non-empty `<slug>.mdx` next to it.
 */
export function loadOffers(locale: Locale, dir: string = DATA_DIR): Offer[] {
  const localeDir = join(dir, locale);
  const files = readdirSync(localeDir);
  const offers: Offer[] = [];
  for (const file of files.filter((name) => name.endsWith('.mdx'))) {
    if (!files.includes(file.replace(/\.mdx$/, '.json'))) {
      fail(`${locale}/${file}`, 'MDX description without a matching JSON record');
    }
  }
  for (const file of files.filter((name) => name.endsWith('.json')).sort()) {
    const path = `${locale}/${file}`;
    let raw: unknown;
    try {
      raw = JSON.parse(readFileSync(join(localeDir, file), 'utf8'));
    } catch (error) {
      fail(path, String(error));
    }
    const result = offerSchema.safeParse(raw);
    if (!result.success) fail(path, z.prettifyError(result.error));
    const record = result.data;
    if (record.slug !== basename(file, '.json')) fail(path, `slug must match the file name`);
    if (record.locale !== locale) fail(path, `locale must be "${locale}"`);
    for (const key of ['id', 'slug', 'order'] as const) {
      if (offers.some((offer) => offer[key] === record[key])) {
        fail(path, `duplicate ${key} "${record[key]}"`);
      }
    }
    const mdx = `${record.slug}.mdx`;
    const body = files.includes(mdx) ? readFileSync(join(localeDir, mdx), 'utf8').trim() : '';
    if (!body) fail(path, `missing or empty description ${locale}/${mdx}`);
    offers.push({ ...record, body });
  }
  if (!offers.some((offer) => !offer.draft)) fail(`${locale}/`, 'no published offers');
  return offers.sort((a, b) => a.order - b.order);
}

const cache = new Map<Locale, Offer[]>();

function published(locale: Locale): Offer[] {
  let offers = cache.get(locale);
  if (!offers) {
    offers = loadOffers(locale).filter((offer) => !offer.draft);
    cache.set(locale, offers);
  }
  return offers;
}

/** Published offers in catalog order; drafts never reach public routes. */
export function listOffers(locale: Locale): Offer[] {
  return published(locale);
}

/** Published offer for the URL slug, or null for an unknown slug or a draft. */
export function getOffer(locale: Locale, slug: string): Offer | null {
  return published(locale).find((offer) => offer.slug === slug) ?? null;
}
