import { useSyncExternalStore } from 'react';
import { createStore } from './create-store';

const QUERY = '(prefers-reduced-motion: reduce)';

/** What the visitor chose with the video button. Null until they press it. */
const choice = createStore<boolean | null>(null);

function subscribe(listener: () => void) {
  const query = window.matchMedia(QUERY);
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}

export const useReducedMotion = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);

/** True when film and canvases may move. A press on the button beats the system setting. */
export function useMoving() {
  const reduced = useReducedMotion();
  return choice.use() ?? !reduced;
}

export const setMoving = (on: boolean) => choice.set(on);
