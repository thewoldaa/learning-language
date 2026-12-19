# Learning Language

### **[Open the site: thewoldaa.github.io/learning-language](https://thewoldaa.github.io/learning-language/)**

Learn programming languages in a tiny, fast static site. Short lessons, flashcards,
and interactive practice with 11 question types, in 3 interface/material languages:
**ID / EN / JP**.

[![Live site](https://img.shields.io/badge/live%20site-thewoldaa.github.io%2Flearning--language-E4562F)](https://thewoldaa.github.io/learning-language/)

## What's inside

12 languages (JavaScript, TypeScript, Rust, C++, C#, Go, Python, Java, Kotlin, PHP,
Swift, Dart) · 48 lessons · 384 questions · 288 flashcards.

| Language | Lessons | Questions | Cards |
|---|---:|---:|---:|
| JavaScript | 8 | 64 | 48 |
| TypeScript | 4 | 32 | 24 |
| Rust | 3 | 24 | 18 |
| C++ | 4 | 32 | 24 |
| C# | 4 | 32 | 24 |
| Go | 4 | 32 | 24 |
| Python | 6 | 48 | 36 |
| Java | 3 | 24 | 18 |
| Kotlin | 3 | 24 | 18 |
| PHP | 3 | 24 | 18 |
| Swift | 3 | 24 | 18 |
| Dart | 3 | 24 | 18 |

Question types: multiple choice (`c`), true/false (`tf`), select-all (`ms`),
build a line from tokens (`o`), order lines (`p`), fill in the blank (`f`),
predict the output (`out`), find the buggy line (`bug`), fix the line (`fix`),
match pairs (`m`), and write it yourself (`w`).

Plus: XP, daily streak, retry queue for wrong answers, hints, mixed practice
(10 questions from finished lessons), light/dark/system theme, 3 languages UI,
and "Teleport" progress transfer (copy code → paste on another device).

## Features

- **Static, no build step** — plain HTML + CSS + JS, hosted on GitHub Pages.
- **Lightweight by design** — the home page loads only `data/core.js` (UI +
  `LANGMETA` summary) and `app.js`; language data is fetched on demand.
- **3 languages** — every piece of prose is written `P('id | en | jp')`.
- **11 question types** — with immediate right/wrong feedback, explanation,
  sound effects, and a score screen with a percentage ring.
- **Boot animation** — on every load/reload a cursor flies over the page and
  clicks each section into view, then types a word with a typo, deletes it, and
  fixes it. Click anywhere to skip.
- **Themes** — light / dark / system (`prefers-color-scheme`), stored in
  `localStorage` (`kc_theme`).
- **Progress** — saved in `localStorage` (`kalcode`, v2 format; old format is
  migrated automatically).

## Structure

```
index.html          loads only data/core.js then app.js (language data on demand)
style.css           layout + question components
app.js              practice engine v2 (11 question types, migration, mixed)
data/core.js        P(), UI in 3 languages, LANGS=[], LANGMETA (home summary)
data/<id>.js        one file per language: units[].ls[] holds lessons
tools/validate.js   structure & content checker
tools/check-out.js  runs `out` answers in the real runtime and compares
docs/decisions.md   decisions & status
learning-language-expansion-spec.md   build spec
```

## Lightweight

- The home page loads no lesson data at all — only `data/core.js` (UI +
  `LANGMETA`: name, description, lesson/question/card counts) + `app.js`.
- `data/<id>.js` is loaded via a dynamic `<script>` when a route needs that
  language (`#/l/<id>`, `#/t/<id>`, `#/p/<id>`, `#/f/<id>`), then cached in
  memory. Hovering a language card prefetches it.
- Data files are compacted (single-line JSON): total data 490 KB → 242 KB.
- Initial load: ~78 KB raw / ~28 KB gzip (was ~566 KB).

## Hosting (GitHub Pages, live)

- Site: **<https://thewoldaa.github.io/learning-language/>**
- Repo: <https://github.com/thewoldaa/learning-language>
- Pages source: branch `main`, folder `/ (root)`

## Adding material

All material lives in `data/<id>.js`. Every prose string is written
`P('id | en | jp')` (careful: the text must not contain ` | ` — use a word or
`-` instead). A lesson looks like:

```js
{id:'js-u2-l3', lvl:1, t:P('...'), x:P('...'), c:'...code...',
 k:[[P('question'), P('answer')], ...],          // exactly 6 cards
 src:[['name','https://...'], ['name','https://...']],  // at least 2
 e:[['c', P('...'), [...], 0, P('...')], ...]}           // exactly 8 questions
```

Question types and shapes follow section 4.3 of the spec; at least 6 different
types per lesson and no 3 same types in a row. Lesson `id`s are stable and must
not change after release.

## Validation

```bash
node tools/validate.js --min-units=1 --min-lessons=1   # current (partial) corpus
node tools/check-out.js                               # verify `out` answers
```

Language logo icons on the home page come from Simple Icons paths (CC0) and are
embedded in `app.js` as `LANGICON`; their color is `currentColor` so they follow
the theme.

`--min-units`/`--min-lessons` are only for the partial corpus; a full Phase 1
release uses the defaults (8 units, 3 lessons per unit). `check-out.js` needs
real runtimes (node, python, rustc, g++, dotnet, javac); Go, Kotlin, PHP, Swift,
and Dart questions are not runtime-verified because those toolchains aren't on
the dev machine — their output snippets are kept as simple as possible.
