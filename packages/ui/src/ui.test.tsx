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

  it('renders a div with only the gutter classes by default', () => {
    const html = renderToStaticMarkup(<Container>x</Container>);
    expect(html).toBe('<div class="mx-auto w-full max-w-6xl px-4 sm:px-6">x</div>');
  });
});
