# Learning Language

### **[Open the site: thewoldaa.github.io/learning-language](https://thewoldaa.github.io/learning-language/)**

Learn programming languages in a tiny, fast static site. Long lessons from the
very basics to expert topics, flashcards, and interactive practice with 11
question types — in 3 interface/material languages: **ID / EN / JP**.

[![Live site](https://img.shields.io/badge/live%20site-thewoldaa.github.io%2Flearning--language-E4562F)](https://thewoldaa.github.io/learning-language/)

## What's inside

12 languages (JavaScript, TypeScript, Rust, C++, C#, Go, Python, Java, Kotlin, PHP,
Swift, Dart) · 288 lessons (8 units × 3 per language) · 2,304 questions · 1,728 flashcards.

| Language | Lessons | Questions | Cards |
|---|---:|---:|---:|
| JavaScript | 24 | 192 | 144 |
| TypeScript | 24 | 192 | 144 |
| Rust | 24 | 192 | 144 |
| C++ | 24 | 192 | 144 |
| C# | 24 | 192 | 144 |
| Go | 24 | 192 | 144 |
| Python | 24 | 192 | 144 |
| Java | 24 | 192 | 144 |
| Kotlin | 24 | 192 | 144 |
| PHP | 24 | 192 | 144 |
| Swift | 24 | 192 | 144 |
| Dart | 24 | 192 | 144 |

Each language follows the full path: basics → conditions & logic → loops →
functions → collections & strings → structures & objects → errors/advanced →
modules, tooling, and a mini project.

Question types: multiple choice (`c`), true/false (`tf`), select-all (`ms`),
build a line from tokens (`o`), order lines (`p`), fill in the blank (`f`),
predict the output (`out`), find the buggy line (`bug`), fix the line (`fix`),
match pairs (`m`), and write it yourself (`w`).

Plus: XP, daily streak, retry queue for wrong answers, hints, mixed practice
(10 questions from finished lessons), light/dark/system theme, 3 languages UI,
a skill-level placement flow, a leaderboard, and "Teleport" progress transfer
(copy code → paste on another device).

## Features

- **Static, no build step** — plain HTML + CSS + JS, hosted on GitHub Pages.
- **Lightweight by design** — the home page loads only `data/core.js` (UI +
  `LANGMETA` summary) and `app.js`; language data is fetched on demand.
- **3 languages** — every piece of prose is written `P('id | en | jp')`.
- **11 question types** — with immediate right/wrong feedback, explanation,
  sound effects, and a score screen with a percentage ring.
- **Skill level + placement test** — opening a language asks how well you know
  it (5 levels). Picking Basic or above runs a 5-question test that verifies
  your claim and sets your recommended starting unit (which is highlighted).
- **Leaderboard** — local rankings by XP. Set your name in **Teleport** and it
  shows on the board; the code carries name + XP to other devices.
- **Save reminder** — leaving with unsaved (not copied) progress shows an
  in-site popup with your Teleport code so progress is never lost.
- **Click to focus** — clicking a material sentence, key point, or code line
  highlights the matching part of the code example.
- **Command glossary** — every command, keyword and symbol used in a lesson's
  code is explained from scratch (what it is for + a usage example); a full
  searchable glossary per language lives at `#/g/<lang>`, and a "Dasar banget"
  (absolute basics) primer at `#/b/<lang>` walks through the first program
  line by line, with the basic rules and how to run it.
- **Reference library (Pustaka)** — a searchable index of ~1.9 million names
  from the official documentation of every language (`#/lib`, `#/lib/<lang>`:
  118,579 API names — classes, functions, methods, types, operators — each
  linking to its official page) plus package indexes (`#/pkg/py` 971,316 PyPI
  names, `#/pkg/php` 483,571 Packagist names, `#/pkg/rs` 344,960 docs.rs crates).
- **Learning system & ecosystem** — a profile page (`#/me`) with an XP level
  (5 bands: Beginner → Master), best streak, a 12-week activity heatmap, a
  daily goal (10/20/30/50 questions), 3 daily quests and 20 achievements
  (toast on unlock); a Review page (`#/rev`) collecting wrong questions and
  due flashcards; Notes & bookmarks on every lesson (saved per lesson);
  global search (`#/find`) across lesson titles, cards and command glossary;
  and a printable certificate (`#/cert`, `#/cert/<lang>`) for every completed
  language. The home page shows a "Today" card (goal progress, quests, links).
  A learning path page (`#/path`, `#/path/<lang>`) shows the lesson sequence
  with "next up"; the profile also has question-type mastery (`S.qt`).
- **Exam mode** (`#/exam`, `#/exam/<lang>`) — 20 mixed questions from all units,
  15-minute countdown (auto-finish when time is up), no explanations, pass at
  70%; results show time used, a review list of missed questions, best score
  and attempt count (`S.exam`). Two achievements (pass / 90%+).
- **Daily challenge** (`#/daily`) — one language chosen from the date (same for
  everyone that day), 10 seeded questions, one attempt per day score tracked
  (`S.daily`); links from the home hero.
- **Custom practice** (`#/build`) — pick a language, any subset of the 11
  question types, a unit scope and a question count (5–30); the pool counter
  shows how many questions match (`bdState`). Free-form practice, `mode
  'custom'`.
- **History** (`#/hist`) — the last 60 finished sessions (mode, language,
  score, date/time) in `S.hist`; clear button.
- **Keyboard shortcuts** — in a question: `1`–`4` (or 1–5) picks an answer
  option, `Enter` = Check / Next.
- **Settings** (`#/set`, also a header chip) — theme, interface language,
  sound, daily goal, leaderboard name, Teleport, and a two-step "reset all
  progress" (keeps the name).
- **Statistics** (`#/stats`) — totals from `S.hist` (sessions, questions,
  average, best session), per-mode and per-language breakdowns, a 7-day bar
  chart from `S.days`, and your best exam scores.
- **Instant load** — the page renders right away (no intro overlay).
- **Themes** — light / dark / system (`prefers-color-scheme`), stored in
  `localStorage` (`kc_theme`).
- **Progress** — saved in `localStorage` (`kalcode`, v2 format; old format is
  migrated automatically).

## Structure

```
index.html          loads only data/core.js then app.js (language data on demand)
favicon.ico         site icon (16x16, 32x32, 48x48 PNG-in-ICO)
style.css           layout + question components
app.js              practice engine v2 (11 question types, migration, mixed)
data/core.js        P(), UI in 3 languages, LANGS=[], LANGMETA (home summary)
data/<id>.js        one file per language: units[].ls[] holds lessons
data/lib/<id>.js    reference library index per language (names + kinds + relative URLs)
data/pkg/<id>.js    package-name index (py, php, rs) — one name per line
tools/validate.js   structure & content checker
tools/verify-all.js semantic audit of every question (dupes, keys, hints)
tools/check-out.js  runs `out` answers in the real runtime and compares
tools/generate-lessons.js  fills any missing lessons (idempotent)
tools/glossary.js   per-language command glossary (term, meaning, example)
tools/primer.js     per-language "Dasar banget" primer (first program, line by line)
tools/libinfo.js    prints the reference-library / package-index counts
docs/decisions.md   decisions & status
learning-language-expansion-spec.md   build spec
```

## Lightweight

- The home page loads no lesson data at all — only `data/core.js` (UI +
  `LANGMETA`: name, description, lesson/question/card counts) + `app.js`.
- `data/<id>.js` is loaded via a dynamic `<script>` when a route needs that
  language (`#/l/<id>`, `#/t/<id>`, `#/p/<id>`, `#/f/<id>`), then cached in
  memory. Hovering a language card prefetches it.
- Data files are compacted (single-line JSON).
- Initial load stays light: language data is still fetched on demand only.
- The reference library (`data/lib/<id>.js`) and package indexes (`data/pkg/<id>.js`)
  are loaded only when you open `#/lib` or `#/pkg/...` — never on the home page.
  They are static data: names + kind + relative path, no network calls.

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
node tools/validate.js        # full corpus check (8 units × 3 lessons)
node tools/verify-all.js      # semantic audit of all 2304 questions
node tools/check-out.js       # verify `out` answers
```

Language logo icons on the home page come from Simple Icons paths (CC0) and are
embedded in `app.js` as `LANGICON`; their color is `currentColor` so they follow
the theme.

`check-out.js` needs real runtimes (node, python, rustc, g++, dotnet, javac);
Go, Kotlin, PHP, Swift, and Dart questions are not runtime-verified because
those toolchains aren't on the dev machine — their output snippets are kept
as simple as possible. Missing lessons can be regenerated with
`node tools/generate-lessons.js` (existing lesson ids are always preserved).
