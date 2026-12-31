# Dino Island (map 4: a small test area on the test copy; not in the game for players)

Ten models made to agree on the look, plus fern, rock and grass for the scene. The owner wants: a wild island with almost no buildings, volcanoes and mountains, big dinosaurs, many different animals and plants, few repeats. The first round (toy look, `models.py` in the history) was "too bright" and "too childish"; this second one has real bodies, small eyes, scales, dark natural colours and a sunset. The owner: "Yes this is good". Next came the test area below, to judge the look and the speed on a phone before the other 290 or so models are made.

- `sculpt.py`: the sculpting kit (numpy, scipy, scikit-image, fast-simplification). `wild.py`: the models and their height in the game (`MODELS`).
- `python3 skins.py <out>` draws the surfaces (scales, bark, rock, leaf, horn); `python3 make.py <out> [quality 0.2..1] [ids]` builds the models (`FINE=2.2`: how light the paint edges are). They have 11,000 to 43,000 triangles now; the game needs much lighter ones (the other worlds: about 1,200 to 1,900 for a usual thing, 7,000 to 18,000 for the largest) and one surface picture for all.
- `node studio.js <out> <picture.png> <width> <height> '<view>'` takes pictures; `scene.js` is the scene at sunset (`{"scene":1}`); `sheet.py` puts names on a sheet.

## The test area (maps/dinotest)

- `python3 light.py <out> near|far [ids]` builds the light versions (near 100 to 6,000 triangles, far about a third; the volcano 10,000: `KT=.3 python3 light.py <out> near volcano`).
- `python3 pack.py <out> <folder of skins.py> ../../maps/dinotest` lays the island out and writes the pack: 31 kinds from 15 models (one model in several sizes shares its numbers: sixth value of a geometry), 2,160 things, 14 walkers, 0.6 MB to download in all.
- In the game (`index.html`): look `dino`. "Dino Island's paint" (`dinoMat`): what a colour is made of stands in the metal channel; skin, bark and rock get their surface from `surface.webp`, laid on from three sides; leaves sway; walkers' legs swing (`wk`). `dnMove` (walkers), `dnMini` (minimap). Loose pieces and sounds are the city's for now.
- Part of the test copy (`DNT`, the owner: "just stick to the same test site"): open from the start, chosen once at the first start. Never on the live address; not in Multiplayer (`mpLive`: only a Solo layout).
- Test: `PART=1..3 node tests/dinotest.js` (needs the local site under /test/ with maps/).
