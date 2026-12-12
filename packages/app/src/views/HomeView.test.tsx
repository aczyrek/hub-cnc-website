import { getCompany, getSite, listOffers } from '@hub-cnc/content';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { DrawingProvider } from '../domains/inquiry/Drawing';
import { HomeView } from './HomeView';

vi.mock('server-only', () => ({}));
vi.mock('next/navigation', () => ({ useRouter: () => ({}) }));
const render = (direct = false) =>
  renderToStaticMarkup(
    <DrawingProvider>
      <HomeView
        company={{
          ...getCompany('pl'),
          ...(direct ? { phone: '+48 600 000 000', email: 'biuro@example.com' } : {}),
        }}
        site={getSite('pl')}
        offers={listOffers('pl')}
        locale="pl"
      />
    </DrawingProvider>,
  );
describe('HomeView', () => {
  it('shows only published offers and renders the complete section sequence', () => {
    const html = render();
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain('/uslugi/toczenie-cnc/');
    expect(html).toContain('/uslugi/dorabianie-czesci/');
    expect(html).not.toContain('/frezowanie-cnc/');
    expect(html).toContain('350 mm');
    expect(html).toContain('±0,02 mm');
    expect(html).toMatch(/Usługi.*Jak wygląda zlecenie.*Park maszynowy.*Realizacje.*Kontakt/s);
    expect(html).toContain('/zapytanie/');
    expect(html).not.toContain('href="tel:');
  });
  it('keeps direct contact links', () => {
    const html = render(true);
    expect(html).toContain('href="tel:+48600000000"');
    expect(html).toContain('href="mailto:biuro@example.com"');
  });
});
