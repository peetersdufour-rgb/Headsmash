// Low Power Mode and slow phones, simulated: the game's real loop (loopBody) runs on a made-up clock of a made-up phone; only the drawing and the game step are
// left out. A phone = the time its GPU needs for a picture at 2.25x sharpness, and the frames a second its browser allows.     node captest.js
const {chromium}=require('playwright');let fails=0;const T=(ok,m)=>{console.log((ok?'PASS ':'FAIL ')+m);if(!ok)fails++};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:200,height:300},deviceScaleFactor:3}),p=await c.newPage(),errs=[],E=s=>p.evaluate(s=>__ev(s),s);p.on('pageerror',e=>errs.push(String(e)));
await p.addInitScript(()=>{localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-save',JSON.stringify({v:7,tut:1,cbt:1,coins:0,owned:['robot'],skin:'robot',map:'city',maps:['city'],prA:1.5,gq:'auto'}))});
await p.goto(process.env.URL||'http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev("objs.length>0&&introGone&&state==='menu'"),null,{timeout:60000});
T(await E('prCur===2.25&&save.prV===1'),'a sharpness lowered by the old rule is put right once (1.5 -> '+await E('prCur')+')');
await E(`window.requestAnimationFrame=()=>0;0`);await p.waitForTimeout(300);
await E(`(()=>{const no=()=>{};update=updateCamera=audFrame=lobbyUpdate=occUpdate=renderObjs=pFlush=dbFlush=fbFlush=updateOverlay=tutFrame=glCheck=no;audFrame=()=>{clock+=S.js*.95};setPR=p=>{p=clamp(Math.round(p*4)/4,prLo,prHi);prCur=p};
  let clock=performance.now(),busy=0,sk=0,run=0,drawn=0;performance.now=()=>clock;window.S={gpu:8,cap:60,js:3,drew:0,mxs:0,skips:0,fr:0,pr:[]};
  renderFrame=()=>{S.drew=1};
  // the display runs at 60; a frame waits for the slot after the GPU has finished the one before, and for the browser's own limit
  window.go=(sec,o)=>{Object.assign(S,{mxs:0,skips:0,fr:0},o);const J=S.jit||0;for(const e=clock+sec*1000;clock<e;){const t0=clock;S.drew=0;loopBodyAt(t0);clock=t0+S.js;const g=S.drew?S.gpu*(prCur/2.25)**2:0;if(!S.drew&&!paused){sk++;S.skips++;S.mxs=Math.max(S.mxs,sk)}else sk=0;S.fr++;
      const min=1000/S.cap,need=Math.max(min,g,S.js),slot=S.cap===30?min*Math.ceil(need/min-.02):1000/60*Math.ceil(need/(1000/60)-.02);clock=t0+slot+(Math.random()-.5)*J}
    return JSON.stringify({pr:prCur,on:FCAP.on,fps:+(S.fr/sec).toFixed(0),skips:S.skips,mxs:S.mxs,sv:save.prA||0,q:dxQ()})};
  window.loopBodyAt=t=>loopBody(t);const reset=()=>{Object.assign(FCAP,{on:false,n:0,k:0,mn:9,at:-99,wait:20,t:0,s60:0,idle:0});delete save.prA;gqApply('auto');cpuE=.004;last=clock;paused=false;clock+=16.7};window.reset=reset;window.loopBody0=loopBody;return 0})()`);
const go=(s,o)=>E(`(()=>{return go(${s},${JSON.stringify(o||{})})})()`).then(JSON.parse),reset=()=>E('reset();0');
await reset();let r=await go(20,{gpu:9,cap:60,jit:1});T(r.pr===2.5&&!r.on&&r.skips===0,'a fast phone: full sharpness, no picture left out '+JSON.stringify(r));
await reset();r=await go(1.5,{gpu:16,cap:30,jit:1.5});T(r.on&&r.skips===3&&r.mxs===3&&r.pr===2.25,'Low Power Mode is recognised in 1.5 seconds, with three pictures left out once '+JSON.stringify(r));
r=await go(60);T(r.on&&r.pr===2.5&&r.skips===0&&r.q===1&&!r.sv,'a minute later: sharp, all pieces, no more pictures left out, nothing remembered '+JSON.stringify(r));
r=await go(30,{gpu:9,cap:60});T(!r.on&&r.pr>=2.25&&r.fps>57,'Low Power Mode off again: 60 a second '+JSON.stringify(r));
r=await go(6,{gpu:12,cap:30});T(r.on&&r.pr>=2.25,'switched on in the middle of a match '+JSON.stringify(r));
await reset();r=await go(40,{gpu:24,cap:60,jit:1.5});T(!r.on&&r.pr===1.75&&r.fps>50&&r.sv===1.75,'a phone whose GPU really is too slow: still made faster by a little less sharpness '+JSON.stringify(r));
await reset();r=await go(60,{gpu:52,cap:30,jit:1.5});T(r.pr<2.25&&r.pr>=1.5&&r.fps>=27,'a slow GPU in Low Power Mode: only as much less as 30 a second needs '+JSON.stringify(r));
await reset();r=await go(60,{gpu:60,cap:60,jit:1.5});T(!r.on&&r.pr===1.5&&r.skips<=12,'a very slow phone is not taken for Low Power Mode '+JSON.stringify(r));
await reset();await E('paused=true;pauseDraw=0;0');r=await go(1,{gpu:9,cap:30});T(r.on,'the pause screen tells it too, without leaving anything out '+JSON.stringify(r));await E('paused=false;0');
await reset();await E('cpuE=.0247;ftE=1/30;0');r=await go(20,{gpu:9,cap:60,js:26});T(!r.on&&r.pr===2.25&&r.skips===0,'a slow processor does not cost sharpness '+JSON.stringify(r));
T(!errs.length,'no errors '+errs.slice(0,2).join(' | '));console.log(fails?fails+' FAILED':'ALL PASS');await b.close()})().catch(e=>{console.log('ERR',String(e).slice(0,700));process.exit(1)});
