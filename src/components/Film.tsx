import { useEffect, useRef, useState } from 'react';
import type { Clip } from '../data/clips';
import { useInView } from '../hooks/use-in-view';
import { cx } from '../lib/cx';
import { useMoving } from '../state/motion';
import { usePageReady } from '../state/page-ready';
import styles from './Film.module.css';

interface Props {
  clip: Clip;
  /** False when something else covers the clip, so it can rest. */
  active?: boolean;
  /** Loads the poster straight away. Only for the first screen. */
  priority?: boolean;
  /** Flips the picture on wide screens, to keep a person clear of the headline. */
  mirrored?: boolean;
}

/** Background video. The poster shows until the clip really plays, and stays if it never does. */
export function Film({ clip, active = true, priority = false, mirrored = false }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const onScreen = useInView(box, { margin: '-1px 0px' }); // not when edges only touch
  const moving = useMoving();
  const ready = usePageReady();
  const run = onScreen && active && moving && ready;

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (!run) {
      el.pause();
      return;
    }
    if (!el.src) {
      const small = window.matchMedia('(max-width: 820px)').matches;
      el.muted = true; // React leaves this out of server HTML, and browsers only autoplay muted video
      el.src = `/film/${clip}${small ? '-m' : ''}.mp4`;
    }
    el.play().catch(() => {
      // Autoplay was refused, for example in low power mode. The poster stays.
    });
  }, [run, clip]);

  return (
    <div ref={box} className={cx(styles.film, mirrored && styles.mirrored)} aria-hidden="true">
      <picture>
        <source media="(max-width: 820px)" srcSet={`/film/${clip}-m.webp`} />
        <img src={`/film/${clip}.webp`} alt="" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />
      </picture>
      <video ref={video} className={cx(started && styles.started)} muted loop playsInline preload="none" tabIndex={-1} onPlaying={() => setStarted(true)} />
    </div>
  );
}
