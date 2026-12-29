import type { ReactNode } from 'react';
import { CountUp } from '../components/CountUp';
import { Film } from '../components/Film';
import { Shot } from '../components/Shot';
import styles from './Catalog.module.css';

interface Fact {
  name: string;
  value: ReactNode;
  text: string;
}

const atLeast = (value: number) => (
  <>
    <CountUp to={value} />+
  </>
);

/** Figures from zenmusicgroup.com, checked December 2026. Check them again before each release. */
const FACTS: Fact[] = [
  { name: 'Recordings', value: atLeast(100_000), text: 'Ready to search, filter, shortlist and license.' },
  { name: 'Subgenres', value: atLeast(1_000), text: 'For very precise searches.' },
  { name: 'Artists', value: atLeast(10_000), text: 'Every one of them human.' },
  { name: 'Albums and releases', value: atLeast(11_000), text: 'Singles, EPs and full-length records.' },
  { name: 'One-stop tracks', value: atLeast(60_000), text: 'Cleared for both the recording and the songwriting.' },
  { name: 'Labels and publishers', value: atLeast(20), text: 'From Believe and Nuclear Blast to R&S Records and Bella Figura.' },
  { name: 'Catalog era', value: '1956 to 2026', text: 'Seven decades, from early masters to this week’s releases.' },
];

export function Catalog() {
  return (
    <Shot id="catalog" className={styles.catalog} aria-labelledby="catalog-title" backdrop={<Film clip="city" />}>
      <h2 id="catalog-title">
        <span>Seven decades of music.</span> <span>None made by AI.</span>
      </h2>
      <dl className={styles.facts}>
        {FACTS.map(({ name, value, text }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd className={styles.value}>{value}</dd>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </Shot>
  );
}
