# Restore points

| Checkpoint | Commit | What it is |
|---|---|---|
| Before the gameplay, multiplayer and visual overhaul | `8f36247` | The working game as it was live on 10 December 2026 (progression system, World Map, Suburban City update, level-based rivals) |
| Live build 2026-12-11g, before the Solo and Multiplayer update | `f2245d2` (on `main`) | The live game from 11 December 2026: new combat, free movement after a smash, much easier bots, parties on the owner's server |
| Live build 2026-12-13a, before the new Suburban City, the new Solo and the new destruction | `323e021` (on `main`) | The live game from 13 December 2026 to 22 December 2026: Solo with World Points and the World Journey, Classic and Battle Royale against AI opponents, Private Parties, music and the new sound |
| Live build 2026-12-22b, before the interface, collection and reward update | `d5449ef` (on `main`) | The live game from 22 to 23 December 2026: the new Suburban City, five-minute Solo rounds, the Daily Chest, every smash bursting into its own pieces |
| Live build 2026-12-23c, before Candy Kingdom | `9fd4082` (on `main`) | The live game from 23 December 2026: three-minute Solo rounds, the calmer home screen, 41 characters, the three wheels, the new Locker, a screen that fits every phone, the new app cover |

To bring a checkpoint back as the live game (GitHub Pages serves `main`), put its commit in place of `323e021`
(from 2026-12-22b on also bring back `audio/` and `assets/`: `git checkout <commit> -- index.html audio assets`; to go back
from 2026-12-23c also the app cover: `git checkout d5449ef -- index.html audio assets manifest.webmanifest icon-180.png icon-192.png
icon-512.png icon-1024.png`):

```
git checkout main
git checkout 323e021 -- index.html
git commit -m "Restore the game from checkpoint 323e021"
git push origin main
```

Player saves live in each browser, so restoring the page does not touch anyone's progress.

- Going back to `f2245d2` after 2026-12-13a is safe both ways (`tests/rbtest.js`).
  - 2026-12-11g reads the upgraded saves with every bit of progress, and leaves the World Points in them.
  - Coming forward again loses nothing.
- The `audio/` folder can stay where it is: 2026-12-11g does not use it.
- Going back to `d5449ef` (2026-12-22b) after 2026-12-23c: `tests/rbtest.js` with `OLD=live22b.html OLDB=2026-12-22b` passes. The
  old game reads the new saves with levels, coins and characters, and coming forward again loses nothing.
- Going back to `323e021` (2026-12-13a) after 2026-12-22b: `tests/rbtest.js` with `OLD=live13a.html OLDB=2026-12-13a` (see
  PROGRESS.md for the result of the run before the release).
- The `assets/` folder (the Suburban City map packs and the debris pack) can stay where it is: 2026-12-13a does not use it.
- Going back to `9fd4082` (2026-12-23c) after 2026-12-24a or 2026-12-24b needs `index.html` only (`git checkout 9fd4082 -- index.html`): `assets/candy/` and
  `audio/candy.*` are new files the old game does not use. `tests/rbtest.js`: the old game reads the new saves, a player who had
  chosen Candy Kingdom plays in Suburban City there, and coming forward again Candy Kingdom is still open with its progress.
