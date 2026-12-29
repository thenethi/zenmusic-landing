import { useEffect, useRef } from 'react';
import type { Track } from '../data/tracks';
import { addFrame } from '../engines/frame-loop';
import { drawCover, type Look } from '../engines/liquid';
import { getLevel, smoothLevel, type Layer } from '../engines/synth';
import { useInView } from '../hooks/use-in-view';
import { useMoving } from '../state/motion';

interface Props {
  layer: Layer;
  look: Track;
  zoom: number;
  /** Follow the sound of this layer. */
  live: boolean;
}

const MAX_WIDTH = 900;

/** A long liquid strip that moves with one layer of the song. */
export function LayerStrip({ layer, look, zoom, live }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const near = useInView(canvas, { margin: '10% 0px' });
  const animate = useMoving() && live;

  useEffect(() => {
    const el = canvas.current;
    if (!el || !near) return;
    const paint = (extra: Partial<Look>) => {
      const width = Math.min(MAX_WIDTH, el.clientWidth);
      const height = Math.round((width * el.clientHeight) / el.clientWidth);
      if (el.width !== width) el.width = width;
      if (el.height !== height) el.height = height;
      drawCover(el, look, { strip: 1, zoom, ...extra });
    };
    if (!animate) {
      paint({});
      return;
    }
    let level = 0;
    return addFrame((now) => {
      level = smoothLevel(level, getLevel(layer));
      paint({ level: level * 2, time: now / 1100 });
    });
  }, [layer, look, zoom, near, animate]);

  return <canvas ref={canvas} aria-hidden="true" />;
}
