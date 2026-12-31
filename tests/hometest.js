// the home screen: the level bar, the world's progress inside PLAY SOLO, every button, the three Multiplayer cards (its layout: homelay.js)
const {browser,player,vis,sleep}=require('./ptlib');
(async()=>{const b=await browser();let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};const errs=[];
const SAVE={v:4,coins:1936,xp:3300,lvClaim:8,wp:21000,maps:['city'],bestW:{city:9800},cbt:1,tut:1};
try{
  // ---- the panels show real numbers ----
  const P=await player(b,{name:'NoahPD',vp:{width:390,height:664},extra:SAVE});await sleep(1500);const E=P.E;
  const pn=JSON.parse(await E(`JSON.stringify({L:$('lvNum').textContent,L2:pgLv(),xp:$('lvXp').textContent,I:lvInfo(save.xp),rw:!!$('lvRw').querySelector('svg,img'),wn:$('wjWn').textContent,wp:$('wjWp').textContent,bar:$('wjBar').style.width,W:wpInfo(),al:$('play').getAttribute('aria-label')||''})`));
  ok(pn.L===String(pn.L2)&&pn.xp===pn.I.into.toLocaleString()+' / '+pn.I.need.toLocaleString()+' XP','the level bar: level '+pn.L+', '+pn.xp);
  ok(pn.rw,'the level bar shows a picture of the next reward');
  ok(pn.wp==='60%'&&pn.wn==='Suburban City','PLAY SOLO shows the world\'s progress (21,000 old World Points move onto the bar as 60%): '+pn.wn+' '+pn.wp);
  ok(Math.abs(parseFloat(pn.bar)-pn.W.p*100)<.01&&pn.W.p>.5&&pn.W.p<.7,'its bar is at '+pn.bar);
  const back=async()=>{await E("if(!$('shop').classList.contains('hide'))shopClose();if(!$('locker').classList.contains('hide'))lockerClose();for(const id of['me','lvr','maps','mis','evs','stats','settings','modes','party','locker','shop'])if(!$(id).classList.contains('hide'))sheet(id,false);$('ptMsg').classList.add('hide');0");await sleep(700)};
  const tap=async(sel,ms)=>{await P.p.click(sel,{force:true});await sleep(ms||900)};
  // ---- every button ----
  await tap('#profBtn');ok(await vis(P,'me'),'profile chip opens the profile');await back();
  await tap('#coinBtn');ok(await vis(P,'shop'),'coins open the shop');await back();
  await tap('#gearBtn');ok(await vis(P,'settings'),'gear opens Settings');await back();
  await tap('#lvPanel');ok(await vis(P,'lvr'),'Player Level panel opens the level rewards');await back();
  await tap('#misBtn');ok(await E("!$('mis').classList.contains('hide')&&misTab!=='a'"),'Missions opens the missions');
  await P.p.click('#mis [data-mt=a]');await sleep(300);ok(await E("!$('mis').classList.contains('hide')&&misTab==='a'&&document.querySelectorAll('#misBody .ach').length>30"),'with the achievements in a tab of the same page');await back();
  ok(await E("!['achBtn','evBtn','rwBtn','skPrev','skNext','wjPanel'].some(i=>$(i))&&!$('start').querySelector('#lvInf,#wjInf')"),'no buttons for achievements, events and rewards, no arrows beside the character');
  const ab=await E("JSON.stringify([$('lsl0').dataset.id,$('lsl1').dataset.id,abLoadout()])");const A=JSON.parse(ab);ok(A[0]===A[2][0]&&A[1]===A[2][1],'the two round buttons show the equipped abilities: '+A[0]+', '+A[1]);
  await tap('#lsl0');ok(await vis(P,'locker')&&await E("LK.tab==='abil'&&!!document.querySelector('#abGrid .abcard')"),'ability button opens the abilities in the Locker');await back();
  await tap('#heroName');ok(await vis(P,'locker')&&await E("LOB.stage&&LOB.stage.set==='locker'"),'the name opens the Locker');await back();
  for(const [sel,id] of [['.dock [data-open="shop"]','shop'],['.dock [data-open="locker"]','locker']]){await tap('#start '+sel);ok(await vis(P,id),'tab opens '+id);await back()}
  await tap('#mapsBtn');ok(await vis(P,'maps')&&await E("$('mapsT')?/Worlds/.test($('mapsT').textContent):true"),'Worlds tab opens Worlds');await back();
  await tap('#statsBtn');ok(await vis(P,'stats'),'Stats tab opens Stats');await back();
  ok(await E("!$('modeBtn')&&!$('partyBtn')&&!$('meBtn')&&!/How to Play/i.test($('start').textContent)"),'no Game Modes, Private Party or How to Play shortcut on the home screen');
  ok(await E("$('start').querySelectorAll('button').length")<=14,'no extra buttons ('+await E("$('start').querySelectorAll('button').length")+')');
  // ---- the Multiplayer screen ----
  await tap('#mpBtn');ok(await vis(P,'modes'),'MULTIPLAYER opens the Multiplayer screen');
  const C=JSON.parse(await E("JSON.stringify([...document.querySelectorAll('#modeBody [data-mp]')].map(c=>({id:c.dataset.mp,t:c.querySelector('.gn').textContent,s:c.querySelector('.mtt small').textContent,tag:c.querySelector('.mtag').textContent,play:c.querySelector('.mplay').textContent})))"));
  ok(C.length===3&&C.map(c=>c.id).join()==='classic,royale,party','exactly three cards: '+C.map(c=>c.t).join(', '));
  ok(C[0].s==='2 Minutes • Highest Score Wins'&&C[1].s==='16 Competitors • Last One Standing'&&C[2].s==='Create or Join a Room with Friends','card lines: '+C.map(c=>c.s).join(' | '));
  ok(/VS AI/.test(C[0].tag)&&/VS AI/.test(C[1].tag)&&/FRIENDS/.test(C[2].tag),'Classic and Battle Royale say they are against AI; Party says friends');
  ok(C.every(c=>/PLAY/.test(c.play)),'each card has a PLAY button');
  ok(await E("$('modes').querySelector('.mpsub').textContent==='Choose Your Game Mode'&&!$('modes').querySelector('.dock,.nav')"),'subtitle "Choose Your Game Mode", no bottom tabs');
  await P.p.click('#modes .gback');await sleep(700);ok(await E("$('modes').classList.contains('hide')&&!$('start').classList.contains('hide')"),'back returns to the home screen');
  const maps=new Set();
  for(let i=0;i<2;i++){await tap('#mpBtn',700);await P.p.click('#modeBody [data-mp="classic"]');await P.p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000}).catch(()=>{});await sleep(500);
    const m=JSON.parse(await E("JSON.stringify({s:state,mode:MATCH.mode,map:MATCH.map,cb:getComputedStyle(document.querySelector('#abBar .cbrow')).display,toast:$('toast').textContent,solo:save.map})"));maps.add(m.map);
    if(!i){ok(m.s==='play'&&m.mode==='classic'&&m.cb!=='none','Classic card starts a Classic match with Attack and Dodge ('+m.map+')');ok(/vs AI opponents/.test(m.toast),'the match says it is against AI: '+m.toast)}
    ok(m.solo==='city','the Solo world stays Suburban City');await E("leaveMatch();0");await P.p.waitForFunction(()=>__ev("state==='menu'&&MAPID==='city'&&objs.length>0"),null,{timeout:60000});await sleep(900)}
  ok(maps.size===2&&[...maps].every(m=>['city','candy','toybox'].includes(m)),'Classic is played in the released worlds in turn, open in Solo or not: '+[...maps].join(', '));ok(await E("save.maps.length===1&&save.wp===21000"),'Multiplayer never unlocks worlds or pays World Points');
  await tap('#mpBtn',700);if(!await E("!$('modes').classList.contains('hide')"))console.log('NOTE',await E("JSON.stringify({state,open:[...document.querySelectorAll('.sheet:not(.hide),#rvl:not(.hide),#lvup:not(.hide),#subLoad:not(.hide)')].map(e=>e.id),rv:save.rv.length,pend:save.pend.length,cel:CEL})"));await P.p.click('#modeBody [data-mp="royale"]',{timeout:8000});await P.p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000}).catch(()=>{});await sleep(600);
  ok(await E("state==='play'&&MATCH.mode==='royale'&&Z.on&&heads.length===16"),'Battle Royale card starts Battle Royale with 16 competitors');await E("leaveMatch();0");await P.p.waitForFunction(()=>__ev("state==='menu'&&MAPID==='city'&&objs.length>0"),null,{timeout:60000});await sleep(900);
  await tap('#mpBtn',700);await P.p.click('#modeBody [data-mp="party"]');await sleep(1200);ok(await vis(P,'party'),'Private Party card opens the party screen (host or join)');await back();
  // ---- PLAY SOLO ----
  await tap('#play',2200);ok(await E("state==='play'&&MATCH.mode==='solo'&&MATCH.map==='city'&&getComputedStyle(document.querySelector('#abBar .cbrow')).display==='none'"),'PLAY SOLO starts Solo at once, without Attack and Dodge');
  await E("leaveMatch();0");await sleep(800);
  errs.push(...P.errs);
}catch(e){ok(false,'crashed: '+(e.stack||e))}
console.log(fails?fails+' FAILED':'ALL PASS');console.log(errs.length?errs:'no errors');await b.close();process.exit(0)})();
