import 'server-only';
import { listOffers, loadOffers } from '@hub-cnc/content';
import type { Locale } from '@hub-cnc/core';
import { env } from '../../env';

// Only the development server previews unpublished services.
export function catalog(locale: Locale) {
  return env.NODE_ENV === 'development' ? loadOffers(locale) : listOffers(locale);
}
