import { tracks } from '../data/tracks';
import { matchTracks, type Match } from '../lib/match-tracks';
import { simulateRequest } from './request';

/** Type this to see the failed state. */
const ERROR_WORD = 'error';

export const searchTracks = (text: string, signal?: AbortSignal): Promise<Match[]> =>
  simulateRequest(() => matchTracks(text, tracks), {
    delay: 700,
    fail: text.trim().toLowerCase() === ERROR_WORD,
    signal,
  });
