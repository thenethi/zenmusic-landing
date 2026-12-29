import { useEffect, useRef } from 'react';
import type { Track } from '../data/tracks';
import { addFrame } from '../engines/frame-loop';
import { drawCover } from '../engines/liquid';
import { getLevel, smoothLevel } from '../engines/synth';
import { useInView } from '../hooks/use-in-view';
import { useMoving } from '../state/motion';
import { usePageReady } from '../state/page-ready';

interface Props {
  track: Track;
  width: number;
  height: number;
  /** Above 1 shows more of the pattern. */
  zoom?: number;
  /** Moves with the sound. Without it the cover is a still picture. */
  live?: boolean;
  className?: string;
}

/** Cover art, drawn once it is near the screen. */
export function Cover({ track, width, height, zoom = 1, live = false, className }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const near = useInView(canvas, { margin: '30% 0px' });
  const ready = usePageReady();
  const animate = useMoving() && live;

  useEffect(() => {
    const el = canvas.current;
    if (!el || !near || !ready) return;
    if (!animate) {
      drawCover(el, track, { zoom });
      return;
    }
    let level = 0;
    return addFrame((now) => {
      level = smoothLevel(level, getLevel());
      drawCover(el, track, { zoom, level, time: now / 700 });
    });
  }, [track, zoom, near, ready, animate]);

  return <canvas ref={canvas} width={width} height={height} className={className} aria-hidden="true" />;
}
