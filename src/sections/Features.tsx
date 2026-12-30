import { useRef, type CSSProperties } from 'react';
import { Cover } from '../components/Cover';
import { Film } from '../components/Film';
import { Icon } from '../components/Icon';
import ui from '../components/ui.module.css';
import { getTrack } from '../data/tracks';
import { useOverflows } from '../hooks/use-overflows';
import { useSeen } from '../hooks/use-seen';
import { cx } from '../lib/cx';
import styles from './Features.module.css';

const SIGNERS = [
  { name: 'Buyer', path: 'M6 30C20 2 28 4 22 24s12-14 16-10-6 16 4 12 8-14 14-12 0 14 8 10 10-22 16-18-10 22 2 20 14-8 24-8' },
  { name: 'Label', path: 'M8 8c4 10 0 26 4 26S26 8 32 10 22 34 34 28 44 12 50 16 42 32 54 28s8-20 16-14-6 20 8 14 14-6 30-14' },
  { name: 'Publisher', path: 'M10 34C12 14 16 4 26 6s6 18-10 16c14 2 22 10 28 2s6-12 12-8-4 16 6 12 10-16 18-10-2 14 8 10 10-10 22-6' },
];

function Signatures() {
  const list = useRef<HTMLUListElement>(null);
  const seen = useSeen(list);
  return (
    <ul ref={list} className={cx(styles.signatures, seen && styles.signing)}>
      {SIGNERS.map(({ name, path }, i) => (
        <li key={name} style={{ '--i': i } as CSSProperties}>
          {name}
          <svg viewBox="0 0 120 40" aria-hidden="true">
            <path pathLength={1} d={path} />
          </svg>
        </li>
      ))}
    </ul>
  );
}

/** Every feature here is one Zen Music Group describes on its own site. */
export function Features() {
  const grid = useRef<HTMLDivElement>(null);
  const swipes = useOverflows(grid);

  return (
    <section id="features" className={ui.dark} aria-labelledby="features-title">
      <h2 id="features-title">From brief to broadcast</h2>
      <div ref={grid} className={cx(styles.grid, ui.swipe)} {...(swipes && { tabIndex: 0, role: 'region', 'aria-label': 'Features, scroll sideways' })}>
        <article className={cx(styles.tile, styles.big, styles.pictured)}>
          <Film clip="console" />
          <div className={styles.shade} />
          <span className={styles.pill}>
            <Icon name="up" />
            Your scene, a track or a brief
          </span>
          <div>
            <h3>Search with the scene itself</h3>
            <p>Upload a cut, a reference song or a written brief, and keep refining until it fits.</p>
          </div>
        </article>

        <article className={cx(styles.tile, styles.wide, styles.light)}>
          <div>
            <h3>Know who owns it</h3>
            <p>See the owners of the recording and the songwriting before you pitch.</p>
          </div>
          <ul className={styles.owners}>
            <li>Recording: label, 100%</li>
            <li>Songwriting: 50%</li>
            <li>Songwriting: 50%</li>
          </ul>
        </article>

        <article className={cx(styles.tile, styles.oil)}>
          <Cover track={getTrack('paper-boats')} width={420} height={420} />
          <div className={styles.shade} />
          <h3>Every owner, one thread</h3>
          <ul className={styles.chat}>
            <li>Worldwide, one year?</li>
            <li>Agreed.</li>
          </ul>
        </article>

        <article className={cx(styles.tile, styles.light)}>
          <h3>Signed by everyone</h3>
          <Signatures />
        </article>

        <article className={cx(styles.tile, styles.wide, styles.oil)}>
          <Cover track={getTrack('undertow')} width={840} height={420} />
          <div className={styles.shade} />
          <div>
            <h3>Contracts checked against the deal</h3>
            <p>If a draft doesn’t match what you agreed, it gets flagged.</p>
          </div>
          <table className={styles.terms}>
            <thead>
              <tr>
                <th scope="col">Term</th>
                <th scope="col">In the draft</th>
                <th scope="col">Agreed</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Territory</th>
                <td>
                  <s>North America</s>
                </td>
                <td>Worldwide</td>
              </tr>
              <tr>
                <th scope="row">Length</th>
                <td>
                  <s>One year</s>
                </td>
                <td>Three years</td>
              </tr>
            </tbody>
          </table>
        </article>

        <article className={cx(styles.tile, styles.oil)}>
          <Cover track={getTrack('run-the-ridge')} width={420} height={420} />
          <div className={styles.shade} />
          <h3>No account needed</h3>
          <span className={cx(styles.pill, styles.blue)}>Review and sign</span>
          <p>Co-owners can review, chat and sign through a secure link.</p>
        </article>

        <article className={cx(styles.tile, styles.pictured)}>
          <Cover track={getTrack('tin-parade')} width={420} height={420} zoom={1.1} />
          <div className={styles.shade} />
          <div>
            <h3>Your briefs stay yours</h3>
            <p>They’re never used to train AI models.</p>
          </div>
        </article>
      </div>
      <p className={ui.note}>Splits, terms and messages are examples.</p>
    </section>
  );
}
