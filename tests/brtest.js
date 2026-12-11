// Battle Royale: lives, zone stages and damage, elimination, end and results, spectating, HUD (page loop paused and stepped by hand)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:0,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',mode:'royale',abil:['shield','jump']}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:120000});
const E=s=>p.evaluate(s=>__ev(s),s);let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};
const shot=async n=>{await E('paused=false');await p.waitForTimeout(450);await p.screenshot({path:'shots/br_'+n+'.png'});await E('paused=true')};
const fresh=async()=>{await E("save.mode='royale';startGame()");await p.waitForTimeout(300);
  await E(`paused=true;window.STEP=(n,dt)=>{dt=dt||.05;for(let i=0;i<n;i++){T+=dt;update(dt,T);updateCamera(dt,T);updateOverlay(dt)}};
    window.park=h=>{h.think=1e9;h.tx=h.x;h.tz=h.z;h.tgt='w';h.sk=0;h.abk=1e9;h.acd=1e9;h.dcd=1e9;h.vx=h.vz=0};0`)};
// ---------------- 1. setup ----------------
await fresh();
ok(await E("MODE.id==='royale'&&MODE.br===true&&Z.on"),'Battle Royale mode is on');
ok(await E('heads.length')===16,'16 competitors (the player and 15 bots)');
ok(await E('heads.every(h=>h.lives===3&&!h.out)'),'everyone starts with 3 lives');
ok(await E("$('hud').classList.contains('br')&&getComputedStyle($('brRow')).display==='flex'"),'Battle Royale HUD row shown');
await E('hudTick()');
ok(await E("$('tmL').textContent")==='SHRINKS IN','zone pill: next shrink countdown ('+await E("$('tmL').textContent+' '+$('tmT').textContent")+')');
ok(await E("$('tmUse').getAttribute('href')")==='#z-zone','zone icon in the pill');
ok(await E("$('brN').textContent")==='16','players left: 16');
ok(await E("$('brLv').querySelectorAll('.ic').length===3&&!$('brLv').querySelector('.off')"),'three full hearts');
ok(await E('ZV.on&&ZV.wall.visible'),'zone wall in the world');
ok(await E('Math.abs(Z.r-B*BR.r0)<1e-6&&Math.abs(Z.nr-B*BR.st[0].f)<1e-6'),'first zone covers the map, next circle radius '+await E('Z.nr.toFixed(0)'));
ok(await E('Math.hypot(Z.nx-Z.cx,Z.nz-Z.cz)+Z.nr<=Z.r+1e-6'),'next circle lies inside the current one');
await shot('hud');
// ---------------- 2. zone stages ----------------
const zt0=await E('Z.t');await E('STEP(20)');ok(Math.abs(zt0-await E('Z.t')-1)<.01,'calm countdown runs (1 s of steps: '+zt0.toFixed(2)+' -> '+(await E('Z.t')).toFixed(2)+')');
await E('Z.t=BR.warn+.04;STEP(2)');ok(await E("Z.warned&&$('brMsg').classList.contains('on')"),'warning banner before the shrink');
await E('hudTick()');ok(await E("$('tm').classList.contains('hot')"),'zone pill turns hot in the last 10 s');
await E('Z.t=.04;STEP(1)');ok(await E('Z.ph===1&&Z.g===BR.st[0].g'),'shrink starts; zone timer from stage 1 ('+await E('Z.g')+' s)');
await E('hudTick()');ok(await E("$('tmL').textContent==='SHRINKING'&&$('tm').classList.contains('shr')"),'pill says SHRINKING');
await E('Z.t=BR.st[0].s/2-.05;STEP(1)');ok(await E('Math.abs(Z.r-(Z.ar+Z.nr)/2)<1'),'radius halfway at half time ('+(await E('Z.r')).toFixed(1)+')');
let cont=true,radii=[];
for(let s=0;s<6;s++){const r=await E(`(()=>{const S=BR.st[Z.st];if(Z.ph===0){Z.t=.01;STEP(1)}Z.t=S.s+.01;const pc=[Z.ax,Z.az,Z.ar];STEP(1);
    return {st:Z.st,ph:Z.ph,r:Z.r,nr:Z.nr,inside:Z.ph===2||Math.hypot(Z.nx-Z.cx,Z.nz-Z.cz)+Z.nr<=Z.r+1e-6,ok:Math.abs(Z.r-B*S.f)<1e-6,lim:Math.abs(Z.nx)<=B&&Math.abs(Z.nz)<=B}})()`);
  radii.push(r.r.toFixed(0));if(!r.inside||!r.ok||!r.lim)cont=false}
ok(cont,'every stage ends at its radius and the next circle is inside it: '+radii.join(' > '));
ok(await E('Z.ph===2&&Z.r===0'),'final stage closes completely');
// ---------------- 3. lives by squash, elimination ----------------
await fresh();
await E(`window.A=heads[1];window.C=heads[2];for(const h of heads)park(h);A.x=0;A.z=0;C.x=4;C.z=0;0`);
await E('squash(A,C)');ok(await E('C.lives===2&&C.stun>0&&!C.out'),'a squash costs one life');
await E('C.stun=0;C.prot=0;squash(A,C);C.stun=0;C.prot=0;squash(A,C)');
ok(await E('C.out&&C.lives===0&&!C.alive'),'third squash eliminates');
ok(await E('C.place===16&&A.kills===1'),'placement 16th, elimination credited to the squasher');
ok(await E('brLeft()===15'),'15 left');
ok(await E("$('kf').children.length===1&&$('kf').textContent.includes(A.name)&&$('kf').textContent.includes(C.name)"),'kill feed: '+await E("$('kf').textContent"));
const cx=await E('[C.x,C.z]');await E('STEP(25)');
ok(await E('C.g.visible===false&&C.tag.style.display==="none"'),'eliminated head disappears after a short flattened moment');
ok(JSON.stringify(await E('[C.x,C.z]'))===JSON.stringify(cx),'eliminated head is no longer simulated');
ok(await E('!cbAttack(C)&&!cbDodge(C,1,0)&&!abUse(C,0)'),'eliminated head cannot act');
await E('hudTick()');ok(await E("$('brN').textContent")==='15','players-left pill updates');
await E('STEP(110)');ok(await E("$('kf').children.length===0"),'kill feed entry fades after about 5 s');
// ---------------- 4. zone damage ----------------
await E(`window.D=heads[3];park(D);park(player);player.x=0;player.z=8;player.zt=0;Z.cx=0;Z.cz=0;Z.r=40;Z.ph=0;Z.t=999;D.x=150;D.z=150;D.zt=0;0`);
await E('STEP(60)');ok(Math.abs(await E('D.zt')-3)<.06&&await E('D.lives===3'),'outside: the meter fills ('+(await E('D.zt')).toFixed(2)+' s of '+await E('Z.g')+')');
await E('STEP(61)');ok(await E('D.lives===2&&D.zt<.1'),'full meter costs a life, meter restarts');
await E('D.zt=4;D.stun=2;STEP(20)');ok(Math.abs(await E('D.zt')-4)<1e-9,'meter paused while flattened');
await E('D.stun=0;D.x=0;D.z=0;STEP(20)');ok(Math.abs(await E('D.zt')-2)<.06,'back inside: the meter drains twice as fast ('+(await E('D.zt')).toFixed(2)+' after 1 s)');await E('STEP(21)');ok(await E('D.zt===0'),'and empties');
// player hearts and the squashed screen
await E(`park(A);A.x=player.x;A.z=player.z+2;player.zt=0;squash(A,player);updateOverlay(.016)`);
ok(await E("player.lives===2&&$('brLv').querySelectorAll('.off').length===1"),'player loses a heart');
ok(await E("$('deadR').textContent")==='2 lives left','squashed screen shows lives left');
await shot('squashed');
await E('player.stun=0;player.prot=0;STEP(1)');
// zone warning for the player
await E(`Z.cx=0;Z.cz=0;Z.r=30;Z.g=6;player.x=120;player.z=-60;player.zt=0;STEP(30)`);
ok(await E("$('zWarn').classList.contains('on')"),'outside the zone: warning shown');
ok(await E("$('zTx').textContent")==='Lose a life in 5','countdown text: '+await E("$('zTx').textContent"));
const ang=await E("$('zArr').style.transform");ok(/rotate\(-?[0-9.]+rad\)/.test(ang),'arrow points back to the zone ('+ang+')');
await shot('zone_warning');
await E('player.x=0;player.z=0;player.zt=0;STEP(4)');ok(await E("!$('zWarn').classList.contains('on')"),'warning gone inside the zone');
// ---------------- 5. player eliminated, spectate, continue ----------------
await E(`A.x=player.x;A.z=player.z+2;player.lives=1;brHearts();player.stun=0;player.prot=0;squash(A,player)`);
ok(await E('player.out&&player.place===15'),'player eliminated in 15th place');
ok(await E("$('abBar').classList.contains('hide')"),'ability and combat buttons hidden');
await p.waitForTimeout(1600);ok(await E("!$('brOut').classList.contains('hide')"),'eliminated card shows');
ok(await E("$('boPl').textContent==='#15'&&$('boOf').textContent==='of 16'&&$('boBy').textContent==='Squashed by '+A.name"),'card: '+await E("$('boPl').textContent+' '+$('boOf').textContent+' / '+$('boBy').textContent"));
await shot('eliminated');
await p.click('#boSpec');ok(await E('SPEC===A'),'spectating the one who did it');
ok(await E("!$('brSpec').classList.contains('hide')&&$('bsN').textContent===A.name"),'spectate bar names them');
await E('A.x=60;A.z=-40;park(A);STEP(80)');ok(await E('Math.hypot(camLook.x-A.x,camLook.z-(A.z-1.2-A.rs))<2'),'camera follows the spectated player');
await shot('spectate');
await p.click('#bsNext');ok(await E('SPEC&&SPEC!==A&&!SPEC.out'),'Next switches to someone else ('+await E('SPEC.name')+')');
await E('const s=SPEC,k=heads.find(h=>h.bot&&!h.out&&h!==s);window.K=k;s.lives=1;brLife(s,k);0');ok(await E('SPEC===K'),'when the watched player is eliminated, the camera moves to whoever did it');
await E('paused=false');await p.click('#bsGo');await p.waitForTimeout(300);await E('paused=true');
ok(await E("state==='end'&&LASTR.r.rank===15&&LASTR.r.mode==='royale'"),'Continue ends with the placement as the rank');
ok(await E("LASTR.xpP[0][0]==='Match'&&LASTR.xpP[0][1]===63"),'Battle Royale pays a quarter more for finishing (XP '+await E('JSON.stringify(LASTR.xpP)')+')');
ok(await E('!Z.on&&!ZV.on&&!$("hud").classList.contains("br")'),'zone and HUD mode cleared after the match');
// ---------------- 6. victory ----------------
await fresh();
await E(`for(const h of heads)if(h.bot){h.lives=1;brLife(h,player)}`);
ok(await E('brLeft()===1&&!player.out&&player.kills===15&&Z.end>0'),'last one standing: the player');
ok(await E("$('brMsg').className.includes('win')&&$('brMsgB').textContent==='VICTORY!'"),'victory banner');
await shot('victory');
await E('STEP(Math.ceil(BR.end/.05)+2)');
ok(await E("state==='end'&&LASTR.r.rank===1&&LASTR.r.elim===15"),'match ends a moment later: 1st with 15 eliminations');
ok(await E("LASTR.xpP.some(x=>x[0]==='Eliminations'&&x[1]===50)&&LASTR.xpP.some(x=>x[0]==='Victory'&&x[1]===31)"),'eliminations paid (capped at 50 XP) and victory '+await E('JSON.stringify(LASTR.xpP)'));
ok(await E("$('of').textContent")==='Last one standing!','results headline');
ok(await E("save.st.wm.royale===1&&save.st.elim===15"),'Battle Royale win and eliminations recorded in the stats');
ok(await E("save.achD.includes('br1')"),'achievement Last One Standing');
await E('paused=false');await p.waitForTimeout(1200);await E('rsSkip()');await p.waitForTimeout(400);
ok(await E("$('rsBody').textContent.includes('Last one standing!')&&$('rsBody').textContent.includes('15 eliminations')"),'results row for Battle Royale');
await p.screenshot({path:'shots/br_results.png'});await E('paused=true');
// ---------------- 7. simultaneous last lives: one survivor ----------------
await fresh();
await E(`window.W1=heads[1];window.W2=heads[2];for(const h of heads)park(h);for(const h of heads)if(h!==W1&&h!==W2){h.lives=1;brLife(h,W1)}0`);
ok(await E('brLeft()===2'),'two left');
await E(`Z.cx=0;Z.cz=0;Z.r=5;Z.ph=2;W1.x=100;W1.z=0;W2.x=-100;W2.z=0;W1.lives=W2.lives=1;W1.zt=W2.zt=Z.g-.01;W1.score=500;W2.score=200;STEP(1)`);
ok(await E('brLeft()===1&&!W1.out&&W2.out&&W1.place===1&&W2.place===2'),'both run out together: the higher score survives, exactly one winner');
await E('STEP(Math.ceil(BR.end/.05)+2)');ok(await E("state==='end'"),'match over');
// ---------------- 8. leaving mid-match, then a Classic match ----------------
await fresh();await E('paused=false;leaveMatch()');await p.waitForTimeout(300);
ok(await E("state==='menu'&&!Z.on&&!ZV.on&&ZV.wall.visible===false"),'leaving clears the zone');
await E("save.mode='classic';startGame()");await p.waitForTimeout(400);await E('hudTick()');
ok(await E("!Z.on&&!$('hud').classList.contains('br')&&$('tmUse').getAttribute('href')==='#i-clock'&&['2:00','1:59'].includes($('tmT').textContent)"),'Classic after Battle Royale: clock, no zone ('+await E("$('tmT').textContent")+')');
ok(await E("heads.every(h=>h.lives===0&&!h.out)&&getComputedStyle($('brRow')).display==='none'"),'no lives in Classic');
ok(await E('heads.length')===await E('botCount()+1'),'Classic uses the rivals setting ('+await E('heads.length')+')');
await E('leaveMatch()');
// ---------------- 9. rewards maths ----------------
ok(await E("JSON.stringify(pgPay(PRG.xp,{rank:4,n:16,score:8000,elim:3},MODES.royale))")==='[["Match",63],["Points",20],["Eliminations",30],["4th place",30]]','BR XP for 4th with 3 eliminations: '+await E("JSON.stringify(pgPay(PRG.xp,{rank:4,n:16,score:8000,elim:3},MODES.royale))"));
ok(await E("JSON.stringify(pgPay(PRG.xp,{rank:4,n:16,score:8000},MODES.classic))")==='[["Match",50],["Points",20],["4th place",24]]','Classic XP unchanged');
console.log(errs.length?'ERRORS:\n'+errs.slice(0,8).join('\n'):'no page errors');
console.log(bad?bad+' FAILED':'ALL PASS');await b.close()})();
