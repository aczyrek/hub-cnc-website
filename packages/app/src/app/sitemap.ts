import { listOffers } from '@hub-cnc/content';
import { DEFAULT_LOCALE as locale, localizedPath } from '@hub-cnc/core';
import type { MetadataRoute } from 'next';
import { env } from '../env';

/** Every public indexable URL once; drafts are excluded by `listOffers`. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    localizedPath('home', locale),
    localizedPath('offer', locale),
    ...listOffers(locale).map(({ slug }) => localizedPath('offerDetail', locale, { slug })),
  ];
  return paths.map((path) => ({ url: new URL(path, env.SITE_URL).href }));
}
