import { useRef } from 'react';
import { Film } from '../components/Film';
import { Shot } from '../components/Shot';
import type { Clip } from '../data/clips';
import { useCovered } from '../hooks/use-covered';
import styles from './HowItWorks.module.css';

interface StepProps {
  clip: Clip;
  name: string;
  text: string;
}

const STEPS: StepProps[] = [
  { clip: 'desert', name: 'Search', text: 'Describe the scene in your own words.' },
  { clip: 'face', name: 'Preview', text: 'Listen until one song feels right, and see who owns it.' },
  { clip: 'console', name: 'Request', text: 'Send the use, the territory and the term to every owner.' },
  { clip: 'bridge', name: 'Negotiate', text: 'Settle the terms with the owners in one thread.' },
  { clip: 'sunrise', name: 'Approve', text: 'Everyone signs, and the song is cleared for your scene.' },
];

function Step({ clip, name, text }: StepProps) {
  const item = useRef<HTMLLIElement>(null);
  const covered = useCovered(item);
  return (
    <Shot as="li" ref={item} className={styles.step} backdrop={<Film clip={clip} active={!covered} />}>
      <h3>{name}</h3>
      <p>{text}</p>
    </Shot>
  );
}

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title">
      <h2 id="how-title" className="sr">
        How it works
      </h2>
      <ol>
        {STEPS.map((step) => (
          <Step key={step.name} {...step} />
        ))}
      </ol>
    </section>
  );
}
