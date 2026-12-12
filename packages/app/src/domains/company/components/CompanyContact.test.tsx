import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { companyFixture } from '../../../../test/fixtures';
import { CompanyContact } from './CompanyContact';

describe('CompanyContact', () => {
  const html = renderToStaticMarkup(<CompanyContact company={companyFixture} locale="pl" />);

  it('renders the address with mailto and a whitespace-free tel link', () => {
    expect(html).toContain('ul. Testowa 2');
    expect(html).toContain('12-345 Kraków');
    expect(html).toContain('href="mailto:biuro@test.example"');
    expect(html).toContain('href="tel:+48123456789"');
    expect(html).toContain('>+48 12 345 67 89<');
  });

  it('renders every opening hours entry', () => {
    expect(html).toContain('<li>Pon.–Pt.: 08:00–16:00</li>');
    expect(html).toContain('<li>Sob.: 09:00–13:00</li>');
  });

  it('labels both sections with their headings', () => {
    expect(html).toContain('aria-labelledby="footer-contact"');
    expect(html).toContain('id="footer-contact" class="font-semibold">Kontakt<');
    expect(html).toContain('id="footer-hours" class="font-semibold">Godziny pracy<');
  });
});
