// results: records and achievement progress rows, skip, Return to Lobby; pause card switches
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:500,xp:9000,tut:2,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',mode:'classic',abil:['shield','jump'],matches:14,wins:3,st:{rc:{objs:1,sq:0,atk:0,elim:0},objs:40}}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e.stack||e).slice(0,500)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,300))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:180000});
const E=s=>p.evaluate(s=>__ev(s),s);let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
await E("for(const id of['lvup','unlock','tutDone'])$(id).classList.add('hide');save.fresh=false;save.pend=[];save.pendMaps=[];0");await p.waitForTimeout(500);
await E("MATCH={mode:'classic',map:save.map};startGame();0");await p.waitForTimeout(2000);
// pause card
await E("pauseGame();0");await p.waitForTimeout(500);ok((await E("!$('pause').classList.contains('hide')&&$('pzSfx').getAttribute('aria-checked')==='true'&&$('pzHapt').getAttribute('aria-checked')==='true'")),'pause shows Sound On and Vibration On');
await p.screenshot({path:'shots/res_pause.png'});
await p.tap('#pzSfx');ok((await E("save.sfx===false&&$('pzSfx').getAttribute('aria-checked')==='false'&&$('pzSfx').querySelector('em').textContent==='Off'&&$('sfxBtn').getAttribute('aria-checked')==='false'")),'Sound off from pause (Settings agrees)');
await p.tap('#pzHapt');ok((await E("save.hapt===false&&$('pzHapt').getAttribute('aria-checked')==='false'&&$('haptBtn').getAttribute('aria-checked')==='false'")),'Vibration off from pause (Settings agrees)');
await p.screenshot({path:'shots/res_pause_off.png'});
await p.tap('#pzSfx');await p.tap('#pzHapt');ok((await E("save.sfx!==false&&save.hapt!==false")),'both back on');
await p.tap('#pzMus');ok((await E("save.mus===false&&$('pzMus').getAttribute('aria-checked')==='false'&&$('musBtn').getAttribute('aria-checked')==='false'")),'Music off from pause (Settings agrees)');
await p.tap('#pzMus');ok((await E("save.mus!==false&&$('pzMus').querySelector('em').textContent==='On'")),'Music back on');
await p.tap('#pzResume');await p.waitForTimeout(300);ok((await E("!paused")),'Resume continues');
// a match end with a record and achievement progress
await E("objs.filter(o=>o.alive&&o.cat==='small').slice(0,6).forEach(o=>breakObj(o,player));0");
await E("for(const h of heads)h.score=h.bot?100:5200;player.score=5200;timeLeft=0.01;0");await p.waitForTimeout(1600);
const R=JSON.parse(await E("JSON.stringify({rec:LASTR.rec,achP:LASTR.achP,rc:save.st.rc,objs:LASTR.r.objs})"));console.log(JSON.stringify(R));
ok(R.rec.includes('objs')&&R.rc.objs===R.objs&&R.objs>=2,'most objects in one match is a new record ('+R.objs+')');
ok(R.achP.length>0&&R.achP.every(x=>x.a>x.b),'achievement progress listed: '+R.achP.map(x=>x.id+' '+x.b+'→'+x.a+'/'+x.g).join(', '));
await p.waitForTimeout(2500);await p.screenshot({path:'shots/res_mid.png'});
await p.tap('#rsBody');await p.waitForTimeout(800);
const rows=await E("JSON.stringify([...document.querySelectorAll('#rsBody .rrow')].map(d=>d.className.replace('ncard rrow ','')))");console.log(rows);
ok(rows.includes('"rc"')&&rows.includes('"ap"'),'results show the record and achievement progress rows');
ok((await E("RS.done&&$('rsSkip').textContent===''")),'tap skips to the end');
await p.evaluate(()=>{const b=document.getElementById('rsBody');b.scrollTop=b.scrollHeight});await p.waitForTimeout(400);await p.screenshot({path:'shots/res_end.png'});
ok((await E("$('home').textContent.trim()"))==='Return to Lobby','button reads Return to Lobby');
await p.tap('#home');await p.waitForTimeout(800);ok((await E("state==='menu'&&!$('start').classList.contains('hide')")),'Return to Lobby works');
// a second match without beating the record shows no record row
await E("for(const id of['lvup','unlock','tutDone'])$(id).classList.add('hide');0");await E("MATCH={mode:'classic',map:save.map};startGame();0");await p.waitForTimeout(1500);
await E("for(const h of heads)h.score=h.bot?100:300;player.score=300;timeLeft=0.01;0");await p.waitForTimeout(1600);
const R2=JSON.parse(await E("JSON.stringify({rec:LASTR.rec,rc:save.st.rc})"));ok(!R2.rec.includes('objs')&&R2.rc.objs===R.rc.objs,'no record when not beaten; record kept');
console.log(fails?fails+' FAILED':'ALL PASS');console.log(errs.length?errs:'no errors');await b.close()})();
