import raw from './tracks.json';

export interface Track {
  id: string;
  title: string;
  artist: string;
  length: string;
  tags: string[];
  /** Shape of the standing wave, and the colours of its two lights. */
  cover: { sym: number; k: number; key: string; rim: string };
  music: {
    bpm: number;
    voice: 'pluck' | 'keys' | 'pulse' | 'pad';
    drums: 'none' | 'low' | 'full';
    /** Four chords of four MIDI notes. */
    chords: number[][];
  };
}

/** Made-up demo tracks. `tracks.test.ts` checks that the file matches the type. */
export const tracks = raw as Track[];

export function getTrack(id: string): Track {
  const track = tracks.find((t) => t.id === id);
  if (!track) throw new Error(`Unknown track: ${id}`);
  return track;
}
