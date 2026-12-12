import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const catalog = '/oferta/';
const turning = '/oferta/toczenie-cnc/';
const spareParts = '/oferta/dorabianie-czesci/';
const ROUTES_TO_SCAN = ['/', catalog, turning, spareParts, '/nie-istnieje/'];

for (const path of ROUTES_TO_SCAN) {
  test(`${path} has no axe violations (WCAG 2.2 AA)`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test(`${path} has exactly one h1 and the landmarks`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('banner')).toBeVisible();
    await expect(page.getByRole('main')).toBeVisible();
    await expect(page.getByRole('contentinfo')).toBeVisible();
  });
}

test('home page is served with security headers and without X-Powered-By', async ({ request }) => {
  const response = await request.get('/');
  expect(response.status()).toBe(200);
  const headers = response.headers();
  expect(headers['x-powered-by']).toBeUndefined();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['strict-transport-security']).toContain('max-age=');
  expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
});

test('unknown path returns 404', async ({ request }) => {
  const response = await request.get('/nie-istnieje/');
  expect(response.status()).toBe(404);
});

test('skip link is the first focusable element and moves focus to main', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Przejdź do treści' });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('page has no horizontal overflow', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);
});

test('home metadata and shared navigation and contact survive a 404', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/HUB-CNC/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /^https?:\/\/[^/]+\/$/,
  );
  await page.goto('/nie-istnieje/');
  await expect(page.getByRole('contentinfo')).toContainText('HUB-CNC');
  await page.getByRole('navigation').getByRole('link', { name: 'Strona główna' }).click();
  await expect(page).toHaveURL('/');
});

test('home keeps its headline, description and direct contact without a quote link', async ({
  page,
}) => {
  await page.goto('/');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText(
    'Frezowanie i toczenie CNC oraz produkcja części na zamówienie',
  );
  await expect(main).toContainText('od prototypów po serie produkcyjne');
  await expect(main.getByRole('link', { name: /ofert/i }).first()).toHaveAttribute(
    'href',
    '/oferta/',
  );
  await expect(page.getByRole('contentinfo')).toContainText('Krasne 961A');
  // E02 O1: published services, the working range in numbers and direct contact.
  const services = main.getByRole('region', { name: 'Usługi CNC' });
  await expect(services.getByRole('heading', { level: 3 })).toHaveText([
    'Toczenie CNC',
    'Dorabianie części zamiennych',
  ]);
  await expect(services.getByRole('link', { name: 'Frezowanie CNC' })).toHaveCount(0);
  const facts = main.getByRole('region', { name: 'Zakres obróbki w liczbach' });
  await expect(facts.locator('dd')).toHaveText(['350 mm', '800 mm', '1–5000 szt.']);
  await expect(main.getByRole('region', { name: 'Kontakt' })).toBeVisible();
  // E03 is not live yet: an empty gallery is omitted.
  await expect(main.getByRole('region', { name: 'Wybrane realizacje' })).toHaveCount(0);
  await services.getByRole('link', { name: 'Dorabianie części zamiennych' }).click();
  await expect(page).toHaveURL('/oferta/dorabianie-czesci/');
  await page.goto('/');
  // E04 is not live yet: no link may lead to a quote form.
  await expect(page.locator('a[href*="wycen"], a[href*="zapytanie"]')).toHaveCount(0);
});

test('offer detail has its own metadata, Service JSON-LD and the company address', async ({
  page,
}) => {
  await page.goto('/');
  const script = page.locator('script[type="application/ld+json"]');
  const business = JSON.parse((await script.textContent()) ?? '');
  expect(business).toMatchObject({
    '@type': 'LocalBusiness',
    name: 'HUB-CNC',
    address: { streetAddress: 'Krasne 961A', postalCode: '36-007' },
  });
  const nav = page.getByRole('navigation');
  await nav.getByRole('link', { name: 'Oferta' }).click();
  await expect(page).toHaveURL(catalog);
  await expect(nav.locator('[aria-current="page"]')).toHaveText('Oferta');
  await expect(nav.locator('[aria-current="page"]')).toHaveCSS('text-decoration-line', 'underline');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Oferta obróbki CNC');
  const cards = page.getByRole('main').getByRole('listitem');
  await expect(cards).toHaveCount(2);
  await expect(page.getByRole('link', { name: 'Frezowanie CNC' })).toHaveCount(0);

  await page.getByRole('link', { name: 'Toczenie CNC' }).click();
  await expect(page).toHaveURL(turning);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Toczenie CNC');
  await expect(page).toHaveTitle(/Toczenie CNC/);
  const url = new URL(turning, business.url).href;
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', url);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', url);
  const [service, breadcrumbs] = JSON.parse((await script.textContent()) ?? '');
  expect(service).toMatchObject({
    '@type': 'Service',
    name: 'Toczenie CNC',
    url,
    provider: { '@id': business['@id'] },
  });
  expect(breadcrumbs.itemListElement.map((item: { item: string }) => item.item)).toEqual([
    business.url,
    new URL(catalog, business.url).href,
    url,
  ]);
  await expect(page.getByRole('contentinfo')).toContainText(business.address.streetAddress);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(
    false,
  );
});

test('offer detail lists scope, materials and parameters with units', async ({ page }) => {
  await page.goto(turning);
  const main = page.getByRole('main');
  for (const heading of ['Zakres usługi', 'Materiały', 'Parametry', 'Kontakt w sprawie usługi']) {
    await expect(main.getByRole('heading', { level: 2, name: heading })).toBeVisible();
  }
  await expect(main.getByRole('listitem').filter({ hasText: '42CrMo4' })).toBeVisible();
  const parameters = main.locator('dl');
  await expect(parameters.locator('dt', { hasText: 'Maksymalna średnica toczenia' })).toBeVisible();
  await expect(parameters.locator('dd', { hasText: '350 mm' })).toBeVisible();
  await expect(parameters.locator('dd', { hasText: '±0,02 mm' })).toBeVisible();
  await expect(parameters.locator('dd', { hasText: '1–5000 szt.' })).toBeVisible();
  await expect(
    main.getByRole('heading', { level: 2, name: 'Co przygotować do wyceny?' }),
  ).toBeVisible();
});

test('spare parts can be requested from a sample, without CAD or file upload', async ({ page }) => {
  await page.goto(spareParts);
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText('Dorabianie części zamiennych');
  await expect(main).toContainText('Nie musisz mieć dokumentacji CAD');
  await expect(
    main.getByRole('heading', { level: 2, name: 'Kontakt w sprawie usługi' }),
  ).toBeVisible();
  await expect(page.locator('input[type="file"]')).toHaveCount(0);
  await expect(main.locator('dl')).not.toContainText('Tolerancja');
});

test('drafts and unknown offers return 404', async ({ request }) => {
  for (const path of ['/oferta/frezowanie-cnc/', '/oferta/nie-istnieje/']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test('the former turning URL redirects permanently to the offer', async ({ request }) => {
  const response = await request.get('/uslugi/toczenie-cnc/', { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe(turning);
});

test('sitemap lists every public page once and robots points to it', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  const sitemapUrl = robots.match(/^Sitemap: (.+)$/m)?.[1] ?? '';
  expect(sitemapUrl).toMatch(/\/sitemap\.xml$/);
  const xml = await (await request.get(new URL(sitemapUrl).pathname)).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    ([, loc = '']) => new URL(loc).pathname,
  );
  expect(paths).toEqual(['/', catalog, turning, spareParts]);
});
