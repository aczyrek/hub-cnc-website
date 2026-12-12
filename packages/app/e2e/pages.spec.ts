import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const catalog = '/oferta/';
const turning = '/uslugi/toczenie-cnc/';
const spareParts = '/uslugi/dorabianie-czesci/';
const ROUTES_TO_SCAN = [
  '/',
  catalog,
  turning,
  spareParts,
  '/zapytanie/',
  '/polityka-prywatnosci/',
  '/nie-istnieje/',
];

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
  await page
    .getByRole('banner')
    .getByRole('link', { name: /HUB-CNC/ })
    .click();
  await expect(page).toHaveURL('/');
});

test('home shows the full layout and leads to a quote', async ({ page, isMobile }) => {
  await page.goto('/');
  const main = page.getByRole('main');
  await expect(main.locator('h1')).toHaveText('Części toczone i frezowane według Twojego rysunku');
  for (const name of ['Usługi', 'Jak wygląda zlecenie', 'Park maszynowy', 'Realizacje', 'Kontakt'])
    await expect(main.getByRole('heading', { name, exact: true })).toBeVisible();
  await expect(main.getByRole('link', { name: /Frezowanie CNC/ })).toHaveCount(0);
  await expect(main.getByRole('link', { name: /Dorabianie części/ })).toBeVisible();
  if (isMobile) {
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(page.getByRole('navigation')).toBeVisible();
    await page.getByRole('button', { name: 'Menu' }).click();
    await main.getByRole('link', { name: 'Wyślij rysunek do wyceny' }).last().click();
  } else {
    await main.locator('input[type=file]').setInputFiles({
      name: 'detal.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4'),
    });
  }
  await expect(page).toHaveURL('/zapytanie/');
  if (!isMobile) await expect(page.getByRole('main')).toContainText('detal.pdf');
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
  await page.getByRole('main').getByRole('link', { name: 'Zobacz całą ofertę' }).click();
  if (await page.getByRole('button', { name: 'Menu' }).isVisible())
    await page.getByRole('button', { name: 'Menu' }).click();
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
  for (const heading of ['Materiały', 'Parametry', 'Masz rysunek? Wyślij go do wyceny']) {
    await expect(main.getByRole('heading', { level: 2, name: heading })).toBeVisible();
  }
  await expect(main.getByRole('listitem').filter({ hasText: '42CrMo4' })).toBeVisible();
  const parameters = main.locator('table');
  await expect(parameters.locator('th', { hasText: 'Maksymalna średnica części' })).toBeVisible();
  await expect(parameters.locator('td', { hasText: '350 mm' })).toBeVisible();
  await expect(parameters.locator('td', { hasText: '±0,02 mm' })).toBeVisible();
  await expect(parameters.locator('td', { hasText: '1–5000 szt.' })).toBeVisible();
  await main.locator('summary').click();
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
    main.getByRole('heading', { level: 2, name: 'Masz rysunek? Wyślij go do wyceny' }),
  ).toBeVisible();
  await expect(page.locator('input[type="file"]')).toHaveCount(0);
  await expect(main.locator('table')).not.toContainText('Tolerancja');
});

test('drafts and unknown offers return 404', async ({ request }) => {
  for (const path of ['/uslugi/frezowanie-cnc/', '/uslugi/nie-istnieje/']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test('the former offer redirects permanently to the service', async ({ request }) => {
  const response = await request.get('/oferta/toczenie-cnc/', { maxRedirects: 0 });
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
