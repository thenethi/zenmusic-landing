import { PlayButton } from '../components/PlayButton';
import { useMiniPlayerTrack } from '../state/player';
import styles from './MiniPlayer.module.css';

/** Keeps "pause" in reach while music plays and no other controls are on screen. */
export function MiniPlayer() {
  const track = useMiniPlayerTrack();
  if (!track) return null;
  return (
    <div className={styles.mini} role="region" aria-label="Now playing">
      <span>{track.title}</span>
      <PlayButton track={track} />
    </div>
  );
}
