import { expect, it } from 'vitest';
import { getPage, pageSchema } from './page';

it('validates the offer catalog page', () => {
  const page = getPage('offer', 'pl');
  expect(page.title).toBe('Oferta obróbki CNC');
  expect(pageSchema.safeParse({ ...page, lead: '' }).success).toBe(false);
});
