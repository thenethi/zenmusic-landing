import { Film } from '../components/Film';
import { Button } from '../components/Button';
import { LiquidSurface } from '../components/LiquidSurface';
import { Shot } from '../components/Shot';
import type { Role } from '../lib/validate-access';
import styles from './Sides.module.css';

/** Every benefit is one zenmusicgroup.com describes, checked December 2026. */
const SIDES = [
  {
    role: 'buyer',
    title: 'You have the scene',
    audience: 'For music supervisors, agencies and studios.',
    benefits: [
      'Find songs with a brief, a rough cut or a track you love',
      'See who owns a song before you pitch it',
      'Pay once, and get the files and license together',
    ],
    action: 'Join as a buyer',
    backdrop: <Film clip="workshop" />,
  },
  {
    role: 'holder',
    title: 'You have the song',
    audience: 'For labels, publishers and distributors.',
    benefits: [
      'Be found by how your catalog sounds',
      'Get requests with the media, territory and term already set',
      'License on your own contract, with your share paid to you',
    ],
    action: 'Join as a rights holder',
    backdrop: <LiquidSurface className={styles.surface} />,
  },
] as const;

export function Sides({ onChoose }: { onChoose: (role: Role) => void }) {
  return (
    <section id="sides" className={styles.sides} aria-label="Who it’s for">
      {SIDES.map(({ role, title, audience, benefits, action, backdrop }) => (
        <Shot key={role} as="div" className={styles.side} backdrop={backdrop}>
          <h2>{title}</h2>
          <p>{audience}</p>
          <ul>
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
          <Button href="#access" onClick={() => onChoose(role)}>
            {action}
          </Button>
        </Shot>
      ))}
    </section>
  );
}
