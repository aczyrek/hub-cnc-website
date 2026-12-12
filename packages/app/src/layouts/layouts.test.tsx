import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { companyFixture } from '../../test/fixtures';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

describe('SiteFooter', () => {
  it('renders the contact block and the copyright with the current year', () => {
    const html = renderToStaticMarkup(<SiteFooter company={companyFixture} locale="pl" />);
    expect(html).toMatch(/^<footer/);
    expect(html).toContain('Kontakt');
    expect(html).toContain(`© ${new Date().getFullYear()} Test CNC sp. z o.o.`);
  });
});

describe('SiteHeader', () => {
  it('renders the site name and the labelled main navigation', () => {
    const html = renderToStaticMarkup(<SiteHeader locale="pl" siteName="Test CNC" />);
    expect(html).toMatch(/^<header/);
    expect(html).toMatch(/<a [^>]*href="\/"[^>]*>Test CNC<\/a>/);
    expect(html).toContain('<nav aria-label="Główna nawigacja">');
    expect(html).toMatch(/<a [^>]*href="\/"[^>]*>Strona główna<\/a>/);
  });
});
