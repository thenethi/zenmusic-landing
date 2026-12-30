# 09 Quality

## Budget, mobile

| Measure | Limit |
| --- | --- |
| Lighthouse performance and accessibility | 90 or more |
| JavaScript, compressed | 100 kB |
| Largest contentful paint | 2.5 s |
| Layout shift | 0.1 |
| Film before the page has loaded | 0 kB |

## Tests

| Level | Covers |
| --- | --- |
| Unit | Matching, validation, splitting money, track data, simulated requests, and that styles only use tokens |
| Browser | Search states, form states, player, header, card stack, smooth scroll, overflow, reduced motion, layout shift with a late font |
| Automated accessibility | axe on the whole page, phone and desktop |

## Results

29 and 30 December 2026, production build served locally unless a row says otherwise. Oldest first, so the last Lighthouse row is the current state.

| Check | Result |
| --- | --- |
| Lighthouse mobile, three runs | Performance 96, 98, 98. Accessibility 100. Best practices 100. SEO 100 in the last two runs, 91 before `robots.txt` was added |
| Lighthouse mobile after the typeface change, two runs | Performance 93, 96. The other three 100 |
| Lighthouse mobile after the header, card stack, footer and Montserrat changes, two runs | Performance 97, 98. The other three 100 |
| Lighthouse mobile after the button, figures and globe changes, two runs | Performance 98, 98. The other three 100 |
| Lighthouse after styles moved into the HTML and covers became pictures | Mobile 100, 100 and desktop 100 for performance |
| Lighthouse mobile after the phone layout was simplified, two runs | Performance 100, 100. The other three 100 |
| Lighthouse after the blue palette and oil artwork | Mobile 100, 100 and desktop 100 for performance. The other three 100 |
| Lighthouse desktop on a copied slow connection, 1.9 s to the first reply | Performance 73 before those changes, 75 and 76 after. The wait itself is the limit |
| Lighthouse desktop, one run, before those changes | 100 in all four |
| Lighthouse after the tokens, two sides and quotes changes | Mobile 100 and desktop 100 in all four. The live site, mobile, also 100 in all four |
| Largest contentful paint, mobile | 0.8 s |
| Layout shift | 0 locally. PageSpeed Insights found 0.138 on desktop, where the hero button wrapped when the font arrived. Fixed and covered by a test |
| JavaScript, compressed | 85 kB, plus 7 kB for Lenis and 7 kB for the globe, both loaded late |
| Browser tests, Chromium at phone and desktop size | All pass |
| Browser tests in GitHub Actions, Firefox and WebKit at desktop size | All pass. Film playback is not covered there |
| Every screen viewed at 320, 390, 768 and 844 px (on its side), touch emulation in Chromium | Four layout faults found, fixed and covered by tests |
| axe, phone and desktop | No violations |

Not yet done: a real iPhone, a real Android phone, and a screen reader.
