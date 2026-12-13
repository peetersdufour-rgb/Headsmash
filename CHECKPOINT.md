# Restore points

| Checkpoint | Commit | What it is |
|---|---|---|
| Before the gameplay, multiplayer and visual overhaul | `8f36247` | The working game as it was live on 10 December 2026 (progression system, World Map, Suburban City update, level-based rivals) |
| Live build 2026-12-11g, before the Solo and Multiplayer update | `f2245d2` (on `main`) | The live game from 11 December 2026: new combat, free movement after a smash, much easier bots, parties on the owner's server |

To bring a checkpoint back as the live game (GitHub Pages serves `main`), put its commit in place of `f2245d2`:

```
git checkout main
git checkout f2245d2 -- index.html
git commit -m "Restore the game from checkpoint f2245d2"
git push origin main
```

Player saves live in each browser, so restoring the page does not touch anyone's progress.

- Going back to `f2245d2` after 2026-12-13a is safe both ways (`tests/rbtest.js`).
  - 2026-12-11g reads the upgraded saves with every bit of progress, and leaves the World Points in them.
  - Coming forward again loses nothing.
- The `audio/` folder can stay where it is: 2026-12-11g does not use it.
