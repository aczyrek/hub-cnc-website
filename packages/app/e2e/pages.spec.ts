import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const turning = '/uslugi/toczenie-cnc/';
const ROUTES_TO_SCAN = ['/', turning, '/nie-istnieje/'];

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

test('turning has its own metadata and shares the company address', async ({ page }) => {
  await page.goto('/');
  const script = page.locator('script[type="application/ld+json"]');
  const business = JSON.parse((await script.textContent()) ?? '');
  expect(business).toMatchObject({
    '@type': 'LocalBusiness',
    name: 'HUB-CNC',
    address: { streetAddress: 'Krasne 961A', postalCode: '36-007' },
  });
  const nav = page.getByRole('navigation');
  await nav.getByRole('link', { name: 'Toczenie CNC' }).click();
  await expect(page).toHaveURL(turning);
  await expect(nav.locator('[aria-current="page"]')).toHaveText('Toczenie CNC');
  await expect(nav.locator('[aria-current="page"]')).toHaveCSS('text-decoration-line', 'underline');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Toczenie CNC');
  await expect(page).toHaveTitle(/Toczenie CNC/);
  const url = new URL(turning, business.url).href;
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', url);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', url);
  await expect(script).toHaveCount(0);
  await expect(page.getByRole('contentinfo')).toContainText(business.address.streetAddress);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(
    false,
  );
});
