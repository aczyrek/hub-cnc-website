import { z } from 'zod';

/** SEO fields required on every content entry; limits follow common SERP truncation. */
export const seoSchema = z.object({
  title: z.string().min(1).max(60),
  description: z.string().min(50).max(160),
});

export type Seo = z.infer<typeof seoSchema>;

export interface PageMetadataInput {
  seo: Seo;
  /** Absolute origin, e.g. https://hub-cnc.pl */
  siteUrl: string;
  /** Path built by localizedPath(), e.g. /oferta/ */
  path: string;
  siteName: string;
  locale: string;
}

/**
 * Framework-agnostic page metadata. Its shape is compatible with Next.js `Metadata`,
 * so the app can return it from `generateMetadata` without core depending on Next.
 */
export function buildMetadata({ seo, siteUrl, path, siteName, locale }: PageMetadataInput) {
  const canonical = new URL(path, siteUrl).toString();
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical },
    openGraph: {
      type: 'website' as const,
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName,
      locale,
    },
  };
}
