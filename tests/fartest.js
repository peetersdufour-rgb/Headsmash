// Suburban City seen by a giant: the camera is far above the town then, and everything big enough to notice must be drawn all the way to the
// haze (roads, houses, trees, cars, street furniture), in simpler models further away, at a cost a phone can take. Without the files of the
// simpler models the game plays as before. Clouds stay above the camera.
const {browser,player,sleep,waitE}=require('./ptlib');const URL=(process.env.PAGE||'http://localhost:8765/index.html')+'?party=ws://localhost:8787/party';
(async()=>{const b=await browser();let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const SAVE={v:6,coins:500,xp:3300,lvClaim:99,wp:45210,maps:['city'],bestW:{city:9800},cbt:1,tut:1,tutR:1,cbtR:1,mus:false};
const giant=async(P,r,x,z)=>JSON.parse(await P.E(`(()=>{const r=${r};player.x=${x};player.z=${z};player.rs=r;let lo=0,hi=1e7;for(let i=0;i<70;i++){const m=(lo+hi)/2;if(Rof(m)<r)lo=m;else hi=m}player.gp=lo;player.g.position.set(player.x,0,player.z);for(let i=0;i<90;i++)updateCamera(.1,T);
  window.__D.clear();window.__far=0;renderObjs();renderer.render(scene,camera);const F=844/(2*Math.tan(camera.fov*Math.PI/360)),C=camera.position,hz=scene.fog.far,miss={},n={},V=new THREE.Vector3();let big=0,worst=null;
  for(const o of [...objs,...DECO]){if(o.gone||o.alive===false||o.ped||o.mv)continue;const h=o.h||0,d=Math.hypot(o.x-C.x,h/2-C.y,o.z-C.z);if(d>hz*.92)continue;V.set(o.x,h/2,o.z).project(camera);if(Math.abs(V.x)>.98||Math.abs(V.y)>.98||V.z>1)continue;
    const px=Math.max(h,2*(o.hx||o.br||0),2*(o.hz||0))/d*F;const k=o.bld?'houses':h<.6?'ground':o.sp&&/tree/.test(o.sp)?'trees':'things';if(px<6)continue;n[k]=(n[k]||0)+1;if(!__D.has(o)){miss[k]=(miss[k]||0)+1;if(px>big){big=px;worst=(o.sp||k)+' '+Math.round(px)+' px at '+Math.round(d)}}}
  const i=renderer.info.render;let low=1e9;for(let i=0;i<CLD.n;i++)low=Math.min(low,CLD.src[i*16+13]+cloudIM.position.y);return JSON.stringify({r:+player.rs.toFixed(1),cam:Math.round(C.distanceTo(camLook)),high:Math.round(C.y),haze:Math.round(hz),n,miss,worst,drawn:__D.size,far:__far,calls:i.calls,tris:i.triangles,cloud:Math.round(low)})})()`));
const HOOK="window.__D=new Set();window.__far=0;{const f=packObj;packObj=function(o,a,b,c){const r=f(o,a,b,c);if(r){__D.add(o);if(o.far&&r>o.fd2)__far++}return r}}window.__u=update;update=()=>{};adaptRes=()=>{};for(const h of heads)if(h!==player){h.x=h.z=9999;h.g.visible=false}0";
try{
  const P=await player(b,{url:URL,extra:SAVE});await P.E("playSolo();0");await waitE(P,"state==='play'&&MAPK==='city:solo'",40000,'solo');await P.E(HOOK);await sleep(400);
  ok(await P.E("!!SUB.zbin&&SUB.kit.assets&&Object.values(SUB.kit.assets).filter(a=>a.z).length>240"),'the simpler models of the city are in ('+await P.E("Object.values(SUB.kit.assets).filter(a=>a.z).length")+')');
  const home=JSON.parse(await P.E("JSON.stringify([Math.round(player.x),Math.round(player.z)])"));
  for(const [r,x,z,nm] of [[4,...home,'at the start'],[8,...home,'at the start'],[12,...home,'at the start'],[12,0,0,'in the middle of town']]){const q=await giant(P,r,x,z),tot=Object.values(q.n).reduce((a,b)=>a+b,0),ms=Object.values(q.miss).reduce((a,b)=>a+b,0);
    console.log('   '+JSON.stringify(q));ok(tot>60&&ms===0,`size ${r} ${nm}: all ${tot} things in view that are bigger than 6 pixels are drawn (camera ${q.cam} away, haze at ${q.haze})`+(ms?': missing '+JSON.stringify(q.miss)+', biggest '+q.worst:''));
    if(r>=8)ok(q.far>q.drawn*.4,`size ${r} ${nm}: far things use the simple models (${q.far} of ${q.drawn})`);ok(q.calls<=260&&q.tris<=520000,`size ${r} ${nm}: ${q.calls} draw calls, ${Math.round(q.tris/1000)} thousand triangles`);ok(q.cloud>q.high,`size ${r} ${nm}: the clouds (from ${q.cloud}) stay above the camera (${q.high})`)}
  ok(!P.errs.length,'no page errors '+P.errs.slice(0,2));await P.ctx.close();
  // the files of the simple models do not arrive: the city opens and plays, only the far part is thinner
  const c2=b.newContext.bind(b);b.newContext=async o=>{const c=await c2(o);await c.route('**/far.*',r=>r.abort());return c};
  const Q=await player(b,{url:URL,extra:SAVE});b.newContext=c2;await Q.E("playSolo();0");await waitE(Q,"state==='play'&&MAPK==='city:solo'",40000,'solo without the far files');await sleep(500);
  ok(await Q.E("!SUB.zbin&&!SUBBAD.has('city')&&objs.length>1000&&objs.every(o=>!o.far)"),'without those files the city opens and plays all the same');await Q.E(HOOK);const q=await giant(Q,8,...home);ok(q.drawn>60,'and draws as before ('+q.drawn+' things)');ok(!Q.errs.length,'no page errors '+Q.errs.slice(0,2));
}catch(e){console.log('FAIL exception '+(e.stack||e));fails++}
console.log(fails?`FAILED ${fails}`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
