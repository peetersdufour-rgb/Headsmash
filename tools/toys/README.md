# Better toys for Toybox Town

- `kit.py` the parts toys are made of (turned shapes, round boxes, cut-outs, cords, balls, modelled shapes). `Q` sets how fine.
- `toys.py` the toys, one function each; `TOYS` says which model of the map each one replaces.
- `toys2.py` and `toys3.py` the small ones (tiers 1 and 2) and the medium ones (tier 3 and the roller skate).
- `pack.py <assets/toybox>` puts them into `kit.json` and `kit.bin.gz` in the place of the old ones. Maps, tiers and all other models stay as they are. Each toy fits the old footprint, keeps to a number of triangles for its tier and gets a lighter version for far away. At most 128 colours in all.
- After packing raise the version of `toybox` in `index.html` in two places (line 13 and `PACKS`).

Needs numpy, shapely, mapbox_earcut, scikit-image and fast_simplification. Nothing with weapons.
