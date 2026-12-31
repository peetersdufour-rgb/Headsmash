# Dino Island (map 4, not in the game yet)

The first ten models, made to agree on the look. The owner wants: a wild island with almost no buildings, volcanoes and mountains, big dinosaurs, many different animals and plants, few repeats.

- `sculpt.py`: the sculpting kit (numpy, scikit-image, fast-simplification). `models.py`: the models and their height in the game (`MODELS`).
- `python3 make.py <out> [quality 0.2..1] [ids]` builds them (`FINE=2.2`: how light the paint edges are). Whole models have 7,000 to 26,000 triangles now; lighter versions are needed for the game (the other worlds: about 1,200 to 1,900 for a usual thing, 7,000 to 18,000 for the largest).
- `node studio.js <out> <picture.png> <width> <height> '<view>'` takes pictures; `scene.js` is the scene with the volcano (`{"scene":1}`); `sheet.py` puts names on a sheet.
