import { useEffect } from 'react';
import type { Track } from '../data/tracks';
import { startTrack, stopTrack } from '../engines/synth';
import { createStore } from './create-store';

/** The track that is playing now, or null. One track at a time for the whole page. */
const playing = createStore<Track | null>(null);

/** How many places with their own player controls are on screen. */
const controlsOnScreen = createStore(0);

export const usePlaying = playing.use;

export function play(track: Track) {
  try {
    startTrack(track);
    playing.set(track);
  } catch {
    // No Web Audio here. Every button goes back to "play".
    playing.set(null);
  }
}

export function pause() {
  stopTrack();
  playing.set(null);
}

export const togglePlay = (track: Track) => (playing.get()?.id === track.id ? pause() : play(track));

/** Hides the mini player while a section that has its own controls is visible. */
export function useOwnControls(visible: boolean) {
  useEffect(() => {
    if (!visible) return;
    controlsOnScreen.set(controlsOnScreen.get() + 1);
    return () => controlsOnScreen.set(controlsOnScreen.get() - 1);
  }, [visible]);
}

export const useMiniPlayerTrack = () => {
  const track = playing.use();
  return controlsOnScreen.use() ? null : track;
};
