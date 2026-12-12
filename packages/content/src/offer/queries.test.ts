import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getOffer, listOffers, loadOffers } from './queries';

const base = {
  id: 'turning',
  slug: 'toczenie-cnc',
  locale: 'pl',
  draft: false,
  order: 1,
  title: 'Toczenie CNC',
  lead: 'Części obrotowe.',
  scope: ['Wałki'],
  materials: ['C45'],
  seo: { title: 'Toczenie CNC', description: 'x'.repeat(60) },
};

type Fixture = Record<string, unknown>;

/** Writes `<slug>.json` (+ `.mdx` unless `body` is null) into a fresh data directory. */
function dataDir(files: { record: Fixture; name?: string; body?: string | null }[]) {
  const dir = mkdtempSync(join(tmpdir(), 'offer-'));
  mkdirSync(join(dir, 'pl'));
  for (const { record, name = String(record.slug), body = '## Opis' } of files) {
    writeFileSync(join(dir, 'pl', `${name}.json`), JSON.stringify(record));
    if (body !== null) writeFileSync(join(dir, 'pl', `${name}.mdx`), body);
  }
  return dir;
}

const other = { ...base, id: 'spare-parts', slug: 'dorabianie-czesci', order: 2 };

describe('loadOffers', () => {
  it('returns every offer with its description in catalog order', () => {
    const offers = loadOffers('pl', dataDir([{ record: other }, { record: base }]));
    expect(offers.map((offer) => offer.id)).toEqual(['turning', 'spare-parts']);
    expect(offers[0]?.body).toBe('## Opis');
  });

  it('accepts a series with min equal to max and rejects min above max or non-integers', () => {
    expect(() =>
      loadOffers('pl', dataDir([{ record: { ...base, series: { min: 5, max: 5 } } }])),
    ).not.toThrow();
    for (const series of [
      { min: 10, max: 5 },
      { min: 0, max: 5 },
      { min: 1.5, max: 5 },
    ]) {
      expect(() => loadOffers('pl', dataDir([{ record: { ...base, series } }]))).toThrow(
        /offer\/pl\/toczenie-cnc\.json/,
      );
    }
  });

  it('rejects dimensions without a positive value or unit and tolerances without conditions', () => {
    for (const change of [
      { dimensions: [{ name: 'Średnica', value: 0, unit: 'mm' }] },
      { dimensions: [{ name: 'Średnica', value: 350 }] },
      { tolerances: [{ name: 'Tolerancja', value: '±0,02', unit: 'mm' }] },
    ]) {
      expect(() => loadOffers('pl', dataDir([{ record: { ...base, ...change } }]))).toThrow();
    }
  });

  it('rejects empty required fields, unknown keys and the reserved id', () => {
    for (const change of [
      { title: ' ' },
      { materials: [] },
      { scope: [] },
      { price: 10 },
      { id: 'other' },
    ]) {
      expect(() => loadOffers('pl', dataDir([{ record: { ...base, ...change } }]))).toThrow();
    }
  });

  it('rejects a locale or slug that does not match the file path', () => {
    expect(() => loadOffers('pl', dataDir([{ record: { ...base, locale: 'en' } }]))).toThrow();
    expect(() => loadOffers('pl', dataDir([{ record: base, name: 'toczenie' }]))).toThrow(
      /slug must match/,
    );
  });

  it('rejects duplicate ids, slugs and positions', () => {
    for (const change of [{ id: 'turning' }, { order: 1 }]) {
      const dir = dataDir([{ record: base }, { record: { ...other, ...change } }]);
      expect(() => loadOffers('pl', dir)).toThrow(/duplicate/);
    }
    const dir = dataDir([
      { record: base },
      { record: { ...other, slug: 'toczenie-cnc' }, name: 'x' },
    ]);
    expect(() => loadOffers('pl', dir)).toThrow();
  });

  it('rejects a missing or empty MDX description and an orphaned MDX file', () => {
    expect(() => loadOffers('pl', dataDir([{ record: base, body: null }]))).toThrow(/missing/);
    expect(() => loadOffers('pl', dataDir([{ record: base, body: ' \n' }]))).toThrow(/empty/);
    const dir = dataDir([{ record: base }]);
    writeFileSync(join(dir, 'pl', 'zbedny.mdx'), '## Opis');
    expect(() => loadOffers('pl', dir)).toThrow(/without a matching JSON/);
  });

  it('validates drafts and fails when nothing is published', () => {
    const draft = { ...other, draft: true };
    expect(loadOffers('pl', dataDir([{ record: base }, { record: draft }]))).toHaveLength(2);
    expect(() =>
      loadOffers('pl', dataDir([{ record: base }, { record: { ...draft, title: '' } }])),
    ).toThrow();
    expect(() => loadOffers('pl', dataDir([{ record: draft }]))).toThrow(/no published offers/);
  });
});

describe('published offers', () => {
  it('lists published offers and hides the milling draft', () => {
    const slugs = listOffers('pl').map((offer) => offer.slug);
    expect(slugs).toEqual(['toczenie-cnc', 'dorabianie-czesci']);
    expect(loadOffers('pl').some((offer) => offer.slug === 'frezowanie-cnc' && offer.draft)).toBe(
      true,
    );
  });

  it('returns an offer by slug and null for drafts and unknown slugs', () => {
    expect(getOffer('pl', 'toczenie-cnc')?.title).toBe('Toczenie CNC');
    expect(getOffer('pl', 'frezowanie-cnc')).toBeNull();
    expect(getOffer('pl', 'nie-istnieje')).toBeNull();
  });
});
