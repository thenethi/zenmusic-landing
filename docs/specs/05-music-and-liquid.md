# 05 Music and liquid

## Sound

- Generated live with Web Audio from chords, tempo and a voice in `tracks.json`. There are no audio files.
- Never starts without a press.
- Three parts play together: melody, bass, drums.
- Changing track fades the old one instead of cutting it.

## Player

- One track at a time, across the whole page. Every play button shows the same state.
- The mini player appears while music plays and the hero is off screen, because the hero has its own controls.

## Liquid

- The hero shows ready-made cover pictures from `public/covers` until music plays, so opening the page needs no WebGL. `node scripts/draw-covers.mjs` redraws them after a cover changes.
- The shader compiles in the background. The page never waits for it.
- A shader draws glowing oil on dark water. `shape` is ripple, swirl, stream or meet. `turn` rotates it, `k` sets the number of bands, `key` the main colour and `rim` the warm centre.
- Real loudness drives movement. When nothing plays, covers are still.
- The large surface also follows the pointer.
- If frames take too long, it lowers its own resolution, never below 45%.
- With reduced motion or "Pause video", one still frame is drawn.
