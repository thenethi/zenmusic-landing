# 02 Design system

## Idea

The interface is black and white so that film and song bring the colour. Nothing decorative is added on top.

## Tokens

All in `src/styles/tokens.css`.

| Group | Tokens |
| --- | --- |
| Colour | `--black --white --panel --grey --ash --line --field --error --blue --berry` |
| Type | `--font --heavy --tight`, and sizes `--t-s --t-m --t-l --t-xl --t-xxl`, fluid between phone and desktop |
| Space | `--gut` for page sides, `--gap` between sections, `--s1` to `--s6` inside them |
| Shape | `--r-s --r-m --r-l --r-full` |
| Motion | `--ease` and `--fast --slow` |

Track colours (`key`, `rim`) belong to the track, so they live in `tracks.json`.

## Type

Montserrat from Google Fonts, one variable file served from this site so no visitor data goes to Google. Headlines are 700 with tight tracking, text is 400 to 600, and the footer name is 800. Body text is never below 15 px.

## Main button

One component, `Button`: a pill with an arrow in a disc. On hover the disc grows until it fills the pill, the text inverts, and one arrow leaves as the next arrives. White on film and dark, black on white, and a smaller size for the header. Phones show the header size without its disc.

## Breakpoint

One main one, at 820 px. Everything between is fluid.

## Phones

- One idea on screen at a time, with wider sides and more space between sections.
- A grid of cards becomes one row to swipe, with the next card peeking in. Never two small columns.
- Keep what helps someone decide. Hide what only repeats or decorates.

## Motion

Mouse wheel scrolling is eased by Lenis, loaded after the page is ready. Touch screens keep their native scrolling. Reduced motion turns easing off.

Every movement must do one of three jobs: show that sound is playing, show that something changed, or carry the story between shots. No other animation is allowed.
