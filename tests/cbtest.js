// combat: Attack and Dodge rules, abilities interplay, HUD, keyboard, bots (deterministic: the page loop is paused and stepped by hand)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:0,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',abil:['shield','jump']}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:120000});
const E=s=>p.evaluate(s=>__ev(s),s);let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};
await E("save.abil=['shield','jump'];persist();startGame()");await p.waitForTimeout(500);
// freeze the page loop; we step the world by hand. Keep two rivals (A, B) in an open spot, park the rest far away and asleep.
await E(`paused=true;window.STEP=(n,dt)=>{dt=dt||1/60;for(let i=0;i<n;i++){T+=dt;update(dt,T)}};
  const P=player;window.A=heads.find(h=>h.bot);window.Bb=heads.filter(h=>h.bot)[1];
  for(const h of heads)if(h.bot&&h!==A&&h!==Bb){h.x=B-5;h.z=B-5-heads.indexOf(h)*3;h.think=1e9;h.tx=h.x;h.tz=h.z;h.tgt='w';h.sk=0;h.abk=1e9;h.acd=1e9;h.dcd=1e9}
  // an open spot: the emptiest cell near the centre
  window.SPOT0=(()=>{let best=null,bn=1e9;for(let x=-B+20;x<=B-20;x+=4)for(let z=-B+20;z<=B-20;z+=4){let n=0;gEach(x,z,12,o=>{if(o.alive&&o.need>.25&&Math.hypot(o.x-x,o.z-z)<12+o.br)n+=o.need});if(n<bn){bn=n;best={x,z,n}}}return best})();
  window.place=(h,x,z,rs,face)=>{h.x=x;h.z=z;h.vx=h.vz=0;h.gp=0;h.rs=rs;h.stun=0;h.prot=0;h.at.shield=0;h.ak=0;h.acd=0;h.dcd=0;h.dsh=0;h.inv=0;h.stg=0;h.bnc=0;h.face=face||0;if(h.bot){h.think=1e9;h.tx=x;h.tz=z;h.tgt='w';h.abk=1e9;h.sk=0;h.acd=1e9;h.dcd=1e9}};
  // keep sizes fixed while testing (growth follows gp)
  window.fix=(h,rs)=>{h.gp=0;h.rs=rs;h.fixR=rs};`);
const S=await E("SPOT0");console.log('open spot',JSON.stringify(S));
const setup=async(pr,ar,dist,face)=>E(`place(player,SPOT0.x,SPOT0.z,${pr},${face||0});place(A,SPOT0.x,SPOT0.z+${dist},${ar});place(Bb,SPOT0.x+40,SPOT0.z+40,.5);IN[0]=IN[1]=IN[2]=0;for(const k in keys)keys[k]=false;
  const rp=Rof;window.__keep=[[player,${pr}],[A,${ar}]];0`);
// sizes: Rof(gp) pulls rs toward Rof(0); give gp so the size holds
await E(`window.gpFor=r=>{let lo=0,hi=1e6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(Rof(m)<r)lo=m;else hi=m}return lo};`);
const size=async(h,r)=>E(`${h}.gp=gpFor(${r});${h}.rs=Rof(${h}.gp);${h}.rs`);
// 1. attack a slightly smaller rival in front: squashed, counted
await setup(.8,.75,2.2,0);await size('player',1.0);await size('A',.95);
ok(await E('cbAttack(player)')===true,'attack starts when ready');
ok(await E('!cbAttack(player)'),'a second press during the attack does nothing');
ok(await E('player.acd===CMB.atk.cd&&player.ak===1'),'cooldown of 2 s starts, wind-up phase');
await E('STEP(8)');ok(await E('A.stun===0'),'no hit during the wind-up');
await E('STEP(16)');ok(await E('A.stun>0'),'the strike squashes a rival up to ~10% bigger or smaller (here 5% smaller)');
ok(await E('player.cbH===1&&player.cbA===1&&player.score>0'),'landed attack counted, squash bonus scored');
ok(await E("!TEL.some(t=>t.m.visible)"),'wind-up arc removed after the wind-up');
await E('STEP(60)');ok(await E('player.acd>0&&player.acd<1.1'),'cooldown runs down ('+(await E('player.acd.toFixed(2)'))+' s left)');
await E('STEP(70)');ok(await E('player.acd===0'),'ready again after 2 s');
// 2. a much bigger rival: knocked back, not squashed
await setup(.8,.8,2.6,0);await size('player',1.0);await size('A',1.6);await E('A.z=SPOT0.z+2.9');
await E('cbAttack(player);STEP(22)');ok(await E('A.stun===0&&A.stg>0'),'a smaller attacker only knocks back (stagger, no squash)');
ok(await E('player.cbH===2'),'still counts as a landed attack');
// 3. contact never squashes
await setup(.8,.8,.3,0);await size('player',2.2);await size('A',.6);await E('A.z=SPOT0.z+1.2;player.vz=6;STEP(30)');
ok(await E('A.stun===0&&player.stun===0'),'touching a much smaller rival does not squash it');
// 4. dodge: rival attacks, player dashes away in time -> no squash, dodge counted
await setup(.8,.8,2.2,Math.PI);await size('player',.9);await size('A',1.2);await E('A.face=PI;A.acd=0;cbAttack(A);STEP(8);cbDodge(player,1,0)');
await E('STEP(30)');ok(await E('player.stun===0'),'dodging during the wind-up avoids the hit');
const pd=await E('Math.hypot(player.x-SPOT0.x,player.z-SPOT0.z)');ok(pd>6&&pd<8.6,'dash covers about 5.5 + 1.2 x size, ending in a run ('+pd.toFixed(2)+')');
// i-frames: dodge right before the strike, staying in reach
await setup(.8,.8,2.0,Math.PI);await size('player',.9);await size('A',1.2);await E('A.face=PI;A.acd=0;cbAttack(A);STEP(15);cbDodge(player,0,1)');
await E('STEP(12)');ok(await E('player.stun===0&&player.cbD>=1'),'the dash is invulnerable for a moment: a hit inside it counts as a dodge ('+(await E('player.cbD'))+')');
ok(await E('player.dcd>2.5'),'dodge cooldown 3 s');ok(await E('!cbDodge(player,1,0)'),'no second dodge on cooldown');
// 5. no dodge: the rival's strike squashes the player
await setup(.8,.8,2.0,Math.PI);await size('player',.9);await size('A',1.2);await E('A.face=PI;A.acd=0;cbAttack(A);STEP(30)');
ok(await E('player.stun>0'),'without a dodge the rival squashes the player');
// 6. shield blocks; protection after a squash; airborne cannot attack or be hit
await setup(.8,.8,2.2,0);await size('player',1);await size('A',.9);await E('A.at.shield=3;cbAttack(player);STEP(30)');ok(await E('A.stun===0'),'Shield blocks an attack');
await setup(.8,.8,2.2,0);await size('player',1);await size('A',.9);await E('A.prot=2;cbAttack(player);STEP(30)');ok(await E('A.stun===0'),'protection after being squashed: safe');
await setup(.8,.8,2.2,0);await size('player',1);await size('A',.9);await E('player.jmp={t:0,d:1,x0:player.x,z0:player.z,x1:player.x,z1:player.z,H:2}');ok(await E('!cbAttack(player)&&!cbDodge(player,1,0)'),'no Attack or Dodge in mid-air');
await E('player.jmp=null;player.jy=0');
await setup(.8,.8,2.2,0);await size('player',1);await size('A',.9);await E('A.jmp={t:0,d:2,x0:A.x,z0:A.z,x1:A.x,z1:A.z,H:2};cbAttack(player);STEP(30)');ok(await E('A.stun===0'),'a rival in mid-air cannot be hit');await E('A.jmp=null;A.jy=0');
await setup(.8,.8,2.2,0);await size('player',1);await size('A',.9);await E('player.stun=2;');ok(await E('!cbAttack(player)'),'no attack while squashed');
// 7. Double Points doubles the squash bonus
await setup(.8,.8,2.2,0);await size('player',1);await size('A',.9);const s0=await E('player.score=0;A.score=1000;player.at.double=4;cbAttack(player);STEP(30);player.score');
ok(s0===(40+120)*2,'Double Points doubles the squash bonus ('+s0+')');await E('player.at.double=0');
// 8. Destruction Challenge: hits only knock back
await E("MODE=MODES.wreck");await setup(.8,.8,2.2,0);await size('player',1.4);await size('A',.9);await E('cbAttack(player);STEP(30)');ok(await E('A.stun===0&&A.stg>0'),'Destruction Challenge: no squashing, only knock-back');await E("MODE=MODES.classic");
// 9. aim help: a rival 40 degrees off to the side is still hit
await setup(.8,.8,0,0);await size('player',1);await size('A',.9);await E('A.x=SPOT0.x+Math.sin(.7)*2.3;A.z=SPOT0.z+Math.cos(.7)*2.3;cbAttack(player);STEP(30)');ok(await E('A.stun>0'),'aim help turns the strike toward a rival roughly in front');
// a rival behind is not hit
await setup(.8,.8,-2.2,0);await size('player',1);await size('A',.9);await E('cbAttack(player);STEP(30)');ok(await E('A.stun===0'),'a rival behind is not hit');
// 10. dash does not pass through a building
const wall=await E(`(()=>{const o=objs.find(o=>o.alive&&o.bld&&o.need>3&&Math.abs(o.x)<B-20&&Math.abs(o.z)<B-20&&o.hx>2&&o.hz>2);if(!o)return null;player.gp=0;player.rs=.6;
  const ang=Math.atan2(o.cs,o.cc);player.x=o.x-(o.hx+1.2)*o.cc;player.z=o.z+(o.hx+1.2)*o.cs;place(player,player.x,player.z,.6,0);player.acd=player.dcd=0;
  const dx=o.x-player.x,dz=o.z-player.z,l=Math.hypot(dx,dz);cbDodge(player,dx/l,dz/l);STEP(30);const ex=player.x-o.x,ez=player.z-o.z,lx=ex*o.cc-ez*o.cs,lz=ex*o.cs+ez*o.cc;return {inside:Math.abs(lx)<o.hx&&Math.abs(lz)<o.hz}})()`);
ok(wall&&!wall.inside,'a dash stops at a building it cannot break');
// 11. HUD and keyboard
await E('paused=false');await p.waitForTimeout(300);
ok(await E("!$('abBar').classList.contains('hide')&&$('cbAtk').offsetWidth>70&&$('cbDg').offsetWidth>50"),'Attack (large) and Dodge buttons on screen');
const geo=await E("(()=>{const a=$('cbAtk').getBoundingClientRect(),d=$('cbDg').getBoundingClientRect(),x=$('ab0').getBoundingClientRect(),m=$('mini').getBoundingClientRect();return {a:[a.left,a.top,a.width],d:[d.left,d.top],ab:[x.left,x.top],mini:[m.left,m.top]}})()");
console.log('layout',JSON.stringify(geo));ok(geo.a[1]<geo.ab[1]&&geo.d[0]>geo.a[0]&&geo.mini[0]>200,'Attack and Dodge sit above the abilities, minimap stays bottom right');
await E('place(player,SPOT0.x,SPOT0.z,.8,0);player.acd=0');await p.keyboard.press('j');await p.waitForTimeout(80);ok(await E('player.ak>0||player.acd>0'),'J attacks');
await p.waitForTimeout(400);await E('player.dcd=0');await p.keyboard.press('k');await p.waitForTimeout(60);ok(await E('player.dsh>0||player.dcd>0'),'K dodges');
await E('player.acd=0;player.dsh=0;player.ak=0');await p.keyboard.press(' ');await p.waitForTimeout(60);ok(await E('player.ak>0||player.acd>1.5'),'Space attacks');
// touch: the on-screen buttons while a second finger steers
await E('player.acd=0;player.dcd=0');const bb=await p.locator('#cbAtk').boundingBox();await p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);await p.waitForTimeout(80);ok(await E('player.acd>0'),'tapping Attack works');
await E('paused=true;STEP(50);cbHud()');const st=await E("$('cbAtk').classList.contains('cool')&&+$('cbAtk').querySelector('.cdn').textContent>0");await E('paused=false');ok(st,'Attack shows its cooldown');
await p.screenshot({path:'/tmp/claude-0/s/017389373754/scratchpad/shots/cb_hud.png'});
// 12. bots fight: a short live match, bots attack and dodge
await E('leaveMatch()');await E("save.mode='classic';startGame()");await p.waitForTimeout(300);
await E('paused=true');const live=await E(`(()=>{for(let i=0;i<60*90;i++){T+=1/60;update(1/60,T)}let a=0,h=0,d=0,sq=0;for(const x of heads){if(!x.bot)continue;a+=x.cbA;h+=x.cbH;d+=x.cbD}return {a,h,d}})()`);
console.log('90 s of bots:',JSON.stringify(live));ok(live.a>8&&live.h>4,'bots attack and land hits ('+live.a+' thrown, '+live.h+' landed, '+live.d+' dodged)');
await E('paused=false;leaveMatch()');
ok(errs.length===0,'no page errors '+errs.slice(0,3).join(' | '));
console.log(bad?bad+' FAILED':'ALL PASS');await b.close()})();
