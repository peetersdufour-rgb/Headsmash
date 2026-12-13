// camera zoom over a whole match: how far it pulls back, how fast it changes, and how often it turns from out to in
const {chromium}=require('playwright');
(async()=>{const URL=process.env.URL||'http://localhost:8765/index.html';
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:0,tut:1,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',abil:['shield','jump']}))});
await p.goto(URL);await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:180000});
for(const mode of ['classic','royale','giant']){
const r=await p.evaluate(mode=>__ev(`(()=>{Math.random=(a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(9);
  save.map='city';MATCH={mode:'${mode}',map:save.map};startGame();player.bot=true;botProfile(player,{s:.45,tier:'me',p:'explorer'});paused=true;pauseDraw=0;
  const dt=1/30;let st=0,prevD=0,prevZ=null,rev=0,maxRate=0,zmax=1,ser=[],dir=0;const cd=()=>Math.hypot(camPos.x-camLook.x,camPos.y-camLook.y,camPos.z-camLook.z);
  while(state==='play'&&st<30*200){T+=dt;update(dt,T);updateCamera(dt,T);st++;if(BRI.on||player.out)continue;const z=CAMZ.zf;zmax=Math.max(zmax,z);
    if(prevZ!=null){const d=z-prevZ;maxRate=Math.max(maxRate,Math.abs(d)/dt);if(Math.abs(d)>1e-4){const s=Math.sign(d);if(dir&&s!==dir)rev++;dir=s}}prevZ=z;
    if(st%150===0)ser.push(+player.rs.toFixed(1)+':'+z.toFixed(3))}
  paused=false;const out={mode:'${mode}',secs:+(st/30).toFixed(0),rs:+player.rs.toFixed(2),zmax:+zmax.toFixed(3),maxRatePerSec:+maxRate.toFixed(3),turns:rev,ser:ser.join(' ')};endGame&&state==='play'&&endGame();return out})()`),mode);
console.log(JSON.stringify(r));await p.evaluate(()=>__ev("if(state!=='menu'){try{toMenu()}catch(e){}}"))}
console.log('errors:',errs.slice(0,4).join('\n'));await b.close()})();
