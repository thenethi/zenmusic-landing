import { Film } from '../components/Film';
import { LiquidSurface } from '../components/LiquidSurface';
import { Shot } from '../components/Shot';
import ui from '../components/ui.module.css';
import type { Role } from '../lib/validate-access';
import styles from './Sides.module.css';

export function Sides({ onChoose }: { onChoose: (role: Role) => void }) {
  return (
    <section id="sides" className={styles.sides} aria-label="Who it’s for">
      <Shot as="div" className={styles.side} backdrop={<Film clip="workshop" />}>
        <h2>You have the scene</h2>
        <p>
          For music supervisors, agencies and studios. Search by feel, see who owns a song before you pitch it, and get the files and the license
          together.
        </p>
        <a className={ui.button} href="#access" onClick={() => onChoose('buyer')}>
          Join as a buyer
        </a>
      </Shot>
      <Shot as="div" className={styles.side} backdrop={<LiquidSurface className={styles.surface} />}>
        <h2>You have the song</h2>
        <p>
          For labels, publishers and distributors. Bring in your catalog by CSV, DDEX, Drive or upload, be found by how it sounds, and license on your own contract, only when you
          approve.
        </p>
        <a className={ui.button} href="#access" onClick={() => onChoose('holder')}>
          Join as a rights holder
        </a>
      </Shot>
    </section>
  );
}
