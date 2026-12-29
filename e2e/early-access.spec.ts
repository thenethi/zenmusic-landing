import { expect, test, type Page } from '@playwright/test';

const send = (page: Page) => page.locator('#access').getByRole('button', { name: 'Request early access' });

async function fill(page: Page, email: string) {
  await page.locator('#access').getByText('Buyer', { exact: true }).click();
  await page.getByLabel('Name', { exact: true }).fill('Sam');
  await page.getByLabel('Work email').fill(email);
  await page.getByLabel('Company').fill('Studio');
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('an empty form names every problem and focuses the first', async ({ page }) => {
  await send(page).click();
  for (const message of ['Choose buyer or rights holder.', 'Enter your name.', 'Enter your work email.', 'Enter your company.']) {
    await expect(page.getByText(message)).toBeVisible();
  }
  await expect(page.getByRole('radio', { name: 'Buyer' })).toBeFocused();
});

test('a bad email is explained, and the message clears while typing', async ({ page }) => {
  await fill(page, 'sam@studio');
  await send(page).click();
  await expect(page.getByLabel('Work email')).toBeFocused();
  await page.getByLabel('Work email').pressSequentially('.com');
  await expect(page.getByText('Enter an email like')).toHaveCount(0);
});

test('success says that nothing was sent', async ({ page }) => {
  await fill(page, 'sam@studio.com');
  await send(page).click();
  await expect(page.getByRole('button', { name: 'Sending' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'You’re on the list, Sam' })).toBeVisible();
  await expect(page.getByText('nothing was sent')).toBeVisible();
});

test('a failed request keeps what was typed', async ({ page }) => {
  await fill(page, 'error@studio.com');
  await send(page).click();
  await expect(page.getByRole('alert')).toContainText('didn’t go through');
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('Sam');
});

test('the audience panels fill in the role', async ({ page }) => {
  await page.getByRole('link', { name: 'Join as a rights holder' }).click();
  await expect(page.getByRole('radio', { name: 'Rights holder' })).toBeChecked();
});
