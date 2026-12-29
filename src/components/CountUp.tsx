import { useEffect, useRef } from 'react';
import { addFrame } from '../engines/frame-loop';
import { useSeen } from '../hooks/use-seen';
import { useMoving } from '../state/motion';

const LASTS = 1400; // milliseconds
const show = (value: number) => value.toLocaleString('en-US');

/** Counts up to a number the first time it is seen. The page itself always holds the final number. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref);
  const moving = useMoving();

  useEffect(() => {
    const el = ref.current;
    if (!el || !seen || !moving) return;
    let start = 0;
    const stop = addFrame((now) => {
      start ||= now;
      const t = Math.min(1, (now - start) / LASTS);
      el.textContent = show(Math.round(to * (1 - (1 - t) ** 4)));
      if (t === 1) stop();
    });
    return () => {
      stop();
      el.textContent = show(to);
    };
  }, [seen, moving, to]);

  return <span ref={ref}>{show(to)}</span>;
}
