// Real-WebKit memory probe: loads a page in WebKitGTK's MiniBrowser (through WebKitWebDriver) at a phone-sized window, samples the
// memory of every WebKit process and the page state, and reports crashes. Needs WebKitWebDriver, MiniBrowser (webkit2gtk-4.1) and an
// X display (e.g. Xvfb :99). The page needs the window.__ev hook that sync.sh adds.
// usage: node wkmem.js <url> [seconds]
// env: W,H (css px, default 440x956), SCALE (device pixel ratio, default 3), UA=ios|default, TAG (writes wk_<TAG>.json here),
//      SHOT (screenshot file at the end), TAP (seconds: one tap in the page, which starts the audio),
//      ACT (JSON list of [seconds, js] run once each), PER (js run at every sample from PERT seconds),
//      CGLIM (MB) with CGPATH (a cgroup v1 memory folder the probe may write): caps the page process like a phone would
const {spawn, execSync} = require('child_process');
const fs = require('fs');
const url = process.argv[2], dur = +(process.argv[3] || 60);
const W = +(process.env.W || 440), H = +(process.env.H || 956), SCALE = process.env.SCALE || '3';
const PORT = 4400 + Math.floor(Math.random() * 400);
const IOS_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1';
const env = {...process.env, DISPLAY: process.env.DISPLAY || ':99', GDK_SCALE: SCALE, GDK_DPI_SCALE: '1', LIBGL_ALWAYS_SOFTWARE: '1'};
const log = [];
const CG = process.env.CGPATH || '';
const CGLIM = CG ? +(process.env.CGLIM || 0) : 0;
if (CGLIM) { try { fs.writeFileSync(CG + '/memory.move_charge_at_immigrate', '3'); } catch (e) {} const L = String(CGLIM * 1048576); for (const f of ['memory.memsw.limit_in_bytes', 'memory.limit_in_bytes', 'memory.memsw.limit_in_bytes', 'memory.limit_in_bytes']) { try { fs.writeFileSync(CG + '/' + f, L); } catch (e) {} } }
const cgMoved = new Set();
const drv = spawn('WebKitWebDriver', ['--port=' + PORT], {env, stdio: ['ignore', 'pipe', 'pipe']});
drv.stdout.on('data', d => log.push(String(d)));
drv.stderr.on('data', d => log.push(String(d)));
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function wd(method, path, body) {
  const r = await fetch(`http://127.0.0.1:${PORT}${path}`, {method, headers: {'content-type': 'application/json'}, body: body ? JSON.stringify(body) : undefined});
  const j = await r.json().catch(() => ({}));
  return j.value;
}
function procs() {
  // every process under the driver, with RSS in MB
  const rows = execSync('ps -eo pid=,ppid=,rss=,comm=').toString().trim().split('\n').map(l => l.trim().split(/\s+/)).map(([pid, ppid, rss, ...c]) => ({pid: +pid, ppid: +ppid, rss: +rss / 1024, comm: c.join(' ')}));
  const kids = new Set([drv.pid]);
  let grew = true;
  while (grew) { grew = false; for (const p of rows) if (!kids.has(p.pid) && kids.has(p.ppid)) { kids.add(p.pid); grew = true; } }
  const out = {};
  for (const p of rows) if (kids.has(p.pid) && p.pid !== drv.pid) { const k = /WebKitWeb/.test(p.comm) ? 'Web' : /GPU/.test(p.comm) ? 'GPU' : /Network/.test(p.comm) ? 'Net' : /MiniBrowser/.test(p.comm) ? 'UI' : p.comm; out[k] = (out[k] || 0) + p.rss; out[k + '#'] = p.pid; }
  return out;
}
(async () => {
  for (let i = 0; i < 50; i++) { try { await fetch(`http://127.0.0.1:${PORT}/status`); break; } catch (e) { await sleep(100); } }
  const args = ['--automation', '--enable-write-console-messages-to-stdout=true', '--enable-webgl=true', '--enable-developer-extras=true'];
  if ((process.env.UA || 'ios') === 'ios') args.push('--user-agent=' + IOS_UA);
  const ses = await wd('POST', '/session', {capabilities: {alwaysMatch: {browserName: 'MiniBrowser', 'webkitgtk:browserOptions': {binary: '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', args}}}});
  if (!ses || !ses.sessionId) { console.log('no session', JSON.stringify(ses), log.join('')); drv.kill(); process.exit(1); }
  const S = '/session/' + ses.sessionId;
  await wd('POST', S + '/window/rect', {width: W, height: H, x: 0, y: 0});
  const base = procs();
  const t0 = Date.now();
  wd('POST', S + '/url', {url}).catch(() => {});
  const samples = []; const ACT = JSON.parse(process.env.ACT || '[]'); const PER = process.env.PER || '', PERT = +(process.env.PERT || 1e9);
  const TAPT = +(process.env.TAP || 0); let tapped = 0;
  let peakWeb = 0, peakGpu = 0, peakAll = 0, lastWebPid = null, crashes = 0;
  while ((Date.now() - t0) / 1000 < dur) {
    await sleep(500);
    const p = procs();
    if (CGLIM && p['Web#'] && !cgMoved.has(p['Web#'])) { try { fs.writeFileSync(CG + '/cgroup.procs', String(p['Web#'])); cgMoved.add(p['Web#']); console.log('moved web', p['Web#'], 'into ' + CGLIM + 'MB cap'); } catch (e) { console.log('cg move failed', e.message); } }
    const web = p.Web || 0, gpu = p.GPU || 0, all = Object.keys(p).filter(k => !k.endsWith('#')).reduce((s, k) => s + p[k], 0);
    if (lastWebPid && p['Web#'] && p['Web#'] !== lastWebPid) { crashes++; console.log('!! web process changed', lastWebPid, '->', p['Web#']); }
    if (p['Web#']) lastWebPid = p['Web#'];
    const el = (Date.now() - t0) / 1000;
    while (ACT.length && el >= ACT[0][0]) { const [at, js] = ACT.shift(); const r = await wd('POST', S + '/execute/sync', {script: 'try{return String(__ev(arguments[0]))}catch(e){return "ERR "+e}', args: [js]}).catch(e => 'EXC ' + e.message); console.log('act@' + at + ' -> ' + String(r).slice(0, 120)); }
    if (TAPT && !tapped && el >= TAPT) { tapped = 1; const r = await wd('POST', S + '/actions', {actions: [{type: 'pointer', id: 'm', parameters: {pointerType: 'mouse'}, actions: [{type: 'pointerMove', x: Math.round(W / 2), y: Math.round(H * .42), origin: 'viewport'}, {type: 'pointerDown', button: 0}, {type: 'pause', duration: 60}, {type: 'pointerUp', button: 0}]}]}).catch(e => 'EXC ' + e.message); console.log('tap@' + el.toFixed(1) + ' -> ' + JSON.stringify(r)); }
    if (PER && el >= PERT) await wd('POST', S + '/execute/sync', {script: 'try{return String(__ev(arguments[0]))}catch(e){return "ERR "+e}', args: [PER]}).catch(() => {});
    let st = null;
    try {
      st = await Promise.race([wd('POST', S + '/execute/sync', {script: 'try{return [document.readyState,innerWidth+"x"+innerHeight+"@"+devicePixelRatio,window.__stage||"",typeof __ev=="function"?__ev("state"):"-",typeof __ev=="function"?__ev("Object.keys(FIGC).length"):"-",typeof __ev=="function"?__ev("renderer.domElement.width+\'x\'+renderer.domElement.height+\' g\'+renderer.info.memory.geometries+\' t\'+renderer.info.memory.textures"):"-"].join(" | ")}catch(e){return "ERR "+e}', args: []}), sleep(4000).then(() => 'TIMEOUT')]);
    } catch (e) { st = 'EXC ' + e.message; }
    const tt = ((Date.now() - t0) / 1000).toFixed(1);
    peakWeb = Math.max(peakWeb, web); peakGpu = Math.max(peakGpu, gpu); peakAll = Math.max(peakAll, all);
    samples.push({t: +tt, web: Math.round(web), gpu: Math.round(gpu), all: Math.round(all), st: typeof st === 'string' ? st : JSON.stringify(st)});
    if (samples.length % 4 === 1) console.log(tt + 's web ' + Math.round(web) + ' gpu ' + Math.round(gpu) + ' ui ' + Math.round(p.UI||0) + ' all ' + Math.round(all) + ' | ' + (typeof st === 'string' ? st : JSON.stringify(st)));
  }
  if (CGLIM) { try { console.log('cgroup max usage MB', Math.round(+fs.readFileSync(CG + '/memory.max_usage_in_bytes', 'utf8') / 1048576), 'failcnt', fs.readFileSync(CG + '/memory.failcnt', 'utf8').trim(), 'oom', fs.readFileSync(CG + '/memory.oom_control', 'utf8').replace(/\n/g, ' ')); fs.writeFileSync(CG + '/memory.max_usage_in_bytes', '0'); } catch (e) { console.log('cg read', e.message); } }
  let hwm = 0; try { const mine = (() => { const rows = execSync('ps -eo pid=,ppid=').toString().trim().split('\n').map(l => l.trim().split(/\s+/).map(Number)); const k = new Set([drv.pid]); let g = true; while (g) { g = false; for (const [a, b] of rows) if (!k.has(a) && k.has(b)) { k.add(a); g = true; } } return [...k].map(String); })(); for (const pid of mine) { try { const st = fs.readFileSync('/proc/' + pid + '/status', 'utf8'); if (/Name:\s+WebKitWebProces/.test(st)) { const m = st.match(/VmHWM:\s+(\d+)/); if (m) hwm = Math.max(hwm, Math.round(+m[1] / 1024)); } } catch (e) {} } } catch (e) {}
  console.log('HWM web ' + hwm + ' MB');
  console.log('PEAK web ' + Math.round(peakWeb) + ' gpu ' + Math.round(peakGpu) + ' all ' + Math.round(peakAll) + ' MB  (baseline all ' + Math.round(Object.keys(base).filter(k => !k.endsWith('#')).reduce((s, k) => s + base[k], 0)) + ')  crashes ' + crashes);
  if (process.env.SHOT) { const b64 = await wd('GET', S + '/screenshot'); if (typeof b64 === 'string') fs.writeFileSync(process.env.SHOT, Buffer.from(b64, 'base64')); }
  if (process.env.TAG) fs.writeFileSync(__dirname + '/wk_' + process.env.TAG + '.json', JSON.stringify({samples, log: log.join('')}, null, 1));
  const errs = log.join('').split('\n').filter(l => /error|exception|crash|warning/i.test(l) && !/DRI3|libEGL/.test(l)).slice(0, 25);
  if (errs.length) console.log('--- console/driver lines:\n' + errs.join('\n'));
  await wd('DELETE', S).catch(() => {});
  drv.kill();
  process.exit(0);
})().catch(e => { console.log('FAIL', e); drv.kill(); process.exit(1); });
