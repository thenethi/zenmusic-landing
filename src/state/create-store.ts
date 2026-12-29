import { useSyncExternalStore } from 'react';

/** A value outside React that components can read and share. */
export function createStore<T>(initial: T) {
  let value = initial;
  const listeners = new Set<() => void>();
  const get = () => value;

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  return {
    get,
    set(next: T) {
      if (Object.is(next, value)) return;
      value = next;
      for (const listener of listeners) listener();
    },
    /** Hydration always starts from the initial value, to match the prerendered page. */
    use: () => useSyncExternalStore(subscribe, get, () => initial),
  };
}
