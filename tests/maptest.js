// world map flow: open, islands drawn lazily, preview, select a world, locked world stays locked
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({coins:1000,owned:['robot','classic'],skin:'robot',fx:'classic',best:9000,map:'city',v:3,xp:3600,lvClaim:9,maps:['city','tropical'],wins:3,matches:12}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:120000});
const E=s=>p.evaluate(s=>__ev(s),s);let ok=0,bad=0;const chk=(n,c)=>{c?ok++:bad++;console.log((c?'PASS ':'FAIL ')+n)};
// tap through the welcome / level-up / new-map celebrations like a player would, until none is waiting
for(let k=0;k<30;k++){const s=await E("({lv:!$('lvup').classList.contains('hide'),ul:!$('unlock').classList.contains('hide'),q:!!save.welcome||save.pend.length>0||save.pendMaps.length>0})");
  if(s.lv)await E("$('luGo').click()");else if(s.ul)await E("$('ulLater').click()");else if(!s.q)break;await p.waitForTimeout(700)}
await E("$('mapsBtn').click()");await p.waitForTimeout(300);
chk('maps sheet opens',await E("!$('maps').classList.contains('hide')"));
chk('five islands',await E("document.querySelectorAll('#mapWorld .isle').length===5"));
chk('current island first in queue',await E("!!ISLE.city||isleQ[0]!=='city'"));
const t0=Date.now();await p.waitForFunction(()=>__ev("MAPORDER.every(m=>ISLE[m])"),null,{timeout:60000});console.log('islands drawn in',Date.now()-t0,'ms');
chk('every island image shown',await E("[...document.querySelectorAll('#mapWorld .isle img')].every(i=>i.classList.contains('iok')&&i.src.startsWith('data:image/png'))"));
chk('locked islands marked',await E("['frozen','neon','royal'].filter(m=>!pgMapOpen(m)).every(m=>document.querySelector(`.isle[data-m=${m}]`).classList.contains('lock'))"));
chk('pin on current',await E("!!document.querySelector('.isle.cur[data-m=city] .ipin')"));
// locked preview
await p.tap('.isle[data-m=royal]');await p.waitForTimeout(450);
chk('preview opens',await E("$('mapPrev').classList.contains('open')&&$('mpName').textContent==='Royal Kingdom'"));
chk('locked select disabled',await E("$('mpGo').disabled"));
await E("$('mpGo').click()");await p.waitForTimeout(700);chk('locked tap does nothing',await E("save.map==='city'&&MAPID==='city'"));
await p.tap('#mpX');await p.waitForTimeout(450);chk('close button',await E("!$('mapPrev').classList.contains('open')"));
// open world
await p.tap('.isle[data-m=tropical]');await p.waitForTimeout(450);
chk('open select enabled',await E("!$('mpGo').disabled&&$('mpGo').textContent.includes('Select')"));
await p.tap('#mpGo');await p.waitForTimeout(1600);
chk('map chosen and saved',await E("save.map==='tropical'&&Object.keys(localStorage).some(k=>(localStorage.getItem(k)||'').includes('\"map\":\"tropical\"'))"));
chk('world rebuilt',await E("MAPID==='tropical'"));
chk('sheet closed after select',await E("$('maps').classList.contains('hide')"));
// reopen: pin moves, scroll lands near it
await E("$('mapsBtn').click()");await p.waitForTimeout(400);
chk('pin moved',await E("!!document.querySelector('.isle.cur[data-m=tropical] .ipin')&&!document.querySelector('.isle[data-m=city] .ipin')"));
await p.tap('.isle[data-m=tropical]');await p.waitForTimeout(450);chk('current shows Selected',await E("$('mpGo').disabled&&$('mpGo').textContent.includes('Selected')"));
await p.tap('#mapPrevBg',{position:{x:200,y:60}});await p.waitForTimeout(450);chk('backdrop closes',await E("!$('mapPrev').classList.contains('open')"));
await E("document.querySelector('[data-close=maps]').click()");await p.waitForTimeout(300);chk('back closes',await E("$('maps').classList.contains('hide')"));
// a match on the chosen world still runs
await E("MATCH={mode:'classic',map:save.map};startGame()");await p.waitForTimeout(1500);chk('match starts on tropical',await E("state==='play'&&MAPID==='tropical'"));
console.log(ok,'pass',bad,'fail');console.log(errs.length?'ERRORS\n'+errs.join('\n'):'no page errors');await b.close()})();
