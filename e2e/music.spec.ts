import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('nothing plays until asked, and only one track plays at a time', async ({ page }) => {
  await expect(page.getByRole('button', { name: /^Pause (?!video|the quotes)/ })).toHaveCount(0);
  await page.getByRole('button', { name: 'Play Neon Laundry' }).click();
  await expect(page.getByRole('button', { name: 'Pause Neon Laundry' })).toBeVisible();
  await page.getByRole('button', { name: 'Next scene' }).click();
  await expect(page.getByRole('button', { name: 'Pause First Thaw' }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Pause Neon Laundry' })).toHaveCount(0);
});

test('the mini player appears away from the hero and can pause', async ({ page }) => {
  const mini = page.getByRole('region', { name: 'Now playing' });
  await page.getByRole('button', { name: 'Play Neon Laundry' }).click();
  await expect(mini).toHaveCount(0);
  await page.locator('#pay').scrollIntoViewIfNeeded();
  await mini.getByRole('button').click();
  await expect(mini).toHaveCount(0);
});

test('stems switch off, and come back after leaving', async ({ page }) => {
  const drums = page.getByRole('button', { name: 'Drums', exact: true });
  await page.getByRole('button', { name: 'Play the song' }).click();
  await expect(page.getByRole('button', { name: 'Pause the song' })).toBeVisible();
  await drums.click();
  await expect(drums).toHaveAttribute('aria-pressed', 'false');
  await page.locator('#access').scrollIntoViewIfNeeded();
  await expect(drums).toHaveAttribute('aria-pressed', 'true');
});

test('the license fee splits between the owners', async ({ page }) => {
  await page.getByRole('slider').focus();
  for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight');
  await expect(page.locator('#pay output')).toHaveText('$8,000');
  await expect(page.locator('#pay')).toContainText('$4,000');
  await expect(page.locator('#pay').getByText('$2,000')).toHaveCount(2);
});
