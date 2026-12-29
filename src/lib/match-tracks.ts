import type { Track } from '../data/tracks';

const FILLERS = new Set(['and', 'the', 'for', 'with', 'but', 'not', 'too']);
const MAX_RESULTS = 4;

export interface Match {
  track: Track;
  /** The tags the visitor asked for, so the page can highlight them. */
  matchedTags: string[];
}

export function toWords(text: string): string[] {
  const words = text.toLowerCase().split(/[^a-z]+/);
  return [...new Set(words.filter((w) => w.length > 2 && !FILLERS.has(w)))];
}

/** Tracks that fit at least half of the words, best first. */
export function matchTracks(text: string, tracks: Track[]): Match[] {
  const words = toWords(text);
  if (!words.length) return [];

  return tracks
    .map((track) => {
      const known = new Set([...toWords(track.title), ...track.tags]);
      const score = words.filter((w) => known.has(w)).length;
      return { track, score, matchedTags: track.tags.filter((tag) => words.includes(tag)) };
    })
    .filter(({ score }) => score >= words.length / 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS)
    .map(({ track, matchedTags }) => ({ track, matchedTags }));
}
