// tutorial test: the Solo lesson (first PLAY SOLO), the combat lesson (first Multiplayer match), skips, replays and the fight in detail. node tuttest.js [shots]
const {chromium}=require('playwright');
const SHOTS=process.argv[2]==='shots';
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
async function newPage(b,save){const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:SHOTS?2:1,hasTouch:true,isMobile:true});
  await ctx.addInitScript(sv=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
    localStorage.setItem('headsmash-save',JSON.stringify(Object.assign({v:4,coins:100,xp:0,tut:0,cbt:0,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',name:'Noah'},sv)))},save);
  const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')p.errs.push(m.text().slice(0,200))});
  await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:120000});
  await p.evaluate(()=>__ev("for(const id of['lvup','unlock'])$(id).classList.add('hide');save.pend=[];save.pendMaps=[];0"));await p.waitForTimeout(400);return p}
const ev=(p,s)=>p.evaluate(s=>__ev(s),s);
// waits for something the game has to load first (the characters' models), at most 15 s
const till=(p,x,ms=15000)=>p.waitForFunction(x=>{try{return !!window.__ev(x)}catch(e){return false}},x,{timeout:ms}).then(()=>1,()=>0);
// a scripted player: steer with the virtual stick toward the current target, attack, dodge and use abilities when asked
const DRIVER=`window.__tutDrive=function(until,maxT){const dt=1/30;let t=0;const log=[];let last=TUT.s;
  const press=f=>{paused=false;f();paused=true};
  const go=(x,z)=>{const dx=x-player.x,dz=z-player.z,l=Math.hypot(dx,dz)||1;joy.on=l>.4;joy.dx=dx/l*40;joy.dy=dz/l*40};
  while(t<maxT&&TUT.on&&state==='play'&&TUT.s<until){T+=dt;t+=dt;const s=TUT.s,b=TUT.bots[0];joy.on=false;
    if(TUT.wait<=0){
      if(s===1)go(TUT.goal.x,TUT.goal.z);
      else if((s===2||s===3||s===7)&&TUT.tg&&TUT.tg.o)go(TUT.tg.o.x,TUT.tg.o.z);
      else if(s===7&&TUT.bots[1])go(TUT.bots[1].x,TUT.bots[1].z);
      else if(s===4&&b){go(b.x,b.z);if(Math.hypot(b.x-player.x,b.z-player.z)<player.rs+b.rs+1.2&&player.acd<=0&&!player.ak)press(()=>cbPress(0))}
      else if(s===5&&b){if(TUT.k===1&&b.ak===1&&b.akt>.3)press(()=>cbPress(1));else if(TUT.k===2){go(b.x,b.z);if(Math.hypot(b.x-player.x,b.z-player.z)<player.rs+b.rs+1.5&&player.acd<=0&&!player.ak&&!(player.vul>0))press(()=>cbPress(0))}}
      else if(s===6){const i=player.ab.findIndex(id=>!TUT.used[id]);if(i>=0&&player.ac[player.ab[i]]<=0&&!player.jmp&&!player.at[player.ab[i]])press(()=>abPress(i))}
      if(s===7&&b&&Math.hypot(b.x-player.x,b.z-player.z)<player.rs+b.rs+1.2&&player.acd<=0&&!player.ak)press(()=>cbPress(0))}
    update(dt,T);updateCamera(dt,T);updateOverlay(dt);tutFrame(dt);if(TUT.s!==last){log.push([last,+t.toFixed(1)]);last=TUT.s}}
  joy.on=false;return JSON.stringify({t:+t.toFixed(1),s:TUT.s,log,state,card:$('tutT').textContent})};0`;
async function shot(p,name){if(!SHOTS)return;await ev(p,"pauseDraw=2;0");await p.waitForTimeout(500);await p.screenshot({path:'shots/'+name+'.png'})}
// plays a whole lesson with the scripted player; returns the seconds it took
async function runLesson(p,tag){const seq=JSON.parse(await ev(p,"JSON.stringify(TUT.seq)"));await ev(p,DRIVER);await ev(p,"paused=true;0");let total=0;
  for(let i=1;i<=seq.length;i++){const want=i<seq.length?seq[i]:8,r=JSON.parse(await ev(p,`__tutDrive(${want},40)`));total+=r.t;
    ok(r.s>=want,`${tag}: step ${seq[i-1]} completed in ${r.t}s (now step ${r.s}${r.s<want?', card: '+r.card:''})`);if(r.s<want)return -1;
    if(want===5){const big=JSON.parse(await ev(p,"JSON.stringify({ratio:TUT.bots[0]?TUT.bots[0].rs/player.rs:0,name:TUT.bots[0]&&TUT.bots[0].name})"));ok(big.ratio>2,tag+': the Big Bot is more than twice your size ('+big.ratio.toFixed(2)+'x)')}
    if(want<8){await ev(p,`__tutDrive(99,1.3)`);await shot(p,'tut_'+tag+'_'+want)}}
  await ev(p,"paused=false;0");const shown=await p.waitForFunction(()=>__ev("state==='tdone'&&!$('tutDone').classList.contains('hide')"),null,{timeout:10000}).then(()=>true,()=>false);
  ok(shown,tag+': completion screen shows');return total}
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  // 1) fresh player: the lobby opens normally; the first PLAY SOLO starts the Solo lesson (moving, smashing, growing, abilities, a race): no Attack or Dodge in it
  let p=await newPage(b,{});
  ok(await ev(p,"state==='menu'&&!TUT.on&&$('tut').classList.contains('hide')&&save.tut===0&&save.cbt===0"),'fresh save opens the normal lobby, no tutorial yet');
  await p.click('#play',{force:true});await p.waitForFunction(()=>__ev("TUT.on||state==='play'"),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(600);
  ok(await ev(p,"TUT.on&&TUT.kind==='solo'&&TUT.s===1&&state==='play'&&!$('tut').classList.contains('hide')&&TUT.seq.join()==='1,2,3,6,7'&&$('tutSeg').children.length===5"),'first PLAY SOLO starts the 5-step Solo lesson');
  ok(await ev(p,"heads.length===1&&MAPK==='city:solo'&&TUTC.x===-192&&TUTC.z===168&&Math.hypot(player.x-TUTC.x,player.z-TUTC.z)<.1&&MODE.solo"),'only the player, in the lesson circle at the Solo start of the new Suburban City, in Solo');
  ok(await ev(p,"(()=>{let t=0,l=0;for(const o of objs){if(o.deco||o.walk||Math.hypot(o.x-TUTC.x,o.z-TUTC.z)>TUTC.R-1)continue;if(o.need<=.46)t++;else if(o.need<=.8)l++}return t>=6&&l>=6})()"),'the lesson circle has small things and lamp-size things to smash');
  ok(await ev(p,"['tm','lb','ab0','ab1'].every(id=>$(id).classList.contains('tuth'))&&getComputedStyle(document.querySelector('#abBar .cbrow')).display==='none'"),'match HUD hidden until taught; no Attack or Dodge in the Solo lesson');
  const st0=await ev(p,"JSON.stringify({m:save.matches,w:save.wins,life:save.life,best:save.best,c:save.coins,xp:save.xp,wp:save.wp})");const alive0=await ev(p,"objs.filter(o=>o.alive&&!o.gone).length");
  const t1=await runLesson(p,'solo');console.log('Solo lesson scripted play time',t1.toFixed(1),'s');
  await p.waitForTimeout(1600);await shot(p,'tut_complete_solo');
  let st1=JSON.parse(await ev(p,"JSON.stringify({m:save.matches,w:save.wins,life:save.life,best:save.best,c:save.coins,xp:save.xp,wp:save.wp,tut:save.tut,tutR:save.tutR,cbt:save.cbt,txt:$('tdRw').textContent,play:$('tdPlayT').textContent})"));const s0=JSON.parse(st0);
  ok(st1.c===s0.c+250,'250 coins on first completion ('+s0.c+' -> '+st1.c+')');ok(st1.tut===1&&st1.tutR===1&&st1.cbt===0,'Solo lesson saved; the combat lesson is still to come');
  ok(st1.m===s0.m&&st1.w===s0.w&&st1.life===s0.life&&st1.best===s0.best&&st1.xp===s0.xp&&st1.wp===s0.wp,'no stats, XP, World Points or records from the lesson');
  ok(st1.play==='Play Solo','button reads Play Solo');
  ok(await ev(p,"JSON.parse(localStorage.getItem(saveKey())).tut")===1,'completion is in storage');
  await p.click('#tdPlay',{force:true});await p.waitForFunction(()=>__ev("state==='play'&&!TUT.on&&(window.__broke=objs.filter(o=>!o.deco&&!o.ped&&(!o.alive||o.gone)).length,true)"),null,{timeout:30000}).catch(()=>{});await p.waitForTimeout(800);
  ok(await ev(p,"state==='play'&&!TUT.on&&MATCH.mode==='solo'&&heads.length===SOLO_BOTS+1&&$('tut').classList.contains('hide')&&!['tm','lb','ab0','pauseBtn'].some(id=>$(id).classList.contains('tuth'))"),'Play Solo starts a Solo match with the full HUD');
  // the lesson is in the procedural town; the match after it is on the new Suburban City layout, so it is whole when every object stands
  ok(await ev(p,"MAPK==='city:solo'&&window.__broke<=2"),'the city is whole again in the next match (no objects missing from the lesson)');
  ok(await ev(p,"!scene.children.includes(TUT.fence)&&!scene.children.includes(TUT.beam)"),'the lesson fence and markers are gone');
  await ev(p,"pauseGame();0");await p.click('#pzLeave',{force:true});ok(await ev(p,"$('pzQh').textContent==='Leave match?'"),'leave question in a normal match still says match');await p.click('#pzNo',{force:true});await ev(p,"resumeGame();0");
  await ev(p,"leaveMatch();0");await p.waitForTimeout(400);
  await p.click('#play',{force:true});await p.waitForFunction(()=>__ev("TUT.on||state==='play'"),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(600);ok(await ev(p,"state==='play'&&!TUT.on&&MATCH.mode==='solo'"),'later PLAY SOLO presses start Solo matches');
  await ev(p,"leaveMatch();0");await p.waitForTimeout(400);
  // the first Multiplayer match starts with the short combat lesson (Attack, then a fight with the Big Bot)
  await ev(p,"mpOpen();0");await p.waitForTimeout(500);await p.click('#modeBody [data-mp="classic"]',{force:true});await p.waitForTimeout(900);
  ok(await ev(p,"TUT.on&&TUT.kind==='combat'&&TUT.s===4&&TUT.seq.join()==='4,5'&&TUT.next==='classic'&&$('tutSkip').textContent==='Skip Lesson'&&!MODE.solo"),'the first Classic match starts the 2-step combat lesson');
  ok(await ev(p,"getComputedStyle(document.querySelector('#abBar .cbrow')).display!=='none'"),'Attack and Dodge are there in the combat lesson');
  const c0=await ev(p,"save.coins");const t2=await runLesson(p,'combat');console.log('combat lesson scripted play time',t2.toFixed(1),'s');await p.waitForTimeout(1200);await shot(p,'tut_complete_combat');
  st1=JSON.parse(await ev(p,"JSON.stringify({c:save.coins,cbt:save.cbt,cbtR:save.cbtR,tut:save.tut,play:$('tdPlayT').textContent,t:$('tdT').textContent})"));
  ok(st1.c===c0+100&&st1.cbt===1&&st1.cbtR===1&&st1.tut===1,'100 coins for the combat lesson, saved ('+c0+' -> '+st1.c+')');ok(st1.play==='Play Classic'&&/COMBAT LESSON/.test(st1.t),'"'+st1.t+'" / button: '+st1.play);
  await p.click('#tdPlay',{force:true});await p.waitForFunction(()=>__ev("state==='play'&&!TUT.on&&MATCH.mode==='classic'&&$('subLoad').classList.contains('hide')"),null,{timeout:60000}).catch(()=>{});   // the other world may have to load first
  await p.waitForTimeout(900);ok(await ev(p,"state==='play'&&!TUT.on&&MATCH.mode==='classic'&&heads.length===botCount()+1"),'Play Classic starts the Classic match');
  await ev(p,"leaveMatch();0");await p.waitForTimeout(400);
  await ev(p,"mpOpen();0");await p.waitForTimeout(500);await p.click('#modeBody [data-mp="royale"]',{force:true});await p.waitForFunction(()=>__ev("state==='play'&&MATCH.mode==='royale'"),null,{timeout:60000}).catch(()=>{});await p.waitForTimeout(300);ok(await ev(p,"state==='play'&&!TUT.on&&MATCH.mode==='royale'"),'after the lesson, Multiplayer cards start matches straight away');
  await ev(p,"leaveMatch();0");await p.waitForTimeout(400);
  // replays from Settings: no second reward
  const c1=await ev(p,"save.coins");await ev(p,"sheet('settings',true);0");await p.waitForTimeout(300);await p.click('#tutBtn',{force:true});await till(p,'TUT.on');await p.waitForTimeout(300);
  ok(await ev(p,"TUT.on&&TUT.kind==='solo'&&TUT.s===1"),'Replay Tutorial in Settings starts the Solo lesson');
  await ev(p,DRIVER);await ev(p,"paused=true;0");let rr=JSON.parse(await ev(p,"__tutDrive(8,200)"));ok(rr.s===8,'replay completes ('+rr.t+'s)');
  await ev(p,"paused=false;0");await p.waitForFunction(()=>__ev("state==='tdone'&&!$('tutDone').classList.contains('hide')"),null,{timeout:10000}).catch(()=>{});
  ok(await ev(p,`save.coins===${c1}&&/already/.test($('tdRw').textContent)`),'replay pays no second reward');
  await p.click('#tdHome',{force:true});await p.waitForTimeout(600);ok(await ev(p,"state==='menu'&&!$('start').classList.contains('hide')&&!TUT.on&&heads.length===0"),'Return to Lobby goes back to the lobby');
  await ev(p,"sheet('settings',true);0");await p.waitForTimeout(300);await p.click('#cbtBtn',{force:true});await till(p,'TUT.on');await p.waitForTimeout(300);ok(await ev(p,"TUT.on&&TUT.kind==='combat'&&TUT.s===4"),'Combat lesson in Settings starts the combat lesson');
  await ev(p,DRIVER);await ev(p,"paused=true;0");rr=JSON.parse(await ev(p,"__tutDrive(8,200)"));ok(rr.s===8,'combat replay completes ('+rr.t+'s)');
  await ev(p,"paused=false;0");await p.waitForFunction(()=>__ev("state==='tdone'&&!$('tutDone').classList.contains('hide')"),null,{timeout:10000}).catch(()=>{});
  ok(await ev(p,`save.coins===${c1}&&/already/.test($('tdRw').textContent)`),'combat replay pays no second reward');
  await p.click('#tdHome',{force:true});await p.waitForTimeout(500);
  ok(!p.errs.length,'no page errors '+(p.errs.length?JSON.stringify(p.errs.slice(0,3)):''));
  await p.context().close();
  // 2) skips: each lesson's Skip starts the match it was in front of and is remembered; a first Multiplayer match on a fresh save offers the whole tutorial
  p=await newPage(b,{});await p.click('#play',{force:true});await till(p,'TUT.on');await p.waitForTimeout(300);await p.click('#tutSkip',{force:true});await till(p,"!TUT.on&&state==='play'");
  ok(await ev(p,"state==='play'&&!TUT.on&&MATCH.mode==='solo'&&save.tut===2&&save.cbt===0"),'Skip in the Solo lesson starts Solo and saves the skip');
  await ev(p,"leaveMatch();0");await p.click('#play',{force:true});await till(p,"state==='play'");ok(await ev(p,"state==='play'&&!TUT.on"),'after skipping, PLAY SOLO starts Solo matches');
  await ev(p,"leaveMatch();0");await p.waitForTimeout(300);await ev(p,"playMP('speed');0");await till(p,'TUT.on');await p.waitForTimeout(300);
  ok(await ev(p,"TUT.on&&TUT.kind==='combat'&&TUT.next==='speed'"),'the first Multiplayer match still offers the combat lesson');
  await p.click('#tutSkip',{force:true});await till(p,"!TUT.on&&state==='play'");ok(await ev(p,"state==='play'&&!TUT.on&&MATCH.mode==='speed'&&save.cbt===2"),'Skip Lesson starts that match (Speed Madness) and saves the skip');
  ok(!p.errs.length,'no page errors '+(p.errs.length?JSON.stringify(p.errs.slice(0,3)):''));await p.context().close();
  p=await newPage(b,{});await ev(p,"playMP('royale');0");await till(p,'TUT.on');await p.waitForTimeout(300);
  ok(await ev(p,"TUT.on&&TUT.kind==='full'&&TUT.seq.length===7&&TUT.next==='royale'"),'a fresh save whose first match is Multiplayer gets the full 7-step tutorial');
  await p.click('#tutSkip',{force:true});await till(p,"!TUT.on&&state==='play'");ok(await ev(p,"state==='play'&&!TUT.on&&MATCH.mode==='royale'&&save.tut===2&&save.cbt===2"),'skipping it starts Battle Royale and marks both lessons');
  ok(!p.errs.length,'no page errors '+(p.errs.length?JSON.stringify(p.errs.slice(0,3)):''));await p.context().close();
  // 3) leaving mid-tutorial from the pause menu: back to the lobby, nothing saved, Play offers the tutorial again
  p=await newPage(b,{});await p.click('#play',{force:true});await till(p,'TUT.on');await p.waitForTimeout(500);
  ok(await ev(p,"$('pauseBtn').classList.contains('tuth')&&getComputedStyle($('tutPz')).display!=='none'"),'the pause button sits in the tutorial card');
  await p.click('#tutPz',{force:true});await p.waitForTimeout(200);ok(await ev(p,"paused&&!$('pause').classList.contains('hide')"),'card pause button pauses');
  await p.click('#pzLeave',{force:true});ok(await ev(p,"$('pzQh').textContent==='Leave tutorial?'"),'leave question names the tutorial');await p.click('#pzYes',{force:true});await p.waitForTimeout(500);
  ok(await ev(p,"state==='menu'&&!TUT.on&&save.tut===0&&$('tut').classList.contains('hide')&&!$('tm').classList.contains('tuth')"),'leaving mid-tutorial returns to the lobby and keeps the tutorial for next time');
  await p.click('#play',{force:true});await till(p,"state==='play'");ok(await ev(p,"TUT.on&&TUT.s===1"),'Play offers the tutorial again');
  ok(!p.errs.length,'no page errors '+(p.errs.length?JSON.stringify(p.errs.slice(0,3)):''));
  await p.context().close();
  // 4) nothing advances without the action; a practice bot never squashes the player; the race adds time when the player is not #1 at 0:00
  p=await newPage(b,{});await ev(p,"tutStart('full','classic');0");await till(p,"TUT.on&&TUT.mk");await p.waitForTimeout(300);
  await ev(p,"paused=true;window.__idle=function(sec){const dt=1/30;for(let t=0;t<sec;t+=dt){T+=dt;joy.on=false;update(dt,T);updateCamera(dt,T);tutFrame(dt)}return TUT.s};0");
  for(const s of[1,2,3,4,5,6]){if(s===4)await ev(p,"player.gp=6;0");
    if(s>1)await ev(p,`tutGo(${s});0`);const r=await ev(p,"__idle(14)");ok(r===s,`step ${s}: 14 s without the action does not advance (still step ${r})`);
    if(s===5)ok(await ev(p,"player.stun<=0&&TUT.bots[0].cbH>=1&&TUT.bots[0].big"),'the Big Bot hit the idle player and never squashed them (bonks only)');
  }
  await ev(p,"tutGo(7);0");await ev(p,"__idle(0.2)");
  ok(await ev(p,"tutRank()>1&&Math.abs(timeLeft-TUT_RACE)<.5"),'race starts behind the rookies with the 20 s clock');
  const s7=JSON.parse(await ev(p,"__idle(TUT_RACE+.5);JSON.stringify({s:TUT.s,t:timeLeft,msg:$('brMsgB').textContent})"));
  ok(s7.s===7&&s7.t>13&&s7.t<15.1&&/Bonus/.test(s7.msg),'not #1 at 0:00: bonus time, the step goes on ('+JSON.stringify(s7)+')');
  await ev(p,"player.score+=500;0");const s8=await ev(p,"__idle(16.5)");ok(s8===8||await ev(p,"state==='tdone'"),'#1 when the clock hits 0:00 wins the race');
  ok(!p.errs.length,'no page errors '+(p.errs.length?JSON.stringify(p.errs.slice(0,3)):''));
  await p.context().close();
  // 4b) the Solo lesson ends with a practice round: the timer and the world tracker with a practice bar (no rivals, no ranks); it ends
  //     at 0:00 or when the bar is full, and nothing of it is saved
  for(const fill of[false,true]){p=await newPage(b,{});const wb0=await ev(p,"JSON.stringify(save.wbar)");await ev(p,"tutStart('solo');0");await till(p,"TUT.on&&TUT.mk");await p.waitForTimeout(300);
    await ev(p,"paused=true;window.__idle=function(sec){const dt=1/30;for(let t=0;t<sec;t+=dt){T+=dt;joy.on=false;update(dt,T);updateCamera(dt,T);tutFrame(dt)}return TUT.s};tutGo(7);__idle(.2);0");
    const q=JSON.parse(await ev(p,"JSON.stringify({solo:$('hud').classList.contains('solo'),spc:getComputedStyle($('wpt')).display,lb:getComputedStyle($('lb')).display,bots:TUT.bots.length,t:Math.abs(timeLeft-TUT_RACE)<.5,tm:!$('tm').classList.contains('tuth'),card:$('tutT').textContent,cnt:$('tutC').textContent,foot:$('wpN').textContent,pct:$('wpP').textContent})"));
    if(!fill)ok(q.solo&&q.spc!=='none'&&q.lb==='none'&&/practice/i.test(q.foot)&&q.bots===0&&q.t&&q.tm&&q.cnt==='0%'&&q.pct==='0%','Solo practice round: timer and tracker, no leaderboard or rivals ('+q.card+' / '+q.foot+')');
    if(fill){await ev(p,"player.score+=TUTC.bar*.5;__idle(.2);0");const h=JSON.parse(await ev(p,"JSON.stringify({c:$('tutC').textContent,p:$('wpP').textContent,s:TUT.s})"));ok(h.c==='50%'&&h.p==='50%'&&h.s===7,'half the practice points: the bar and the card read 50% ('+JSON.stringify(h)+')');
      await ev(p,"player.score+=TUTC.bar;__idle(.2);0");ok(await ev(p,"$('tutOkT').textContent==='Bar full!'&&$('tutC').textContent==='100%'"),'a full practice bar ends the round early: Bar full!')}
    else{await ev(p,"__idle(TUT_RACE+.3);0");ok(await ev(p,"$('tutOkT').textContent==='Round over!'"),'at 0:00 the practice round is over whatever the bar (no winning or losing)')}
    const e=await ev(p,"__idle(1.3)");ok(e===8||await ev(p,"state==='tdone'"),'then the Solo lesson is complete');
    ok(await ev(p,"JSON.stringify(save.wbar)")===wb0,'no world bar progress from the lesson');
    ok(!p.errs.length,'no page errors '+(p.errs.length?JSON.stringify(p.errs.slice(0,3)):''));await p.context().close()}
  // 5) the fight lesson in detail: a slow first red circle, a perfect dodge, the dazed Big Bot waits for the counter, the usual squish
  p=await newPage(b,{tut:1});await ev(p,"tutStart('combat','classic');0");await till(p,"TUT.on&&TUT.mk");await p.waitForTimeout(300);
  await ev(p,"paused=true;window.__idle=function(sec){const dt=1/30;for(let t=0;t<sec;t+=dt){T+=dt;joy.on=false;update(dt,T);updateCamera(dt,T);tutFrame(dt)}return TUT.s};player.gp=14;player.rs=Rof(14);tutGo(5);0");
  const f0=JSON.parse(await ev(p,"const b=TUT.bots[0];JSON.stringify({n:TUT.bots.length,big:b.rs/player.rs,name:b.name,card:$('tutT').textContent})"));
  ok(f0.n===1&&f0.big>2&&f0.name==='Big Bot','a Big Bot '+f0.big.toFixed(2)+'x your size drops in ('+f0.card+')');
  const f1=JSON.parse(await ev(p,"let k=0;while(TUT.k!==1&&k++<400)__idle(1/30);const b=TUT.bots[0];JSON.stringify({k:TUT.k,wd:b.akWd,red:!!(b.tel&&b.tel.m.visible&&b.tel.m.material.uniforms.uC.value===TELC.foe),inside:cbIn(player,b.akX,b.akZ,b.akR),card:$('tutT').textContent,dcd:player.dcd})"));
  ok(f1.k===1&&f1.wd===1.4&&f1.red&&f1.inside,'it winds up behind a red circle you are standing in, slower the first time ('+f1.wd+' s): '+f1.card);
  await ev(p,"while(TUT.bots[0].akt<1.25)__idle(1/60);paused=false;cbPress(1);paused=true;__idle(.5);0");
  const f2=JSON.parse(await ev(p,"const b=TUT.bots[0];JSON.stringify({k:TUT.k,vul:b.vul,stun:player.stun,perf:player.cbP,ok:$('tutOkT').textContent,card:$('tutT').textContent,stars:b.stars.visible})"));
  ok(f2.k===2&&f2.vul>0&&f2.stun<=0&&f2.perf>=1&&/Perfect/i.test(f2.ok),'a dash as it fills is a perfect dodge and it misses: '+f2.ok+' / '+f2.card);
  ok(f2.stars,'golden stars over the dazed Big Bot');
  const dzm=JSON.parse(await ev(p,"(()=>{const b=TUT.bots[0],x0=b.x,z0=b.z;let mx=0;for(let i=0;i<120;i++){__idle(1/30);mx=Math.max(mx,Math.hypot(b.x-x0,b.z-z0))}return JSON.stringify({mx,mode:b.tbm,vul:b.vul,s:TUT.s})})()"));
  ok(dzm.vul>0&&dzm.s===5,'in the lesson it stays dazed until you counter');
  ok(dzm.mode==='daze'&&dzm.mx>.5&&dzm.mx<2.5,'while dazed it is not held: it shuffles about close by (up to '+dzm.mx.toFixed(1)+' from where it missed)');
  await ev(p,"const b=TUT.bots[0];player.x=b.x+Math.sin(b.akf+PI)*0;player.z=b.z;player.x=b.x-(b.rs+player.rs+.6);player.face=PI/2;player.acd=0;paused=false;cbPress(0);paused=true;__idle(1);0");
  const f3=JSON.parse(await ev(p,"JSON.stringify({s:TUT.s,stun:TUT.bots[0]&&TUT.bots[0].stun,sd:STUN,ok:$('tutOkT').textContent,ctr:player.cbC,gp:TUT.bots[0]&&TUT.bots[0].gp})"));
  ok(f3.stun>0&&f3.ctr>=1&&Math.abs(f3.stun-(f3.sd-1))<1.05,'your counter squashes the Big Bot with the usual squish ('+f3.ok+', flattened '+f3.stun.toFixed(1)+' s)');
  await ev(p,"__idle(1.2);0");const f5=JSON.parse(await ev(p,"JSON.stringify({s:TUT.s,card:$('tutT').textContent,big:TUT.bots.length,orbs:typeof ORB})"));
  ok(f5.s===8&&f5.big===0&&f5.orbs==='undefined','then the Big Bot leaves and the combat lesson is complete: '+f5.card+' (step '+f5.s+', big bots '+f5.big+', orbs '+f5.orbs+')');
  ok(!p.errs.length,'no page errors '+(p.errs.length?JSON.stringify(p.errs.slice(0,3)):''));
  await p.context().close();
  // 6) a building at your back: coming straight at you would leave no room to dash out of its circle, so the Big Bot first walks
  //    round you; a Dodge with the stick untouched then gets you out on the first try
  p=await newPage(b,{tut:1});await ev(p,"tutStart('combat','classic');0");await till(p,"TUT.on&&TUT.mk");await p.waitForTimeout(300);
  await ev(p,DRIVER);await ev(p,"paused=true;player.gp=14;player.rs=Rof(14);tutGo(5);0");
  const w0=JSON.parse(await ev(p,`(()=>{const P=player,b=TUT.bots[0];const c=objs.filter(o=>o.alive&&!o.gone&&!o.walk&&!o.drive&&!o.path&&o.need>P.rs+.05&&Math.hypot(o.x-TUTC.x,o.z-TUTC.z)<TUTC.R-2);
    const o=c[0];if(!o)return JSON.stringify({none:1});const d=Math.hypot(TUTC.x-o.x,TUTC.z-o.z)||1,nx=(TUTC.x-o.x)/d,nz=(TUTC.z-o.z)/d,e=Math.hypot(o.hx,o.hz)+P.rs+.3;
    P.x=o.x+nx*e;P.z=o.z+nz*e;P.vx=P.vz=0;b.x=P.x+nx*8.5;b.z=P.z+nz*8.5;b.vx=b.vz=0;b.tx=b.x;b.tz=b.z;b.wt=0;
    return JSON.stringify({straight:tutRoom(-nx,-nz),need:o.need})})()`));
  ok(w0.none==null&&w0.straight===false,'set up: a building you cannot smash right behind you, the Big Bot straight ahead (no room to dash out that way)');
  const w1=JSON.parse(await ev(p,`(()=>{const dt=1/30,P=player;let t=0,at=null;const b0=TUT.bots[0],a0=Math.atan2(b0.x-P.x,b0.z-P.z);
    while(t<25&&TUT.s===5&&TUT.k!==2&&TUT.k!==3){T+=dt;t+=dt;const b=TUT.bots[0];joy.on=false;
      if(TUT.k===1&&b.ak===1&&b.akt>.3&&P.dcd<=0){paused=false;cbPress(1);paused=true}
      if(TUT.k===1&&!at){const u=Math.atan2(P.x-b.x,P.z-b.z);at={room:tutRoom(Math.sin(u),Math.cos(u)),turn:Math.abs(angD(Math.atan2(b.x-P.x,b.z-P.z),a0)),inside:cbIn(P,b.akX,b.akZ,b.akR)}}
      update(dt,T);updateCamera(dt,T);updateOverlay(dt);tutFrame(dt)}
    const k=TUT.k,r=JSON.parse(__tutDrive(6,20));return JSON.stringify({k,s:TUT.s,tries:TUT.tries,at})})()`));
  ok(w1.at&&w1.at.turn>.3&&w1.at.room&&w1.at.inside,'it walked round you ('+(w1.at?Math.round(w1.at.turn*180/Math.PI):'-')+' degrees) and wound up from a side with room to dash out');
  ok(w1.k===2&&w1.tries===1&&w1.s===8,'a Dodge with the stick untouched got you out on the first try, and your counter finished the lesson (step '+w1.s+')');
  ok(!p.errs.length,'no page errors '+(p.errs.length?JSON.stringify(p.errs.slice(0,3)):''));
  console.log(fails?fails+' FAILED':'ALL PASS');await b.close()})();
