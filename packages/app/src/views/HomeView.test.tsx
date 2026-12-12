import type { Company, Offer } from '@hub-cnc/content';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { type HomeProject, HomeView } from './HomeView';

const company: Company = {
  name: 'HUB-CNC',
  tagline: 'Toczenie CNC',
  description: 'Części na zamówienie.',
  address: { street: 'Krasne 961A', postalCode: '36-007', city: 'Krasne', country: 'PL' },
  seo: { title: 'HUB-CNC', description: 'x'.repeat(60) },
};

const offer = (id: string, slug: string, extra: Partial<Offer> = {}): Offer => ({
  id,
  slug,
  locale: 'pl',
  draft: false,
  order: 1,
  title: `Usługa ${id}`,
  lead: 'Opis usługi.',
  scope: ['Zakres'],
  materials: ['C45'],
  seo: { title: id, description: 'x'.repeat(60) },
  body: '## Opis',
  ...extra,
});

const offers = [
  offer('turning', 'toczenie-cnc', {
    dimensions: [
      { name: 'Maksymalna średnica części', value: 350, unit: 'mm' },
      { name: 'Przesuw Y', value: 500, unit: 'mm' },
      { name: 'Przesuw Z', value: 500, unit: 'mm' },
    ],
    series: { min: 1, max: 5000 },
  }),
  offer('spare-parts', 'dorabianie-czesci', {
    dimensions: [{ name: 'Maksymalna średnica części', value: 350, unit: 'mm' }],
    series: { min: 1, max: 50 },
  }),
];

const projects: HomeProject[] = Array.from({ length: 7 }, (_, index) => ({
  id: `p${index}`,
  title: `Realizacja ${index}`,
  summary: 'Wałek, C45, seria 200 szt.',
}));

const render = (props: Partial<Parameters<typeof HomeView>[0]> = {}) =>
  renderToStaticMarkup(<HomeView company={company} offers={offers} locale="pl" {...props} />);

describe('HomeView', () => {
  it('without E03 and E04 shows offers, figures and contact but no gallery or quote link', () => {
    const html = render();
    expect(html.match(/<h1/g)).toHaveLength(1);
    // next/link applies `trailingSlash` only inside a Next.js build.
    expect(html).toMatch(/href="\/oferta\/toczenie-cnc\/?"/);
    expect(html).toMatch(/href="\/oferta\/dorabianie-czesci\/?"/);
    expect(html).toContain('Zakres obróbki w liczbach');
    // Each distinct dimension once, equal values of different dimensions kept; series spans all offers.
    expect(html.match(/350 mm/g)).toHaveLength(1);
    expect(html.match(/500 mm/g)).toHaveLength(2);
    expect(html).toContain('1–5000 szt.');
    expect(html).not.toContain('Wybrane realizacje');
    expect(html).not.toContain('Wyślij zapytanie ofertowe');
    expect(html).not.toContain('href="tel:');
    // Without phone and e-mail nobody is asked to call or write.
    expect(html).not.toContain('Zadzwoń');
    expect(html).toContain('Telefon i adres e-mail uzupełnimy wkrótce');
  });

  it('with E03 and E04 shows at most six projects and the quote link', () => {
    const html = render({ projects, inquiryHref: '/wycena/' });
    expect(html).toContain('Wybrane realizacje');
    expect(html.match(/Realizacja \d/g)).toHaveLength(6);
    expect(html).toMatch(/href="\/wycena\/?">Wyślij zapytanie ofertowe/);
  });

  it('shows phone and e-mail as direct links when the company provides them', () => {
    const html = render({
      company: { ...company, phone: '+48 600 000 000', email: 'biuro@example.com' },
    });
    expect(html).toContain('href="tel:+48600000000"');
    expect(html).toContain('href="mailto:biuro@example.com"');
    expect(html).toContain('Zadzwoń lub napisz');
  });

  it('omits the figures section when no offer has confirmed numbers', () => {
    const html = render({ offers: [offer('turning', 'toczenie-cnc')] });
    expect(html).not.toContain('Zakres obróbki w liczbach');
  });
});
