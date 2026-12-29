import { Film } from '../components/Film';
import { Shot } from '../components/Shot';
import styles from './Catalog.module.css';

/** Figures from zenmusicgroup.com, checked December 2026. Check them again before each release. */
export function Catalog() {
  return (
    <Shot id="catalog" aria-labelledby="catalog-title" backdrop={<Film clip="city" />}>
      <h2 id="catalog-title" className={styles.title}>
        <span>100,000 recordings.</span> <span>None made by AI.</span>
      </h2>
      <div className={styles.facts}>
        <p>Every track was recorded by a human artist, between 1956 and this year.</p>
        <p>More than 60,000 are already cleared for both the recording and the songwriting, so you can license them right away.</p>
      </div>
    </Shot>
  );
}
