import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Container } from './Container';
import { SkipLink } from './SkipLink';

describe('SkipLink', () => {
  it('links to the main landmark', () => {
    const html = renderToStaticMarkup(<SkipLink targetId="main" label="Przejdź do treści" />);
    expect(html).toContain('href="#main"');
    expect(html).toContain('Przejdź do treści');
  });
});

describe('Container', () => {
  it('renders the requested element and merges class names', () => {
    const html = renderToStaticMarkup(
      <Container as="section" className="py-8">
        x
      </Container>,
    );
    expect(html).toMatch(/^<section class="mx-auto[^"]* py-8">x<\/section>$/);
  });
});
