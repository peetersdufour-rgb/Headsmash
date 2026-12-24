// party matches with three players: Battle Royale (zone, lives, elimination, places), a guest going to the background and back,
// a guest whose connection drops and comes back, then the host leaving mid-match (the party closes, the code stops working)
const {browser,player,vis,waitE,sleep}=require('./ptlib');
const SH='/tmp/claude-0/s/017389373754/scratchpad/shots/',MAP=process.env.MAP||'city';   // MAP=candy: the host picks Candy Kingdom
(async()=>{const b=await browser();let fail=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fail++};
const J=async(P,e)=>JSON.parse(await P.E('JSON.stringify('+e+')'));
try{
  const H=await player(b,{name:'Ana',skin:'robot',xp:9000,extra:{lvClaim:17}});
  const G=await player(b,{name:'Ben',skin:'ninja',xp:3000,extra:{lvClaim:8}});
  const C=await player(b,{name:'Cara',skin:'pumpkin',xp:4000,extra:{lvClaim:9}});
  const ALL=[H,G,C];
  for(const P of ALL)await P.E("window.__R0=renderer.render;renderer.render=function(){};0");
  const shot=async(P,f)=>{await P.E("renderer.render=__R0;0");await sleep(2500);await P.p.screenshot({path:SH+(MAP==='city'?'':MAP+'_')+f});await P.E("renderer.render=function(){};0")};
  await H.E("partyOpen();0");await sleep(800);await H.p.click('#ptHost');await waitE(H,"NET.code.length===6&&!$('proom').classList.contains('hide')",30000,'room opens');
  const code=await H.E('NET.code');
  for(const P of[G,C]){await P.E("partyOpen();0");await sleep(600);await P.p.click('#ptJoin');await sleep(300);await P.p.fill('#pjIn',code);await waitE(P,"NET.role==='guest'&&!$('proom').classList.contains('hide')",30000,P.name+' in the room')}
  await waitE(H,"NET.mem.length===3&&NET.mem.every(m=>m.on)",15000,'host sees both guests');ok(true,'three players in the room');
  // the host picks Battle Royale; the guests' room screens show it
  await H.p.click('#prMode');await waitE(H,"!$('ptPick').classList.contains('hide')",5000,'mode picker');await H.p.click('#ppB [data-pm="royale"]');
  await waitE(G,"NET.cfg.mode==='royale'",8000,'guest sees the mode');await waitE(C,"NET.cfg.mode==='royale'",8000,'guest 2 sees the mode');
  ok(/Royale/i.test(await G.E("$('prMode').textContent")),'guests\' room shows: '+(await G.E("$('prMode').textContent")).replace(/\s+/g,' ').trim());
  {const seen=P=>P.E("NET.cfg.map"),Q=[H,G,C];if(await seen(H)!==MAP){await H.p.click('#prMap');await waitE(H,"!$('ptPick').classList.contains('hide')",5000,'world picker');await H.p.click('#ppB [data-pp="'+MAP+'"]')}
    for(const P of Q)await waitE(P,"NET.cfg.map==='"+MAP+"'",8000,'the room shows the world');ok(new RegExp(await H.E("MAPS['"+MAP+"'].n")).test(await G.E("$('prMap').textContent")),'the host picked '+MAP+', the guest\'s room shows it')}
  await H.p.click('#prStart');
  // the opening (flyover, title, 3-2-1-SMASH) runs on every screen from the host's countdown: nobody moves and the zone waits,
  // and everyone's SMASH lands together
  for(const P of ALL){await waitE(P,"state==='play'&&BRI.on",90000,P.name+' sees the opening');
    await P.E("window.__bE=0;window.__bEv=0;{const f=briEnd;briEnd=function(){if(BRI.on){window.__bE=Date.now();window.__bEv=BRI.ev}return f()}}0")}
  await waitE(H,"NET.M&&NET.M.cd>0&&NET.M.cd<3",30000,'host countdown running');
  const pos0=await J(H,'heads.map(h=>[h.x,h.z])');const zt0=await H.E('Z.T');await sleep(700);
  const mid=await J(H,'[BRI.on,Z.T,heads.map(h=>[h.x,h.z]),$("brIntro").className,document.body.classList.contains("intro")||$("biC").textContent!==""]');
  ok(mid[0]&&mid[1]===0&&zt0===0,'during the opening the zone clock stays at 0 on the host');
  ok(mid[2].every((q,i)=>Math.hypot(q[0]-pos0[i][0],q[1]-pos0[i][1])<.01),'nobody moves during the opening');
  ok(mid[3]!=='hide','opening on screen ('+mid[3]+')');
  for(const P of ALL)await waitE(P,"(NET.h||NET.g)&&state==='play'&&!NET.w&&!BRI.on",90000,P.name+' in the match');
  const ends=[];for(const P of ALL)ends.push(await J(P,'[__bE,__bEv]'));
  ok(ends.every(e=>e[0]>0&&e[1]===7),'3-2-1 shown and SMASH reached on all three');
  const spread=Math.max(...ends.map(e=>e[0]))-Math.min(...ends.map(e=>e[0]));ok(spread<450,'SMASH on all three within '+spread+' ms');
  await sleep(600);ok(await H.E('Z.T>0'),'zone clock runs after SMASH');
  // a giant walking through small things crumbles them (no head-smash): the guests are told which breaks were crumbles
  await G.E("window.__crum=0;window.__brk=0;{const f=netApply;netApply=function(e){if(e[0]===1){window.__brk++;if(e[6]===1)window.__crum++}return f(e)}}0");
  await H.E("{const b=heads.filter(h=>h.bot&&!h.out).sort((a,c)=>Math.hypot(a.x-player.x,a.z-player.z)-Math.hypot(c.x-player.x,c.z-player.z))[0];b.gp=6000;window.__gi=b.hi}0");
  await waitE(G,"__crum>3",20000,'guest receives crumbles');ok(true,'guest told of '+await G.E('__crum')+' crumbles among '+await G.E('__brk')+' breaks');
  ok(true,'Battle Royale started on all three');
  const pid={G:await G.E('NET.you'),C:await C.E('NET.you')},gi=await H.E(`heads.find(h=>h.net==='${pid.G}').hi`),ci=await H.E(`heads.find(h=>h.net==='${pid.C}').hi`);
  ok((await J(G,'[Z.on,player.lives]'))[0]&&(await J(C,'[Z.on,player.lives]'))[0],'zone on for the guests');
  ok((await H.E("heads.every(h=>h.lives===BR.lives)"))&&(await G.E("player.lives===BR.lives"))&&(await C.E("player.lives===BR.lives")),'everyone starts with '+await H.E('BR.lives')+' lives on every screen');
  const zH=await J(H,'[Z.cx,Z.cz,Z.r,Z.st,Z.ph,Z.nx,Z.nz,Z.nr]'),zG=await J(G,'[Z.cx,Z.cz,Z.r,Z.st,Z.ph,Z.nx,Z.nz,Z.nr]');
  ok(Math.abs(zH[0]-zG[0])<1&&Math.abs(zH[1]-zG[1])<1&&Math.abs(zH[2]-zG[2])<1.5&&zH[3]===zG[3]&&zH[4]===zG[4]&&Math.abs(zH[7]-zG[7])<1,'same zone on host and guest ('+zH.slice(0,3).map(v=>v.toFixed(1))+' / '+zG.slice(0,3).map(v=>v.toFixed(1))+', next circle r '+zH[7].toFixed(1)+')');
  // the zone starts to close on the host: both guests follow
  await H.E("if(Z.ph===0)Z.t=.05;0");await waitE(H,"Z.ph===1",5000,'host zone shrinking');
  await waitE(G,"Z.ph===1",5000,'guest zone shrinking');await waitE(C,"Z.ph===1",5000,'guest 2 zone shrinking');ok(true,'zone shrinking on all three');
  await sleep(1500);const r1=await J(H,'Z.r'),r2=await J(G,'Z.r');ok(Math.abs(r1-r2)<2,'circle size follows (host '+r1.toFixed(1)+', guest '+r2.toFixed(1)+')');
  // a life lost in the host's match shows on the guest's own hearts
  await H.E(`brLife(heads[${gi}],null);0`);await waitE(G,"player.lives===BR.lives-1",5000,'guest loses a life');
  ok(await G.E("$('brLv').querySelectorAll('.off').length===1&&$('brLv').getAttribute('aria-label')==='2 lives'"),'guest\'s hearts show '+await G.E("$('brLv').getAttribute('aria-label')"));
  // Ben is eliminated: his screen shows that he is out, and he can watch the rest
  await H.E(`(h=>{h.lives=1;brLife(h,heads.find(o=>o.bot&&!o.out))})(heads[${gi}]);0`);
  await waitE(G,"player.out",6000,'guest out on his screen');ok(true,'eliminated guest is out on his own screen');
  await waitE(G,"!$('brOut').classList.contains('hide')||!!SPEC",8000,'out card or spectating');ok(true,'out card / spectating on the guest');
  ok(await C.E(`heads[${gi}].out`),'the other guest sees him eliminated too');
  ok(await H.E(`heads[${gi}].place>0`),'host records his place: #'+await H.E(`heads[${gi}].place`));
  await shot(G,'pm2_out_guest.png');
  // the match ends: every bot is eliminated, Cara is eliminated last, the host wins
  await H.E(`for(const h of heads)if(!h.out&&h!==player&&h.hi!==${ci}){h.lives=1;brLife(h,player)}0`);await sleep(400);
  await H.E(`(h=>{h.lives=1;brLife(h,player)})(heads[${ci}]);0`);
  for(const P of ALL)await waitE(P,"state==='end'",30000,P.name+' results');
  await sleep(1500);
  const rk=[await H.E("$('rank').textContent"),await G.E("$('rank').textContent"),await C.E("$('rank').textContent")];
  const exp=[1,await H.E(`heads[${gi}].place`),await H.E(`heads[${ci}].place`)];
  ok(rk[0]==='#1'&&rk[1]==='#'+exp[1]&&rk[2]==='#'+exp[2],'places on the results: host '+rk[0]+', Ben '+rk[1]+' (host says #'+exp[1]+'), Cara '+rk[2]+' (host says #'+exp[2]+')');
  ok(await H.E("ERRS.length===0")&&await G.E("ERRS.length===0")&&await C.E("ERRS.length===0"),'no error box anywhere');
  await shot(C,'pm2_end_guest2.png');
  const back=async P=>{await waitE(P,"RS.done",20000,'results finished');await sleep(900);
    for(let k=0;k<8;k++){const w=await P.E("!$('lvup').classList.contains('hide')?'luGo':!$('unlock').classList.contains('hide')?'ulLater':CEL?'wait':''");if(!w)break;if(w!=='wait')await P.p.click('#'+w);await sleep(900)}
    await P.p.click('#again')};
  for(const P of ALL)await back(P);
  await waitE(H,"NET.mem.length===3&&NET.mem.every(m=>m.on&&!m.me.busy)&&state==='menu'",20000,'all back in the room');ok(true,'all three back in the party room');
  // a classic match for the rest
  await H.p.click('#prMode');await waitE(H,"!$('ptPick').classList.contains('hide')",5000,'mode picker');await H.p.click('#ppB [data-pm="classic"]');await waitE(G,"NET.cfg.mode==='classic'",8000,'classic');
  await H.p.click('#prStart');for(const P of ALL)await waitE(P,"(NET.h||NET.g)&&state==='play'&&!NET.w",90000,P.name+' in match 2');ok(true,'classic match started');
  await sleep(1500);
  // Ben's app goes to the background for 5 s: the match goes on without him; when he is back his world is put right
  await G.E("window.__hid=true;Object.defineProperty(document,'hidden',{get:()=>window.__hid,configurable:true});document.dispatchEvent(new Event('visibilitychange'));0");
  ok(await G.E("NET.M.hid&&NET.pz&&!$('pause').classList.contains('hide')"),'in the background: the party menu is up and world updates are held');
  await sleep(5000);
  const div0=await J(G,"objs.filter(o=>!o.alive).length"),hb0=await J(H,"objs.filter(o=>!o.alive).length");
  await G.E("window.__hid=false;document.dispatchEvent(new Event('visibilitychange'));0");await sleep(2500);
  const dH=await J(H,"objs.filter(o=>!o.alive).map(o=>o.oi)"),dG=new Set(await J(G,"objs.filter(o=>!o.alive).map(o=>o.oi)"));
  const both=dH.filter(i=>dG.has(i)).length,uni=new Set([...dH,...dG]).size;
  ok(uni===0||both/uni>.9,'after coming back the world matches the host\'s ('+both+' of '+uni+'; while away the guest had '+div0+' broken vs host '+hb0+')');
  await G.p.click('#pzResume');await sleep(500);ok(await G.E("!NET.pz&&$('pause').classList.contains('hide')&&state==='play'"),'Resume closes the menu; still in the match');
  const g0=await J(G,'[player.x,player.z]');await G.E("joy.on=true;joy.dx=40;joy.dy=0;0");await sleep(1500);await G.E("joy.on=false;joy.dx=joy.dy=0;0");await sleep(800);
  const g1=await J(G,'[player.x,player.z]'),h1=await J(H,`(h=>[h.x,h.z])(heads[${gi}])`);
  ok(Math.hypot(g1[0]-g0[0],g1[1]-g0[1])>2&&Math.hypot(g1[0]-h1[0],g1[1]-h1[1])<1,'and he can move again (host agrees within '+Math.hypot(g1[0]-h1[0],g1[1]-h1[1]).toFixed(2)+')');
  // Cara's connection drops: the host's game plays her character for a moment; she reconnects with her place and plays on
  await C.E("NET.ws.close();0");
  await waitE(H,`heads[${ci}].noff&&heads[${ci}].bot`,8000,'host sees her drop');ok(true,'host: the computer plays Cara\'s character while she is away');
  await waitE(C,"NET.hi&&NET.ws&&NET.ws.readyState===1&&!NET.resumeT",20000,'Cara reconnects');ok(await C.E("state==='play'&&!!NET.M&&NET.g"),'Cara is back in the same match');
  await C.E("joy.on=true;joy.dx=0;joy.dy=40;0");await sleep(1200);await C.E("joy.on=false;joy.dx=joy.dy=0;0");
  await waitE(H,`!heads[${ci}].noff&&!heads[${ci}].bot`,8000,'host gives her character back');ok(true,'host gives her character back to her');
  await sleep(1500);const c1=await J(C,'[player.x,player.z]'),hc=await J(H,`(h=>[h.x,h.z])(heads[${ci}])`);ok(Math.hypot(c1[0]-hc[0],c1[1]-hc[1])<1,'her position agrees with the host\'s ('+Math.hypot(c1[0]-hc[0],c1[1]-hc[1]).toFixed(2)+')');
  const dH2=await J(H,"objs.filter(o=>!o.alive).map(o=>o.oi)"),dC=new Set(await J(C,"objs.filter(o=>!o.alive).map(o=>o.oi)"));const b2=dH2.filter(i=>dC.has(i)).length,u2=new Set([...dH2,...dC]).size;
  ok(u2===0||b2/u2>.9,'her world matches the host\'s after reconnecting ('+b2+' of '+u2+')');
  // the host leaves: the party closes for everyone, the guests are told and return to their lobby, and the code no longer works
  await H.E("leaveMatch();0");
  for(const P of[G,C])await waitE(P,"state==='menu'&&!NET.code&&!$('ptMsg').classList.contains('hide')",15000,P.name+' told the party closed');
  ok(true,'both guests are back in their lobby');
  ok(/closed/i.test(await G.E("$('ptMsg').textContent")),'message: '+(await G.E("$('pmH').textContent"))+' — '+(await G.E("$('pmP').textContent")));
  await shot(G,'pm2_closed_guest.png');
  await G.E("$('ptMsg').querySelector('button')&&$('ptMsg').querySelector('button').click();0");await sleep(600);
  await G.E("if($('party').classList.contains('hide'))partyOpen();0");await sleep(600);await G.p.click('#ptJoin');await sleep(300);await G.p.fill('#pjIn',code);
  await waitE(G,"/closed|expired/i.test($('pjoin').textContent)",15000,'old code refused');ok(true,'the old code is refused: '+(await G.E("($('pjoin').querySelector('.pjerr,.err,[role=alert]')||{}).textContent||''")||'(message shown)'));
  ok(await H.E("state==='menu'&&!NET.code"),'host is back in their lobby');
  for(const P of ALL)console.log(P.name,'errors:',P.errs.slice(0,4));
  if(ALL.some(P=>P.errs.length))fail++;
}catch(e){console.log('FAIL exception',e.message.split('\n')[0]);fail++}
console.log(fail?fail+' FAILED':'ALL PASS');await b.close();process.exit(0)})();
