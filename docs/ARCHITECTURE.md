# Architecture

## 1. Goals and constraints

| Goal | What it means for the design |
| --- | --- |
| Show the product, not describe it | Search, music, and fee splitting all work on the page |
| Fast on a phone | HTML is prerendered, film loads late, the only runtime dependencies are React, Lenis (smooth wheel scrolling) and cobe (the globe). The last two load late |
| Usable by everyone | WCAG 2.1 AA, keyboard access, a calm version for reduced motion |
| Easy to explain | Few layers, plain CSS, no state library |
| No backend | Network calls are simulated behind an interface that a real API can replace |

## 2. System context

```mermaid
flowchart LR
  dev[Developer] -->|git push| gh[GitHub]
  gh -->|build| host[Static host]
  host -->|HTML, CSS, JS, film| browser[Visitor's browser]
  subgraph browser_side [Runs in the browser]
    browser --> search[Simulated search]
    browser --> form[Simulated form]
    browser --> synth[Generated music]
  end
```

No visitor data leaves the browser. There are no cookies, no analytics and no third-party requests.

## 3. Layers

Imports only point downwards.

```mermaid
flowchart TD
  app[App] --> sections[sections: one file per page section]
  sections --> components[components: buttons, film, liquid canvas]
  sections --> state[state: player, motion]
  components --> state
  state --> engines[engines: synth, liquid, frame loop]
  components --> engines
  components --> hooks[hooks: in view, covered, seen]
  sections --> services[services: search, early access]
  services --> lib[lib: pure functions]
  sections --> lib
  lib --> data[data: tracks.json]
```

| Folder | Holds | Rule |
| --- | --- | --- |
| `src/sections` | One component and one stylesheet per page section | May use anything below |
| `src/components` | Shared building blocks | Know nothing about sections |
| `src/state` | Small stores: player, motion, page ready | The only shared state |
| `src/hooks` | What is on screen | Generic, no page knowledge |
| `src/engines` | Web Audio, WebGL and the frame loop | No React |
| `src/services` | Async calls, simulated for now | The seam where a real API goes |
| `src/lib` | Matching, validation and money | Pure, unit tested |
| `src/data` | `tracks.json` and page content | No logic |

## 4. Rendering

```mermaid
sequenceDiagram
  participant B as Build
  participant H as Static host
  participant V as Browser
  B->>B: Vite builds the client bundle
  B->>B: React renders the page to HTML
  B->>H: dist/index.html with full content
  V->>H: Request page
  H-->>V: Complete HTML, styles, poster image
  Note over V: Headline and poster paint before React loads
  V->>V: React hydrates
  V->>H: Request the first clip after the page has loaded
```

Server and first client render must match. Anything that depends on the device (screen size, reduced motion) is read in an effect or through `useSyncExternalStore` with a server value, never directly during render.

## 5. State

| State | Lives in | Why there |
| --- | --- | --- |
| Current track, playing or not | `state/player` | The hero, search results and mini player all show it |
| Film on or off, reduced motion | `state/motion` | Every film and canvas obeys it |
| Role and track chosen before signing up | `App` | Search and the two sides pass it to the form |
| Search text and result | `Search` | Nobody else needs it |
| Form values and errors | `EarlyAccess` | Nobody else needs it |
| Loudness | Read from the synth every frame | Changes 60 times a second, so it never enters React state |

The stores are plain modules read with `useSyncExternalStore`, so there is no provider nesting and no library.

## 6. Main flows

### Search

```mermaid
stateDiagram-v2
  [*] --> results: example search on load
  results --> loading: submit or suggestion
  empty --> loading: submit
  error --> loading: try again
  loading --> results: matches
  loading --> empty: no matches
  loading --> error: request failed
  loading --> loading: newer search replaces older
```

A newer search aborts the older one, so a slow reply can never overwrite a fast one.

### Playing music

```mermaid
sequenceDiagram
  actor V as Visitor
  participant C as Component
  participant P as Player store
  participant S as Synth
  participant L as Liquid canvas
  V->>C: Press play
  C->>P: play(track)
  P->>S: Start scheduling notes
  P-->>C: playing = true, every play button updates
  loop Every frame while visible
    L->>S: level()
    S-->>L: Loudness, 0 to 1
    L->>L: Redraw the surface
  end
```

### Early access

```mermaid
stateDiagram-v2
  [*] --> editing
  editing --> editing: invalid, focus first problem
  editing --> sending: valid
  sending --> success
  sending --> failed: request failed, values kept
  failed --> sending: try again
```

## 7. Media pipeline

Nine clips, each with a wide and a tall version, plus posters.

1. A poster shows straight away. The first one is preloaded.
2. A clip gets its `src` only when it comes on screen, and never before the page has loaded.
3. It pauses when it leaves the screen or another shot covers it.
4. With reduced motion or "Pause video", clips do not load at all.

## 8. Drawing pipeline

One WebGL renderer draws every still cover and copies the picture into ordinary 2D canvases, because browsers limit the number of live WebGL contexts. The large interactive surface has its own renderer. One shared frame loop runs only while something visible is moving.

## 9. Failure modes

| If this fails | The visitor sees |
| --- | --- |
| JavaScript | The full page text and posters, without the interactive parts |
| WebGL | Dark panels with readable text. Nothing else changes |
| Web Audio | The play button returns to "play" |
| A clip | The poster stays |
| Search | An error message and "Try again" |
| Form submission | An error message, with everything they typed kept |

## 10. Moving to a real backend

Proposed, **not built**. `src/services` is the only folder that changes on the page side.

```mermaid
flowchart LR
  page[Landing page] -->|GET /tracks?q=| edge[API gateway: rate limits, cache]
  page -->|POST /early-access| edge
  edge --> searchsvc[Search service]
  searchsvc --> index[(Track index: tags and audio features)]
  searchsvc --> rights[(Rights database)]
  edge --> leads[Early access service]
  leads --> crm[(CRM)]
  leads --> queue[Queue] --> mail[Confirmation email]
  audio[(Preview audio)] --> cdn[CDN] --> page
```

| Concern | Approach |
| --- | --- |
| Search by feel | Text and audio embeddings, with tag filters. The matcher here stands in for that |
| Speed | Cache common searches at the edge, stream previews from a CDN |
| Spam | Rate limit and bot check on the form, validate again on the server |
| Duplicate sign-ups | Idempotency key on submit, unique work email |
| Slow email or CRM | Save first, then hand over to a queue, so the visitor never waits |
| Privacy | Collect four fields, state why, delete on request |
