# Head Smash overhaul: progress checklist

Working branch: `claude/friendly-pasteur-lbx5zw`. The live game is GitHub Pages, which serves `main`.
Restore point before the overhaul: commit `8f36247` (see CHECKPOINT.md).

## 2027-01-02f: released to the live game: 80 remade toys in Toybox Town, no walking sounds
- The owner: "put the toybox town in and then push to main", "remove the walking sound effects". Dino Island is in the code but shows only on the test copy (`DNT`).
- The player's footsteps (added in 27a) are gone: `footStep`, `gndKind` and their sounds in `SFXD`. The clips stay in `audio/smash.mp3`, so nobody has to download it again. `tests/sndtest.js` checks that walking is silent.
- **Tests on this build:** all suites pass but `introtest` parts 1 and 2 (film and tap in the flight): on this slow machine without a graphics chip they fail the same way, or earlier, on the live version 2026-12-31b, whose film code is the same. Several suites got longer limits or checks that do not depend on speed. Drawing Toybox Town costs somewhat more than before (180 to 655 thousand triangles where it was 137 to 507, at four places). Not tested: a real iPhone.
- Way back: `git checkout b256bcd -- index.html assets/toybox` on main (2026-12-31b).

## 2027-01-02e: Dino Island: big things break into hundreds of pieces, every animal strolls and roars (test copy only)
- **Pieces** (`fbRange`, `frBuild(...,fine)`, `frCaps`): on Dino Island the number goes by size: 380 chunks over 45 m, 300 over 24 m, 210, 130, 70, 30; before, everything stopped at 48 blocks per body. The cut faces are worked out block by block, so no flat slab hangs between two legs. Every chunk sheds 2 or 3 crumbs: a Titan Rex is about 1,580 flying parts (20,000 triangles). Cutting: 33 ms in the middle, 0.2 s at most, in the worker. The other worlds' cuts are the same as before, number for number.
- **Strolling** (`dnLive`, `anStep`, `LG` in `tools/dino/pack.py`): all 2,887 standing animals walk slowly around their own spot, as wide as the room they have, with rests; legs swing in the shader, small ones hop, creep or waddle. They move only while they are in the picture. Collision turns with them.
- **Roars** (`dnVoices`, `audio/wild.mp3`, `tools/sounds/wild.py`): roar, deep call, snarl, honk, chirp, croak, from CC0 recordings; one every 3 to 6 seconds from an animal near you, deeper for bigger ones, quieter when far; it lifts its head. Big ones cry out when smashed.
- Tests: `PART=4` of `tests/dinotest.js`.

## 2027-01-02d (test copy): Dino Island, giants to smash and a smoother picture

The owner: "a little laggy and there isn't anything to break that are really big and satisfying".

- **Giants:** 128 things of 26 to 130 m (before, the tallest to smash was a 51 m tree): `TIT` in pack.py gives existing models a second size with their own name, height and size needed (`nd`), so nothing more to download. Two kinds walk (T. rex, Brachiosaurus; `TIW`). They are placed first. Each breaks into 110 to 220 pieces (`fbRange`). Walking giants between camera and player turn see-through too (`occUpdate`).
- **Smoother:** the ground's noise comes from a small picture instead of being computed (`uDN`), the models' surface is read once instead of three times, far models have a plain material (`dinoMat('f')`), low things cast no shadow and plants are drawn less far when you are big (`applyLOD`, `packObj`), things switch to their light model by size (`o.ld2`), and there are 13,500 things instead of 17,700.
- On Auto graphics the island is drawn at most twice as fine as the screen's points (`prTop`), before 2.25 to 2.5.
- Measured in the software renderer, a frame costs 44 percent less when small, 22 percent less at size 6, 6 percent less at full size (before the finer-drawing limit, which saves about a fifth of the pixels on top). Not measured on a phone. Plain player: 77,000 to 94,000 a round, never stuck, so the bar stays.

## 2027-01-02c (test copy): Dino Island, nobody gets stuck, more big things, a volcano that stays

The owner got wedged between a mountain and a tree, missed big things to break, and the volcano was too big and broke.

- **Stuck:** mountains are round for the collision (`o.cir`; before, an invisible square). Who runs into something too big slides around it, who is wedged between two things squeezes through and breaks what is only a little too big (`wildHit`, `wildFree`; only in the wild world). Holding the stick in one direction from 25 spots at six sizes: longest stop 1 s, before up to 9 s.
- **More big things:** tiers 7 to 10 went from 804 to 1,389, with wider gaps between the biggest (`HA`, `gap` in pack.py). Plain player 80,000 to 97,000 a round (before 61,000 to 67,000), so the bar is 530,000 (before 380,000).
- **Volcano:** 118 m tall (before 165) and never falls. From tier 9 on, running into it makes it erupt (`dnWake`, every 18 s at most): 1,500 points and up to 20 glowing rocks that fall on the biggest things near you; what they break is yours. Below tier 9 a short message says so.
- **Mountains no longer vanish when you stand next to them:** the pack has their real outline (`pr`), and only what is behind it counts as hidden (`prHide`).

## 2027-01-02b (test copy): 80 remade toys in Toybox Town

All the crude small toys (tiers 1 to 3, and the roller skate) have new models: 50 in `tools/toys/toys2.py`, 24 in `toys3.py`, besides the first six. Maps, tiers and the big toys are unchanged. Toys switch to their lighter version from 36 m (before 46) to keep the triangle count down. Every one of them was smashed in the real game.

## 2027-01-02a (test copy): better toys in Toybox Town, first six

The owner found the small toys badly made. New models for the baseball glove, football, bowling set, pocket console, walkie-talkie and quad drone (`tools/toys`, see its README). Maps, tiers and the other 201 models are unchanged; the six are a little slimmer than before, so they block slightly less. Next, if the owner likes them: the other crude small toys (magnifier, harmonica, yo-yo, animals, dice ...). Dino Island (2027-01-01b) is still on the test copy only.

## Where things stand (1 January 2027: build 2027-01-01b, on the test copy; the live game is 2026-12-31b)

- The owner after the first try of the big island: the home screen's background "looks weird", "too much stuff I can't break … I can't walk anywhere because it blocks me in", and "do you think this map is too realistic?" (Candy Kingdom and Toybox Town look less good next to it; what to do about it is open).
- **Nobody is boxed in:** low leafy plants are soft (`so` in the pack, `o.soft`): too small to smash them, you walk through. Things give way earlier (`DNEED`). The layout has more than twice as many of the smallest things, fewer middle-sized ones and wider gaps (`HA`, `gap`, `way` in pack.py). A plain test player is size 2 after 10 s and never stuck.
- **Home screen:** its own camera (`LBD`): the whole volcano over the jungle; before, it stood at Candy Kingdom's place, against the mountain's side.
- **Clear view:** no tree or beast between the camera and a newcomer (`viewFree`), things in the way go almost invisible (`occTo`).
- **Bar** 380,000 instead of 550,000 (a plain player scores 61,000 to 67,000 a round, in Toybox Town 56,000 to 73,000 with a bar of 340,000). 17,225 things now.

## Before that (31 December 2026: build 2026-12-31f, on the test copy)

- **Dino Island (map 4), the full island**, on the normal test link. The owner: "way way bigger", "change the world icon it's still a picture", "add more variety too like jeeps and other things". The biggest world so far (about 980 x 860 m):
  227 different models in 443 kinds with their sizes, 13,808 things, 63 walkers (two jeeps drive), ten areas (jungle, flower valley, swamp, desert, snow, lava land, beach, camp, temple, river land).
- **New in the game:** a real 3D world icon (`ISB.dino`), lava streams and rivers, the volcano erupts every half minute (`dnSkyStep`) and can be smashed at the largest size, pterosaurs in the sky (only to look at), its own minimap with the areas (`dnMini`).
- **Numbers:** bar 550,000 from simulated rounds (best rival 37,000 to 43,500 points a round); a step .2 to .6 ms, 61 to 217 draw calls, up to 535,000 triangles; pack 6.5 MB in memory, 2.6 MB to download.
- Nothing changes for players: on the live address none of it is there. How it is made: `tools/dino/README.md`.
- Not there yet: own sounds and loose pieces (the city's for now), Multiplayer layouts (Classic, Battle Royale). Not tried: a real iPhone.

## Before that (31 December 2026: build 2026-12-31b, released to the live game)

Way back to 2026-12-31a on main: `git checkout e18998f -- index.html`. The owner is getting ready for the App Store and Google Play and asked for new maps without a store update: "build the map downloader", and "under the
multiplayer screen remove the thing that says against ai opponents".

- **Worlds from the internet.** The game reads `maps/maps.json` from the lobby. A world it does not have comes in file by file, never during a match; each file is checked (size, SHA-256); a cut-off download goes on where it
  stopped; only when all are there does the world join the others, after Toybox Town. Then it plays without internet (IndexedDB `headsmash-maps`, the entries in localStorage `headsmash-maps`). Code: "worlds from the internet"
  part 1 (`mdlClean`, `mapAdd`, `mdbGet`) and part 2 (`mdlCheck`, `mdlGet`). Entries are data only, every value is checked and nothing in them is run (Apple 2.5.2: no downloaded code).
- **Putting a world online:** the pack from `tools/candy_pack.py` or `tools/toy_pack.py`, `world.json` and three pictures in `maps/<id>/`, then `python3 -I tools/add_map.py maps/<id>`. `--off` takes one away from everybody; what
  players did there stays in their saves. A world looks and sounds like Candy Kingdom or Toybox Town (`look`). One that needs new code needs a new version of the game: raise `MAPAPI`, name it as `api`; older games say "Update Head Smash".
- **In an app from a store** the list comes from the website (`MDLHOME`), on the website from the page's own folder: one upload serves both.
- **Parties:** a guest without the host's world gets it in the waiting room, or at the start of the match; both must have the same version (`mv`).
- **Trying it:** the test copy with `?newworld` gets "Test World" (Toybox Town under another name, `maps/demo`); `?newworld=off` removes it. The live game never sees it.
- **Multiplayer screen:** no label on Classic and Battle Royale. The short line when a match starts still says "vs AI opponents".
- Tests: `mdltest.js a..e`, `ptmap.js` (also with `late`). Not tried: a real iPhone, a real store app (not packaged yet; the party server will have to allow the app's address then).

## Before that (31 December 2026: build 2026-12-31a, released to the live game)

Way back to 2026-12-30c on main: `git checkout ac187f8 -- index.html`. The owner: "I need to add more [abilities] and you need to be certain level to unlock but … after level 20 you can unlock everything it's just coins", then "Yes build all eight".

- **Eight abilities bought with coins** (`ABIL`, the ones with `p`): Ghost (level 3, 1,000), Rocket Dash (5, 2,000), Freeze (8, 3,000), Tornado (10, 4,500), Bowling Ball (13, 6,000), Mini Me's (15, 8,000), Mega Drop (18, 10,000),
  Giant Mode (20, 15,000). Level first, then coins, once and for good (`save.abo`, `abOpen`, `abCan`, `abBuy`). The first six stay free for everyone; no save loses anything.
- **How they work:** the block "the abilities bought with coins" (from `rsTo` to `miniStep`); movement and sweeping in `update()`. Ghost never ends inside a wall (up to 2.5 s longer, then the nearest free place). Mega Drop is a jump
  (`h.jmp` with `dr`): steered in the air, a second press comes down early. Giant Mode changes the size only: score, growth and the Smash Power panel (`baseR`) go by the real one. Freeze stops the clock in Solo only.
- **Rivals** use six of them (`BOTAB`, whatever the player's level), not Freeze or Giant Mode: those would only annoy. **Parties:** the host decides as before; new events 19 (frozen) and 20 (Mega Drop landed).
- **Locker:** price or level on each card, a question before coins are spent, "New" marks and a line on the level-up screen when a level puts one on sale (`abLevelSync`). The private code for everything includes them.
- No new sound files: the ability sounds at other speeds (`ABS`). Tests: `abpow.js`, `ptab.js`, `ablktest.js`, `abbal.js` (worth of each one in whole matches). 27 matches: free and bought ones earn about the same (Super Smash 1.12 of the mean, Magnet 1.08, the bought ones .86 to 1.02); Mini Me's were at 1.22 and got a second less and a longer wait.

## Before that (31 December 2026: build 2026-12-30c, released to the live game)

- **Locker: a tab Abilities** (between Characters and Trails): the two slots on top, every ability below; a tap puts it in the chosen slot. The two round buttons on the home screen open it at their own slot; the separate screen
  for abilities is gone. Same six abilities, same rules, choices kept. `node tests/ablktest.js`.
- Next, once the owner has chosen: more abilities, opened by player level and bought with coins, the last at level 20.
- Everything of 30b below is in it.

## Before that (30 December 2026: build 2026-12-30b, on the test copy)

Way back to 2026-12-30a on main: `git checkout 6526054 -- index.html`. The owner sent a photo of a friend's iPhone 15: the game as a narrow box in the upper half of the screen, under the clock (the wheel works now).

- **An iPhone's home-screen app opened as if by a computer** (`deskFit`): the phone calls itself a Mac (most likely Safari's setting "Request Desktop Website"), so the rule of 30a for iPhones did not count, and the page was told
  about half the height. Known by the shape of the screen now; the size comes from the screen, less the clock's strip. Also for a page laid out 980 wide and shrunk (fewer pixels drawn then). iPads stay as they were.
- **Settings** ends with one small line: version and the sizes the phone reports. A screenshot of it explains a wrong picture.
- `node tests/scrtest.js desk`; 30a gives the box of the photo there. Not tried on a real iPhone; that the setting is the cause is a guess that fits.

## Before that (30 December 2026: build 2026-12-30a, released to the live game)

Way back to 2026-12-29a on main: `git checkout 04e30fc -- index.html manifest.webmanifest`. The owner: a friend's iPhone 15 had "a small rectangle on the top left" as loading screen and a wheel that jumped
to its prize; "most people's phones … doesn't fill up their phone completely … even when they add it as an app".

- **Start picture:** it was measured once and on the window's `resize` only. A page that opens in a small box and gets the whole screen later, without that event, kept a small picture. It follows its own box now (ResizeObserver).
- **iPhone app:** always the size of the screen (`IPHO` in `fitApp`). Before, only when the page was told at most 64 units too little; more left a strip at the bottom. The size is checked every 2 s in the browser too.
- **Android:** the home screen app asks for full screen (`display_override`), in the browser the first tap does. An iPhone's browser keeps its bars: only the home screen app fills the screen there.
- **Reduce Motion** (an iPhone setting): the wheel turns like for everybody (it was skipped), and the loading dots show.
- `tests/scrtest.js`; with `PAGE=<old index.html>` it shows the old faults. Not tried on a real iPhone.

## Before that (29 December 2026: build 2026-12-29a, released to the live game)

Way back to 2026-12-27b on main: `git checkout e1027e8 -- index.html`. The owner: "if someone completes a world in game that it pops up like you've unlocked the next world … show the next map
and then have two options: play next world or keep smashing. Also change up the spawn points in solo everytime you press play".

- **World completed in a round** (`sbUnlock`, `sbPop`, `sbPopEnd`): the round stands still, the celebration screen shows the next world with Play Next World / Keep Smashing. Next: the round is paid as a
  finished one (`matchPay`; said at the start of the next round) and the next world starts. Keep: the round goes on; its results then offer Play Next World in place of Play again. The last world has no pop-up.
- **Solo starts** (`soloSpots`, `soloPick`): up to 28 places per world, 50 m apart, picked from the map itself: small things within a few steps, not in the traffic. None of the last ones used comes back
  (`headsmash-starts` on the device). Simulated scores stay close to those from the old fixed start (`SUBM.spawns[0]`, still one of the places, and still where the tutorial is).

## Before that (27 December 2026: build 2026-12-27b, play offline, released to the live game)

Way back to 2026-12-27a: `git checkout 38edbcc -- index.html` on main (leave `lib/` and `sw.js`: phones that have them get
the page from the server first, so they go back too). The owner: "Yeah add offline play to the main game".

- **How it works:** the part "play offline" of `index.html` puts every file the game needs (308, about 50 MB) in a store on the device, quietly from the lobby and never during a match; `sw.js` hands them
  out. The page itself still comes from the server first, so updates arrive as before. The saved page is only replaced when all files of its version are there: a cut-off update leaves the old version whole.
  Settings > Internet > Play offline shows the state (Ready!) and can switch it off, which empties the store. On by default, off on a phone that asks to save data.
- **When a file in `assets/`, `audio/` or `lib/` changes, its `?v=` must change** (as before: `PACKS`, `CHQ`, `UIQ`, `AUD.q`, `OFFT`): a saved file is never asked for again. New kinds of files go in `offList()`; `offtest.js a` finds one that is forgotten.
- three.js r128 and the letters are in `lib/` now: the game needs no other server (only parties need the party server).
- Live game and test copy have a store each. An iPhone keeps Safari and the home screen app apart: each saves its own copy.

## Before that (27 December 2026: build 2026-12-27a, released to the live game)

Way back to 2026-12-25c: `git checkout 2921071 -- index.html audio assets` on main.

The owner: "add an extra 30 seconds per game … it needs to get progressively longer. By the time I'm at the toy land it should probably take like 4 games. It is pretty laggy as well when I go on low power
mode … fix the lag without removing any quality … satisfying footstep sounds and upgrade the sound effects to match every single item in the game", and five new characters after the owner and friends.

- **Solo rounds of 3:30** (`SOLO_SEC`), bars 45,000 / 160,000 / 340,000. Simulated (`solosim.js`): a typical player 3 / 5 / 7 rounds, a very good one 1 / 3 / 4; the owner, between the two, about 2 / 3 / 4.
  Saved bars: a full one stays full, a part-filled one keeps its share (`pgBarScale`).
- **Every item its own sound**: 544 items sorted by what they are (`tools/sounds/items.py` -> `SNDK`), new sounds in `smash.mp3`, `candy.mp3` and the new `toys.mp3` (`tools/sounds/README.md`). `smKind` picks
  the sound; `ckMat` still picks the pieces that fly. Before, Candy Kingdom sounded wrong because the sound followed the colour tags of the models and every bigger thing began with a house crash.
- **Footsteps** of the player only (`footStep`): eight kinds of ground, heavier and slower with size.
- **Low Power Mode** (`FCAP`, `capStep`): iOS holds browser games at 30 frames a second there; a page cannot change that. The game took it for a slow GPU, went down to the lowest sharpness in three visible steps,
  threw fewer pieces and remembered it. Now it leaves out three drawings once and watches the clock; still 30 without drawing = the phone's limit, and nothing is lowered. A sharpness lowered by the old rule is
  forgotten once (`save.prV`). Tested on simulated phones only (`captest.js`), not on a real iPhone.
- **The crew**: The Philosopher, The Wizard, The Drooler, The Elf and The Giggler, all Mythic.
- Tests: `sndtest.js`, `captest.js`.

### Before that (26 December 2026: build 2026-12-26d, test copy)

The owner about the third world: "it looks too much like suburban city … I want it to be completely different", "wasnt it supposed to be in someones bedroom", and with the toys from Codex: "I need you to
do the maps. Can you make sure the floor is really nice evrything looks good … the room doesnt look bad so do it like that".

- **Toybox Town, the third world**, in Solo, Classic and Battle Royale: a child's room. The models are Codex's (207 used), the floor and the three maps are made by `tools/toy_floor.py` (foam puzzle mat, wood,
  rugs, play paths, race track, train track, drawings) and `tools/toy_pack.py` (where every toy stands, and the files in `assets/toybox`, same format as Candy Kingdom):
  `python3 tools/toy_pack.py <package> assets/toybox <font.ttf>`. No streets, houses, trees or people. Test copy: `?toybox` opens it at once.
- **The floor's grain** (`toyFloor`) is worked out in the shader from the place on the floor: the metal channel of a ground colour says what it is made of (foam, wood, wool, paper, crayon).
- **Things move:** a train on its track and 8 wind-up toys walking (`tyMove`, all from one clock `TOY.t`, so parties agree), and 11 kinds of toys with turning parts (`spinT`: spinners, carousel, fan, propellers).
- **Breaking:** 23 kinds of loose pieces (bricks, stuffing, gears, springs, cards), a recipe and a sound for each of seven materials (`t_*`).
- **Solo (26d, owner's choice):** three-minute rounds, bars 35,000 / 75,000 / 140,000 (about two to four rounds each, `solosim.js`), no limit on what one round adds (`PRG.cap` 1). A bar
  that fills in the middle of a round says so and the round goes on; the new world is shown after the results. The bar is saved at every percent and when the app is hidden or closed
  (`sbKeep`). Tried in 26c and turned down: ten-minute rounds that ended when the bar was full ("I don't like how you can't break a lot of big stuff because you are forced to leave").
- **After the owner's first try** ("a lot of the stuff doesn't load in very well", "even when I was at max I couldn't break some stuff"): the last tier asked for exactly the largest size, which a player only creeps up to;
  it starts at 11.5 now, in every world. In Toybox Town everything gives way at .72 of its tier (`TOYE`). Toys are seen from far (`farSet`) and keep their full model up to 20 times their size away (`TOYL`), instead
  of 24 units for all: Codex's light models look rough. For giants tiny toys throw no shadow of their own (`SHH`, `LD2`).
- Test: `toytest.js`.

### Before that (25 December 2026: build 2026-12-25c, released to the live game)

The owner: "remove all the old characters. Implement all of the new characters and replace the old robot with the new one … drag the menu up so I can have almost the full screen of the
characters … hard to get rare characters and I dont want to be giving them away for free all the time … I also want the wheels to have duplicates … Make the percentages actually accurate. Add a
bunch of wheels … packs in the shop that are super expensive like 2 character deals. Remove the accessories and just keep the trails and emotes", and "make sure the characters are centered in the
locker square and the wheel square".

- **119 new characters, the 41 old ones and all accessories are gone.** Their models are files now (`assets/chars/<id>.f.bin.gz` full, `.l.bin.gz` light: about 20,000 and 6,500 triangles) instead of
  being sculpted on the phone: the menus use the full one, rivals in a match the light one. One material for all (`chMat`): metal, gloss and glow per point, a second version moves the galaxies.
  Sources: `tools/characters/` (kit, figures, `pack/` makes the files, `cards.py` the cards and portraits, `merge.py` the card file). A new character: README there, then a row in `CHARS`.
- **Rarity:** Common 30, Uncommon 22, Rare 16, Epic 28, Legendary 18, Mythic 5. Looks only, no advantages.
- **Nothing gives characters for free any more:** no level, mission, achievement, world or event does. They come from the wheels and packs. Saves go to version 7 (`pgMigrate7`): old
  characters, accessories and saved free spins are paid back in coins once, everything else stays.
- **Nine wheels** (`WHTH`, `whRoll`): Daily (free, no characters), Starter 1,000 (Common to Rare), Super 3,000 (everybody), Elite 10,000 (Rare or better), Legend 40,000 (Epic or better), Animal 3,500,
  Snack 3,500, Monster 4,500, Style 800 (trails and emotes). The chances are fixed numbers in one table and the same ones the page shows; what a player owns changes nothing. A duplicate turns into a few
  coins (`DUP`). The turning wheel is an endless strip drawn from the same table. `whtest.js` compares 200,000 draws of every wheel with what is shown.
- **Fourteen packs** (`PACKL`): two characters, 120,000 to 2,000,000 coins, the sum of 60,000 Epic, 250,000 Legendary, 1,000,000 Mythic. Whoever owns one pays for the other only. No made-up discounts, no real money.
- **Locker:** the menu is a sheet: down, the character stands above it; up, the cards have three quarters of the screen. By handle, tabs or the cards themselves (`lktest.js`, three sizes).
- **Every character stands in the middle of its card** (the middle of the body, not of the picture: tails, wings and shadows do not pull it aside); wide ones are drawn smaller on the wheel.
- The two filming codes work as before; for the new characters the first one has to be typed once more.
- **App cover and start picture** with the new robot, and with a happy face: the owner about the first, mean one: "You can make it less evil". The face is drawn per pixel in `tools/studio/cover.js` (`smile`).
- **Light models rebuilt for 23 characters:** stripes, scales, jewels and tiles had kept the simplifier from working, so hands and hair came out crumpled (the Disco Ball even in full size). `make.js` now frees the
  lines between colours outside the face when the error is large. `chtest.js` opens all 119, both models, and compares them.
- **Stats, World high scores:** the stars stood on top of each other and the locked world was squeezed to a narrow column on every phone (an older bug); fixed.
- **Tests:** all suites pass on this build, the ones about the Shop, the Locker, saves and phone sizes rewritten or extended (`lktest`, `chtest`, `whtest`, `cztest`, `migtest`, `fittest` with 16 screen sizes).
  Side by side in Safari's engine with the live 2026-12-25a (lobby, Locker, Classic match): the peak is about 110 MB lower, a match draws 125,000 instead of 259,000 triangles, no crash. A match waits up
  to 8 seconds for its characters when the connection is slow. The published test copy (main 360fef3) equals the tested files; both filming codes and an old save were tried there. **Not tested: a real iPhone.**
- **Going back is safe:** an older build throws the characters it does not know out of `owned`; a copy it leaves alone (`ownk`) brings them back afterwards (`rbtest.js`, now against 2026-12-25a).
- **Released** after the owner's "Push it to main". It brings the filming account of 2026-12-25b to the live game too. **The way back** to 2026-12-25a on main: `git checkout ee2a030 -- index.html manifest.webmanifest icon-180.png icon-192.png icon-512.png icon-1024.png icon-maskable-512.png assets/ui`; the new files in `assets/chars` do no harm.

## Build 2026-12-25b (25 December 2026, test copy): the filming account

The owner films a video: "is there anyway you can give me all the skins and equipment on one of the accounts and a lot of coins. I don't want random people have all of this but just me".

- **A private code** (`GIFT` in `index.html`), typed in place of a player's name (Profile, Edit, or Switch player, Add player). There are two: one gives that player every character, all
  equipment, everything for the profile, both worlds and 1,000,000 coins; the other only the coins, because with everything owned the Skin and Equipment Wheels have nothing left to win.
  A new player is asked for a name after the code. Nothing on the screens hints at it, and any other name is just a name.
- **The codes are not in the repository** (it is public), only a slow hash of each (PBKDF2, 600,000 rounds). The owner has them. If one gets out: replace its hash, see `tests/README.md`.
- Level, wins, statistics, world bars and the other players on the device stay as they are. Typed again, a code fills the coins up to 1,000,000.
- **Small fix:** the reveal of a reward from an achievement showed a number under it ("2") instead of the achievement's name.
- **New test:** `gifttest.js` (two phone sizes). All suites pass on this build; `ptmatch2.js` missed its timing once (three phones start within 450 ms, it was 556) while another browser
  ran beside it, and passes by itself (33 ms). On the published test copy both real codes were typed in step by step and kept after closing the game; in Safari's engine the check
  of a code takes 0.2 s. Not tested: a real iPhone.

## Before that (25 December 2026: build 2026-12-25a, released to the live game)

The owner: "I want you to remove the music from the maps for now but keep all of the sound effects like walking and the winning and the timer and squashing and everything
just remove the music. [...] Keep the music for the lobby though."

- **No music in the matches**, in every mode and in the lesson. The lobby, the start and the menus keep the owner's song; it fades out when a match starts and comes back after the
  tune for the result, as before. Every sound effect is as it was, just as loud: smashes, squashing, abilities, the clock in the last five seconds, the whistle, the tunes for winning.
- **One switch** brings the maps' themes back: `AUD.maps` in `index.html` (false now). The themes stay in `audio/` (`city`, `sweet`) but no phone downloads them, and a match holds
  about 24 MB less than in 2026-12-24e.
- **The two build-ups without notes stay as sound effects**: wind, drums and the hit on SMASH in Battle Royale's opening, and the drum roll in the last seven seconds of Classic. They follow
  the effects' switch and volume now. The pause stops the roll, and it comes back in step with the clock.
- **There is no footstep sound** in the game and there was none before (the owner named "walking"): what is heard on the way are the small things that break.
- Everything else is 2026-12-24e, below, which went to the test copy only.
- **Released** after the owner tried the test copy: "Yeah it's super good. You can put it on the main game." **The way back** to 2026-12-24d on main: `git checkout 7c6d097 -- index.html audio assets`.
- **Tests on this build:** all suites and the seven parts of introtest pass. ptmatch2 ran into its time limit once while the guests joined the room (four suites at a time on the machine) and
  passed without the crowd. The published test copy (main ed0b1ef) was checked from its own address: files equal, no music in a match on either map, a smash is heard, the lobby's song comes back,
  an older save keeps everything. **Not tested: a real iPhone.**

## Before that (24 December 2026, late: build 2026-12-24e, live as part of 2026-12-25a)

The owner: "On the suburban city you get too big that the map doesn't load very well in the distance. In the candy kingdom it's perfectly fine [...] I'm not saying it
should be harder to get big but the loading thing needs to be fixed. The minimap needs to be updated to look better like candy kingdom as well and change the music in game to
something that fits the theme. And change the destroy sound effects".

- **Suburban City to the horizon.** The cause: things of the city were only drawn up to a fixed distance (roads 260 m, a house 100 to 300 m), while a giant's camera stands 160 m
  away and looks 590 m far, so the far half of the town was bare ground. Now everything is drawn until it is about 4 points tall on the screen or lost in the haze (`farSet`).
  To pay for that, the city has a third set of models with very few triangles (248 models, 53,000 triangles together, 674 KB: `assets/suburban/far.json`, `far.bin.gz`, made by
  `tools/suburban_far.mjs`), which take over at about 30 to 40 points. Growing is exactly as it was. The clouds float above a giant's camera.
  Without the two files (an old copy, a failed download) the city plays as before. **When they change, give them a new name (`FARF`)**: phones keep them.
- **Minimap of Suburban City** (`subMini`): water with shallows and a beach, blocks in the colours of their districts, streets joined at the crossings, trees, and every building
  as a small roof in its own paint; the tall towers are marked while they stand.
- **Every map has its own music in a match**, in every mode: Suburban City a sunny groove (`audio/city.mp3`), Candy Kingdom a sweet, dreamy one (`audio/sweet.mp3`). The
  lobby keeps the owner's song. The last 30 seconds of Classic and the end of a Battle Royale play it up to a semitone faster. How they were made: `tools/music/README.md`.
  The four older match tracks, the instruments for them and the note player are gone (last in 2026-12-24d, main 7c6d097).
- **New sounds for everything that breaks** (`audio/smash.mp3`, 49 of them, and 16 for Candy Kingdom in `audio/candy.mp3`), layered from real recordings, all free to use (CC0):
  wood, glass, metal, cars, leaves, stone, brick, concrete, houses, towers, rubble. How: `tools/sounds/README.md`. They were made for a phone's speaker. Credits: `audio/CREDITS.txt`.
- **Speed** at the biggest size (this machine, script time for drawing one frame): city 1.95 ms before, 3.5 ms now; Candy Kingdom 1.8 ms. The city then draws 368,000 triangles in 199 calls,
  Candy Kingdom 414,000 in 132.
- **Memory** in a match: what the game holds itself grew by 31 MB, 24 of them sound (a whole theme instead of single notes). In Safari's engine here 20 to 80 MB more of about 760; the same
  build differs by 40 MB from run to run.
- **A leak found on the way:** the far models' sets stayed behind when the world changed (242 each time). Fixed; `worldtest.js` watches it.
- **New test** `fartest.js`: at sizes 4, 8 and 12 everything in view that is bigger than 6 pixels is drawn, up to the haze.
- **Tests on this build:** all suites (solotest, tuttest, brtest, ptmatch, ptmatch2, ptoffline, worldtest, fartest, audtest, audloop, audgiant, hometest, smoke, settest, pgtest, pftest,
  restest, veiltest, whtest) and the seven parts of introtest pass. One check of brtest failed once: it knew only one of the two reasons why the Battle Royale zone may hold; the test
  was corrected, the rule is as it was. **Not tested: a real iPhone.**
- **Published test copy** (main 8aa2e58) checked from its own address: its 53 files equal the tested ones, the start picture, the film and the lobby song work as before, a match in each world plays
  its own theme, the breaking sounds and the far models are in, none of the old tracks is asked for, a save of an older build keeps everything, Shop and Locker open.
- **The way back** to 2026-12-24d on main: `git checkout 7c6d097 -- index.html audio assets`.

## Before that (24 December 2026, night: build 2026-12-24d, released to the live game)

**The owner's song without the voice stays, and it now plays through the start too.** Their words: "Can you actually keep the house music song that I had gave you and you
put it with no lyrics" and "I want it to be playing during the intro as well". None of the seven samples made for them is used.

- **"Tap to start".** An iPhone keeps a page silent until its first touch, so the tap has to come before the film. The start now opens with a picture: the giant from the
  app cover over the Suburban City, for a tall screen, in three layers (`assets/ui/title_sky|hero|city.webp`, 174 KB together, made by `tools/title_picture.py` from the
  cover's own layers; each only as high as what is on it, since an unpacked picture costs 4 bytes a pixel), so he rises behind the town and sways. It is also the loading screen (three dots). No name on it, as on the cover: the film brings the name.
- **Behind the picture** everything for the film gets ready (`introTitle`): the models that will burst are cut, the city and the logo are built, the song and the film's
  sounds are unpacked (`audLoad(n,true)`: also before an iPhone has a sound engine, through an offline one). So the film starts at once and runs through. After 4.5 seconds the text shows
  anyway, and what is missing is made during the film as before.
- **The tap** dives into the giant's visor and starts song and film together. The song starts two bars before its beat comes in (bar 8 of the loop, `MUSBEAT`), the
  studio's plate lands on the fourth beat and the HEAD SMASH logo on the moment the beat comes in: the flight is made as long as that needs (`introAim`, 1.15 to 2.3 s)
  and follows the sound clock. If the song comes late, the logo lands on a later beat. From the tap to the lobby: 4.8 s. The song is not started again in the lobby.
- **In tune:** the studio's giggle and the logo's glint are in C, the song is in C sharp minor. With the song they play a half step lower (and 6 percent slower, picture
  too), where every note of theirs belongs to the song's key, and all film sounds are quieter than before (`INXV`).
- **When it does not wait** (`TTL`): music off, or a browser that lets sound play at once: the film starts by itself. Without a film (less motion, a start that did not finish,
  an automatic update) the picture waits too and the tap opens the lobby. An early tap, while still loading, counts. A double tap does not skip the film.
- A newer version that is found before the tap takes over at once, with the same picture (the check runs 1.2 s after the start now, 2.5 s before).
- **Memory** (Safari's engine on this machine, next to 2026-12-24c): about 30 to 40 MB more in the lobby and in a match (of about 500 and 580). The start stays
  below what a match needs.
- **Tests on this build:** solotest, tuttest, audtest, audloop, audgiant, brtest, hometest, smoke, settest, pgtest, pftest, restest, worldtest, ptmatch, ptmatch2, veiltest,
  whtest, ptoffline and introtest (now seven parts, 5 to 7 are new) pass. Parts 1 and 4 of introtest failed once with three suites at a time on the machine (the film's
  16-second limit, a fixed pause in the test) and passed without the crowd. In Safari's engine the picture waits in silence, and a tap starts song and film together. The picture was looked
  at on nine screens, 320x568 to 1280x800. Measured at full speed: the song starts 8 to 38 ms after the tap, the logo lands within 10 ms of the beat. **Not tested: a real iPhone.**
- **Published test copy** (main 8a4fcc7) checked from its own address: its 53 files equal the tested ones, the picture waits in silence, the tap starts the song with the film and
  it goes on in the lobby; a save of an older build keeps everything.
- **Released to the live game** on the owner's word ("You can push that to main"). The way back to the version before it (2026-12-24b): `git checkout 56069be -- index.html` on
  main. `audio/lobby.mp3` and `audio/lobby.json` (the old lobby track) are still there for that, and for pages opened before the release; the next release can remove them.
  Checked from the live address: its 53 files equal the tested ones, the picture waits in silence, the tap starts the song with the film and it goes on in the lobby, a save of an
  older build keeps everything, Locker and Shop open, a Solo round runs with everything bursting.

## Before that (24 December 2026, evening: build 2026-12-24c, only ever on the test copy)

**The lobby has its signature music.** The owner wants one piece that is always the same in the lobby, and later a theme for each map. They
turned down four new pieces made for it and gave their own song. Of two one-minute loops cut from it they chose A (with the beat and the riff from the
end), and asked for it without the singing: "I feel like it would feel more chill without lyrics".

- **The loop** (`audio/theme.mp3`, 60.5 s, 1.2 MB): the first part of the song, the first beat, the riff from the end, the calm middle, and round
  again. The voice was taken out where somebody sings; the two bars that were nothing but voice are filled from the same song. How it was made and
  how to change it: `tools/music/README.md`. The song itself is not in this repository.
- **In the game** (`MUSF`, `musLoop`): the lobby track is a finished recording now, repeated by the audio engine itself. Checked in Chromium and in
  Safari's engine: every sample that comes out around the point where it goes round is the file's own, although Safari starts a decoded file
  25 ms late (the loop has a bit of itself before and after it for that). As before it carries on from menu to menu, and starts from its beginning after a match.
- It is about as loud as the track before it, for headphones and for a phone's own speaker (numbers in `tools/music/README.md`).
- **Memory:** 22 MB while the lobby is open (5 MB before), let go in the moment a match starts. The file is fetched once the lobby stands, so on an
  iPhone the music can start with the first touch. Players who have music switched off do not load it at all.
- The match music (Solo, Classic, Battle Royale) is as it was.
- **Tests on this build:** audtest and audloop (both changed for the theme), audgiant, solotest, tuttest, brtest, ptmatch, ptoffline, restest, settest, hometest,
  veiltest, smoke, worldtest and introtest pass. With three to five suites at a time on the machine a few checks that depend on timing failed and passed when
  run alone: the 16-second limit of the start film (introtest), a reconnect timer (ptoffline), the Solo track's notes (audloop), two rivals who met in the first
  second (worldtest). The published test copy was played from its own address: its 50 files equal the tested ones, the theme plays .7 s after the first touch
  and again after a match; the live game still has its old lobby track. **Not tested: a real iPhone.**
- `audio/lobby.mp3` and `audio/lobby.json` (the old lobby track) stay for one release, for pages opened before it and for the way back. Remove them after that.

**The owner's word (same evening):** not this one, "it sounds weird with the lyrics cut off". They want something in the spirit of Fall Guys with a riff of its own, not
necessarily house. Three original samples were sent (`tools/music/README.md`, last part); the test copy keeps the loop above until they choose. They also noticed that
the music only starts after a tap: that is Safari's rule. Idea for the next build: a short "Tap to start" on the opening screen, so the tap comes before the lobby.
The three goofy samples were "too annoying"; four softer ones with recorded instruments were sent next (Good Mood, Rooftop, First Light, Daydream; see
`tools/music/README.md`). Nothing of this is in the game until the owner chooses.
Later: themes for Suburban City and Candy Kingdom (their idea, not started).

## Before that (24 December 2026, later: build 2026-12-24b, released to the live game)

**A downtown in Candy Kingdom.** The owner tried 2026-12-24a: packed enough, but "there isn't a lot of big stuff to break when we get big", and
the towers stood "too scattered", where the city has many big buildings together. They had Codex build seven thick towers ("Candy Grand
Towers": strawberry cake, lollipop, wafer, ice cream, sour rings, macarons, bubble tea). The owner approved the build, and it was
merged to `main`: with it Candy Kingdom came to the live game. The way back is `9fd4082` (2026-12-23c, see CHECKPOINT.md).

- **The towers stand together now.** `tools/candy_pack.py` (`TOWN`, `LOT`, `town()`) puts them on lots along the streets: a downtown in the middle of
  Solo with four smaller groups further out, a downtown and two groups in Classic, a ring of eight groups in Battle Royale. The streets, plazas
  and starting places are as Codex delivered them.

  | Layout | Towers over 40 m (2026-12-24a) | Thick ones among them | All things in the layout (2026-12-24a) |
  |---|---|---|---|
  | Solo | 34 (9) | 16 | 9,779 (10,596) |
  | Classic | 15 (6) | 9 | 5,092 (5,469) |
  | Battle Royale | 12 (6) | 8 | 6,349 (6,579) |

- **Not more packed than before.** The owner asked for that while the first plan (65 towers over 40 m in Solo) was being tested, and it was: in the
  middle, buildings filled 70% of a giant's screen instead of 52%, and in 85% of the places a tower stood before the player. The planner now counts
  what a tower hides of the streets behind it (`Field.shade`, `VIEW`), so they line up along the camera's line of sight; fewer stand in the very middle, and
  houses and small towers between them are taken out (`thin`). Measured with pictures cast from 60 places each (how much of the screen buildings fill /
  in how many places one stands before the player):

  | Where, player's size | 2026-12-24a | 2026-12-24b |
  |---|---|---|
  | Solo, middle, 5 | 52% / 28% | 41% / 22% |
  | Solo, middle, giant (11) | 52% / 20% | 52% / 23% |
  | Solo, outer groups, giant | 51% / 23% | 49% / 17% |
  | Solo, whole map, giant | 45% / 10% | 43% / 10% |
  | Classic, middle, 9 | 42% / 17% | 44% / 17% |
  | Battle Royale, ring, 9 | 48% / 20% | 48% / 23% |

- **The thick towers** come in three sizes (.93, .78 and .62 of the model): 13 to 27 m wide at the foot, up to 35 m further up, 61 to 134 m high. They break
  from size 6.9 to 10.2 on (Smash Power tiers 9 to 11), a little earlier than other towers of their size (`nk` in kit.json). Only the lighter of the
  two delivered models is in the pack: the camera is never close enough to tell them apart, and it breaks three times as fast. Their 84
  colours became 36 new places in the colour table (difference on average 0.5 of 255).
- **What a giant breaks** (a strong player, the last minute and a half of a round): 10 to 12 things over 40 m high per 30 s; it was 2 to 4 in
  2026-12-24a, the city has 7 to 14.
- **In the game:** a wide tower between the camera and the player turns see-through with its overhangs counted (`ov`), and fades further than others (14% stays, 22% of any other building; it was 25%);
  round towers have a round shadow. Checked with rays against the real models from 180 places: every tower that hid the player (46) was see-through.
  No tower grows into another one, at any height.
- **The minimap marks the towers of 40 m and more** while they stand (`miniTowers`).
- **The start film** in Candy Kingdom flies between the thick towers now, and the letters land in the middle of the downtown.
- **"MAX" at the highest Smash Power tier** hung over the edge of the panel; it stands inside the full golden bar now. "Tier 11" and long scores shrink to
  the panel's width, which is smallest in Battle Royale (`tests/hudfit.js`, three modes, six phone sizes).
- **How long the bar takes** (75,000 points, unchanged; whole rounds with a bot brain in the player's place): a new player 7 rounds, typical ones 3, 4 and 5, a
  strong one 2. Suburban City: 5, 3 and 2. Battle Royale: 4.4 to 5.2 minutes, 4.8 on average.

- **Tests:** all suites pass on this build, the four party suites with Candy Kingdom as the map; the published test copy was played in both worlds (28 and
  26 bursts in 20 s, none late, no errors) and its 48 files equal the tested ones. Two things to know about the suites: `introtest.js` and
  `hostcheck2.js` report the start film as cut short when the machine is slow (it ends by itself after 16 s, and software drawing needs 15 to 17 s for
  it; the live build takes as long); `dxtest.js` used to pick other things to break when something had already broken before its pause.

## Before that (24 December 2026: build 2026-12-24a, only ever on the test copy)

**Candy Kingdom**, the owner's second Codex map (with the nine candy skyscrapers from their second file), is the second world of the
World Journey, right after Suburban City, and one of the two worlds of Multiplayer. **Suburban City's Solo bar fills 30 percent
faster** (35,000 points instead of 50,000), Candy Kingdom's takes a little longer than Suburban City's (75,000). The live game stayed
2026-12-23c until 2026-12-24b.

- **Three layouts, as in Suburban City:** Sugartrail Valley (Solo), Sherbet Sprint (Classic and the other modes), Crownwheel (Battle
  Royale). `tools/candy_pack.py` turns the Codex files into `assets/candy/` (5.2 MB, of which a Solo player downloads 3.9 MB);
  `tests/candycheck.js` and `.py` compare the result with the Codex files, model by model. The nine skyscrapers came without places:
  each stands on the lot of an existing tower building in its own district (all nine in Solo, six each in Classic and Battle Royale), so the
  streets, plazas and starting places are as delivered.
- **Everything breaks as candy:** six materials (biscuit, chocolate, sugar glass, gummy, cake, candy floss) with their own pieces, dust,
  crumbs and sounds (`audio/candy.mp3`: 16 clips made for this, credits in `audio/CREDITS.txt`), and the cars. The rules of the bursts are the same as in
  the city. Scores, growth, collisions and combat are untouched.
- **Only one world is in memory at a time.** The files of the other one are fetched when they are needed: when the player chooses the world,
  when the bar of the world before it is a third full (into the browser's store only), or when the Multiplayer screen opens. The old
  world leaves the memory before the new one is unpacked. A world that cannot be loaded: Solo says so and stays on the home screen,
  Multiplayer plays on Suburban City.
- **The home screen and the start film follow the world chosen for Solo.** The tutorial and the destruction lab stay in
  Suburban City.
- **World rewards** on Candy Kingdom's bar: 400 coins, the Propeller Cap, 800 coins, and Gumdrop (the candy alien) for the full bar.
- **Saves:** nobody loses anything. A bar keeps its points when a world takes fewer now (30,000 of 50,000 is 30,000 of 35,000), full
  stays full, and a bar that is full by the new count opens Candy Kingdom at the next start, with its celebration. Players who had
  opened Tropical Paradise long ago have Candy Kingdom open too.
- **To try it without filling the bar first:** the test copy with `?candy` at the end of its address opens Candy Kingdom and chooses it
  (`test/?candy`; the live game ignores it).
- **Multiplayer** never plays the same world twice in a row; the host of a party can pick either one. The party server did not change.
- **How long the bars take** (`tests/solosim.js`, whole rounds with a bot brain in the player's place, two runs each):

  | Player | Suburban City (35,000) | Candy Kingdom (75,000) |
  |---|---|---|
  | new (skill .2) | 5 and 5 rounds | 7 and 5 |
  | typical (.4) | 3 and 3 | 4 and 3 |
  | strong (.7) | 2 and 2 | 2 and 2 (a round adds at most 60%) |

- **Battle Royale on Candy Kingdom** (`MAP=candy node brm.js 4 11 .3`): 4.1 to 4.8 minutes, 4.4 on average.
- **Less to draw, in both worlds:** models too far away to throw a shadow into the shadow map stay out of the shadow pass (up to half of
  it); the picture is the same, value for value (PERFORMANCE.md).
- **Faults found and fixed on the way:** a stand-in town drawn by code could not be cleared away again; a damaged map file kept the
  page's own unzip code running forever (now a message appears, and the next try fetches a fresh copy); browsers that can start no
  worker could not unpack the new files (now the page does it itself).
- **Behind a see-through building you now see your character.** A building between the camera and the player was drawn see-through layer by
  layer, and one with many layers let only 1 to 22% of the picture through (both worlds, also in the live game). Now only its nearest
  surface lies over the player, and about three quarters come through everywhere (`tests/veiltest.js`).
- **A visit to an older version costs nothing:** it empties the bar of a world it does not know, so the save keeps a copy of how full each
  bar has ever been (`wbk`).
- **Checked:** the whole collection of tests (tests/README.md) on this build. What failed at first were expectations from before the second
  world, chance events in two tests, and one real fault (the bar after a visit to an older version, above); all of it was run again and
  passes. New: `worldtest.js` (73 checks: loading, switching, leaving, a broken or missing file, browsers without workers), `maptest.js`,
  `candycheck`, `solosim.js`, `veiltest.js`; `ptmatch.js` and `ptmatch2.js` also on Candy Kingdom (`MAP=candy`).
- **Speed and memory** (PERFORMANCE.md): a frame takes 1 to 2 ms more script time in Candy Kingdom than in the city (5.7 to 6.7 ms), the city
  costs what it did, and Safari's engine uses about 90 MB more in Candy Kingdom, without a crash.
- **Not tested on a real phone here.** Worth a look on an iPhone: how smooth Solo in Candy Kingdom is as a giant (Settings > FPS
  meter shows the frame rate and the resolution while playing), and how long its first loading takes on a mobile connection.

## Before that (23 December 2026, later: build 2026-12-23c, released to the live game)

The owner's third round after testing 23b on their iPhone: a calmer home screen, a new collection, three wheels, a new Locker, and a
screen that fits every phone. **Live now:** the owner approved the release ("Push to main"), so the game's address and the test copy both
serve 2026-12-23c; the way back is `d5449ef` (CHECKPOINT.md). Still parked: new icons inside the game.

- **Home screen:** gone are the tiles for Achievements, Events and Rewards and the arrows beside the character. Rewards open from the
  level bar, achievements are a tab in Missions, characters are changed in the Locker (the name under the character opens it). The
  world's progress sits inside PLAY SOLO. One row at the bottom: Shop, Locker, Missions, Worlds, Stats. 14 buttons instead of 24.
  Events pages and their code are still there (`evOpen`), without a button.
- **41 characters, each its own** (`CHARS`): the four bodies and their 37 looks are independent characters with a name, a rarity and
  a place in the collection; each look got modelled extras of its own (`OUTF`: hats, capes, horns and so on). In the save they keep
  their old ids (`robot~frost`), so nobody loses anything. Everything stays cosmetic.
- **Smash effects are gone** as something to own or equip (the bursts themselves stay). Bought ones were paid back in full; levels
  that used to give one give something else (`pgMigrate6`, save version 6).
- **Three wheels in the Shop** (flat, drawn, inspired by the owner's reference in layout only): the **Daily Wheel** (characters,
  equipment, coins and XP; three free spins a day), the **Skin Wheel** (characters only, 2,000 coins) and the **Equipment Wheel**
  (accessories, trails, emotes; 1,000 coins). Coins are only ever earned by playing; there is no real money anywhere. An active player
  earns about 1,100 coins a day. Free spins for the two coin wheels come from levels (25 of them) and from finishing all weekly missions.
- **Fair wheels:** 40 places of the same size, the prize is drawn first (the browser's cryptographic random numbers), saved before
  anything moves, and the wheel turns to that place. The chances shown are counted from what stands on the wheel: a new player's Skin
  Wheel has Common 37.5%, Uncommon 27.5%, Rare 17.5%, Epic 10%, Legendary 5%, Mythic 2.5%. **No duplicates:** what the player owns is
  not on the wheel; once everything is owned the wheel is switched off and takes no coins. `tests/whtest.js`.
- **A spin fills the screen**, then goes back; a tap skips it.
- **Guaranteed characters:** 15 from levels, one from Suburban City's bar (100%). A level that would give something already owned gives
  another item of the same rarity.
- **Locker:** every owned character in a grid, rarity filters with counts, a counter (13 / 41), the live 3D preview; accessories,
  trails and emotes in their own tabs. Frames, banners, icons and titles are chosen and bought on the profile page.
- **Every phone size:** all sizes are in `rem`, set from the real size of the page (`fitScreen`, 1 rem = 16 units of a 390 wide
  layout), no `dvh`/`cqw` units and no `inset` (older iPhones dropped whole rules because of them), no `screen.height` (on Androids it
  includes the system's bars; that broke the home screen app). `tests/fittest.js` walks through every screen on 16 phone shapes.
- **New app cover**, without the name (the owner's wish, after the picture of their Roblox game): the robot as a giant leaning over the
  towers of Suburban City, head tilted, grinning, blue sky. Everything in it is the game's own 3D models, photographed in layers
  (`tools/studio/cover.js`) and put together by `tools/app_icon.py`, which writes every size and `icon-maskable-512.png` for Android (it crops
  icons to a circle, so that one shows more scenery). The icons carry `?v=3` in their address: raise it with the next change, or phones
  keep the old picture. An iPhone changes the picture on its home screen only when the app is removed and added again. **Careful:** a
  home screen app on an iPhone keeps its saves apart from Safari, so removing it means starting over (the game has no way yet to move
  progress between installs). Nobody should remove the live game just for the new cover. Android keeps the saves in Chrome and
  renews the picture by itself after a while.
- **Battle Royale's zone** now holds when the survivors still need the room and water in the next circle leaves nothing to take away.
  Before, it announced a shrink and stayed the same size (`brNext`; found by `tests/brtest.js`).
- **iPhones before iOS 16.4** (no `DecompressionStream`) now download the small city file too (6 MB instead of 28 MB) and unpack it with the
  page's own reader in a worker (`gunz`).
- **Card pictures** (`assets/ui/cards.bin`, 128 of them) were photographed again with a contour; `tools/studio/`.
- **Tests on this build** (local site, two to four at a time): all pass. Start and menus: introtest, homelay, hometest, settest, whtest,
  cztest, pgtest, gztest. Saves: migtest, rbtest (back to 2026-12-22b and forward again), pftest. Play: smoke, solotest, soloui, wbtest,
  restest, maptest, tuttest, tutlayout, cbtest, abtest, trtest, camtest, celtest, brtest, dxtest, labtest, audtest. Parties: ptui, ptmatch,
  ptmatch2, ptoffline, frtest. Screens: fittest on 16 phone shapes. The hosted test copy: hostcheck2 (start sequence, Locker, Shop with
  its three wheels, no page errors, no missing files). Speed and memory: at the level of the live build or a little better
  (PERFORMANCE.md).
- **Checked on the live site after the release:** all 36 files of the game are the tested ones, byte for byte; `hostcheck2.js` (start
  sequence, Locker, Shop with its three wheels, no errors) and `hostsave.js` (a level 35 player of 2026-12-22b opens the live page:
  level, coins, characters, records, achievements and World Points kept, the smash effect paid back once) pass, and so does
  `hostburst.js` (a Solo match played from the live files: 35 bursts in 20 s, none late, no errors).
- **Not tested on a real phone here.** Worth a look on an iPhone and an Android: the test copy added to the home screen (for
  the new cover; the new screen fit comes with the page itself, also in an app that is already installed), a spin of each wheel, the
  Locker, a Solo round.

## Before that (23 December 2026: builds 2026-12-23a and 23b, only ever on the test copy)

The interface, progression, rewards and character update from the owner's document of 22 December. It is on the test copy
(`/test/`); it went live with 2026-12-23c. Parked by the owner:
new icons ("don't worry about the icons right now"; not all of them should be 3D).

- **Only Suburban City can be played.** The other worlds stay in the page and in the saves (`mapLive`), show "Coming soon" in the
  Worlds menu and are left out of Solo, Classic, Battle Royale and parties. World Points and unlocks already earned are kept. At
  100% the game says "World Complete / Next World Coming Soon"; rounds go on paying XP and coins.
- **Solo rounds are three minutes** (was five); Suburban City's World Points were set again from measured three-minute rounds.
- **Smash Power** replaces the object names in the top left: score, tier number, bar, one icon. Tiers come from the same growth
  thresholds as before, so nothing about growing or smashing changed. A new tier makes the panel glow and the number jump, with a
  short sound; the big messages in the middle of the screen are gone.
- **World Progress** is a long thin bar under the HUD: world, percent, bar, next world.
- **Locker**: only what the player owns, on a live 3D stage (turn the character with a finger), by category, no prices.
  **Shop**: the wheel, featured characters, skins, effects, trails, emotes, accessories, with pictures of the real 3D models
  (`assets/ui/cards.bin`, made by `tools/studio/`). Six rarities (Common to Mythic) in the same colours everywhere. Everything is
  cosmetic. No real money anywhere.
- **Daily Reward Wheel**: a modelled 3D wheel, three free spins a day, no way to get more. The prize is drawn first with the
  browser's cryptographic random numbers, every place has the same chance (1 in 12), saved before the wheel turns, and the wheel
  then turns to that place. No duplicates: a prize the player gets elsewhere is swapped for another one, and coins stand in when
  nothing is left. Odds are listed under the wheel.
- **Rewards that need no luck**: Suburban City at 25/50/75/100%, play on several event days, achievements, levels.
- **The Daily Chest is gone** (screens, button, claim logic). What was claimed stays. Save version 5 (`pgMigrate5`).
- **New start**: the Giggler Games logo (`brand/`, made for reuse in other games), then a flight down the avenue of the real
  city; the 3D Head Smash logo lands, the road cracks, the towers burst with the game's own effects, and the logo flies to its
  place in the lobby. 4 s in all, a tap skips it, only when the game is opened. Phones keep a page silent until the first touch,
  so its sounds are often not heard there.
- **The lobby's camera** now glides over the avenue; before, it circled so close to the towers that the background was often a
  blurred wall.
- A daily or weekly mission from before that asks for several worlds becomes another mission with the same reward.
- Tests: see `tests/README.md`; new are `introtest.js`, `cztest.js` (rewritten), `homelay.js`. **Not tested: a real iPhone.**

## Before that (22 December 2026, later: build 2026-12-22b, released to the live game)

- **The owner's approval:** a screenshot of the lab on their iPhone at the default settings (Pieces 1.00x, Launch 1.00x, Spread
  1.00x, Lifetime 2.4 s) with "Could you publish to main game with these settings". Later: "You don't need to do anything for
  any other maps beside suburban city. The other ones I will implement later" (the generated worlds had already been done and
  tested by then, so they keep the bursts; nothing more was spent on them).
- **Live now:** build 2026-12-22b at the game's address (`main`, merged from this branch) and on the test copy at `/test/` (the
  same build, with the lab). It brings everything the test copy had since the last release (2026-12-13a): the new Suburban City
  maps, the new Solo with timed rounds and world bars, the daily chest, the tutorial on the new city, the destruction overhaul's
  sounds and impacts, and now the bursts. Restore point: 2026-12-13a, commit `323e021` on `main` (CHECKPOINT.md).
- **Every smash in every mode now bursts the thing into its own pieces** with the lab's default settings: Solo, Classic, Battle
  Royale, Private Parties and the tutorial, on the Suburban City (the kit models, cut along their own parts exactly as in the lab)
  and in the generated worlds (Tropical, Frozen, Neon, Royal Rumble). People still go flat with their small bits (they have no
  model to break). **Removed:** the squash for things, the section chunks (`chBreak` and its helpers) and the sinking collapse
  (`dkSink`), about 170 lines. Scoring, growth, world bars, collisions and respawn times are untouched (`tests/dxtest.js`: the
  same 60 smashes give the same score, growth and world-bar counts as before the overhaul; respawn times keep their ranges).
- **Cut ahead, in a worker** (a thread of its own, made from the page's own cutting code, so the game never waits on it): four
  times a second the look-ahead asks for the models of what the camera's player could break next (within 16 m plus 3.4 times
  its size, nearest first) and of what the rivals in view could break, within two thirds of the memory budget and at most 60
  models; what a head winds up to smash and what a magnet catches are asked for first. In the measured matches no smash ever
  had to wait (`tests/gameperf.js`). If one does, the thing stands a few frames, unsquashed, until its pieces arrive (at most
  0.45 s; pieces more than 0.5 s late are dropped). Where no worker can start, the cutting runs on the page, one model a frame.
- **Memory:** at most 24 MB of cut models, on the GPU only (the page's copy is dropped once uploaded); the longest unused go
  first, and a new world drops the old world's generated models.
- **Far and many:** things out of sight just go; far off, only a model already cut bursts; past about 320,000 triangles of
  pieces in flight (scaled down on lower graphics settings and when the device struggles), far-off or small things just go
  while big ones near the camera always burst. One mesh per model draws all its bursts at once (up to 64), and a burst is drawn
  only until its last piece is gone. The burst shader is compiled at the start of every match, with the others.
- **The generated worlds:** a thing's model is its parts' geometry with their colours; a building's blocks are made floor by
  floor with their window bands (glass darker and glossy), so towers break floor by floor into wall panels and windows. Pieces
  measured (four of each kind per world): houses 83-100, shops 110-157, towers 208-264, skyscrapers and landmarks 199-369,
  cars 35-47, trees 40-49, small things 9-20 (the owner's ranges: 50-100, 80-150, 150-250, 200-400, 30-60, 25-50, 10-20).
- **The destruction lab** stays on the test copy only (`test/?lab`), as before.
- **Tests before the release** (build 2026-12-22b on the local site, two lanes, about an hour): all pass. labtest (the lab, and
  a Classic match bursting things), dxtest (score, growth and world bars as before; bursts in Solo, Classic and Battle Royale,
  none squashed; respawn times), smoke, solotest, tuttest, brtest, abtest, pgtest, ptmatch, ptmatch2, ptoffline, ptui,
  hometest, dctest, audtest, maptest, wbtest, cbtest, gztest, camtest, soloui, restest, migtest, settest, trtest, frtest,
  celtest, cztest, pftest, tutlayout, and rbtest against 2026-12-13a (a save played here opens there with everything, and comes
  back with nothing lost or paid twice). Two first-run misses, both in the tests: dxtest's Battle Royale check counted pieces of
  things the bots broke after the building (it now looks at that building's own pieces); ptmatch missed a rival's red circle
  on the guest's screen within 3 s under the two-lane load (positions identical; it passes run on its own).
- **Performance** (`tests/gameperf.js`, phone size, Chromium with a software GPU): on the Suburban City the bursts cost about
  what the old effects did, per frame of script: Solo 5.2-6.3 ms on average against 5.7-6.2 ms, Classic 7.5 against 7.0, Battle
  Royale 7.8 against 7.6; no smash waited for its cut; at most 24 MB of cut models (PERFORMANCE.md).
- **Memory in WebKit** (Safari's engine, an iPhone Pro Max screen, a giant smashing through town for three minutes): the page
  peaked at 2,036 MB while the city loaded and stayed at 1,378-1,648 MB during 2,198 bursts, against 2,079 MB and 1,494-1,808 MB
  for the previous build; no crashes in either (`tests/wkburst.sh`, PERFORMANCE.md).
- **Checked on the live site after the release:** the game's address and the test copy both serve 2026-12-22b with every file
  (the map packs and the debris pack at the root now). A Solo match played from the live files (`tests/hostburst.js`, the test
  hook added to the page on its way in): 59 bursts in 20 s from 71 models cut in the worker, 2 waited a moment, none late,
  nothing squashed, the smashes scored as usual, no errors and no failed requests. The lab on the hosted test copy passes
  (`tests/hostlab.js`: the house 93 pieces, the skyscraper 388).
- **Not tested on a real iPhone.** The owner's lab screenshot is the only run on their phone; the numbers above come from
  Chromium and WebKitGTK on a Linux machine with a software GPU.

## Where things stand (22 December 2026: build 2026-12-22a, the destruction lab)

- **The owner's verdict on 2026-12-21b:** buildings broke into about 4 large pieces, trees into small coloured circles, cars
  squashed. Wanted instead (their Roblox Head Smash as the reference): whole objects bursting into dozens or hundreds of
  substantial 3D pieces of their own colours, thrown forcefully outward and upward, tumbling, bouncing and scattering wide,
  no squash, no slow collapse, no circles, not hidden behind dust or flashes. Visual targets near the player: props 10-20,
  trees 25-50, cars 30-60, small houses 50-100, medium buildings 80-150, large 150-250, skyscrapers and landmarks 200-400.
  They asked for a test demonstration with sliders and four examples (tree, car, small house, large building) to approve
  **before** the system is applied across the game.
- **Build 2026-12-22a on the test copy only: the destruction lab** at `test/?lab` (it does nothing on the live page). A quiet
  Solo round on the Suburban City with no rivals, no clock and nothing recorded (no stats, missions, world bar or coins).
  Buttons: Tree, Car, House, Big building, Skyscraper (each stands you, at the size that can just smash it, diagonally in
  front of one, with the camera on it, and smashes it), Whole block (a giant walks through a block of houses). Sliders:
  Pieces (x0.25-2), Launch (x0.5-2), Spread (x0.4-2), Lifetime (1-4 s); Again, Slow motion (x0.3), Reset town, Exit lab. You
  can also walk and smash anything. **Normal play is unchanged in this build:** the new break-up runs only inside the lab
  (`tests/dxtest.js`: the same 60 smashes give the same score, growth and world-bar counts as before; Solo, Classic and Battle
  Royale break things the 2026-12-21b way).
- **How the new break-up works.** The Suburban City models are assemblies of separate closed parts (a small house about 60,
  a tree 51, a sedan 55, a coffee house 284, a downtown tower 867, the Solstice tower 1,792). `frBuild` (pure JavaScript, in
  the page) welds each model's parts, then picks a piece size so the count lands on the target for its kind and size: parts
  much bigger than that are cut into blocks along jittered planes (the cut faces are capped with a darker version of the
  part's colour), tiny parts are merged with their neighbours, the rest stay whole. So a house becomes roof panels, wall
  chunks, window frames, trim and its own props; a car its body blocks, wheels, glass and lights; a tree its foliage clumps,
  branches and trunk pieces; a tower its glass panels, frame and roof. Each model is cut the same way every time (its own
  seed), and a cut that lands outside its kind's range is made once more, aimed inside it (the lab's examples: Cherry cloud
  48 pieces, Comet sedan 39, Cedar Ranch 93, Star movie palace 178, Sunrise Spire 388). Cutting takes about 1-11 ms for small
  and medium models and up to about 30 ms for the biggest towers (desktop); the lab cuts the models round its examples while
  it opens.
- **Flight on the GPU.** One draw call per broken-up model (8 smashes of it at once); every piece's path is computed in the
  vertex shader from its seed: it leaves from where it was within 80 ms of the blow (nearest first), flies outward from the
  point of impact (biased away from the smasher) and upward, tumbles about a random axis, bounces twice and slides, rests,
  then shrinks away over the last 0.35 s of its 1.9-2.9 s life (a tower's pieces get time to fall). Shadows follow the pieces.
  How high and how far scales with the object's size (a tower's height counts only in part, small things still fly) and is
  up to 1.5x harder when the smasher is much bigger than what it smashes. No dust curtain or coloured circles with it; the
  flash is a third of its old size; a few small pieces from the debris pack add grit.
- **Memory:** a broken-up model keeps its data on the GPU only (the page's copy is dropped once uploaded); at most 20 MB of
  broken-up models are kept, the longest unused go first. In WebKit at an iPhone Pro Max screen the lab used no more memory
  with the new break-up than with the old effects (1.62-1.70 GB during the smashes against 1.71-1.77 GB; both peak at 2.18 GB
  while the city loads; no crashes); see PERFORMANCE.md.
- **The lab's read-out** names the example while you walk up to it, then its own pieces the moment it bursts (a small thing
  the same blow broke first no longer shows in its place); once you steer yourself it follows whatever you smash.
- **Smoothness:** the lab compiles its shaders while it opens (as a match does at its start, plus one burst drawn already over
  for the burst's own and its shadow's), and each button cuts the models its smash will break, so nothing is compiled or cut at
  the blow. Smash frames now cost about 3 ms of script on average and at most 10-21 ms (the town standing still: up to 25 ms);
  before, the first smash took up to 197 ms and the skyscraper's up to 60 ms (PERFORMANCE.md, `tests/labperf.js`).
- **Shown to the owner:** two videos recorded on the virtual clock at phone size (`tests/labrec.js`, `tests/labvid.py`): the five
  examples and the block walk in real time, each with a card giving its pieces against their target; the house and the big
  building with 0.3x slow motion from the blow.
- **Not done yet (waiting for the owner's approval of the look):** using it in every mode; cutting the whole map in a worker
  in the background (so no smash ever waits for a cut); a simpler version far from the camera; the procedural worlds; then
  removing the squash, chunks and sinking paths.

## Where things stand (21 December 2026, later: build 2026-12-21b)

- **Destruction overhaul and the tutorial on the new city, build 2026-12-21b: on the test copy only.** The live game stays
  2026-12-13a, and the branch is not merged, until the owner approves on an iPhone.
- **Tutorial on the new Suburban City.** The lesson now starts at the Solo start plaza of the new city; the Solo lesson ends
  with a practice world-bar round (fill a small bar) instead of the old race for first place. If the city cannot load, it
  falls back to the procedural Maple Hills street as before.
- **Destruction overhaul: pictures and sound only.** Scoring, growth, collision rules, abilities, combat and world progression
  are untouched: `tests/dxtest.js` breaks the same 60 Suburban City objects in this build and in the build before it and gets
  the same score, growth points, size and world-bar counts, and respawn times keep their old ranges whichever way a thing breaks.
  The same effects run in Solo, Classic and Battle Royale (and in parties, where breaks arrive from the host).
  - **Pieces shaped like what broke.** The Codex debris pack is now used (`assets/fx/debris.bin` + `.json`, 54 KB, made by
    `tools/suburban_pack.py`): planks, branches, leaf clumps, bricks, masonry, window sashes, tyres, panels, glass, roof tiles,
    bark, chips, fence slats, awning canopy, twigs, plaster, cornices, fenders, rotors and springs, coloured from the object
    itself (its roof, walls, trim, leaves). Recipes by kind: trees (trunk, branches, bark, leaves), houses (roof tiles, bricks,
    plaster, window sashes, planks), shops (glass, awning, sign panels, cornices), towers (masonry, glass, panels, a dust column),
    landmarks (the same plus gold stars), cars (tyres, doors and panels, fenders, glass), street furniture by material (wood,
    metal, stone, glass, soft). Size, spin, direction, speed and bounce are random for every piece.
  - **Chunks near the camera.** A Suburban City building, car or tree close to the camera breaks into its own parts (roof,
    walls, windows, wheels, crown, trunk, signs). Trees topple and their crowns burst into leaves; wheels spin off; roofs pop
    and flip; walls fall outward; skyscrapers come down floor by floor with a trailing dust cloud and land with thuds. At most
    28 chunks at once; past that, and for the procedural worlds, a building sinks into its dust cloud with a slight lean.
  - **Counts by size** (starting points, then scaled): small things 5-10 pieces, medium 12-25, large 25-50, the biggest add a few
    large "hero" pieces. Fewer on the Low and Medium graphics settings and when frames run slow, half as many far from the camera,
    fewer when many things break at once; a budget per frame (200-260) and in flight (1,100).
  - **Impact:** a short flash, an expanding ground shockwave for bigger things, dust in the material's colour (brick, concrete,
    wood, leaves, glass, metal), glints for glass, sparks and smoke for metal; the camera shake grows with the size of what broke
    and with the camera distance, is smooth rather than jittery, and has a cap.
  - **Smash feel:** the smash pose holds for 55-75 ms when the thing is big for the one smashing it, never for small things, so a
    giant walking through a town never stutters. Only the follow-through slows; the next smash's impact lands when it always did. The sound and the score text land on the impact frame.
  - **Giants:** the player's own walk-through smashes of bigger things also break into chunks and more pieces, and pieces grow
    and speed up as the camera pulls back, so a giant's destruction still reads on a phone. Rivals' smashes use six common piece
    shapes (fewer draw calls); far away, effects thin out and the farthest ones are skipped.
  - **Sounds:** 16 new sounds (glass x3, heavy glass, leaves x3, brick x2, concrete x2, rubble x2, heavy thud x2, heavy wood),
    synthesised here like the existing ones (nothing bought). A smash plays the biggest thing's own sound with up to two accents
    (a house: the crash with bricks and glass; a car: the crunch with glass; a tree: the crack with leaves), up to two other
    materials, and a rubble or pop burst when many things break at once. Bigger things play lower; every sound varies a little in
    pitch and volume; the existing voice limits and limiter keep crowds of smashes clean. Sound file 424 KB -> 556 KB.
  - **Haptics:** a short vibration scaled by size (at most one every 80 ms), off with the Haptics setting. Browsers on Android
    vibrate; iPhone Safari has no vibration for web pages, so there is none on iPhone (a native app wrapper could add it).
  - **Performance:** pieces are GPU-instanced (one draw call per piece shape; their flight, bounce, tumble and fade are computed in
    the vertex shader, so the CPU only writes a piece once), pooled in ring buffers, chunks pooled (28), all cleared at the start
    and end of a match. Numbers: `PERFORMANCE.md` (destruction section).
  - Honest notes: tested here with software rendering in Chromium, not on an iPhone. The sounds were checked with level meters,
    spectrograms and the giant-destruction audio test, not by ear. Vibration could not be felt here.
- Tests: every suite passes (list in the destruction section of `PERFORMANCE.md`), plus the new `tests/dxtest.js`.
- Hosted test copy checked on GitHub Pages (`tests/hostcheck3.js`): it serves 2026-12-21b, the debris pack and the new sound
  file load, a new visitor's first Play starts the tutorial on the new city, no page errors. The live game still serves 2026-12-13a.

## Earlier status (21 December 2026, build 2026-12-21a)

- **New Suburban City and the new Solo, build 2026-12-21a: on the test copy only.** The live game stays 2026-12-13a until the
  owner approves on an iPhone. The performance pass (2026-12-17a, below) is inside this build.
- **Suburban City from the Codex package (v2.1).** `tools/suburban_pack.py` turns the package's GLB models and layouts into
  `assets/suburban/` (kit.bin 28 MB, also gzipped as kit.bin.gz, 6.3 MB, which browsers with DecompressionStream use (iOS 16.4
  and later); GitHub Pages compresses kit.bin on the wire too, about 6.5 MB; plus one layout file per mode). Each mode plays its own layout on world 'city': Solo "Grand Estuary" (6,750
  smashable objects, about 631 x 484 m of land), Classic "Sugar Pier", Battle Royale "Crown Basin" (16 surveyed starts).
  Every head stays on land; spawns use the road network. The other four worlds are the procedural ones, unchanged (the tutorial
  moved to the new city in 2026-12-21b). If the layout cannot load, the match falls back to the procedural town.
  - Honest notes: the Solo map is not bigger in extent than the old 600 x 600 town (its land is about 631 x 484 m); the old town
    had 14,179 objects and the new Solo map has 7,071 (6,750 targets plus pedestrians). Cars are parked (no moving traffic yet).
    The package's break-apart debris models were not used yet (they are from 2026-12-21b).
- **New Solo (hole.io style).** No places, no winners or losers: a round on a timer (Suburban City 5:00, Tropical 6:00, Frozen
  6:30, Neon 7:00, Royal Rumble 8:00), rivals still there with the contact squish.
  - Each world has a bar (`PRG.bar`). A finished round adds its score to the bar of the world played, at most 60% of the bar
    (`PRG.cap`), so every world takes at least two rounds. A full bar opens the next world at once, mid-round, with a banner;
    the round carries on. Leaving a round early keeps what it added to the bar (no coins or XP, as before).
  - Bars from simulated rounds (solosim2.js, bot-driven player): Suburban City 75,000 (a typical player scores about 41,000 in
    5 minutes: 2 rounds; a weak one also about 38,000), Tropical 140,000 (about 51,000 a round: 3 rounds), Frozen 150,000
    (about 55,000: 3 rounds), Neon 220,000 (about 59,000: 4 rounds). Royal Rumble is the last world and has no bar.
  - In the round: the leaderboard is replaced by a world card (world, bar with this round's share in gold over the saved part,
    a tick where this round's 60% ends, the next world's badge). Results: the header shows the bar percentage, a world bar row
    animates the round's gain, and Solo pays a flat "Round complete" bonus instead of place and victory (missions and the
    win/top-three statistics count Multiplayer only). World stars were resized for the longer rounds; the old "Win a match here"
    star is now "Knock down 80 buildings in one round" (stars already earned stay).
  - Saves move onto the bars once: every world whose next world is open gets a full bar; the furthest open world keeps the share
    of the way its World Points had covered (at most 95%). World Points stay in the save as lifetime "Solo points".
- **Daily chest.** Free once a day, first visit to the home screen. Its contents are fixed and shown before it opens, with the
  whole week: 150 coins, 120 XP, 250 coins, 200 XP, 400 coins, 300 coins + 200 XP, and on day 7 600 coins plus a cosmetic that
  changes each week (one already owned is shown, and paid, as 250 coins). A missed day pauses the streak (never back to day 1).
  Stored per player profile (`save.dc`). No purchases, nothing random.
- Measured: frames on the new maps are as fast or faster than on the old town in every scenario, and WebKit memory through a whole
  Solo round and its results is about the same as before (details and numbers: `PERFORMANCE.md`). Hosted test copy checked from
  here: build 2026-12-21a, the chest on a first visit, the gzipped kit and the layouts load; the live root still serves 2026-12-13a.
- Tests: every suite passes (smoke, pgtest, solotest, hometest, migtest, restest, maptest, pftest, celtest, cbtest, brtest, abtest,
  tuttest, tutlayout, settest, audtest), plus new `wbtest.js` (bars, cap, leaving, migration, reload: 27 checks), `dctest.js`
  (chest: 12 checks) and `soloui.js` (HUD and results screenshots). On the test site the chest only appears when a test asks for
  it (sync.sh), so older suites see the lobby as before.

## Earlier status (17 December 2026)

- **Performance pass, build 2026-12-17a: on the test copy only.** The live game stays 2026-12-13a until the owner approves.
  Full write-up, before/after numbers and the budgets for the upcoming Blender assets: `PERFORMANCE.md`.
  - Fixed: shaders no longer compile during play (the worst hitch: 158-512 ms frames at the start of a match, now 20-46 ms);
    the player's shadow is cast by the light character; party friends use the light character (was the full one, built on the
    spot); empty instanced sets are no longer drawn (main-pass draw calls ~265 to ~75-140); the 16 MB ground painting is
    released once on the GPU. Nothing visible changes (pixel comparison of the shadow).
  - Measured (software rendering, same session): average frame 10-25% shorter, frames over 16.7 ms about halved, the render
    call 35-55% cheaper, shadow-pass triangles 30-60% fewer. WebKit memory through a Classic match unchanged (peak 1.89 GB,
    old build 1.96 GB, within the spread).
  - Not done here: a real iPhone. The owner's check is listed at the end of `PERFORMANCE.md`.

## Earlier status (13 December 2026)

- **Live (root of the site):** build 2026-12-13a, released at the owner's request ("Can you just publish to main"), before the
  owner's own iPhone test. It is 2026-12-11g plus the Battle Royale refinement (2026-12-12a) and the Solo and Multiplayer update with
  the new music and sound (both below).
  - Saved progress is upgraded once to save version 4. Everything is kept, and starting World Points come from the worlds
    already open (`tests/migtest.js`).
  - The previous live build, 2026-12-11g, is the restore point in CHECKPOINT.md. Going back to it and forward again keeps every
    player's progress (`tests/rbtest.js`).
- **Test copy:** `https://peetersdufour-rgb.github.io/Headsmash/test/` serves the same build, 2026-12-13a.
  - It keeps its own saves.
  - It shows a TEST badge; tap it for a device report.
  - If a start ever fails to finish, the next start opens a report saying which step it reached, and starts with lighter
    graphics.
  - New work goes there first.
- **Parties:** server, screens and match code are built and tested between two browsers. The owner's party server runs on Render
  (`https://headsmash-party.onrender.com`, free plan, sleeps when idle), and from build 2026-12-11e the game connects to it
  (`PARTY_URL` in `index.html`); since 2026-12-11g the live game does too. Checked from here: the server answers
  `/health` and accepts the game's address (github.io) and refuses others. Not checked from here: a real party over the internet,
  because this work environment's network cannot open WebSocket connections; the owner tries it on two phones.
  Server change in the same build: on Render the per-visitor limits now use the visitor address Cloudflare reports (`CF-Connecting-IP`)
  instead of the last proxy in `X-Forwarded-For`, which could have counted many players behind one proxy address as one visitor.
  Render deploys `server/` from `main` by itself; this change went there with the 2026-12-11e test copy, and
  `/health` now shows `"ip":"header"`, so Render does pass each visitor's own address.

## Solo and Multiplayer update (build 2026-12-13a: live since 13 December 2026)

Build 2026-12-13a is 2026-12-12b with one save fix: going back to the restore point and forward again (under Saves).

Two ways to play that share one Player Level and one collection. **Solo** is relaxed destruction, growth, World Points and the
World Journey. **Multiplayer** is combat: Classic and Battle Royale against AI opponents, and online Private Parties. The build
includes the Battle Royale refinement of 2026-12-12a (next section) unchanged. Maps, the camera zoom, the destruction
optimisations, the Battle Royale opening and the bots' balance are also unchanged. Search `index.html` for the names in brackets.

**Solo and Multiplayer** (`MATCH`, `playSolo`, `playMP`, `MODES.solo`, `SOLO_BOTS`, `SOLO_SQ`, `rndWorld`)
- PLAY SOLO starts a Solo match in the world chosen on the Worlds page.
- Solo rules:
  - two minutes and eleven rivals;
  - no Attack or Dodge (no buttons, no keys);
  - the original contact squish: a head 5% bigger squashes a smaller one it bumps into;
  - the rivals smash the town but never hunt anyone.
- MULTIPLAYER opens a screen with exactly three illustrated cards:
  - Classic, marked "VS AI OPPONENTS";
  - Battle Royale, marked "VS AI OPPONENTS";
  - Private Party, marked "ONLINE WITH FRIENDS".
  A short note at the start of an AI match says the same. Bots are never shown as online players, and there is no public matchmaking.
- Multiplayer keeps Attack, Dodge, the combat rules, lives and growth. There are no orbs or health bars, and nobody is knocked out
  for good in Classic.
- Each AI match is played in a random world from all five (not the same as the last one). It never changes the Solo world or
  opens one. In a Private Party the host picks the mode and the world, and bots fill the free places (unchanged).
- Giant, Speed Madness and Destruction are still reachable through Events and the party host's mode picker.
- First-time lessons: the basics before the first Solo match, and the combat lesson before the first Multiplayer match.

**Progression** (`PRG`, `pgMatchEnd`, `pgWorldSync`)
- Player Level: XP comes from every mode, Solo and Multiplayer. Level rewards are unchanged. Levels no longer open worlds.
- World Points (WP): a finished Solo match adds its whole score, for good (World Points are never spent or lost). Classic,
  Battle Royale, events and parties pay XP and coins, never World Points.
- A match pays once: `endGame` does nothing unless a match is being played.
- Worlds open at these totals (`PRG.wp`):

  | World | WP needed |
  |---|---|
  | 1 | 0 |
  | 2 | 75,000 |
  | 3 | 375,000 |
  | 4 | 900,000 |
  | 5 | 1,650,000 |

- Pacing, from simulated Solo matches (`solosim.js`, the player driven by the bot brain): a typical player scores about 7,500 a
  match. That means World 2 after about 10 matches, World 3 after about 50, World 4 after about 120 and World 5 after about 220
  (targets 8-12, 40-60, 100-130, 200-250). A strong player gets there about twice as fast.
- Solo results show the score, the World Points earned with the bar to the next world, XP and coins. A newly opened world gets a
  celebration in the lobby. Multiplayer results show XP and coins.

**Home screen** (`#start`)
- Top: profile chip (name, title, level), coins (opens the Shop), Settings and the logo.
- Two panels, each with an (i) that explains it: the purple Player Level panel and the green World Journey panel.
- Middle: the character on its platform, with arrows to switch characters, its name (tap it to change), and the two equipped
  abilities. Side tiles: Missions, Achievements, Rewards and Events.
- Buttons: PLAY SOLO (green) and MULTIPLAYER (blue). Bottom bar: Shop, Locker, Worlds and Stats.
- The How to Play, Game Modes and Private Party shortcuts are gone from the home screen.
- Checked at 375×548, 390×664, 390×844 and 430×752 (iPhone sizes with and without Safari's bars): no scrolling, nothing
  overlapping (`tests/hometest.js`).

**Worlds** (renamed from Maps; `renderMaps`, `mapPrevOpen`): the five worlds, laid out as a journey. Each shows its preview, name,
the World Points it needs, whether it is open (or how many World Points are still needed), your best Solo score there and its
three stars.

**Stats, missions and achievements** (`renderStats`, `stTab`, `MDNEED`, `ACHNEED`, `mdTag`)
- Stats has four tabs:
  - Solo: World Points, destruction totals, best scores per world, worlds open;
  - Classic: matches, wins, high scores;
  - Battle Royale: matches, wins, places, survival;
  - Overall.
- A mission or achievement that needs a certain mode says which one (Solo, Classic, Battle Royale or Multiplayer).

**Saves (version 4, `pgMigrate4`)**
- Everything is kept: XP and level, coins, characters, cosmetics, equipped abilities, achievements, statistics and open worlds.
- Starting World Points are what the highest open world needs, so every open world stays open and the World Journey bar starts
  there.
- No scores are invented and no World Points come from past Multiplayer matches. The upgrade runs once.
- A player who had finished the old tutorial counts as having done the combat lesson; its reward is not paid again.
- Going back to the restore point (2026-12-11g, CHECKPOINT.md) and forward again is safe (`tests/rbtest.js`):
  - 2026-12-11g opens a save from this build with all progress, and keeps the World Points in it.
  - A world that 2026-12-11g opens by level stays open here. World Points rise to that world's total, the same rule as the
    upgrade (`pgWpFloor`), so the World Journey always points to a world that is still closed.
  - Nothing is paid twice.

**Music and sound** (`AUD`, `initAudio`, `sfx`, `smashSnd`, `musWant`, `musTick`, `audFrame`, folder `audio/`, about 2.1 MB)
- One audio manager handles music, effects, volumes, priorities, voice limits, loading and unloading.
  - It starts on the first touch, because Safari only allows audio after one.
  - It is suspended while the page is hidden and resumes when the player comes back.
  - Only one music track plays at a time: a track fades out before the next starts, and only the track in use stays decoded.
  - A limiter and a soft clip on the output mean many sounds at once never clip.
  - The game never waits for the audio files.
- Music (since build 2026-12-24c the lobby plays the owner's song instead, see the top): four original tracks, played by a small sequencer from instrument samples (rendered from the FluidR3 soundfont, MIT
  licence, `audio/CREDITS.txt`). The sequencer loops a track with no seam and can add parts during a match.

  | Track | Tempo | Length | Notes |
  |---|---|---|---|
  | Lobby | 118 BPM | 98 s | Carries on from menu to menu without restarting |
  | Solo | 106 BPM | 91 s | Groovy |
  | Classic | 128 BPM | 60 s | Adds parts with 30 seconds left; a rising snare build over the last 7.5 seconds |
  | Battle Royale | 126 BPM | 61 s | Starts calm and adds layers as the zone closes and the field thins, never dropping back; the opening's build lands on SMASH! |

  Pause ducks the music. Short jingles mark victory, a podium, a finished match, a level-up, a world opening, an achievement and a
  mission.
- Seamless loops, checked two ways (`tests/audloop.js`):
  - in the notes: no track has a silent bar, or more than half a beat without a note anywhere, including across its loop point;
  - live: the lobby and Solo tracks were jumped to two bars before their end. Every note stayed exactly on the beat grid through
    the loop point (a loop is the same clock running on), and the sound never dropped out (quietest 100 ms about -35 dBFS on the
    music bus).
- Effects (48 sounds in 61 clips; most smash sounds have two to four versions):
  - smashes by material and size: pops for small things, a springy one for people, cracks for wood, crunch for metal, crack and
    gravel for stone, punch and collapse for houses, a deep impact and rumble for towers;
  - attack wind-up, hit, miss, dodge, perfect dodge and counter;
  - abilities, the countdown, the zone, eliminations, coins, rewards and menu buttons.
- Each smash gets a slightly different pitch and volume, and never the same version twice in a row.
  - More than three smashes in 60 ms become one burst.
  - A giant walking through small things makes one soft crunch at a time, which thins out as it carries on.
  - The same sound twice within 40 ms plays once.
  - Each sound has its own voice limit, and at most 14 play at once; bigger events take priority.
  - Rivals' sounds fade with distance, and carry about as far as the camera sees (up to five times further for a giant).
- Settings: Music and Sound effects switches, and a volume slider for each. They are kept on the device across profiles.
  Defaults: music 80% and effects 90%; the music sits well under the effects. The pause menu also has a Music switch.
- Measured (`tests/audgiant.js`, the game updating at its real speed without drawing, 12 s each, every output sample read):

  | Scene | Objects broken | Sounds started | Most at once | Peak | Loudest 100 ms | Limiter, average |
  |---|---|---|---|---|---|---|
  | Solo, giant player | 496 (41/s) | 2.9/s | 5 | -1.2 dBFS | -9.3 dBFS | -0.34 dB |
  | Classic, every competitor a giant | 982 (82/s) | 6.9/s | 9 | -2.4 dBFS | -12.9 dBFS | -0.01 dB |

  In the Classic run, 18 different smash clips played and none took more than 10% of the plays. The music kept playing
  underneath (about -22 dBFS on the music bus in both runs). Figures from a run with nothing else on the machine.
- WebKit: Safari's own engine was checked here with WebKitGTK 2.52 (WebKit's Linux build, not an iPhone).
  - Every sprite decodes.
  - The audio starts on a tap and the lobby music plays.
  - The sequencer stays ahead of the audio clock.
  - WebKit's decoder leaves a 25 ms gap at the start of each file. The game finds it from a marker click in each file, so the
    drums stay in time.
- Sound effects follow the iPhone's silent switch, as all web audio on an iPhone does.
- Not possible here: listening. The mix was checked by measurement only (levels, peaks, timing).

**Final test pass** (`tests/`, see `tests/README.md`):
- Every suite passed on the final page (smoke, frtest, cztest and trtest have no pass/fail checks; they ran without errors):
  - progression, Solo and home: pgtest, solotest, hometest, migtest, rbtest;
  - sound and music: audtest, audloop, audgiant;
  - settings, menus and the lessons: settest, restest, smoke, tuttest, tutlayout, cbtest, frtest;
  - Battle Royale and abilities: brtest, abtest;
  - maps, characters and screens: maptest, cztest, pftest, trtest, celtest;
  - parties: ptui, ptoffline, ptmatch, ptmatch2, ptperf8.
- The tests that time things ran with nothing else on the machine:
  - Eight browsers in one party (`ptperf8.js`): all eight were in the match after 4.5 s, and every guest stayed within 0.08 of
    the host's positions. The host sends 28 messages a second, the largest 2.2 KB, and no screen showed an error.
  - Sixteen giants smashing at once (`giantstep.js`): 1.75 ms per update and 2.60 ms per frame on average, 95th percentile
    4.6 ms (2026-12-12a: 2.20 and 3.9).
- Battle Royale (`brm.js 4 11`): matches of 4.7, 4.9, 5.2 and 5.7 minutes (average 5.1; target 4-6). The biggest head reached
  about 10.9, and the zone caused 3% of eliminations.
- WebKit (Safari's engine, WebKitGTK 2.52), at 440x956 at 3x, with the music started by a tap:
  - WebKit draws in software here, at about two frames a second, which runs the game at about a tenth of real speed.
  - The runs below therefore add game updates between frames (`tests/wkff.sh` with `tests/wkmem.js`: about two game seconds per
    real second, while the page keeps drawing), so each match plays to its end and its results screen.

  | Whole match | During play | Results screen | Peak |
  |---|---|---|---|
  | Classic, 2026-12-11g (the previous live build) | 1.66-1.76 GB | 1.89-1.91 GB | 1.99 GB |
  | Classic, 2026-12-13a (two runs) | 1.67-1.83 GB | 1.89-1.96 GB | 1.95 and 2.04 GB |
  | Battle Royale to its last two players, 2026-12-13a | 1.78-1.92 GB | 1.86-2.04 GB | 2.05 GB |

  - No crash, and everything stays under the 2.2 GB limit. The peaks come as the results screen opens, in both builds, so the
    update adds no memory.
  - Runs at normal speed cover only the lobby and the first seconds of a match: 1.85 GB (Classic) and 1.88-1.93 GB (Battle
    Royale). The 1.84 GB measured for 2026-12-11c was this kind of run.
- The test copy on GitHub Pages, opened in a browser:
  - it starts with no errors;
  - the audio starts on the first tap, and the lobby music plays;
  - the sounds load from `test/audio/`;
  - its saves are kept apart from the live game's (keys starting `hs-test:`).

**Not tested here:** an iPhone. The owner tries the test copy on an iPhone before anything reaches the live game.

## Battle Royale refinement (build 2026-12-12a: live since 13 December 2026, inside 2026-12-13a)

Longer, better paced Battle Royale matches: an adaptive zone, gradual growth with no cap, a smooth size-based camera, cheaper
destruction, a short cinematic opening and clearer late fights. Maps, map unlocks, Classic growth, combat, lives and rewards are
unchanged. Search `index.html` for the names in brackets.

**Zone** (`const BR=`, `brPlan`, `brRoom`, `brNext`, `brTighten`, `brStep`)
- Eight stages, each a calm spell, a 10-second warning and a smooth shrink. The warning: a banner ("THE ZONE SHRINKS IN 10 · Head
  for the white circle") with a sound and ticks at 3, 2, 1; the zone pill turns hot; the zone wall pulses pink and the white next
  circle pulses gold with faster dashes. The minimap shows the next circle as before.
- Where a stage closes to adapts to the match:
  - the stage's share of the map (74%, 53%, 38%, 27%, 19%, 13%, 7%, 0 of the half-width), and with few survivors less than that: at
    most 4.5% per survivor + 4% (22% with four left);
  - but never less than the room the survivors need: each survivor needs a circle of 1.6 × its size + 6 m, and together those
    circles may cover at most 18% + 80% ÷ survivors of the zone, so big survivors keep it wider;
  - water and the map's edge are not room: a circle that takes some in is widened by what it lacks. Its centre is a street spot.
- A stage that would barely shrink (the survivors already have no more room than they need) holds for 14 seconds instead (the pill
  says ZONE HOLDS) and plans again.
- When the field thins during a calm spell and the new plan is well inside the announced circle, a tighter circle is announced
  inside it and the shrink comes sooner (at most 16 s away, so the 10-second warning still plays).
- With four or fewer left, calm spells are 40% shorter; after 5:00 they shorten further.
- No match timer: the last one standing wins. It cannot stall: from 5:00 the room the survivors need fades out and is gone by 7:00,
  after which every stage closes as planned, to nothing. Checked with squashes switched off (only the zone could eliminate
  anyone): the match still ended, at 7.6 minutes.
- Results, 8 simulated matches of the final build (`tests/brm.js`, seeds 11 and 5, the player driven by the bot brain; the zone
  clock starts at SMASH!): 4.5-5.2 minutes, 4.96 on average (2026-12-11g: 3.7-4.2, about 3.95). Four were left after about 4
  minutes, with the zone's radius at about 110 m (before: 3.6 minutes and 75 m); with six left the survivors' bodies covered
  about 2.5% of the zone (before 6-7%). The zone took 5 of the 120 eliminations; the rest were fights. The biggest character of a
  match reached 9.8-10.9 (before, the biggest reached the old cap of 12 in every match). The zone timings in `BR.st` (w: calm
  seconds, s: shrink seconds, f: share of the map, g: seconds outside before a life is lost) are the first things to adjust.

**Growth in Battle Royale** (`RofBR`, `brGrow`, `BRG`). Classic, Giant, Speed Madness and Destruction keep the old growth (`Rof`,
capped at size 12) untouched.
- Up to size 4.5 the curve is exactly the old one, so the early game grows as fast as before. Above 4.5 each extra step of size
  needs more points, and there is no cap: 3,000 points give size 5.5 (5.6 before), 10,000 give 8.0 (9.3), 20,000 give 9.6 (the old
  cap of 12), 60,000 give 12.2, 100,000 give 13.5, 200,000 give 15.2.
- Tiny objects grow giants less: an object below 30% of your size gives less growth the tinier it is, down to 12%. A size-9 giant
  gets 12% of the usual growth from cones, 16% from lamps and mailboxes, a third from trees, 57% from cars, nearly all from sheds
  and trucks, and all of it from buses, houses and anything bigger. Points are unchanged.
- Curves compared over 8 simulated matches each (`tests/brm.js`): A (bend at 4, softness 4.5), B (bend at 4.5, softness 6), C (bend
  at 4, softness 3.5) and the old curve. With the old curve everyone reached the cap of 12 and four were left after about 3.6
  minutes (average size 9.3-9.6). A and C kept the end of the match well below the sizes players are used to (about 9 at most);
  B gives much the same end-of-match sizes (the biggest 9.4-12) over a longer match, about 75 seconds later. B was chosen.

**Camera, all modes** (`CAMZ`, `camZoom`, `updateCamera`)
- As you grow the camera pulls back smoothly (it follows your size at most 1.5 steps a second growing, 0.6 shrinking): up to 20%
  further at size 9 and above, on top of the size-based framing it already had. Same angle and portrait framing; at most 1.32 times
  the old distance. Small characters keep the close view.
- Battle Royale only: when the zone edge or a much bigger rival is close, it eases out a further 7-12% and stays there at least
  2.5 seconds, so it does not pump in and out.
- Measured (`tests/camtest.js`): Classic, 2 minutes, size 4.6 at the end: 1.00 -> 1.05, fastest change 0.006 a second, never
  turning back; Battle Royale, 200 s, size 7.5: up to 1.23, fastest 0.05 a second, two turns; Giant mode: 1.06 -> 1.20.

**Destruction** (`CRUM`, `crumble`, `crumbleFX`, `flushBatch`, `pFlush`, `DBMAX`)
- Measured first (`tests/giantstep.js`: sixteen size-10.6 giants smashing at once, 60 steps a second): 9.9 smash animations, 172
  breaks, 1,238 particle bursts and 120 debris pieces a second; up to 2,968 particles and 1,242 debris pieces alive at once. The
  cost was every small object getting its own head-smash, burst and debris.
- Now giants (size 2.2 and up) walk through objects below 35% of their size: they crumble on contact with light effects (bits,
  leaves, a little dust; at most 10 such bursts a frame; one soft crunch that thins out when many go at once; no screen shake).
  The head-smash animation is kept for larger buildings, and the Attack button is unchanged.
- Limits: at most 900 particles started a frame (260 while more than 2,000 are alive, 60 above 3,000); at most 700 debris pieces
  alive; the camera kick only for big breaks (small ones at most once every 0.9 s, and gentler).
- The same test now: 1.5 smash animations, 144 breaks, 551 bursts and 52 debris pieces a second; at most 1,311 particles and 369
  debris pieces alive. Frame work 2.33 -> 2.20 ms on average, 95th percentile 4.1 -> 3.9 ms; the worst frames are now only the
  first ones (warming up). No object was removed and every one still pays its points.

**Opening, Battle Royale** (`BRI`, `briStart`, `briStep`, `briEv`, `briCam`, `#brIntro`)
- About 4 seconds: the camera circles high over the real town (the live game, not a picture) under "BATTLE ROYALE" (purple and gold,
  thick outlines) and "16 COMPETITORS · 3 LIVES · LAST ONE STANDING WINS", swoops down to your start, then 3, 2, 1, SMASH!. The
  zone, the match clock, movement, attacks and abilities all wait for SMASH!, so the opening takes no match time. With reduced
  motion switched on in the phone's settings, there is no flyover.
- In a party the host's start signal carries the opening's length, so every screen runs it from the same moment; measured with
  three browsers here: SMASH! landed within 68 ms of each other, and nobody moved and the zone clock stayed at 0 before it.

**Late fights** (`PRING`, `TELX`, `rivFade`, `brPips`, tag spacing in `updateOverlay`)
- A pink ring on the ground under your character, drawn over everything.
- Warning circles show through buildings and characters (an outline where they are hidden).
- A rival standing between the camera and you fades to 30%.
- Rivals' name tags show their lives as three dots; tags that would overlap move up a little, or fade.
- The particle limits keep fights readable; the zone wall and the next circle stay visible.

**Parties**
- As before, the host's game runs the match for everyone: the zone (stages, holds, timings), growth, destruction, lives and
  eliminations are decided there and sent to the guests (the zone with every update), and guests only show them, so a guest cannot
  change the zone. The party server on Render passes messages between players and does not run the game; the host's game is the
  one authority (it acts as the match server). A zone decided on the server itself would need the match code moved to the server
  (a much larger change, and an always-on server plan); not done.
- Crumbled objects reach the guests as crumbles (light effects). Camera and the late-fight aids are each player's own.

**Not tested here:** an iPhone. When this build was made, WebKit (Safari's engine) was not available in this work environment, so
the numbers above come from Chromium drawing in software. WebKit was measured later with the Solo and Multiplayer update (its
section has the figures). The owner plays a full Battle Royale in the test copy on an iPhone, ideally also in a party.

## Combat (build 2026-12-11c; free movement after a smash since 2026-12-11f)

All timings are in the `CMB` table in `index.html` (search "const CMB").
- **Attack:** a circle is locked on the ground just in front (blue for your own attacks, red for everyone else's; its radius is the real
  reach and grows with size). The attacker is rooted, leans back and raises its head while the circle fills (0.6 s), then the head
  comes down with a shockwave (impact 0.15 s). From that moment the attacker moves freely again, hit or miss: full speed, Dodge,
  abilities and smashing things all work at once (the head comes back up as it runs). Only a new Attack waits: 0.25 s after a hit
  plus the 2 s cooldown (about 3 s from one attack to the next), and after a miss the dazed second plus the 2 s cooldown.
- **Outcomes:** a rival that is smaller, or at most about 10% bigger (the attacker is at least 90% of its size), is squished; a bigger
  rival is staggered and knocked back (breaking off its own wind-up); an attack that hits nobody misses: the attacker is dazed for
  1 s under golden stars. Dazed does not freeze, stun or slow it (it runs, dodges, uses abilities and smashes things as usual); the
  only difference is that anyone may squish it then, whatever the sizes. A counter that starts in that second always gets to land
  ("COUNTER SMASH!"). The same rules apply to bots and to party friends (the host runs everyone with the same code).
- **Dodge:** a dash (3 s cooldown) out of the circle avoids the hit; a dash in the last 0.3 s is a PERFECT DODGE (the dash's
  invulnerability covers the hit). A dodge with no direction dashes out of the circle you stand in.
- **Squish:** exactly the original one: flattened for the stun time (Settings, default 5 s), then a moment of protection; the attacker
  scores 40 + 12% of the victim's score (doubled by Double Points) and grows by the same amount; nobody is ever out of a Classic
  match. Battle Royale: a squish costs a life, and only losing all three lives eliminates. (Growth orbs were tried and removed at the
  owner's request.)
- **Bots** play by the same rules and see only what a player sees (the circles), with human-like reaction times (even an expert
  takes about a third of a second to react, never less than a quarter), imperfect dodges and aim. Since 2026-12-11g they are much
  easier (the owner still found the 50/35/12/3 mix too hard at level 4): a field of 15 has 9 casual, 4-5 average and 1-2 skilled
  rivals, and an expert in about one match in three (shares 60/30/8/2; skill ranges casual 0.03-0.15, average 0.16-0.28, skilled
  0.28-0.38, expert 0.4-0.5, all in `BOT_TIERS`). How forgiving they are sits in one table, `BOTK` in `index.html`: an easier pace
  on the stick, attention that drifts off more often, a noisier choice of what to smash next, less eager to chase smaller rivals and
  only a little bolder in the last half-minute, looser aim and a slower commit to an attack, fewer escapes from a warning circle and
  fewer counters, abilities used less well. Never speed, size, growth, scoring or cooldowns. Nothing scales with the player's level
  or record, and nothing helps a player who is behind (or holds back a player who is ahead).
- **Win rates** (simulated, offline Classic on Suburban City, the player driven by the bot brain at a stand-in skill; the same 20
  seeds on 2026-12-11f -> 2026-12-11g, wins of 20 (top 3)): weak phone player (skill 0.12, stick at 85%): 0 -> 9 (6 -> 14);
  beginner 0.3: 8 -> 17 (13 -> 19); average 0.5: 12 -> 19 (19 -> 20); experienced 0.7: 14 -> 19 (18 -> 20). With these settings
  strong players win nearly every match; if that turns out too easy, the expert share and range in `BOT_TIERS` are the first things
  to raise (an expert shows up in about one match in three and then usually finishes in the top 3). Battle Royale, weak phone
  player: 2026-12-11f, 6 matches: no wins, top 3 in 2, average place 7.8 of 16; 2026-12-11g, 12 matches: 2 wins, top 3 in 5,
  average place 6.2. Making bots hunt less as the zone closes was tried and made no measurable difference (the closing zone brings
  everyone together anyway), so it was left out.
- **Tutorial** (7 steps): move, smash, grow, attack (your blue circle), dodge a Big Bot's red circle (slower on the first tries),
  see it dazed under stars after it misses (it sways about, as dazed characters can move, but stays dazed for the lesson) and squash
  it with a counter although it is more than twice your size, abilities, a race. The Big Bot only winds up where you have room to
  dash straight out of its circle: with a building you cannot smash at your back, it first walks round you to a side with room.

## The iPhone crash (found and fixed)

Safari's page process ran out of memory and iOS closed it; after two closures Safari shows "A problem repeatedly occurred".
Measured in real WebKit (WebKitGTK 2.52, the engine Safari uses) at an iPhone Pro Max screen (440x956 at 3x):

| Build | Peak memory of the page process |
|---|---|
| Live game (`8f36247`) | 2.3-2.4 GB |
| Overhaul as first published (`847ca6b`) | 3.2-3.5 GB, killed under a 2.2 GB cap |
| This branch now | 1.83-1.86 GB, lobby and a full 16-player match under the 2.2 GB cap (build 2026-12-11c with the new combat: 1.84 GB) |

Causes, each confirmed by switching it off alone:
1. Hidden screens stayed in Safari's rendering. Every screen was hidden only by transparency, so Safari kept the layers of more than
   30 full-screen screens and ran their animations. The worst were the spinning rays behind the celebration screens, each twice the
   screen size (at 3x, about 130 MB each). The overhaul added screens and rays, which pushed the total past the limit. Removing just
   the rays saved about 1.1 GB. Fix: a hidden screen leaves rendering when its fade-out ends, and its animations stop. Screens that
   start hidden are marked in the page, so they are never drawn. The rays are now sized to just cover the screen.
2. Character pictures were made by resizing the full-screen 3D canvas to 3x and back about 20 times in a row (+380 MB). They are now
   drawn without resizing it.
3. All eight character models were built at start-up in four background workers, all running inside the page process at once. Now
   only the player's character and the four bot models are built at start-up, one at a time, in one worker that closes when idle.
   Other characters are built when a screen shows them; the lobby shows a loading ring while one builds.

## Done
- [x] Git checkpoint before starting
- [x] One-time progress reset (save-data version migration, runs once per device)
- [x] Progression: XP curve, levels, rewards, map unlocks (character mastery removed)
- [x] Bot AI rebalance (fixed skill mixture, no rubber banding, no selectable difficulty)
- [x] Combat: Attack and Dodge for player and bots, HUD buttons
- [x] Battle Royale: 16 players, three lives, shrinking zone, eliminations, spectating, results
- [x] Characters: sharper meshes, real skin materials (gold, chrome, lava, frost, rainbow, toxic, candy, midnight)
- [x] Lobby redesign: crown logo, level panel with next reward and next map, six side tiles, character arrows (locked characters preview with price), five-button bottom bar
- [x] Game Modes screen: illustrated cards with the player's own character rendered per mode, Selected badge, gold glow
- [x] Events: one featured mode per day with a one-time bonus (same for everyone, works offline)
- [x] Interactive first-time tutorial: the first Play press starts it (never on launch); 7 steps in a fenced corner of Maple Hills
      (move, smash, grow, attack, dodge and counter a Big Bot, abilities, a 20-second race); skip goes straight into the selected mode; replay from Settings;
      250 coins on the first completion only; nothing counts toward stats; completion screen with Play First Match / Return to Lobby
- [x] Phones held sideways get a "turn your phone upright" card (the match pauses under it); the game column can no longer scroll
- [x] Tall thin things (lamp posts) fade when they stand between the camera and the player
- [x] Locker: Characters, Skins (grouped under their character), Smash FX, Trails, Emotes; rarity colours; owned / equipped / locked states with unlock requirements
- [x] Item detail view: large 3D character on a stage you can spin, idle animation, emote / trail / smash-effect previews, Equip / Buy buttons, next / previous
- [x] Shop: Featured (with daily picks), Characters, Skins, Smash FX, Trails, Emotes, Profile (icons, frames, banners, titles), Bundles that list every item;
      coins only, prices in one table, no duplicate purchases, owned items marked, confirmation dialog and an "Unlocked!" celebration
- [x] Movement trails drawn behind players in matches (bots wear some too); profile frames and banners shown on the lobby avatar, Profile, Stats and the map pin
- [x] Fix: hidden in-game buttons no longer catch taps meant for lobby buttons; the smash emote's impact no longer gets skipped at low frame rates
- [x] Supporting screens restyled with a shared header and background (profile, stats, missions, achievements, rewards, maps, abilities)
- [x] Settings rebuilt with switches, including a sound-effects option
- [x] Results: placement, rewards, achievement progress, personal records; the pause menu is a card with sound and vibration switches
- [x] Stats: wins per mode, combat numbers, level and XP, best-in-one-match records
- [x] World builds are identical on every device and every rebuild (needed so a party shares one world)
- [x] Party server (`server/`): private rooms, six-digit codes that expire when the room closes, host and kick, leave, reconnect grace,
      rate limits, room-code validation, version check. `cd server && npm test`: 47 checks pass. Deploy steps: `server/README.md`
- [x] Party screens in the game: Party hub (as in the reference), Join with six code boxes and paste, Waiting Room (code with copy
      and share, players with level and character, host crown, kick, mode and map pickers that only offer the host's unlocked maps,
      how many bots will fill the 16 places, Start Match)
- [x] Party match code (host runs the match; guests send their controls, see their own moves at once and everyone else smoothly
      about a tenth of a second behind; destruction shared by object number; abilities, combat, Battle Royale, scores, results each
      player records for themselves, Back to Party). Tested between two browsers on the local party server (tests/ptmatch.js,
      ptmatch2.js, ptperf8.js); not yet tested on two real phones over the internet
- [x] Connected to the owner's Render server (build 2026-12-11e). While a sleeping server wakes up, the Party screen says "Waking up the
      party server…" after 4 seconds and opens the room as soon as it answers; after about 75 seconds without an answer it says it can't
      reach the server. The connecting overlay is now in front of the Join screen too (it was hidden behind it, with its Cancel button)
      (tests/ptoffline.js)

## Remaining
1. The owner tries build 2026-12-13a on an iPhone: Solo, Multiplayer, Worlds, Stats, music and sound, and a full Battle Royale.
   It is live now. If something is wrong, the restore point in CHECKPOINT.md brings back 2026-12-11g, and saves stay safe both
   ways.
2. The owner tries a party on two phones (Host on one, Join with the code on the other); parties are live since 2026-12-11g but
   have only been tested between two browsers here.

## Known limits of the party design (to explain to players)
- The host's game runs the match, so the host must keep the game open and in front. If the host's app goes to the background, the
  match waits for everyone until they come back (guests see "Waiting for the host…"). If the host's connection is gone for more
  than about 25 seconds, the party closes.
- Up to 8 people per party; bots fill the rest of the 16 places. No public matchmaking, chat or voice.

## How to resume
- The game is one file, `index.html`. The party code sits in two sections near the end of the script: search for
  "parties: private rooms with friends" and "party matches: one simulation". The shared party state (`NET`) is declared at the top
  of the script.
- Audio: the manager is the section "audio" of the script (search `const AUD=`); the files are in `audio/` (sprites of short
  clips with a .json list of where each clip starts; the music .json files say where the loop is and how loud it plays). Change `AUD.q` whenever a file in
  `audio/` changes, so phones fetch the new one.
- Tests and how to run them: `tests/README.md`. Party server: `server/README.md`.
