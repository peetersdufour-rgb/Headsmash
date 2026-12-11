# Head Smash overhaul: progress checklist

Working branch: `claude/friendly-pasteur-lbx5zw`. The live game is GitHub Pages, which serves `main`.
Restore point before the overhaul: commit `8f36247` (see CHECKPOINT.md).

## Where things stand (11 December 2026)

- **Live (root of the site):** build 2026-12-11g, released at the owner's request ("After you finish doing that release the game"):
  the new combat, full movement right after a smash (hit or miss), much easier bots, the Party screen fix, a brighter lobby backdrop
  and a larger lobby character, cleaner combat texts and parties connected to the owner's party server. Progress made on the
  previous live build carries over untouched (no new progress reset; checked by opening a 2026-12-11b save in 2026-12-11g).
- **Test copy:** `https://peetersdufour-rgb.github.io/Headsmash/test/` serves the same build (2026-12-11g). It keeps its own saves,
  shows a TEST badge (tap it for a device report), and if a start ever fails to finish, the next start opens a report saying which
  step it reached and starts with lighter graphics. New work goes there first and reaches the live game only after the owner
  approves it.
- **Parties:** server, screens and match code are built and tested between two browsers. The owner's party server runs on Render
  (`https://headsmash-party.onrender.com`, free plan, sleeps when idle), and from build 2026-12-11e the game connects to it
  (`PARTY_URL` in `index.html`); since 2026-12-11g the live game does too. Checked from here: the server answers
  `/health` and accepts the game's address (github.io) and refuses others. Not checked from here: a real party over the internet,
  because this work environment's network cannot open WebSocket connections; the owner tries it on two phones.
  Server change in the same build: on Render the per-visitor limits now use the visitor address Cloudflare reports (`CF-Connecting-IP`)
  instead of the last proxy in `X-Forwarded-For`, which could have counted many players behind one proxy address as one visitor.
  Render deploys `server/` from `main` by itself; this change went there with the 2026-12-11e test copy, and
  `/health` now shows `"ip":"header"`, so Render does pass each visitor's own address.

## Combat (build 2026-12-11c; free movement after a smash since 2026-12-11f)

All timings are in the `CMB` table in `index.html` (search "const CMB").
- **Attack:** a circle is locked on the ground just in front (blue for your own attacks, red for everyone else's; its radius is the real
  reach and grows with size). The attacker is rooted, leans back and raises its head while the circle fills (0.6 s), then the head
  comes down with a shockwave (impact 0.15 s). From that moment the attacker moves freely again, hit or miss: full speed, Dodge,
  abilities and smashing things all work at once (the head comes back up as it runs). Only a new Attack waits: 0.25 s after a hit
  plus the 2 s cooldown (about 3 s from one attack to the next), and after a miss the dazed second plus the 2 s cooldown.
- **Outcomes:** a rival that is smaller, or at most about 10% bigger (the attacker is at least 90% of its size), is squished; a bigger
  rival is staggered and knocked back (breaking off its own wind-up); an attack that hits nobody misses: the attacker is dazed for
  1 s under golden stars. Dazed does not freeze, stun or slow it (it runs, dodges, uses abilities and smashes things as usual); the
  only difference is that anyone may squish it then, whatever the sizes. A counter that starts in that second always gets to land
  ("COUNTER SMASH!"). The same rules apply to bots and to party friends (the host runs everyone with the same code).
- **Dodge:** a dash (3 s cooldown) out of the circle avoids the hit; a dash in the last 0.3 s is a PERFECT DODGE (the dash's
  invulnerability covers the hit). A dodge with no direction dashes out of the circle you stand in.
- **Squish:** exactly the original one: flattened for the stun time (Settings, default 5 s), then a moment of protection; the attacker
  scores 40 + 12% of the victim's score (doubled by Double Points) and grows by the same amount; nobody is ever out of a Classic
  match. Battle Royale: a squish costs a life, and only losing all three lives eliminates. (Growth orbs were tried and removed at the
  owner's request.)
- **Bots** play by the same rules and see only what a player sees (the circles), with human-like reaction times (even an expert
  takes about a third of a second to react, never less than a quarter), imperfect dodges and aim. Since 2026-12-11g they are much
  easier (the owner still found the 50/35/12/3 mix too hard at level 4): a field of 15 has 9 casual, 4-5 average and 1-2 skilled
  rivals, and an expert in about one match in three (shares 60/30/8/2; skill ranges casual 0.03-0.15, average 0.16-0.28, skilled
  0.28-0.38, expert 0.4-0.5, all in `BOT_TIERS`). How forgiving they are sits in one table, `BOTK` in `index.html`: an easier pace
  on the stick, attention that drifts off more often, a noisier choice of what to smash next, less eager to chase smaller rivals and
  only a little bolder in the last half-minute, looser aim and a slower commit to an attack, fewer escapes from a warning circle and
  fewer counters, abilities used less well. Never speed, size, growth, scoring or cooldowns. Nothing scales with the player's level
  or record, and nothing helps a player who is behind (or holds back a player who is ahead).
- **Win rates** (simulated, offline Classic on Suburban City, the player driven by the bot brain at a stand-in skill; the same 20
  seeds on 2026-12-11f -> 2026-12-11g, wins of 20 (top 3)): weak phone player (skill 0.12, stick at 85%): 0 -> 9 (6 -> 14);
  beginner 0.3: 8 -> 17 (13 -> 19); average 0.5: 12 -> 19 (19 -> 20); experienced 0.7: 14 -> 19 (18 -> 20). With these settings
  strong players win nearly every match; if that turns out too easy, the expert share and range in `BOT_TIERS` are the first things
  to raise (an expert shows up in about one match in three and then usually finishes in the top 3). Battle Royale, weak phone
  player: 2026-12-11f, 6 matches: no wins, top 3 in 2, average place 7.8 of 16; 2026-12-11g, 12 matches: 2 wins, top 3 in 5,
  average place 6.2. Making bots hunt less as the zone closes was tried and made no measurable difference (the closing zone brings
  everyone together anyway), so it was left out.
- **Tutorial** (7 steps): move, smash, grow, attack (your blue circle), dodge a Big Bot's red circle (slower on the first tries),
  see it dazed under stars after it misses (it sways about, as dazed characters can move, but stays dazed for the lesson) and squash
  it with a counter although it is more than twice your size, abilities, a race. The Big Bot only winds up where you have room to
  dash straight out of its circle: with a building you cannot smash at your back, it first walks round you to a side with room.

## The iPhone crash (found and fixed)

Safari's page process ran out of memory and iOS closed it; after two closures Safari shows "A problem repeatedly occurred".
Measured in real WebKit (WebKitGTK 2.52, the engine Safari uses) at an iPhone Pro Max screen (440x956 at 3x):

| Build | Peak memory of the page process |
|---|---|
| Live game (`8f36247`) | 2.3-2.4 GB |
| Overhaul as first published (`847ca6b`) | 3.2-3.5 GB, killed under a 2.2 GB cap |
| This branch now | 1.83-1.86 GB, lobby and a full 16-player match under the 2.2 GB cap (build 2026-12-11c with the new combat: 1.84 GB) |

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
      (move, smash, grow, attack, dodge and counter a Big Bot, abilities, a 20-second race); skip goes straight into the selected mode; replay from Settings;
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
      player records for themselves, Back to Party). Tested between two browsers on the local party server (tests/ptmatch.js,
      ptmatch2.js, ptperf8.js); not yet tested on two real phones over the internet
- [x] Connected to the owner's Render server (build 2026-12-11e). While a sleeping server wakes up, the Party screen says "Waking up the
      party server…" after 4 seconds and opens the room as soon as it answers; after about 75 seconds without an answer it says it can't
      reach the server. The connecting overlay is now in front of the Join screen too (it was hidden behind it, with its Cancel button)
      (tests/ptoffline.js)

## Remaining
1. The owner tries a party on two phones (Host on one, Join with the code on the other); parties are live since 2026-12-11g but
   have only been tested between two browsers here.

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
