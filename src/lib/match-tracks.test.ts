import { expect, test } from 'vitest';
import { tracks } from '../data/tracks';
import { matchTracks, toWords } from './match-tracks';

const titles = (text: string) => matchTracks(text, tracks).map((m) => m.track.title);

test('the example from the brief finds fitting tracks, best first', () => {
  const found = matchTracks('warm acoustic, hopeful', tracks);
  expect(found[0]?.track.title).toBe('Porchlight');
  expect(found[0]?.matchedTags).toEqual(['warm', 'acoustic', 'hopeful']);
  expect(found.every((m) => m.matchedTags.length >= 2)).toBe(true);
});

test('punctuation, case, fillers and repeats do not matter', () => {
  expect(toWords('The WARM, warm & hopeful!')).toEqual(['warm', 'hopeful']);
});

test('a title can be searched', () => expect(titles('Undertow')).toEqual(['Undertow']));
test('never more than four results', () => expect(titles('synth').length).toBeLessThanOrEqual(4));
test.each(['', '   ', 'zzz', 'a an of'])('"%s" finds nothing', (text) => expect(titles(text)).toEqual([]));
test('every suggestion on the page finds something', () => {
  for (const s of ['tense strings', 'night synth', 'calm piano', 'energetic drums']) expect(titles(s)).not.toEqual([]);
});
