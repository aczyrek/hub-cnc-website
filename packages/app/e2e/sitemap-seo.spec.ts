import { expect, test } from '@playwright/test';

// Scenario 4: every page listed in sitemap.xml is reachable and carries the SEO basics.
// The list is read from the live sitemap, so a new public page is covered without editing this file.
test('every sitemap page returns 200 and has a title, a meta description and one h1', async ({
  page,
  request,
}) => {
  const paths = await test.step('Given the pages listed in sitemap.xml', async () => {
    const response = await request.get('/sitemap.xml');
    expect(response.status()).toBe(200);
    const xml = await response.text();
    // <loc> carries the canonical site origin; the test server may run elsewhere, so keep the path only.
    return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc = '']) => new URL(loc).pathname);
  });
  expect(paths.length).toBeGreaterThan(0);

  for (const path of paths) {
    await test.step(`When ${path} is opened, then it is complete`, async () => {
      const response = await page.goto(path);
      expect.soft(response?.status(), `${path} status`).toBe(200);
      expect.soft((await page.title()).trim(), `${path} title`).not.toBe('');
      const description = page.locator('head meta[name="description"]');
      await expect.soft(description, `${path} meta description`).toHaveCount(1);
      expect
        .soft(((await description.first().getAttribute('content')) ?? '').trim(), path)
        .not.toBe('');
      await expect.soft(page.locator('h1'), `${path} h1`).toHaveCount(1);
    });
  }
});
