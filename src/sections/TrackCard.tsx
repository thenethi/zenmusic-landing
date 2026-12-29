import { Fragment, type CSSProperties } from 'react';
import { Cover } from '../components/Cover';
import { Icon } from '../components/Icon';
import ui from '../components/ui.module.css';
import { cx } from '../lib/cx';
import type { Match } from '../lib/match-tracks';
import { togglePlay, usePlaying } from '../state/player';
import styles from './TrackCard.module.css';

interface Props extends Match {
  order: number;
  onRequest: (title: string) => void;
}

export function TrackCard({ track, matchedTags, order, onRequest }: Props) {
  const on = usePlaying()?.id === track.id;
  return (
    <li className={styles.card} style={{ '--i': order } as CSSProperties}>
      <div className={styles.art}>
        <Cover track={track} width={480} height={600} zoom={0.85} live={on} />
        <button type="button" aria-label={`${on ? 'Pause' : 'Play'} ${track.title}`} onClick={() => togglePlay(track)}>
          <span className={cx(ui.round, ui.solid)}>
            <Icon name={on ? 'pause' : 'play'} />
          </span>
        </button>
      </div>
      <h3>{track.title}</h3>
      <p>
        {track.artist}, {track.length}
      </p>
      <p>
        {track.tags.map((tag, i) => (
          <Fragment key={tag}>
            {i > 0 && ', '}
            {matchedTags.includes(tag) ? <mark>{tag}</mark> : tag}
          </Fragment>
        ))}
      </p>
      <a className={ui.text} href="#access" aria-label={`Request ${track.title}`} onClick={() => onRequest(track.title)}>
        Request
      </a>
    </li>
  );
}
