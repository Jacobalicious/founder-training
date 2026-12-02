## Done
- Phone PWA: daily lesson → 4 words → 3 interactive challenges → must-pass word quiz. XP/ranks, streak, skip penalty, Words tab, Lock-in mode.
- 30 lessons (lessons.js) on real founders with real numbers: Munger, Musk, Bezos, Blakely, Walton, Grove, Huang, Buffett, Singleton, Leonard, Inamori, Nadella, Jobs.
- 120 words (terms.js), 4 per day, each block matching that day's lesson.
- 90 challenges (activities.js): pick / slider / sort / order. Sliders are only for maths now; trivia number guesses became "what is the principle" picks (Jacob: memorising exact numbers is pointless). Drill + journal writing removed.
- Research notes: research/business-people.md.
- Day-complete celebration overlay (trophy, XP/streak/prize stats, "Open my prize") then a big green "DONE FOR TODAY" card with today's prize + unlock countdown.
- Habit features (2026-11-29): flickering streak flame, 🧊 streak freezes (1 per 7-day streak, max 2), escalating skip penalty (75/150/225…, max 300), 2-minute mode (words + 4-question quiz, half XP), resume mid-quiz, bonus days (every 3rd streak day, not random; double XP + extra prize), level-up prize, Sunday weekly recap (also in Me tab), app-icon badge, daily reminder (.ics calendar alarm + Android periodicSync notifications).
- pics/ (gitignored, served privately): 62 SFW anime femboy pics from safebooru (tag otoko_no_ko, filtered + hand-checked), list in pics/list.json; GIFs = Legendary. Re-download script was /tmp/grab.py (not kept).
- Prizes tab: pics/ art + user's own pics (IndexedDB, hidden until won). The 40 drawn SVG characters (prizes.js) are retired from the pool (Jacob: ugly); already-won ones get swapped for a pics/ one on load. Pinterest needs login, so not used.
- App moved to a private Tailscale address (see Must know); Claude can push now (worked this session).

## In progress
- Nothing half-done. All code committed and pushed.
- Waiting on Jacob: open the old github.io app once on his Pixel (it forwards + carries progress), install the new address to home screen, confirm days/XP came across. Then make the repo private.

## Next
- After Jacob confirms the move: `gh repo edit Jacobalicious/founder-training --visibility private --accept-visibility-change-consequences`.
- Jacob runs autostart.ps1 at the PC (server currently running only until reboot).
- Jacob tests habit features + prizes on his phone (Pixel 8a, Android; calendar .ics download least certain). Prize reveal pop-up never clicked through in a test.
- Jacob tests the challenges on his phone; fix whatever he reports (tap logic was only checked by screenshot, not by clicking through).
- Ideas if he wants more fun: more challenge types, a daily streak reward, replaying past days' challenges.

## Must know
- NEW private home: https://hamster.tail50ab6c.ts.net:8444/ (tailnet only). serve.py (127.0.0.1:8767, hides .git) + `tailscale serve --bg --https=8444 http://127.0.0.1:8767`. This PC (hamster) must be on.
- Old public site (jacobalicious.github.io/founder-training) now auto-forwards to the private URL with progress in #import=. Once Jacob has moved, make the repo private (`gh repo edit --visibility private --accept-visibility-change-consequences`), which kills Pages.
- Test pages that need pics/ must be served via http://127.0.0.1:8767 (fetch fails on file://).
- Autostart: a scheduled task for pythonw didn't bind the port (unknown why); autostart.ps1 makes a Startup-folder shortcut instead. Auto mode blocked Claude running it; Jacob runs it.
- Progress is localStorage only (key founder-training-v2). Old journal notes stay in S.notes but are no longer shown.
- activities.js helpers (P/G/S/O) are inside an IIFE: a global `S` clashes with app state `S` and blanks the app.
- Bump the cache name in sw.js (now founder-v8) when files change; add new files to its list.
- Headless Edge test: copy index.html to _test.html with a localStorage-setting script before lessons.js; screenshots at scale 0.5 look cut off on the right (a quirk, not a bug). The current day comes from `done`, not `prog.day`.
