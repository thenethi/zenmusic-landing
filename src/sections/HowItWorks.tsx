import { useRef, type CSSProperties } from 'react';
import { Film } from '../components/Film';
import { Shot } from '../components/Shot';
import ui from '../components/ui.module.css';
import type { Clip } from '../data/clips';
import { useStack } from '../hooks/use-stack';
import styles from './HowItWorks.module.css';

interface Step {
  clip: Clip;
  name: string;
  text: string;
  /** As published on zenmusicgroup.com, checked December 2026. */
  time: string;
}

const STEPS: Step[] = [
  { clip: 'desert', name: 'Search', time: 'Instant', text: 'Describe the scene, or drop in a brief, a rough cut or a track you love.' },
  { clip: 'face', name: 'Preview', time: 'Instant', text: 'Hear songs against your video, and see who owns the recording and the songwriting.' },
  { clip: 'roofs', name: 'Request', time: 'Instant', text: 'Set the media, territory, term and options once. It goes to every owner.' },
  { clip: 'bridge', name: 'Negotiate', time: 'A few days', text: 'Agree terms, counter and redline in one deal room, instead of long email chains.' },
  { clip: 'sunrise', name: 'Approve', time: '1 to 2 days', text: 'Everyone signs online. You pay once and download the WAVs, stems, license and cue sheet.' },
];

export function HowItWorks() {
  const list = useRef<HTMLOListElement>(null);
  const covered = useStack(list);

  return (
    <section id="how" className={ui.dark} aria-labelledby="how-title">
      <div className={styles.top}>
        <h2 id="how-title">How Zen Music Group works</h2>
        <p>From the first idea to a cleared song, in one place.</p>
      </div>
      <ol ref={list} className={styles.stack}>
        {STEPS.map(({ clip, name, text, time }, i) => (
          <li key={name} className={styles.slot} style={{ '--i': i } as CSSProperties}>
            <Shot as="div" className={styles.card} backdrop={<Film clip={clip} active={!covered[i]} />}>
              <span className={styles.time}>{time}</span>
              <div className={styles.body}>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </Shot>
          </li>
        ))}
      </ol>
      <p className={styles.note}>Typical times, as published by Zen Music Group. They depend on the rights holder.</p>
    </section>
  );
}
