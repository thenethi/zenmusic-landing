import { useEffect, useRef } from 'react';
import { getTrack } from '../data/tracks';
import { addFrame } from '../engines/frame-loop';
import { createLiquid, type Draw, type Look } from '../engines/liquid';
import { getLevel, smoothLevel } from '../engines/synth';
import { useInView } from '../hooks/use-in-view';
import { useMoving } from '../state/motion';
import { usePlaying } from '../state/player';

const AT_REST = getTrack('porchlight');
const CENTRE: Look['at'] = [0.5, 0.6];
const SLOW_FRAME = 28; // milliseconds

/** A large live surface that moves with the music and the pointer. Fills its parent. */
export function LiquidSurface({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const liquid = useRef<Promise<Draw | null>>(null);
  const near = useInView(canvas, { margin: '20% 0px' });
  const moving = useMoving();
  const track = usePlaying() ?? AT_REST;

  useEffect(() => {
    const el = canvas.current;
    const area = el?.parentElement;
    if (!el || !area || !near) return;
    let quality = 1;
    const fit = () => {
      const scale = Math.min(window.devicePixelRatio, 1.5) * quality;
      const width = Math.round(el.clientWidth * scale);
      const height = Math.round(el.clientHeight * scale);
      // Resizing clears the canvas, so small changes are ignored.
      if (Math.abs(el.width - width) > 8) el.width = width;
      if (Math.abs(el.height - height) > 8) el.height = height;
    };

    let level = 0;
    let press = 0;
    let last = 0;
    let frames = 0;
    let pointer: Look['pointer'] = [9, 9];

    const onMove = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const unit = Math.min(box.width, box.height) / 2;
      pointer = [(event.clientX - box.left - box.width * CENTRE[0]) / unit, -(event.clientY - box.top - box.height * (1 - CENTRE[1])) / unit];
      press = 1;
    };

    let stop: (() => void) | undefined;
    let cancelled = false;

    liquid.current ??= createLiquid(el);
    void liquid.current.then((paint) => {
      if (!paint || cancelled) return;
      if (!moving) {
        fit();
        paint(track, { at: CENTRE });
        return;
      }
      area.addEventListener('pointermove', onMove);
      stop = addFrame((now) => {
        const gap = now - last;
        last = now;
        // Slower devices get fewer pixels instead of fewer frames.
        if (frames++ > 20 && gap > SLOW_FRAME && gap < 400) quality = Math.max(0.45, quality * 0.985);
        fit();
        level = smoothLevel(level, getLevel());
        press *= 0.985;
        paint(track, { at: CENTRE, time: now / 900, level, pointer, press });
      });
    });

    return () => {
      cancelled = true;
      stop?.();
      area.removeEventListener('pointermove', onMove);
    };
  }, [near, moving, track]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
