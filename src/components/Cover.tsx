import { useEffect, useRef, type CSSProperties } from 'react';
import type { Track } from '../data/tracks';
import { addFrame } from '../engines/frame-loop';
import { getCoverRenderer } from '../engines/liquid';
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
  /** Shows the ready-made picture in public/covers until the cover moves, so the first screen needs no WebGL. */
  readyMade?: boolean;
  className?: string;
}

/** Cover art. */
export function Cover({ readyMade = false, ...props }: Props) {
  const moving = useMoving() && props.live;
  if (!readyMade) return <DrawnCover {...props} />;

  const src = `/covers/${props.track.id}.webp`;
  if (!moving) return <img src={src} width={props.width} height={props.height} className={props.className} alt="" />;
  // The picture stays behind the canvas until its first frame.
  return <DrawnCover {...props} style={{ backgroundImage: `url(${src})`, backgroundSize: 'cover' }} />;
}

/** Draws with WebGL once it is near the screen. */
function DrawnCover({ track, width, height, zoom = 1, live = false, className, style }: Omit<Props, 'readyMade'> & { style?: CSSProperties }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const near = useInView(canvas, { margin: '30% 0px' });
  const ready = usePageReady();
  const animate = useMoving() && live;

  useEffect(() => {
    const el = canvas.current;
    if (!el || !near || !ready) return;
    let stop: (() => void) | undefined;
    let cancelled = false;

    void getCoverRenderer().then((draw) => {
      if (cancelled) return;
      if (!animate) {
        draw(el, track, { zoom });
        return;
      }
      let level = 0;
      stop = addFrame((now) => {
        level = smoothLevel(level, getLevel());
        draw(el, track, { zoom, level, time: now / 700 });
      });
    });

    return () => {
      cancelled = true;
      stop?.();
    };
  }, [track, zoom, near, ready, animate]);

  return <canvas ref={canvas} width={width} height={height} className={className} style={style} aria-hidden="true" />;
}
