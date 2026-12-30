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

for (const width of [320, 360, 390, 844, 820, 1000, 1440, 1920]) {
  test(`no sideways scroll at ${width} px`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'sets its own sizes');
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

for (const [width, height] of [[360, 640], [390, 844], [768, 1024], [1366, 640], [1920, 900]] as const) {
  test(`the headline keeps to two lines, clear of the header, at ${width} x ${height}`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'sets its own sizes');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const header = await page.locator('header').boundingBox();
    const title = await page.locator('h1').boundingBox();
    const lineHeight = await page.locator('h1').evaluate((el) => parseFloat(getComputedStyle(el).lineHeight));
    expect(title?.height ?? Infinity).toBeLessThan(lineHeight * 2.6);
    expect(title?.y ?? 0).toBeGreaterThanOrEqual((header?.y ?? 0) + (header?.height ?? 0) - 8);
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

for (const width of [360, 821, 1000, 1440]) {
  test(`the header island fits at ${width} px and stays while scrolling`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'sets its own sizes');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => window.scrollTo(0, 3000));
    const inside = await page.locator('header').evaluate((el) => {
      const box = el.getBoundingClientRect();
      const last = el.lastElementChild?.getBoundingClientRect();
      return box.left >= 0 && box.right <= innerWidth && box.top >= 0 && box.top < 40 && !!last && last.right <= box.right;
    });
    expect(inside).toBe(true);
  });
}

test('step cards pile up under the header', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#how ol > li');
  await expect(cards).toHaveCount(5);
  await cards.nth(2).evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + innerHeight * 0.4, behavior: 'instant' }));
  const covered = () => cards.first().evaluate((el) => Number(getComputedStyle(el).getPropertyValue('--covered')));
  await expect.poll(covered).toBeGreaterThan(0.9);
  const tops = await cards.evaluateAll((all) => all.slice(0, 3).map((el) => el.getBoundingClientRect().top));
  expect(tops[0]).toBeGreaterThan(60);
  expect(tops[1]).toBeGreaterThan(tops[0] ?? 0);
  expect(tops[2]).toBeGreaterThan(tops[1] ?? 0);
  expect(tops[2]).toBeLessThan(140);
});

test('links glide to their section', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'the links are hidden on phones');
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'FAQ' }).click();
  await expect.poll(() => page.locator('#faq').evaluate((el) => Math.abs(Math.round(el.getBoundingClientRect().top)))).toBeLessThan(5);
});

test('the skip link moves focus to the content', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'keyboard only');
  await page.goto('/');
  await page.waitForTimeout(800);
  await page.getByRole('link', { name: 'Skip to content' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('film plays inside the footer name', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect.poll(() => page.locator('footer video').evaluate((v) => (v as HTMLVideoElement).currentTime), { timeout: 10000 }).toBeGreaterThan(0);
});

test('the mouse wheel eases, unless motion is reduced', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'touch keeps native scrolling');
  await page.goto('/');
  await expect(page.locator('html')).toHaveClass(/lenis/);
  await page.mouse.wheel(0, 600);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(500);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.waitForTimeout(800);
  await expect(page.locator('html')).not.toHaveClass(/lenis/);
});

test('the catalog shows all seven figures, and counting ends on the real number', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#catalog dl > div');
  await expect(cards).toHaveCount(7);
  await cards.first().scrollIntoViewIfNeeded();
  await expect(cards.first()).toContainText('100,000+');
  for (const [i, value] of ['1,000+', '10,000+', '11,000+', '60,000+', '20+', '1956 to 2026'].entries()) {
    await cards.nth(i + 1).scrollIntoViewIfNeeded();
    await expect(cards.nth(i + 1)).toContainText(value);
  }
});

test('the globe turns, and stops with the video', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'needs WebGL in the test machine');
  await page.goto('/');
  const card = page.locator('#start > div');
  await card.scrollIntoViewIfNeeded();
  await expect(card.locator('canvas')).toBeVisible();
  await page.waitForTimeout(2000);
  const first = await card.screenshot();
  await page.waitForTimeout(800);
  expect((await card.screenshot()).equals(first)).toBe(false);

  await page.getByRole('button', { name: 'Pause video' }).evaluate((el) => (el as HTMLElement).click());
  await page.waitForTimeout(2000);
  const still = await card.screenshot();
  await page.waitForTimeout(800);
  expect((await card.screenshot()).equals(still)).toBe(true);
});

test('the last button leads to the form', async ({ page }) => {
  await page.goto('/');
  await page.locator('#start').getByRole('link', { name: 'Request early access' }).click();
  await expect(page).toHaveURL(/#access$/);
  await expect(page.locator('#access')).toBeInViewport();
});

for (const [width, height] of [[667, 375], [844, 390], [932, 430]] as const) {
  test(`a phone on its side shows the main button and whole step cards at ${width} x ${height}`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'sets its own sizes');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const header = await page.locator('header').boundingBox();
    const title = await page.locator('h1').boundingBox();
    expect(title?.y ?? 0).toBeGreaterThanOrEqual((header?.y ?? 0) + (header?.height ?? 0) - 8);
    await expect(page.locator('main a[href="#access"]').first()).toBeInViewport({ ratio: 1 });
    // The lowest card in the pile has the least room.
    const last = page.locator('#how ol > li').last();
    const room = await last.evaluate((el) => innerHeight - parseFloat(getComputedStyle(el).top) - el.getBoundingClientRect().height);
    expect(room).toBeGreaterThanOrEqual(0);
    const clear = await page.locator('#how ol > li').evaluateAll((all) => all.every((li) => {
      const time = li.querySelector('span')?.getBoundingClientRect();
      const name = li.querySelector('h3')?.getBoundingClientRect();
      return !!time && !!name && name.top >= li.getBoundingClientRect().top && (name.top >= time.bottom || name.right <= time.left);
    }));
    expect(clear).toBe(true);
  });
}

for (const width of [320, 390, 768]) {
  test(`buttons and figures fit their boxes at ${width} px`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'sets its own sizes');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const problems = await page.evaluate(() => {
      const found: string[] = [];
      for (const button of document.querySelectorAll<HTMLElement>('main a[href="#access"], #access form button')) {
        const parent = button.parentElement?.getBoundingClientRect();
        if (button.scrollWidth > button.clientWidth + 1) found.push(`text cut: ${button.innerText}`);
        if (parent && button.getBoundingClientRect().right > parent.right + 1) found.push(`too wide: ${button.innerText}`);
      }
      const cards = [...document.querySelectorAll<HTMLElement>('#catalog dl > div')];
      for (const card of cards) if (card.scrollWidth > card.clientWidth) found.push(`figure cut: ${card.innerText}`);
      // Every row reaches the right edge, so there is no hole in the grid.
      const right = Math.max(...cards.map((c) => c.getBoundingClientRect().right));
      const rows = new Map<number, number>();
      for (const c of cards) {
        const box = c.getBoundingClientRect();
        rows.set(Math.round(box.top), Math.max(rows.get(Math.round(box.top)) ?? 0, box.right));
      }
      for (const end of rows.values()) if (right - end > 1) found.push('hole in the figures');
      return found;
    });
    expect(problems).toEqual([]);
  });
}

test('the first reply is enough to draw the page', async ({ page }) => {
  const sheets: string[] = [];
  page.on('request', (request) => request.resourceType() === 'stylesheet' && sheets.push(request.url()));
  await page.goto('/');
  expect(sheets).toEqual([]);
  await expect(page.locator('h1')).toHaveCSS('font-weight', '700');
});

test('opening the page compiles no shader, and covers still draw further down', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'needs WebGL in the test machine');
  await page.addInitScript(() => {
    const proto = WebGLRenderingContext.prototype;
    const { linkProgram } = proto;
    Object.assign(window, { links: 0 });
    proto.linkProgram = function (program) {
      (window as unknown as { links: number }).links++;
      linkProgram.call(this, program);
    };
  });
  await page.goto('/');
  await page.waitForTimeout(1500);
  expect(await page.evaluate(() => (window as unknown as { links: number }).links)).toBe(0);
  const cover = page.locator('#search canvas').first();
  await cover.scrollIntoViewIfNeeded();
  await expect.poll(() => cover.evaluate((el) => (el as HTMLCanvasElement).getContext('2d')?.getImageData(240, 300, 1, 1).data[3])).toBe(255);
});

test('the hero cover is a picture until music plays', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'needs WebGL in the test machine');
  // Phones up to 400 px wide show the song without its cover.
  await page.setViewportSize({ width: 820, height: 900 });
  await page.goto('/');
  const hero = page.getByRole('region', { name: 'Introduction' });
  await expect(hero.locator('img[src*="/covers/"]')).toBeVisible();
  await page.getByRole('button', { name: 'Play Neon Laundry' }).click();
  await expect.poll(() => hero.locator('canvas').evaluate((el) => (el as HTMLCanvasElement).getContext('2d')?.getImageData(76, 76, 1, 1).data[3])).toBe(255);
});

test('phones show one card at a time, and every card can be swiped to', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  for (const row of [page.locator('#search ul').first(), page.getByRole('region', { name: 'Features, scroll sideways' })]) {
    await row.scrollIntoViewIfNeeded();
    const cards = row.locator(':scope > *');
    const tops = await cards.evaluateAll((els) => els.map((el) => (el as HTMLElement).offsetTop));
    expect(new Set(tops).size).toBe(1);
    await cards.last().scrollIntoViewIfNeeded();
    await expect(cards.last()).toBeInViewport({ ratio: 0.5 });
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('the features grid takes no keyboard stop when nothing scrolls', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('#features h3').first()).toBeAttached();
  await expect(page.getByRole('region', { name: 'Features, scroll sideways' })).toHaveCount(0);
});

for (const width of [390, 1280, 1350, 1440]) {
  test(`nothing jumps when the font arrives late, at ${width} px`, async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'only Chromium reports layout shifts');
    await page.setViewportSize({ width, height: 800 });
    await page.route('**/*.woff2', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 600));
      await route.continue();
    });
    await page.addInitScript(() => {
      const shifts: number[] = [];
      Object.assign(window, { shifts });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) shifts.push((entry as PerformanceEntry & { value: number }).value);
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    const total = await page.evaluate(() => (window as unknown as { shifts: number[] }).shifts.reduce((sum, shift) => sum + shift, 0));
    expect(total).toBeLessThan(0.05);
  });
}
