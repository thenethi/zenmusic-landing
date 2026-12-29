import { Film } from '../components/Film';
import { Button } from '../components/Button';
import { LiquidSurface } from '../components/LiquidSurface';
import { Shot } from '../components/Shot';
import type { Role } from '../lib/validate-access';
import styles from './Sides.module.css';

export function Sides({ onChoose }: { onChoose: (role: Role) => void }) {
  return (
    <section id="sides" className={styles.sides} aria-label="Who it’s for">
      <Shot as="div" className={styles.side} backdrop={<Film clip="workshop" />}>
        <h2>You have the scene</h2>
        <p>
          For music supervisors, agencies and studios. Find the song, see who owns it, and get the files and the license together.
        </p>
        <Button href="#access" onClick={() => onChoose('buyer')}>
          Join as a buyer
        </Button>
      </Shot>
      <Shot as="div" className={styles.side} backdrop={<LiquidSurface className={styles.surface} />}>
        <h2>You have the song</h2>
        <p>
          For labels, publishers and distributors. Be found by how your catalog sounds, and license it on your own contract.
        </p>
        <Button href="#access" onClick={() => onChoose('holder')}>
          Join as a rights holder
        </Button>
      </Shot>
    </section>
  );
}
