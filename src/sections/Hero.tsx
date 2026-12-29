import { useEffect, useRef, useState } from 'react';
import { Button } from '../components/Button';
import { Cover } from '../components/Cover';
import { Film } from '../components/Film';
import { Icon } from '../components/Icon';
import { PlayButton } from '../components/PlayButton';
import { Shot } from '../components/Shot';
import ui from '../components/ui.module.css';
import type { Clip } from '../data/clips';
import { getTrack, type Track } from '../data/tracks';
import { useInView } from '../hooks/use-in-view';
import { cx } from '../lib/cx';
import { setMoving, useMoving } from '../state/motion';
import { usePageReady } from '../state/page-ready';
import { play, useOwnControls, usePlaying } from '../state/player';
import styles from './Hero.module.css';

interface Scene {
  clip: Clip;
  track: Track;
  mirrored?: boolean;
}

/** Each opening scene is cut to its own song. */
const FIRST: Scene = { clip: 'dome', track: getTrack('neon-laundry'), mirrored: true };
const SCENES: Scene[] = [
  FIRST,
  { clip: 'roofs', track: getTrack('first-thaw'), mirrored: true },
  { clip: 'city', track: getTrack('glass-corridor') },
  { clip: 'workshop', track: getTrack('porchlight') },
];
const SCENE_TIME = 7000; // matches the "run" animation in the stylesheet

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { threshold: 0.05 });
  const ready = usePageReady();
  const moving = useMoving();
  const playing = usePlaying();
  const [index, setIndex] = useState(0);
  const [visited, setVisited] = useState([0]);

  useOwnControls(inView);

  const show = (next: number) => {
    const i = next % SCENES.length;
    setIndex(i);
    setVisited((seen) => (seen.includes(i) ? seen : [...seen, i]));
  };

  /** Skipping by hand takes the music along. */
  const cutTo = (next: number) => {
    show(next);
    const track = SCENES[next % SCENES.length]?.track;
    if (playing && track) play(track);
  };

  // Scenes change on their own until there is music. Then the picture stays with its song.
  const auto = moving && ready && inView && !playing;
  useEffect(() => {
    if (!auto) return;
    const timer = setTimeout(() => show(index + 1), SCENE_TIME);
    return () => clearTimeout(timer);
  }, [auto, index]);

  const track = playing ?? (SCENES[index] ?? FIRST).track;

  return (
    <Shot
      ref={section}
      className={styles.hero}
      aria-label="Introduction"
      backdrop={
        <div>
          {SCENES.map(
            (scene, i) =>
              visited.includes(i) && (
                <div key={scene.clip} className={cx(styles.scene, i === index && styles.current)}>
                  <Film clip={scene.clip} mirrored={scene.mirrored} active={i === index} priority={i === 0} />
                </div>
              ),
          )}
        </div>
      }
    >
      <h1 className={styles.title}>
        <span>
          <i>Every scene</i>
        </span>{' '}
        <span>
          <i>has its song</i>
        </span>
      </h1>
      <div className={styles.foot}>
        <div className={styles.say}>
          <p>Find music for film, TV, ads and games, and license it from the people who own it.</p>
          <Button href="#access">Request early access</Button>
        </div>
        <div className={styles.extras}>
          <div className={cx(styles.ticks, auto && styles.auto)} role="group" aria-label="Scenes">
            {SCENES.map((scene, i) => (
              <button key={scene.clip} type="button" aria-pressed={i === index} aria-label={`Scene ${i + 1}, ${scene.track.title}`} onClick={() => cutTo(i)}>
                <i />
              </button>
            ))}
          </div>
          <div className={styles.player}>
            <Cover track={track} width={152} height={152} live={playing !== null} readyMade />
            <div className={styles.name}>
              <b>{track.title}</b>
              <span>{track.artist}</span>
            </div>
            <PlayButton track={track} />
            <button type="button" className={cx(ui.round, styles.next)} aria-label="Next scene" onClick={() => cutTo(index + 1)}>
              <Icon name="next" />
            </button>
          </div>
          <button type="button" className={cx(ui.text, styles.still)} onClick={() => setMoving(!moving)}>
            {moving ? 'Pause video' : 'Play video'}
          </button>
        </div>
      </div>
    </Shot>
  );
}
