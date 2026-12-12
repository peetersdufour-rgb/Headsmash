// functional checks for every ability, combinations, and the match lifecycle (deterministic stepping)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,300))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()'),null,{timeout:100000});
const E=s=>p.evaluate(s=>__ev(s),s);let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
await E(`(()=>{const i=document.getElementById('intro');if(i)i.remove();
  window.STEP=(n,mv)=>{for(let i=0;i<n;i++){if(mv)keys[mv]=true;T+=1/30;update(1/30,T);updateCamera(1/30,T);lobbyUpdate(1/30)}if(mv)keys[mv]=false;updateOverlay(1/30)};
  window.NEW=(ab,g)=>{save.abil=ab;MATCH={mode:'classic',map:save.map};startGame();paused=true;pauseDraw=0;for(const h of heads)if(h!==player){h.x=player.x+400;h.z=player.z+400;h.think=99;h.abk=99}  // rivals parked far away
    if(g){player.gp=player.score=g;player.rs=Rof(g)}player.prot=0;STEP(5)};
  window.LOAD=ab=>{abInit(player,ab);abHudSetup()};
  window.BLOCKED=(h,still)=>{let bad=null;gEach(h.x,h.z,h.rs+2,o=>{if(!o.alive||o.need<=h.rs||bad||(still&&o.mk!==undefined))return;const ex=h.x-o.x,ez=h.z-o.z,lx=ex*o.cc-ez*o.cs,lz=ex*o.cs+ez*o.cc,qx=lx-clamp(lx,-o.hx,o.hx),qz=lz-clamp(lz,-o.hz,o.hz);if(qx*qx+qz*qz<(h.rs*.8)*(h.rs*.8))bad=o});return bad};})()`);

// ---- speed
let r=JSON.parse(await E(`(()=>{NEW(['speed','smash'],300);const W=()=>ocWater(player.x,player.z)?.6:1;STEP(20,'w');const v0=Math.hypot(player.vx,player.vz)/W();abUse(player,0);STEP(20,'w');const v1=Math.hypot(player.vx,player.vz)/W();
  const fv=fovB;STEP(120,'w');const left=player.at.speed,cd=player.ac.speed;STEP(10,'w');const v2=Math.hypot(player.vx,player.vz)/W();return JSON.stringify({v0,v1,v2,fv,left,cd,M:ABIL.speed.mul,C:ABIL.speed.cd,again:abUse(player,0)})})()`));
ok(Math.abs(r.v1/r.v0-r.M)<.08,'speed: x'+(r.v1/r.v0).toFixed(2)+' while active');ok(r.fv>3,'speed: FOV widened by '+r.fv.toFixed(1));
ok(r.left===0&&Math.abs(r.cd-(r.C-(140/30-4)))<.05,'speed: ended at 4.0s, then a '+r.C+'s cooldown ('+r.cd.toFixed(2)+'s left after 0.67s)');ok(r.v2/r.v0<1.08,'speed: back to normal x'+(r.v2/r.v0).toFixed(2));ok(r.again===false,'speed: cannot fire during cooldown');

// ---- double points: score twice, growth once
r=JSON.parse(await E(`(()=>{NEW(['double','smash'],300);abUse(player,0);let o=null;gEach(player.x,player.z,40,q=>{if(!o&&q.alive&&q.need<=player.rs&&!q.pend&&q.val>=2)o=q});const s0=player.score,g0=player.gp;o.alive=false;breakObj(o,player);
  const ds=player.score-s0,dg=player.gp-g0;STEP(160);const s1=player.score,g1=player.gp;let o2=null;gEach(player.x,player.z,40,q=>{if(!o2&&q.alive&&q.need<=player.rs&&!q.pend&&q.val>=2)o2=q});o2.alive=false;breakObj(o2,player);
  return JSON.stringify({val:o.val,ds,dg,val2:o2.val,ds2:player.score-s1,dg2:player.gp-g1,cd:player.ac.double})})()`));
ok(r.ds===2*r.val&&r.dg===r.val,'double: +'+r.ds+' score, +'+r.dg+' growth for a '+r.val+'-point object');ok(r.ds2===r.val2&&r.dg2===r.val2,'double: back to x1 after 5s '+JSON.stringify(r));ok(r.cd>29,'double: cooldown 30s');

// ---- super smash: breaks exactly what is in range and breakable
r=JSON.parse(await E(`(()=>{NEW(['smash','speed'],2500);STEP(30);const R=abR(ABIL.smash.R,player.rs),x=player.x,z=player.z,rs=player.rs,el=[],big=[];
  gEach(x,z,R+.01,o=>{if(!o.alive||o.pend||o.gone)return;const dx=x-o.x,dz=z-o.z,lx=clamp(dx*o.cc-dz*o.cs,-o.hx,o.hx),lz=clamp(dx*o.cs+dz*o.cc,-o.hz,o.hz),wx=lx*o.cc+lz*o.cs,wz=-lx*o.cs+lz*o.cc,d=Math.hypot(dx-wx,dz-wz);if(d<R-.3)(o.need<=rs?el:big).push(o)});
  const s0=player.score;abUse(player,0);STEP(40);const left=el.filter(o=>!o.gone&&o.die<0&&o.alive).length,hit=big.filter(o=>o.gone||o.die>=0).length;
  return JSON.stringify({R,n:el.length,left,big:big.length,hit,pts:player.score-s0,sw:!!player.sw})})()`));
ok(r.n>0&&r.left===0,'smash: all '+r.n+' breakable objects within R='+r.R.toFixed(1)+' broken (+'+r.pts+')');ok(r.hit===0,'smash: none of '+r.big+' too-big objects touched');ok(!r.sw,'smash: wave finished');

// ---- double + smash combination
r=JSON.parse(await E(`(()=>{NEW(['double','smash'],2500);STEP(30);const s0=player.score,g0=player.gp;abUse(player,0);abUse(player,1);STEP(40);return JSON.stringify({ds:player.score-s0,dg:player.gp-g0})})()`));
ok(r.dg>0&&r.ds===2*r.dg,'double+smash: score +'+r.ds+' = 2 x growth +'+r.dg);

// ---- magnet: only eligible things, all collected, statics go home, nothing left behind
r=JSON.parse(await E(`(()=>{NEW(['magnet','speed'],1200);STEP(30);const caught=new Set(),homes=new Map();const g=magGrab;
  const s0=player.score;abUse(player,0);let maxq=0;for(let i=0;i<180;i++){STEP(1);maxq=Math.max(maxq,player.mq.length);for(const o of player.mq)if(!caught.has(o)){caught.add(o);if(o.mk===undefined)homes.set(o,[o.mg.x0,o.mg.z0])}}STEP(40);
  const L=[...caught],badE=L.filter(o=>o.bld||o.lmk||o.need>player.rs).length,notDone=L.filter(o=>!o.gone&&o.die<0).length,away=[...homes].filter(([o,h])=>Math.abs(o.x-h[0])>.01||Math.abs(o.z-h[1])>.01).length,stuck=objs.filter(o=>o.mg).length;
  return JSON.stringify({n:L.length,badE,notDone,away,stuck,maxq,q:player.mq.length,MAGL:MAGL.length,pts:player.score-s0,cd:player.ac.magnet})})()`));
ok(r.n>0,'magnet: pulled in '+r.n+' objects (+'+r.pts+'), at most '+r.maxq+' in flight');ok(r.badE===0,'magnet: no buildings, landmarks or too-big objects');ok(r.notDone===0&&r.q===0,'magnet: every catch collected');
ok(r.away===0&&r.stuck===0,'magnet: collected statics back at their home spot for respawn');ok(Math.abs(r.cd-(22-(220/30-5)))<.05,'magnet: 22s cooldown after the 5s pull ('+r.cd.toFixed(2)+' left)');

// ---- shield: a bigger rival cannot squash a shielded player; without it, it can
r=JSON.parse(await E(`(()=>{NEW(['shield','speed'],300);const big=heads.find(h=>h!==player);const put=()=>{big.gp=big.score=3000;big.rs=Rof(3000);big.x=player.x+big.rs+player.rs*.5;big.z=player.z;big.face=-PI/2;big.f=-PI/2;big.think=99;big.tx=big.x;big.tz=big.z;big.vx=big.vz=0;big.stun=0;big.prot=0;big.bnc=0;big.acd=0;big.ak=0;player.bnc=0;player.prot=0;player.stun=0;player.vx=player.vz=0};
  abUse(player,0);put();cbAttack(big,player);STEP(25);const st1=player.stun;STEP(160);put();player.prot=0;cbAttack(big,player);STEP(25);const st2=player.stun;return JSON.stringify({st1,st2,sh:player.at.shield,cd:player.ac.shield})})()`));
ok(r.st1===0,'shield: no squash while shielded');ok(r.st2>0,'shield: squashable again once it expires');ok(r.cd>0||r.st2>0,'shield: on cooldown afterwards');

// ---- squashed while the magnet runs: it stops, catches drop back, cooldown starts
r=JSON.parse(await E(`(()=>{NEW(['magnet','speed'],1200);STEP(20);abUse(player,0);STEP(12);const inq=player.mq.length;const big=heads.find(h=>h!==player);big.gp=big.score=20000;big.rs=Rof(20000);big.x=player.x+big.rs+player.rs*.5;big.z=player.z;big.face=-PI/2;big.f=-PI/2;big.think=99;big.tx=big.x;big.tz=big.z;big.vx=big.vz=0;big.stun=0;big.prot=0;big.acd=0;big.ak=0;player.prot=0;player.stun=0;cbAttack(big,player);STEP(25);
  return JSON.stringify({inq,stun:player.stun,at:player.at.magnet,cd:player.ac.magnet,q:player.mq.length,mg:objs.filter(o=>o.mg&&o.mg.h===player).length,pend:objs.filter(o=>o.pend&&!o.alive&&o.mg).length})})()`));
ok(r.stun>0&&r.at===0&&r.cd>0&&r.q===0&&r.mg===0,'magnet: squashed mid-pull ('+r.inq+' in flight) ends it and drops the catches');

// ---- far jump: always lands clear of walls and inside the map; never inside a building (traffic is left out of the check after
// landing: a car can drive up to the player in the 40 steps that follow)
r=JSON.parse(await E(`(()=>{const res={n:0,ok:0,fail:0,bad:0,out:0,short:0,len:0};for(const g of[0,300,1500,6000]){NEW(['jump','speed'],g);
  for(let k=0;k<40;k++){const a=Math.random()*TAU;player.x=clamp(player.x+rnd(-60,60),-B+5,B-5);player.z=clamp(player.z+rnd(-60,60),-B+5,B-5);STEP(1);if(BLOCKED(player))continue;
    player.ac.jump=0;player.at.jump=0;const x0=player.x,z0=player.z;const f=abUse(player,0,[Math.sin(a),Math.cos(a)]);res.n++;if(!f){res.fail++;continue}STEP(40);
    const L=Math.hypot(player.x-x0,player.z-z0),D=abR(ABIL.jump.D,player.rs);res.len+=L/D;if(L<D*.3)res.short++;{const o=BLOCKED(player,1);if(o){res.bad++;(res.d=res.d||[]).push({mk:o.mk!==undefined,need:+o.need.toFixed(2),rs:+player.rs.toFixed(2),stun:player.stun>0,jmp:!!player.jmp,dx:+(player.x-x0).toFixed(1),dz:+(player.z-z0).toFixed(1),hx:o.hx,hz:o.hz})}}if(Math.abs(player.x)>B||Math.abs(player.z)>B){res.out++;(res.d=res.d||[]).push({out:1,x:player.x,z:player.z,B})}if(!player.jmp)res.ok++}}
  return JSON.stringify(res)})()`));
ok(r.bad===0&&r.out===0,'jump: '+r.ok+' landings, none inside a wall or off the map ('+r.fail+' refused for lack of room)'+(r.d?' '+JSON.stringify(r.d):''));ok(r.ok>0&&r.len/r.ok>.8,'jump: average length '+(r.len/r.ok*100).toFixed(0)+'% of full');
r=JSON.parse(await E(`(()=>{NEW(['jump','speed'],300);let wall=null;gEach(player.x,player.z,120,o=>{if(!wall&&o.bld&&o.need>player.rs&&o.h>20&&o.hx>4&&o.hz>4)wall=o});if(!wall)return '{}';
  const a=wall.crot;player.x=wall.x-Math.sin(a)*(wall.hz+player.rs+.2)*0;player.z=wall.z;const dx=wall.x-player.x,dz=wall.z-player.z;
  // stand just outside the wall's face, facing into it
  const ux=wall.cc,uz=wall.cs;player.x=wall.x+(wall.hx+player.rs+.3)*wall.cc;player.z=wall.z-(wall.hx+player.rs+.3)*wall.cs;STEP(1);const before=[player.x,player.z];
  const f=abUse(player,0,[-wall.cc,wall.cs]);STEP(40);return JSON.stringify({f,inside:!!BLOCKED(player),moved:Math.hypot(player.x-before[0],player.z-before[1]),cd:player.ac.jump})})()`));
ok(r.f===false||r.inside===false,'jump: facing a tall building '+(r.f?'jumps short and lands outside it':'is refused, nothing spent (cooldown '+r.cd+')'));

// ---- pause / resume: timers freeze while paused
r=JSON.parse(await E(`(()=>{NEW(['speed','magnet'],1200);abUse(player,0);abUse(player,1);STEP(15);paused=false;pauseGame();return JSON.stringify({p:paused,sp:player.at.speed,mg:player.at.magnet})})()`));
await p.waitForTimeout(1500);
let r2=JSON.parse(await E(`JSON.stringify({p:paused,sp:player.at.speed,mg:player.at.magnet,q:player.mq.length})`));
ok(r.p&&r2.sp===r.sp&&r2.mg===r.mg,'pause: timers frozen ('+r.sp.toFixed(2)+'s left)');
await E(`resumeGame()`);await p.waitForTimeout(1200);r2=JSON.parse(await E(`JSON.stringify({p:paused,sp:player.at.speed})`));ok(!r2.p&&r2.sp<r.sp,'resume: timers run again ('+r2.sp.toFixed(2)+'s left)');
await E(`paused=true`);

// ---- end of match / restart / leave: everything resets
r=JSON.parse(await E(`(()=>{NEW(['magnet','smash'],2500);STEP(10);abUse(player,0);STEP(10);abUse(player,1);STEP(3);const before={q:player.mq.length,sw:!!player.sw,M:MAGL.length};endGame();
  const z=heads.every(h=>AB_IDS.every(id=>!h.at[id]&&!h.ac[id])&&!h.jmp&&!h.sw&&!h.mq.length),cls=[...document.querySelectorAll('.abtn')].map(b=>b.className).join('|');
  return JSON.stringify({before,z,M:MAGL.length,mg:objs.filter(o=>o.mg).length,waves:WAVES.filter(w=>w.m.visible).length,wind:WIND.count,lm:LMARK.visible,fov:fovB,cls,bar:document.getElementById('abBar').className})})()`));
ok(r.before.q+r.before.M>0&&r.z&&r.M===0&&r.mg===0&&r.waves===0&&!r.lm&&r.fov===0,'end of match: all abilities, effects and cooldowns reset ('+JSON.stringify(r.before)+')');ok(r.bar.includes('hide'),'end of match: buttons hidden');
r=JSON.parse(await E(`(()=>{MATCH={mode:'classic',map:save.map};startGame();paused=true;return JSON.stringify({z:AB_IDS.every(id=>!player.at[id]&&!player.ac[id]),ab:player.ab,cls:[...document.querySelectorAll('.abtn:not(.cb)')].map(b=>b.className).join('|'),bar:document.getElementById('abBar').className,
  bots:heads.filter(h=>h.bot).map(h=>h.ab.join('+'))})})()`));
ok(r.z&&r.cls==='abtn|abtn'&&!r.bar.includes('hide'),'restart: fresh cooldowns and buttons, loadout '+r.ab.join('+')+' '+r.cls+' z='+r.z+' bar='+r.bar);
console.log('     bot loadouts: '+[...new Set(r.bots)].length+' different pairs among '+r.bots.length+' bots');
r=JSON.parse(await E(`(()=>{NEW(['magnet','smash'],2500);STEP(10);abUse(player,0);abUse(player,1);STEP(8);const q=player.mq.length;leaveMatch();
  return JSON.stringify({q,state,heads:heads.length,M:MAGL.length,mg:objs.filter(o=>o.mg).length,dead:objs.filter(o=>!o.alive).length,pend:objs.filter(o=>o.pend).length,bar:document.getElementById('abBar').className})})()`));
ok(r.state==='menu'&&r.M===0&&r.mg===0&&r.dead===0&&r.pend===0&&r.bar.includes('hide'),'leave match: world and abilities fully restored ('+r.q+' were in flight)');
// stunned / airborne rules
r=JSON.parse(await E(`(()=>{NEW(['jump','speed'],300);player.stun=2;const a=abUse(player,1);player.stun=0;let j=false;for(let k=0;k<12&&!j;k++){const t=k*TAU/12;j=abUse(player,0,[Math.sin(t),Math.cos(t)])}const air=!!player.jmp,b2=abUse(player,1);STEP(40);return JSON.stringify({a,b2,air})})()`));
ok(r.a===false&&r.air&&r.b2===false,'rules: nothing fires while squashed or in mid-air');
console.log(fails?fails+' FAILED':'all passed');console.log(errs.join('\n'));await b.close()})();
