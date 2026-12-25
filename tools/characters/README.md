# New characters (not in the game yet)

3D characters sculpted with the game's own character builder (`FIGFACTORY` in `index.html`), extended with materials (metal, felt, vinyl) and reusable parts.

The look: collectible toys. Soft chunky shapes, one family of big shiny black eyes, a small simple mouth or none, mitten hands, round shoes, two or three strong colours and one funny extra each. No detailed eyeballs, no rows of single teeth, no fingers, ears or wrinkles: that looked too real for the game.

- `kit.js` the parts; the toy ones are `pop` (head), `toy` (eyes), `brw`, `grin`, `blush`, `bean`, `nub`, `mitt`, `stub`, `shoe`. `g_*.js` the characters, one `MK('id','Name',head,body)` each. `mosh.js` is Mosh the ram, the first one (older look).
- `node build.js 1 pirate shark` (or a group file name such as `g_a`) builds them into `geo/`; a larger first number is a quicker, rougher build.
- `node shots.js out/sheet.png pirate shark` draws pictures and one sheet with the names. It needs Playwright, `three.min.js` (r128) next to `studio.html`, and a font: `FONT=/path/font.ttf`.
- `look.sh 1.5 pirate` shows a character from three sides; `node lint.js pirate` looks for places that make holes.

Before one of them goes into the game: build a light mesh ahead of time (building in the browser would be slow), then add name, rarity, card picture, accessory fit and tests.
