# New characters (not in the game yet)

3D characters sculpted with the game's own character builder (`FIGFACTORY` in `index.html`), extended with materials (metal, cloth, skin), painted edge light and reusable parts.

- `kit.js` the parts: faces, hair, hands, boots, clothes. `g_*.js` the characters, one `MK('id','Name',head,body)` each. `mosh.js` is Mosh the ram, the first one.
- `node build.js 1 pirate shark` (or a group file name such as `g_a`) builds them into `geo/`; a larger first number is a quicker, rougher build.
- `node shots.js out/sheet.png pirate shark` draws pictures and one sheet with the names. It needs Playwright, `three.min.js` (r128) next to `studio.html`, and a font: `FONT=/path/font.ttf`.
- `look.sh 1.5 pirate` shows a character from three sides.

Before one of them goes into the game: build a light mesh ahead of time (building in the browser would be slow), then add name, rarity, card picture, accessory fit and tests.
