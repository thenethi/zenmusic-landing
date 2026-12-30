# 02 Design system

## Idea

One blue on near-black. The blue is the accent on zenmusicgroup.com, so the page belongs to the company. Buttons stay black and white, so they stand out from the blue around them.

## Tokens

All in `src/styles/tokens.css`. `src/styles/tokens.test.ts` fails if a component has its own colour, type size or spacing.

| Group | Tokens |
| --- | --- |
| Colour | `--black --white --panel --bubble --grey --ash --line --field --error`, and the blues: `--blue --blue-deep --blue-dark --blue-night --tint` |
| Over pictures | `--shade-soft --shade --shade-strong --glass`, hairlines `--edge --edge-bright --edge-any`, and one `--shadow` |
| Type | `--font --heavy --tight`, and sizes `--t-xs` to `--t-4xl`, `--t-hero` and `--t-wordmark`, fluid between phone and desktop |
| Space | Steps of 4 px, so `--s3` is 12 px. Fluid: `--pad-s --pad-m --pad-l` inside things, `--stack` from heading to content, `--gut` for page sides, `--gap` between sections |
| Shape | `--r-s --r-m --r-l --r-full` |
| Motion | `--ease` and `--fast --slow` |

Phones change the tokens themselves, so sections need no size of their own.

Track colours (`key`, `rim`) belong to the track, so they live in `tracks.json`. They stay between cyan and indigo, with a warm centre.

## Where blue goes

- One section in full colour: pay once.
- One figure: 100,000+.
- Small signs of state: scene progress, step times, matching tags, agreed terms.
- `--tint` for light cards and the FAQ.
- Text on `--blue` is dark, never white. Blue text on light uses `--blue-deep`.
- The dome and console films are saved with less colour, so they do not compete.

## Type

Montserrat from Google Fonts, one variable file served from this site so no visitor data goes to Google. Until it arrives, a stand-in made from Arial at Montserrat's size holds its place, so nothing moves. Headlines are 700 with tight tracking, text is 400 to 600, and the footer name is 800. Text to read is never below 15 px. `--t-xs`, 14 px, is only for labels inside the small product pictures and the button on very narrow phones.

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
