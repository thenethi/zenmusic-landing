import { Film } from '../components/Film';
import { Shot } from '../components/Shot';
import styles from './Catalog.module.css';

/** Figures from zenmusicgroup.com, checked December 2026. Check them again before each release. */
const FACTS = [
  { value: '60,000+', label: 'tracks cleared for both the recording and the songwriting' },
  { value: '10,000+', label: 'artists' },
  { value: '1,000+', label: 'subgenres to search by' },
  { value: '20+', label: 'labels, publishers and music companies' },
];

export function Catalog() {
  return (
    <Shot id="catalog" className={styles.catalog} aria-labelledby="catalog-title" backdrop={<Film clip="city" />}>
      <h2 id="catalog-title">
        <span>100,000+ recordings.</span> <span>None made by AI.</span>
      </h2>
      <p className={styles.lead}>Every track was recorded by a human artist. The oldest is from 1956, and the newest came out this year.</p>
      <dl className={styles.facts}>
        {FACTS.map(({ value, label }) => (
          <div key={value}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Shot>
  );
}
