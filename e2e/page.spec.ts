import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('the page is complete without JavaScript', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Every scene has its song');
  await expect(page.getByRole('heading', { name: 'Porchlight' })).toBeAttached();
});

test('loads without errors, including hydration', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
  await page.goto('/');
  await page.waitForTimeout(1000);
  expect(problems).toEqual([]);
});

for (const width of [360, 390, 820, 1000, 1440, 1920]) {
  test(`no sideways scroll at ${width} px`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'sets its own sizes');
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test('passes automated WCAG 2.1 AA checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([]);
});

test('film waits for the page, then plays and can be paused', async ({ page }) => {
  await page.goto('/');
  const running = () => page.evaluate(() => [...document.querySelectorAll('video')].filter((v) => !v.paused).length);
  await expect.poll(running).toBe(1);
  await page.getByRole('button', { name: 'Pause video' }).click();
  await expect.poll(running).toBe(0);
});

test('reduced motion loads no film at all', async ({ page }) => {
  const clips: string[] = [];
  page.on('request', (request) => request.url().endsWith('.mp4') && clips.push(request.url()));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('#catalog').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  expect(clips).toEqual([]);
});

test('questions start closed on phones', async ({ page }, info) => {
  await page.goto('/');
  await expect(page.locator('details[open]')).toHaveCount(info.project.name === 'phone' ? 0 : 1);
});
