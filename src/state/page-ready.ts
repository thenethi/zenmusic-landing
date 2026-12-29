import { createStore } from './create-store';

const ready = createStore(false);

/** True once the page has loaded and the browser is idle, so heavy work never delays the first view. */
export const usePageReady = ready.use;

export function watchPageReady() {
  const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 200));
  const start = () => idle(() => ready.set(true));
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}
