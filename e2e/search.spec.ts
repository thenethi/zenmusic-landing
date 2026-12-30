import { expect, test, type Page } from '@playwright/test';

async function search(page: Page, text: string) {
  await page.getByRole('searchbox').fill(text);
  await page.getByRole('searchbox').press('Enter');
}

const status = (page: Page) => page.locator('#search').getByRole('status');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('the example from the brief returns fitting tracks', async ({ page }) => {
  await search(page, 'warm acoustic, hopeful');
  await expect(status(page)).toHaveText('Searching');
  await expect(status(page)).toHaveText('4 tracks fit');
  await expect(page.locator('#search li h3').first()).toHaveText('Porchlight');
});

test('no results explains what to try', async ({ page }) => {
  await search(page, 'zzz');
  await expect(page.getByRole('heading', { name: 'Nothing here sounds like that' })).toBeVisible();
});

test('a failed search can be retried', async ({ page }) => {
  await search(page, 'error');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(status(page)).toHaveText('Searching');
  await expect(status(page)).toHaveText('Search failed');
});

test('a newer search wins over an older one', async ({ page }) => {
  await search(page, 'error');
  await page.getByRole('button', { name: 'Calm Piano' }).click();
  await expect(page.locator('#search li h3').first()).toHaveText('Slow Tide');
  await page.waitForTimeout(800);
  await expect(status(page)).not.toHaveText('Search failed');
});

test('requesting a track opens the form for that track', async ({ page }) => {
  await page.getByRole('link', { name: 'Request Porchlight' }).click();
  await expect(page.getByText('Your request is about “Porchlight”.')).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Buyer' })).toBeChecked();
});
