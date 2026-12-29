// Draws public/covers from the same shader the page uses. Run it after changing a cover in tracks.json:
//   node scripts/draw-covers.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { createServer } from 'vite';

const server = await createServer({ server: { port: 4199 }, logLevel: 'error' });
await server.listen();
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('http://localhost:4199/');

const covers = await page.evaluate(async () => {
  const { getCoverRenderer } = await import('/src/engines/liquid.ts');
  const { tracks } = await import('/src/data/tracks.ts');
  const draw = await getCoverRenderer();
  return tracks.map((track) => {
    const canvas = Object.assign(document.createElement('canvas'), { width: 152, height: 152 });
    draw(canvas, track);
    return [track.id, canvas.toDataURL('image/webp', 0.86).split(',')[1]];
  });
});

mkdirSync('public/covers', { recursive: true });
for (const [id, data] of covers) writeFileSync(`public/covers/${id}.webp`, Buffer.from(data, 'base64'));
console.log(`Drew ${covers.length} covers`);
await browser.close();
await server.close();
