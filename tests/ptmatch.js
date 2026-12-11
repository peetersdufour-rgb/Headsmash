// party match between two browsers on the local party server: start, countdown, the same field, movement and prediction,
// shared destruction, scores and timer, abilities, attack and dodge, results and Back to Party, then a guest leaving mid-match
const {browser,player,vis,waitE,sleep}=require('./ptlib');
const SH='/tmp/claude-0/s/017389373754/scratchpad/shots/';
(async()=>{const b=await browser();let fail=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fail++};
try{
  const H=await player(b,{name:'Ana',skin:'robot',xp:9000});
  const G=await player(b,{name:'Ben',skin:'ninja',xp:3000});
  // a room with both
  await H.E("partyOpen();0");await sleep(800);await H.p.click('#ptHost');await waitE(H,"NET.code.length===6&&!$('proom').classList.contains('hide')",30000,'room opens');
  const code=await H.E('NET.code');
  await G.E("partyOpen();0");await sleep(600);await G.p.click('#ptJoin');await sleep(300);await G.p.fill('#pjIn',code);
  await waitE(G,"NET.role==='guest'&&NET.mem.length===2",30000,'guest in the room');await waitE(H,"NET.mem.length===2&&NET.mem.every(m=>m.on)",15000,'host sees the guest');
  const gp=await G.E('NET.you');ok(!!gp,'guest id '+gp);
  // start: loading, countdown, GO on both screens
  const t0=Date.now();await H.p.click('#prStart');
  await waitE(H,"NET.h&&state==='play'",40000,'host in the match');await waitE(G,"NET.g&&state==='play'",60000,'guest in the match');
  ok(true,'both in the match after '+((Date.now()-t0)/1000).toFixed(1)+'s');
  await waitE(G,"NET.M&&NET.M.cd>0||!NET.w",30000,'guest countdown');
  await G.p.screenshot({path:SH+'pm_countdown_guest.png'});
  await waitE(H,"!NET.w",30000,'host past GO');await waitE(G,"!NET.w",30000,'guest past GO');
  ok(true,'countdown over on both after '+((Date.now()-t0)/1000).toFixed(1)+'s');
  // the same field in the same order
  const rH=JSON.parse(await H.E("JSON.stringify(heads.map(h=>h.skin+'|'+(h.bot?'b':'p')))")),rG=JSON.parse(await G.E("JSON.stringify(heads.map(h=>h.skin+'|'+(h.bot?'b':'p')))"));
  ok(rH.length===16&&rG.length===16,'16 characters on both ('+rH.length+', '+rG.length+')');
  ok(rH.map(x=>x.split('|')[0]).join()===rG.map(x=>x.split('|')[0]).join(),'same characters in the same order');
  ok(await H.E("player.skin==='robot'&&heads[0]===player")&&await G.E("player.skin==='ninja'&&player.hi===1"),'each player controls their own character');
  ok(await H.E(`(()=>{const h=heads.find(h=>h.net==='${gp}');return !!h&&h.skin==='ninja'&&!h.bot})()`),'host runs the guest as a remote player, not a bot');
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
  // how the host's copy of the guest's character looks on the guest's screen vs the host's: everyone else 0.1 s behind
  const bH=JSON.parse(await H.E("JSON.stringify(heads.slice(2,6).map(h=>[h.x,h.z]))")),bG=JSON.parse(await G.E("JSON.stringify(heads.slice(2,6).map(h=>[h.x,h.z]))"));
  const bgap=Math.max(...bH.map((p,i)=>Math.hypot(p[0]-bG[i][0],p[1]-bG[i][1])));ok(bgap<4,'bots drawn close to the host\'s positions on the guest (max gap '+bgap.toFixed(2)+')');
  // let the match run, then compare destruction, scores and the timer
  await G.E("joy.on=true;joy.dx=-30;joy.dy=30;0");await sleep(6000);await G.E("joy.on=false;joy.dx=joy.dy=0;0");await sleep(1500);
  const dH=JSON.parse(await H.E("JSON.stringify(objs.filter(o=>!o.alive).map(o=>o.oi))")),dG=JSON.parse(await G.E("JSON.stringify(objs.filter(o=>!o.alive).map(o=>o.oi))"));
  const sH=new Set(dH),sG=new Set(dG),both=dH.filter(i=>sG.has(i)).length,uni=new Set([...dH,...dG]).size;
  ok(dH.length>5,'objects broken so far: host '+dH.length+', guest '+dG.length);ok(uni===0||both/uni>.9,'the same objects are broken on both ('+both+' of '+uni+')');
  const scH=JSON.parse(await H.E("JSON.stringify(heads.map(h=>h.score|0))")),scG=JSON.parse(await G.E("JSON.stringify(heads.map(h=>h.score|0))"));
  const sgap=scH.map((s,i)=>Math.abs(s-scG[i])/Math.max(10,s));ok(Math.max(...sgap)<.12,'scores match (worst gap '+(Math.max(...sgap)*100).toFixed(0)+'%) host '+scH.slice(0,4)+' guest '+scG.slice(0,4));
  const tH=await H.E('timeLeft'),tG=await G.E('timeLeft');ok(Math.abs(tH-tG)<1.2,'timer: host '+tH.toFixed(1)+' guest '+tG.toFixed(1));
  await H.p.screenshot({path:SH+'pm_play_host.png'});await G.p.screenshot({path:SH+'pm_play_guest.png'});
  // an ability on the guest's screen happens in the host's match
  await G.E("abPress(0);0");await sleep(600);
  ok(await H.E(`heads.find(h=>h.net==='${gp}').prot>0`),'guest\'s shield is up in the host\'s match');
  ok(await G.E("player.prot>0"),'and on the guest\'s own screen');
  await sleep(4500);
  // attack and dodge from the guest
  await G.E("player.acd=0;player.dcd=0;cbPress(0);0");await sleep(250);
  ok(await H.E(`(h=>h.ak>0||h.acd>0)(heads.find(h=>h.net==='${gp}'))`),'guest\'s attack reaches the host');
  await sleep(1500);await G.E("joy.on=true;joy.dx=40;joy.dy=0;0");await sleep(200);await G.E("player.dcd=0;cbPress(1);0");await sleep(200);
  ok(await H.E(`(h=>h.dsh>0||h.dcd>0)(heads.find(h=>h.net==='${gp}'))`),'guest\'s dodge reaches the host');await G.E("joy.on=false;joy.dx=joy.dy=0;0");
  // the end: both see results with their own place, then go back to the party room
  await H.E("timeLeft=4;0");await waitE(H,"state==='end'",20000,'host match ends');await waitE(G,"state==='end'",20000,'guest match ends');
  await sleep(1200);ok(await vis(H,'end')&&await vis(G,'end'),'results on both');
  ok(await G.E("$('again').textContent")==='Back to Party','guest\'s button: '+await G.E("$('again').textContent"));
  const rkH=await H.E("$('rank').textContent"),rkG=await G.E("$('rank').textContent");ok(/^#\d+$/.test(rkH)&&/^#\d+$/.test(rkG),'places: host '+rkH+' guest '+rkG);
  await H.p.screenshot({path:SH+'pm_end_host.png'});await G.p.screenshot({path:SH+'pm_end_guest.png'});
  await H.p.click('#again');await G.p.click('#again');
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
  await H.p.screenshot({path:SH+'pm_left_host.png'});
  await H.E("timeLeft=2;0");await waitE(H,"state==='end'",20000,'host second match ends');ok(true,'host finishes the match alone');
  console.log('host errors:',H.errs.slice(0,6));console.log('guest errors:',G.errs.slice(0,6));
  if(H.errs.length||G.errs.length)fail++;
}catch(e){console.log('FAIL exception',e.message);fail++}
console.log(fail?fail+' FAILED':'ALL PASS');await b.close();process.exit(0)})();
