'use strict';
// End-to-end checks for the party server: starts it on a spare port and drives it with real WebSocket clients.
// Run: npm test
const { spawn } = require('child_process');
const WebSocket = require('ws');
const path = require('path');

const PORT = 18000 + Math.floor(Math.random() * 1000);
const URL = 'ws://127.0.0.1:' + PORT + '/party';
const ORIGIN = 'http://localhost:8765';
let fails = 0, passes = 0;
const ok = (c, m) => { if (c) { passes++; console.log('PASS', m); } else { fails++; console.log('FAIL', m); } };
const sleep = ms => new Promise(r => setTimeout(r, ms));

function client(opts = {}) {
  return new Promise((res, rej) => {
    const ws = new WebSocket(opts.url || URL, { origin: opts.origin === undefined ? ORIGIN : opts.origin, headers: Object.assign(opts.ip ? { 'x-forwarded-for': opts.ip } : {}, opts.headers || {}) });
    const c = { ws, q: [], waiters: [] };
    ws.on('message', d => {
      const m = JSON.parse(d.toString());
      const i = c.waiters.findIndex(w => w.f(m));
      if (i >= 0) { const w = c.waiters.splice(i, 1)[0]; clearTimeout(w.to); w.r(m); } else c.q.push(m);
    });
    c.send = o => ws.send(typeof o === 'string' ? o : JSON.stringify(o));
    c.wait = (f, ms = 2000) => {
      const fn = typeof f === 'string' ? (m => m.t === f) : f;
      const i = c.q.findIndex(fn); if (i >= 0) return Promise.resolve(c.q.splice(i, 1)[0]);
      return new Promise((r, j) => { const w = { f: fn, r, to: setTimeout(() => { c.waiters.splice(c.waiters.indexOf(w), 1); r(null); }, ms) }; c.waiters.push(w); });
    };
    c.none = async (t, ms = 300) => { await sleep(ms); return !c.q.some(m => m.t === t); };
    c.close = () => new Promise(r => { if (ws.readyState === 3) return r(); ws.once('close', r); ws.close(); });
    ws.on('open', async () => { await c.wait('hi'); res(c); });
    ws.on('error', e => rej(e));
    ws.on('unexpected-response', (req, r) => rej(new Error('HTTP ' + r.statusCode)));
  });
}
const me = n => ({ name: n, skin: 'robot', hue: 0, lvl: 3, ab: ['speed', 'shield'] });

(async () => {
  const srv = spawn(process.execPath, [path.join(__dirname, 'server.js')], { env: Object.assign({}, process.env, { PORT, QUIET: '1' }), stdio: 'inherit' });
  await sleep(600);
  try {
    // ---- origin check
    let blocked = false; try { await client({ origin: 'https://evil.example' }); } catch (e) { blocked = /403/.test(e.message); }
    ok(blocked, 'a page on another site cannot connect');
    let noOrigin = false; try { await client({ origin: null }); } catch (e) { noOrigin = /403/.test(e.message); }
    ok(noOrigin, 'a connection without an Origin is refused unless allowed');

    // ---- hosting
    const H = await client();
    H.send({ t: 'host', v: 1, b: 'build-1', me: me('Hosty'), cfg: { mode: 'classic', map: 'city' } });
    const room = await H.wait('room');
    ok(room && /^\d{6}$/.test(room.code), 'host gets a six-digit code (' + (room && room.code) + ')');
    ok(room && room.you === 'p1' && room.host === 'p1' && room.mem.length === 1 && room.mem[0].host, 'host is listed as the host');
    ok(room && room.max === 8, 'room allows 8 real players');

    // ---- join errors
    const J = await client();
    J.send({ t: 'join', v: 1, b: 'build-1', code: '12ab', me: me('X') }); ok((await J.wait('err')).e === 'invalid', 'a malformed code is invalid');
    const other = room.code === '999999' ? '999998' : '999999';
    J.send({ t: 'join', v: 1, b: 'build-1', code: other, me: me('X') }); ok((await J.wait('err')).e === 'notfound', 'an unknown code is not found');
    J.send({ t: 'join', v: 2, b: 'build-1', code: room.code, me: me('X') }); ok((await J.wait('err')).e === 'version', 'a different protocol version is refused');
    J.send({ t: 'join', v: 1, b: 'build-0', code: room.code, me: me('X') }); ok((await J.wait('err')).e === 'build', 'a different game build is refused');

    // ---- joining
    J.send({ t: 'join', v: 1, b: 'build-1', code: ' ' + room.code.slice(0, 3) + '-' + room.code.slice(3) + ' ', me: { name: '<b>Guesty</b>\u0007', skin: 'ninja', lvl: 12, hue: 40, junk: 'x'.repeat(5000) } });
    const jr = await J.wait('room');
    ok(jr && jr.you === 'p2' && jr.mem.length === 2, 'guest joins with spaces/dashes in the code');
    const g = jr && jr.mem.find(m => m.pid === 'p2');
    ok(g && g.me.name === 'bGuesty/b' && g.me.skin === 'ninja' && g.me.lvl === 12 && !('junk' in g.me), 'guest profile is cleaned (no markup, control characters or extra fields)');
    const hm = await H.wait('mem'); ok(hm && hm.mem.length === 2, 'host sees the guest arrive');

    // ---- only the host controls the room
    J.send({ t: 'cfg', cfg: { mode: 'royale', map: 'neon' } }); ok((await J.wait('err')).e === 'host', 'a guest cannot change mode or map');
    J.send({ t: 'start' }); ok((await J.wait('err')).e === 'host', 'a guest cannot start the match');
    J.send({ t: 'kick', pid: 'p1' }); ok((await J.wait('err')).e === 'host', 'a guest cannot kick');
    H.send({ t: 'cfg', cfg: { mode: 'royale', map: 'neon', evil: 1 } });
    const c1 = await J.wait('cfg'); ok(c1 && c1.cfg.mode === 'royale' && c1.cfg.map === 'neon' && !c1.cfg.evil, 'host mode/map choice reaches the guest');
    J.send({ t: 'me', me: Object.assign(me('Guesty2'), { hue: 1005, fx: 'lava', busy: true }) });
    const m2 = await H.wait(m => m.t === 'mem' && m.mem.some(x => x.me.name === 'Guesty2')); ok(!!m2, 'a guest can update their character');
    const g2 = m2 && m2.mem.find(x => x.me.name === 'Guesty2');
    ok(g2 && g2.me.hue === 1005 && g2.me.fx === 'lava' && g2.me.busy === 1, 'skin finishes, destruction effect and results-screen status pass through');

    // ---- full room
    const extra = [];
    for (let i = 0; i < 6; i++) { const c = await client(); c.send({ t: 'join', v: 1, b: 'build-1', code: room.code, me: me('G' + i) }); const r = await c.wait('room'); if (r) extra.push(c); }
    ok(extra.length === 6, 'room fills to 8 players');
    const F = await client(); F.send({ t: 'join', v: 1, b: 'build-1', code: room.code, me: me('Late') });
    ok((await F.wait('err')).e === 'full', 'a ninth player is told the room is full');
    for (const c of extra) { c.send({ t: 'leave' }); await c.wait('bye'); await c.close(); }
    await sleep(100);

    // ---- kick
    const K = await client(); K.send({ t: 'join', v: 1, b: 'build-1', code: room.code, me: me('Rude') }); const kr = await K.wait('room');
    H.send({ t: 'kick', pid: kr.you });
    ok(!!(await K.wait('kicked')), 'host removes a disruptive guest');
    const after = await H.wait(m => m.t === 'mem' && !m.mem.some(x => x.pid === kr.you)); ok(!!after, 'kicked guest leaves the list');
    K.send({ t: 'in', d: { x: 1 } }); ok(await H.none('in'), 'a kicked guest can no longer send anything to the room');
    await K.close();

    // ---- start, relay
    H.q.length = 0; J.q.length = 0;
    H.send({ t: 'start', d: { seed: 5, roster: [1, 2] } });
    const st = await J.wait('start'); ok(st && st.d.seed === 5, 'start reaches the guest with the match setup');
    const late = await client(); late.send({ t: 'join', v: 1, b: 'build-1', code: room.code, me: me('Late') });
    ok((await late.wait('err')).e === 'started', 'joining during a match is refused with "started"');
    await late.close();
    J.send({ t: 'ready' }); const rd = await H.wait('ready'); ok(rd && rd.from === 'p2', 'guest ready reaches the host');
    J.send({ t: 'in', d: { s: 1, x: .5, z: -1 } }); const inp = await H.wait('in'); ok(inp && inp.from === 'p2' && inp.d.x === .5, 'guest controls reach the host, tagged with who sent them');
    J.send({ t: 'g', d: { fake: 1 } }); ok(await H.none('g') && await J.none('g'), 'a guest cannot send match updates');
    H.send({ t: 'g', d: { snap: [1, 2, 3] } }); const sn = await J.wait('g'); ok(sn && sn.d.snap[2] === 3, 'host updates reach the guest');
    H.send({ t: 'g', to: 'p2', d: { only: 1 } }); const tg = await J.wait('g'); ok(tg && tg.d.only === 1, 'host can send to a single guest');
    H.send({ t: 'cfg', cfg: { mode: 'classic' } }); ok((await H.wait('err')).e === 'state', 'mode/map are locked during a match');

    // ---- reconnect
    const tok = jr.tok, code = room.code;
    J.ws.terminate(); await sleep(150);
    const dm = await H.wait(m => m.t === 'mem' && m.mem.some(x => x.pid === 'p2' && !x.on)); ok(!!dm, 'host sees a dropped guest as offline, place kept');
    const J2 = await client(); J2.send({ t: 'resume', code, pid: 'p2', tok: tok.slice(0, -2) + 'xx' }); ok((await J2.wait('err')).e === 'gone', 'a wrong token cannot take over a place');
    J2.send({ t: 'resume', code, pid: 'p2', tok });
    const rr = await J2.wait('room'); ok(rr && rr.you === 'p2' && rr.st === 'game', 'guest resumes their place mid-match');
    ok(!!(await H.wait(m => m.t === 'back' && m.pid === 'p2')), 'host is told the guest is back (to resend the match state)');

    // ---- end -> waiting room
    H.send({ t: 'end', d: { res: 1 } }); const en = await J2.wait('end'); ok(en && en.d.res === 1, 'results reach the guest and the room returns to waiting');
    const j3 = await client(); j3.send({ t: 'join', v: 1, b: 'build-1', code, me: me('Next') }); ok(!!(await j3.wait('room')), 'players can join again between matches');
    j3.send({ t: 'leave' }); await j3.wait('bye'); await j3.close();

    // ---- guest leaves during a match -> host told
    H.send({ t: 'start', d: {} }); await J2.wait('start');
    J2.send({ t: 'leave' }); ok(!!(await H.wait(m => m.t === 'left' && m.pid === 'p2' && m.why === 'left')), 'host is told when a guest leaves mid-match');
    await J2.close();
    H.send({ t: 'end', d: null });

    // ---- host leaves -> room closes, code expires
    const G = await client(); G.send({ t: 'join', v: 1, b: 'build-1', code, me: me('G') }); await G.wait('room');
    H.send({ t: 'leave' });
    const cl = await G.wait('closed'); ok(cl && cl.why === 'host-left', 'guests are told when the host closes the party');
    G.send({ t: 'join', v: 1, b: 'build-1', code, me: me('G') }); ok((await G.wait('err')).e === 'expired', 'the closed code now reports "expired"');
    await G.close(); await H.close();

    // ---- host drop: grace period, then close (short check: drop and resume)
    const H2 = await client(); H2.send({ t: 'host', v: 1, b: 'b', me: me('H2') }); const r2 = await H2.wait('room');
    const G2 = await client(); G2.send({ t: 'join', v: 1, b: 'b', code: r2.code, me: me('G2') }); await G2.wait('room');
    H2.ws.terminate();
    ok(!!(await G2.wait(m => m.t === 'mem' && m.mem.some(x => x.host && !x.on))), 'guests see the host as reconnecting');
    const H3 = await client(); H3.send({ t: 'resume', code: r2.code, pid: 'p1', tok: r2.tok }); ok(!!(await H3.wait('room')), 'host gets the room back after a network blip');
    ok(!!(await G2.wait(m => m.t === 'mem' && m.mem.some(x => x.host && x.on))), 'guests see the host back');

    // ---- several rooms at once
    const hosts = []; for (let i = 0; i < 5; i++) { const c = await client({ ip: '10.0.0.' + (i + 1) }); c.send({ t: 'host', v: 1, b: 'b', me: me('R' + i) }); hosts.push((await c.wait('room')).code); await c.close(); }
    ok(new Set(hosts.concat([r2.code])).size === 6, 'several rooms run side by side with different codes');

    // ---- rate limits
    const R = await client({ ip: '10.9.9.9' }); let rate = 0;
    for (let i = 0; i < 30; i++) { R.send({ t: 'join', v: 1, b: 'b', code: String(100000 + i), me: me('B') }); }
    await sleep(500); rate = R.q.filter(m => m.t === 'err' && m.e === 'rate').length;
    ok(rate > 0, 'guessing many codes quickly is rate limited (' + rate + ' refused)');
    await R.close();
    const P = await client({ ip: '10.9.9.8' }); for (let i = 0; i < 40; i++) P.send({ t: 'ping', c: i }); await sleep(300);
    ok(P.q.filter(m => m.t === 'pong').length === 40, 'normal game traffic is not limited');
    await P.close();
    const big = await client({ ip: '10.9.9.7' }); let closedBig = false; big.ws.on('close', () => closedBig = true);
    big.send('x'.repeat(70 * 1024)); await sleep(300); ok(closedBig, 'oversized messages close the connection');

    await H3.close(); await G2.close();

    // ---- on Render every visitor arrives through Cloudflare: the limits use the address Cloudflare reports, not the proxy's
    const PORT2 = PORT + 1, URL2 = 'ws://127.0.0.1:' + PORT2 + '/party';
    const srv2 = spawn(process.execPath, [path.join(__dirname, 'server.js')], { env: Object.assign({}, process.env, { PORT: PORT2, QUIET: '1', RENDER: 'true' }), stdio: 'inherit' });
    await sleep(600);
    try {
      const src = async h => (await (await fetch('http://127.0.0.1:' + PORT2 + '/health', { headers: h })).json()).ip;
      const viaProxy = await src({ 'x-forwarded-for': '198.51.100.7, 172.70.1.1' }), viaHeader = await src({ 'cf-connecting-ip': '198.51.100.7', 'x-forwarded-for': '198.51.100.7, 172.70.1.1' });
      ok(viaProxy === 'forwarded' && viaHeader === 'header', '/health says where the address came from, never the address (' + viaProxy + ', ' + viaHeader + ')');
      const many = []; let refused = 0;
      for (let i = 0; i < 30; i++) { try { many.push(await client({ url: URL2, ip: '198.51.100.' + i + ', 172.70.1.1', headers: { 'cf-connecting-ip': '198.51.100.' + i } })); } catch (e) { refused++; } }
      ok(refused === 0, '30 visitors behind the same proxy address are not counted as one visitor (' + refused + ' refused)');
      for (const c of many) await c.close();
      const same = []; let refused2 = 0;
      for (let i = 0; i < 26; i++) { try { same.push(await client({ url: URL2, ip: '172.70.1.' + i, headers: { 'cf-connecting-ip': '203.0.113.9' } })); } catch (e) { if (/429/.test(e.message)) refused2++; } }
      ok(refused2 === 2, 'one visitor is still limited to 24 connections, whichever proxy they come through (' + refused2 + ' refused)');
      for (const c of same) await c.close();
    } finally { srv2.kill('SIGTERM'); }
  } catch (e) { fails++; console.log('FAIL exception', e && e.stack || e); }
  srv.kill('SIGTERM');
  console.log(fails ? 'FAILED ' + fails + ' (passed ' + passes + ')' : 'ALL PASS (' + passes + ')');
  process.exit(fails ? 1 : 0);
})();
