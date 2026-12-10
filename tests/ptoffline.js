// the live site has no party server yet: the Party screens open, Host and Join explain that parties are not online, solo still plays
const {browser,player,waitE,sleep}=require('./ptlib');
const SH='/tmp/claude-0/s/017389373754/scratchpad/shots/';
(async()=>{const b=await browser();let fail=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fail++};
try{
  const P=await player(b,{name:'Alex',skin:'ninja',url:'http://localhost:8765/index.html'});
  ok(await P.E("ptServer()===''"),'no party server configured');
  await P.p.click('#partyBtn');await sleep(1500);ok(await P.E("!$('party').classList.contains('hide')"),'Party button opens the Party screen');
  await P.p.click('#ptHost');await waitE(P,"!$('ptMsg').classList.contains('hide')",10000,'host message');
  ok(/almost here/.test(await P.E("$('pmH').textContent")),'Host: '+await P.E("$('pmH').textContent+' / '+$('pmP').textContent"));
  await P.p.screenshot({path:SH+'pt_offline_host.png'});
  await P.p.click('#pmRow button');await sleep(300);ok(await P.E("$('ptMsg').classList.contains('hide')&&!NET.ws"),'message closes, no connection made');
  await P.p.click('#ptJoin');await sleep(300);await P.p.fill('#pjIn','123456');await waitE(P,"!$('ptMsg').classList.contains('hide')",10000,'join message');
  ok(/almost here/.test(await P.E("$('pmH').textContent")),'Join explains too');
  await P.p.click('#pmRow button');await sleep(200);
  await P.E("sheet('pjoin',false);sheet('party',false);0");
  // back to solo: a match starts and runs
  await P.E("startGame();0");await sleep(5000);
  const t0=await P.E("timeLeft");await sleep(3000);const st=await P.E("JSON.stringify({state,heads:heads.length,net:!!(NET.M||NET.g||NET.h),t:timeLeft,T:MAPS[MAPID].time,sc:Math.round(player.score)})");
  const S=JSON.parse(st);ok(S.state==='play'&&S.heads>=8&&!S.net&&S.t<t0&&S.t<S.T,'solo match runs '+st);
  await P.E("pauseGame();0");ok(await P.E("paused&&$('pzNote').classList.contains('hide')&&$('pzLeave').lastChild.textContent==='Return to Lobby'"),'solo pause menu unchanged');
  await P.E("resumeGame();endGame();0");await sleep(1500);
  ok(await P.E("state==='end'&&$('again').textContent==='Play again'&&$('home').lastChild.textContent==='Return to Lobby'"),'solo results buttons unchanged');
  ok(!P.errs.length,'errors: '+JSON.stringify(P.errs));
}catch(e){console.log('FAIL exception '+e.message);fail++}
console.log(fail?'FAILED '+fail:'ALL PASS');await b.close();process.exit(fail?1:0)})();
