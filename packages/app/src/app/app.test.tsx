import { getCompany } from '@hub-cnc/content';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import RootLayout, { generateMetadata, viewport } from './layout';
import NotFound, { metadata as notFoundMetadata } from './not-found';
import HomePage from './page';

const company = getCompany('pl');

describe('RootLayout', () => {
  const html = renderToStaticMarkup(
    <RootLayout>
      <p>treść</p>
    </RootLayout>,
  );

  it('sets the document language and renders the skip link first', () => {
    expect(html).toMatch(/^<html lang="pl"><head><\/head><body[^>]*><a href="#main"/);
    expect(html).toContain('Przejdź do treści');
  });

  it('renders header, focusable main with the children and footer with company data', () => {
    expect(html).toMatch(/<header/);
    expect(html).toContain('<main id="main" tabindex="-1"');
    expect(html).toContain('<p>treść</p></main>');
    expect(html).toContain('<footer');
    expect(html).toContain(company.legalName);
  });
});

describe('generateMetadata', () => {
  it('builds metadata from the company SEO fields and SITE_URL', () => {
    const metadata = generateMetadata();
    expect(metadata.title).toBe(company.seo.title);
    expect(metadata.description).toBe(company.seo.description);
    expect(metadata.metadataBase?.toString()).toBe('http://localhost:3000/');
    expect(metadata.alternates?.canonical).toBe('http://localhost:3000/');
  });
});

describe('viewport', () => {
  it('sets the brand theme colour', () => {
    expect(viewport.themeColor).toBe('#0b5394');
  });
});

describe('HomePage', () => {
  it('renders the home view with the real company content', () => {
    const html = renderToStaticMarkup(<HomePage />);
    expect(html).toContain(`${company.tagline}</h1>`);
  });
});

describe('NotFound', () => {
  it('renders the 404 heading and a link back home', () => {
    const html = renderToStaticMarkup(<NotFound />);
    expect(html).toContain('Nie znaleziono strony</h1>');
    expect(html).toMatch(/<a [^>]*href="\/"[^>]*>Wróć na stronę główną<\/a>/);
  });

  it('is excluded from indexing', () => {
    expect(notFoundMetadata.title).toBe('Nie znaleziono strony');
    expect(notFoundMetadata.robots).toEqual({ index: false });
  });
});
