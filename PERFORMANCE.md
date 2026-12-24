# Performance: what costs what, what was fixed, and the budgets for new assets

Newest first. Candy Kingdom's downtown with the thick towers (build 2026-12-24b) and Candy Kingdom itself (build 2026-12-24a) were measured on 24 December 2026, the new menus, wheels and characters (build 2026-12-23c) on 23 December 2026, the bursts in every
mode (build 2026-12-22b) and the destruction lab (2026-12-22a) on 22 December 2026, the destruction overhaul (build 2026-12-21b) and the new Suburban City maps (2026-12-21a) on 21 December 2026; the performance pass further down is build 2026-12-17a, measured on 17 December 2026. The tools are
`tests/gameperf.js`, `tests/perfprof.js`, `tests/shaderprobe.js`, `tests/giantstep.js`, `tests/audgiant.js` and `tests/wkff.sh` (how to run them:
`tests/README.md`).


## The lobby theme (build 2026-12-24c, 24 December 2026, test copy)

The lobby track is a finished stereo recording instead of notes played from short samples. Decoded it takes 20.5 MB (44.1 kHz) or 22.3 MB (48 kHz, iPhones); the
old track's samples took 5 MB. It is let go when a match starts, before the match's own track is decoded. The loading peak (1.5 to 2 GB in Safari's engine, the city
at full resolution) grows by about 1%; that is calculated, not measured. Decoding takes .26 s in Safari's engine here, off the page's own thread. Playing it costs
the page nothing: no notes to schedule. Download: 1.2 MB (before .28 MB), once the lobby stands; none with music switched off.

## Candy Kingdom's downtown with thick towers (build 2026-12-24b, 24 December 2026, released to the live game)

Measured in the same way as the build before it (next section). Script time per frame, mean / 95% / worst of 240 frames:

| Scene, Candy Kingdom | 2026-12-24a | 2026-12-24b |
|---|---|---|
| Solo, size 1.5 | 5.7 / 7.8 / 11.0 ms | 6.0 / 8.2 / 12.2 ms |
| Solo, size 5 | 5.8 / 8.0 / 13.0 ms | 6.3 / 9.3 / 14.2 ms |
| Solo, giant (11) | 6.7 / 8.9 / 21.5 ms | 7.3 / 10.1 / 19.4 ms |
| Classic, size 4 | 5.9 / 8.1 / 23.4 ms | 5.8 / 8.2 / 16.1 ms |
| Battle Royale, giant (9) | 6.1 / 9.0 / 29.3 ms | 7.6 / 11.4 / 22.8 ms |

What a picture of Solo asks of the graphics chip, picture and shadow pass together, average over 8 places (most in brackets):

| Scene, Candy Kingdom | 2026-12-24a | 2026-12-24b |
|---|---|---|
| Solo, size 1.5 | 197 (225) calls, 464k (524k) triangles | 192 (216), 449k (512k) |
| Solo, size 5 | 237 (271), 528k (581k) | 222 (254), 510k (588k) |
| Solo, giant (11) | 262 (313), 692k (789k) | 244 (286), 648k (760k) |

A picture costs a little less than before although there are more big towers: fewer things stand in it, and the thick towers are in the pack as their
lighter model only (3,214 to 8,500 triangles each). The script's time went up by 0.3 to 0.6 ms in Solo and by 1.5 ms for the giant of Battle Royale.

Memory in WebKit (Safari's engine), measured as in the next section: a Solo round as a giant for 200 s, both worlds side by side.

| Run | Bursts | Page process while playing | Highest (2026-12-24a) | Highest, all processes (2026-12-24a) | Crashes |
|---|---|---|---|---|---|
| Candy Kingdom | 1,603 | 1,530-1,682 MB | 1,708 MB (1,780) | 1,973 MB (2,041) | 0 |
| Suburban City | 1,404 | 1,520-1,689 MB | 1,719 MB (1,687) | 1,988 MB (1,953) | 0 |

## Candy Kingdom, a lighter shadow pass, clearer see-through buildings (build 2026-12-24a, 24 December 2026, only on the test copy)

**Script time per frame** in real matches (`tests/gameperf.js` with PR=.25, one page after the other, nothing else running; mean / 95% /
worst of 240 frames). At 60 frames a second a frame has 16.7 ms.

| Scene | Live 2026-12-23c, Suburban City | 2026-12-24a, Suburban City | 2026-12-24a, Candy Kingdom |
|---|---|---|---|
| Solo, size 1.5 | 4.2 / 6.0 / 7.4 ms | 4.2 / 5.9 / 15.7 ms | 5.7 / 7.8 / 11.0 ms |
| Solo, size 5 | 4.6 / 6.6 / 11.1 ms | 4.7 / 7.2 / 16.0 ms | 5.8 / 8.0 / 13.0 ms |
| Solo, giant (11) | 5.0 / 6.7 / 11.1 ms | 5.5 / 7.6 / 12.0 ms | 6.7 / 8.9 / 21.5 ms |
| Classic, size 4 | 5.8 / 8.3 / 32.0 ms | 5.0 / 7.4 / 33.4 ms | 5.9 / 8.1 / 23.4 ms |
| Battle Royale, giant (9) | 5.6 / 7.6 / 33.4 ms | 4.2 / 5.9 / 29.2 ms | 6.1 / 9.0 / 29.3 ms |

The city costs what it did; Candy Kingdom takes 1 to 2 ms more (more different models in one view). No burst came late or was left out
in any scene.

**What a picture asks of the graphics chip**, picture and shadow pass together, average over 8 to 10 places (most in brackets):

| Scene | Live 2026-12-23c, Suburban City | 2026-12-24a, Suburban City | 2026-12-24a, Candy Kingdom |
|---|---|---|---|
| Solo, size 1.5 | 143 (178) calls, 397k (446k) triangles | 126 (160), 371k (414k) | 197 (225), 464k (524k) |
| Solo, size 5 | 147 (170), 407k (442k) | 141 (163), 411k (451k) | 237 (271), 528k (581k) |
| Solo, giant (11) | 158 (190), 525k (620k) | 154 (180), 529k (620k) | 262 (313), 692k (789k) |
| Battle Royale, size 1.5 | 163 (207), 622k (853k) | - | 147 (185), 569k (785k) |
| Battle Royale, size 5 | 185 (216), 609k (739k) | - | 185 (210), 598k (718k) |
| Battle Royale, giant (9) | 176 (201), 566k (675k) | - | 185 (200), 594k (698k) |
| Classic, size 5 | - | - | 156 (185), 594k (727k) |

Battle Royale costs the same in both worlds. Solo on Candy Kingdom is heavier than Solo in the city, and about as heavy as the Battle
Royale that is already live. Ideas not carried out, for a small gain: bigger ground squares (about 20 draw calls less), lighter far models
(1,610 triangles on average, the city's 798).

**The shadow pass draws less, in both worlds.** Every model in the picture used to be drawn a second time into the shadow map, also those
far outside the square the shadow map covers (60 x 96 m around a small player). A set whose models are all outside it now stays out of that
pass (`shadowIn`, `renderObjs`). The picture is the same value for value: compared in 26 places in both worlds, with a control that leaves
all these shadows out. In the middle of town the shadow pass went from 168 to 77 draw calls (Candy Kingdom) and from 111 to 51
(Suburban City); a giant's shadow map covers everything in view, so nothing changes there.

**See-through buildings** are drawn in two steps now, first their depth and then the colours of their nearest surface: one more draw call for each
set of see-through models, usually one to three in the picture (`fimOf`, `FZM`).

### Memory in WebKit (Safari's engine)

WebKitGTK at an iPhone Pro Max screen (447 x 918 at 3x), software drawing, both runs side by side: a Solo round as a giant for 200 s
(`tests/wkburst.sh`; with MAP=candy the player starts on Suburban City's home screen and switches to Candy Kingdom).

| Run | Bursts | Page process while playing | Highest | Highest, all processes | Crashes |
|---|---|---|---|---|---|
| Candy Kingdom | 1,754 | 1,556-1,762 MB | 1,780 MB | 2,041 MB | 0 |
| Suburban City | 1,130 | 1,381-1,684 MB | 1,687 MB | 1,953 MB | 0 |

About 90 MB more than the city (more different models, more things broken), and level from the middle of the round on. The live build's
highest in its own run was 1,669 MB in a round and 1,776 MB in a round after a long visit to the menus.


## New home screen, wheels, Locker and 41 characters (build 2026-12-23c, 23 December 2026, released to the live game)

Matches measured as below (`tests/gameperf.js`, `SCENES=city`, alone on the machine), against the live build 2026-12-22b. Every rival
now wears a full outfit (hats, capes, horns), and the new HUD, world bar and Smash Power panel are on screen.

| Scene (Suburban City) | 2026-12-22b: mean / 95% / worst | 2026-12-23c: mean / 95% / worst | Bursts (waited for their cut) | Most pieces in the air |
|---|---|---|---|---|
| Solo, size 1.5 | 5.4 / 7.5 / 16.5 ms | 4.9 / 7.2 / 25.3 ms | 9 (0) | 116 |
| Solo, size 5 | 6.3 / 9.3 / 16.0 ms | 5.1 / 7.2 / 44.1 ms | 44 (0) | 891 |
| Solo, giant (size 11) | 5.2 / 6.8 / 25.3 ms | 4.5 / 5.7 / 13.9 ms | 75 (0) | 1,655 |
| Classic, size 4 | 7.5 / 10.4 / 41.8 ms | 6.8 / 9.8 / 41.8 ms | 35 (0) | 575 |
| Battle Royale, giant (size 9) | 7.8 / 11.7 / 40.9 ms | 6.3 / 9.2 / 17.2 ms | 147 (0) | 2,901 |

The matches cost the same or a little less than in the live build. The two worst frames above 40 ms are the second frame of a match (the
camera's first look at the town). None of the frames over 12 ms was held up by a shader compile or by cutting a model.

### Memory in WebKit (Safari's engine)

WebKitGTK at an iPhone Pro Max screen (447 x 918 at 3x), software drawing, both runs side by side:

| Run | Page process | Highest, all processes | Crashes |
|---|---|---|---|
| Solo as a giant, 210 s (`tests/wkburst.sh`), 1,240+ bursts | 1,414-1,669 MB (2026-12-22b: 1,378-1,648 MB) | 1,925 MB (2026-12-22b: 2,036 MB, while loading) | 0 |
| Menus, 230 s (`tests/wkmenu.sh`): ten characters in the Locker, one spin of each wheel, then Solo | home 1,269 MB, Locker 1,440 MB, Shop with the spins up to 1,699 MB, Solo after it 1,711-1,776 MB | 2,049 MB | 0 |

The 3D side does not grow with the characters or the spins: 16 textures and 181-182 geometries before the first spin and after the
last. The wheels are drawn on plain canvases, which are emptied when the Shop closes (eight canvases in the Shop, five after it);
WebKitGTK keeps the freed memory for itself, so the page process does not shrink again within the run.


## Bursts in every mode (build 2026-12-22b, 22 December 2026, released to the live game)

Measured with `tests/gameperf.js`: real matches at phone size (390 x 844 at 1x), Chromium with SwiftShader (a software GPU), a
virtual clock with real time between frames (so the cutting worker runs beside them as it would in play). Each scene: the
match starts, a second of look-ahead, then a bot brain walks the player through town for 360 frames. Script time per frame
(JavaScript and WebGL calls on the main thread; the drawing itself is not in it). The previous build, 2026-12-22a, is the same
game with the old effects in play (squash, chunks, sinking); the walks are random, so what gets broken differs a little.

| Scene (Suburban City) | 2026-12-22a: mean / 95% / worst | 2026-12-22b: mean / 95% / worst | Bursts (waited for their cut) | Most pieces in the air | Cut models kept |
|---|---|---|---|---|---|
| Solo, size 1.5 | 6.0 / 8.7 / 23.8 ms | 5.4 / 7.5 / 16.5 ms | 8 (0) | 84 | 41, 4.3 MB |
| Solo, size 5 | 6.2 / 9.3 / 17.3 ms | 6.3 / 9.3 / 16.0 ms | 48 (0) | 972 | 75, 13.3 MB |
| Solo, giant (size 11) | 5.7 / 8.0 / 33.5 ms | 5.2 / 6.8 / 25.3 ms | 80 (0) | 1,944 | 88, 16.2 MB |
| Classic, size 4 | 7.0 / 9.8 / 34.0 ms | 7.5 / 10.4 / 41.8 ms | 39 (0) | 724 | 84, 18.9 MB |
| Battle Royale, giant (size 9) | 7.6 / 11.0 / 50.3 ms | 7.8 / 11.7 / 40.9 ms | 101 (0) | 1,443 | 97, 23.8 MB |

- **No smash waited for its cut** in any scene: the look-ahead had every model ready. Storing a model that arrives from the
  worker takes 0.1 ms on average between frames (5.6 ms at most, once). The worst frames in both builds have no burst in them
  (they come and go with the rest of the game: bots, combat, the camera).
- **Two things trimmed after the first measurement**, which had cost 1-3 ms more per frame than the old effects (Classic 9.0 /
  13.1 / 54.9 ms, Battle Royale 9.0 / 13.6 / 44.1 ms): things that break out of sight no longer burst (bots far away), and a
  model's mesh is drawn only until its last piece is gone (about 3 s after its last burst instead of 6.5 s).
- **The generated worlds** (first measurement, before the trimming): Neon at size 4 7.9 / 11.9 / 15.5 ms against 6.6 / 9.6 /
  15.9 ms; Tropical with a giant 8.7 / 12.1 / 20.9 ms against 5.5 / 7.8 / 14.6 ms; 61 and 122 bursts, none waited. Their
  buildings are models of their own (one per building), so they draw more meshes than the town's shared models.
- **Cutting in the worker:** a model takes 1-12 ms for most things, 25-80 ms for the tallest towers and landmarks; it runs on
  its own thread, so none of it lands in a frame.
- `tests/dxtest.js` (stepped by hand, drawing every 4th step): a giant walking 6 s through the city makes 89-141 bursts in Solo,
  Classic and Battle Royale, 0-2 of them waiting a moment for their cut, with at most 1,700-2,700 pieces in the air.

### Memory in WebKit (Safari's engine)

WebKitGTK at an iPhone Pro Max screen (447 x 918 at 3x, iPhone user agent, `tests/wkburst.sh` over `tests/wkmem.js`): a Solo
match on the Suburban City where the player is made a giant (size 8, growing to 12) and the bot brain walks it through town for
about three minutes, with extra game updates between frames (software WebKit draws about 2 frames a second here). The same run
on the previous build for comparison:

| Build | Loading peak (all processes) | Page process during the walk | Bursts | Crashes |
|---|---|---|---|---|
| 2026-12-22b (bursts everywhere) | 2,036 MB | 1,378-1,648 MB | 2,198 (8 waited a moment for their cut, 0 late) | 0 |
| 2026-12-22a (old effects in play) | 2,079 MB | 1,494-1,808 MB | none | 0 |

The cut models stayed at their 24 MB cap from the first minute (100-129 models); the 8 waits all came in the first seconds,
when the player turned into a giant at once. The page used less memory with the bursts than with the old effects (whose chunk
and sinking meshes it no longer makes).


## Destruction lab (build 2026-12-22a, 22 December 2026): the new break-up

Measured in the lab (`test/?lab`), where the new break-up runs; the rest of the game does not use it yet.

### Memory in WebKit (Safari's engine)

WebKitGTK at an iPhone Pro Max screen (447 x 918 at 3x, `tests/wkmem.js`, iPhone user agent), 260 s in the lab: the House,
Big building and Skyscraper examples, a giant's walk through a block, the Skyscraper again (90 burst objects in all). The same
run with the new break-up switched off (the old effects: chunks, sinking, squash) for comparison:

| Run | Loading peak | Settled, before the smashes | During the smashes | Crashes |
|---|---|---|---|---|
| New break-up | 2.18 GB | 1.64-1.74 GB | 1.62-1.70 GB | 0 |
| Old effects | 2.18 GB | 1.71-1.76 GB | 1.71-1.77 GB | 0 |

The peak is the city loading at full resolution, before anything is broken up, and the same in both. The broken-up models
held 19.9 MB (67 models) at the end, inside the 20 MB cap; their data lives on the GPU only (the page's copy is dropped after
upload), so the new break-up costs no more memory than the old effects in this run.

### Frames (`labperf.js`-style run: phone size 390 x 844 at 1x, Chromium with SwiftShader, virtual clock)

Script time per frame (JavaScript and WebGL calls on the main thread; the drawing itself is not in it), from the button to 3 s
after the burst (4 s for the walk). Cutting ahead while the lab opens: 57 models, 19.3 MB; a model takes 1.9 ms (median), 7.3 ms
(90%), 23.6 ms at most (the downtown towers).

| Example | Mean | 95% | Worst frame | Most pieces in the air | Draw calls | Triangles |
|---|---|---|---|---|---|---|
| Nothing smashed | 3.3 ms | 4.6 ms | 25.5 ms | 0 | 116 | 331k |
| House | 3.3 ms | 5.1 ms | 10.7 ms | 159 | 91 | 279k |
| Big building | 2.8 ms | 4.4 ms | 10.0 ms | 252 | 83 | 274k |
| Skyscraper | 3.0 ms | 4.2 ms | 20.4 ms | 1,522 | 100 | 423k |
| Giant walking through a block | 3.2 ms | 4.8 ms | 20.8 ms | 1,607 | 126 | 378k |

Two hitches found and fixed in this run (`spikeprobe`: per frame, the shaders compiled and the models cut on the spot):
- **The first smash took 131-197 ms**: the burst's shader, its shadow's and the usual smash effects' (debris, flash) were
  compiled on the spot, because the lab did not warm its shaders up as a match does at its start. Now the lab warms up like a
  match, and while it opens it draws one burst that is already over (nothing shows) for a second, so the burst's and its
  shadow's shaders are compiled then. No shader is compiled during the five smashes (`labtest.js` checks it).
- **The skyscraper's frame took 44-60 ms**: its break-up had been pushed out of the 20 MB cache by the models cut round the
  other examples, and was cut again at the blow (18 ms), with some of its neighbours'. Now the button cuts (or keeps) the
  models the smash will break, the example's and those the blow and the giant's arrival crush, so the cutting happens at the
  button, where the camera jumps across town anyway: 7-26 ms there for most examples, 116 ms for the skyscraper (most of it
  bringing back the downtown blocks round it).

The full game will cut each map's models in the background (a worker) before the round, so no smash and no button waits for a
cut; that is not built yet.

## Destruction overhaul (build 2026-12-21b, 21 December 2026)

What the new destruction costs, how it is kept cheap, and what was checked. Same machine and tools as the sections below:
Chromium with software rendering at 390 x 844, a 4-core cloud machine, **no iPhone**. Left of each arrow: build 2026-12-21a
(before the overhaul, same maps); right: 2026-12-21b.

### How it is kept cheap

- **Pieces are drawn by the GPU, one draw call per piece shape.** Each of the 22 shapes in the Codex debris pack (and two
  stand-in blocks used until the pack has loaded) is one instanced mesh with a fixed ring of slots: 40-240 per shape, 3,200
  in all (256 KB). Throwing a piece writes its start once (position, throw, spin, size, life, colour, bounce: 80 bytes).
  The flight itself (gravity, two bounces, the slide to a stop, the tumble, the shrink at the end) is worked out in the
  vertex shader from the time, so the CPU does nothing per piece per frame. Each frame only the slots written that frame
  are sent to the GPU; a shape with nothing in flight is hidden (no draw call). When a ring is full its oldest piece makes
  way. Nothing is created or freed during play, and the pieces do not cast shadows.
- **No fracturing at run time.** Break-ups use parts that already exist: the pack's shapes, and the named sections of the
  Suburban City models (roof, walls, windows, wheels, crown, trunk, signs), drawn from the model's own buffers as pooled
  chunks (28 at most at once; past that, a building sinks into its dust instead).
- **Budgets.** At most 260 new pieces a frame and 1,100 in flight, both times a quality factor: Low graphics 0.5, Medium
  0.75, High 1, and 0.6 of that while a device is struggling at its lowest resolution. Things broken by one smash share:
  the third to sixth get 75% of their pieces, from the seventh on 45%; what a giant crumbles as it walks gets 30% (55% for
  the player's own crumbles of things of size 3 or more). Counts at full quality: small things 5-7 pieces, medium 14-21,
  large 31-44; things of size 8 and up also throw 3-6 large structural pieces; chunks come on top near the camera.
- **Distance.** Near the camera: everything (chunks, pieces, flash, shockwave, dust). Middle distance: half the pieces, in
  six common shapes (plank, chip, leaf, brick, panel, glass), no chunks. Far: dust only. Farther: nothing. Rivals' pieces
  always use the six common shapes. Dust, flashes and sparks go through the existing particle system (one draw call).
- **Sound:** short clips in the one sprite file; a smash plays one main sound, at most two accents and two other materials,
  under the existing voice limits and limiter.
- Everything is cleared at the start and end of every match.

### Frames, before and after (`perfprof.js`, 480 frames each)

The late rows play the same seeded match, but the new effects draw random numbers too, so the two builds' matches take
different paths (Classic late: the player at size 6.6 before, 4.8 after; Battle Royale: 5 left at 198 s before, 216 s
after). Compare those rows loosely; the early and giant rows start from the same state.

| Scenario | Frame avg (ms) | p95 | Worst | Frames > 16.7 ms (of 480) | Draw calls, main pass: avg (most) | Shadow-pass calls | Triangles main / shadow (k) | Debris + chunk calls (after) |
|---|---|---|---|---|---|---|---|---|
| Solo, early | 6.1 → 5.9 | 9.2 → 8.7 | 31 → 34 | 3 → 4 | 148 (156) → 127 (155) | 93 → 89 | 396 / 99 → 344 / 94 | 2 + 0 |
| Classic, late | 6.2 → 4.9 | 10.2 → 7.6 | 24 → 60 | 3 → 1 | 112 (127) → 74 (89) | 96 → 51 | 475 / 319 → 345 / 115 | 4 + 0 |
| Battle Royale, late (5 left) | 4.9 → 5.5 | 8.5 → 8.8 | 20 → 23 | 3 → 1 | 86 (108) → 104 (145) | 71 → 75 | 318 / 198 → 395 / 153 | 17 + 16 |
| All 16 giants | 6.0 → 6.3 | 8.9 → 9.3 | 20 → 34 | 1 → 3 | 121 (136) → 138 (164) | 117 → 128 | 509 / 435 → 502 / 402 | 18 + 14 |
| Solo giant | 4.9 → 5.5 | 7.3 → 7.9 | 36 → 28 | 1 → 1 | 76 (88) → 105 (126) | 63 → 78 | 314 / 137 → 353 / 137 | 7 + 0 |

- **CPU per frame is about the same** (from 0.2 ms less to 0.6 ms more), and so is the number of slow frames (11 → 10 over
  the five scenarios).
- **The single worst frames** (Classic late 60 ms, its game update 47.6 ms) did not come back when the same scenes were
  replayed with a timer on every effect function: no game update over 12 ms in 1,200 frames of sixteen giants or 480 frames
  of late Classic. The old build has frames like it (55 ms in earlier runs): garbage collection or the machine, not a
  particular effect.
- **Draw calls:** debris and chunks add up to 18 + 16 calls in the heaviest scenes, so the main pass reaches 138 on average
  (164 at most) with sixteen giants in view, over the 120 budget below. Triangles stay within budget (debris pieces are
  8-212 triangles each).
- **GPU load proxy, sampled 10 times through the all-giants scene** (the single end-of-run sample above is too noisy): before
  1.84 ms with shadows, 1.44 ms without; after 1.50 and 1.12 ms. The old pieces cast shadows; the new ones do not, and the
  flying chunks' shadows cost nothing measurable (1.50 ms with them turned off).

### Sixteen giants smashing at once (`giantstep.js`, 20 s, CPU only, no drawing)

| Mode | Frame (ms) | p95 | Objects broken / s | Pieces thrown / s | Pieces in flight: avg (most) | Chunk break-ups / s (in flight, most) |
|---|---|---|---|---|---|---|
| Battle Royale | 3.53 → 3.59 | 6.70 → 7.30 | 109.5 → 109.5 | 46 → 101 | 116 (240) → 229 (398) | 0 |
| Solo | 1.47 → 1.54 | 3.60 → 3.40 | 66 → 70 | 40 → 121 | 109 (464) → 243 (435) | 1.1 (17) |

Two to three times the pieces for the same CPU time. The effect functions themselves took 37 ms in all over 20 s of this
scene (under 0.03 ms a frame); a single break, scoring and all, took 2.8 ms at the most.

### Sound with giants (`audgiant.js`, all checks pass)

| Scene | Voices at once (limit 14) | Loudest 100 ms (limit -6 dBFS) | Different clips | Sounds started / s |
|---|---|---|---|---|
| Solo, giant player | 7 | -11.5 dBFS | 20 | 8.2 |
| Classic, giants all around | 9 | -9.4 dBFS | 30+ | 6.4 |

The sound file grew from 424 KB to 556 KB (16 new clips).

### Shader compiles

`shaderprobe.js` (now also drawing the debris): no shader compiled during play in Classic (30 s, with chunks and pieces),
Solo (30 s, the player grown to giant size halfway) or Battle Royale (10 s). The overhaul adds one program (the debris
material) and removes the old debris ones; it is compiled with the rest while the match is set up. The number of programs
at a match start (46-56) depends on which skin finishes the bots happen to wear, not on the destruction.

### Memory in WebKit

A whole 5-minute Solo round and its results screen in WebKitGTK (447 x 918 at 3x, `tests/wkff.sh` with MODE=solo
START='playSolo()'), both builds in the same session, no crash in either:

| Build | During play | Results screen | Peak |
|---|---|---|---|
| 2026-12-21a | 1.42-1.59 GB | 1.72-1.97 GB | 1.97 GB |
| 2026-12-21b | 1.54-1.73 GB | 1.87-2.06 GB | 2.06 GB |

About 90-140 MB more, already 30 s into the round, before many break-ups. The destruction's own data is small (debris
buffers about 0.3 MB, the bigger sound file about 5 MB once decoded). The bots' skins are random, and each skin finish adds
shaders, which WebKit's software renderer here keeps in memory. With the same bots in both builds (random numbers seeded
before the match), the first 90 s of the round measure 1.43-1.51 GB before and 1.46-1.53 GB after (peaks 1.73 and
1.74 GB while loading; 42 and 41 shader programs): the same within the noise. So most of the difference above is which
skins the bots wore. The whole round was not repeated with seeded bots.

### Checked

- `tests/dxtest.js`: the same 60 Suburban City breaks give exactly the score (534), growth points, size and Solo world-bar
  counts of the build before; in Solo, Classic and Battle Royale a small thing, a house or shop and a giant's rampage break up
  within the budgets; respawn times keep their old ranges; no page errors.
- Every suite passes on this build: smoke, cbtest, brtest, abtest, restest, tuttest, tutlayout, solotest, hometest, migtest,
  rbtest, audtest, audloop, maptest, wbtest, dctest, soloui, gztest, pftest, settest, cztest, trtest, frtest, celtest,
  pgtest (its world-star check updated for the 2026-12-21a star change), ptoffline, ptui, ptmatch, ptmatch2, plus the
  measurements camtest, brm (a stepped Battle Royale match: 4.8 minutes, zone stages as before), giantstep, audgiant.

### If the iPhone struggles

In order: the Low and Medium graphics settings already halve or cut a quarter of the pieces; fold the player's own
walk-through pieces into the six common shapes (fewer debris draw calls for a giant); lower the in-flight budget (1,100) and
the per-frame budget (260); lower the chunk cap (28).

### Honest notes

- Software rendering on a cloud machine, not an iPhone: the CPU side of a frame and the GPU's work (draw calls, triangles)
  are measured; an iPhone GPU's own speed is not. 60 FPS has to be confirmed on the phone.
- This machine runs the effects at the 0.6 "struggling" factor, so the tests see fewer pieces than a phone at full speed.
- The sounds were checked with level meters, spectrograms and `audgiant.js`, not by ear. Vibration could not be felt here,
  and iPhone Safari does not let web pages vibrate.

## New Suburban City maps (build 2026-12-21a, 21 December 2026)

Same profiler (`tests/perfprof.js`, now loading the three layouts before a match), same machine and settings as the table below.
Left: the procedural town after the performance pass (2026-12-17a). Right: the new Codex maps (Solo "Grand Estuary", Classic
"Sugar Pier", Battle Royale "Crown Basin"). CPU time per frame on software rendering; a phone's GPU is not measured here.

| Scenario | Frame avg (ms) | p95 | Worst | Frames > 16.7 ms (of 480) | Draw calls, main / shadow | Triangles main / shadow (k) |
|---|---|---|---|---|---|---|
| Solo, early | 7.1 → 6.9 | 11.4 → 13.4 | 44 → 22 | 8 → 6 | 103 → 121 / 92 | 518 / 217 → 343 / 96 |
| Solo, late | 6.6 → 4.9 | 9.5 → 9.8 | 33 → 20 | 3 → 5 | 80 → 98 / 79 | 362 / 164 → 338 / 122 |
| Classic, early | 8.1 → 5.1 | 12.3 → 8.2 | 43 → 51 | 9 → 3 | 139 → 120 / 79 | 573 / 226 → 377 / 133 |
| Classic, late | 7.5 → 5.6 | 10.6 → 8.6 | 24 → 25 | 3 → 2 | 79 → 111 / 90 | 378 / 194 → 456 / 279 |
| Battle Royale, early | 7.9 → 5.2 | 12.1 → 8.5 | 35 → 34 | 3 → 3 | 108 → 114 / 80 | 561 / 242 → 355 / 125 |
| Battle Royale, late (5 left) | 6.3 → 4.3 | 9.1 → 6.4 | 46 → 15 | 3 → 0 | 75 → 99 / 78 | 339 / 140 → 390 / 217 |
| All 16 giants | 7.6 → 5.2 | 11.1 → 7.7 | 20 → 44 | 3 → 2 | 73 → 110 / 114 | 438 / 451 → 474 / 438 |
| Solo giant | 7.0 → 5.3 | 10.3 → 8.6 | 44 → 26 | 2 → 1 | 74 → 88 / 75 | 370 / 119 → 343 / 132 |

- GPU memory: geometry 41-44 MB (budget 40 MB: a little over), textures 2.3 MB (was ~39 MB: the new models use vertex colours,
  no textures), so about 30 MB less in all. Shader programs 42-50 (budget 64).
- The map kit (every model of the three layouts) is 28 MB in memory while it loads. GitHub Pages sends it compressed either way
  (kit.bin.gz 6.3 MB, or kit.bin which the host gzips to 6.5 MB on the wire: checked on the hosted test copy).
- WebKit (WebKitGTK MiniBrowser, 447 x 918 at 3x, `tests/wkff.sh` with MODE=solo START='playSolo()'): a whole 5-minute Solo round
  on the new map and its results screen, no crash. Web process during play 1.45-1.73 GB, results screen 1.60-1.92 GB. The old
  town (2026-12-17a, Classic): 1.68-1.71 GB in play, 1.83-1.89 GB on the results screen. So about the same. Both of today's runs
  stopped about a minute after the results screen, when another browser test was started next to them in this container (the
  WebDriver connection itself was lost); not seen on a phone, and worth watching on the owner's iPhone.
- Main-pass draw calls sit at 88-121 (budget 120): the Solo start is at the limit. If a phone struggles, the first lever is fewer
  distinct small props in view (each model is one instanced set).

## How it was measured, and what that can and cannot say

- **Where:** Chromium with software rendering (SwiftShader) in a 390 x 844 phone-size window, on a
  4-core cloud machine. **No real iPhone was available to this work.** The 60 FPS target has to be
  confirmed on the owner's phone (see "What to check on the iPhone" at the end).
- **What the times mean:** they are the main thread's work for one frame: game update, camera,
  culling and packing instances, effects, the name tags overlay, and the three.js render call that
  sends the frame to the GPU. That is the part a phone's CPU must do every frame. The GPU itself is
  not timed (software rendering is not a phone GPU). Instead the GPU's work is counted: draw calls,
  triangles in the main pass and in the shadow pass, and a **GPU load proxy** (frames forced to
  finish on the software GPU, with and without the shadow pass). The proxy is only for comparing
  builds.
- **Scenarios:** early (first 8 seconds) and late (after 105 seconds of play, or Battle Royale down to
  5 players) in Solo, Classic and Battle Royale; **giants** (all 16 competitors at size ~9 around the
  player); **solo-giant** (the Solo player at size ~11). The player is driven by the bot brain so
  every run plays the same way. Each frame yields to the browser, as requestAnimationFrame does.
- **A first harness mistake, corrected:** the first baseline ran hundreds of frames without yielding.
  That backs up the GPU queue and produced 10-17 second "frames" in Battle Royale that do not happen
  in the game. Every number here comes from the corrected harness.

## The causes that were found

1. **Shader compiles during play: the worst stutter.** On the first frame of every match, 2-4 shaders
   compiled on the spot (440-610 ms in software rendering; on an iPhone a visible freeze of very
   roughly 50-200 ms). Three reasons:
   - the start-of-match warm-up compiled for whatever the last render target was (often an off-screen
     avatar or thumbnail), so it made versions without tone mapping that the screen never uses, and
     the screen's own versions were still compiled at the first frame;
   - the warm-up ran only once per session;
   - the see-through twins of buildings between the camera and the player are created on first use,
     so their shaders compiled the first time something stood in the way (30-610 ms).
2. **The player's character: about 156,000 triangles, drawn twice** (once on screen, once into the
   shadow map). That is more than all destructible objects on screen together.
3. **Party friends drew the full character too** (each ~156k triangles, twice), so a full 8-player
   party sent about 2.5 million character triangles per frame to the GPU. And a friend whose full
   character was not built yet was built on the main thread when the match started (2-3 seconds).
4. **Empty instanced sets still cost a draw call.** Every kind of object has its own instanced set
   (about 224 per world). About two thirds are empty in a typical frame, but each was still sent
   through three.js (state changes, a draw call with zero instances) in the main pass, and again in
   the shadow pass for the ones that cast shadows.
5. **The 16 MB painting of the ground** stayed in memory after it was uploaded to the GPU.

Looked at and **not** a cause:
- Garbage collection. The game allocates 20-35 MB/s in Chromium, but the samples show it is almost all
  numbers being boxed by Chrome's engine (V8). Safari's engine stores numbers without allocating, so
  this does not carry over to the iPhone. There are no per-frame arrays or closures in the hot paths.
- Object geometry. The objects are built from shared shapes, with a lighter version beyond 24 units and
  culling per grid cell. The largest share is rounded boxes, whose rounding is already as coarse as
  it can be without visible facets at the closest camera.

## What was changed (nothing visible changes)

| Change | Effect |
|---|---|
| The player's shadow is cast by the light version of the character (about 23k triangles), on a layer only the sun's shadow camera sees. The full character is still what you see. | The shadow pass loses ~133k triangles in every mode. A pixel comparison of the same frame before and after shows no change in the shadow (under 0.1% of pixels differ at sizes 3 and 9, all of it sub-pixel edge noise). |
| Party friends use the light character, as bots always have. The party room no longer builds friends' full characters. | Up to ~2.2 million fewer triangles per frame in a full party, no 2-3 s build when a party match starts, and less memory. |
| The warm-up compiles for the screen, at every match start, and includes the Battle Royale zone and one see-through twin of each kind. | No shader compiles during play in Classic, Battle Royale or Solo (checked with `shaderprobe.js`). Battle Royale's worst frame: 414 ms to under 40 ms. |
| Empty instanced sets, forest, clouds, contact shadows and debris pools are hidden while empty. | Object draws in the main pass: ~230 to ~73 (Classic early), ~224 to ~16 (giants). |
| The ground painting is released once it is on the GPU. | 16 MB less memory (a lost graphics context already reloads the page, so it is never needed again). |

## Before and after (same machine, same session, the old build 2026-12-13a against 2026-12-17a)

Times are main-thread milliseconds per frame in software rendering on a cloud machine: compare the
two columns, not the absolute values with a phone. Early rows: first 8 seconds of a match. Late rows
are measured after 30 settling frames (see the note below the table). Triangles in the main pass
depend on where the bots and the camera happen to be in a run, so they vary by about 25% between
runs of the same build. Draw calls are counted per frame by kind, and include sets with nothing in
them, which the old build still sent.

| Scenario | Frame avg (ms) | p95 | Worst | Frames > 16.7 ms (of 480) | Render call incl. shadow pass (ms) | Draw calls, main pass | Triangles main / shadow pass (k) | GPU proxy (ms) |
|---|---|---|---|---|---|---|---|---|
| Solo, early | 7.7 → 7.1 | 11.6 → 11.4 | 40 → 44 | 6 → 8 | 3.6 → 2.7 | 270 → 103 | 436 / 311 → 518 / 217 | 1.9 → 1.4 |
| Solo, late | 8.9 → 6.6 | 13.2 → 9.5 | 36 → 33 | 11 → 3 | 4.3 → 2.1 | 265 → 80 | 365 / 318 → 362 / 164 | 2.9 → 1.6 |
| Classic, early | 9.8 → 8.1 | 15.1 → 12.3 | 61 → 43 | 13 → 9 | 4.4 → 2.9 | 260 → 139 | 458 / 352 → 573 / 226 | 2.6 → 1.4 |
| Classic, late | 8.7 → 7.5 | 12.2 → 10.6 | 37 → 24 | 5 → 3 | 3.7 → 2.5 | 265 → 79 | 417 / 359 → 378 / 194 | 1.5 → 1.2 |
| Battle Royale, early | 9.8 → 7.9 | 13.8 → 12.1 | **512 → 35** | 13 → 3 | 4.8 → 3.0 | 266 → 108 | 450 / 339 → 561 / 242 | 2.0 → 1.3 |
| Battle Royale, late (5 left) | 7.2 → 6.3 | 10.8 → 9.1 | 19 → 46 | 1 → 3 | 3.5 → 2.0 | 263 → 75 | 313 / 304 → 339 / 140 | 1.7 → 1.9 |
| All 16 giants (size ~9) | 9.4 → 7.6 | 13.7 → 11.1 | **216 → 20** | 5 → 3 | 4.7 → 2.7 | 303 → 73 | 405 / 498 → 438 / 451 | 2.6 → 1.5 |
| Solo giant (size ~11) | 9.0 → 7.0 | 12.9 → 10.3 | **158 → 44** | 4 → 2 | 4.3 → 2.1 | 258 → 74 | 346 / 295 → 370 / 119 | 1.7 → 0.9 |

In short:
- **Average frame 10-25% shorter, slow frames (over 16.7 ms) down by about half,** and the three.js
  render call (main and shadow pass together) **35-55% cheaper** in every scenario.
- **The worst hitches are gone:** the first-frame shader compiles (Battle Royale 512 ms, giants
  216 ms, Solo giant 158 ms) are now 20-46 ms, the same as an ordinary busy frame here.
- **Shadow pass: 30-60% fewer triangles** (less in the all-giants scene, where 16 rivals' light
  characters still cast shadows).
- **No shader is compiled during play** in any mode (`shaderprobe.js`, 30 s each of Classic, Battle
  Royale, and Solo with growth to giant size in the middle).
- **The first frame of a match:** Battle Royale 309-668 ms → 14-22 ms. The compiling now happens
  while the match is set up, behind the intro and countdown. In software rendering this can make
  Battle Royale's set-up up to about a second longer (start-up times vary 0.5-4 s from run to run
  here); compiling is much faster on a phone.
- JS heap 84-103 MB in both builds. GPU memory: geometry +1.5 MB (the light shadow copy and the
  see-through twins), textures unchanged, and the 16 MB ground painting is no longer kept in memory.

Note on worst frames late in a match: the late scenarios are reached by running 100+ seconds of the
match without drawing. The first frame drawn after that paid for all the page layout of the name
tags and score pop-ups that had piled up (up to 330 ms in both builds), which cannot happen in real
play. Those rows are measured after 30 settling frames.

Checked after the changes: all regression suites pass (smoke, Solo, home, progression, migration,
abilities, combat, Battle Royale, results, maps, tutorial, celebrations, Locker and Shop, party
screens, two- and three-player party matches, the full eight-player party, giant step, giant
audio), and `ptmatch.js` now also checks that a party friend is drawn with the light character on
both screens and that each player's shadow comes from the light copy.

### Memory in WebKit (Safari's engine)

A whole Classic match and its results screen in WebKitGTK 2.52 at an iPhone Pro Max screen (440 x 956
at 3x), with `tests/wkff.sh` (the whole web process: page, graphics and the engine itself):

| Build | During play | Results screen | Peak | Crashes |
|---|---|---|---|---|
| 2026-12-13a (old) | 1.68-1.71 GB | 1.81-1.86 GB | 1.96 GB | 0 |
| 2026-12-17a (new) | 1.68-1.71 GB | 1.83-1.89 GB | 1.89 GB | 0 |

The same, within the run-to-run spread (13a's two earlier runs peaked at 1.95 and 2.04 GB). **Memory is
not meaningfully lower in a Solo or Classic match:** the 16 MB ground painting is small next to the
whole process, most of which is the browser engine and the graphics buffers of a 3x screen. The
large saving is in party matches, where each friend no longer builds a full character (2-3 s and
about 100 MB of temporary memory each, plus its geometry). That was not measured in WebKit here
(WebKit cannot run the party here).

## Remaining bottlenecks (in order)

1. **The game update on the main thread: 2.4-3.9 ms a frame here, with occasional spikes of
   15-45 ms** in both builds (big smashes breaking many objects at once, bots planning,
   pedestrians reacting). On a phone this is the part most likely to drop an occasional frame.
   It is the next thing to work on: spread the heavy work over several frames.
2. **Characters.** The player's own character is still about 156,000 triangles on screen, with a
   costly clear-coat material, and every character is 6-7 separate draws in each pass, so 16
   giants are about 100 draws in the shadow pass alone. The Blender characters solve this best: one
   mesh per character (25-40k triangles, one draw per pass) with a light rival version and a
   shadow version (budgets below).
3. **The shadow pass in crowded giant scenes:** about 450,000 triangles when all 16 giants are in
   view, nearly all from the rivals' light characters. A shadow-only character version (about
   5,000 triangles) would remove about 300,000 of them.
4. **Pixel work on the GPU** (not measurable here): up to 2.25 pixels per point with
   anti-aliasing, soft shadows and physically based lighting on everything. The game's automatic
   resolution already lowers resolution when the GPU is the limit, so on the phone this shows as a
   slightly softer picture rather than as stutter. It has to be measured on the iPhone itself.
5. **Starting a match** (building the characters, the world on a map change, and now all the
   shaders) takes 0.5-4 s in software rendering here; on the phone it happens behind the intro and
   countdown.
6. **Memory:** about 1.9-2.0 GB at the peak in WebKit (whole process, 3x screen), as before. The peak comes
   when the results screen opens; that transition is where to look next for memory.

## Budgets for the custom Blender assets

These keep a full scene within what a recent iPhone (A15 or newer) can draw at 60 FPS at the game's
resolution, with shadows, and leave room for the destruction effects.

### Per frame (the whole scene, worst case: a giant late in a Battle Royale)

| What | Budget | Today (after this work) |
|---|---|---|
| Triangles, main pass | 500k (typical 300-400k) | 340k-575k |
| Triangles, shadow pass | 300k | 120k-450k |
| Draw calls, main pass | 120 | 73-139 |
| Draw calls, shadow pass | 80 | 30-60 (up to 140 with 16 giants in view) |
| Shader programs in a match | 64 | 58-61 |
| Texture memory (GPU) | 48 MB per world | ~39 MB |
| Geometry memory (GPU) | 40 MB per world | ~33-36 MB |

### Per asset

The game draws every copy of a prop in one draw call (instancing), so what costs is the number of
**different** props on screen and the triangles of each copy.

| Asset | Triangles (near) | Triangles (beyond 24 m) | Materials | Textures |
|---|---|---|---|---|
| Small prop (hydrant, bin, bench, sign, lamp) | 150-600 | 40% of near or less | 1 | none (vertex colours) |
| Medium prop (car, kiosk, tree, bus stop) | 800-2,500 | 300-800 | 1 | none, or a shared atlas |
| Building | 500-3,000 | 300-600 | 1 | shared atlas only |
| Landmark (1-3 per world) | up to 8,000 | up to 2,000 | 1-2 | shared atlas only |
| Pedestrian | up to 1,500 | up to 500 | 1 | none |
| Player character | 25,000-40,000 | rival version 8,000-10,000 | 1 | up to one 1024 x 1024 |
| Shadow-only version of a character | 5,000 | - | - | - |

Rules that matter as much as the numbers:
- **One material per prop**, built the way the game builds its own props: vertex colours, with
  roughness, metal and glow per vertex. A second material doubles the prop's draw calls.
- **No transparency** except glass and water. Transparent surfaces cannot share the opaque draw and
  are drawn back to front.
- **Few different props in one view:** aim for under 60 different visible props at once; reuse
  the same prop in different colours (the game tints instances) rather than modelling variants.
- **Textures:** prefer vertex colours. When a texture is needed, use one shared atlas per world, at
  most 2048 x 2048, delivered compressed (KTX2 / Basis, which becomes ASTC on iPhone: a 2048 atlas
  is about 5 MB on the GPU instead of 21 MB). No normal maps on props; at the game's camera distance
  they cost more than they show.
- **Shadows:** small details (under about 0.3 m) should not cast shadows; give large props a simple
  shadow version if they are detailed.
- **Export:** glTF binary (.glb), metres, Y up, origin at the centre of the base, transforms applied,
  triangulated, one mesh per prop (all parts merged), plus the lighter version as a second mesh.
  Compressed geometry (meshopt) keeps downloads small. The game will need a glTF loader added (three.js
  r128 has one in its examples); that is part of the asset integration work, not done yet.
- **Collision** stays the game's own simple box per prop; do not export collision meshes.

## What to check on the iPhone

1. Open the test copy, play one Classic and one Battle Royale match to the end, with a party if possible.
2. Watch for a hitch at the start of a match and when a building first turns see-through (both should
   be gone).
3. Settings > Graphics: if the game lowers its own resolution in a match (Auto), the GPU is the limit;
   that is where the remaining work is (see "Remaining bottlenecks").
