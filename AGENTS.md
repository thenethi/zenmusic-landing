# Agent and contributor guide

Rules for anyone, human or AI, changing this repository.

## What this is

A one-page marketing site for Zen Music Group, a platform for licensing music for film, TV, ads and games.
It is a static React and TypeScript site. There is no backend: search and the early access form are simulated in the browser.

## Read first

| Question | Document |
| --- | --- |
| How do the parts fit together? | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| What must a feature do? | [docs/specs](docs/README.md) |
| Why was it built this way? | [docs/DECISIONS.md](docs/DECISIONS.md) |

## Commands

```bash
npm install
npm run dev        # local server
npm run check      # types, lint and unit tests
npm run build      # production build, prerendered to dist/
npm run test:e2e   # browser tests, run after a build
```

## Working rules

1. **Spec first.** If behaviour changes, change its spec in `docs/specs` in the same commit.
2. **Small commits.** One idea each, written as `type: summary` (`feat`, `fix`, `docs`, `test`, `refactor`, `style`, `perf`, `chore`).
3. **Never commit red.** `npm run check` and `npm run build` pass before every commit.
4. **Tokens only.** Colours, type sizes and spacing come from `src/styles/tokens.css`, and a unit test enforces it. Track colours come from the data file.
5. **Logic stays out of components.** Matching, validation and splitting money are pure functions in `src/lib`, with unit tests.
6. **Dependencies are a cost.** The site ships React, Lenis for wheel scrolling and cobe for the globe, and nothing else at runtime. Discuss before adding to that.

## Content rules

- Never invent customers, quotes or statistics. Label anything that is a placeholder.
- Catalog figures must match zenmusicgroup.com, and the footer says when they were checked.
- Only use media we have the rights to. The film credit in the footer is a licence condition, so it stays.
- Write "Zen Music Group", "license" and "catalog". Keep sentences short and plain.

## Definition of done

- Works from 360 px to 1920 px with no sideways scroll.
- Works by keyboard, and with reduced motion turned on.
- Every state in the spec exists: loading, empty, error and success.
- Nothing plays sound before the visitor asks.
