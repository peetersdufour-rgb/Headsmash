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
| pgtest.js | Progression: XP and levels from every mode, World Points from finished Solo matches only (never from Multiplayer), worlds opening at their World Points (levels never open them), rewards paid once (also across reloads), missions, achievements, the one-time reset |
| solotest.js | Solo and Multiplayer: Solo has no Attack or Dodge, the original contact squish, calm rivals and a fixed field; Multiplayer modes play a random world and never change the Solo world; the basics lesson before the first Solo match and the combat lesson before the first Multiplayer match; the version 4 migration of the lesson flags |
| hometest.js | The home screen: both progress panels and their (i) explanations, every button and tile, the three Multiplayer cards (Classic and Battle Royale say they are against AI opponents, Private Party is online), and the layout on small and large iPhones (no scrolling, nothing overlapping) |
| migtest.js | The version 4 save migration (starting World Points from the worlds already open, nothing paid twice, no invented scores, no World Points from past Multiplayer matches), the four Stats tabs (Solo, Classic, Battle Royale, Overall) and the mode labels on missions and achievements |
| rbtest.js | Restore-point safety: a save upgraded and played in this build still opens in the previous live build (2026-12-11g) with all progress, a match played there is saved normally with the World Points left in the save, and coming back to this build loses nothing and pays nothing twice (a world the previous build opened by level stays open, with World Points raised to its total, as the one-time upgrade does). Needs the previous build served as live11g.html (see the comment at the top) |
| wkmem.js | Real WebKit (Safari's engine, WebKitGTK's MiniBrowser through WebKitWebDriver) at a phone-sized window: the memory of every WebKit process over time, the page state, crashes; optional tap, actions and a memory cap (comments at the top). Needs WebKitWebDriver, MiniBrowser and an X display such as Xvfb |
| wkff.sh | WebKit memory through a whole match, results screen included (wkmem.js underneath). Software WebKit runs the game at about a tenth of real speed here, so the script adds game updates between frames. MODE=royale or classic; PAGE and START measure another build, e.g. the previous live one |
| wkburst.sh | WebKit memory while a giant (size 8, the bot brain driving) smashes through the Suburban City in Solo, the bursts' heaviest case for memory; extra game updates between frames as in wkff.sh. PAGE measures another build, e.g. the previous one |
| audtest.js | The audio manager: nothing before the first tap, the tap starts it, sprites decoded, every sound present, one music track at a time (lobby, Solo, Classic, Battle Royale) and the lobby track carrying on across menus, the Classic finish and the Battle Royale layers and opening, pause ducking, a hidden page suspending audio, Music and Sound effects switches and volumes saved on the device, smash sounds by material and size (main sound and accents: a tree cracks with a leafy accent, a house plays its crash with bricks and glass; several things at once: the biggest leads, at most two accents and two other materials, a rubble tail for many), bigger things lower, voice limits, no clipping |
| dxtest.js | The destruction overhaul is visual and audio only: the same 60 Suburban City smashes give exactly the score, growth and Solo world-bar counts of the build before it (env URL0, a copy of that build on the test site; `URL0=none` skips it); in Solo, Classic and Battle Royale a small thing and a large building burst into their own pieces (cut in the worker first), never squashed or sunk, with bits, shake and their sounds, and a giant walks through the city for 6 s (the look-ahead and worker running between short runs of steps): bursts, none squashed, bits in flight and camera shake inside their budgets, the models kept within 24 MB; respawn times keep their old ranges whether a thing burst at once or waited for its cut; no page errors |
| labtest.js | The destruction lab (`test/?lab`, build 2026-12-22a): it opens only on the test copy, as a round with no rivals, no clock and nothing recorded; tree, car, house, big building and skyscraper each burst into their own pieces within the owner's ranges (25-50, 30-60, 50-100, 80-250, 200-400), hidden at once (no squash), pieces in the air and gone after their lifetime; a giant walking through a block breaks everything it touches into pieces; the four sliders, slow motion, Reset town and Exit lab; outside the test copy `?lab` does nothing, and a Classic match bursts things the same way. Runs the page on a virtual clock (env BASE, default the local site) |
| labrec.js | Records the destruction-lab examples frame by frame (30 fps, phone size, virtual clock) into `rec/<ex>/` with `rec/info.json`; `ex:slow` turns 0.3x slow motion on at the blow. env SC, BASE |
| labvid.py | `python3 labvid.py out.mp4 tree car house big sky block` (or `house_slow big_slow`): one video of the recorded examples, a title card for each with its pieces and the owner's target. Needs Pillow and ffmpeg |
| labperf.js | Frame cost in the destruction lab (phone size, virtual clock): the cutting while it opens, then for nothing smashed, the house, big building, skyscraper and the giant's walk the button's cost, script time per frame (mean, 95%, worst), the busiest moment's pieces, draw calls and triangles, and every frame over 12 ms with the shaders compiled or models cut in it. env BASE |
| gameperf.js | Frame cost of smashing in real matches (phone size, virtual clock, real time between frames so the cutting worker runs beside them): Solo, Classic and Battle Royale on the Suburban City and two generated worlds, at several sizes, a bot brain walking the player through town. Per scene: script time per frame (mean, 95%, worst), things broken, bursts (at once, after waiting for their cut, too late, over the budget), the busiest moment's pieces, draw calls and triangles, the models kept, and every frame over 12 ms with what happened in it. Also runs on builds before the bursts, to compare. env BASE, PAGE, SCENES, N |
| hostlab.js | The destruction lab on the hosted test copy (env URL, WANT for the build), driven like a player (the hosted page has no test hook): `test/?lab` opens with nothing covering it, the House and Skyscraper buttons smash their example and the lab's read-out names it (Cedar Ranch, Sunrise Spire) with its pieces, every file loads, no page errors. Needs `site/three.min.js` next to it |
| hostburst.js | The live game as hosted (env URL, WANT), with the test hook added to the page on its way in (every other file from the host): a Solo match on the Suburban City with a player of size 5 walked by the bot brain in real time bursts things from models cut in the worker, squashes nothing, scores, throws nothing and fails no request; saves shots/hostburst.png. Needs site/three.min.js next to it |
| audloop.js | The music loops without a seam: in the notes of all four tracks no silent bar and no gap longer than a beat, also across the loop point; live, the lobby and Solo tracks jumped to just before their end keep every note on the same beat grid through the loop point, with no drop-out in the sound |
| maptest.js | Every map builds and plays |
| wbtest.js | Solo world bars: moving old World Points onto the bars, a round adds at most 60%, leaving keeps the bar, Classic never fills it, a full bar opens the next world mid-round (once), longer rounds per world, kept after a reload |
| dctest.js | Daily chest: shown on the first visit of the day, fixed contents shown before opening, paid once, a missed day pauses the streak, day 7 cosmetic (an owned one becomes coins). On the test site the chest only appears for tests that set `hs-test-chest` (see sync.sh) |
| soloui.js | Screenshots of the Solo world card (start, round max, mid-round unlock banner), the results, and the home panel; env W and H for the screen size |
| gztest.js | The map kit loads gzipped where the browser can unpack it, and plain where it cannot |
| hostcheck3.js | The hosted test copy on GitHub Pages (env URL, WANT for the build): it serves the expected build, the debris pack (`assets/fx/debris.json` and `.bin`) and the current sound file load with status 200, a fresh visitor's first Play starts the tutorial, no page errors. Needs `site/three.min.js` next to it (the CDN is not reachable here) |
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
| giantstep.js | Sixteen giants smashing at once at 60 steps a second: main-thread cost per frame, smash animations, breaks, particles, debris pieces and bursts per second, and how many debris and burst pieces are in flight (one long run, so only models cut before it burst). `node giantstep.js [points] [seconds]` |
| camtest.js | The camera zoom over a Classic, a Battle Royale and a Giant match: how far it pulls back, the fastest change, and how often it turns from zooming out to zooming in |
| audgiant.js | Late-game destruction with giants (pass/fail limits as well): a giant player in Solo, then every competitor a giant around the player in Classic, the game updating at its real speed without drawing. On every sample of the output: sounds at once, peak, the loudest 100 ms, how hard the limiter works, how many sounds start each second, how varied the smash sounds are, and the music still playing under it |
| perfprof.js | Frame profiler: real frames (game update, camera, culling, effects, overlay, render) at a fixed 60 Hz step, each frame yielding to the browser like requestAnimationFrame, early and late in Solo, Classic and Battle Royale, plus all-giants and a giant Solo player. Per phase: average, 95th percentile and worst; draw calls and triangles (main and shadow pass, and per kind: objects, characters, forest, debris...); JS heap and allocation rate; a GPU load proxy (frames finished on the software GPU with and without shadows); GPU memory estimate. `PROF=1` adds a CPU sampling profile, `ALLOC=1` an allocation profile, `URL` picks the build, `OUT` writes JSON |
| shaderprobe.js | Lists every shader compiled after a match has started (each is a hitch the first time an effect appears), with the frame, how long it took, the object that owns it and how its key differs from the nearest compiled one. `node shaderprobe.js classic|royale|solo [seconds]` |

## Party tests

Start the party server first: `cd server && npm install && PORT=8787 node server.js`. The party
tests open the game with `?party=ws://localhost:8787/party`; the game accepts that override only on
`localhost`, never on the live site.
