import { LOCALES } from '@hub-cnc/core';
import { expect, it, vi } from 'vitest';
import { parseSafeMdx } from '../../lib/mdx/safe-mdx';

vi.mock('server-only', () => ({}));
const { loadOffers } = await import('@hub-cnc/content');

it('every offer description, drafts included, uses only the safe MDX subset', () => {
  for (const locale of LOCALES) {
    for (const offer of loadOffers(locale)) {
      const file = `offer/${locale}/${offer.slug}.mdx`;
      expect(parseSafeMdx(offer.body, { file, locale }).length, file).toBeGreaterThan(0);
    }
  }
});
