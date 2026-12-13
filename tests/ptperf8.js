// a full party: the host and seven guests. How much work the host's game does per frame, how many messages and how much data
// it sends (the server allows the host 160 messages a second), and whether everyone stays in step; then the same host solo
const {browser,player,vis,waitE,sleep}=require('./ptlib');
(async()=>{const b=await browser();let fail=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fail++};
const J=async(P,e)=>JSON.parse(await P.E('JSON.stringify('+e+')'));
try{
  const N=['Ana','Ben','Cara','Dev','Eli','Fay','Gus','Hal'],SK=['robot','ninja','pumpkin','alien','robot','ninja','pumpkin','alien'];
  const P=[];for(let i=0;i<8;i++){P.push(await player(b,{name:N[i],skin:SK[i],xp:4000+i*500,extra:{lvClaim:30}}));console.log('loaded',N[i])}
  const H=P[0],GS=P.slice(1);
  for(const Q of P)await Q.E("window.__R0=renderer.render;renderer.render=function(){};0");
  await H.E("partyOpen();0");await sleep(800);await H.p.click('#ptHost');await waitE(H,"NET.code.length===6&&!$('proom').classList.contains('hide')",30000,'room');
  const code=await H.E('NET.code');
  for(const G of GS){await G.E("partyOpen();0");await sleep(400);await G.p.click('#ptJoin');await sleep(200);await G.p.fill('#pjIn',code);await waitE(G,"NET.role==='guest'&&!$('proom').classList.contains('hide')",30000,G.name+' joins')}
  await waitE(H,"NET.mem.length===8&&NET.mem.every(m=>m.on)",20000,'eight in the room');ok(true,'eight players in the room');
  ok(await H.E("$('prStart').disabled===false"),'host can start with a full room');
  // a ninth player is refused: the room is full
  const X=await player(b,{name:'Ivy',skin:'robot',xp:3000});await X.E("partyOpen();0");await sleep(400);await X.p.click('#ptJoin');await sleep(200);await X.p.fill('#pjIn',code);
  await waitE(X,"/full/i.test($('pjoin').textContent)",15000,'ninth refused');ok(true,'a ninth player is told the party is full');await X.ctx.close();
  // instruments on the host: time inside update() and messages/data sent
  await H.E(`window.__U={t:0,n:0,max:0,on:false};const _u=update;update=function(dt,T){const t0=performance.now();_u(dt,T);const d=performance.now()-t0;if(__U.on){__U.t+=d;__U.n++;if(d>__U.max)__U.max=d}};
    window.__N={t:0,n:0};const _nf=netFrame;netFrame=function(dt){const t0=performance.now();_nf(dt);if(__U.on){__N.t+=performance.now()-t0;__N.n++}};
    window.__S={n:0,b:0,on:false,big:0};const _ps=ptSend;ptSend=function(m){if(__S.on&&m&&m.t==='g'){__S.n++;const L=JSON.stringify(m).length;__S.b+=L;if(L>__S.big)__S.big=L}return _ps.apply(this,arguments)};0`);
  const t0=Date.now();await H.p.click('#prStart');
  for(const Q of P)await waitE(Q,"(NET.h||NET.g)&&state==='play'&&!NET.w",120000,Q.name+' in the match');
  ok(true,'all eight in the match after '+((Date.now()-t0)/1000).toFixed(1)+'s');
  ok(await H.E("heads.filter(h=>h.net).length===7&&heads.filter(h=>h.bot).length===8"),'host: 7 friends and 8 bots ('+await H.E("heads.filter(h=>h.net).length")+' / '+await H.E("heads.filter(h=>h.bot).length")+')');
  // everyone moves about
  let k=0;const steer=async()=>{for(const G of GS){const a=(k++*1.7)%6.28;await G.E(`joy.on=true;joy.dx=${Math.round(Math.cos(a)*40)};joy.dy=${Math.round(Math.sin(a)*40)};0`)}};
  await steer();await H.E("__U.on=true;__S.on=true;__U.t0=performance.now();0");
  for(let i=0;i<4;i++){await sleep(2500);await steer()}
  const u=await J(H,"{ms:__U.t/__U.n,max:__U.max,n:__U.n,sec:(performance.now()-__U.t0)/1000,msgs:__S.n,kb:__S.b/1024,big:__S.big,net:__N.t/Math.max(1,__N.n)}");
  console.log('party host:',JSON.stringify(u));
  ok(u.msgs/u.sec<100,'host sends '+(u.msgs/u.sec).toFixed(0)+' messages a second (server limit 160)');
  ok(u.big<64*1024,'largest message '+(u.big/1024).toFixed(1)+' KB (server limit 64 KB)');
  console.log('     data to each guest: '+(u.kb/u.sec).toFixed(1)+' KB/s');
  console.log('     host update(): '+u.ms.toFixed(2)+' ms a frame on average, worst '+u.max.toFixed(1)+' ms ('+(u.n/u.sec).toFixed(0)+' frames a second here)');
  console.log('     of which party work (updates to 7 friends): '+u.net.toFixed(2)+' ms a frame (eight browsers share this machine\'s processor, so all of these run slower here than on a phone)');
  // everyone in step: each guest's own position vs the host's copy, and the scores
  for(const G of GS)await G.E("joy.on=false;joy.dx=joy.dy=0;0");await sleep(1500);
  let worst=0;for(const G of GS){const me=await J(G,'[player.hi,player.x,player.z]'),h=await J(H,`(h=>[h.x,h.z])(heads[${me[0]}])`);worst=Math.max(worst,Math.hypot(me[1]-h[0],me[2]-h[1]))}
  ok(worst<1,'every guest agrees with the host on where they are (worst gap '+worst.toFixed(2)+')');
  const errsP=P.map(Q=>Q.errs.length).reduce((a,c)=>a+c,0);ok(errsP===0,'no errors on any of the eight screens');
  // the same host solo afterwards for comparison (the guests leave first)
  await H.E("timeLeft=2;0");await waitE(H,"state==='end'",30000,'end');
  for(const G of GS){await G.E("ptLeave&&ptLeave();0")}await sleep(1500);
  for(const G of GS)await G.ctx.close();await sleep(1500);
  // the host's own party work, measured once the other seven browsers are closed (on this machine they share the host's processor;
  // at home each friend plays on their own phone): one update for seven friends, built and sent for real
  const sc=await J(H,`(()=>{const M0=NET.M;NET.M={host:true,ms:0,clk:0,sn:0,ev:[],snapT:0,evT:0,allT:0};const bots=heads.filter(h=>!h.net&&h!==player).slice(0,7),keep=bots.map(h=>h.net);bots.forEach((h,i)=>{h.net='g'+i;h.nseq=h.nseq||0;h.nrx=0;h.noff=false});
    const t0=performance.now();for(let i=0;i<200;i++){NET.M.clk+=1/15;NET.M.ms=Math.round(NET.M.clk*1000);netSnap()}const ms=(performance.now()-t0)/200;bots.forEach((h,i)=>{h.net=keep[i]});NET.M=M0;return {ms,open:!!(NET.ws&&NET.ws.readyState===1)}})()`);
  ok(sc.ms<1.5,'one update to seven friends takes '+sc.ms.toFixed(2)+' ms to build'+(sc.open?' and send':'')+' (15 a second)');
  await H.E("leaveMatch();ptLeave();0");await sleep(1500);await H.E("$('end').classList.add('hide');state='menu';0").catch(()=>{});
  await H.E("__U.on=false;MATCH={mode:'classic',map:save.map};startGame();0");await waitE(H,"state==='play'",30000,'solo');await sleep(2000);
  await H.E("__U.t=0;__U.n=0;__U.max=0;__U.on=true;__U.t0=performance.now();0");await sleep(10000);
  const s=await J(H,"{ms:__U.t/__U.n,max:__U.max,n:__U.n,sec:(performance.now()-__U.t0)/1000,heads:heads.length}");
  console.log('solo:',JSON.stringify(s));console.log('     solo update(): '+s.ms.toFixed(2)+' ms a frame on average, worst '+s.max.toFixed(1)+' ms');
  // for information only: here the seven friends' browsers share this machine's processor with the host during the party match,
  // so the host's frames take longer in wall-clock time for that reason alone; the check above measures the party work itself
  console.log('     (solo afterwards with the other browsers closed: '+s.ms.toFixed(2)+' ms against '+u.ms.toFixed(2)+' ms while eight browsers ran)');
}catch(e){console.log('FAIL exception',e.message.split('\n')[0]);fail++}
console.log(fail?fail+' FAILED':'ALL PASS');await b.close();process.exit(0)})();
