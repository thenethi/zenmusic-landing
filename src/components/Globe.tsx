import { useEffect, useRef } from 'react';
import type { Globe as Instance } from 'cobe';
import { addFrame } from '../engines/frame-loop';
import { createGlobe } from '../engines/globe';
import { useInView } from '../hooks/use-in-view';
import { useMoving } from '../state/motion';
import { usePageReady } from '../state/page-ready';

const TURN = (Math.PI * 2) / 40_000; // one turn in 40 seconds
const START = 5.75; // opens on the Atlantic, turning towards the Americas

/** A slowly turning globe. Fills its parent, which must be square. */
export function Globe({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const phi = useRef(START);
  const near = useInView(box, { margin: '25% 0px' });
  const ready = usePageReady();
  const moving = useMoving();
  const show = near && ready;

  useEffect(() => {
    const el = box.current;
    if (!el || !show) return;
    // The library wraps its canvas in an element of its own, so React must not own the canvas.
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'width:100%;height:100%';
    el.replaceChildren(canvas);

    let globe: Instance | null = null;
    let stop: (() => void) | null = null;
    let cancelled = false;

    const resize = new ResizeObserver(() => globe?.update({ width: el.clientWidth, height: el.clientWidth }));

    createGlobe(canvas, el.clientWidth).then(
      (made) => {
        if (cancelled) {
          made.destroy();
          return;
        }
        globe = made;
        resize.observe(el);
        made.update({ phi: phi.current });
        if (!moving) return;
        let last = 0;
        stop = addFrame((now) => {
          // A long gap means the tab was asleep, so do not jump.
          phi.current += TURN * Math.min(last ? now - last : 0, 50);
          last = now;
          made.update({ phi: phi.current });
        });
      },
      () => {
        // The globe is decoration. Without it the section is still complete.
      },
    );

    return () => {
      cancelled = true;
      stop?.();
      resize.disconnect();
      globe?.destroy();
      el.replaceChildren();
    };
  }, [show, moving]);

  return <div ref={box} className={className} aria-hidden="true" />;
}
