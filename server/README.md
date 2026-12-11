# Head Smash party server

Private parties for Head Smash: a player hosts a room, gets a six-digit code, friends join with that code,
and the host starts a match with bots filling the empty places (16 competitors in total, up to 8 of them real players).

The game itself stays a single `index.html` on GitHub Pages. GitHub Pages can only serve files, so parties
need this small Node.js server running somewhere that supports WebSockets. It needs no database, no
accounts and no secrets: rooms live in memory and disappear when they close.

## What the server does

- Opens rooms with a unique six-digit code; a closed code answers "expired" for 30 minutes and is not reused in that time.
- Keeps the member list (name, character, level, badges), marks the host, and allows up to 8 real players per room.
- Only the host can change the mode and map, remove a guest, start a match and report its end.
- Refuses joins with a clear reason: invalid code, not found, expired, full, match already started,
  or a different game version than the host's (both players then reload the game).
- During a match it passes each guest's controls to the host and the host's match updates to the guests,
  and refuses anything a role may not send (a guest cannot send match updates, for example).
- Phones drop connections: a guest keeps their place for 30 seconds and the host for 25 seconds, and comes back
  with a private resume token. If the host does not come back, the room closes and the guests are told.
- Limits: per-address limits on opening rooms and on join attempts (so codes cannot be guessed),
  per-connection message rates, a 64 KB message cap, at most 24 connections per address, origin checks.
- Expiry: a waiting room with no activity closes after 45 minutes; no room lives longer than 6 hours.

### Who decides what in a match

The host's game runs the match: every guest plays in that one simulation. Guests send only their stick
and button presses; the host's game checks every attack, dodge and ability against its own cooldowns
and rules before it happens, works out destruction, scores, growth, eliminations, the Battle Royale zone
and lives, runs the bots, and sends the results of all of that to the guests. Objects in the world have the same id on every
device, so a building that falls on the host's screen falls on everyone's, and it can only be scored once.

Because the host's device runs the match, a match ends for everyone if the host closes the game or leaves the
app for longer than the reconnect window.

## Run it on your computer

```
cd server
npm install
npm start          # listens on port 8787
npm test           # end-to-end checks with real WebSocket clients
```

Then open the game with the server address added once (the game remembers it on that device):

```
http://localhost:8765/index.html?party=ws://localhost:8787/party
```

(Serve the game folder with any static server on port 8765, for example `python3 -m http.server 8765`.)

## Put it online for free (Render)

Render's free web service plan supports WebSockets and needs no payment details for the free plan at the time of
writing. A free service goes to sleep after about 15 minutes without visitors; the first party after that
takes up to a minute to wake it up (the Party screen shows "Waking up the party server..." meanwhile).

1. Sign in at https://render.com with your GitHub account.
2. Choose **New > Blueprint**, pick the `Headsmash` repository and confirm. Render reads `render.yaml`
   at the top of the repository and creates the `headsmash-party` web service from the `server` folder on the
   free plan. (Or choose **New > Web Service**, pick the repository, set Root Directory `server`,
   Build Command `npm ci`, Start Command `npm start`, Instance Type Free.)
3. When it is live, open `https://<your-service>.onrender.com/health` in a browser. It should show `{"ok":true,...}`.
4. Connect the game. This is already done for the owner's service: `index.html` contains

   ```
   const PARTY_URL='wss://headsmash-party.onrender.com/party';
   ```

   If the server ever moves (another service name, another host or a custom domain), put its address in that line,
   with `wss://` and `/party`, and add the game's address to `ALLOWED_ORIGINS` if the game moves too.

   New builds go to the test copy at `https://peetersdufour-rgb.github.io/Headsmash/test/` first, so parties can be
   tried on phones before every player gets them. The server accepts both the test copy and the live game (same site).

   On your own computer you can also try a server without changing any file: serve the game folder on port 8765
   and open `http://localhost:8765/index.html?party=wss://<your-service>.onrender.com/party`. The game accepts a
   `?party=` address only when it runs on `localhost`, never on the published site, so nobody can send players a link
   that points their game at a different server.

### Settings (environment variables)

| Name | Default | What it does |
| --- | --- | --- |
| `PORT` | `8787` | Port to listen on (Render sets this for you). |
| `ALLOWED_ORIGINS` | the GitHub Pages site, `localhost:8765`, `capacitor://localhost`, `ionic://localhost` | Comma-separated pages that may connect. `*` allows any. |
| `ALLOW_NO_ORIGIN` | off | `1` lets clients without an Origin header connect (some native wrappers and tools). |
| `TRUST_PROXY` | `1` | Number of proxies in front of the server, used to find each visitor's address for the limits. `0` when nothing is in front. |
| `CLIENT_IP_HEADER` | `cf-connecting-ip` on Render, otherwise none | A header the hosting platform itself sets to the visitor's address. When a request has it, the limits use it instead of counting proxies. Set it only for a header the platform overwrites, because a visitor can send any header. `/health` shows which one was used (`"ip":"header"`, `"forwarded"` or `"socket"`), never the address. |
| `MAX_ROOMS` | `1000` | Rooms open at the same time. |

If the game moves to another address (a custom domain, or an iOS app built with Capacitor), add that origin
to `ALLOWED_ORIGINS`.

## Messages (protocol version 1)

All messages are JSON objects with a `t` field.

| From | `t` | Meaning |
| --- | --- | --- |
| player | `host` | open a room: `{v, b, me, cfg}` (v protocol version, b game build, me profile) |
| player | `join` | join with `{v, b, code, me}` |
| player | `resume` | come back after a dropped connection: `{code, pid, tok}` |
| player | `me` | change your character or name shown in the room |
| host | `cfg` | `{cfg: {mode, map}}` while waiting |
| host | `kick` | `{pid}` |
| player | `leave` | leave the room (the host leaving closes it) |
| host | `start` | `{d}` match setup for the guests |
| guest | `ready` | world built, waiting for the go |
| guest | `in` | controls, passed to the host as `{t:'in', from, d}` |
| host | `g` | match updates, to all guests or `{to: pid}` |
| host | `end` | `{d}` results; the room goes back to waiting |
| player | `ping` | `{c}`, answered with `pong` |
| server | `hi`, `room`, `mem`, `cfg`, `start`, `ready`, `in`, `g`, `end`, `left`, `back`, `kicked`, `closed`, `err`, `bye`, `pong` | |

Error codes in `err.e`: `invalid`, `notfound`, `expired`, `full`, `started`, `version`, `build`, `rate`, `busy`,
`inroom`, `noroom`, `host`, `state`, `gone`.
