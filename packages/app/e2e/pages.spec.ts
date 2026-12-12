import AxeBuilder from '@axe-core/playwright';
import { LOCALES, ROUTES } from '@hub-cnc/core';
import { expect, test } from '@playwright/test';

// Every key page from ROUTES, so a new route is checked without editing this file.
const KEY_PAGES = Object.values(ROUTES).flatMap((paths) =>
  LOCALES.map((locale) => (paths as Record<string, string>)[locale] ?? ''),
);
const ROUTES_TO_SCAN = [...KEY_PAGES, '/nie-istnieje/'];

for (const path of KEY_PAGES) {
  test(`${path} opens with status 200, a title and a heading`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/\S/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}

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
