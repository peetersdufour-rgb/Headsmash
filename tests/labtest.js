// The destruction lab (test copy only, /test/?lab): it opens only on the test copy, as a quiet round that never ends and records
// nothing; every example (tree, car, house, big building, skyscraper, a giant walking through a block) bursts into the model's own
// pieces within the owner's ranges, the original is hidden at once (no squash) and the pieces are gone after their lifetime; the
// sliders change the next burst; normal play (the page without /test/) never uses the new break-up. The world runs on a virtual
// clock (requestAnimationFrame pumped by hand at 60 steps a second), so a slow software GPU does not change the timing.
// node labtest.js   env PART=1|2 (only the lab, only normal play), BASE (default the local test site, http://127.0.0.1:8765); the lab page is BASE/test/?lab, normal play BASE/index.html
const {chromium}=require('playwright');
const BASE=process.env.BASE||'http://127.0.0.1:8765';
const VCLOCK=`(()=>{const q=[];let vt=1000;window.__auto=true;window.__noAdapt=true;
  window.requestAnimationFrame=cb=>{q.push(cb);return q.length};window.cancelAnimationFrame=()=>{};
  window.__pump=(ms,n)=>{for(let i=0;i<(n||1);i++){vt+=ms;const L=q.splice(0);for(const cb of L){try{cb(vt)}catch(e){console.error('raf',e&&e.message)}}}return vt};
  setInterval(()=>{if(window.__auto)window.__pump(1000/60)},16)})();`;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};
async function page(url){const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());await ctx.addInitScript(VCLOCK);
  const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push('PE '+String(e.stack||e).slice(0,400)));
  p.on('console',m=>{if(m.type()==='error'&&!/favicon|net::ERR/.test(m.text()))p.errs.push(m.text().slice(0,300))});
  await p.goto(url,{timeout:120000});p.E=s=>p.evaluate(s=>__ev(s),s);p.step=n=>p.evaluate(n=>__pump(1000/60,n),n);
  // long waits draw only every tenth frame (a software GPU is slow); everything else runs every frame
  p.fast=async n=>{await p.E("if(!window.__rf){window.__rf=renderFrame;window.__fc=0;renderFrame=t=>{if(window.__fast&&++__fc%10)return;__rf(t)}}window.__fast=1");await p.step(n);await p.E('window.__fast=0')};return p}

const PART=process.env.PART;   // PART=1 the lab, PART=2 normal play: two processes can run side by side
if(PART!=='2'){
// ---- 1. the lab
const p=await page(BASE+'/test/?lab'),E=p.E;
await p.waitForFunction(()=>window.__ev&&__ev('LAB.on')&&document.getElementById('lab'),null,{timeout:240000,polling:500});
await p.evaluate(()=>{__auto=false});
const st=JSON.parse(await E("JSON.stringify({state,fb:FB.on,map:MAPK,heads:heads.length,pgt:PGT.on,solob:SOLOB.on,hud:$('hud').classList.contains('hide'),mini:$('mini').classList.contains('hide'),ab:$('abBar').classList.contains('hide'),btn:document.querySelectorAll('#lab .lbTop button').length,sl:document.querySelectorAll('#lab input[type=range]').length})"));
ok(st.state==='play'&&st.fb&&st.map==='city:solo'&&st.heads===1,`?lab on the test copy opens a round on the Suburban City with the new break-up and no rivals (${JSON.stringify(st)})`);
ok(!st.pgt&&!st.solob,'the lab round records nothing (no match stats, missions or world bar)');
ok(st.hud&&st.mini&&st.ab&&st.btn===6&&st.sl===4,'the game HUD is hidden; six example buttons and four sliders');
// the clock never runs out
const t0=await E('timeLeft');await p.fast(600);ok(await E("state==='play'&&timeLeft==="+t0),'10 s later the round is still on and no clock runs');
// the models round the examples are broken up ahead of time
for(let i=0;i<200&&await E('LAB.pre.length');i++)await p.fast(4);
ok(await E('LAB.pre.length===0&&FB.G.size>=6'),'the models round the examples are broken up ahead of time ('+await E('FB.G.size')+' models, '+await E('(FB.bytes/1e6).toFixed(1)')+' MB)');
// the owner's ranges for nearby destruction (the Pieces slider at 1)
const RANGE={tree:[25,50],car:[30,60],house:[50,100],big:[80,250],sky:[200,400]};
const RT="document.getElementById('lbInfo').textContent",RO=[];
async function run(k){await E(`labGo('${k}')`);let hit=null,pre='',txt='';
  for(let i=0;i<400&&!hit;i++){await p.step(1);if(i===1)pre=await E(RT);const s=JSON.parse(await E('JSON.stringify({dk:LAB.o.dk,die:LAB.o.die,vis:LAB.o.ax})'));if(s.dk==='ch')hit=s;}
  if(hit){await p.step(2);txt=await E(RT)}const name=await E('LAB.o.ta.a.n'),lb=await E(`LABX['${k}'][0]`);
  RO.push({ok:pre.startsWith(lb+'…')&&txt.startsWith(name.split(' • ').pop()+':'),s:pre.split('\n')[0]+' then '+txt.split('\n')[0]});
  return {hit,info:JSON.parse(await E('JSON.stringify(LAB.info)')),name}}
const P0=await E('renderer.info.programs.length');
for(const k of['tree','car','house','big','sky']){const r=await run(k),[lo,hi]=RANGE[k];const n=r.info&&r.info.n;
  ok(r.hit&&n>=lo&&n<=hi,`${k}: ${r.name} bursts into ${n} of its own pieces (from ${r.info&&r.info.parts} parts; wanted ${lo}-${hi})`);
  ok(r.hit&&r.hit.vis<.01,`${k}: the whole model is hidden the moment it bursts (no squash)`);
  const L=await E('fbLive()');await p.step(30);const L2=await E('fbLive()');ok(L>=n&&L2>=n,`${k}: its pieces are in the air (${L2} pieces flying 0.5 s later, other things the blow broke included)`)}
// the read-out names the example while you walk up to it, then its own pieces the moment it bursts (not a small thing the
// same blow broke first)
ok(RO.length===5&&RO.every(x=>x.ok),'the read-out names each example, then its pieces: '+RO.map(x=>x.s).join('; '));
// the burst's shaders (and its shadow's) are compiled while the lab opens, not on a smash (a visible hitch on a phone)
const P1=await E('renderer.info.programs.length');ok(P1===P0,`no shader is compiled during the five smashes (${P0} programs before, ${P1} after)`);
// they are gone after their lifetime (2.4 s, some up to 2.9 s, plus the time a tower's pieces take to fall)
await p.fast(60*5);ok(await E('fbLive()')===0,'5 s later every piece is gone');
// a giant walking through a block breaks everything it touches into pieces, several at a time
const nb0=await E("labGo('block');FB.nb");let most=0;for(let i=0;i<24;i++){await p.fast(10);most=Math.max(most,await E('fbLive()'))}
const wb=JSON.parse(await E("JSON.stringify({n:FB.nb-"+nb0+",keys:!!keys.arrowup})"));
ok(most>500&&wb.n>=10,`whole block: a giant walking through it breaks ${wb.n} things into pieces (${most} pieces in the air at once)`);
ok(!wb.keys,'the walk ends by itself');
// the sliders: twice the pieces, and a burst with them
await p.evaluate(()=>{const i=document.getElementById('lbCnt');i.value='2';i.dispatchEvent(new Event('input'))});
const c2=await E('FB.cnt');const r2=await run('house');ok(c2===2&&r2.info&&r2.info.n>=150,`Pieces slider at 2×: the house bursts into ${r2.info&&r2.info.n} pieces`);
for(const [id,k,v] of[['lbStr','str','1.5'],['lbSpr','spr','.6'],['lbLife','life','3.5']]){await p.evaluate(([id,v])=>{const i=document.getElementById(id);i.value=v;i.dispatchEvent(new Event('input'))},[id,v]);
  ok(Math.abs(await E('FB.'+k)-(+v))<1e-6,`${id.slice(2)} slider sets ${k} to ${v}`)}
// slow motion runs the world at 0.3 of its speed
await p.click('#lbSlow');const n0=await E('NOW');await p.step(60);const n1=await E('NOW');ok(Math.abs(n1-n0-.3)<.02,`slow motion: 1 s of frames moves the game clock ${(n1-n0).toFixed(2)} s`);await p.click('#lbSlow');
// reset town: everything back
await p.click('#lbReset');ok(await E('objs.every(o=>o.alive)&&fbLive()===0'),'Reset town puts everything back and clears the pieces');
ok(p.errs.length===0,'no page errors in the lab'+(p.errs.length?': '+p.errs.slice(0,3).join(' | '):''));
// Exit lab: back to the game without the lab
await Promise.all([p.waitForNavigation({timeout:60000}),p.click('#lbExit')]);ok(!/lab/.test(p.url()),'Exit lab reloads the game without the lab ('+p.url().replace(BASE,'')+')');

}
if(PART!=='1'){
// ---- 2. normal play: the lab itself stays out of it, the bursts are the game's own
const q=await page(BASE+'/index.html?lab');await q.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:240000,polling:500});
await q.evaluate(()=>{__auto=false});await q.step(120);
ok(await q.E("!LAB.on&&!document.getElementById('lab')"),'?lab does nothing outside the test copy');
await q.E("for(const id of['lvup','unlock'])$(id).classList.add('hide');save.fresh=false;save.pend=[];save.pendMaps=[];MATCH={mode:'classic',map:'city'};startGame();0");
// put next to the nearest thing it can break, again and again (one that stays out of reach, behind a wall for instance, gets two tries); six bursts are enough
await q.fast(60);for(let i=0;i<60;i++){await q.E("(()=>{const T=window.__tr||(window.__tr=new Map());let b=null,bd=1e9;for(const o of objs){if(!o.alive||o.need>player.rs||(T.get(o)|0)>=2)continue;const d=Math.hypot(o.x-player.x,o.z-player.z);if(d<bd){bd=d;b=o}}if(b){T.set(b,(T.get(b)|0)+1);player.x=b.x;player.z=b.z+b.br+player.rs*.5}})()");await q.fast(8);if(i>=8&&await q.E('FB.nb>=6'))break}
ok(await q.E("FB.nb>0&&FB.L.length>0&&player.score>0&&!objs.some(o=>o.dk==='sink')"),'a Classic match: things burst into their pieces as in the lab (score '+await q.E('player.score')+', '+await q.E('FB.nb')+' bursts)');
ok(q.errs.length===0,'no page errors in normal play'+(q.errs.length?': '+q.errs.slice(0,3).join(' | '):''));
}
console.log(bad?`FAILED ${bad}`:'ALL PASS');await b.close();process.exit(bad?1:0)})();
