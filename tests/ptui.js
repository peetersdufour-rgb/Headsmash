// party screens: hub, hosting a room, joining (wrong code, right code), the waiting room on both sides, the map picker
const {browser,player,vis,waitE,sleep}=require('./ptlib');
const SH='/tmp/claude-0/s/017389373754/scratchpad/shots/';
(async()=>{const b=await browser();let fail=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fail++};
try{
  const H=await player(b,{name:'Alex',skin:'ninja',xp:9000});
  const G=await player(b,{name:'Sam',skin:'pumpkin',xp:1200});
  // the hub
  await H.E("partyOpen();0");await sleep(2500);ok(await vis(H,'party'),'hub opens');
  {const t0=Date.now();try{await waitE(H,"!!$('ptArt').dataset.k",60000,'hub art')}catch(e){}ok(await H.E("!!$('ptArt').dataset.k&&$('ptArt').querySelectorAll('.ptc').length===3&&$('ptArt').querySelectorAll('.ptsh').length===3"),'hub art rendered: three characters, each with its own shadow (built on demand: '+((Date.now()-t0)/1000+2.5).toFixed(1)+'s after opening)')}
  await H.p.screenshot({path:SH+'pt_hub.png'});
  // host a room
  await H.p.click('#ptHost');await waitE(H,"!$('proom').classList.contains('hide')&&NET.code.length===6",30000,'room opens');
  const code=await H.E('NET.code');ok(/^\d{6}$/.test(code),'room code '+code);
  ok(await H.E("$('prCode').textContent.replace(/\\s/g,'')===NET.code"),'code shown');
  ok(await H.E("NET.role==='host'&&$('prStart')&&!$('prStart').disabled"),'host can start');
  await sleep(500);await H.p.screenshot({path:SH+'pt_room_host1.png'});
  // join: a wrong code first
  await G.E("partyOpen();0");await sleep(600);await G.p.click('#ptJoin');await sleep(400);ok(await vis(G,'pjoin'),'join screen');
  await G.p.screenshot({path:SH+'pt_join.png'});
  const bad=code==='000000'?'111111':'000000';
  await G.p.fill('#pjIn',bad);await waitE(G,"$('pjErr').textContent.length>0",30000,'error for a wrong code');
  ok(/No party with that code/.test(await G.E("$('pjErr').textContent")),'wrong code: '+await G.E("$('pjErr').textContent"));
  await sleep(300);await G.p.screenshot({path:SH+'pt_join_err.png'});
  await G.p.fill('#pjIn','12a');ok(await G.E("$('pjIn').value==='12'"),'letters are dropped');
  await G.p.fill('#pjIn',code);await waitE(G,"!$('proom').classList.contains('hide')&&NET.role==='guest'",30000,'guest in the room');
  ok(await G.E("NET.mem.length===2&&NET.mem.some(m=>m.me.name==='Alex'&&m.host)"),'guest sees the host');
  await waitE(H,"NET.mem.length===2",10000,'host sees the guest');
  ok(await H.E("$('prList').querySelectorAll('.prp').length===2&&$('prList').querySelectorAll('.pkick').length===1"),'host list: 2 players, 1 kick button');
  ok(await G.E("!$('prStart')&&$('prList').querySelectorAll('.pkick').length===0"),'guest: no start, no kick');
  await sleep(800);await H.p.screenshot({path:SH+'pt_room_host2.png'});await G.p.screenshot({path:SH+'pt_room_guest.png'});
  // host changes the mode and map; the guest's room follows
  await H.p.click('#prMode');await sleep(400);await H.p.screenshot({path:SH+'pt_pick_mode.png'});
  await H.p.click('[data-pm="royale"]');await waitE(G,"NET.cfg.mode==='royale'",10000,'guest sees the mode');ok(true,'mode change reaches the guest');
  if(await H.E("$('prMap').disabled")){   // one world open (the others are coming soon): nothing to change, and the button says so
    ok(await H.E("MAPORDER.filter(mapLive).length===1&&NET.cfg.map==='city'&&$('prMap').textContent.includes(MAPS.city.n)&&!$('prMap').querySelector('.pch')"),'only the Suburban City is open: the map is fixed and has no Change')}
  else{
  await H.p.click('#prMap');await sleep(400);await H.p.screenshot({path:SH+'pt_pick_map.png'});
  // every world can be played in a party, whatever the host has opened in Solo, and playing one there opens nothing in Solo
  const locked=await H.E("MAPORDER.filter(id=>mapLive(id)&&!pgMapOpen(id)).length");ok(locked>0,'worlds the host has not opened in Solo: '+locked);
  ok(await H.E("(()=>{const B=[...$('ppB').querySelectorAll('[data-pp]')];return B.length===MAPORDER.filter(mapLive).length&&B.every(b=>!b.disabled)})()"),'every released world can be picked, opened in Solo or not');
  const lk=await H.E("MAPORDER.find(id=>mapLive(id)&&!pgMapOpen(id))");await H.p.click(`[data-pp="${lk}"]`);
  await waitE(G,`NET.cfg.map==='${lk}'`,10000,'guest sees the world');ok(await H.E(`NET.cfg.map==='${lk}'&&!pgMapOpen('${lk}')&&!save.maps.includes('${lk}')`),'the host picks '+lk+' (not open in Solo); it stays closed in Solo');
  await H.p.click('#prMap');await sleep(400);await H.p.click('[data-pp="city"]');await waitE(G,"NET.cfg.map==='city'",10000,'guest sees city');
  }
  if(await H.E("!$('ptPick').classList.contains('hide')"))await H.p.click('#ppX');await sleep(200);
  // the guest's own screen has no controls for mode/map
  ok(await G.E("$('prMode').disabled&&$('prMap').disabled"),'guest cannot change settings');
  await sleep(400);await G.p.screenshot({path:SH+'pt_room_guest2.png'});
  // a desktop-size room
  const D=await player(b,{name:'Kim',skin:'robot',vp:{width:1280,height:800},mobile:false});
  await D.E("partyOpen();0");await sleep(500);await D.p.click('#ptJoin');await sleep(300);await D.p.fill('#pjIn',code);
  await waitE(D,"!$('proom').classList.contains('hide')",30000,'desktop guest joins');await sleep(800);await D.p.screenshot({path:SH+'pt_room_desktop.png'});
  await waitE(H,"NET.mem.length===3",10000,'host sees 3');
  // kick: the host removes Kim
  const kid=await D.E('NET.you');await H.p.click(`[data-kick="${kid}"]`);await sleep(300);await H.p.screenshot({path:SH+'pt_kick_confirm.png'});
  await H.p.click('#pmRow .red');await waitE(D,"!$('ptMsg').classList.contains('hide')&&!NET.code",15000,'kicked guest told');
  ok(/removed/.test(await D.E("$('pmP').textContent")),'kicked message: '+await D.E("$('pmH').textContent"));
  await D.p.screenshot({path:SH+'pt_kicked.png'});await waitE(H,"NET.mem.length===2",10000,'host list after kick');ok(true,'kick works');
  // the guest leaves and comes back with the same code
  await G.p.click('#prBack');await sleep(300);await G.p.click('#pmRow .red');await waitE(H,"NET.mem.length===1",10000,'host sees the guest leave');ok(true,'leave works');
  await G.E("partyOpen();0");ok(await vis(G,'party'),'guest back at the hub');
  await G.p.click('#ptJoin');await sleep(300);await G.p.fill('#pjIn',code);await waitE(G,"NET.role==='guest'",30000,'rejoin');ok(true,'rejoin with the same code');
  for(const P of[H,G,D])ok(!P.errs.length,P.name+' errors: '+JSON.stringify(P.errs));
}catch(e){console.log('FAIL exception '+e.message);fail++}
console.log(fail?'FAILED '+fail:'ALL PASS');await b.close();process.exit(fail?1:0)})();
