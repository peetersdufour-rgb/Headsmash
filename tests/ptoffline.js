// Party connection problems. The game points at the owner's party server on Render (free plan: it sleeps when idle).
// Locally: a server that is waking up (holds connections, then starts) is waited for and the room opens; Cancel stops trying;
// a server that never answers ends with "Can't reach the party server" after about 75 s; a game with no server address
// explains that parties are not online; solo still plays. Needs the local site on :8765 (the party server on :8787 is not used).
const {browser,player,waitE,sleep}=require('./ptlib');
const net=require('net'),path=require('path'),fs=require('fs'),{spawn}=require('child_process');
const SH='/tmp/claude-0/s/017389373754/scratchpad/shots/';
const PORT=8798,SRV=[process.env.PARTY_SERVER_JS,path.join(__dirname,'..','server','server.js'),'/home/user/Headsmash/server/server.js'].find(f=>f&&fs.existsSync(f));
const portFree=p=>new Promise(r=>{const s=net.createServer().once('error',()=>r(false)).listen(p,'127.0.0.1',()=>s.close(()=>r(true)))});
(async()=>{const b=await browser();let fail=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fail++};let srv=null,stub=null;
try{
  // the game's own setting: the party server on Render
  const A=await player(b,{name:'Sam',url:'http://localhost:8765/index.html'});
  ok(await A.E("PARTY_URL==='wss://headsmash-party.onrender.com/party'&&ptServer()===PARTY_URL"),'the game connects to the party server on Render: '+await A.E("ptServer()"));
  await A.ctx.close();

  ok(await portFree(PORT),'port '+PORT+' is free for the stand-in server');
  const P=await player(b,{name:'Alex',skin:'ninja',url:'http://localhost:8765/index.html?party=ws://127.0.0.1:'+PORT+'/party'});
  const busy=()=>P.E("$('ptBusy').classList.contains('hide')?'':$('ptBusyT').textContent+' | '+$('ptBusyS').textContent");
  // the overlay is really in front: its Cancel button is what a finger at its centre would touch
  const onTop=()=>P.E("(()=>{const r=$('ptBusyX').getBoundingClientRect(),e=r.width?document.elementFromPoint(r.x+r.width/2,r.y+r.height/2):null;return !!e&&$('ptBusyX').contains(e)})()");

  // 1. a sleeping server: it takes connections but says nothing for 15 s (like a free server starting up), then the real server starts
  const held=[];stub=net.createServer(s=>{held.push(s);s.on('error',()=>{})});await new Promise(r=>stub.listen(PORT,'127.0.0.1',r));
  await P.p.click('#mpBtn');await sleep(700);await P.p.click('#modeBody [data-mp="party"]');await sleep(1200);ok(await P.E("!$('party').classList.contains('hide')&&$('modes').classList.contains('hide')"),'Multiplayer, then the Private Party card, opens the Party screen');
  await P.E("window.__bt=[];new MutationObserver(()=>__bt.push([performance.now(),$('ptBusyT').textContent])).observe($('ptBusyT'),{childList:true,characterData:true,subtree:true});0");
  const t0=Date.now();await P.p.click('#ptHost');await waitE(P,"!$('ptBusy').classList.contains('hide')",10000,'busy overlay');
  ok(/^Connecting…/.test(await busy())&&await onTop(),'Host shows "Connecting…" at once, in front of the Party screen: '+await busy());
  await waitE(P,"/Waking up/.test($('ptBusyT').textContent)&&!$('ptBusy').classList.contains('hide')",12000,'waking message');
  const wk=await P.E("(()=>{const c=__bt.find(x=>/^Connecting/.test(x[1])),w=__bt.find(x=>/^Waking/.test(x[1]));return c&&w?(w[0]-c[0])/1000:-1})()");
  ok(wk>3.5&&wk<7,'while the server holds the first attempt, "Waking up" shows '+wk.toFixed(1)+' s after "Connecting…": '+await busy());
  await P.p.screenshot({path:SH+'pt_waking.png'});
  await sleep(Math.max(0,15000-(Date.now()-t0)));for(const s of held)s.destroy();await new Promise(r=>stub.close(r));stub=null;
  srv=spawn(process.execPath,[SRV],{env:Object.assign({},process.env,{PORT:String(PORT),QUIET:'1'}),stdio:'inherit'});
  await waitE(P,"NET.role==='host'&&/^\\d{6}$/.test(NET.code)&&!$('proom').classList.contains('hide')",40000,'room after wake-up');
  ok(await P.E("$('ptBusy').classList.contains('hide')&&$('prCode').textContent.replace(/\\D/g,'')===NET.code"),'once the server is up the room opens with its code '+await P.E("NET.code")+' ('+((Date.now()-t0)/1000).toFixed(1)+' s after tapping Host)');
  await P.E("ptLeave();ptLeaveLocal();sheet('proom',false);0");await sleep(800);
  srv.kill('SIGTERM');srv=null;await sleep(500);ok(await portFree(PORT),'the stand-in server is stopped');

  // 2. Cancel stops trying
  await P.E("sheet('party',true);0");await sleep(500);
  await P.p.click('#ptHost');await sleep(1500);ok(/^Connecting…|^Waking/.test(await busy()),'Host tries again: '+await busy());
  await P.p.click('#ptBusyX');await sleep(300);
  ok(await P.E("$('ptBusy').classList.contains('hide')&&!NET.want&&!NET.ws"),'Cancel closes the overlay and stops connecting');
  await sleep(6000);ok(await P.E("$('ptBusy').classList.contains('hide')&&!NET.ws&&$('ptMsg').classList.contains('hide')"),'... and nothing reconnects afterwards');

  // 3. a server that never answers: a clear message after about 75 s, not an endless spinner
  const t1=Date.now();await P.p.click('#ptHost');
  await waitE(P,"!$('ptMsg').classList.contains('hide')",95000,'cannot reach message');const el=(Date.now()-t1)/1000;
  ok(/Can.t reach the party server/.test(await P.E("$('pmH').textContent"))&&el>70&&el<90,'after '+el.toFixed(0)+' s: '+await P.E("$('pmH').textContent+' / '+$('pmP').textContent"));
  ok(await P.E("$('ptBusy').classList.contains('hide')&&!NET.want"),'the spinner is gone and it stopped trying');
  await P.p.screenshot({path:SH+'pt_unreachable.png'});
  await P.p.click('#pmRow button');await sleep(300);ok(await P.E("$('ptMsg').classList.contains('hide')"),'OK closes the message');

  // 4. Join with the server down: the connecting overlay shows in front of the Join screen, and Cancel works there too
  await P.p.click('#ptJoin');await sleep(300);await P.p.fill('#pjIn','123456');await waitE(P,"!$('ptBusy').classList.contains('hide')",10000,'join overlay');
  ok(/^Connecting…|^Waking/.test(await busy())&&await onTop(),'Join with a code shows the connecting overlay in front of the Join screen: '+await busy());
  await P.p.screenshot({path:SH+'pt_joining.png'});
  await P.p.click('#ptBusyX');await sleep(300);ok(await P.E("$('ptBusy').classList.contains('hide')&&!NET.want&&!NET.ws"),'Cancel stops the join');
  await P.E("sheet('pjoin',false);0");

  // 5. a game without a server address explains instead of trying
  await P.E("window.__ptS=ptServer;ptServer=()=>'';0");
  await P.p.click('#ptHost');await waitE(P,"!$('ptMsg').classList.contains('hide')",10000,'no-server message');
  ok(/almost here/.test(await P.E("$('pmH').textContent"))&&await P.E("!NET.ws"),'no server address: '+await P.E("$('pmH').textContent"));
  await P.p.click('#pmRow button');await P.E("ptServer=__ptS;sheet('party',false);0");await sleep(300);

  // 6. away from parties: an offline match starts and runs, pause and results are the usual ones
  await P.E("MATCH={mode:'classic',map:save.map};startGame();0");await sleep(5000);
  const tl=await P.E("timeLeft");await sleep(3000);const st=await P.E("JSON.stringify({state,heads:heads.length,net:!!(NET.M||NET.g||NET.h),t:timeLeft,T:MAPS[MAPID].time,sc:Math.round(player.score)})");
  const S=JSON.parse(st);ok(S.state==='play'&&S.heads>=8&&!S.net&&S.t<tl&&S.t<S.T,'an offline Classic match runs '+st);
  await P.E("pauseGame();0");ok(await P.E("paused&&$('pzNote').classList.contains('hide')&&$('pzLeave').lastChild.textContent==='Return to Lobby'"),'offline pause menu unchanged');
  await P.E("resumeGame();endGame();0");await sleep(1500);
  ok(await P.E("state==='end'&&$('again').textContent==='Play again'&&$('home').lastChild.textContent==='Return to Lobby'"),'offline results buttons unchanged');
  // the stand-in server drops connections on purpose, and the browser logs each refused handshake: expected here, not a game error
  const errs=P.errs.filter(e=>!/^WebSocket connection to '[^']*' failed/.test(e));ok(!errs.length,'errors: '+JSON.stringify(errs));
}catch(e){console.log('FAIL exception '+e.message);fail++}
if(srv)srv.kill('SIGTERM');if(stub)stub.close();
console.log(fail?'FAILED '+fail:'ALL PASS');await b.close();process.exit(fail?1:0)})();
