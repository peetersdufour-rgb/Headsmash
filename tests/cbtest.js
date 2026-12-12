// combat: the locked warning circle, wind-up, slam, free movement from the impact on, misses and vulnerability, counters, perfect dodges,
// the usual squish, abilities, HUD,
// keyboard and bots (deterministic: the page loop is paused and the world is stepped by hand at 60 steps a second)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:0,tut:1,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',abil:['shield','jump']}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:120000});
const E=s=>p.evaluate(s=>__ev(s),s);let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};
await E("save.abil=['shield','jump'];persist();MATCH={mode:'classic',map:save.map};startGame()");await p.waitForTimeout(500);
// freeze the page loop; we step the world by hand. Keep two rivals (A, Bb) in an open spot, park the rest far away and asleep.
await E(`paused=true;window.inputDir0=inputDir;window.STEP=(n,dt)=>{dt=dt||1/60;for(let i=0;i<n;i++){T+=dt;update(dt,T)}};
  const P=player;window.A=heads.find(h=>h.bot);window.Bb=heads.filter(h=>h.bot)[1];
  for(const h of heads)if(h.bot&&h!==A&&h!==Bb){h.x=B-5;h.z=B-5-heads.indexOf(h)*3;h.think=1e9;h.tx=h.x;h.tz=h.z;h.tgt='w';h.sk=0;h.abk=1e9;h.acd=1e9;h.dcd=1e9}
  window.SPOT0=(()=>{let best=null,bn=1e9;for(let x=-B+20;x<=B-20;x+=4)for(let z=-B+20;z<=B-20;z+=4){let n=0;gEach(x,z,14,o=>{if(o.alive&&o.need>.25&&Math.hypot(o.x-x,o.z-z)<14+o.br)n+=o.need});if(n<bn){bn=n;best={x,z,n}}}return best})();
  window.gpFor=r=>{let lo=0,hi=1e6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(Rof(m)<r)lo=m;else hi=m}return lo};
  window.place=(h,x,z,r,face)=>{h.x=x;h.z=z;h.vx=h.vz=0;h.gp=gpFor(r);h.rs=Rof(h.gp);h.stun=0;h.prot=0;h.at.shield=0;h.at.smash=0;h.at.double=0;if(h.ak)cbCancel(h);h.ak=0;h.acd=0;h.dcd=0;h.dsh=0;h.inv=0;h.stg=0;h.bnc=0;h.vul=0;h.dgIn=[];h.dshAt=-9;h.dgT=null;h.face=face||0;h.cbS=null;h.jmp=null;h.jy=0;
    if(h.bot){h.think=1e9;h.tx=x;h.tz=z;h.tgt='w';h.abk=1e9;h.sk=0;h.acd=1e9;h.dcd=1e9;h.cbOff=1}};
  window.calm=()=>{inputDir=inputDir0;IN[0]=IN[1]=IN[2]=0;for(const k in keys)keys[k]=false;AKS.length=0;CBP.length=0;for(const h of heads){h.cbA=h.cbH=h.cbD=h.cbP=h.cbC=0}};
  // bots under test only act when the test says so
  const cb0=cbBot;window.cbBot=(b,dt)=>{if(b.cbOff)return;cb0(b,dt)};`);
const S=await E("SPOT0");console.log('open spot',JSON.stringify(S));
const setup=async(pr,ar,dist,face)=>E(`calm();place(player,SPOT0.x,SPOT0.z,${pr},${face||0});place(A,SPOT0.x,SPOT0.z+${dist},${ar});place(Bb,SPOT0.x+40,SPOT0.z+40,.5);0`);
const A=await E('CMB.atk'),D=await E('CMB.dodge');console.log('timings',JSON.stringify({wind:A.wind,imp:A.imp,rec:A.rec,cd:A.cd,vul:A.vul,dodgeCd:D.cd,perfect:D.perfect}));
ok(A.wind===.6&&A.imp===.15&&A.vul===1&&A.cd===2&&D.cd===3&&D.perfect===.3,'timings in one place: wind-up 0.6, impact 0.15, vulnerable 1, attack cooldown 2, dodge cooldown 3, perfect window 0.3');

// 1. the circle: locked in front, exactly the reach, blue for your own; the attacker is rooted; nothing lands before the warning ends
await setup(1,.95,2.4,0);
const c0=await E('window.GP0=A.gp;window.GPP=player.gp;A.score=500;window.SC0=player.score;cbAttack(player)');ok(c0===true,'Attack starts when ready');
ok(await E('!cbAttack(player)'),'a second press during the attack does nothing');
const circ=await E('({x:player.akX-SPOT0.x,z:player.akZ-SPOT0.z,R:player.akR,want:cbRad(player),ahead:CMB.atk.ahead*player.rs,vis:!!(player.tel&&player.tel.m.visible),blue:player.tel&&player.tel.m.material.uniforms.uC.value===TELC.me})');
ok(Math.abs(circ.x)<1e-6&&Math.abs(circ.z-circ.ahead)<1e-6&&Math.abs(circ.R-circ.want)<1e-9,'the circle sits just in front and its radius is the attack radius ('+circ.R.toFixed(2)+')');
ok(circ.vis&&circ.blue,'your own warning circle is blue');
await E('IN[0]=0;IN[1]=1;IN[2]=1;inputDir=d=>{d[0]=0;d[1]=1;d[2]=1};STEP(20)');
const moved=await E('Math.hypot(player.x-SPOT0.x,player.z-SPOT0.z)');ok(moved<.05,'rooted during the wind-up (stick held, moved '+moved.toFixed(3)+')');
ok(await E('player.akX===SPOT0.x&&Math.abs(player.akZ-SPOT0.z-CMB.atk.ahead*player.rs)<1e-9'),'the circle stays locked where it was placed');
await E('STEP(15)');ok(await E('A.stun===0&&player.ak===1'),'no hit before the warning has filled (0.58 s)');
await E('STEP(2)');ok(await E('A.stun>0'),'the head comes down at 0.6 s: a rival of about the same size (5% smaller) inside the circle is squished');
const sq=await E('({lost:GP0-A.gp,score:player.score-SC0,grew:player.gp-GPP,want:40+Math.round(500*.12),stun:A.stun,sd:STUN})');
ok(sq.lost===0,'the squished rival keeps its growth (the usual squish: flattened, not shrunk)');
ok(sq.score===sq.want&&sq.grew===sq.want,'the usual squash bonus: +'+sq.score+' points and the same growth (40 + 12% of its score)');
ok(Math.abs(sq.stun-sq.sd)<.05,'flattened for the usual stun time ('+sq.sd+' s)');
ok(await E('!TEL.some(t=>t.h)'),'the warning goes once the head comes down');
await E('inputDir=inputDir0;STEP(9)');ok(await E('player.ak===2||player.ak===3'),'impact, then recovery');
await E('STEP(16)');const cd1=await E('player.ak+","+player.acd.toFixed(2)');ok(await E('player.ak===0&&player.acd>1.9'),'cooldown of 2 s starts when the attack is over ('+cd1+')');
await E('STEP(110)');ok(await E('player.acd>0'),'not ready 2.8 s after the press');await E('STEP(14)');ok(await E('player.acd===0'),'ready again about 3 s after the press (one second longer than before)');

// 1b. free from the impact on, hit or miss: the same speed as someone who never attacked, facing where it runs, Dodge works
const run12=async pre=>{await setup(1,.95,2.4,0);return E(`(()=>{A.score=0;${pre};const x0=player.x,z0=player.z;inputDir=d=>{d[0]=1;d[1]=0;d[2]=1};STEP(12);
  const r={d:Math.hypot(player.x-x0,player.z-z0)/(7+player.rs*1.05),ak:player.ak,vul:player.vul,hit:A.stun>0,m:cbMove(player),f:Math.abs(angD(player.face,PI/2))};inputDir=inputDir0;return r})()`)};
const base=await run12('0'),afterHit=await run12('cbAttack(player);STEP(37)'),afterMiss=await run12('A.x+=9;A.tx=A.x;cbAttack(player);STEP(46)');
console.log('distance run in 0.2 s, in units of top speed:',JSON.stringify({base,afterHit,afterMiss}));
ok(afterHit.hit&&afterHit.ak===3&&afterHit.m===1&&Math.abs(afterHit.d-base.d)<base.d*.02,'straight after a hit (through the impact and recovery) it runs as fast as someone who never attacked ('+afterHit.d.toFixed(4)+' vs '+base.d.toFixed(4)+')');
ok(afterMiss.vul>.6&&afterMiss.m===1&&Math.abs(afterMiss.d-base.d)<base.d*.02,'straight after a miss, while vulnerable, the same full speed ('+afterMiss.d.toFixed(4)+')');
ok(afterHit.f<.3&&afterMiss.f<.3,'and it turns to face where it runs (off by '+afterHit.f.toFixed(2)+' / '+afterMiss.f.toFixed(2)+' rad)');
await setup(1,.95,2.4,0);ok(await E('cbAttack(player);STEP(37);player.ak===2&&A.stun>0&&cbDodge(player,1,0)'),'Dodge works the moment the head has come down');
await setup(1,.95,2.4,0);ok(await E('cbAttack(player);STEP(50);player.ak===3&&cbDodge(player,1,0)'),'... and during the recovery');ok(await E('!cbAttack(player)'),'but a new Attack still waits for the cooldown');

// 2. a miss: nobody inside -> vulnerable for 1 s under golden stars, but not held: it runs, dodges, uses abilities and smashes things;
//    only a new Attack waits (the window, then the usual 2 s cooldown)
await setup(1.2,.9,8,0);await E('cbAttack(player);STEP(46)');
ok(await E('player.vul>.8&&player.ak===0'),'a miss leaves the attacker vulnerable ('+(await E('player.vul.toFixed(2)'))+' s)');
ok(await E('player.stars.visible'),'golden stars over the vulnerable attacker');
ok(await E('!cbAttack(player)'),'no new Attack while vulnerable');
ok(await E('abUse(player,0)&&player.at.shield>0'),'abilities work while vulnerable (Shield)');
ok(await E('cbDodge(player,1,0)&&player.dsh>0'),'Dodge works while vulnerable');await E('STEP(16)');
const sm=JSON.parse(await E(`(()=>{const P=player,mv=new Set(movers);let o=null,bd=1e9;for(const x of objs){if(!x.alive||x.pend||mv.has(x)||!(x.need<=P.rs*.5)||x.need<.05)continue;const d=Math.hypot(x.x-P.x,x.z-P.z);if(d<bd){bd=d;o=x}}
  if(!o)return '{}';P.x=o.x-(o.br+P.rs+.3);P.z=o.z;P.vx=P.vz=0;const v0=P.vul;inputDir=d=>{d[0]=1;d[1]=0;d[2]=1};STEP(20);inputDir=inputDir0;return JSON.stringify({gone:!o.alive,v0,v1:P.vul,need:o.need})})()`));
ok(sm.gone&&sm.v1>0,'it smashes things as usual while vulnerable (a '+sm.need+' object, '+(sm.v1||0).toFixed(2)+' s of the window left)');
await E('STEP(Math.ceil(player.vul*60)+2)');const fr=await E('[player.vul,player.acd.toFixed(2),player.stars.visible].join()');ok(await E('player.vul===0&&player.acd>1.9&&!player.stars.visible'),'the window ends after 1 s and the usual 2 s attack cooldown follows ('+fr+')');

// 3. any size can win: a much smaller rival counters a vulnerable giant
await setup(2,.6,8,0);await E('cbAttack(player);STEP(46);A.x=SPOT0.x;A.z=SPOT0.z+2.6;A.face=PI;A.acd=0;A.dcd=0');
ok(await E('player.vul>0&&player.rs>A.rs*3'),'the giant missed (radius '+(await E('player.rs.toFixed(2)'))+' against '+(await E('A.rs.toFixed(2)'))+')');
await E('cbAttack(A,player);STEP(38)');ok(await E('player.stun>0&&A.cbC===1'),'a counter from a rival a third its size squishes the vulnerable giant');
// the same hit on a giant that is not vulnerable: only a stagger and a knock-back
await setup(2,.6,2.6,0);await E('A.face=PI;A.acd=0;cbAttack(A,player);STEP(38)');ok(await E('player.stun===0&&player.stg>0'),'without the miss, the small rival only staggers and knocks back the giant');
// a stagger breaks off the giant's own wind-up
await setup(2,.6,2.6,0);await E('A.face=PI;A.acd=0;cbAttack(A,player);STEP(20);player.acd=0;cbAttack(player);STEP(20)');ok(await E('player.ak===0&&player.acd>1.5&&A.stun===0'),'a stagger breaks off a wind-up in progress');

// 4. counter hold: a counter that starts at the very end of the window still lands
await setup(1.5,.7,8,0);await E('cbAttack(player);STEP(46);STEP(48);A.x=SPOT0.x;A.z=SPOT0.z+2.2;A.face=PI;A.acd=0');
const left=await E('player.vul');ok(left>0&&left<.25,'the window is nearly over ('+left.toFixed(2)+' s left)');
await E('cbAttack(A,player);STEP(30)');ok(await E('player.vul>0'),'the vulnerability is held while the counter winds up');
await E('STEP(8)');ok(await E('player.stun>0'),'the counter lands after the window would have ended');

// 5. dodges: dash clear early (dodged), dash in the last 0.3 s (perfect, the i-frames cover the hit), too late (hit)
await setup(.9,1.2,2.4,0);await E('A.face=PI;A.acd=0;cbAttack(A,player);STEP(6);cbDodge(player,0,-1);STEP(40)');
ok(await E('player.stun===0&&player.cbD===1&&player.cbP===0'),'an early dash out of the circle dodges it');ok(await E('A.vul>0'),'the dodged attack misses: the attacker is vulnerable');
await setup(.9,1.2,2.4,0);await E('A.face=PI;A.acd=0;cbAttack(A,player);STEP(22);cbDodge(player,1,0);STEP(30)');
ok(await E('player.stun===0&&player.cbP===1'),'a dash in the last 0.3 s is a PERFECT DODGE');ok(await E('A.vul>0'),'and the attacker is left vulnerable');
await setup(.9,1.2,2.4,0);await E('A.face=PI;A.acd=0;cbAttack(A,player);STEP(38);cbDodge(player,1,0);STEP(4)');ok(await E('player.stun>0'),'a dash after the impact is too late');
await setup(.9,1.2,2.4,0);await E('A.face=PI;A.acd=0;cbAttack(A,player);STEP(40)');ok(await E('player.stun>0'),'no dodge: a bigger rival squishes the player');
await E('player.stun=0;player.dcd=0');ok(await E('player.dcd===0&&cbDodge(player,1,0)&&player.dcd===CMB.dodge.cd'),'dodge cooldown 3 s');ok(await E('!cbDodge(player,1,0)'),'no second dodge on cooldown');
// the attacker cannot dodge out of its own wind-up
await setup(1,.9,2.4,0);await E('cbAttack(player)');ok(await E('!cbDodge(player,1,0)&&player.ak===1'),'no dodging out of your own wind-up');

// 6. shield blocks (no miss); protection after a squash: safe (a miss); in the air: not hit
await setup(1,.9,2.4,0);await E('A.at.shield=3;cbAttack(player);STEP(40)');ok(await E('A.stun===0&&player.vul===0'),'Shield blocks it (and it is not a miss)');
await setup(1,.9,2.4,0);await E('A.prot=3;cbAttack(player);STEP(46)');ok(await E('A.stun===0&&player.vul>0'),'a protected rival is safe (the attack misses)');
await setup(1,.9,2.4,0);await E('A.jmp={t:0,d:3,x0:A.x,z0:A.z,x1:A.x,z1:A.z,H:2};cbAttack(player);STEP(40)');ok(await E('A.stun===0'),'a rival in mid-air is not hit');await E('A.jmp=null;A.jy=0');
await setup(1,.9,2.4,0);await E('player.jmp={t:0,d:1,x0:player.x,z0:player.z,x1:player.x,z1:player.z,H:2}');ok(await E('!cbAttack(player)&&!cbDodge(player,1,0)'),'no Attack or Dodge in mid-air');await E('player.jmp=null;player.jy=0');

// 7. recovery: after the stun the squished rival gets up with the usual protection, and nothing is dropped or left on the ground
await setup(1,.95,2.4,0);await E('cbAttack(player);STEP(40)');const st0=await E('A.stun');await E('STEP(Math.ceil(A.stun*60)+2)');
ok(st0>0&&await E('A.stun===0&&A.prot>0&&A.alive&&!A.out'),'it gets up after the stun with a moment of protection ('+(await E('A.prot.toFixed(2)'))+' s), still in the match');
ok(await E('typeof ORB==="undefined"&&typeof orbDrop==="undefined"'),'no growth orbs anywhere');
// 8. Double Points doubles the squash points; Destruction Challenge: no squashing; Giant Mode: only growth earned in the match drops
await setup(1,.95,2.4,0);const s0=await E('player.score=0;A.score=300;player.at.double=4;cbAttack(player);STEP(40);player.score');const want=(40+Math.round(300*.12))*2;
ok(s0===want,'Double Points doubles the squash points ('+s0+')');
await E("MODE=MODES.wreck");await setup(1.4,.9,2.4,0);await E('cbAttack(player);STEP(40)');ok(await E('A.stun===0&&A.stg>0'),'Destruction Challenge: no squashing, only knock-back');await E("MODE=MODES.classic");
await E("MODE=MODES.giant");await setup(1,.95,2.4,0);const gm=await E('A.gp=MODE.gp+400;A.rs=Rof(A.gp);player.gp=MODE.gp+500;player.rs=Rof(player.gp);const g0=A.gp;cbAttack(player);STEP(40);({stun:A.stun,kept:A.gp===g0})');
ok(gm.stun>0&&gm.kept,'Giant Mode: the same squish');await E("MODE=MODES.classic");

// 9. aim help: a rival 40 degrees off to the side is still inside; a rival behind is not
await setup(1,.9,0,0);await E('A.x=SPOT0.x+Math.sin(.7)*2.5;A.z=SPOT0.z+Math.cos(.7)*2.5;cbAttack(player);STEP(40)');ok(await E('A.stun>0'),'aim help turns the circle toward a rival roughly in front');
await setup(1,.9,-3.4,0);await E('cbAttack(player);STEP(40)');ok(await E('A.stun===0'),'a rival behind, out of the circle, is not hit');

// 10. bots: the same circle (red), rooted, same cooldown and miss rule; they never react before the warning, and not instantly
await setup(1,.9,6,0);await E('A.cbOff=0;A.sk=.9;A.acd=0;A.x=SPOT0.x;A.z=SPOT0.z+3.2;A.face=PI;cbAttack(A,player)');
ok(await E('A.tel&&A.tel.m.material.uniforms.uC.value===TELC.foe'),'a rival\'s warning circle is red');await E('cbCancel(A);A.acd=0;A.cbOff=1');
const reactT=sk=>E(`(()=>{const out=[];for(let i=0;i<40;i++){place(player,SPOT0.x,SPOT0.z,1.3,0);place(A,SPOT0.x+(i%5-2)*.5,SPOT0.z+2.2+(i%3)*.5,.9);A.cbOff=0;A.sk=${sk};A.dcd=0;A.acd=1e9;A.dgS=[];A.cbS=null;AKS.length=0;
    player.acd=0;cbAttack(player);const t0=NOW;let tR=-1;for(let k=0;k<50;k++){STEP(1);if(tR<0&&(A.dsh>0||A.tgt==='f'))tR=NOW-t0}out.push([tR,A.stun>0?1:0]);A.cbOff=1;A.stun=0}return out})()`);
const ex=await reactT(.95),ca=await reactT(.1);const rx=ex.filter(x=>x[0]>=0).map(x=>x[0]);
console.log('expert reactions (s after the warning appeared):',rx.map(x=>x.toFixed(2)).join(' '));
const exEsc=ex.filter(x=>!x[1]).length,caEsc=ca.filter(x=>!x[1]).length;console.log('escaped: expert '+exEsc+'/40, casual '+caEsc+'/40');
ok(rx.length>0&&Math.min(...rx)>=.12,'an expert bot never reacts the instant the warning appears (fastest '+(rx.length?Math.min(...rx).toFixed(2):'-')+' s)');
ok(exEsc>=16&&exEsc<40,'an expert bot gets out of the circle most of the time, not always ('+exEsc+'/40)');
ok(caEsc<=10&&caEsc<exEsc,'a casual bot rarely gets out in time ('+caEsc+'/40)');
await E('place(A,SPOT0.x,SPOT0.z+2.6,.9);place(player,SPOT0.x,SPOT0.z+9,.6);A.acd=0;cbAttack(A,null);STEP(46)');ok(await E('A.vul>0'),'a bot that misses is vulnerable too');
const bw=JSON.parse(await E('(()=>{const x0=A.x;A.tx=A.x+20;A.tz=A.z;STEP(12);const m=A.x-x0,v=A.vul,cm=cbMove(A);A.dcd=0;return JSON.stringify({m,v,cm,dg:cbDodge(A,1,0)})})()'));
ok(bw.v>0&&bw.cm===1&&bw.m>.2&&bw.dg,'and it is not held either: it walks off at its usual speed (moved '+bw.m.toFixed(2)+' in 0.2 s, here through water at its own pace) and can dodge');

// 11. HUD and keyboard
await E('paused=false');await p.waitForTimeout(300);
ok(await E("!$('abBar').classList.contains('hide')&&$('cbAtk').offsetWidth>70&&$('cbDg').offsetWidth>50"),'Attack (large) and Dodge buttons on screen');
await E('place(player,SPOT0.x,SPOT0.z,.8,0);player.acd=0');await p.keyboard.press('j');await p.waitForTimeout(80);ok(await E('player.ak>0'),'J attacks');
await p.waitForTimeout(400);await E('if(player.ak)cbCancel(player);player.dcd=0;player.vul=0;player.stun=0');await p.keyboard.press('k');await p.waitForTimeout(60);ok(await E('player.dsh>0||player.dcd>0'),'K dodges');
await E('player.acd=0;player.dsh=0;player.ak=0;player.vul=0');await p.keyboard.press(' ');await p.waitForTimeout(60);ok(await E('player.ak>0'),'Space attacks');
await E('cbCancel(player);player.acd=0;player.dcd=0;player.vul=0');const bb=await p.locator('#cbAtk').boundingBox();await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(80);ok(await E('player.ak>0'),'tapping Attack works');
await E('paused=true;STEP(10);cbHud()');ok(await E("$('cbAtk').classList.contains('act')"),'the Attack button shows the attack in progress');
await E('player.ak=0;player.vul=0;player.acd=2;STEP(10);cbHud()');const st=await E("$('cbAtk').classList.contains('cool')&&+$('cbAtk').querySelector('.cdn').textContent>0");await E('paused=false');ok(st,'then its cooldown');
await p.screenshot({path:'/tmp/claude-0/s/017389373754/scratchpad/shots/cb_hud.png'});
// 12. a live match: bots attack, land hits, miss, dodge; squishes happen and nobody leaves a Classic match
await E('leaveMatch()');await E("MATCH={mode:'classic',map:save.map};startGame()");await p.waitForTimeout(300);
// (the bots are forgiving since 2026-12-11g: in 100 s a field throws about a dozen attacks and lands only a few, sometimes none,
// so this plays up to four stretches of 100 s, each in a new match, until there has been at least one hit, one miss and one squish)
const live={a:0,h:0,d:0,miss:0,sq:0,out:0,runs:0};
for(let run=0;run<4&&!(live.a>6&&live.h>0&&live.miss>0&&live.sq>0);run++){if(run){await E('paused=false;leaveMatch()');await E("MATCH={mode:'classic',map:save.map};startGame()");await p.waitForTimeout(200)}
  await E('paused=true');const r=await E(`(()=>{let miss=0,sq=0,out=0;const m0=cbMiss,s0=squash;cbMiss=h=>{miss++;return m0(h)};squash=(a,b,...r)=>{sq++;return s0(a,b,...r)};
  for(let i=0;i<60*100;i++){T+=1/60;update(1/60,T)}cbMiss=m0;squash=s0;let a=0,h=0,d=0;for(const x of heads){if(x.out||!x.alive)out++;if(!x.bot)continue;a+=x.cbA;h+=x.cbH;d+=x.cbD}return {a,h,d,miss,sq,out}})()`);
  console.log('100 s of bots:',JSON.stringify(r));for(const k in r)live[k]+=r[k];live.runs++}
ok(live.a>6&&live.h>0&&live.miss>0,'bots attack, land hits and miss ('+live.a+' thrown, '+live.h+' landed, '+live.miss+' missed, '+live.d+' dodged in '+live.runs*100+' s)');
ok(live.sq>0&&live.out===0,'squishes happen ('+live.sq+') and nobody is ever out of a Classic match');
await E('paused=false;leaveMatch()');
ok(errs.length===0,'no page errors '+errs.slice(0,3).join(' | '));
console.log(bad?bad+' FAILED':'ALL PASS');await b.close();process.exit(bad?1:0)})();
