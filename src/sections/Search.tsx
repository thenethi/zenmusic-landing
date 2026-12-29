import { useRef, useState, type CSSProperties } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import ui from '../components/ui.module.css';
import { tracks } from '../data/tracks';
import { cx } from '../lib/cx';
import { matchTracks, type Match } from '../lib/match-tracks';
import { searchTracks } from '../services/search-tracks';
import { TrackCard } from './TrackCard';
import styles from './Search.module.css';

const EXAMPLE = 'warm acoustic, hopeful';
const SUGGESTIONS = ['tense strings', 'night synth', 'calm piano', 'energetic drums'];

type State = { status: 'loading' | 'empty' | 'error' } | { status: 'results'; matches: Match[] };

function describe(state: State) {
  switch (state.status) {
    case 'loading':
      return 'Searching';
    case 'empty':
      return 'No tracks fit';
    case 'error':
      return 'Search failed';
    case 'results':
      return state.matches.length === 1 ? '1 track fits' : `${state.matches.length} tracks fit`;
  }
}

export function Search({ onRequest }: { onRequest: (title: string) => void }) {
  const [text, setText] = useState(EXAMPLE);
  const [state, setState] = useState<State>(() => ({ status: 'results', matches: matchTracks(EXAMPLE, tracks) }));
  const input = useRef<HTMLInputElement>(null);
  const latest = useRef<AbortController>(null);

  async function run(query: string) {
    if (!query.trim()) {
      input.current?.focus();
      return;
    }
    setText(query);
    // Cancel the search before this one, so an old reply can never replace a new one.
    latest.current?.abort();
    const request = new AbortController();
    latest.current = request;
    setState({ status: 'loading' });
    try {
      const matches = await searchTracks(query, request.signal);
      setState(matches.length ? { status: 'results', matches } : { status: 'empty' });
    } catch {
      if (!request.signal.aborted) setState({ status: 'error' });
    }
  }

  return (
    <section id="search" className={ui.paper} aria-labelledby="search-title">
      <h2 id="search-title">Describe your scene</h2>
      <form
        className={styles.form}
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          void run(text);
        }}
      >
        <label className="sr" htmlFor="query">
          Describe the music you need
        </label>
        <input ref={input} id="query" type="search" value={text} onChange={(event) => setText(event.target.value)} autoComplete="off" enterKeyHint="search" />
        <button className={cx(ui.round, styles.submit)} aria-label="Search">
          <Icon name="search" />
        </button>
      </form>

      <div className={styles.under}>
        <p className={styles.status} role="status">
          {describe(state)}
        </p>
        <div className={styles.chips} role="group" aria-label="Suggestions">
          {SUGGESTIONS.map((suggestion) => (
            <button key={suggestion} type="button" onClick={() => void run(suggestion)}>
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.stage} aria-busy={state.status === 'loading'}>
        {state.status === 'loading' && (
          <div className={cx(styles.grid, ui.swipe)} aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={styles.waiting} style={{ '--i': i } as CSSProperties} />
            ))}
          </div>
        )}
        {state.status === 'results' && (
          <ul className={cx(styles.grid, ui.swipe)}>
            {state.matches.map((match, i) => (
              <TrackCard key={match.track.id} {...match} order={i} onRequest={onRequest} />
            ))}
          </ul>
        )}
        {state.status === 'empty' && (
          <div className={styles.message}>
            <h3>Nothing here sounds like that</h3>
            <p>This demo has {tracks.length} tracks. Try fewer words, such as “calm piano”.</p>
          </div>
        )}
        {state.status === 'error' && (
          <div className={styles.message}>
            <h3>The search didn’t go through</h3>
            <p>Try again, or pick one of the suggestions above.</p>
            <Button type="button" onLight onClick={() => void run(text)}>
              Try again
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
