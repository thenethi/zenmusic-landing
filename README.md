# Zen Music Group landing page

**Every scene has its song.** A landing page for Zen Music Group, a platform for licensing music for film, TV, ads and games.

React and TypeScript, prerendered to static files. No backend.

```bash
npm install
npm run dev
```

`npm run check` runs types, lint and unit tests. `npm run build` then `npm run test:e2e` runs the browser tests.

## See every state

| State | How |
| --- | --- |
| Search error | **Search for `error`** |
| Search with no results | Search for `zzz` |
| Form error | Submit it empty |
| Form failure | Use an email starting with `error@` |

## Design decisions

- **The hero demonstrates the product.** Four scenes each play with their own song. Skipping changes both.
- **One blue, used with care.** It is the accent on zenmusicgroup.com. Buttons stay black and white so they stand out, and every cover is drawn in the same colour family.
- **Motion has a job.** Covers move with the real loudness of the track. Steps slide over each other because they happen in order.
- **People can try it.** Search by feel, play any track, split a fee.
- **Nothing is invented.** There are no customer quotes, because I have no real ones. Catalog figures and features come from zenmusicgroup.com.

More in [docs](docs/README.md): architecture, specs and the decision log.

## What I would do next

1. Test on real phones and with a screen reader.
2. Add customer quotes once there are real, approved ones.
3. Connect real search and the form, as planned in [the architecture](docs/ARCHITECTURE.md#10-moving-to-a-real-backend).
4. Measure which sections lead to sign-ups, and cut the ones that do not.

## Time spent

About 6 hours, on 29 and 30 December 2026, working with Claude Code. It planned, wrote and tested most of the code. I set the direction, reviewed each version and asked for changes.

## Tools and credits

- Built with Claude Code, which wrote most of the code under my direction. Commits name it as co-author.
- React, Vite, TypeScript, Vitest, Playwright, axe, ESLint.
- Film: *Tears of Steel* and *Sintel*, © Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), trimmed, cropped and mirrored.
- Typeface: Montserrat from Google Fonts, SIL Open Font License 1.1, served from this site.
- Globe: [cobe](https://github.com/shuding/cobe), MIT.
- Smooth wheel scrolling: [Lenis](https://github.com/darkroomengineering/lenis), MIT.
- Music is generated in the browser. Tracks and artists are made up.
