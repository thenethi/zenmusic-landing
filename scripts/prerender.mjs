// Puts the rendered page into dist/index.html, so the content shows before any script runs.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const { render } = await import(pathToFileURL('dist-ssr/entry-server.js').href);
const html = await readFile('dist/index.html', 'utf8');
const marker = '<!--app-->';
if (!html.includes(marker)) throw new Error(`dist/index.html has no ${marker} marker`);
await writeFile('dist/index.html', html.replace(marker, () => render()));
await rm('dist-ssr', { recursive: true });
console.log('Prerendered dist/index.html');
