import { useState } from 'react';
import { Cover } from '../components/Cover';
import ui from '../components/ui.module.css';
import { getTrack } from '../data/tracks';
import { cx } from '../lib/cx';
import { formatUsd, splitFee } from '../lib/split-fee';
import styles from './PayOnce.module.css';

const OWNERS = [
  { name: 'Record label', owns: 'The recording', share: 0.5, cover: getTrack('undertow'), width: 640 },
  { name: 'Publisher one', owns: 'Half the songwriting', share: 0.25, cover: getTrack('kitchen-radio'), width: 340 },
  { name: 'Publisher two', owns: 'Half the songwriting', share: 0.25, cover: getTrack('neon-laundry'), width: 340 },
];
const SHARES = OWNERS.map((owner) => owner.share);

export function PayOnce() {
  const [fee, setFee] = useState(6000);
  const parts = splitFee(fee, SHARES);

  return (
    <section id="pay" className={cx(ui.paper, styles.pay)} aria-labelledby="pay-title">
      <div className={styles.top}>
        <h2 id="pay-title">
          <span>Pay once.</span> <span>Everyone gets paid.</span>
        </h2>
        <p>A song can have several owners. Zen Music Group takes one payment and splits it between them, taxes included.</p>
      </div>
      <div className={styles.fee}>
        <label htmlFor="fee">Drag to change the license fee</label>
        <output htmlFor="fee">{formatUsd(fee)}</output>
      </div>
      <input
        id="fee"
        className={styles.slider}
        type="range"
        min={1000}
        max={20000}
        step={500}
        value={fee}
        aria-valuetext={formatUsd(fee)}
        onChange={(event) => setFee(Number(event.target.value))}
      />
      <ul className={styles.owners}>
        {OWNERS.map((owner, i) => (
          <li key={owner.name}>
            <Cover track={owner.cover} width={owner.width} height={360} zoom={0.9} />
            <div className={styles.shade} />
            <div>
              <b>{owner.name}</b>
              {owner.owns}
            </div>
            <div className={styles.sum}>{formatUsd(parts[i] ?? 0)}</div>
          </li>
        ))}
      </ul>
      <p className={ui.note}>An example fee and split. Every song and deal is different.</p>
    </section>
  );
}
