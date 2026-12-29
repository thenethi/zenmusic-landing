import { useState } from 'react';
import { Cover } from '../components/Cover';
import { Film } from '../components/Film';
import { Shot } from '../components/Shot';
import ui from '../components/ui.module.css';
import { getTrack, tracks } from '../data/tracks';
import { cx } from '../lib/cx';
import { useReducedMotion } from '../state/motion';
import styles from './Quotes.module.css';

/** Placeholders. Replace each with a real quote its owner has approved, or remove the section. */
const QUOTES = [
  { who: 'Music supervisor', about: 'how quickly they found the right track for a scene' },
  { who: 'Ad agency producer', about: 'clearing a song before the campaign deadline' },
  { who: 'Record label', about: 'new requests for their back catalog' },
  { who: 'Game studio', about: 'getting stems with the signed license' },
  { who: 'Publisher', about: 'agreeing terms with every owner in one thread' },
  { who: 'Film editor', about: 'searching with a rough cut' },
  { who: 'Distributor', about: 'bringing in their whole catalog' },
  { who: 'Trailer house', about: 'seeing the owners before pitching a song' },
];
const ROWS = [QUOTES.slice(0, 4), QUOTES.slice(4)];

// Four copies fill wide screens and hide the seam. Only the first is read aloud.
const COPIES = [0, 1, 2, 3];

const coverFor = (who: string) => tracks[QUOTES.findIndex((quote) => quote.who === who)] ?? getTrack('porchlight');

export function Quotes() {
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();

  return (
    <Shot id="quotes" className={cx(styles.quotes, held && styles.held)} aria-labelledby="quotes-title" backdrop={<Film clip="workshop" />}>
      <div className={styles.caption}>
        <h2 id="quotes-title">In their words</h2>
        <p>Placeholder quotes. Real ones go here once Zen Music Group’s customers have approved them.</p>
      </div>
      <div className={styles.belt} {...(reduced && { tabIndex: 0, role: 'region', 'aria-label': 'Placeholder quotes, scroll sideways' })}>
        {ROWS.map((row, i) => (
          <div key={i} className={styles.row}>
            {COPIES.map((copy) => (
              <ul key={copy} aria-hidden={copy > 0}>
                {row.map(({ who, about }) => (
                  <li key={who} className={styles.card}>
                    <p>Placeholder: a quote about {about}.</p>
                    <div className={styles.who}>
                      <Cover track={coverFor(who)} width={88} height={88} zoom={0.7} />
                      <div>
                        <b>Customer name</b>
                        {who}, company
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.vignette} />
      <div className={styles.caption}>
        {!reduced && (
          <button type="button" className={ui.text} onClick={() => setHeld(!held)}>
            {held ? 'Move the quotes' : 'Pause the quotes'}
          </button>
        )}
      </div>
    </Shot>
  );
}
