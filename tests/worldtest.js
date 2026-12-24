// two worlds with packs of their own (Suburban City, Candy Kingdom): opening the second one, switching, memory, what happens when one does not load,
// older saves, browsers without the newer features.   node worldtest.js [a|b|c]   a: the flow and memory, b: when things go wrong, c: saves
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const PART=process.argv[2]||'abc',URL0='http://localhost:8765/index.html';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log('PASS',m)}else{bad++;console.log('FAIL',m)}};
const base={v:6,tut:1,cbt:1,coins:0,xp:2000,lvClaim:5,owned:['robot'],skin:'robot',abil:['shield','jump'],gq:'low',map:'city',maps:['city'],wbT:{city:35000,candy:75000}};
async function page(save,o){o=o||{};const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});const S=Object.assign({},base,save);
  await ctx.addInitScript(([s,init])=>{if(init)(0,eval)(init);if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-save',JSON.stringify(s));if(s.map)localStorage.setItem('headsmash-world',s.map)},[S,o.init||'']);
  const p=await ctx.newPage();p.errs=[];p.req=[];p.on('pageerror',e=>p.errs.push(String(e)));p.on('request',r=>p.req.push(r.url()));if(o.route)await o.route(p);await p.goto(URL0);p.E=x=>p.evaluate(x=>__ev(x),x);
  p.W=(x,t)=>p.waitForFunction(x=>window.__ev&&__ev(x),x,{timeout:t||60000}).then(()=>1,()=>0);await p.W(o.ready||"figLobbyOk()&&introGone",120000);return p}
const candy=p=>p.req.filter(u=>/assets\/candy\//.test(u)).length,mem=p=>p.E("({g:renderer.info.memory.geometries,t:renderer.info.memory.textures,p:renderer.info.programs.length,s:ISET.size,o:objs.length,fb:FB.G.size})");
const sheet=(p,id)=>p.evaluate(id=>!document.getElementById(id).classList.contains('hide'),id);
if(PART.includes('a')){
  let p=await page({wbar:{city:20000}});await p.W("MAPK==='city:solo'");T(candy(p)===0,'a player in Suburban City downloads nothing of Candy Kingdom');T(await p.E("!!SUBS.city.bin&&!SUBS.candy.bin"),'only the city is in memory');
  const m0=await mem(p);
  // 1. the bar fills: Candy Kingdom opens, is celebrated and can be chosen
  await p.E('playSolo()');await p.W("state==='play'");T(await p.E("SOLOB.on&&SOLOB.T===35000&&SOLOB.cap===21000"),'the city bar takes 35,000 points, one round at most 21,000');
  await p.E('player.score=21000');await p.W('SOLOB.got',15000);T((await p.E("save.maps.join()"))==='city,candy','20,000 + 21,000 of 35,000 opens Candy Kingdom: '+await p.E("$('wpN').textContent"));
  await p.E('timeLeft=.05');await p.W("state==='end'");T((await p.E('LASTR.newW.join()'))==='candy','the results name the new world');await p.waitForTimeout(5000);
  let up=await p.W("!$('unlock').classList.contains('hide')||!$('lvup').classList.contains('hide')||!$('rvl').classList.contains('hide')",15000);
  for(let i=0;i<6&&!(await sheet(p,'unlock'));i++){await p.E("(()=>{if(!$('lvup').classList.contains('hide'))$('luGo').click();else if(!$('rvl').classList.contains('hide')){const q=document.querySelector('#rvl .gb,#rvl button');if(q)q.click()}else if(!$('home').disabled)$('home').click();return 0})()");await p.waitForTimeout(1500)}
  T(up&&await sheet(p,'unlock')&&(await p.E("$('ulName').textContent+'|'+$('ulSub').textContent"))==='Candy Kingdom|You filled the Suburban City bar!','the celebration: '+await p.E("$('ulName').textContent+' / '+$('ulSub').textContent"));
  await p.screenshot({path:__dirname+'/shots/world_unlock.png'});
  await p.E("$('ulLater').click()");await p.waitForTimeout(700);if((await p.E('state'))!=='menu')await p.E("$('home').click()");await p.waitForTimeout(600);
  T((await p.E("save.map"))==='city','"later" keeps Suburban City');const c0=candy(p);
  await p.E("$('mapsBtn').click()");await p.W("!!ISLE.candy",30000);await p.E("mapPrevOpen('candy')");await p.waitForTimeout(400);T((await p.E("$('mpGo').textContent"))==='Select for Solo','its card offers it for Solo');
  await p.E("$('mpGo').click()");T(await p.W("MAPK==='candy:solo'",40000),'chosen: Candy Kingdom stands behind the menus');T(candy(p)>c0,'and only now its files were fetched ('+candy(p)+')');
  T(await p.E("!SUBS.city.bin&&!SUBS.city.g.length&&!!SUBS.candy.bin&&SUB===SUBS.candy"),'the city has left the memory');T((await p.evaluate(()=>localStorage.getItem('headsmash-world')))==='candy','the next start begins with Candy Kingdom');
  await p.W("$('maps').classList.contains('hide')",9000);
  // 2. a round there: its own bar, tracker, start place, results
  await p.E('playSolo()');T(await p.W("state==='play'",30000),'PLAY SOLO starts');let q=await p.E("({k:MAPK,T:SOLOB.T,n:$('wpN').textContent,t:timeLeft,d:Math.hypot(player.x-SUBM.spawns[0].position[0],player.z-SUBM.spawns[0].position[2]),h:heads.length,o:objs.length,road:SUBM.road.length})");
  T(q.k==='candy:solo'&&q.T===75000&&q.n==='Candy Kingdom'&&q.t>170&&q.t<=180&&q.d<6&&q.h===12,'a round in Candy Kingdom: '+JSON.stringify(q));
  await p.E('player.score=7500');await p.waitForTimeout(500);await p.E('timeLeft=.05');await p.W("state==='end'");await p.waitForTimeout(400);q=await p.E("({b:save.wbar.candy,c:save.wbar.city,best:save.bestW.candy,r:$('rank').textContent,h:$('rsBest').textContent})");
  T(q.b===7500&&q.c===35000&&q.best===7500&&q.r==='10%'&&/Candy Kingdom/.test(q.h),'its results: '+JSON.stringify(q));
  await p.E("$('again').click()");T(await p.W("state==='play'&&MAPK==='candy:solo'",20000),'"again" plays Candy Kingdom again');await p.E('leaveMatch()');await p.waitForTimeout(300);T((await p.E("state+MAPK"))==='menucandy:solo','leaving goes home to it');
  // 3. a Multiplayer match on the other world, and back; three times over, nothing may pile up
  const L=[];for(let i=0;i<3;i++){await p.E("MATCH.lastMp='';MPN='city';playMP('"+(i%2?'royale':'classic')+"')");const a=await p.W("state==='play'",60000),k=await p.E('MAPK');await p.waitForTimeout(400);if(i===1)await p.E("typeof briEnd==='function'&&briEnd()");await p.E('leaveMatch()');const h=await p.W("MAPK==='candy:solo'&&objs.length>0",60000);await p.waitForTimeout(500);L.push(await mem(p));
    T(a&&h&&k==='city:'+(i%2?'royale':'classic'),'Multiplayer in the city ('+k+'), then home to Candy Kingdom')}
  console.log('  memory after each trip',JSON.stringify(L),'at the start',JSON.stringify(m0));T(Math.abs(L[2].g-L[1].g)<=12&&Math.abs(L[2].t-L[1].t)<=2&&L[2].s<=L[1].s+2&&L[2].o===L[1].o,'switching back and forth leaves nothing behind');
  // 4. its sounds live as long as the world does
  await p.E('initAudio()');T(await p.W("audOn()&&!!AUD.spr.candy",15000),'the candy sounds are in');await p.E("tutStart('full')");T(await p.W("TUT.on&&MAPID==='city'",60000),'the lesson plays in Suburban City, whatever world is chosen');T(await p.E("!AUD.spr.candy"),'and the candy sounds have gone');
  await p.E('leaveMatch()');T(await p.W("MAPK==='candy:solo'&&state==='menu'",60000),'after the lesson Candy Kingdom is back');await p.W("!!AUD.spr.candy",9000);T(await p.E("!!AUD.spr.candy"),'with its sounds');
  // 5. Classic and Battle Royale there, against the computer
  for(const m of['classic','royale']){await p.E("MATCH.lastMp='';MPN='candy';playMP('"+m+"')");const a=await p.W("state==='play'",60000);q=await p.E("({k:MAPK,h:heads.length,t:timeLeft|0,z:Z.on,sp:heads.filter(h=>!subLandL(SUBM,h.x,h.z)).length,near:Math.round(Math.min(...heads.flatMap((a,i)=>heads.slice(i+1).map(b=>Math.hypot(a.x-b.x,a.z-b.z)))))})");
    T(a&&q.k==='candy:'+m&&q.h>=8&&q.sp===0&&q.near>=6&&(m==='classic'?q.t>=118&&q.t<=120:q.z),m+' in Candy Kingdom: '+JSON.stringify(q));if(m==='royale')await p.E("typeof briEnd==='function'&&briEnd()");await p.E('leaveMatch()');await p.waitForTimeout(400)}
  T(p.errs.length===0,'no page errors '+p.errs.slice(0,3));await p.context().close()}
if(PART.includes('b')){
  // 6. Candy Kingdom cannot be reached
  let block=true;const rt=async p=>{await p.route(/assets\/candy\//,r=>block?r.abort():r.continue())},open={map:'candy',maps:['city','candy'],wbar:{city:35000,candy:9000}};
  let p=await page(open,{route:rt});T(await p.W("MAPID==='city'&&objs.length>0",60000),'no connection for Candy Kingdom: the city stands behind the menus');const pl=await p.E('save.matches|0');
  await p.E('playSolo()');T(await p.W("!$('ptMsg').classList.contains('hide')",40000)&&(await p.E("$('pmH').textContent"))==='Candy Kingdom did not load','PLAY SOLO says so: '+await p.E("$('pmH').textContent+' · '+$('pmP').textContent"));
  T((await p.E("state+'|'+SOLOB.on+'|'+objs.length"))!=='play'&&(await p.E('state'))==='menu'&&(await p.E('objs.length'))>0&&(await p.E('save.matches|0'))===pl&&(await p.E('save.wbar.candy'))===9000,'and no round is played on another town for it');await p.screenshot({path:__dirname+'/shots/world_fail.png'});
  await p.E("document.querySelector('#pmRow button').click()");await p.waitForTimeout(400);
  await p.E("MATCH.lastMp='';MPN='candy';playMP('classic')");T(await p.W("state==='play'",60000)&&(await p.E('MAPID'))==='city','a Multiplayer match plays on the city instead');await p.E('player.score=500;timeLeft=.05');await p.W("state==='end'");T((await p.E("(save.st.cw||{}).candy|0"))===0,'and counts for the city');await p.E("$('home').click()");await p.waitForTimeout(500);
  block=false;await p.E('playSolo()');T(await p.W("state==='play'&&MAPK==='candy:solo'",60000),'back online: PLAY SOLO plays Candy Kingdom');await p.E('leaveMatch()');T(p.errs.length===0,'no page errors '+p.errs.slice(0,3));await p.context().close();
  // 7. a damaged file is an error like any other, not a broken world
  p=await page(open,{route:p=>p.route(/candy\/kit\.bin\.gz/,async r=>{const q=await r.fetch(),d=Buffer.from(await q.body());d.fill(7,d.length>>1);r.fulfill({response:q,body:d})})});T(await p.W("MAPID==='city'&&objs.length>0",60000),'a damaged file: the city stands behind the menus');
  await p.E('playSolo()');T(await p.W("!$('ptMsg').classList.contains('hide')",40000)&&(await p.E('objs.length'))>0,'and PLAY SOLO says it did not load');T(p.errs.length===0,'no page errors '+p.errs.slice(0,3));await p.context().close();
  // 8. browsers without the newer features: no unzip in the browser, no workers, no room for the paint table
  const pic=async(p,f)=>{await p.E("paused=true;pauseDraw=0;for(const e of document.querySelectorAll('#app>*'))if(e.tagName!=='CANVAS')e.style.visibility='hidden';0");const u=await p.E("(()=>{camera.position.set(-40,33,42);camera.up.set(0,1,0);camera.lookAt(-46,4,14);camera.fov=55;camera.near=1;camera.far=700;camera.updateProjectionMatrix();camera.updateMatrixWorld();sky.position.copy(camera.position);camPos.copy(camera.position);cloudIM.visible=false;for(const o of movers)o.gone=true;setShadow(-43,28,90);renderObjs();renderer.shadowMap.needsUpdate=true;renderer.setRenderTarget(null);renderer.render(scene,camera);const c=document.createElement('canvas');c.width=65;c.height=140;c.getContext('2d').drawImage(renderer.domElement,0,0,65,140);return [...c.getContext('2d').getImageData(0,0,65,140).data]})()");return u};
  p=await page(open);await p.W("MAPK==='candy:solo'");const A=await pic(p);await p.context().close();{const m=A.reduce((x,y)=>x+y,0)/A.length,v=Math.sqrt(A.reduce((x,y)=>x+(y-m)*(y-m),0)/A.length);T(v>25,'the picture they are compared with shows something (spread '+v.toFixed(0)+' of 255)')}
  for(const [n,init,chk] of[['no unzip in the browser','delete window.DecompressionStream',"typeof DecompressionStream==='undefined'"],['no workers and no unzip','delete window.DecompressionStream;window.Worker=function(){throw Error("no")}','true'],
    ['a small graphics chip (no paint table)',"for(const C of[self.WebGL2RenderingContext,self.WebGLRenderingContext])if(C){const f=C.prototype.getParameter;C.prototype.getParameter=function(k){return k===0x8DFB?128:f.call(this,k)}}",'!PALOK&&!!SUB.g.find(g=>g&&g.attributes.color)']]){
    p=await page(open,{init});const r=await p.W("MAPK==='candy:solo'&&objs.length>9000",60000);const c=await p.E(chk),B=r?await pic(p):A.map(()=>0);let d=0,mx=0;for(let i=0;i<A.length;i++){const e=Math.abs(A[i]-B[i]);d+=e;mx=Math.max(mx,e)}T(r&&c&&d/A.length<2.5,n+': Candy Kingdom loads and looks the same (average difference '+(d/A.length).toFixed(2)+' of 255)');T(p.errs.length===0,'  no page errors '+p.errs.slice(0,2));await p.context().close()}}
if(PART.includes('c')){
  // 9. older saves: nobody loses anything, a bar that is full now opens Candy Kingdom
  for(const [n,s,w,maps] of[['a full bar of 50,000',{wbar:{city:50000},wbT:{city:50000}},{city:35000},'city,candy'],['45,000 of 50,000',{wbar:{city:45000},wbT:{city:50000}},{city:35000},'city,candy'],['30,000 of 50,000',{wbar:{city:30000},wbT:{city:50000}},{city:30000},'city'],
    ['an empty bar',{wbar:{city:0},wbT:{city:50000}},{city:0},'city'],['60,000 of 75,000 (November)',{wbar:{city:60000},wbT:undefined},{city:35000},'city,candy'],['Tropical Paradise open from long ago',{maps:['city','tropical'],wbar:{city:50000,tropical:21000},wbT:{city:50000,tropical:140000}},{city:35000,tropical:21000,candy:0},'city,tropical,candy']]){
    const p=await page(s);const g=await p.E('({w:save.wbar,m:save.maps.join(),p:save.pendMaps.join(),wt:save.wbT,c:save.coins})');const same=Object.keys(w).every(k=>(g.w[k]|0)===w[k]);T(same&&g.m===maps,n+' -> '+JSON.stringify(g.w)+', open: '+g.m+(g.p?', to celebrate: '+g.p:''));
    await p.reload();await p.W("figLobbyOk()&&introGone",120000);const h=await p.E('({w:save.wbar,m:save.maps.join()})');T(JSON.stringify(h.w)===JSON.stringify(g.w)&&h.m===g.m,'  the same after another start');T(p.errs.length===0,'  no page errors '+p.errs.slice(0,2));await p.context().close()}
  // 10. a save that points at a world it has not opened, or that is not out
  for(const m of['candy','tropical']){const p=await page({map:m,wbar:{city:100}});await p.W("objs.length>0");await p.E('playSolo()');T(await p.W("state==='play'")&&(await p.E('MAPID'))==='city',m+' chosen but not open: Solo plays Suburban City');await p.context().close()}}
await b.close();console.log(bad?bad+' FAILED':'ALL PASS',ok)})();
