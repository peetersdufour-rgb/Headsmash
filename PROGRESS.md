# Head Smash overhaul: progress checklist

Working branch: `claude/friendly-pasteur-lbx5zw`. The live game is GitHub Pages, which serves `main`.
Restore point before the overhaul: commit `8f36247` (see CHECKPOINT.md).

## Where things stand (11 December 2026)

- **Live (root of the site):** the previous game (restored from `8f36247`), because the overhaul crashed Safari on an iPhone
  ("A problem repeatedly occurred"). It stays live until the update is approved.
- **Test copy:** `https://peetersdufour-rgb.github.io/Headsmash/test/` serves this branch's game. It keeps its own saves (it copies the
  live progress once, then never touches the live saves), shows a TEST badge (tap it for a device report), and if a start ever fails
  to finish, the next start opens a report saying which step it reached and starts with lighter graphics.
- **Parties:** server, screens and match code are built; switched off on the live site (no party server online yet). Do not set
  `PARTY_URL` before the two-device tests under "Remaining" pass.

## The iPhone crash (found and fixed)

Safari's page process ran out of memory and iOS closed it; after two closures Safari shows "A problem repeatedly occurred".
Measured in real WebKit (WebKitGTK 2.52, the engine Safari uses) at an iPhone Pro Max screen (440x956 at 3x):

| Build | Peak memory of the page process |
|---|---|
| Live game (`8f36247`) | 2.3-2.4 GB |
| Overhaul as first published (`847ca6b`) | 3.2-3.5 GB, killed under a 2.2 GB cap |
| This branch now | 1.83-1.86 GB, lobby and a full 16-player match under the 2.2 GB cap |

Causes, each confirmed by switching it off alone:
1. Hidden screens stayed in Safari's rendering. Every screen was hidden only by transparency, so Safari kept the layers of more than
   30 full-screen screens and ran their animations. The worst were the spinning rays behind the celebration screens, each twice the
   screen size (at 3x, about 130 MB each). The overhaul added screens and rays, which pushed the total past the limit. Removing just
   the rays saved about 1.1 GB. Fix: a hidden screen leaves rendering when its fade-out ends, and its animations stop. Screens that
   start hidden are marked in the page, so they are never drawn. The rays are now sized to just cover the screen.
2. Character pictures were made by resizing the full-screen 3D canvas to 3x and back about 20 times in a row (+380 MB). They are now
   drawn without resizing it.
3. All eight character models were built at start-up in four background workers, all running inside the page process at once. Now
   only the player's character and the four bot models are built at start-up, one at a time, in one worker that closes when idle.
   Other characters are built when a screen shows them; the lobby shows a loading ring while one builds.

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
- [x] Locker: Characters, Skins (grouped under their character), Smash FX, Trails, Emotes; rarity colours; owned / equipped / locked states with unlock requirements
- [x] Item detail view: large 3D character on a stage you can spin, idle animation, emote / trail / smash-effect previews, Equip / Buy buttons, next / previous
- [x] Shop: Featured (with daily picks), Characters, Skins, Smash FX, Trails, Emotes, Profile (icons, frames, banners, titles), Bundles that list every item;
      coins only, prices in one table, no duplicate purchases, owned items marked, confirmation dialog and an "Unlocked!" celebration
- [x] Movement trails drawn behind players in matches (bots wear some too); profile frames and banners shown on the lobby avatar, Profile, Stats and the map pin
- [x] Fix: hidden in-game buttons no longer catch taps meant for lobby buttons; the smash emote's impact no longer gets skipped at low frame rates
- [x] Supporting screens restyled with a shared header and background (profile, stats, missions, achievements, rewards, maps, abilities)
- [x] Settings rebuilt with switches, including a sound-effects option
- [x] Results: placement, rewards, achievement progress, personal records; the pause menu is a card with sound and vibration switches
- [x] Stats: wins per mode, combat numbers, level and XP, best-in-one-match records
- [x] World builds are identical on every device and every rebuild (needed so a party shares one world)
- [x] Party server (`server/`): private rooms, six-digit codes that expire when the room closes, host and kick, leave, reconnect grace,
      rate limits, room-code validation, version check. `cd server && npm test`: 47 checks pass. Deploy steps: `server/README.md`
- [x] Party screens in the game: Party hub (as in the reference), Join with six code boxes and paste, Waiting Room (code with copy
      and share, players with level and character, host crown, kick, mode and map pickers that only offer the host's unlocked maps,
      how many bots will fill the 16 places, Start Match)
- [x] Party match code (host runs the match; guests send their controls, see their own moves at once and everyone else smoothly
      about a tenth of a second behind; destruction shared by object number; abilities, combat, Battle Royale, scores, results each
      player records for themselves, Back to Party). Written and wired in, **not yet tested between two devices**

## Remaining
1. Party screens test (`tests/ptui.js`): it stops at the step that picks Battle Royale in the mode picker
   (`[data-pm="br"]` was not found). Check which id the Battle Royale mode has, fix the test, run it to the end.
2. Two-browser match tests against the local party server: start and countdown; movement and prediction; destruction seen the same on
   both screens; every ability; attack, dodge and squash; Battle Royale lives, zone and eliminations; timer; scores and each player's
   results; Back to Party; a guest leaving mid-match (a bot takes over); the host leaving (the party closes for everyone); reconnecting
   within the grace period; a guest's app going to the background and back; phone-sized screens.
3. Fix what those tests find, and check the host's frame rate with eight players.
4. Put the party server online: a free Render web service as described in `server/README.md` (needs the owner's Render account), then set
   `PARTY_URL` near the top of the parties section in `index.html` to its `wss://…/party` address and publish.
5. Final performance pass and the full test run (see `tests/README.md`), then the handover summary.

## Known limits of the party design (to explain to players)
- The host's game runs the match, so the host must keep the game open and in front. If the host's app goes to the background, the
  match waits for everyone until they come back (guests see "Waiting for the host…"). If the host's connection is gone for more
  than about 25 seconds, the party closes.
- Up to 8 people per party; bots fill the rest of the 16 places. No public matchmaking, chat or voice.

## How to resume
- The game is one file, `index.html`. The party code sits in two sections near the end of the script: search for
  "parties: private rooms with friends" and "party matches: one simulation". The shared party state (`NET`) is declared at the top
  of the script.
- Tests and how to run them: `tests/README.md`. Party server: `server/README.md`.
