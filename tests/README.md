# Test scripts (development only; the game never loads these)

Browser tests written with Playwright. They were run from a scratch folder, so the paths inside
them point to `/tmp/claude-0/s/017389373754/scratchpad`. To run them somewhere else, change that
path in `sync.sh`, `runall.sh`, `runlane.sh` and the `SH=` screenshot folder in the party tests.

## Setup

1. Make a folder for the test site (the scripts call it `site/`) and put three.js r128 in it as
   `three.min.js` (from `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`).
2. `./sync.sh` copies `index.html` into the test site, switches it to the local three.js, and adds a
   small hook (`window.__ev`) that lets the tests read and drive the game.
3. Serve the site: `cd site && python3 -m http.server 8765`.
4. Run a test: `node smoke.js`, or several in a row: `./runall.sh cbtest.js brtest.js` (summary in
   `runall.out`, full logs in `logs_<test>.out`). `OUT=lane.out ./runlane.sh ...` does the same
   into another summary file, so two lists can run side by side.

## The suites

| Script | What it checks |
|---|---|
| smoke.js | A skin with a finish, a few seconds of a match, no errors |
| cbtest.js | Combat: locked warning circles (blue/red), wind-up, full speed from the impact on (hit or miss: running, turning, Dodge, abilities and smashing things while dazed; only Attack waits), misses and dazed time, counters, perfect dodges, the usual squish, bot reactions (a dazed bot still runs), HUD and keys, and a live bot match (the forgiving bots land only a few hits, so it plays up to four stretches of 100 s until there has been a hit, a miss and a squish) |
| brtest.js | Battle Royale: the opening (title, flyover, 3-2-1-SMASH!, nothing moves and no clock runs until SMASH!, reduced motion, leaving during it), lives, the adaptive zone (warning pulse, each stage ends at the circle it announced and never inside the room the survivors need, holds, a tighter circle when the field thins, bigger survivors keep it wider, it always closes in the end), zone damage, eliminations, spectating, results |
| abtest.js | The six abilities, combinations, pause / resume / restart / leave |
| restest.js | Results screen: placement, rewards, records, Play again, Return to Lobby |
| tuttest.js | First-time tutorial flow (with the dodge-and-counter lesson against a Big Bot, which walks round you when a building is at your back so a plain Dodge gets you out), rewards, skip, replay, leaving |
| tutlayout.js | Tutorial cards never cover the controls, at five screen sizes |
| pgtest.js | Progression: XP, levels, rewards, map unlocks, the one-time reset |
| maptest.js | Every map builds and plays |
| pftest.js | Player profiles on one device |
| settest.js | Settings switches and the options they control |
| cztest.js | Locker and Shop tabs, previews, a purchase, bundles, equipping |
| trtest.js | Movement trails in a real match |
| frtest.js | Profile frames and banners |
| celtest.js | Level-up and unlock celebrations |
| ptoffline.js | Party connection problems: the game uses the Render server; a sleeping server (a local stand-in that holds connections, then starts) shows "Waking up" after 4 s and the room opens once it is up; the connecting overlay is in front of the Party and Join screens; Cancel stops trying; a server that never answers ends with "Can't reach the party server" after about 75 s; no address explains parties are not online; solo still plays (about 3 minutes) |
| ptui.js | Party screens with the local party server: hub, host, join (wrong and right code), room on both sides, pickers, kick, leave, rejoin |
| ptmatch.js | A party match between two browsers: start and countdown, the same field, movement with instant response, shared destruction, scores, timer, abilities, attack and dodge, red circles locked in the same place on both screens, misses and dazed stars, a dazed guest still running on both screens, results, Back to Party, then a guest leaving mid-match |
| ptmatch2.js | Three players: Battle Royale (the opening plays on all three screens and SMASH! lands within half a second everywhere, the zone waits for it; a giant's crumbled objects reach the guests as crumbles; zone, lives, elimination, places), a guest in the background and back, a dropped connection that reconnects, the host leaving (the party closes and its code stops working) |
| ptperf8.js | A full party (host and seven guests): a ninth player is refused, messages a second and data per guest, everyone in step, no errors; then, with the guests' browsers closed, what one update to seven friends costs the host to build and send (the frame times printed during the match are for information: here all eight browsers share one processor) |

## Measurements (not pass/fail)

| Script | What it measures |
|---|---|
| brm.js | Whole Battle Royale matches stepped as fast as possible with the player driven by the bot brain: length, zone radius and sizes at 10, 6 and 4 left, crowding, lives lost to the zone and to squashes, every zone stage (W wait, S shrink, H hold). `node brm.js <matches> [seed] [player skill]`; `TWEAK='...'` runs code before each match (used to compare growth curves and zone settings) |
| giantstep.js | Sixteen giants smashing at once at 60 steps a second: main-thread cost per frame, smash animations, breaks, particles and debris per second, and how many are alive. `node giantstep.js [points] [seconds]` |
| camtest.js | The camera zoom over a Classic, a Battle Royale and a Giant match: how far it pulls back, the fastest change, and how often it turns from zooming out to zooming in |

## Party tests

Start the party server first: `cd server && npm install && PORT=8787 node server.js`. The party
tests open the game with `?party=ws://localhost:8787/party`; the game accepts that override only on
`localhost`, never on the live site.
