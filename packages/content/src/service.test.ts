import { expect, it } from 'vitest';
import { getTurningService, serviceSchema } from './service';

it('validates turning content, including heading anchors and SEO', () => {
  const service = getTurningService('pl');
  expect(service.title).toBe('Toczenie CNC');
  for (const change of [
    { title: ' ' },
    { sections: [...service.sections, ...service.sections] },
    { seo: {} },
  ]) {
    expect(serviceSchema.safeParse({ ...service, ...change }).success).toBe(false);
  }
});
