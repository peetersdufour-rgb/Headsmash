# Restore points

| Checkpoint | Commit | What it is |
|---|---|---|
| Before the gameplay, multiplayer and visual overhaul | `8f36247` | The working game as it was live on 10 December 2026 (progression system, World Map, Suburban City update, level-based rivals) |
| Live build 2026-12-11g, before the Solo and Multiplayer update | `f2245d2` (on `main`) | The live game from 11 December 2026: new combat, free movement after a smash, much easier bots, parties on the owner's server |

To bring a checkpoint back as the live game (GitHub Pages serves `main`):

```
git checkout main
git checkout 8f36247 -- index.html
git commit -m "Restore the game from checkpoint 8f36247"
git push origin main
```

Player saves live in each browser, so restoring the page does not touch anyone's progress.
