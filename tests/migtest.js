// Save migration from version 3 to 6 (World Points from the worlds already open, nothing re-paid, nothing invented; every skin its own
// character, smash effects paid back, tickets for the levels already reached), the four Stats tabs and the
// mode labels on missions and achievements. Optional screenshots of the Stats tabs: SHOTS=<folder>.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};const SH=process.env.SHOTS||'';
async function page(save,vp){const ctx=await b.newContext({viewport:vp||{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
  await ctx.addInitScript(s=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
    if(s)localStorage.setItem('headsmash-save',JSON.stringify(s))},save);
  const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')p.errs.push(m.text().slice(0,200))});
  p.load=async()=>{await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:120000})};
  await p.load();p.E=s=>p.evaluate(s=>__ev(s),s);p.ctx=ctx;return p}

// what the live game (save version 3) stores for a player who reached level 18 and opened three worlds by level
let p=await page(null);const L18=await p.E('LVT[18]+40'),LV=await p.E(`lvInfo(${L18}).L`),wpF=await p.E('PRG.wp.frozen'),wpR=await p.E('PRG.wp.royal');await p.ctx.close();
const old={v:3,coins:1234,xp:L18,lvClaim:LV,tut:1,tutR:1,owned:['robot','classic','ninja','ninja~gold','pumpkin','confetti'],skin:'ninja',fx:'confetti',map:'frozen',maps:['city','tropical','frozen'],
  titles:['rookie','street'],icons:['star','pc_robot','pc_ninja','pc_pumpkin'],abil:['magnet','double'],achD:['win1','m10','o1k','lv10','sq10','atk50','pb','s10k','br1'],matches:40,wins:9,best:15000,
  bestM:{classic:15000,royale:9000},life:300000,mm:{city:3,tropical:1},
  st:{objs:5000,car:800,tree:400,bld:120,small:3000,sq:30,atk:60,atkT:90,dg:12,elim:7,t3:15,hs:3,mis:4,ab:20,xpT:L18,md:{classic:30,royale:10},wm:{classic:7,royale:2},ch:{ninja:30,robot:10},
    mp:{city:25,tropical:10,frozen:5},abu:{magnet:20},rc:{objs:400,sq:4,atk:6,elim:3},br:{n:4,pl:30,t3:1,best:2,sv:600,svx:250}}};
p=await page(old);let E=p.E;
const S=await E('JSON.parse(JSON.stringify(save))');
ok(S.v===6&&!('dc' in S)&&!('fx' in S),'old save upgraded to version 6 (got '+S.v+'), nothing left of the daily chest and the smash effects');
ok(S.xp===old.xp&&S.lvClaim===old.lvClaim&&S.pend.length===0,'XP and level kept, no level reward paid again (level '+LV+')');
const fxp=await E('FXPAID.confetti');ok(fxp>0&&S.coins===old.coins+750+fxp,'coins kept, plus the two coin rewards of the full Suburban City bar and what the smash effect cost, '+fxp+' ('+S.coins+')');
ok(S.rv.some(x=>x.t==='coins'&&x.n===fxp&&/paid back/.test(x.src)),'the refund is shown among the rewards');
const tkL=JSON.parse(await E(`JSON.stringify(['s','e'].map(k=>LVR.slice(2,${LV}+1).flat().filter(r=>r.t==='tk'&&r.k===k).length))`));ok(tkL[0]>0&&S.tk.s===tkL[0]&&S.tk.e===tkL[1],'free spins for the levels already reached: '+S.tk.s+' Skin Wheel, '+S.tk.e+' Equipment Wheel');
ok(S.accs.includes('ac_cone')&&S.owned.includes('robot~brick')&&S.accs.includes('ac_party')&&S.rv.length>4&&S.rv.length<20,'cosmetics added to earlier levels and to the world bar are given, once ('+S.rv.length+' to reveal)');
ok(old.owned.filter(x=>x!=='classic'&&x!=='confetti').every(x=>S.owned.includes(x))&&S.skin==='ninja'&&S.owned.every(x=>!/^(classic|confetti)$/.test(x)),'every character kept, still equipped ('+S.owned.length+' now)');
ok(JSON.stringify(S.abil)==='["magnet","double"]','equipped abilities kept');
ok(JSON.stringify(S.achD.slice().sort())===JSON.stringify(old.achD.slice().sort()),'achievements kept, none paid twice ('+S.achD.length+')');
ok(S.maps.join()==='city,tropical,frozen,candy'&&S.pendMaps.join()==='candy','unlocked worlds kept, no unlock celebration for worlds already open; Candy Kingdom, which came later, is open and is celebrated');
ok(S.wp===wpF,'World Points start at the threshold of the furthest open world ('+S.wp+' = Frozen Village '+wpF+')');
ok(Object.keys(S.bestW||{}).length===0&&S.st.so.m===0,'no invented Solo scores or Solo matches');
ok(S.st.objs===5000&&S.st.md.classic===30&&S.st.wm.royale===2&&S.bestM.classic===15000&&S.matches===40&&S.wins===9,'statistics and best scores kept');
ok(S.cbt===1&&S.tut===1,'a finished tutorial counts for both lessons (tut '+S.tut+', cbt '+S.cbt+')');
const raw=await p.evaluate(()=>JSON.parse(localStorage.getItem('headsmash-save')));ok(raw.v===6&&raw.wp===wpF,'the upgraded save is written to storage');
await p.load();const S2=await E('JSON.parse(JSON.stringify(save))');
ok(S2.tk.s===S.tk.s&&S2.tk.e===S.tk.e&&S2.wp===S.wp&&S2.coins===S.coins&&S2.xp===S.xp&&S2.achD.length===S.achD.length&&S2.rv.length===S.rv.length&&S2.pend.length===0&&S2.maps.join()===S.maps.join()&&S2.pendMaps.join()===S.pendMaps.join()&&JSON.stringify(S2.wbar)===JSON.stringify(S.wbar),'reloading changes nothing (the upgrade runs once)');
ok((await E("$('wjWp').textContent"))==='Complete'&&(await E("$('wjWn').textContent"))==='Suburban City'&&parseFloat(await E("$('wjBar').style.width"))===100&&(await E('save.map'))==='city','home: Suburban City complete, its bar full');

// ---- Stats tabs
const tabs=async()=>E("[...document.querySelectorAll('#stats .stabs button')].map(b=>b.textContent+(b.classList.contains('on')?'*':''))");
await E("$('statsBtn').click()");await p.waitForTimeout(400);
ok((await tabs()).join()==='Solo*,Classic,Battle Royale,Overall','Stats opens with four tabs, Solo first');
let t=await E("$('statGrid').innerText");
ok(/Candy Kingdom\s*0%/.test(t)&&/Next world coming soon/i.test(t)&&/375K\s*Solo points/.test(t)&&/1\s*World complete/.test(t),'Solo tab: the bar of the world the journey is at, one world complete, the Solo points kept');
ok(!/Frozen|Neon|Royal|Fill the/.test(t)&&/No Solo score yet/.test(t)&&/\d+ \/ 10 stars/.test(t),'Solo tab: no progress toward unfinished worlds, no invented high scores, star count');
if(SH)await p.screenshot({path:SH+'/st_solo.png'});
await E("document.querySelector('#stats [data-st=cl]').click()");await p.waitForTimeout(200);t=await E("$('statGrid').innerText");
ok(/30\s*Matches/.test(t)&&/7\s*Wins/.test(t)&&/23%\s*Win rate/.test(t)&&/15,000/.test(t),'Classic tab: matches, wins, win rate, best score');
// a Classic match records its world's best score, and pays no World Points
await E("PGT.on=true;LASTR=pgMatchEnd({rank:2,n:16,score:7777,mode:'classic',map:'city',char:'ninja',atk:1,atkT:2,dg:0,elim:0});renderStats()");
t=await E("$('statGrid').innerText");ok(/15,000/.test(t)&&(await E('save.bestW.city|0'))>=0&&(await E('save.wp'))===wpF,'a Classic match keeps the best score and pays no World Points');
if(SH)await p.screenshot({path:SH+'/st_classic.png'});
await E("document.querySelector('#stats [data-st=br]').click()");await p.waitForTimeout(200);t=await E("$('statGrid').innerText");
ok(/10\s*Matches/.test(t)&&/2\s*Wins/.test(t)&&/2nd\s*Best finish/.test(t)&&/7\.5\s*Average finish/.test(t)&&/4m 10s\s*Longest/.test(t),'Battle Royale tab: matches, wins, placements, survival');
if(SH)await p.screenshot({path:SH+'/st_br.png'});
await E("document.querySelector('#stats [data-st=all]').click()");await p.waitForTimeout(200);t=await E("$('statGrid').innerText");
ok(/41\s*Matches/.test(t)&&/Career/.test(t)&&/Favourites/.test(t)&&/See all achievements/.test(t),'Overall tab: career, favourites, achievements');
if(SH)await p.screenshot({path:SH+'/st_all.png'});
ok((await tabs()).join()==='Solo,Classic,Battle Royale,Overall*','the chosen tab is highlighted');
await E("sheet('stats',false)");

// ---- mode labels on missions and achievements
await E("misOpen('d')");await p.waitForTimeout(300);
const mc=await E("[...document.querySelectorAll('#misBody .mis')].map(c=>{const t=c.querySelector('.mdt');return t?t.textContent:''})");
ok(mc.length===3&&mc.every(x=>x),'every daily mission card names its mode ('+mc.join(', ')+')');
const spec=await E("(()=>{const c0=PROF.cur;let worst=0,seen={};for(let i=0;i<300;i++){PROF.cur='t'+i;for(const sc of['d','w']){const L=pgMisGen(sc).list,n=L.filter(q=>MDNEED[q.k]).length;worst=Math.max(worst,n);L.forEach(q=>seen[MDNEED[q.k]||'any']=1)}}PROF.cur=c0;return [worst,Object.keys(seen).sort().join()]})()");
ok(spec[0]<=1,'at most one mode-only mission in any set (300 players checked: '+spec[0]+')');
ok(spec[1]==='any,br,classic,mp','missions still use every mode: '+spec[1]);
const lab=await E("(()=>{const o={};for(const m of MIST)o[m.k]=$('misBody')&&mdTag(m.k).replace(/<[^>]+>/g,'');return o})()");
ok(lab.score==='Classic'&&lab.elim==='Battle Royale'&&lab.atk==='Multiplayer'&&lab.car==='Any mode','labels: Classic score, Battle Royale eliminations, Multiplayer attacks, cars in any mode');
await E("document.querySelector('#mis [data-mt=a]').click()");await p.waitForTimeout(300);
const ac=await E("[...document.querySelectorAll('#misBody .ach')].map(c=>c.querySelector('b').textContent+'='+(c.querySelector('.mdt')||{}).textContent)");
ok(ac.length>30&&ac.every(x=>!/=undefined$/.test(x)),'every achievement names its mode');
ok(ac.includes('Last One Standing=Battle Royale')&&ac.includes('Globetrotter=Solo')&&ac.includes('Score Hero=Classic')&&ac.includes('Heavy Hitter=Multiplayer')&&ac.includes('Bulldozer=Any mode'),'achievement labels match what counts');
if(SH)await p.screenshot({path:SH+'/st_ach.png'});
ok(p.errs.length===0,'no page errors '+p.errs.join(' | '));await p.ctx.close();

// ---- a live-game player with every world open, and one who only ever played Multiplayer
p=await page(Object.assign({},old,{maps:['city','tropical','frozen','neon','royal'],achD:old.achD}));E=p.E;
ok((await E('save.wp'))===wpR&&(await E('save.pendMaps.join()'))==='candy','every world open: '+(await E('save.wp'))+' WP, nothing to celebrate again but the new Candy Kingdom');
ok((await E("$('wjWn').textContent"))==='Suburban City'&&(await E('save.maps.join()'))==='city,tropical,frozen,neon,royal,candy','home: Suburban City, all five unlocks kept in the save, Candy Kingdom added');await p.ctx.close();
p=await page({v:3,coins:50,xp:900,lvClaim:3,tut:1,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',maps:['city'],matches:25,wins:3,best:12000,bestM:{classic:12000},
  st:{md:{classic:25},wm:{classic:3}}},{width:375,height:548});E=p.E;
ok((await E('save.wp'))===0&&(await E('save.maps.join()'))==='city','25 old Multiplayer matches give no World Points');
await E("$('statsBtn').click()");await p.waitForTimeout(400);
const fit=await E("[...document.querySelectorAll('#stats .stabs button')].every(b=>b.scrollWidth<=b.clientWidth+1&&b.scrollHeight<=b.clientHeight+1)");
ok(fit,'iPhone SE: the four tab names fit their buttons');
const wide=await E("document.querySelector('#statGrid').scrollWidth<=document.querySelector('#statGrid').clientWidth+1");ok(wide,'iPhone SE: nothing wider than the screen');
if(SH)await p.screenshot({path:SH+'/st_se.png'});
ok(p.errs.length===0,'no page errors '+p.errs.join(' | '));
console.log(bad?bad+' FAILED':'ALL PASS');await b.close();process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
