// The destruction overhaul is visual and audio only. In Solo, Classic and Battle Royale: a small thing, a large building and a giant's
// mass destruction all burst into the thing's own pieces (cut in the worker, ahead of the smash) with dust and sound, never squashed
// or sunk, nothing throws, and the effects stay inside their budgets (bits in flight, camera shake). The same smashes give exactly the
// score, growth and Solo world-bar counts of the build before the overhaul (URL0: a copy of that build on the test site; only what
// these smashes add is compared), and whether a thing bursts at once or waits a moment for its cut, it comes back after the same time
// as before. The world is stepped by hand at 60 steps a second; between short runs of steps the worker's cuts come in.
// node dxtest.js   env URL (default the local test site), URL0 (the build before the overhaul, default pre_dx.html there; 'none' skips it)
const {chromium}=require('playwright');
(async()=>{const URL=process.env.URL||'http://localhost:8765/index.html',URL0=process.env.URL0||'http://localhost:8765/pre_dx.html';
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};
async function page(url){const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
  await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
    localStorage.setItem('headsmash-save',JSON.stringify({v:4,tut:1,cbt:1,coins:0,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',maps:['city'],abil:['shield','jump'],gq:'high'}))});
  const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push('PE '+String(e.stack||e).slice(0,400)));p.on('console',m=>{if(m.type()==='error'&&!/favicon|net::ERR/.test(m.text()))p.errs.push(m.text().slice(0,300))});
  await p.goto(url);await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:240000,polling:500});
  p.E=s=>p.evaluate(s=>__ev(s),s);return p}
// helpers in the page: step the world (drawing every few steps), size the player, find things, count pieces in flight
const HELP=`window.gpFor=r=>{let lo=0,hi=1e6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(Rof(m)<r)lo=m;else hi=m}return lo};
  window.FR=(n,draw)=>{const dt=1/60;for(let i=0;i<n;i++){T+=dt;update(dt,T);updateCamera(dt,T);renderObjs();pFlush(T);if(typeof dbFlush==='function')dbFlush(T);if(typeof fbFlush==='function')fbFlush(T);updateOverlay(dt);fc++;
    if(window.MX)MX.step();if(draw&&i%draw===0)renderFrame(T)}};
  window.away=()=>{for(const h of heads)if(h!==player){h.x=900+Math.random()*50;h.z=900;h.vx=h.vz=0;h.think=1e9;h.tx=h.x;h.tz=h.z}};
  window.setR=r=>{player.gp=gpFor(r);player.rs=r;player.prot=999;CAMZ.h=null};
  window.dLive=()=>{if(typeof DBR==='undefined')return 0;let n=0;for(const p of DBR.L){const P=p.F[0],V=p.F[1];for(let i=0;i<p.hw;i++){const t0=P[i*4+3],L=V[i*4+3];if(L>0&&NOW-t0<L&&NOW>=t0)n++}}return n};
  window.find=(ok)=>{let best=null,bd=1e9;for(const o of objs){if(!o.alive||o.gone||o.die>=0||!ok(o))continue;const d=Math.hypot(o.x-player.x,o.z-player.z);if(d<bd){bd=d;best=o}}return best};
  window.goTo=(o,r)=>{setR(r);const d=o.br+r*2.2+5;player.x=o.x;player.z=o.z+d;player.face=Math.PI;player.vx=player.vz=0;away();camPos.set(player.x,40,player.z+40);FR(90)};
  window.SND=[];if(!window.SNDW){window.SNDW=1;const f=sfx;sfx=function(k,o){SND.push(k);return f(k,o)}}
  window.cutFor=o=>{const m=fbModel(o);if(m){fbWant(m,0);fbPump()}return m?m.key:''};0`;
// the worker's cut of a thing's model has come in (a real wait: the worker is a thread of its own)
const cutIn=async(p,key)=>{if(!key)return false;for(let i=0;i<300;i++){if(await p.E(`FB.G.has('${key}')`))return true;await p.waitForTimeout(50)}return false};

// ---- 1. the same smashes give the same score, growth and world-bar counts as before
async function tally(url){const p=await page(url),E=p.E;await E("playSolo()");
  await p.waitForFunction(()=>__ev("state==='play'&&MAPK==='city:solo'"),null,{timeout:120000});
  const r=JSON.parse(await E(`(()=>{paused=true;${HELP};setR(3);player.score=0;const P0={};for(const k in PGT)if(typeof PGT[k]==='number')P0[k]=PGT[k];const k=Math.floor(objs.length/60),L=objs.filter((o,i)=>i%k===0).slice(0,60);let i=0;   /* by their place in the list, so a thing broken before the pause does not shift the choice */
    for(const o of L){breakObj(o,player,i%3===0?'c':true);if(i%5===4)flushBatch(player,0,true);i++}flushBatch(player,0,true);
    const pg={};for(const k in PGT)if(typeof PGT[k]==='number'&&!/^max/.test(k))pg[k]=PGT[k]-(P0[k]||0);return JSON.stringify({n:L.length,ids:L.map(o=>o.ped?'someone walking':o.x.toFixed(2)+'/'+o.z.toFixed(2)).join(','),score:player.score,gp:+player.gp.toFixed(6),rs:+Rof(player.gp).toFixed(6),pg})})()`));
  r.errs=p.errs.slice();await p.context().close();return r}
if(URL0!=='none'){const A=await tally(URL0),B=await tally(URL);
  if(A.ids!==B.ids){const a=A.ids.split(','),b=B.ids.split(',');console.log('different: '+a.map((x,i)=>x!==b[i]?i+' '+x+' '+b[i]:'').filter(Boolean).slice(0,6).join(' | '))}
  ok(A.ids===B.ids&&A.n===60,'both builds break the same 60 Suburban City objects (by place)');
  ok(A.score===B.score&&A.gp===B.gp&&A.rs===B.rs,`same score and growth as before the overhaul: score ${B.score} (was ${A.score}), growth points ${B.gp} (was ${A.gp}), size ${B.rs} (was ${A.rs})`);
  ok(JSON.stringify(A.pg)===JSON.stringify(B.pg),'same Solo world-bar counts: '+JSON.stringify(B.pg));
  ok(!A.errs.length&&!B.errs.length,'no page errors in either build'+(B.errs.length?': '+B.errs[0]:''))}

// ---- 2. Solo, Classic, Battle Royale: small, large, giant
const p=await page(URL),E=p.E;
await E("window.subLoad?Promise.all([subLoad('solo'),subLoad('classic'),subLoad('royale')]).then(()=>1):1");
for(const mode of['solo','classic','royale']){
  await E(`(()=>{if(state!=='menu'){paused=false;leaveMatch()}save.map='city';if('${mode}'==='solo')playSolo();else{MATCH={mode:'${mode}',map:'city',lastMp:null};startGame()}if(BRI.on)briEnd();return 0})()`);
  await p.waitForFunction(()=>__ev("state==='play'&&objs.length>0&&DBR.ok===2"),null,{timeout:120000});
  await E(`paused=true;${HELP}`);const M=await E("MAPK");
  // a small thing: its model cut in the worker first (as the look-ahead does in play), then the smash throws its pieces at once
  let key=await E(`cutFor(find(o=>o.s<1&&o.s>.3&&!o.walk&&!o.drive))`);let cut=await cutIn(p,key);
  let r=JSON.parse(await E(`(()=>{const o=find(o=>o.s<1&&o.s>.3&&!o.walk&&!o.drive);if(!o)return '{}';goTo(o,1.3);SND.length=0;const d0=dLive(),nb=FB.nb,s0=player.score;breakObj(o,player,true);flushBatch(player,0,true);FR(2);
    const e=FB.G.get(fbModel(o).key);return JSON.stringify({k:dxKind(o),s:+o.s.toFixed(2),burst:FB.nb-nb,n:e?e.n:0,live:fbLive(),bits:dLive()-d0,dk:o.dk,ay:o.ay,die:o.die,scored:player.score>s0,snd:SND.slice()})})()`));
  ok(cut&&r.die>=0&&r.burst===1&&r.n>=4&&r.n<=24&&r.live>=r.n&&r.dk==='ch'&&r.ay<.01&&r.scored&&r.snd.length>=1,`${mode} (${M}): a small ${r.k} (size ${r.s}) bursts into its ${r.n} pieces (+${r.bits} bits), not squashed (${r.dk}), with ${r.snd.join('+')}`);
  // a large building: its pieces, dust, shake and a heavier sound; gone (and its pieces settled away) 4 s later
  key=await E(`cutFor(find(o=>(dxKind(o)==='house'||dxKind(o)==='shop')&&o.s>=4&&o.s<9))`);cut=await cutIn(p,key);
  r=JSON.parse(await E(`(()=>{const o=find(o=>(dxKind(o)==='house'||dxKind(o)==='shop')&&o.s>=4&&o.s<9);if(!o)return '{}';goTo(o,5);SND.length=0;const d0=dLive(),sh0=shake,nb=FB.nb;
    breakObj(o,player,true);flushBatch(player,0,true);FR(3);const e=FB.G.get(fbModel(o).key),a={k:dxKind(o),s:+o.s.toFixed(1),dk:o.dk,ay:o.ay,burst:FB.nb-nb,n:e?e.n:0,live:fbLive(),bits:dLive()-d0,shake:+(shake-sh0).toFixed(3),snd:SND.slice()};
    FR(240);a.gone=o.gone;let n=0;if(e&&e.hw){const F=e.A[1].array;for(let i=0;i<e.hw;i++)if(NOW-F[i*4+1]<F[i*4+2]*1.2+.6)n+=e.n}a.after=n;a.others=fbLive();return JSON.stringify(a)})()`));
  ok(cut&&r.burst===1&&r.n>=40&&r.live>=r.n&&r.dk==='ch'&&r.ay<.01&&r.shake>0&&r.snd.length>=3,`${mode}: a ${r.k} (size ${r.s}) bursts into its ${r.n} pieces (+${r.bits} bits, shake +${r.shake}), not squashed or sunk (${r.dk}), sounds ${r.snd.join('+')}`);
  ok(r.gone&&r.after===0,`${mode}: 4 s later the building is gone (${r.gone}) and its pieces have settled away (${r.after} left; ${r.others} pieces in the air from things broken since)`);
  // a giant walking through the city for 6 s, driven by the bot brain, drawing every 4th step; the look-ahead and the worker run as in
  // play (a pause every 6 steps lets the worker's cuts come in)
  await E(`(()=>{setR(11);player.bot=true;botProfile(player,{s:.5,tier:'me',p:'explorer'});player.think=0;window.G0={b:objs.filter(o=>!o.alive||o.gone).length,nb:FB.nb,st:Object.assign({},FB.st),ms:0};
    window.MX={d:0,f:0,sh:0,sq:0,step(){this.d=Math.max(this.d,dLive());this.f=Math.max(this.f,fbLive());this.sh=Math.max(this.sh,shake);for(const o of dying)if(o.die>0&&o.dk!=='ch'&&o.dk!=='fbw'&&dxKind(o)!=='ppl'&&o.ay<.999)this.sq++}};return 0})()`);
  for(let i=0;i<60;i++){await E("(()=>{const t0=performance.now();FR(6,4);G0.ms+=performance.now()-t0;return 0})()");await p.waitForTimeout(15)}
  r=JSON.parse(await E(`(()=>{player.bot=false;const s=FB.st,a={broken:objs.filter(o=>!o.alive||o.gone).length-G0.b,bursts:FB.nb-G0.nb,waited:s.wait-G0.st.wait,late:s.late-G0.st.late,over:s.over-G0.st.over,maxPieces:MX.d,cap:Math.round(DBR.max),
    maxBurst:MX.f,squashed:MX.sq,shake:+MX.sh.toFixed(2),shCap:+(3+camPos.distanceTo(camLook)*.012).toFixed(2),ms:+(G0.ms/360).toFixed(2),kept:FB.G.size,MB:+(FB.bytes/1e6).toFixed(1)};window.MX=null;return JSON.stringify(a)})()`));
  ok(r.broken>=20&&r.bursts>=10&&r.squashed===0&&r.maxPieces<=r.cap&&r.shake<=r.shCap&&r.MB<=24,`${mode}: a giant smashes ${r.broken} things in 6 s: ${r.bursts} bursts (${r.waited} waited a moment for their cut, ${r.late} too late, ${r.over} over the budget), none squashed; `+
    `at most ${r.maxBurst} pieces and ${r.maxPieces} bits in flight (bit budget ${r.cap}), shake at most ${r.shake} (cap ${r.shCap}); ${r.kept} models kept (${r.MB} MB); ${r.ms} ms per step with drawing (software GPU)`);
  // respawn: whether a thing burst at once or stood a moment waiting for its cut, it comes back after its old time (the dying time plus
  // the wait equals 0.22 s plus the old wait); the models are dropped first, so some of these wait
  r=JSON.parse(await E(`(()=>{const L=[];const tk=k=>find(o=>dxKind(o)===k);for(const k of['prop','car','house','shop','tower']){const o=tk(k);if(o)L.push(o)}for(const o of L.slice(2)){const e=FB.G.get(fbModel(o).key);if(e)fbDrop(e)}setR(6);const t0=NOW,R=[];
    for(const o of L){o.tB=NOW;breakObj(o,player,true)}flushBatch(player,0,true);for(let i=0;i<300&&L.some(o=>!o.gone);i++){FR(1);for(const o of L)if(o.gone&&o.tH==null){o.tH=NOW;o.r0=o.rt}}
    for(const o of L){const w=o.tH-o.tB+o.r0-.22,lo=o.lmk?26:o.bld?14:(o.drive||o.walk||o.path)?6:8,hi=o.lmk?34:o.bld?22:(o.drive||o.walk||o.path)?12:15;R.push({k:dxKind(o),dk:o.dk,die:+(o.tH-o.tB).toFixed(2),wait:+w.toFixed(2),lo,hi,ok:w>=lo-.04&&w<=hi+.04})}return JSON.stringify(R)})()`));
  ok(r.length>=3&&r.every(x=>x.ok),`${mode}: respawn times keep their old ranges: `+r.map(x=>`${x.k} dying ${x.die} s, then ${x.wait} s (${x.lo}-${x.hi})`).join('; '));
  await E("paused=false;0")}
ok(!p.errs.length,'no page errors'+(p.errs.length?': '+p.errs.slice(0,3).join(' | '):''));
console.log(bad?'FAILED '+bad:'ALL PASS');await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('FAIL exception '+e.message);process.exit(1)});
