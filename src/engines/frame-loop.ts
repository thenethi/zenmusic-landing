type OnFrame = (now: number) => void;

const listeners = new Set<OnFrame>();
let request = 0;

function tick(now: number) {
  request = requestAnimationFrame(tick);
  for (const onFrame of listeners) onFrame(now);
}

/** One shared loop for everything that moves. It stops when nobody is listening. */
export function addFrame(onFrame: OnFrame): () => void {
  listeners.add(onFrame);
  if (!request) request = requestAnimationFrame(tick);
  return () => {
    listeners.delete(onFrame);
    if (!listeners.size) {
      cancelAnimationFrame(request);
      request = 0;
    }
  };
}
