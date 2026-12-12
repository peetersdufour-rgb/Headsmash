// in-game trails: the player runs with each trail in turn; screenshots shots/tr_<id>.png; checks bots wear some and nothing errors
const {chromium}=require('playwright');
const LIST=(process.env.TR||'tr_flame,tr_neon,tr_dust,tr_hearts,tr_bolt,tr_stars').split(',');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:500,xp:2000,tut:2,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',mode:'classic',abil:['shield','jump']}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e.stack||e).slice(0,500)));p.on('console',m=>{if(m.type()==='error'||/WebGL|shader|GL_/i.test(m.text()))errs.push(m.type()+': '+m.text().slice(0,300))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:180000});
const E=s=>p.evaluate(s=>__ev(s),s);
await E("for(const id of['lvup','unlock','tutDone'])$(id).classList.add('hide');save.fresh=false;save.pend=[];save.pendMaps=[];0");
const out={};const ALL=JSON.parse(await E("JSON.stringify(Object.keys(TRAILS).map(k=>k+':'+TRAILS[k].k))"));console.log(ALL.join(' '));
await E(`save.trails=Object.keys(TRAILS);save.trail='${LIST[0]}';MATCH={mode:'classic',map:save.map};startGame();0`);await p.waitForTimeout(1500);await E("keys.w=true;0");
for(const id of (process.env.TR?LIST:ALL.map(x=>x.split(':')[0]))){await E(`player.trail='${id}';player.prot=99;0`);await p.waitForTimeout(2600);
  out[id]=await E(`JSON.stringify({mine:player.trail,bots:heads.filter(h=>h.bot&&h.trail).length,of:heads.length-1,v:Math.hypot(player.vx,player.vz).toFixed(1),rs:player.rs.toFixed(2),live:(()=>{let n=0;for(let i=0;i<PK.length/4;i++){const t=PU.uT.value-PK[i*4];if(PK[i*4+3]>3.5&&t>=0&&t<PK[i*4+1])n++}return n})()})`);
  await p.screenshot({path:`shots/tr_${id}.png`});if(Math.abs(await E('player.x'))>150)await E("player.x=0;player.z=0;0")}
console.log(JSON.stringify(out,null,1));console.log(errs.length?errs:'no errors');await b.close()})();
