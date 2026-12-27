// Frame profiler: real frames (game update, camera, culling, effects, overlay and the three.js render call) at a fixed 60 Hz step,
// early and late in Solo, Classic and Battle Royale, plus giant scenes. Per phase: average, 95th percentile and worst time per
// frame; draw calls and triangles (main pass and shadow pass); JS heap and how much the frame allocates; GPU memory estimate.
// Late game is reached by stepping the match without drawing (player driven by the bot brain), then measured with drawing.
// node perfprof.js [scenario ...]   env MAP, URL, SEC (seconds measured, default 8), PROF=1 (CPU sampling profile: hottest functions),
//   ALLOC=1 (sampled allocation profile: which functions allocate most), OUT (JSON file for the results). Scenarios: solo-early solo-late classic-early classic-late br-early br-late giants solo-giant
// Each frame yields to the browser (as requestAnimationFrame does): without that the GPU queue backs up and stalls for seconds.
// Chromium draws with SwiftShader here, so GPU time is not measured: the times are main-thread (CPU) work, which is the part a
// phone's CPU has to do every frame; draw calls, triangles and pixels are what its GPU has to do.
const {chromium}=require('playwright');const fs=require('fs');
const ALL=['solo-early','solo-late','classic-early','classic-late','br-early','br-late','giants','solo-giant'];
(async()=>{const URL=process.env.URL||'http://localhost:8765/index.html',SEC=+(process.env.SEC||8),PROF=!!process.env.PROF,ALLOC=!!process.env.ALLOC;
const SC=process.argv.slice(2).length?process.argv.slice(2):ALL;const res={};
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-precise-memory-info','--js-flags=--expose-gc']});
for(const sc of SC){
  const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
  await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
    localStorage.setItem('headsmash-save',JSON.stringify({v:4,coins:0,tut:1,cbt:1,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',maps:['city','tropical','frozen','neon','royal'],wp:2e6,abil:['shield','jump'],gq:'high'}))});
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());   // no network wait: the measurements do not depend on the web fonts
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto(URL,{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:180000});
  const E=s=>p.evaluate(s=>__ev(s),s);
  // the Suburban City layouts load before a match (playSolo and the Multiplayer buttons wait for them too)
  await E("window.subLoad?Promise.all([subLoad('solo'),subLoad('classic'),subLoad('royale')]).then(()=>1):1");
  // 1. set the scene up (deterministic), fast-forward to the late game where asked
  const WM=process.env.MAP||'city',md=sc.startsWith('solo')?'solo':sc.startsWith('classic')?'classic':'royale';   // MAP: city, candy or toybox
  await E(`save.map='${WM}';save.maps=[...new Set([...save.maps,'candy','toybox'])];if('${md}'==='solo')playSolo();else{MATCH.lastMp='';MPN='${WM}';playMP('${md}')}0`);await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000});
  const setup=await E(`(()=>{Math.random=(a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(7);
    const sc=${JSON.stringify(sc)};const mode=sc.startsWith('solo')?'solo':sc.startsWith('classic')?'classic':'royale';
    if(BRI.on)briEnd();
    paused=true;pauseDraw=0;window.__noAdapt=true;renderer.setPixelRatio(.5);renderer.setSize(app.clientWidth,app.clientHeight,false);
    player.bot=true;botProfile(player,{s:.5,tier:'me',p:'explorer'});
    const step=n=>{for(let i=0;i<n&&state==='play';i++){T+=1/60;update(1/60,T);if(i%6===0){updateCamera(1/10,T)}}};
    if(sc.endsWith('-late')){if(mode==='royale'){let k=0;while(state==='play'&&brLeft()>5&&k<60*400){step(60);k+=60}}else step(60*105)}
    if(sc==='giants'){let i=0;for(const h of heads){h.gp=12000;h.rs=Rof(h.gp);const a=i*2.4,d=20+(i%4)*14;h.x=Math.cos(a)*d;h.z=Math.sin(a)*d;h.prot=999;i++}step(30)}
    if(sc==='solo-giant'){player.gp=14000;player.rs=Rof(player.gp);step(30)}
    for(let i=0;i<90;i++)updateCamera(1/60,T);
    return {state,mode:MODE.id,T:+T.toFixed(1),zT:Z.on?+Z.T.toFixed(0):null,left:Z.on?brLeft():heads.filter(h=>!h.out).length,
      player:+player.rs.toFixed(2),biggest:+Math.max(...heads.map(h=>h.rs)).toFixed(2),broken:objs.filter(o=>!o.alive).length,objs:objs.length}})()`);
  // after a fast-forward (late game, giants) the page has 100+ seconds of name tags and score pop-ups whose layout was never done;
  // the first drawn frame would pay all of it at once, which never happens in play. A few unmeasured frames settle it first.
  if(sc.endsWith('-late')||sc.includes('giant'))await E(`(async()=>{for(let i=0;i<30&&state==='play';i++){T+=1/60;update(1/60,T);updateCamera(1/60,T);renderObjs();pFlush(T);if(typeof dbFlush==='function')dbFlush(T);updateOverlay(1/60);renderer.shadowMap.autoUpdate=true;renderFrame(T);await new Promise(r=>setTimeout(r,0))}return 1})()`);
  // 2. measure real frames
  const cdp=(PROF||ALLOC)?await ctx.newCDPSession(p):null;if(ALLOC){await cdp.send('HeapProfiler.enable');await cdp.send('HeapProfiler.startSampling',{samplingInterval:16384,includeObjectsCollectedByMinorGC:true,includeObjectsCollectedByMajorGC:true})}if(PROF){await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});await cdp.send('Profiler.start')}
  const r=await E(`(async()=>{const N=${SEC}*60,ph={upd:[],cam:[],cull:[],fx:[],ovl:[],shadow:[],render:[],frame:[]},calls=[],tris=[],sc=[],st=[],heap=[];let alloc=0,gcs=0,last=performance.memory.usedJSHeapSize;
    const SM=renderer.shadowMap,smr=SM.render.bind(SM);let shT=0,shC=0,shTr=0;SM.render=function(...a){const c0=renderer.info.render.calls,t0=renderer.info.render.triangles,q=performance.now();smr(...a);shT=performance.now()-q;shC=renderer.info.render.calls-c0;shTr=renderer.info.render.triangles-t0};
    const P=()=>performance.now();
    for(let s=0;s<N&&state==='play';s++){const t0=P();T+=1/60;update(1/60,T);const t1=P();audFrame();updateCamera(1/60,T);lobbyUpdate(1/60);occUpdate(1/60);const t2=P();renderObjs();const t3=P();pFlush(T);if(typeof dbFlush==='function')dbFlush(T);if(typeof fbFlush==='function')fbFlush(T);const t4=P();updateOverlay(1/60);const t5=P();
      renderer.shadowMap.autoUpdate=true;cloudIM.position.x=((T*2.5)%300)-150;shT=shC=shTr=0;renderFrame(T);const t6=P();fc++;
      ph.upd.push(t1-t0);ph.cam.push(t2-t1);ph.cull.push(t3-t2);ph.fx.push(t4-t3);ph.ovl.push(t5-t4);ph.shadow.push(shT);ph.render.push(t6-t5-shT);ph.frame.push(t6-t0);
      calls.push(renderer.info.render.calls);tris.push(renderer.info.render.triangles);sc.push(shC);st.push(shTr);
      const h=performance.memory.usedJSHeapSize;if(h>=last)alloc+=h-last;else gcs++;last=h;if(s%30===0)heap.push(h);await new Promise(r=>setTimeout(r,0))}
    SM.render=smr;
    const q=(a,f)=>{const b=a.slice().sort((x,y)=>x-y);return f==='avg'?b.reduce((s,x)=>s+x,0)/b.length:f==='max'?b[b.length-1]:b[Math.floor(b.length*f)]};
    const o={n:ph.frame.length,ph:{}};for(const k in ph)o.ph[k]={avg:+q(ph[k],'avg').toFixed(2),p95:+q(ph[k],.95).toFixed(2),max:+q(ph[k],'max').toFixed(1)};
    o.calls={avg:Math.round(q(calls,'avg')),max:q(calls,'max')};o.tris={avg:Math.round(q(tris,'avg')),max:q(tris,'max')};o.shCalls=Math.round(q(sc,'avg'));o.shTris=Math.round(q(st,'avg'));
    o.allocMBs=+(alloc/1048576/(o.n/60)).toFixed(1);o.heapMB=+(heap[heap.length-1]/1048576).toFixed(0);o.minorGC=gcs;
    o.over16=ph.frame.filter(x=>x>16.7).length;o.over8=ph.frame.filter(x=>x>8).length;
    // GPU load proxy: frames forced to finish on the (software) GPU, at 1 CSS pixel = 1 device pixel, with and without the shadow
    // pass. Software rendering is not a phone GPU, but it scales with the same triangles, pixels and shader work, so it compares builds.
    {const g=renderer.getContext(),pr=renderer.getPixelRatio();renderer.setPixelRatio(1);renderer.setSize(app.clientWidth,app.clientHeight,false);
      const run=(sh)=>{const t=[];for(let i=0;i<16;i++){renderObjs();renderer.shadowMap.autoUpdate=sh;renderer.shadowMap.needsUpdate=sh;const q=P();renderFrame(T);g.finish();t.push(P()-q)}t.sort((a,b)=>a-b);return t[8]};
      run(true);o.gpu1={full:+run(true).toFixed(1),noShadow:+run(false).toFixed(1)};renderer.shadowMap.autoUpdate=true;renderer.setPixelRatio(pr);renderer.setSize(app.clientWidth,app.clientHeight,false)}
    // what the GPU holds: unique geometries (buffers), textures, render targets
    let gb=0,tb=0;const G=new Set(),Tx=new Set();scene.traverse(m=>{if(m.geometry&&!G.has(m.geometry)){G.add(m.geometry);for(const k in m.geometry.attributes)gb+=(m.geometry.attributes[k].array||[]).byteLength||0;if(m.geometry.index)gb+=(m.geometry.index.array||[]).byteLength||0}
      if(m.isInstancedMesh){gb+=m.instanceMatrix.array.byteLength;if(m.instanceColor)gb+=m.instanceColor.array.byteLength}
      const ms=m.material?(Array.isArray(m.material)?m.material:[m.material]):[];for(const mt of ms)for(const k in mt){const v=mt[k];if(v&&v.isTexture&&!Tx.has(v)){Tx.add(v);const im=v.image;if(im&&im.width)tb+=im.width*im.height*4*(v.generateMipmaps!==false?1.33:1)}}});
    let meshes=0,vis=0,inst=0;scene.traverse(m=>{if(m.isMesh||m.isPoints||m.isLine){meshes++;if(m.visible){vis++;if(m.isInstancedMesh)inst+=m.count}}});
    o.gpu={geoMB:+(gb/1048576).toFixed(1),texMB:+(tb/1048576).toFixed(1),textures:Tx.size,geometries:G.size,programs:renderer.info.programs.length,shadowMap:sun.shadow.mapSize.x,meshes,visibleMeshes:vis,instances:inst};
    // one more frame with every draw call labelled: which objects cost the triangles, in the main pass and in the shadow pass
    {const D={},RB=renderer.renderBufferDirect.bind(renderer),lab=o=>{if(DBR.L.some(p=>p.m===o))return 'debris';if(typeof FB!=='undefined'&&FB.L.some(e=>e.m===o))return 'bursts';if(o.isInstancedMesh){const s=ISL.find(s=>s.im===o||s.fim===o);if(s)return 'objects';if(FOREST.some(f=>f.im===o))return 'forest';if(o===cloudIM)return 'clouds';if(o===blobIM)return 'blob shadows';return 'instanced '+(o.geometry.index?o.geometry.index.count/3:0)+'t'}
        let a=o;while(a){if(heads.some(h=>h.g===a))return 'characters';a=a.parent}if(o===PTS)return 'particles';if(o.parent===world)return 'world mesh';return o.type},
      cnt=o=>{const g=o.geometry,n=g.index?g.index.count:g.attributes.position.count;return (o.isInstancedMesh?o.count:g.isInstancedBufferGeometry?g.instanceCount:1)*n/3};
      renderer.renderBufferDirect=function(cam,sc,geo,mat,obj,grp){const k=(cam===sun.shadow.camera?'shadow ':'main ')+lab(obj);const d=D[k]||(D[k]={calls:0,tris:0});d.calls++;d.tris+=Math.round(cnt(obj));return RB(cam,sc,geo,mat,obj,grp)};
      renderObjs();renderFrame(T);renderer.renderBufferDirect=RB;o.draws=Object.entries(D).sort((a,b)=>b[1].tris-a[1].tris).map(([k,v])=>k+' '+v.calls+'/'+Math.round(v.tris/1000)+'k')}
    o.after={T:+T.toFixed(1),left:Z.on?brLeft():null,biggest:+Math.max(...heads.filter(h=>!h.out).map(h=>h.rs)).toFixed(2),broken:objs.filter(o=>!o.alive).length};
    return o})()`);
  let hot=null,alloc=null;if(ALLOC){const {profile}=await cdp.send('HeapProfiler.stopSampling');const self={};let all=0;const walk=n=>{const f=n.callFrame,k=(f.functionName||'(anon)')+(f.url&&f.url.includes('index')?':'+(f.lineNumber+1):f.url?' ['+f.url.split('/').pop()+':'+(f.lineNumber+1)+']':'');self[k]=(self[k]||0)+n.selfSize;all+=n.selfSize;for(const c of n.children)walk(c)};walk(profile.head);
    alloc=Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,24).map(([k,v])=>[k,+(100*v/all).toFixed(1)])}
  if(PROF){const {profile}=await cdp.send('Profiler.stop');const self={},tot={};const dt=profile.timeDeltas;const byId={};for(const n of profile.nodes)byId[n.id]=n;
    const cnt={};for(const s of profile.samples)cnt[s]=(cnt[s]||0)+1;let all=0;
    for(const id in cnt){const n=byId[id],f=n.callFrame,k=(f.functionName||'(anon)')+(f.url&&f.url.includes('index')?':'+(f.lineNumber+1):f.url?' ['+f.url.split('/').pop()+':'+(f.lineNumber+1)+']':'');self[k]=(self[k]||0)+cnt[id];all+=cnt[id]}
    hot=Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,28).map(([k,v])=>[k,+(100*v/all).toFixed(1)])}
  res[sc]={setup,...r,hot,alloc,errs:errs.slice(0,3)};
  const f=r.ph;console.log(`\n== ${sc}: ${JSON.stringify(setup)}`);
  console.log(`   frame ${f.frame.avg} ms avg, p95 ${f.frame.p95}, worst ${f.frame.max} | over 8 ms: ${r.over8}/${r.n}, over 16.7 ms: ${r.over16}`);
  console.log(`   update ${f.upd.avg} (p95 ${f.upd.p95}, max ${f.upd.max}) | camera+lobby ${f.cam.avg} | culling/instances ${f.cull.avg} (max ${f.cull.max}) | particles ${f.fx.avg} | overlay ${f.ovl.avg} | shadow pass ${f.shadow.avg} (max ${f.shadow.max}) | main render ${f.render.avg} (max ${f.render.max})`);
  console.log(`   draw calls ${r.calls.avg} (max ${r.calls.max}; shadow pass ${r.shCalls}), triangles ${r.tris.avg} (max ${r.tris.max}; shadow ${r.shTris}) | JS heap ${r.heapMB} MB, allocates ${r.allocMBs} MB/s, ${r.minorGC} heap drops`);
  console.log(`   GPU load proxy (software GPU, 390x844, finished frames): ${r.gpu1.full} ms with shadows, ${r.gpu1.noShadow} ms without (shadow pass ~${(r.gpu1.full-r.gpu1.noShadow).toFixed(1)} ms)`);
  console.log(`   GPU: geometry ${r.gpu.geoMB} MB (${r.gpu.geometries}), textures ${r.gpu.texMB} MB (${r.gpu.textures}), ${r.gpu.programs} shader programs, shadow map ${r.gpu.shadowMap}, meshes ${r.gpu.meshes} (${r.gpu.visibleMeshes} visible), instances drawn ${r.gpu.instances}`);
  console.log('   draws (calls/triangles): '+r.draws.join(' | '));
  if(hot)console.log('   hottest (self time %): '+hot.map(([k,v])=>k+' '+v).join(' | '));
  if(alloc)console.log('   allocation (share of sampled bytes, %): '+alloc.map(([k,v])=>k+' '+v).join(' | '));
  if(errs.length)console.log('   errors: '+errs.slice(0,3).join(' | '));
  await ctx.close()}
if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify(res,null,1));
await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
