# 04 Search

## Data

Twelve made-up tracks in `src/data/tracks.json`. Each has a title, artist, length, tags, cover settings and music settings.

## Matching

1. Lower-case the text and split it into words. Drop words under three letters and fillers such as "and".
2. Count how many words match a track's title or tags exactly.
3. Keep tracks that match at least half of the words.
4. Sort by number of matches and show the best four.

"warm acoustic, hopeful" must return Porchlight first.

## States

| State | Trigger | Shown |
| --- | --- | --- |
| Results | Page load, with the example search | Up to four covers, matching tags in bold blue |
| Loading | Any search | Four placeholders and "Searching" |
| No results | Nothing matches, for example `zzz` | What to try instead |
| Error | **Type `error`** | A message and "Try again" |

The count or state is announced politely to screen readers.

## Results

Each cover plays its track. "Request" opens the form as a buyer, with the track named.

The example search and suggestions start each word with a capital. Matching ignores case.

On phones the results and the suggestions are each one row to swipe.
