'use strict';
/*
  Head Smash party server
  -----------------------
  Private rooms with six-digit codes. The server owns everything about a room: its code, who is in it,
  who the host is, the chosen mode and map, whether a match is running, kicks, leaving, reconnecting
  and expiry. During a match the host's game runs the one simulation everybody plays in; the server
  passes the guests' controls to the host and the host's updates to the guests, and checks that each
  side only sends what its role allows.

  No accounts, no database, no secrets: rooms live in memory and disappear when they close.
  Run:  npm install && npm start            (PORT, ALLOWED_ORIGINS and the limits below come from the environment)
*/
const http = require('http');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');

const PROTO = 1;                                   // bump when the messages below change shape
const PORT = +process.env.PORT || 8787;
const ORIGINS = (process.env.ALLOWED_ORIGINS ||
  'https://peetersdufour-rgb.github.io,http://localhost:8765,http://127.0.0.1:8765,capacitor://localhost,ionic://localhost')
  .split(',').map(s => s.trim()).filter(Boolean);
const ALLOW_ANY_ORIGIN = ORIGINS.includes('*');
const ALLOW_NO_ORIGIN = process.env.ALLOW_NO_ORIGIN === '1';   // native apps / test tools without an Origin header
const PROXY_HOPS = Math.max(0, +(process.env.TRUST_PROXY ?? 1) || 0);   // hosting platforms put the visitor's address in X-Forwarded-For (0: not behind a proxy)
// a header the platform's own front door sets to the visitor's address. Render serves every site through Cloudflare, which writes
// CF-Connecting-IP itself; there X-Forwarded-For also carries the proxies' addresses, so counting hops could group many visitors as one
const IP_HEADER = String(process.env.CLIENT_IP_HEADER ?? (process.env.RENDER ? 'cf-connecting-ip' : '')).trim().toLowerCase();

const LIM = {
  humans: 8,              // real players per room (bots fill the rest of the 16 places)
  rooms: +process.env.MAX_ROOMS || 1000,
  conPerIp: 24,           // open connections from one address (families and schools share one)
  hostPerMin: 12,         // rooms one address may open per minute
  joinPerMin: 40,         // join attempts per minute per address (a wrong code costs two)
  payload: 64 * 1024,     // largest single message
  grace: 30e3,            // a guest whose connection drops keeps their place this long
  hostGrace: 25e3,        // ... and the host this long, before the room closes
  lobbyIdle: 45 * 60e3,   // a waiting room with no activity closes after this
  gameMax: 40 * 60e3,     // a match that never reports its end is wound up after this
  roomMax: 6 * 3600e3,    // no room lives longer than this
  closedKeep: 30 * 60e3,  // a closed code answers "expired" (not "not found") for this long, and is not reused
};

const now = () => Date.now();
const rooms = new Map();        // code -> room
const closed = new Map();       // code -> time it closed
const ipConns = new Map();      // ip -> open connections
const ipHits = new Map();       // ip -> {host:[times], join:[times]}
let nextConn = 1;

/* ---------------- helpers ---------------- */
function send(ws, msg) {
  if (!ws || ws.readyState !== 1) return;
  try { ws.send(typeof msg === 'string' ? msg : JSON.stringify(msg)); } catch (e) { /* the close handler tidies up */ }
}
const cleanText = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff<>]/g, '').trim().slice(0, max);
const cleanId = (v, max) => (typeof v === 'string' && /^[a-z0-9_-]{1,40}$/i.test(v)) ? v.slice(0, max) : '';
const clampInt = (v, a, b, d) => Number.isFinite(+v) ? Math.max(a, Math.min(b, Math.round(+v))) : d;

// what a player shows the room: their name, character and look, level and badges; anything else is dropped
function cleanMe(me) {
  me = me && typeof me === 'object' ? me : {};
  const out = {
    name: cleanText(me.name, 16) || 'Player',
    skin: cleanId(me.skin, 24) || 'robot',
    hue: clampInt(me.hue, 0, 9999, 0),        // a colour variant (0-359) or a finish (1001 and up)
    lvl: clampInt(me.lvl, 1, 999, 1),
    icon: cleanId(me.icon, 24),
    frame: cleanId(me.frame, 24),
    banner: cleanId(me.banner, 24),
    trail: cleanId(me.trail, 24),
    fx: cleanId(me.fx, 24),                     // destruction effect
    busy: me.busy ? 1 : 0,                      // still looking at the last match's results
    title: cleanText(me.title, 28),
    ab: Array.isArray(me.ab) ? me.ab.slice(0, 2).map(a => cleanId(a, 16)).filter(Boolean) : [],
  };
  return out;
}
// the room settings the host picks; the game checks the values against what exists
function cleanCfg(c) {
  c = c && typeof c === 'object' ? c : {};
  return { mode: cleanId(c.mode, 16) || 'classic', map: cleanId(c.map, 16) || 'city' };
}

function newCode() {
  for (let i = 0; i < 200; i++) {
    const c = String(crypto.randomInt(100000, 1000000));
    if (!rooms.has(c) && !closed.has(c)) return c;
  }
  return null;
}
const token = () => crypto.randomBytes(18).toString('base64url');

function hit(ip, kind, cost, perMin) {
  let h = ipHits.get(ip); if (!h) ipHits.set(ip, h = { host: [], join: [] });
  const t = now(), L = h[kind].filter(x => t - x < 60e3);
  for (let i = 0; i < cost; i++) L.push(t);
  h[kind] = L;
  return L.length <= perMin;
}

// token bucket per connection: game traffic and room actions are counted separately
function bucket(rate, burst) { return { rate, burst, n: burst, t: now() }; }
function take(b) {
  const t = now(); b.n = Math.min(b.burst, b.n + (t - b.t) / 1000 * b.rate); b.t = t;
  if (b.n < 1) return false; b.n -= 1; return true;
}

/* ---------------- rooms ---------------- */
function memberView(m) { return { pid: m.pid, me: m.me, host: m.host, on: m.ws ? 1 : 0 }; }
function roomView(r) { return [...r.mem.values()].map(memberView); }
function hostOf(r) { return r.mem.get(r.host); }

function broadcast(r, msg, exceptPid) {
  const s = typeof msg === 'string' ? msg : JSON.stringify(msg);
  for (const m of r.mem.values()) if (m.pid !== exceptPid && m.ws) send(m.ws, s);
}
function sendMembers(r) { broadcast(r, { t: 'mem', host: r.host, mem: roomView(r) }); }
function sendRoom(m, r) {
  send(m.ws, { t: 'room', v: PROTO, code: r.code, you: m.pid, tok: m.tok, host: r.host, st: r.state, cfg: r.cfg, mem: roomView(r), max: LIM.humans });
}

function closeRoom(r, why) {
  if (!rooms.has(r.code)) return;
  rooms.delete(r.code); closed.set(r.code, now());
  for (const m of r.mem.values()) {
    if (m.timer) clearTimeout(m.timer);
    if (m.ws) { send(m.ws, { t: 'closed', why }); const c = m.ws.conn; if (c) c.room = null; }
  }
  r.mem.clear();
  log('room closed', r.code, why, '| rooms', rooms.size);
}

function removeMember(r, m, why) {
  if (!r.mem.has(m.pid)) return;
  if (m.timer) clearTimeout(m.timer);
  r.mem.delete(m.pid);
  if (m.ws && m.ws.conn) m.ws.conn.room = null;
  if (m.host) { closeRoom(r, why === 'dropped' ? 'host-lost' : 'host-left'); return; }
  r.last = now();
  if (r.state === 'game') { const h = hostOf(r); if (h) send(h.ws, { t: 'left', pid: m.pid, why }); }
  sendMembers(r);
}

/* ---------------- messages ---------------- */
function onMessage(ws, raw) {
  const c = ws.conn;
  let msg; try { msg = JSON.parse(raw); } catch (e) { return strike(ws, 2); }
  if (!msg || typeof msg !== 'object' || typeof msg.t !== 'string') return strike(ws, 2);
  const t = msg.t;
  const game = t === 'in' || t === 'g' || t === 'ping' || t === 'ready';
  if (!take(game ? c.gb : c.cb)) { if (!game) send(ws, { t: 'err', e: 'rate' }); return strike(ws, 1); }

  const r = c.room ? rooms.get(c.room.code) : null;
  const m = r ? r.mem.get(c.pid) : null;
  if (r) r.last = now();

  switch (t) {
    case 'ping': send(ws, { t: 'pong', c: msg.c }); return;

    case 'host': {
      if (m) return send(ws, { t: 'err', e: 'inroom' });
      if (msg.v !== PROTO) return send(ws, { t: 'err', e: 'version' });
      if (!hit(c.ip, 'host', 1, LIM.hostPerMin)) return send(ws, { t: 'err', e: 'rate' });
      if (rooms.size >= LIM.rooms) return send(ws, { t: 'err', e: 'busy' });
      const code = newCode(); if (!code) return send(ws, { t: 'err', e: 'busy' });
      const room = { code, host: 'p1', mem: new Map(), state: 'lobby', cfg: cleanCfg(msg.cfg), b: cleanText(msg.b, 40), n: 1, created: now(), last: now(), gameAt: 0 };
      const hm = { pid: 'p1', tok: token(), host: true, me: cleanMe(msg.me), ws, timer: null };
      room.mem.set('p1', hm); rooms.set(code, room); c.room = room; c.pid = 'p1';
      sendRoom(hm, room);
      log('room opened', code, '| rooms', rooms.size);
      return;
    }

    case 'join': {
      if (m) return send(ws, { t: 'err', e: 'inroom' });
      const code = typeof msg.code === 'string' ? msg.code.replace(/\D/g, '') : '';
      const ok = /^\d{6}$/.test(code);
      const room = ok ? rooms.get(code) : null;
      if (!hit(c.ip, 'join', room ? 1 : 2, LIM.joinPerMin)) return send(ws, { t: 'err', e: 'rate' });
      if (!ok) return send(ws, { t: 'err', e: 'invalid' });
      if (!room) return send(ws, { t: 'err', e: closed.has(code) ? 'expired' : 'notfound' });
      if (msg.v !== PROTO) return send(ws, { t: 'err', e: 'version' });
      if (room.b && cleanText(msg.b, 40) !== room.b) return send(ws, { t: 'err', e: 'build' });
      if (room.state !== 'lobby') return send(ws, { t: 'err', e: 'started' });
      if (room.mem.size >= LIM.humans) return send(ws, { t: 'err', e: 'full' });
      const pid = 'p' + (++room.n);
      const gm = { pid, tok: token(), host: false, me: cleanMe(msg.me), ws, timer: null };
      room.mem.set(pid, gm); c.room = room; c.pid = pid; room.last = now();
      sendRoom(gm, room); sendMembers(room);
      return;
    }

    case 'resume': {     // a dropped connection comes back with the token it was given
      if (m) return send(ws, { t: 'err', e: 'inroom' });
      const room = rooms.get(String(msg.code || ''));
      const old = room && room.mem.get(String(msg.pid || ''));
      if (!room || !old || typeof msg.tok !== 'string' || msg.tok.length !== old.tok.length ||
        !crypto.timingSafeEqual(Buffer.from(msg.tok), Buffer.from(old.tok))) return send(ws, { t: 'err', e: room ? 'gone' : (closed.has(String(msg.code || '')) ? 'expired' : 'gone') });
      if (old.ws && old.ws !== ws) { const oc = old.ws.conn; if (oc) oc.room = null; try { old.ws.close(4000, 'replaced'); } catch (e) { } }
      if (old.timer) { clearTimeout(old.timer); old.timer = null; }
      old.ws = ws; c.room = room; c.pid = old.pid; room.last = now();
      sendRoom(old, room); sendMembers(room);
      if (room.state === 'game' && !old.host) { const h = hostOf(room); if (h) send(h.ws, { t: 'back', pid: old.pid }); }
      return;
    }

    case 'me': {
      if (!m) return send(ws, { t: 'err', e: 'noroom' });
      m.me = cleanMe(msg.me); sendMembers(r); return;
    }

    case 'cfg': {
      if (!m || !m.host) return send(ws, { t: 'err', e: 'host' });
      if (r.state !== 'lobby') return send(ws, { t: 'err', e: 'state' });
      r.cfg = cleanCfg(msg.cfg); broadcast(r, { t: 'cfg', cfg: r.cfg }); return;
    }

    case 'kick': {
      if (!m || !m.host) return send(ws, { t: 'err', e: 'host' });
      const k = r.mem.get(String(msg.pid || ''));
      if (!k || k.host) return;
      if (k.ws) send(k.ws, { t: 'kicked' });
      removeMember(r, k, 'kicked');
      return;
    }

    case 'leave': {
      if (!m) return;
      removeMember(r, m, 'left');
      send(ws, { t: 'bye' });
      return;
    }

    case 'start': {       // the host starts a match: everyone in the room is in it
      if (!m || !m.host) return send(ws, { t: 'err', e: 'host' });
      if (r.state !== 'lobby') return send(ws, { t: 'err', e: 'state' });
      r.state = 'game'; r.gameAt = now();
      broadcast(r, JSON.stringify({ t: 'start', d: msg.d === undefined ? null : msg.d }), m.pid);
      return;
    }

    case 'ready': {       // a guest has the world built and is waiting for the go
      if (!m || m.host || r.state !== 'game') return;
      const h = hostOf(r); if (h) send(h.ws, { t: 'ready', from: m.pid });
      return;
    }

    case 'in': {          // a guest's controls go to the host only
      if (!m || m.host || r.state !== 'game') return;
      const h = hostOf(r); if (!h || !h.ws) return;
      send(h.ws, '{"t":"in","from":"' + m.pid + '","d":' + JSON.stringify(msg.d === undefined ? null : msg.d) + '}');
      return;
    }

    case 'g': {           // the host's match updates go to every guest, or to one guest
      if (!m || !m.host || r.state !== 'game') return;
      if (typeof msg.to === 'string') { const g = r.mem.get(msg.to); if (g && !g.host) send(g.ws, { t: 'g', d: msg.d }); return; }
      broadcast(r, raw, m.pid);   // passed on exactly as sent
      return;
    }

    case 'end': {         // the match is over: the room goes back to the waiting room
      if (!m || !m.host || r.state !== 'game') return;
      r.state = 'lobby'; r.gameAt = 0;
      broadcast(r, JSON.stringify({ t: 'end', d: msg.d === undefined ? null : msg.d }), m.pid);
      sendMembers(r);
      return;
    }

    default: strike(ws, 1);
  }
}

// repeated junk or flooding closes the connection
function strike(ws, n) {
  const c = ws.conn; c.strikes += n;
  const t = now(); if (t - c.strikeT > 10e3) { c.strikeT = t; c.strikes = n; }
  if (c.strikes > 300) { try { ws.close(4008, 'rate'); } catch (e) { } }
}

function onClose(ws) {
  const c = ws.conn; if (!c) return;
  const n = (ipConns.get(c.ip) || 1) - 1; if (n > 0) ipConns.set(c.ip, n); else ipConns.delete(c.ip);
  const r = c.room ? rooms.get(c.room.code) : null; c.room = null;
  const m = r && r.mem.get(c.pid);
  if (!m || m.ws !== ws) return;
  m.ws = null;                                  // keep the place for a short while: phones drop and come back
  sendMembers(r);
  m.timer = setTimeout(() => { m.timer = null; if (!m.ws && r.mem.get(m.pid) === m) removeMember(r, m, 'dropped'); }, m.host ? LIM.hostGrace : LIM.grace);
}

/* ---------------- http + websocket ---------------- */
function originOk(o) {
  if (!o) return ALLOW_NO_ORIGIN;
  return ALLOW_ANY_ORIGIN || ORIGINS.includes(o);
}
// the visitor's address, used only for the limits above: the platform's own header when it has one, else the address the
// platform's proxy saw (counted from the right: anything further left could be made up by the client)
function ipSource(req) {
  const h = IP_HEADER && req.headers[IP_HEADER];
  if (typeof h === 'string' && h.trim() && h.length <= 64 && !h.includes(',')) return ['header', h.trim()];
  const f = PROXY_HOPS && req.headers['x-forwarded-for'];
  if (f) { const L = String(f).split(',').map(s => s.trim()).filter(Boolean); const ip = L[Math.max(0, L.length - PROXY_HOPS)]; if (ip) return ['forwarded', ip]; }
  return ['socket', req.socket.remoteAddress || '?'];
}
const clientIp = req => ipSource(req)[1];

const server = http.createServer((req, res) => {
  const o = req.headers.origin;
  if (o && originOk(o)) { res.setHeader('Access-Control-Allow-Origin', o); res.setHeader('Vary', 'Origin'); }
  res.setHeader('Cache-Control', 'no-store');
  if (req.url === '/health' || req.url.startsWith('/health?')) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    let players = 0; for (const r of rooms.values()) players += r.mem.size;
    res.end(JSON.stringify({ ok: true, v: PROTO, rooms: rooms.size, players, ip: ipSource(req)[0] }));   // where the limits found this visitor's address (never the address itself)
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Head Smash party server is running.\n');
});

const wss = new WebSocketServer({ noServer: true, maxPayload: LIM.payload, perMessageDeflate: false });

server.on('upgrade', (req, socket, head) => {
  const ip = clientIp(req);
  const bad = (code, text) => { try { socket.write('HTTP/1.1 ' + code + ' ' + text + '\r\nConnection: close\r\n\r\n'); } catch (e) { } socket.destroy(); };
  if (!req.url.startsWith('/party')) return bad(404, 'Not Found');
  if (!originOk(req.headers.origin)) return bad(403, 'Forbidden');
  if ((ipConns.get(ip) || 0) >= LIM.conPerIp) return bad(429, 'Too Many Requests');
  wss.handleUpgrade(req, socket, head, ws => {
    ipConns.set(ip, (ipConns.get(ip) || 0) + 1);
    ws.conn = { id: nextConn++, ip, room: null, pid: '', gb: bucket(90, 240), cb: bucket(4, 16), strikes: 0, strikeT: now(), alive: true };
    ws.on('pong', () => { ws.conn.alive = true; });
    ws.on('message', (data, isBinary) => { if (isBinary) return strike(ws, 2); onMessage(ws, data.toString()); });
    ws.on('close', () => onClose(ws));
    ws.on('error', () => { });
    send(ws, { t: 'hi', v: PROTO, max: LIM.humans });
  });
});

// host connections are allowed more traffic once they host a room (snapshots for everyone)
setInterval(() => {
  for (const ws of wss.clients) {
    const c = ws.conn; if (!c) continue;
    if (c.room && c.pid === c.room.host && c.gb.rate !== 160) { c.gb.rate = 160; c.gb.burst = 400; }
    else if ((!c.room || c.pid !== c.room.host) && c.gb.rate !== 90) { c.gb.rate = 90; c.gb.burst = 240; }
  }
}, 1000).unref();

// a connection that stops answering is closed, which starts its grace period
setInterval(() => {
  for (const ws of wss.clients) {
    const c = ws.conn; if (!c) continue;
    if (!c.alive) { try { ws.terminate(); } catch (e) { } continue; }
    c.alive = false; try { ws.ping(); } catch (e) { }
  }
}, 15e3).unref();

// expiry: idle waiting rooms, matches that never ended, very old rooms; forget old codes and address counters
setInterval(() => {
  const t = now();
  for (const r of [...rooms.values()]) {
    if (t - r.created > LIM.roomMax) closeRoom(r, 'expired');
    else if (r.state === 'lobby' && t - r.last > LIM.lobbyIdle) closeRoom(r, 'expired');
    else if (r.state === 'game' && t - r.gameAt > LIM.gameMax) { r.state = 'lobby'; broadcast(r, { t: 'end', d: null }); sendMembers(r); }
  }
  for (const [code, at] of closed) if (t - at > LIM.closedKeep) closed.delete(code);
  for (const [ip, h] of ipHits) { h.host = h.host.filter(x => t - x < 60e3); h.join = h.join.filter(x => t - x < 60e3); if (!h.host.length && !h.join.length) ipHits.delete(ip); }
}, 10e3).unref();

function log(...a) { if (process.env.QUIET !== '1') console.log(new Date().toISOString(), ...a); }

server.listen(PORT, () => log('Head Smash party server on port', PORT, '| origins:', ALLOW_ANY_ORIGIN ? 'any' : ORIGINS.join(' ')));

function shutdown() {
  for (const r of [...rooms.values()]) closeRoom(r, 'server');
  wss.close(); server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 2000).unref();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

module.exports = { server, rooms, LIM, PROTO };
