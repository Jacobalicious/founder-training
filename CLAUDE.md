# Founder Training

Phone-first web app (installable PWA) that trains Jacob daily in business thinking and vocabulary. A sketch, not a project yet.

## Layout
- `index.html` — the whole app (HTML/CSS/JS in one file, no build step, no framework).
- `lessons.js` — `DAYS`: 30 daily lessons (title, who, lesson, drill, journal question).
- `activities.js` — `ACTS`: 3 interactive challenges per day (pick, slider guess, sort into bins, tap in order). Helpers are scoped inside an IIFE: a global `S` would clash with app state.
- `terms.js` — `TERMS`: ~125 business words `[term, meaning, example]`. 4 unlock per day in array order; day 30 gets the remainder. Keep easy→hard ordering.
- `prizes.js` — 40 collectible SVG characters (`prizeSVG(i)`, rarity by index). User's own prize pics live in IndexedDB `founder-pics`, never in the repo.
- `sw.js` + `manifest.json` + `icon-*.png` — installable/offline support. Bump the cache name in `sw.js` if caching ever looks stale.

## How it works
- All progress lives in the browser's localStorage (`founder-training-v2`). No server, no accounts, so progress is per device/browser.
- One new day per calendar day. Daily flow: lesson → new words → 3 challenges (no writing) → quiz (wrong answers repeat until right).
- Skipping days costs 75 XP each (applied on next open). "Lock-in mode" in the Me tab tells the user how to make the phone open the app before distracting apps (iPhone Shortcuts / Android Focus mode).

## Run / test
- Open `index.html` directly in a browser; the service worker only registers over http(s).
- Syntax check: extract the inline `<script>` and run `node --check`.
- Headless Edge screenshots render wider than `--window-size` on narrow widths; that cut-off is a screenshot quirk, not a layout bug. Take screenshots at scale 0.5.
