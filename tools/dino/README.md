# Dino Island (map 4: the full island on the test copy; not in the game for players)

Ten models made to agree on the look, plus fern, rock and grass for the scene. The owner wants: a wild island with almost no buildings, volcanoes and mountains, big dinosaurs, many different animals and plants, few repeats. The first round (toy look, `models.py` in the history) was "too bright" and "too childish"; this second one has real bodies, small eyes, scales, dark natural colours and a sunset. The owner: "Yes this is good". Next came the test area below, to judge the look and the speed on a phone before the other 290 or so models are made.

- `sculpt.py`: the sculpting kit (numpy, scipy, scikit-image, fast-simplification). `wild.py`: the models and their height in the game (`MODELS`).
- `python3 skins.py <out>` draws the surfaces (scales, bark, rock, leaf, horn); `python3 make.py <out> [quality 0.2..1] [ids]` builds the models (`FINE=2.2`: how light the paint edges are). They have 11,000 to 43,000 triangles now; the game needs much lighter ones (the other worlds: about 1,200 to 1,900 for a usual thing, 7,000 to 18,000 for the largest) and one surface picture for all.
- `node studio.js <out> <picture.png> <width> <height> '<view>'` takes pictures; `scene.js` is the scene at sunset (`{"scene":1}`); `sheet.py` puts names on a sheet.

## The full island (maps/dinotest)

- The 227 models: `wild.py`, `things.py` and the other model files. `python3 light.py <out> near|far [ids]` builds the light versions (`HI`: models that get more triangles; run the ids in four parallel parts).
- `MAP=map.png python3 pack.py <folder with near/ and far/> <folder of skins.py> <out>` lays the island out and writes the pack (15 s); copy the result to `maps/dinotest/` and raise `rev` in the game's `mapAdd` for `dino`.
  `KITS` says what each model is, its Smash Power tiers and its areas; `HA`, `REP`, `DEN` how much of each tier; `TIT`/`TIW` the giants (the same models, 26 to 120 m tall) and the ones that walk; mountains, camp, temple, plane, docks and bridges are placed by hand; `ribbon` makes rivers and lava streams.
- In the game (`index.html`): look `dino`. `dinoMat` (what a colour is made of stands in the metal channel; surfaces from `surface.webp`), `DPAL` (256 colours in a picture), `dnPart` (all sizes of a model are drawn together), `dnMove` (walkers), `dnMini` (minimap), `DNS`/`dnSkyStep` (eruption, pterosaurs), `ISB.dino` (the 3D world icon).
- Part of the test copy (`DNT`, the owner: "just stick to the same test site"): open from the start, chosen once at the first start. Never on the live address; not in Multiplayer (`mpLive`: only a Solo layout).
- Test: `PART=1..3 node tests/dinotest.js` (needs the local site under /test/ with maps/).

`LG` in `pack.py` gives every animal that stands about its hips, its free leg, where its front legs begin, its voice and how it goes (on legs, hopping, creeping, waddling); the game makes it stroll around its spot (`dnLive`).
