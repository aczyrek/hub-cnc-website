import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

async function accessibility(page: Page) {
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(result.violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => innerWidth),
  );
}
async function fill(page: Page) {
  await page.locator('#name').fill('Jan Testowy');
  await page.locator('#email').fill('jan@example.com');
  await page.locator('#quantity').fill('2');
  await page.locator('#consent').check();
}
test('errors link to inputs, a renamed file fails on the server and a replacement succeeds', async ({
  page,
}) => {
  await page.goto('/zapytanie/');
  const submit = page.locator('form button[type=submit]');
  await submit.click();
  const summary = page.locator('[role=alert]').first();
  await expect(summary).toBeFocused();
  await accessibility(page);
  await summary.getByRole('link', { name: /adres e-mail/ }).click();
  await expect(page.locator('#email')).toBeFocused();
  await fill(page);
  const drawing = page.locator('#drawing');
  const file = { name: 'detal.pdf', mimeType: 'application/pdf', buffer: Buffer.from('invalid') };
  await drawing.setInputFiles({ ...file, name: 'detal.exe' });
  await expect(page.locator('#drawing-error')).toContainText('PDF, STEP, DXF lub DWG');
  await drawing.setInputFiles(file);
  await submit.click();
  await expect(page.locator('#drawing-error')).toContainText('zawartość');
  await expect(page.locator('#name')).toHaveValue('Jan Testowy');
  await drawing.setInputFiles({ ...file, buffer: Buffer.from('%PDF-1.4') });
  await submit.click();
  await expect(page.locator('h1')).toHaveText('Dziękujemy, mamy Twój rysunek');
  await expect(page.getByRole('main')).toContainText('To symulacja');
  await expect(page.getByRole('main')).toContainText('detal.pdf');
  await accessibility(page);
});
test('a drawing can be removed and a detailed description sent instead', async ({ page }) => {
  await page.goto('/wycena/');
  await expect(page).toHaveURL('/zapytanie/');
  await fill(page);
  await page.locator('#drawing').setInputFiles({
    name: 'part.step',
    mimeType: 'application/octet-stream',
    buffer: Buffer.from('ISO-10303-21;'),
  });
  await page.getByRole('button', { name: 'Usuń pliki' }).click();
  await expect(page.locator('#drawing')).toHaveValue('');
  await page.locator('#message').fill('Potrzebuję odtworzyć część z wzoru.');
  await page.locator('form button[type=submit]').click();
  await expect(page.locator('h1')).toHaveText('Dziękujemy za opis części');
});

test('submission requires the current browser session', async ({ page, context }) => {
  await page.goto('/zapytanie/');
  await fill(page);
  await page.locator('#message').fill('Potrzebuję wykonać część z dostarczonego wzoru.');
  await context.clearCookies();
  await page.locator('form button[type=submit]').click();
  await expect(page.locator('form').getByRole('alert')).toContainText('Odśwież formularz');
  await expect(page.locator('form')).toBeVisible();
});
