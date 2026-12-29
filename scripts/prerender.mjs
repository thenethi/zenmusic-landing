// Puts the rendered page and its styles into dist/index.html, so the first reply is enough to draw the page.
// Without this, a slow connection waits for a second trip before showing anything.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const { render } = await import(pathToFileURL('dist-ssr/entry-server.js').href);
const html = await readFile('dist/index.html', 'utf8');
const marker = '<!--app-->';
if (!html.includes(marker)) throw new Error(`dist/index.html has no ${marker} marker`);

const link = /<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/;
const sheet = html.match(link)?.[1];
if (!sheet) throw new Error('dist/index.html has no stylesheet to inline');
const css = await readFile(`dist/${sheet}`, 'utf8');

await writeFile('dist/index.html', html.replace(link, () => `<style>${css}</style>`).replace(marker, () => render()));
await rm('dist-ssr', { recursive: true });
console.log('Prerendered dist/index.html');
