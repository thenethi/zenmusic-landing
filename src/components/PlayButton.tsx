import type { Track } from '../data/tracks';
import { cx } from '../lib/cx';
import { togglePlay, usePlaying } from '../state/player';
import { Icon } from './Icon';
import ui from './ui.module.css';

export function PlayButton({ track }: { track: Track }) {
  const on = usePlaying()?.id === track.id;
  return (
    <button type="button" className={cx(ui.round, ui.solid)} aria-label={`${on ? 'Pause' : 'Play'} ${track.title}`} onClick={() => togglePlay(track)}>
      <Icon name={on ? 'pause' : 'play'} />
    </button>
  );
}
