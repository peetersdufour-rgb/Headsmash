# Dino Island (map 4, not in the game yet)

Ten models made to agree on the look, plus fern, rock and grass for the scene. The owner wants: a wild island with almost no buildings, volcanoes and mountains, big dinosaurs, many different animals and plants, few repeats. The first round (toy look, `models.py` in the history) was "too bright" and "too childish"; this second one has real bodies, small eyes, scales, dark natural colours and a sunset. Waiting for the owner's word on it.

- `sculpt.py`: the sculpting kit (numpy, scipy, scikit-image, fast-simplification). `wild.py`: the models and their height in the game (`MODELS`).
- `python3 skins.py <out>` draws the surfaces (scales, bark, rock, leaf, horn); `python3 make.py <out> [quality 0.2..1] [ids]` builds the models (`FINE=2.2`: how light the paint edges are). They have 11,000 to 43,000 triangles now; the game needs much lighter ones (the other worlds: about 1,200 to 1,900 for a usual thing, 7,000 to 18,000 for the largest) and one surface picture for all.
- `node studio.js <out> <picture.png> <width> <height> '<view>'` takes pictures; `scene.js` is the scene at sunset (`{"scene":1}`); `sheet.py` puts names on a sheet.
