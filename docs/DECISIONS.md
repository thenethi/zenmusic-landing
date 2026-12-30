# Decisions

| # | Decision | Why | Cost |
| --- | --- | --- | --- |
| 1 | Vite and React, prerendered at build time | The brief asks for React. Prerendering paints the headline before any script runs | A small prerender script, and care with hydration |
| 2 | CSS Modules with custom properties, no Tailwind | The page is mostly one-off layouts. Tokens stay readable in one file | More CSS to write by hand |
| 3 | No state library | A few small stores are enough | We maintain them ourselves |
| 4 | Music is generated in the browser | No rights questions, tiny download | It is a sketch of a track, not a recording |
| 5 | Film from *Tears of Steel* and *Sintel* | Real cinema, licensed for reuse under CC BY 3.0 | The credit must stay visible, and clips are the heaviest files |
| 6 | Cover art drawn with a shader | Every track gets its own picture, and it can move with the sound | Needs WebGL. Falls back to a dark panel |
| 7 | Simulated services with the same shape as real ones | Loading and error states behave honestly, and an API can replace them | A short artificial delay |
| 8 | Placeholder quotes that say so. **Replaced by row 15** | We have no approved customer quotes and will not invent any | The section persuades nobody until real ones arrive |
| 9 | Catalog figures are quoted with a source and date | They are real, but they change | Must be checked before each release |
| 10 | Lenis for wheel scrolling | Eases scrolling while keeping the real scrollbar, sticky cards and anchors | 7 kB compressed, loaded after the page is ready. Skipped on touch and reduced motion |
| 11 | Film inside the footer name uses a blend mode | Real text and a normal video, no canvas | Needs a pure black footer |
| 12 | cobe draws the globe | A dotted globe needs map data and careful shading. It is small and has no dependencies | 7 kB compressed, fetched only near the end of the page |
| 13 | Styles are written into the HTML | One reply is enough to draw the page, which matters most on slow connections | The styles are not cached apart from the page, about 7 kB compressed per visit |
| 14 | One blue, and covers from one colour family | Twelve unrelated cover colours looked like a rainbow. The blue is the company's own accent | Covers are told apart by shape more than by colour |
| 15 | No quotes section | Placeholder quotes persuade nobody, and we have no real ones | Add it back when customers have approved their words |
