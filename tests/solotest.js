// Solo and Multiplayer: Solo has no Attack/Dodge, the original contact squish, calm rivals and a fixed field; Multiplayer modes play a
// random world without touching the Solo world; the two lessons (basics before the first Solo match, combat before the first Multiplayer
// match); the version 4 save migration of the tutorial flags. The world is stepped by hand at 60 steps a second.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};
async function page(save){const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
  await ctx.addInitScript(s=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
    localStorage.setItem('headsmash-save',JSON.stringify(s))},save);
  const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')p.errs.push(m.text().slice(0,200))});
  await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:120000});
  p.E=s=>p.evaluate(s=>__ev(s),s);return p}
const base={coins:0,owned:['robot','classic'],skin:'robot',fx:'classic',abil:['shield','jump']};

// ---- 1. Solo
let p=await page(Object.assign({v:4,tut:1,cbt:1,map:'tropical',maps:['city','tropical'],bots:7},base));const E=p.E;
await E("playSolo()");await p.waitForFunction(()=>__ev('state==="play"||TUT.on'),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(400);
const s1=await E("({mode:MODE.id,solo:!!MODE.solo,map:MAPID,mm:MATCH.map,n:heads.length,st:state,cls:$('abBar').className,cbVis:!!$('cbAtk').offsetParent,abVis:!!$('ab0').offsetParent})");
ok(s1.mode==='solo'&&s1.solo&&s1.st==='play','PLAY SOLO starts a Solo match ('+s1.mode+')');
ok(s1.map==='city'&&s1.mm==='city','a save that had chosen Tropical Paradise plays Suburban City while that world is being rebuilt ('+s1.map+')');
ok(s1.n===12,'Solo has a fixed field of 11 rivals, whatever the Rivals setting (7 here): '+(s1.n-1));
ok(!s1.cbVis&&s1.abVis&&/solo/.test(s1.cls),'no Attack or Dodge buttons in Solo; the two ability buttons stay');
await E(`paused=true;window.STEP=(n,dt)=>{dt=dt||1/60;for(let i=0;i<n;i++){T+=dt;update(dt,T)}};
  window.gpFor=r=>{let lo=0,hi=1e6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(Rof(m)<r)lo=m;else hi=m}return lo};
  window.SPOT=(()=>{let best=null,bn=1e9;for(let x=-B+20;x<=B-20;x+=4)for(let z=-B+20;z<=B-20;z+=4){let n=0;gEach(x,z,12,o=>{if(o.alive&&o.need>.25&&Math.hypot(o.x-x,o.z-z)<12+o.br)n+=o.need});if(n<bn){bn=n;best={x,z}}}return best})();
  window.place=(h,x,z,r)=>{h.x=x;h.z=z;h.vx=h.vz=0;h.gp=gpFor(r);h.rs=Rof(h.gp);h.stun=0;h.prot=0;h.at.shield=0;h.bnc=0;h.dsh=0;if(h.bot){h.think=1e9;h.tx=x;h.tz=z;h.tgt='w'}};
  window.park=()=>{let i=0;for(const h of heads)if(h.bot){h.x=B-6;h.z=B-6-i*4;h.think=1e9;h.tx=h.x;h.tz=h.z;h.tgt='w';i++}};0`);
// attack and dodge presses do nothing; the keyboard neither
const a0=await E("player.acd=0;player.dcd=0;cbPress(0);cbPress(1);dispatchEvent(new KeyboardEvent('keydown',{key:' '}));dispatchEvent(new KeyboardEvent('keydown',{key:'k'}));({ak:player.ak,dsh:player.dsh,aks:AKS.length})");
ok(a0.ak===0&&!(a0.dsh>0)&&a0.aks===0,'Attack and Dodge (buttons and keys) do nothing in Solo');
// contact squish: a bigger rival that bumps into you squashes you (as in the original game); you squash a smaller one
await E("park();const A=heads.find(h=>h.bot);window.A=A;place(player,SPOT.x,SPOT.z,1);place(A,SPOT.x+2.0,SPOT.z,1.35);A.vx=-6;window.S0=A.score;0");
await E("STEP(30)");const q1=await E("({ps:player.stun,as:A.stun,gain:A.score-S0})");
ok(q1.ps>0&&q1.as===0&&q1.gain>0,'a rival 35% bigger squashes you by bumping into you (stunned '+q1.ps.toFixed(2)+' s, it scored +'+q1.gain+')');
await E("park();place(player,SPOT.x,SPOT.z,1.35);place(A,SPOT.x+2.0,SPOT.z,1);player.vx=6;window.P0=player.score;0");await E("STEP(30)");
const q2=await E("({ps:player.stun,as:A.stun,gain:player.score-P0})");ok(q2.as>0&&q2.ps===0&&q2.gain>0,'you squash a smaller rival you run into (+'+q2.gain+' points)');
await E("park();place(player,SPOT.x,SPOT.z,1);place(A,SPOT.x+1.9,SPOT.z,1.02);A.vx=-8;0");await E("STEP(30)");
ok(await E("player.stun===0&&A.stun===0"),'heads of about the same size (2%) only bump');
await E("park();place(player,SPOT.x,SPOT.z,1);place(A,SPOT.x+2.0,SPOT.z,1.4);player.at.shield=3;A.vx=-6;0");await E("STEP(30)");
ok(await E("player.stun===0"),'a shield stops the squash');
await E("player.at.shield=0;park();place(player,SPOT.x,SPOT.z,1);player.prot=2;place(A,SPOT.x+2.0,SPOT.z,1.4);player.prot=2;A.vx=-6;0");await E("STEP(30)");
ok(await E("player.stun===0"),'no squash during the protection after a stun');
// rivals never hunt anyone and never attack: free-running for 40 s with everyone near the player
await E(`player.prot=0;window.HUNT=0;window.AK=0;let i=0;for(const h of heads){if(!h.bot)continue;h.x=SPOT.x+Math.cos(i)*9;h.z=SPOT.z+Math.sin(i)*9;h.think=0;h.gp=gpFor(.6+(i%4)*.25);h.rs=Rof(h.gp);i++}
  place(player,SPOT.x,SPOT.z,.7);0`);
for(let k=0;k<40;k++)await E("STEP(60);for(const h of heads)if(h.bot){if(heads.includes(h.tgt))HUNT++;if(h.ak||h.cbA)AK++}0");
const hu=await E("({hunt:HUNT,ak:AK})");ok(hu.hunt===0,'no Solo rival ever targets another head ('+hu.hunt+' samples)');ok(hu.ak===0,'no Solo rival ever attacks');
// leaving the match: back to the lobby
await E("paused=false;leaveMatch&&leaveMatch()");await p.waitForTimeout(300);ok(await E("state==='menu'"),'leaving a Solo match returns to the lobby');

// ---- 2. Multiplayer: random world, the Solo world untouched, combat on
const seen=new Set(),PLAYABLE=['city','candy','toybox'];
const go=async s=>{await E(s);await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:30000}).catch(()=>{});await p.waitForTimeout(200)};   // a layout that is not loaded yet starts the match a moment later
for(let k=0;k<4;k++){await go("playMP('classic')");const m=await E("({mode:MODE.id,map:MAPID,sm:save.map,cb:!!$('cbAtk').offsetParent,n:heads.length,last:MATCH.lastMp})");
  seen.add(m.map);if(k===0){ok(m.mode==='classic'&&m.cb,'Multiplayer Classic has Attack and Dodge');ok(m.n===8,'Classic uses the Rivals setting (7): '+(m.n-1))}
  if(m.sm!=='city'){ok(false,'the Solo world changed to '+m.sm);break}await E("leaveMatch()");await p.waitForTimeout(150)}
ok(seen.size>=2&&[...seen].every(m=>PLAYABLE.includes(m)),'Multiplayer only uses released worlds ('+[...seen].join(', ')+')');
await E("PLAYABLE.push('tropical','frozen','neon','royal')");seen.clear();for(let k=0;k<10;k++)seen.add(await E("rndWorld()"));ok(seen.size>=3,'and picks at random again once more worlds are released ('+[...seen].join(', ')+')');await E("PLAYABLE.length=1");
ok(await E("!save.maps.includes('royal')"),'playing a world in Multiplayer does not open it for Solo');
await go("playMP('royale')");ok(await E("MODE.id==='royale'&&Z.on&&heads.length===16"),'Battle Royale starts from Multiplayer (16 competitors)');await E("briEnd&&briEnd();leaveMatch()");
// a party can never be Solo
ok(await E("ptCfg({mode:'solo',map:'city'}).mode==='classic'&&ptCfg({mode:'royale',map:'royal'}).map==='city'"),'a party cannot be set to Solo, nor to a world that is not released');
ok(p.errs.length===0,'no page errors ('+p.errs.slice(0,3).join(' | ')+')');await p.context().close();

// ---- 3. the lessons
p=await page(Object.assign({v:4,tut:0,cbt:0,map:'city'},base));
await p.E("playSolo()");await p.waitForFunction(()=>__ev('state==="play"||TUT.on'),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(400);
let t=await p.E("({on:TUT.on,kind:TUT.kind,n:$('tutN').textContent,seg:$('tutSeg').children.length,mode:MODE.id,cb:!!$('cbAtk').offsetParent})");
ok(t.on&&t.kind==='solo'&&t.n==='STEP 1 OF 5'&&t.seg===5,'the first PLAY SOLO starts the basics lesson ('+t.n+')');ok(t.mode==='solo'&&!t.cb,'the basics lesson plays by Solo rules (no Attack or Dodge)');
await p.E("$('tutSkip').click()");await p.waitForTimeout(300);
t=await p.E("({tut:save.tut,cbt:save.cbt,mode:MODE.id,st:state,on:TUT.on})");ok(t.tut===2&&t.cbt===0&&t.mode==='solo'&&t.st==='play'&&!t.on,'skipping it goes straight into a Solo match; the combat lesson is still to come');
await p.E("leaveMatch()");await p.waitForTimeout(200);
await p.E("playMP('royale')");await p.waitForFunction(()=>__ev('state==="play"||TUT.on'),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(400);
t=await p.E("({on:TUT.on,kind:TUT.kind,n:$('tutN').textContent,next:TUT.next,s:TUT.s})");ok(t.on&&t.kind==='combat'&&t.n==='STEP 1 OF 2'&&t.s===4&&t.next==='royale','the first Multiplayer match starts with the combat lesson ('+t.n+')');
await p.E("tutGo(8)");await p.waitForFunction(()=>__ev("!$('tutDone').classList.contains('hide')"),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(500);
t=await p.E("({cbt:save.cbt,c:save.coins,t:$('tdT').textContent,b:$('tdPlayT').textContent,vis:!$('tutDone').classList.contains('hide')})");
ok(t.cbt===1&&t.c===100&&t.vis,'finishing it pays the lesson reward once (+'+t.c+')');ok(/COMBAT LESSON/.test(t.t)&&t.b==='Play Battle Royale','the end card offers the mode that was chosen ('+t.b+')');
await p.E("$('tdPlay').click()");await p.waitForFunction(()=>__ev("state==='play'&&MODE.id==='royale'"),null,{timeout:30000}).catch(()=>{});await p.waitForTimeout(400);ok(await p.E("MODE.id==='royale'&&state==='play'&&!TUT.on"),'and starts it: '+await p.E("[state,MODE.id,MAPK,TUT.on].join(' ')"));
await p.E("briEnd&&briEnd();leaveMatch()");await p.waitForTimeout(200);await p.E("tutStart('combat','classic');tutGo(8)");await p.waitForTimeout(1900);
ok(await p.E("save.coins===100"),'replaying the combat lesson pays nothing again');await p.E("$('tdHome').click()");
ok(p.errs.length===0,'no page errors ('+p.errs.slice(0,3).join(' | ')+')');await p.context().close();
// first match is Multiplayer and no basics yet: the whole lesson
p=await page(Object.assign({v:4,tut:0,cbt:0,map:'city'},base));await p.E("playMP('classic')");await p.waitForFunction(()=>__ev('state==="play"||TUT.on'),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(400);
t=await p.E("({kind:TUT.kind,n:$('tutN').textContent})");ok(t.kind==='full'&&t.n==='STEP 1 OF 7','someone whose first match is Multiplayer gets the whole lesson ('+t.n+')');
await p.E("tutGo(8)");await p.waitForTimeout(1900);t=await p.E("({tut:save.tut,cbt:save.cbt,c:save.coins,r:save.cbtR})");ok(t.tut===1&&t.cbt===1&&t.c===250&&t.r===1,'it counts for both lessons and pays the tutorial reward once ('+t.c+')');
await p.context().close();

// ---- 4. the version 4 migration of an old save
p=await page(Object.assign({v:3,tut:1,tutR:1,map:'city'},base));t=await p.E("({v:save.v,cbt:save.cbt,r:save.cbtR})");
ok(t.v===7&&t.cbt===1&&t.r===1,'an old save that finished the tutorial has had the combat lesson (and its reward): no lesson, nothing paid twice');await p.context().close();
p=await page(Object.assign({v:3,tut:2,map:'city'},base));t=await p.E("({cbt:save.cbt,r:save.cbtR})");ok(t.cbt===2&&!t.r,'an old save that skipped the tutorial is not asked again');await p.context().close();
p=await page(Object.assign({v:4,tut:1,cbt:0,map:'city'},base));t=await p.E("({cbt:save.cbt})");ok(t.cbt===0,'the migration runs once: a new player who only did the basics still gets the combat lesson after a reload');await p.context().close();

console.log(bad?'FAILED '+bad:'ALL PASS');await b.close();process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
