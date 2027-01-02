# The sounds of things breaking

"Change the destroy sound effects" (24 December 2026). The sounds before were synthesised, and a public sound recogniser (YAMNet) mostly called them "music" or "sound effect". The new
ones are layered from real recordings; it now calls them breaking, crack, shatter, glass, splinter, crushing, plop, boom.

**Every item its own sound** (27 December 2026). What a thing sounds like used to follow the colour tag of its model (a sugar cube was "chocolate"), and every bigger thing in Candy Kingdom and
Toybox Town began with the crash of a house. Now `items.py` sorts all 544 items by what they *are*, by name and by hand (`python3 tools/sounds/items.py` prints the list,
`python3 tools/sounds/items.py index.html` writes it into the game as `SNDK`), into: chocolate, hard candy, gummy, wafer, cake, floss, fizz; bricks, wooden blocks, plastic, plush, rubber, wax,
tin, marbles, cardboard; cloth, straw, water. Each has several small versions and big ones (`chocb`...), then sweets (`crain`) or toys (`brain`) raining down. A `+` adds a little extra: coins from a
bank, a bicycle's bell, plates from a cafe.

**Footsteps**: `s_hard s_grass s_sugar s_choc s_foam s_wood s_wool s_paper` (four each) by the ground under the player (`gndKind`), and `stepb`, the weight, louder with size (`footStep`).

`smash.py` builds them: `HS_SND=<folder> python3 tools/sounds/smash.py <out folder>` (numpy, scipy, ffmpeg; about 25 seconds). It writes `smash.mp3/.json` (100 clips: small things,
people, wood, metal, cars, glass, leaves, stone, brick, concrete, houses, towers, rubble, paper, plastic, coins, footsteps...), `candy.mp3/.json` (39 clips, Candy Kingdom) and `toys.mp3/.json` (42 clips, Toybox Town); only the world's own file is loaded. Copy all three pairs to `audio/` and raise `AUD.q`
in `index.html`. `HS_SND` is the folder `public/sounds` of the npm package `game-sound-effects` 0.2.5 (`npm pack game-sound-effects@0.2.5`): recordings by Kenney, OpenGameArt and Freesound
authors, all CC0. They are not kept in this repository.

How one is put together: the hit, the thing giving way, a low push that grows with its size, and its own bits coming down after it. The table at the end of the script says for every kind how
many versions there are, how loud it is on a phone's speaker, how long, and how much deeper than a phone can play it may be. Which sound a smash plays is decided in the game (`SMP`, `smMix`).

`audio/sfx.mp3` holds only the match and menu sounds now (synthesised, as before).

`wild.py` builds the voices of Dino Island's animals (`audio/wild.mp3/.json`, 14 clips) from roars, birds and a frog of the same package. The file is loaded only with the island.
