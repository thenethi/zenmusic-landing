import { expect, test } from 'vitest';
import { SHAPES } from '../engines/liquid';
import { getTrack, tracks } from './tracks';

test('there are 12 tracks with unique ids', () => {
  expect(new Set(tracks.map((t) => t.id)).size).toBe(12);
});

test.each(tracks)('$title is complete', (t) => {
  expect(t.length).toMatch(/^\d:\d\d$/);
  expect(t.tags.length).toBeGreaterThanOrEqual(4);
  expect(SHAPES).toContain(t.cover.shape);
  expect(t.cover.key).toMatch(/^#[0-9a-f]{6}$/);
  expect(t.cover.rim).toMatch(/^#[0-9a-f]{6}$/);
  expect(['pluck', 'keys', 'pulse', 'pad']).toContain(t.music.voice);
  expect(['none', 'low', 'full']).toContain(t.music.drums);
  expect(t.music.chords.map((c) => c.length)).toEqual([4, 4, 4, 4]);
});

test('an unknown id is an error, not a silent blank', () => {
  expect(() => getTrack('nope')).toThrow('Unknown track');
});

test('every track has a ready-made cover for the hero', () => {
  const files = Object.keys(import.meta.glob('/public/covers/*.webp')).map((path) => path.split('/').at(-1));
  expect(files.sort()).toEqual(tracks.map((t) => `${t.id}.webp`).sort());
});
