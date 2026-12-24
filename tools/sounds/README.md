# The sounds of things breaking

"Change the destroy sound effects" (24 December 2026). The sounds before were synthesised, and a public sound recogniser (YAMNet) mostly called them "music" or "sound effect". The new
ones are layered from real recordings; it now calls them breaking, crack, shatter, glass, splinter, crushing, plop, boom.

`smash.py` builds them: `HS_SND=<folder> python3 tools/sounds/smash.py <out folder>` (numpy, scipy, ffmpeg; about 10 seconds). It writes `smash.mp3/.json` (17 kinds, 49 clips: small things,
people, wood, metal, cars, glass, leaves, stone, brick, concrete, houses, towers, rubble...) and `candy.mp3/.json` (6 kinds, 16 clips, for Candy Kingdom); copy both pairs to `audio/` and raise `AUD.q`
in `index.html`. `HS_SND` is the folder `public/sounds` of the npm package `game-sound-effects` 0.2.5 (`npm pack game-sound-effects@0.2.5`): recordings by Kenney, OpenGameArt and Freesound
authors, all CC0. They are not kept in this repository.

How one is put together: the hit, the thing giving way, a low push that grows with its size, and its own bits coming down after it. The table at the end of the script says for every kind how
many versions there are, how loud it is on a phone's speaker, how long, and how much deeper than a phone can play it may be. Which sound a smash plays is decided in the game (`SMP`, `smMix`).

`audio/sfx.mp3` holds only the match and menu sounds now (synthesised, as before).
