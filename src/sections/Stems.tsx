import { useEffect, useRef, useState } from 'react';
import ui from '../components/ui.module.css';
import { getTrack } from '../data/tracks';
import { muteLayer, type Layer } from '../engines/synth';
import { useInView } from '../hooks/use-in-view';
import { togglePlay, useOwnControls, usePlaying } from '../state/player';
import { LayerStrip } from './LayerStrip';
import styles from './Stems.module.css';

const SONG = getTrack('run-the-ridge');
const LAYERS = [
  { id: 'melody', name: 'Melody', look: getTrack('porchlight'), zoom: 0.9 },
  { id: 'bass', name: 'Bass', look: getTrack('undertow'), zoom: 0.65 },
  { id: 'drums', name: 'Drums', look: getTrack('tin-parade'), zoom: 1.1 },
] as const satisfies { id: Layer; name: string; look: object; zoom: number }[];

const ALL_ON: Record<Layer, boolean> = { melody: true, bass: true, drums: true };

export function Stems() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section);
  const [on, setOn] = useState(ALL_ON);
  const playing = usePlaying()?.id === SONG.id;

  useOwnControls(inView);

  // Leaving the section brings every layer back, so other tracks never sound broken.
  const [wasInView, setWasInView] = useState(inView);
  if (wasInView !== inView) {
    setWasInView(inView);
    if (!inView) setOn(ALL_ON);
  }

  useEffect(() => {
    for (const { id } of LAYERS) muteLayer(id, !on[id]);
  }, [on]);

  return (
    <section id="stems" ref={section} className={ui.dark} aria-labelledby="stems-title">
      <div className={styles.top}>
        <div>
          <h2 id="stems-title">Take the song apart</h2>
          <p>
            Sign the license and the files are yours: broadcast WAVs, stems, a cue sheet and the signed agreement. Stems are the separate layers. Play
            one, then switch a layer off.
          </p>
        </div>
        <button type="button" className={ui.button} onClick={() => togglePlay(SONG)}>
          {playing ? 'Pause the song' : 'Play the song'}
        </button>
      </div>
      <div className={styles.layers} role="group" aria-label="Layers of the song">
        {LAYERS.map(({ id, name, look, zoom }) => (
          <button key={id} type="button" className={styles.layer} aria-pressed={on[id]} onClick={() => setOn({ ...on, [id]: !on[id] })}>
            <LayerStrip layer={id} look={look} zoom={zoom} live={playing} />
            <span className={styles.shade} />
            <span className={styles.name}>{name}</span>
            <span className={styles.state} aria-hidden="true">
              {on[id] ? 'On' : 'Off'}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
