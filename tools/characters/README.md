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

## Before one of them goes into the game

Build a light mesh ahead of time (building in the browser would be slow), check the speed of the galaxy effect on phones, then add name, rarity, card picture, accessory fit and tests. Test copy first.
