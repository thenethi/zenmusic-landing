# 02 Design system

## Idea

The interface is black and white so that film and song bring the colour. Nothing decorative is added on top.

## Tokens

All in `src/styles/tokens.css`.

| Group | Tokens |
| --- | --- |
| Colour | `--black --white --panel --grey --ash --line --field --error --blue --berry` |
| Type | `--font --font-display --tight`, and sizes `--t-s --t-m --t-l --t-xl --t-xxl`, fluid between phone and desktop |
| Space | `--gut` for page sides, `--gap` between sections, `--s1` to `--s6` inside them |
| Shape | `--r-s --r-m --r-l --r-full` |
| Motion | `--ease` and `--fast --slow` |

Track colours (`key`, `rim`) belong to the track, so they live in `tracks.json`.

## Type

Bricolage Grotesque, self-hosted in two cuts. Headlines use the condensed 750 cut: it has the character of a gig poster and is narrow enough to run very large. Everything else uses the open cut at 400 to 600. Body text is never below 15 px.

## Breakpoint

One, at 820 px. Everything between is fluid.

## Motion

Every movement must do one of three jobs: show that sound is playing, show that something changed, or carry the story between shots. No other animation is allowed.
