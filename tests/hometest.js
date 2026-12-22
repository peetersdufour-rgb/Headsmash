// the home screen: both progress panels, every button, the three Multiplayer cards, and the layout on small and large iPhones (no scrolling, nothing overlapping)
const {browser,player,vis,sleep}=require('./ptlib');
(async()=>{const b=await browser();let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};const errs=[];
const SAVE={v:4,coins:1936,xp:3300,lvClaim:8,wp:45210,maps:['city'],bestW:{city:9800},cbt:1,tut:1};
try{
  // ---- layout at four sizes: no scroll, no overlap between the main parts, text big enough ----
  for(const [w,h] of [[375,548],[390,664],[390,844],[430,752]]){const P=await player(b,{name:'NoahPD',vp:{width:w,height:h},extra:SAVE});await sleep(1200);
    const L=JSON.parse(await P.E(`(()=>{const R=id=>{const e=typeof id==='string'?$(id):id;const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height}};
      const ids=['profBtn','coinBtn','gearBtn','lvPanel','wjPanel','misBtn','achBtn','rwBtn','evBtn','skPrev','skNext','lsl0','heroName','lsl1','play','mpBtn'],o={};for(const k of ids)o[k]=R(k);
      o.logo=R(document.querySelector('#start .logo'));o.row4=R(document.querySelector('#start .row4'));o.app=R('app');const st=$('start');o.sc=[st.scrollHeight,st.clientHeight];
      o.fonts=[...document.querySelectorAll('#start .hpt,#start .lxp,#start .stile small,#start .row4 .gb,#play .pt small,#mpBtn .pt small,#wjNx small,#lvRw small')].map(e=>parseFloat(getComputedStyle(e).fontSize));
      o.clip=[...document.querySelectorAll('#start .hpt')].map(e=>e.scrollWidth>e.clientWidth+1);return JSON.stringify(o)})()`));
    ok(L.sc[0]<=L.sc[1]+1,`${w}x${h}: the home screen fits without scrolling (${L.sc[0]} / ${L.sc[1]})`);
    const hit=(a,c)=>a.l<c.r-1&&c.l<a.r-1&&a.t<c.b-1&&c.t<a.b-1;
    const pairs=[['achBtn','lsl0'],['evBtn','lsl1'],['achBtn','heroName'],['evBtn','heroName'],['lvPanel','wjPanel'],['play','mpBtn'],['mpBtn','row4'],['lvPanel','misBtn'],['wjPanel','rwBtn'],['logo','lvPanel'],['profBtn','coinBtn'],['coinBtn','gearBtn'],['skPrev','misBtn'],['skNext','rwBtn']];
    const bad=pairs.filter(([a,c])=>hit(L[a],L[c]));ok(!bad.length,`${w}x${h}: nothing overlaps${bad.length?' ('+bad.map(x=>x.join('/')).join(', ')+')':''}`);
    const out=Object.entries(L).filter(([k,r])=>r&&r.l!==undefined&&k!=='app'&&(r.l<L.app.l-1||r.r>L.app.r+1||r.b>L.app.b+1));ok(!out.length,`${w}x${h}: everything inside the game area${out.length?' ('+out.map(x=>x[0]).join(',')+')':''}`);
    ok(Math.min(...L.fonts)>=9.5,`${w}x${h}: smallest text ${Math.min(...L.fonts)}px`);ok(!L.clip.some(Boolean),`${w}x${h}: both panel titles fit (${L.clip})`);
    await P.p.screenshot({path:`shots/home_${w}x${h}.png`});errs.push(...P.errs);await P.ctx.close()}

  // ---- the panels show real numbers ----
  const P=await player(b,{name:'NoahPD',vp:{width:390,height:664},extra:SAVE});await sleep(1500);const E=P.E;
  const pn=JSON.parse(await E(`JSON.stringify({L:$('lvNum').textContent,L2:pgLv(),xp:$('lvXp').textContent,I:lvInfo(save.xp),rw:$('lvRw').textContent,wp:$('wjWp').textContent,nx:$('wjNx').textContent,bar:$('wjBar').style.width,W:wpInfo()})`));
  ok(pn.L===String(pn.L2)&&pn.xp===pn.I.into.toLocaleString()+' / '+pn.I.need.toLocaleString()+' XP','Player Level panel: level '+pn.L+', '+pn.xp);
  ok(/Next Reward:/.test(pn.rw),'Player Level panel shows the next reward: '+pn.rw);
  ok(pn.wp==='60%'&&/Tropical Paradise/.test(pn.nx)&&/Fill the Suburban City bar/.test(pn.nx),'World Journey panel (45,210 old World Points move onto the bar as 60%): '+pn.wp+', '+pn.nx);
  ok(Math.abs(parseFloat(pn.bar)-pn.W.p*100)<.01&&pn.W.p>.5&&pn.W.p<.7,'World Journey bar at '+pn.bar);
  const back=async()=>{await E("for(const id of['me','lvr','maps','mis','evs','abil','stats','settings','modes','party','locker','shop'])if(!$(id).classList.contains('hide'))sheet(id,false);if(DET.on)detClose&&detClose();$('ptMsg').classList.add('hide');0");await sleep(700)};
  const tap=async(sel,ms)=>{await P.p.click(sel,{force:true});await sleep(ms||900)};
  // ---- every button ----
  await tap('#profBtn');ok(await vis(P,'me'),'profile chip opens the profile');await back();
  await tap('#coinBtn');ok(await vis(P,'shop'),'coins open the shop');await back();
  await tap('#gearBtn');ok(await vis(P,'settings'),'gear opens Settings');await back();
  await tap('#lvPanel');ok(await vis(P,'lvr'),'Player Level panel opens the level rewards');await back();
  await tap('#lvInf',600);ok(await E("!$('ptMsg').classList.contains('hide')&&$('pmH').textContent==='Player Level'&&/never decides which worlds/.test($('pmP').textContent)"),'(i) explains Player Level');
  await P.p.click('#pmRow button:last-child');await sleep(500);ok(await E("$('ptMsg').classList.contains('hide')"),'Got it closes it');
  await tap('#wjPanel');ok(await vis(P,'maps'),'World Journey panel opens Worlds');await back();
  await tap('#wjInf',600);ok(await E("!$('ptMsg').classList.contains('hide')&&$('pmH').textContent==='World Journey'&&/Solo/.test($('pmP').textContent)&&/full bar opens the next world/.test($('pmP').textContent)&&/60%/.test($('pmP').textContent)"),'(i) explains the world bars');
  await P.p.click('#pmRow button:first-child');await sleep(900);ok(await vis(P,'maps'),'its Worlds button opens Worlds');await back();
  await tap('#misBtn');ok(await E("!$('mis').classList.contains('hide')&&misTab!=='a'"),'Missions tile opens missions');await back();
  await tap('#achBtn');ok(await E("!$('mis').classList.contains('hide')&&misTab==='a'"),'Achievements tile opens achievements');await back();
  await tap('#rwBtn');ok(await vis(P,'lvr'),'Rewards tile opens the level rewards');await back();
  await tap('#evBtn');ok(await vis(P,'evs'),'Events tile opens events');await back();
  const v0=await E("LOBV||save.skin");await tap('#skNext',700);const v1=await E("LOBV||save.skin");await tap('#skPrev',700);const v2=await E("LOBV||save.skin");
  ok(v1!==v0&&v2===v0,'arrows step through the characters ('+v0+' → '+v1+' → '+v2+')');
  const ab=await E("JSON.stringify([$('lsl0').dataset.id,$('lsl1').dataset.id,abLoadout()])");const A=JSON.parse(ab);ok(A[0]===A[2][0]&&A[1]===A[2][1],'the two round buttons show the equipped abilities: '+A[0]+', '+A[1]);
  await tap('#lsl0');ok(await vis(P,'abil'),'ability button opens the abilities');await back();
  await tap('#heroName');ok(await E("DET.on&&DET.t==='char'"),'the name opens the character and its looks');await E("detClose();0");await sleep(600);
  for(const [sel,id] of [['.row4 [data-open="shop"]','shop'],['.row4 [data-open="locker"]','locker']]){await tap('#start '+sel);ok(await vis(P,id),'tab opens '+id);await back()}
  await tap('#mapsBtn');ok(await vis(P,'maps')&&await E("$('mapsT')?/Worlds/.test($('mapsT').textContent):true"),'Worlds tab opens Worlds');await back();
  await tap('#statsBtn');ok(await vis(P,'stats'),'Stats tab opens Stats');await back();
  ok(await E("!$('modeBtn')&&!$('partyBtn')&&!$('meBtn')&&!/How to Play/i.test($('start').textContent)"),'no Game Modes, Private Party or How to Play shortcut on the home screen');
  ok(await E("$('start').querySelectorAll('button').length")<=24,'no extra buttons ('+await E("$('start').querySelectorAll('button').length")+')');
  // ---- the Multiplayer screen ----
  await tap('#mpBtn');ok(await vis(P,'modes'),'MULTIPLAYER opens the Multiplayer screen');
  const C=JSON.parse(await E("JSON.stringify([...document.querySelectorAll('#modeBody [data-mp]')].map(c=>({id:c.dataset.mp,t:c.querySelector('.gn').textContent,s:c.querySelector('.mtt small').textContent,tag:c.querySelector('.mtag').textContent,play:c.querySelector('.mplay').textContent})))"));
  ok(C.length===3&&C.map(c=>c.id).join()==='classic,royale,party','exactly three cards: '+C.map(c=>c.t).join(', '));
  ok(C[0].s==='2 Minutes • Highest Score Wins'&&C[1].s==='16 Competitors • Last One Standing'&&C[2].s==='Create or Join a Room with Friends','card lines: '+C.map(c=>c.s).join(' | '));
  ok(/VS AI/.test(C[0].tag)&&/VS AI/.test(C[1].tag)&&/FRIENDS/.test(C[2].tag),'Classic and Battle Royale say they are against AI; Party says friends');
  ok(C.every(c=>/PLAY/.test(c.play)),'each card has a PLAY button');
  ok(await E("$('modes').querySelector('.mpsub').textContent==='Choose Your Game Mode'&&!$('modes').querySelector('.row4,.nav')"),'subtitle "Choose Your Game Mode", no bottom tabs');
  await P.p.click('#modes .gback');await sleep(700);ok(await E("$('modes').classList.contains('hide')&&!$('start').classList.contains('hide')"),'back returns to the home screen');
  const maps=new Set();
  for(let i=0;i<4;i++){await tap('#mpBtn',700);await P.p.click('#modeBody [data-mp="classic"]');await sleep(2200);
    const m=JSON.parse(await E("JSON.stringify({s:state,mode:MATCH.mode,map:MATCH.map,cb:getComputedStyle(document.querySelector('#abBar .cbrow')).display,toast:$('toast').textContent,solo:save.map})"));maps.add(m.map);
    if(!i){ok(m.s==='play'&&m.mode==='classic'&&m.cb!=='none','Classic card starts a Classic match with Attack and Dodge ('+m.map+')');ok(/vs AI opponents/.test(m.toast),'the match says it is against AI: '+m.toast)}
    ok(m.solo==='city','the Solo world stays Suburban City');await E("leaveMatch();0");await sleep(900)}
  ok(maps.size>=2,'Classic picks random worlds: '+[...maps].join(', '));ok(await E("save.maps.length===1&&save.wp===45210"),'Multiplayer never unlocks worlds or pays World Points');
  await tap('#mpBtn',700);await P.p.click('#modeBody [data-mp="royale"]');await sleep(2500);
  ok(await E("state==='play'&&MATCH.mode==='royale'&&Z.on&&heads.length===16"),'Battle Royale card starts Battle Royale with 16 competitors');await E("leaveMatch();0");await sleep(900);
  await tap('#mpBtn',700);await P.p.click('#modeBody [data-mp="party"]');await sleep(1200);ok(await vis(P,'party'),'Private Party card opens the party screen (host or join)');await back();
  // ---- PLAY SOLO ----
  await tap('#play',2200);ok(await E("state==='play'&&MATCH.mode==='solo'&&MATCH.map==='city'&&getComputedStyle(document.querySelector('#abBar .cbrow')).display==='none'"),'PLAY SOLO starts Solo at once, without Attack and Dodge');
  await E("leaveMatch();0");await sleep(800);
  errs.push(...P.errs);
}catch(e){ok(false,'crashed: '+(e.stack||e))}
console.log(fails?fails+' FAILED':'ALL PASS');console.log(errs.length?errs:'no errors');await b.close();process.exit(0)})();
