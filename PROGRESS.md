# Head Smash overhaul: progress checklist

Working branch: `claude/friendly-pasteur-lbx5zw`. Restore point before the overhaul: commit `8f36247` (see CHECKPOINT.md).

## Done
- [x] Git checkpoint before starting
- [x] One-time progress reset (save-data version migration, runs once per device)
- [x] Progression: XP curve, levels, rewards, map unlocks (character mastery removed)
- [x] Bot AI rebalance (fixed skill mixture, no rubber banding, no selectable difficulty)
- [x] Combat: Attack and Dodge for player and bots, HUD buttons
- [x] Battle Royale: 16 players, three lives, shrinking zone, eliminations, spectating, results
- [x] Characters: sharper meshes, real skin materials (gold, chrome, lava, frost, rainbow, toxic, candy, midnight)
- [x] Lobby redesign: crown logo, level panel with next reward and next map, six side tiles, character arrows (locked characters preview with price), five-button bottom bar
- [x] Game Modes screen: illustrated cards with the player's own character rendered per mode, Selected badge, gold glow
- [x] Events: one featured mode per day with a one-time bonus (same for everyone, works offline)
- [x] Interactive first-time tutorial: the first Play press starts it (never on launch); 7 steps in a fenced corner of Maple Hills
      (move, smash, grow, attack, dodge, abilities, a 20-second race); skip goes straight into the selected mode; replay from Settings;
      250 coins on the first completion only; nothing counts toward stats; completion screen with Play First Match / Return to Lobby
- [x] Phones held sideways get a "turn your phone upright" card (the match pauses under it); the game column can no longer scroll
- [x] Tall thin things (lamp posts) fade when they stand between the camera and the player

## In progress / remaining
- [ ] Private multiplayer parties: room server, 6-digit codes, waiting room, host-run matches, sync, deploy notes
- [ ] Locker: categories, detail preview, rarity colours
- [ ] Shop: cosmetics by category, bundles, coins only, previews
- [ ] Restyle supporting screens (profile, stats, missions, achievements, rewards, maps, settings, abilities, pause, results)
- [ ] Results: placement, rewards, records, Play Again / Return to Lobby (party returns to waiting room)
- [ ] New stats (Classic wins, BR wins, top-three finishes, attacks, dodges, favourites)
- [ ] Performance pass, full test run, publish, handover notes

## Test scripts (local, in the session scratchpad; not part of the game)
- tuttest.js: tutorial flow, rewards, skip, replay, leaving, idle steps never advance, race bonus time (48 checks)
- tutlayout.js: tutorial card never covers HUD controls at 5 screen sizes; goal visible; sideways-phone card
- tuthuman.js: human-paced playthroughs (reads each card, wobbly steering, one missed dodge): 48-60 s
