// party match between two browsers on the local party server: start, countdown, the same field, movement and prediction,
// shared destruction, scores and timer, abilities, attack and dodge, results and Back to Party, then a guest leaving mid-match
const {browser,player,vis,waitE,sleep}=require('./ptlib');
const SH='/tmp/claude-0/s/017389373754/scratchpad/shots/',MAP=process.env.MAP||'city';   // MAP=candy: the host picks Candy Kingdom
(async()=>{const b=await browser();let fail=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fail++};
try{
  const H=await player(b,{name:'Ana',skin:'robot',xp:9000});
  const G=await player(b,{name:'Ben',skin:'panda',xp:3000});
  // the software renderer here draws about 2 frames a second and the game clock follows frames, so the logic tests run with
  // drawing switched off (the game's own logic and networking then run at full speed); screenshots switch it back on briefly
  for(const P of[H,G])await P.E("window.__R0=renderer.render;renderer.render=function(){};0");
  const shot=async(P,f)=>{await P.E("renderer.render=__R0;0");await sleep(2500);await P.p.screenshot({path:SH+(MAP==='city'?'':MAP+'_')+f});await P.E("renderer.render=function(){};0")};
  // a room with both
  await H.E("partyOpen();0");await sleep(800);await H.p.click('#ptHost');await waitE(H,"NET.code.length===6&&!$('proom').classList.contains('hide')",30000,'room opens');
  const code=await H.E('NET.code');
  await G.E("partyOpen();0");await sleep(600);await G.p.click('#ptJoin');await sleep(300);await G.p.fill('#pjIn',code);
  await waitE(G,"NET.role==='guest'&&NET.mem.length===2",30000,'guest in the room');await waitE(H,"NET.mem.length===2&&NET.mem.every(m=>m.on)",15000,'host sees the guest');
  const gp=await G.E('NET.you');ok(!!gp,'guest id '+gp);
  {const seen=P=>P.E("NET.cfg.map"),Q=[H,G];if(await seen(H)!==MAP){await H.p.click('#prMap');await waitE(H,"!$('ptPick').classList.contains('hide')",5000,'world picker');await H.p.click('#ppB [data-pp="'+MAP+'"]')}
    for(const P of Q)await waitE(P,"NET.cfg.map==='"+MAP+"'",8000,'the room shows the world');ok(new RegExp(await H.E("MAPS['"+MAP+"'].n")).test(await G.E("$('prMap').textContent")),'the host picked '+MAP+', the guest\'s room shows it')}
  // start: loading, countdown, GO on both screens
  const t0=Date.now();await H.p.click('#prStart');
  await waitE(H,"NET.h&&state==='play'",40000,'host in the match');await waitE(G,"NET.g&&state==='play'",60000,'guest in the match');
  ok(true,'both in the match after '+((Date.now()-t0)/1000).toFixed(1)+'s');
  await waitE(G,"NET.M&&NET.M.cd>0||!NET.w",30000,'guest countdown');
  
  await waitE(H,"!NET.w",30000,'host past GO');await waitE(G,"!NET.w",30000,'guest past GO');
  await H.E("window.__SC=[];setInterval(()=>{__SC.push([performance.now(),heads.map(h=>h.score|0)]);if(__SC.length>60)__SC.shift()},100);0");
  ok(true,'countdown over on both after '+((Date.now()-t0)/1000).toFixed(1)+'s');
  // the same field in the same order
  const rH=JSON.parse(await H.E("JSON.stringify(heads.map(h=>h.skin+'|'+(h.bot?'b':'p')))")),rG=JSON.parse(await G.E("JSON.stringify(heads.map(h=>h.skin+'|'+(h.bot?'b':'p')))"));
  ok(rH.length===16&&rG.length===16,'16 characters on both ('+rH.length+', '+rG.length+')');
  ok(rH.map(x=>x.split('|')[0]).join()===rG.map(x=>x.split('|')[0]).join(),'same characters in the same order');
  ok(await H.E("player.skin==='robot'&&heads[0]===player")&&await G.E("player.skin==='panda'&&player.hi===1"),'each player controls their own character');
  ok(await H.E(`(()=>{const h=heads.find(h=>h.net==='${gp}');return !!h&&h.skin==='panda'&&!h.bot})()`),'host runs the guest as a remote player, not a bot');
  // rivals, party friends included, use the light model; your own is the full one
  const figOk=e=>`(()=>{const same=(h,k)=>!!FIGC[k]&&h.c.torso.children.some(m=>m.userData.figPart&&m.geometry===FIGC[k].geo.torso),fr=heads.find(h=>h!==player&&!h.bot);
    return !!fr&&same(fr,fr.skin+'~lo')&&same(player,player.skin)&&heads.filter(h=>h.bot).every(h=>same(h,h.skin+'~lo'))})()`;
  await H.p.waitForFunction(s=>__ev(s),figOk(),{timeout:15000}).catch(()=>{});await G.p.waitForFunction(s=>__ev(s),figOk(),{timeout:15000}).catch(()=>{});
  ok(await H.E(figOk())&&await G.E(figOk()),'the friend and every rival are drawn with their light model on both screens; each player has the full one');
  ok(await G.E("NET.M.fpBad")===false||await G.E("!NET.M.fpBad"),'same world on both (fingerprint)');
  // movement: the guest pushes the stick for 2 s; their own screen moves at once, the host follows
  const g0=JSON.parse(await G.E("JSON.stringify([player.x,player.z])")),h0=JSON.parse(await H.E(`JSON.stringify((h=>[h.x,h.z])(heads.find(h=>h.net==='${gp}')))`));
  ok(Math.hypot(g0[0]-h0[0],g0[1]-h0[1])<1,'guest starts at the same spot on both ('+Math.hypot(g0[0]-h0[0],g0[1]-h0[1]).toFixed(2)+')');
  await G.E("joy.on=true;joy.dx=40;joy.dy=-10;0");await sleep(150);
  const g1=JSON.parse(await G.E("JSON.stringify([player.x,player.z])"));ok(Math.hypot(g1[0]-g0[0],g1[1]-g0[1])>.2,'guest moves at once on their own screen ('+Math.hypot(g1[0]-g0[0],g1[1]-g0[1]).toFixed(2)+' in 0.15s)');
  await sleep(1850);await G.E("joy.on=false;joy.dx=joy.dy=0;0");await sleep(1200);
  const g2=JSON.parse(await G.E("JSON.stringify([player.x,player.z])")),h2=JSON.parse(await H.E(`JSON.stringify((h=>[h.x,h.z])(heads.find(h=>h.net==='${gp}')))`));
  const moved=Math.hypot(h2[0]-h0[0],h2[1]-h0[1]),gap=Math.hypot(g2[0]-h2[0],g2[1]-h2[1]);
  ok(moved>3,'host moved the guest '+moved.toFixed(1)+' units');ok(gap<.6,'guest and host agree on where the guest stopped (gap '+gap.toFixed(2)+')');
  if(MAP==='toybox'){await sleep(5000);const q=()=>Promise.all([H,G].map(P=>P.E("movers.map(o=>[o.x,o.z,o.alive?1:0])"))),[a,b]=await q(),d=a.map((v,i)=>v[2]&&b[i][2]?Math.hypot(v[0]-b[i][0],v[1]-b[i][1]):0);ok(a.length===13&&Math.max(...d)<2.5,'the train and the walking toys are at the same places on both: largest gap '+Math.max(...d).toFixed(2))}
  // how the host's copy of the guest's character looks on the guest's screen vs the host's: everyone else 0.1 s behind
  const bH=JSON.parse(await H.E("JSON.stringify(heads.slice(2,6).map(h=>[h.x,h.z]))")),bG=JSON.parse(await G.E("JSON.stringify(heads.slice(2,6).map(h=>[h.x,h.z]))"));
  const bgap=Math.max(...bH.map((p,i)=>Math.hypot(p[0]-bG[i][0],p[1]-bG[i][1])));ok(bgap<4,'bots drawn close to the host\'s positions on the guest (max gap '+bgap.toFixed(2)+')');
  // let the match run, then compare destruction, scores and the timer
  await G.E("joy.on=true;joy.dx=-30;joy.dy=30;0");await sleep(6000);await G.E("joy.on=false;joy.dx=joy.dy=0;0");await sleep(1500);
  const dH=JSON.parse(await H.E("JSON.stringify(objs.filter(o=>!o.alive).map(o=>o.oi))")),dG=JSON.parse(await G.E("JSON.stringify(objs.filter(o=>!o.alive).map(o=>o.oi))"));
  // nothing the guest's own character can bump into is hidden-but-solid there (a broken object is no longer alive on every screen)
  ok(await G.E("objs.every(o=>!(o.gone&&o.alive))"),'no hidden objects left solid on the guest');
  const sH=new Set(dH),sG=new Set(dG),both=dH.filter(i=>sG.has(i)).length,uni=new Set([...dH,...dG]).size;
  ok(dH.length>5,'objects broken so far: host '+dH.length+', guest '+dG.length);ok(uni===0||both/uni>.9,'the same objects are broken on both ('+both+' of '+uni+')');
  // scores: the guest's picture runs a little behind the host's, so each guest score must be one the host had in the last 1.5 s
  const scG=JSON.parse(await G.E("JSON.stringify(heads.map(h=>h.score|0))")),hist=JSON.parse(await H.E("JSON.stringify(__SC.filter(e=>performance.now()-e[0]<1500).map(e=>e[1]).concat([heads.map(h=>h.score|0)]))"));
  const bad=scG.map((s,i)=>{const lo=Math.min(...hist.map(r=>r[i])),hi=Math.max(...hist.map(r=>r[i]));return s<lo-1||s>hi+1?i+':'+s+' not in '+lo+'..'+hi:''}).filter(Boolean);
  ok(!bad.length,'scores match the host\'s (within its last 1.5 s) '+(bad.join(', ')||'for all 16; e.g. host '+hist[hist.length-1].slice(0,4)+' guest '+scG.slice(0,4)));
  const tH=await H.E('timeLeft'),tG=await G.E('timeLeft');ok(Math.abs(tH-tG)<1.2,'timer: host '+tH.toFixed(1)+' guest '+tG.toFixed(1));
  await shot(H,'pm_play_host.png');await shot(G,'pm_play_guest.png');
  // an ability on the guest's screen happens in the host's match
  const ab0=await G.E("player.ab[0]");await waitE(G,"player.alive&&player.stun<=0&&!player.jmp",15000,'guest free to use an ability');
  await G.E("abPress(0);0");await sleep(600);
  ok(await H.E(`heads.find(h=>h.net==='${gp}').at['${ab0}']>0`),'guest\'s '+ab0+' is on in the host\'s match');
  ok(await G.E(`player.at['${ab0}']>0`),'and on the guest\'s own screen');
  await sleep(4500);
  // attack and dodge from the guest
  await G.E("player.acd=0;player.dcd=0;cbPress(0);0");await sleep(250);
  ok(await H.E(`(h=>h.ak>0||h.acd>0)(heads.find(h=>h.net==='${gp}'))`),'guest\'s attack reaches the host');
  await sleep(1500);await G.E("joy.on=true;joy.dx=40;joy.dy=0;0");await sleep(200);await G.E("player.dcd=0;cbPress(1);0");await sleep(200);
  ok(await H.E(`(h=>h.dsh>0||h.dcd>0)(heads.find(h=>h.net==='${gp}'))`),'guest\'s dodge reaches the host');await G.E("joy.on=false;joy.dx=joy.dy=0;0");
  // the new combat on both screens: a rival's red circle is locked in the same place, a miss leaves the guest dazed, dazed stars show
  await sleep(2600);
  const bi=await H.E(`(()=>{const G=heads.find(h=>h.net==='${gp}');for(const h of heads)if(h.bot&&h!==G&&Math.hypot(h.x-G.x,h.z-G.z)<40){h.x=clamp(G.x+(h.x>G.x?45:-45),-B+5,B-5);h.think=0}
    const b=heads.find(h=>h.bot&&!h.net&&h.alive&&h.stun<=0&&cbFree(h)&&!(h.vul>0)&&!h.ak&&!(h.dsh>0))||heads.find(h=>h.bot&&!h.net&&h.alive&&h.stun<=0);b.x=clamp(G.x+3,-B+5,B-5);b.z=G.z;b.acd=0;b.cbOff=1;window.__cb0=window.__cb0||cbBot;cbBot=(x,dt)=>{if(x.cbOff)return;__cb0(x,dt)};b.think=1e9;b.tx=b.x;b.tz=b.z;b.tgt='w';
    G.prot=0;cbAttack(b,G);return b.hi})()`);
  const ring=await waitE(G,`heads[${bi}].ak===1&&!!heads[${bi}].tel&&heads[${bi}].tel.m.visible&&heads[${bi}].tel.m.material.uniforms.uC.value===TELC.foe`,3000,'red circle on the guest').then(()=>true,()=>false);
  const cH=JSON.parse(await H.E(`JSON.stringify([heads[${bi}].akX,heads[${bi}].akZ,heads[${bi}].akR])`)),cG=JSON.parse(await G.E(`JSON.stringify([heads[${bi}].akX,heads[${bi}].akZ,heads[${bi}].akR])`));
  ok(ring&&Math.abs(cH[0]-cG[0])<.15&&Math.abs(cH[1]-cG[1])<.15&&Math.abs(cH[2]-cG[2])<.05,'a rival\'s red circle shows on the guest\'s screen, locked where the host has it ('+cH.map(v=>v.toFixed(1))+' / '+cG.map(v=>v.toFixed(1))+')');
  await sleep(2500);
  await H.E(`(()=>{const G=heads.find(h=>h.net==='${gp}'),b=heads[${bi}];b.x=clamp(G.x+60,-B+5,B-5);b.vul=0;b.stun=0;b.acd=0;b.ak=0;cbAttack(b,null);return 0})()`);
  const daz=await waitE(G,`heads[${bi}].vul>0&&heads[${bi}].stars.visible`,4000,'dazed rival on the guest').then(()=>true,()=>false);ok(daz,'a rival that missed is dazed under golden stars on the guest\'s screen too');
  await waitE(G,"player.alive&&player.stun<=0&&!player.ak&&!(player.vul>0)",8000,'guest free');await G.E("player.acd=0;cbPress(0);0");
  const gmiss=await waitE(G,"player.vul>0",4000,'guest dazed after a miss').then(()=>true,()=>false);
  ok(gmiss&&await H.E(`(h=>h.vul>0||h.acd>0)(heads.find(h=>h.net==='${gp}'))`),'the guest\'s own miss leaves them dazed on their screen and in the host\'s match');
  ok(!(await G.E("cbAttack(player)")),'a dazed guest cannot attack');
  // ... but is not held: it runs on its own screen and in the host's match
  const gq=`JSON.stringify((h=>[h.x,h.z,h.vul])(heads.find(h=>h.net==='${gp}')))`;
  const gm0=JSON.parse(await G.E("JSON.stringify([player.x,player.z,player.vul])")),hm0=JSON.parse(await H.E(gq));
  // (towards the most open side, for half a second and twelve frames at least: a wall next to the guest or a slow machine is not what this checks)
  await G.E(`(()=>{let b=[40,0],q=-1;for(let k=0;k<16;k++){const a=k/16*TAU,dx=Math.cos(a),dz=Math.sin(a);let f=0;for(let d=1;d<=9;d++){const x=player.x+dx*d,z=player.z+dz*d;if(Math.abs(x)>B-3||Math.abs(z)>B-3||!subLand(x,z)||objs.some(o=>{if(!o.alive)return false;const X=o.x-x,Z=o.z-z,c=o.cc==null?1:o.cc,s=o.cs||0;return Math.abs(X*c-Z*s)<(o.hx||.5)+player.rs&&Math.abs(X*s+Z*c)<(o.hz||.5)+player.rs}))break;f=d}if(f>q){q=f;b=[dx*40,dz*40]}}window.__open=q;
    joy.on=true;joy.dx=b[0];joy.dy=b[1];window.__fr=0;const F=()=>{window.__fr++;requestAnimationFrame(F)};if(!window.__frOn){window.__frOn=1;requestAnimationFrame(F)}return 0})()`);
  await sleep(500);{const t0=Date.now();while(Date.now()-t0<4000&&(await G.E('window.__fr'))<12)await sleep(60)}
  const gm1=JSON.parse(await G.E("JSON.stringify([player.x,player.z,player.vul])")),hm1=JSON.parse(await H.E(gq));await G.E("joy.on=false;joy.dx=joy.dy=0;0");
  const gd=Math.hypot(gm1[0]-gm0[0],gm1[1]-gm0[1]),hd=Math.hypot(hm1[0]-hm0[0],hm1[1]-hm0[1]);
  ok(gm0[2]>0&&gd>1&&hd>.8,'a dazed guest still runs: moved '+gd.toFixed(1)+' on their screen and '+hd.toFixed(1)+' in the host\'s match (dazed there too: '+(hm0[2]>0)+'; open ground ahead: '+await G.E('window.__open')+')');
  await H.E("cbBot=window.__cb0||cbBot;0");
  // the end: both see results with their own place, then go back to the party room
  await H.E("timeLeft=4;0");await waitE(H,"state==='end'",20000,'host match ends');await waitE(G,"state==='end'",20000,'guest match ends');
  const rsOn=async P=>waitE(P,"!$('end').classList.contains('hide')",9000,'results').then(()=>true,()=>false);ok(await rsOn(H)&&await rsOn(G),'results on both');
  await sleep(1500);ok(await H.E("ERRS.length===0")&&await G.E("ERRS.length===0"),'no error box on either screen after the end '+JSON.stringify([await H.E("ERRS"),await G.E("ERRS")]));
  ok(await G.E("heads.filter(h=>h.pup).every(h=>Number.isFinite(h.x)&&h.g.visible!==undefined)&&(player.cel!==undefined||player.celZ!==undefined)"),'guest: the others stand where they stopped and the own character celebrates');
  ok(await G.E("$('again').textContent")==='Back to Party','guest\'s button: '+await G.E("$('again').textContent"));
  const rkH=await H.E("$('rank').textContent"),rkG=await G.E("$('rank').textContent");ok(/^#\d+$/.test(rkH)&&/^#\d+$/.test(rkG),'places: host '+rkH+' guest '+rkG);
  await shot(H,'pm_end_host.png');await shot(G,'pm_end_guest.png');
  // as a player would: the reward count finishes (or is skipped), a level-up or unlock shows and is closed, then Back to Party
  const back=async P=>{await waitE(P,"RS.done",20000,'results finished');await sleep(900);
    for(let k=0;k<8;k++){const w=await P.E("!$('lvup').classList.contains('hide')?'luGo':!$('unlock').classList.contains('hide')?'ulLater':CEL?'wait':''");if(!w)break;if(w!=='wait')await P.p.click('#'+w);await sleep(900)}
    await P.p.click('#again')};
  await back(H);await back(G);
  await waitE(H,"!$('proom').classList.contains('hide')&&state==='menu'",15000,'host back in the room');await waitE(G,"!$('proom').classList.contains('hide')&&state==='menu'",15000,'guest back in the room');
  await waitE(H,"NET.mem.length===2&&NET.mem.every(m=>m.on&&!m.me.busy)",15000,'both ready in the room');ok(true,'both back in the party room');
  // a second match: the guest leaves in the middle; the host's match goes on with a bot in their place
  await H.p.click('#prStart');await waitE(H,"NET.h&&state==='play'&&!NET.w",60000,'second match');await waitE(G,"NET.g&&state==='play'&&!NET.w",60000,'guest in second match');
  ok(true,'second match started');await sleep(2000);
  const gi=await H.E(`heads.find(h=>h.net==='${gp}').hi`);
  await G.E("leaveMatch();0");await sleep(2500);
  ok(await G.E("state==='menu'&&!NET.code"),'guest is back in their lobby, out of the party');
  ok(await H.E(`(h=>!!h&&h.bot&&h.left)(heads.find(h=>h.hi===${gi}))`),'host: a bot takes over the guest\'s character');
  ok(await H.E("state==='play'"),'host\'s match goes on');
  await shot(H,'pm_left_host.png');
  await H.E("timeLeft=2;0");await waitE(H,"state==='end'",20000,'host second match ends');ok(true,'host finishes the match alone');
  console.log('host errors:',H.errs.slice(0,6));console.log('guest errors:',G.errs.slice(0,6));
  if(H.errs.length||G.errs.length)fail++;
}catch(e){console.log('FAIL exception',e.message);fail++}
console.log(fail?fail+' FAILED':'ALL PASS');await b.close();process.exit(0)})();
