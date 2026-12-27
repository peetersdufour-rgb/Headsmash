# New characters (not in the game yet)

79 characters and 40 rare versions, sculpted with the game's own character builder (`FIGFACTORY` in `index.html`), extended with materials (metal, felt, vinyl), light effects and reusable parts.

**The look: collectible toys.** Soft chunky shapes, one family of big shiny black eyes, a small simple mouth or none, mitten hands, round shoes, two or three strong colours and one funny extra each (often a small animal friend). No detailed eyeballs, no rows of single teeth, no fingers, ears or wrinkles: that looked too real for the game. No weapons: everyone smashes with the head.

## Files

- `kit.js`: the parts. Toy parts: `pop` (head), `toy` (eyes), `brw`, `grin`, `blush`, `bean` (body), `nub`, `mitt`, `stub`, `shoe`. Extras: `coat`, `cape`, `tbelt`, `petals`, `gem` with `facet` (cut stone), `shd` (crystal stick), `puffs`, `tube`, `ORBS` (planet and stars).
- `g_*.js`: the characters. One `MK('id','Name',head,body)` each, separated by an empty line.
- `RARE('id','Name','base',{colour:newColour},{rep,ex})`: a rare version made from a normal character. The keys are the colours exactly as written in the source; `rep` swaps pieces of the source, `ex` adds something to the head (flames, planets).
- `FX(colour,fx,own light,fy)`: effects. `fx` 1 galaxy, -1 lava; `fy` 1 rainbow chrome, -1 ice and crystal; both 1 hologram.
- `toymat.js`: the one material that draws all of this, the same for the pictures and for the game.
- `mosh.js`: the first version of Mosh the ram (older look, kept for reference; the current one is in `g_l.js`).

## Building and pictures

- `node build.js 1 pirate shark` (or a file name such as `g_a`) builds into `geo/`; a larger first number is a quicker, rougher build.
- `look.sh 1.5 pirate`: quick look from three sides (`COL=4 V=ab` for many characters at once).
- `final.sh out.png ids…`: full quality plus a sheet with names (`RARE=1` gold frames, `NOBUILD=1` pictures only).
- `all.py out.jpg "All characters" ids… -- "*Rare versions" ids…`: everything in one picture.
- `node lint.js pirate`: looks for places that make holes.
- Needs Playwright, `three.min.js` (r128) next to `studio.html` and a font (`FONT=/path/font.ttf`).

## Into the game

All 119 are in the game since build 2026-12-25c, the crew (`g_m.js`: philo, thewiz, drool, theelf, giggle) since 2026-12-27a. For a new one:

1. `CUT=1 node build.js 1 <id>` (fine model into `geoc/`), then `cd pack && node make.js <id>`: `files/<id>.f.bin.gz` (full, 12,000 to 30,000 triangles) and `.l.bin.gz` (light, about 6,500).
   `cmp.js` puts both next to the original. Copy the two files to `assets/chars/` (the robot's id here is `robonew`, in the game `robot`).
2. A row in `CHARS` in `index.html` (`id:Name` in the list of its rarity), and in `WHSET` or `PACKL` if it belongs on a theme wheel or in a pack.
3. The picture `out/f_<id>.png` (`final.sh`), then `python3 cards.py ../../index.html out <cards folder> ../../assets/ui/heads.webp` and `python3 merge.py <old cards.bin> <old cards.json> <cards folder> - ../../assets/ui/cards`.
   Raise `UIQ` (cards, portraits) and `CHQ` (models) in `index.html` when files change.
4. `tests/chtest.js` opens every character, `tests/whtest.js` counts the chances again.

## The glow (made, not used in the game yet)

`auras.json` names versions of the crew that are the same character with a glow around and on it. `aura.py` makes the soft skin around a figure, `pack/aurapack.js`
packs it (`pack/aura/<id>.a.bin.gz`), `auramat.js` is the light. The game knows how to show it: `GLOW` in `index.html` (`{id:[base id, colour, second colour]}`), a row
in `CHARS`, and the skins copied to `assets/chars/`. The owner is still deciding about the rare versions.

`figfactory.js` is the sculpting library the game itself used until build 2026-12-25b. `pack/robogrin.f.bin.gz` (`pack/one.js`) is the giant of the app cover and the start picture.
