import { describe, expect, it } from 'vitest';
import { buildMetadata, seoSchema } from './metadata';

const seo = {
  title: 'Frezowanie CNC',
  description: 'Frezowanie CNC części stalowych i aluminiowych w krótkich i średnich seriach.',
};

describe('seoSchema', () => {
  it('accepts valid SEO fields', () => {
    expect(seoSchema.parse(seo)).toEqual(seo);
  });

  it('rejects a description longer than 160 characters', () => {
    expect(seoSchema.safeParse({ ...seo, description: 'a'.repeat(161) }).success).toBe(false);
  });

  it('rejects a title longer than 60 characters', () => {
    expect(seoSchema.safeParse({ ...seo, title: 'a'.repeat(61) }).success).toBe(false);
  });
});

describe('buildMetadata', () => {
  it('builds an absolute canonical URL and Open Graph data', () => {
    const metadata = buildMetadata({
      seo,
      siteUrl: 'https://example.com',
      path: '/oferta/',
      siteName: 'HUB-CNC',
      locale: 'pl_PL',
    });
    expect(metadata.alternates.canonical).toBe('https://example.com/oferta/');
    expect(metadata.openGraph.url).toBe('https://example.com/oferta/');
    expect(metadata.title).toBe(seo.title);
  });
});
