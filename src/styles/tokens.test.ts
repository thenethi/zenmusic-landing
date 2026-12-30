import { globSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const read = (pattern: string) => Object.fromEntries(globSync(pattern).map((file) => [file, readFileSync(file, 'utf8')]));
const sheets = read('src/**/*.css');
const scripts = read('src/**/*.tsx');

const lines = Object.entries(sheets)
  .filter(([file]) => !file.endsWith('tokens.css'))
  .flatMap(([file, css]) => css.split('\n').map((text) => ({ file, text: text.trim() })));
const breaking = (rule: (text: string) => boolean) => lines.filter(({ text }) => rule(text));

test('the style sheets are found', () => expect(lines.length).toBeGreaterThan(500));

test('colours come from tokens', () => {
  expect(breaking((text) => /#[\da-f]{3,8}\b|\b(rgb|hsl)a?\(/i.test(text))).toEqual([]);
});

test('type sizes come from tokens', () => {
  expect(breaking((text) => /^font-size:/.test(text) && !/^font-size: (var\(--t-[\w-]+\)|inherit);/.test(text))).toEqual([]);
});

test('spacing comes from tokens, apart from 1 px corrections', () => {
  expect(breaking((text) => /^(padding|margin|gap|row-gap|column-gap)[\w-]*:/.test(text) && /\d(px|rem|vw)/.test(text.replace(/\b1px/g, '')))).toEqual([]);
});

test('every token that is used exists', () => {
  const css = Object.values(sheets).join('\n');
  const defined = new Set([...(css + Object.values(scripts).join('\n')).matchAll(/(--[\w-]+)'?:/g)].map((match) => match[1]));
  const used = new Set([...css.matchAll(/var\((--[\w-]+)\)/g)].map((match) => match[1]));
  expect([...used].filter((name) => !defined.has(name))).toEqual([]);
});
