// Restore-point safety: a save upgraded and played in this build still opens in the previous live build (2026-12-25a, the
// way back in PROGRESS.md) with every bit of progress, a match played there is saved normally, and coming back to this build afterwards keeps
// everything with nothing paid twice (levels, world bars, free spins, the refund for smash effects).
// node rbtest.js   env OLD: the previous build served next to index.html (default live25a.html; make it with
//   ./sync.sh <path to the 2026-12-25a index.html> and copy site/index.html to site/live25a.html, then sync this build again);
//   OLDB: that build's number (default 2026-12-25a)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};const OLD=process.env.OLD||'live25a.html',OLDB=process.env.OLDB||'2026-12-25a';
// a level-35 player of the live game who opened three worlds by level
const old={v:3,coins:1234,xp:24000,lvClaim:0,tut:1,tutR:1,owned:['robot','classic','ninja','ninja~gold','pumpkin','confetti'],skin:'ninja',fx:'confetti',map:'frozen',
  maps:['city','tropical','frozen'],titles:['rookie','street'],icons:['star','pc_robot','pc_ninja','pc_pumpkin'],abil:['magnet','double'],achD:['win1','m10','o1k'],matches:40,wins:9,
  best:15000,bestM:{classic:15000,royale:9000},life:300000,st:{objs:5000,xpT:24000,md:{classic:30,royale:10},wm:{classic:7,royale:2}}};
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await ctx.addInitScript(s=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify(s))},old);
const p=await ctx.newPage();let errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error'&&!/WebSocket|favicon|Failed to load resource/.test(m.text()))errs.push(m.text().slice(0,200))});
const E=s=>p.evaluate(s=>__ev(s),s);
const load=async u=>{await p.goto('http://localhost:8765/'+u);await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:150000})};
const snap=()=>E('JSON.parse(JSON.stringify(save))');
const finish=async()=>{await E('timeLeft=0.4;0');await p.waitForFunction(()=>__ev("state!=='play'"),null,{timeout:60000});await p.waitForTimeout(1500)};
// 1. this build: the upgrade, then one Solo match
await load('index.html');ok((await E('BUILD'))!==OLDB,'this build opened ('+await E('BUILD')+')');
await E("save.lvClaim=lvInfo(save.xp).L;save.pend=[];persist();0");
await E('playSolo()');for(let i=0;i<60&&!await E("state==='play'");i++)await p.waitForTimeout(250);await p.waitForTimeout(400);ok(await E("state==='play'&&MODE.id==='solo'"),'a Solo match runs in this build');
await E('player.score+=9000;0');await finish();await E("for(const id of['pirate','dragonga'])pgGive({t:'char',id},'Test');save.rv=[];save.skin='dragonga';persist();0");
const A=await snap();const LVA=await E('lvInfo(save.xp).L');ok(A.v===7&&A.wp>375000&&A.st.so.m===1,'upgraded and paid World Points for one Solo match (wp '+A.wp+')');
ok(!errs.length,'no errors in this build'+(errs.length?': '+errs.join(' | '):''));errs=[];
// 2. the previous live build reads the same save
await load(OLD);const oldCandy=await E("typeof PACKS!=='undefined'&&!!PACKS.candy");ok((await E('BUILD'))===OLDB,'the previous live build opened ('+await E('BUILD')+')');
const B=await snap();
ok(B.xp===A.xp&&B.coins===A.coins&&B.lvClaim===A.lvClaim,'XP, level and coins kept ('+B.xp+' XP, '+B.coins+' coins)');
ok(B.owned.includes('robot')&&B.skin==='robot'&&JSON.stringify(B.abil)===JSON.stringify(A.abil),'a character the previous build does not know: the robot plays there; abilities kept and still equipped');
ok(JSON.stringify(B.achD)===JSON.stringify(A.achD)&&A.maps.every(m=>B.maps.includes(m)),'achievements and open worlds kept');
ok(B.wp===A.wp&&JSON.stringify(B.st.so)===JSON.stringify(A.st.so),'World Points and Solo stats are left in the save untouched');
const lv=await E("$('lobLvNum')?$('lobLvNum').textContent:(document.querySelector('.lvnum,#lvNum')||{}).textContent");
ok(String(lv).trim()===String(LVA),'the previous build shows the same level in its lobby ('+lv+')');
await E("save.mode='classic';startGame()");await p.waitForTimeout(800);ok(await E("state==='play'"),'a Classic match starts in the previous build');
await p.waitForTimeout(2000);await finish();
const C=await snap();ok(C.xp>B.xp&&C.matches===B.matches+1,'the match there is paid and saved ('+(C.xp-B.xp)+' XP)');
const raw=await p.evaluate(()=>JSON.parse(localStorage.getItem('headsmash-save')));console.log('     what the previous build writes: version '+raw.v+', characters '+raw.owned.join(',')+', free spins '+JSON.stringify(raw.tk));ok(raw.wp===A.wp,'the previous build writes the save back with the World Points still in it');
ok(!errs.length,'no errors in the previous build'+(errs.length?': '+errs.join(' | '):''));errs=[];
// 3. back to this build
await load('index.html');const D=await snap();const floor=await E(`Math.max(${C.wp},...${JSON.stringify(C.maps)}.map(m=>PRG.wp[m]||0))`);
const lvOpen=C.maps.filter(m=>!A.maps.includes(m));
console.log('     open worlds: this build '+A.maps.join(',')+' | previous build '+C.maps.join(',')+' | back here '+D.maps.join(',')+'; celebrations queued: previous build '+(C.pendMaps.join(',')||'none')+', back here '+(D.pendMaps.join(',')||'none'));
ok(D.v===7&&D.xp===C.xp&&D.coins>=C.coins&&D.coins<=C.coins+3000&&D.matches===C.matches&&D.lvClaim===C.lvClaim&&D.pend.length===C.pend.length,'back in this build: XP, level, coins and matches as the previous build left them, no level reward paid again ('+D.xp+' XP)');
ok(C.maps.every(m=>D.maps.includes(m))&&D.wp===floor,'every world open there stays open'+(lvOpen.length?', and World Points rise to the total of '+lvOpen.join(',')+' (opened by level there), the upgrade\'s rule: '+C.wp+' -> '+D.wp:' (World Points '+D.wp+')'));
ok(await E("(()=>{const W=wpInfo();return !W.nx||!save.maps.includes(W.nx)})()"),'the World Journey points to a world that is still closed ('+(await E('wpInfo().nx'))+')');
ok(JSON.stringify(D.pendMaps)===JSON.stringify(C.pendMaps),'no world celebration added (the one the previous build left queued plays once)');
ok(!D.tk&&D.owned.join()===A.owned.join()&&(await E("save.owned.every(x=>chOf(x))&&!('fx' in save)&&!('accs' in save)")),'the same characters as before the detour, nothing refunded twice ('+A.owned.join(',')+' -> '+D.owned.join(',')+', '+(D.coins-C.coins)+' coins for what the previous build gave)');
ok(C.achD.every(x=>D.achD.includes(x))&&new Set(D.achD).size===D.achD.length,'every achievement kept, none listed twice ('+D.achD.length+')');
ok(!errs.length,'no errors on the way back'+(errs.length?': '+errs.join(' | '):''));
errs=[];
// 4. a world the previous build does not know (Candy Kingdom, new in 2026-12-24a) is chosen, half filled, its celebration still waiting
if(!oldCandy&&await E("typeof PACKS!=='undefined'&&!!PACKS.candy")){await E("save.maps.includes('candy')||save.maps.push('candy');save.map='candy';save.wbar.candy=30000;save.pendMaps=['candy'];persist();0");
  await load(OLD);ok(await E("save.map==='city'&&MAPID==='city'"),'the previous build plays in Suburban City instead');
  await E("$('mapsBtn').click();0");await p.waitForTimeout(1200);await E("for(const e of document.querySelectorAll('[data-close]'))if(e.offsetParent)e.click();playSolo();0");for(let i=0;i<60&&!await E("state==='play'");i++)await p.waitForTimeout(250);await p.waitForTimeout(500);ok(await E("state==='play'&&MAPID==='city'"),'its Worlds page opens and Solo starts');
  await E('player.score+=3000;0');await finish();ok(!errs.length,'no errors there'+(errs.length?': '+errs.join(' | '):''));errs=[];
  await load('index.html');const F=await snap();ok(F.maps.includes('candy')&&F.wbar.candy===30000,'coming back, Candy Kingdom is still open with its progress ('+F.maps.join(',')+', '+JSON.stringify(F.wbar)+')');
  await E("save.map='candy';persist();0");await load('index.html');ok(await p.waitForFunction(()=>__ev("MAPK==='candy:solo'"),null,{timeout:90000}).then(()=>1,()=>0),'and can be chosen again');ok(!errs.length,'no errors'+(errs.length?': '+errs.join(' | '):''))}
console.log(bad?bad+' FAILED':'ALL PASS');await b.close()})().catch(e=>{console.log('FAIL exception',String(e).split('\n')[0]);process.exit(1)});
