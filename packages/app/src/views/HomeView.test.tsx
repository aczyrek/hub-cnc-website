import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { companyFixture } from '../../test/fixtures';
import { HomeView } from './HomeView';

describe('HomeView', () => {
  it('renders the company tagline as the only h1 and a mailto call to action', () => {
    const html = renderToStaticMarkup(<HomeView company={companyFixture} locale="pl" />);
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain('Testowe frezowanie</h1>');
    expect(html).toContain('Opis testowej firmy.');
    expect(html).toContain('Zapytaj o wycenę');
    expect(html).toContain('href="mailto:biuro@test.example"');
  });
});
