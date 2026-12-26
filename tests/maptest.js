// Worlds page: the released worlds (Suburban City, Candy Kingdom), the rest under a COMING SOON overlay that cannot be opened (whatever an older save had unlocked), islands
// drawn lazily, previews; then the untouched worlds are released on the page only, to check that they still load and play
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({coins:1000,owned:['robot','classic'],skin:'robot',fx:'classic',best:9000,map:'tropical',v:4,tut:1,cbt:1,xp:3600,lvClaim:99,maps:['city','tropical'],mm:{tropical:3},bestW:{tropical:8800},wbar:{city:75000,tropical:21000},wins:3,matches:12}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:120000});
const E=s=>p.evaluate(s=>__ev(s),s);let ok=0,bad=0;const chk=(n,c)=>{c?ok++:bad++;console.log((c?'PASS ':'FAIL ')+n)};
for(let k=0;k<30;k++){const s=await E("({lv:!$('lvup').classList.contains('hide'),ul:!$('unlock').classList.contains('hide'),q:!!save.welcome||save.pend.length>0||save.pendMaps.some(mapLive)})");
  if(s.lv)await E("$('luGo').click()");else if(s.ul)await E("$('ulLater').click()");else if(!s.q)break;await p.waitForTimeout(700)}
chk('a save on an unreleased world comes back to Suburban City; the world that came later is open',await E("save.map==='city'&&save.maps.join()==='city,tropical,candy'"));
await E("$('mapsBtn').click()");await p.waitForTimeout(300);
chk('worlds page opens',await E("!$('maps').classList.contains('hide')"));
chk('seven islands, Candy Kingdom the second, Toybox Town the third',await E("[...document.querySelectorAll('#mapWorld .isle')].length===7&&MAPORDER.slice(0,3).join()==='city,candy,toybox'"));
chk('current island first in queue',await E("!!ISLE.city||isleQ[0]!=='city'"));
const t0=Date.now();await p.waitForFunction(()=>__ev("MAPORDER.every(m=>ISLE[m])"),null,{timeout:60000});console.log('islands drawn in',Date.now()-t0,'ms');
chk('every island image shown',await E("[...document.querySelectorAll('#mapWorld .isle img')].every(i=>i.classList.contains('iok')&&i.src.startsWith('data:image/png'))"));
chk('four worlds under COMING SOON, with a lock',await E("[...document.querySelectorAll('#mapWorld .isle.soon')].map(e=>e.dataset.m).sort().join()==='frozen,neon,royal,tropical'&&[...document.querySelectorAll('#mapWorld .isle.soon')].every(e=>/COMING SOON/.test(e.textContent)&&e.querySelector('.isl svg'))"));
chk('Suburban City and Candy Kingdom have none',await E("!document.querySelector('.isle[data-m=city],.isle[data-m=candy]').classList.contains('soon')&&!document.querySelector('.isle[data-m=candy]').classList.contains('soon')"));
chk('stars already earned there are still shown',await E("document.querySelectorAll('.isle[data-m=tropical] .stars .ic').length===5"));
chk('no progress towards them',await E("![...document.querySelectorAll('#mapWorld .isle.soon')].some(e=>/%/.test(e.textContent))"));
chk('header: the journey stands at Candy Kingdom, Toybox Town comes after it: '+await E("$('mapProg').textContent"),await E("/Candy Kingdom/.test($('mapProg').textContent)&&/0%/.test($('mapProg').textContent)&&/Toybox Town/.test($('mapProg').textContent)"));
await E("save.wbar.candy=PRG.bar.candy;save.maps.push('toybox');save.wbar.toybox=PRG.bar.toybox;renderMaps()");chk('header with a full Toybox Town bar: complete, next world coming soon: '+await E("$('mapProg').textContent"),await E("/Toybox Town/.test($('mapProg').textContent)&&/100%/.test($('mapProg').textContent)&&/World Complete — Next World Coming Soon/.test($('mapProg').textContent)"));await E("save.wbar.candy=save.wbar.toybox=0;save.maps=save.maps.filter(m=>m!=='toybox');renderMaps()");
chk('pin on current',await E("!!document.querySelector('.isle.cur[data-m=city] .ipin')"));
for(const m of['tropical','royal']){await p.tap(`.isle[data-m=${m}]`);await p.waitForTimeout(450);
  chk(m+': preview says it is coming',await E(`$('mapPrev').classList.contains('open')&&$('mpName').textContent===MAPS['${m}'].n&&/COMING SOON/.test($('mpCov').textContent)&&/future update/.test($('mpReq').textContent)`));
  chk(m+': button disabled',await E("$('mpGo').disabled&&/Coming soon/.test($('mpGo').textContent)"));
  if(m==='tropical')chk('and what was earned there is kept',await E("/progress is kept/i.test($('mpReq').textContent)&&/8,800/.test($('mpReq').textContent)"));
  await E("$('mpGo').click();mpGoTest=0;0").catch(()=>{});await p.waitForTimeout(500);chk(m+': tapping it does nothing',await E("save.map==='city'&&MAPID==='city'"));
  await E("mapPrevClose()");await p.waitForTimeout(350)}
await p.tap('.isle[data-m=city]');await p.waitForTimeout(450);chk('Suburban City: Selected',await E("$('mpGo').disabled&&$('mpGo').textContent.includes('Selected')"));
await p.tap('#mpX');await p.waitForTimeout(450);chk('close button',await E("!$('mapPrev').classList.contains('open')"));
await E("document.querySelector('[data-close=maps]').click()");await p.waitForTimeout(300);chk('back closes',await E("$('maps').classList.contains('hide')"));
await E("playSolo()");await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000}).catch(()=>{});chk('PLAY SOLO: Suburban City',await E("state==='play'&&MAPID==='city'"));await E("leaveMatch()");await p.waitForTimeout(300);
// released (on this page only): select it, play it, and every other world still loads and runs
await E("PLAYABLE.push('tropical','frozen','neon','royal');pgWorldSync(save);save.pendMaps=[];$('mapsBtn').click()");await p.waitForTimeout(700);
chk('released: the overlay is gone',await E("!document.querySelector('.isle[data-m=tropical]').classList.contains('soon')"));
await p.tap('.isle[data-m=tropical]');await p.waitForTimeout(450);chk('and it can be selected',await E("!$('mpGo').disabled&&$('mpGo').textContent.includes('Select')"));await p.tap('#mpGo');await p.waitForTimeout(1600);
chk('world chosen, saved and built',await E("save.map==='tropical'&&MAPID==='tropical'&&Object.keys(localStorage).some(k=>(localStorage.getItem(k)||'').includes('\"map\":\"tropical\"'))"));
for(const m of['tropical','frozen','neon','royal'])for(const md of['solo','classic']){await E(`MATCH={mode:'${md}',map:'${m}',lastMp:''};startGame()`);await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000}).catch(()=>{});
  const r=await E(`(()=>{paused=true;player.gp=400;for(let i=0;i<240;i++){T+=1/30;player.x+=Math.sin(i/9)*.6;update(1/30,T);updateCamera(1/30,T)}paused=false;return {m:MAPID,n:objs.length,sp:[...new Set(objs.map(o=>spOf(o.need)))].sort((a,b)=>a-b),pw:$('pwN').textContent}})()`);await p.waitForTimeout(250);
  chk(`${m} (${md}) loads and runs: ${r.n} objects, Smash Power tiers ${r.sp.join(' ')}`,r.m===m&&r.n>100&&r.sp.length>=5&&r.sp.every(t=>t>=0&&t<=11));await E("leaveMatch()");await p.waitForTimeout(150)}
console.log(ok,'pass',bad,'fail');console.log(errs.length?'ERRORS\n'+errs.join('\n'):'no page errors');console.log(bad||errs.length?'FAILED':'ALL PASS');await b.close()})();
