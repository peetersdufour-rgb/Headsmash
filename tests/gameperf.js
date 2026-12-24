// node gameperf.js: frame cost of smashing in real matches, phone size at 1x, on a virtual clock (frames advance one at a time,
// with real time between them, so the cutting worker runs as it would beside a real frame). For each scene: a match starts, its
// first second of look-ahead runs, then a bot brain walks the player through town at a set size. Prints per scene the script time
// per frame (mean, 95%, worst; JavaScript and WebGL calls, not the drawing), things broken, bursts (thrown at once, after waiting
// for their cut, dropped as late, skipped over the budget), the most pieces in the air with the draw calls and triangles then, the
// cut models kept, and every frame over 12 ms with what happened in it. Works on builds before the bursts too (to compare).
// env BASE (default http://127.0.0.1:8765), PAGE (default /index.html), SCENES (default all), N (frames a scene, default 360), PR (drawing resolution, default 1:
//     .25 makes the software GPU about four times faster, and script time per frame is what is measured)
const {chromium}=require('playwright');const BASE=process.env.BASE||'http://127.0.0.1:8765',PAGE=process.env.PAGE||'/index.html',N=+(process.env.N||360);
const VCLOCK=`(()=>{const q=[];let vt=1000;window.__auto=true;window.__noAdapt=true;
  window.requestAnimationFrame=cb=>{q.push(cb);return q.length};window.cancelAnimationFrame=()=>{};
  window.__pump=(ms,n)=>{for(let i=0;i<(n||1);i++){vt+=ms;const L=q.splice(0);for(const cb of L){try{cb(vt)}catch(e){console.error('raf',e&&e.message)}}}return vt};
  setInterval(()=>{if(window.__auto)window.__pump(1000/60)},16)})();`;
const ALL=[['solo city, size 1.5','solo','city',1.5],['solo city, size 5','solo','city',5],['solo city, giant 11','solo','city',11],['classic city, size 4','classic','city',4],
  ['royale city, giant 9','royale','city',9],['solo candy, size 1.5','solo','candy',1.5],['solo candy, size 5','solo','candy',5],['solo candy, giant 11','solo','candy',11],
  ['classic candy, size 4','classic','candy',4],['royale candy, giant 9','royale','candy',9],['solo neon, size 4','solo','neon',4],['solo tropical, giant 10','solo','tropical',10]];
const SC=process.env.SCENES?ALL.filter(s=>process.env.SCENES.split(',').some(k=>s[0].includes(k))):ALL;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  for(const [label,mode,map,R] of SC){
    const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
    await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());await ctx.addInitScript(VCLOCK);
    await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
      localStorage.setItem('headsmash-save',JSON.stringify({v:4,tut:1,cbt:1,coins:0,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',maps:['city','candy','tropical','frozen','neon','royal'],abil:['shield','jump'],gq:'high'}))});
    const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.goto(BASE+PAGE);await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:240000,polling:500});
    const E=s=>p.evaluate(s=>__ev(s),s);
    await E(`(()=>{for(const id of['lvup','unlock'])$(id).classList.add('hide');save.fresh=false;save.pend=[];save.pendMaps=[];if('${mode}'==='solo'){save.map='${map}';playSolo()}else{if(typeof MPN!=='undefined'){MPN='${map}';MATCH.lastMp=''}playMP('${mode}')}return 0})()`);   // (playMP loads the layout of that world first; without it the match runs in the stand-in town)
    await p.waitForFunction(()=>__ev("state==='play'&&objs.length>0"),null,{timeout:240000,polling:500});
    await p.evaluate(()=>{__auto=false});await E("if(BRI.on)briEnd();0");if(process.env.PR)await E(`window.__noAdapt=1;renderer.setPixelRatio(${+process.env.PR});renderer.setSize(app.clientWidth,app.clientHeight,false);0`);
    // the player at its size, the rivals kept off it (so it lives), then a second of look-ahead before walking
    await E(`(()=>{let lo=0,hi=1e6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(Rof(m)<${R})lo=m;else hi=m}player.gp=lo;player.rs=${R};player.prot=1e9;return 0})()`);
    for(let i=0;i<15;i++){await p.evaluate(()=>__pump(1000/60,4));await p.waitForTimeout(20)}
    await E(`window.__fbs=()=>typeof FB!=='undefined'&&FB.st?{nb:FB.nb,wait:FB.st.wait,late:FB.st.late,over:FB.st.over||0,g:FB.G.size,cut:FB.st.cut,main:FB.st.main}:{nb:0,wait:0,late:0,over:0,g:0,cut:0,main:0};
      window.__fr=()=>{const P0=new Set(renderer.info.programs.map(x=>x.cacheKey)),s0=__fbs(),t=performance.now();__pump(1000/60);const dt=performance.now()-t,s1=__fbs();
        return {dt,prog:renderer.info.programs.filter(x=>!P0.has(x.cacheKey)).map(x=>x.name),made:s1.g-s0.g,main:s1.main-s0.main,nb:s1.nb-s0.nb,live:typeof fbLive==='function'?fbLive():0,
          calls:renderer.info.render.calls,tri:renderer.info.render.triangles}};
      player.bot=true;botProfile(player,{s:.5,tier:'me',p:'explorer'});player.think=0;window.__b0=objs.filter(o=>!o.alive||o.gone).length;window.__s0=__fbs();1`);
    const T=[],slow=[];let peak={live:-1},nb=0;const q=(a,f)=>a[Math.min(a.length-1,Math.floor(a.length*f))];
    for(let i=0;i<N;i++){const r=await p.evaluate(()=>__fr());T.push(r.dt);nb+=r.nb;if(r.live>=peak.live)peak=r;
      if(r.dt>12)slow.push(`f${i} ${r.dt.toFixed(1)} ms (${r.nb} bursts${r.made?', '+r.made+' models arrived':''}${r.main?', '+r.main+' cut here':''}${r.prog.length?', compiled '+r.prog.join(' '):''})`)}
    const S=JSON.parse(await E(`JSON.stringify((()=>{const s=__fbs(),a=__s0;return {broken:objs.filter(o=>!o.alive||o.gone).length-__b0,wait:s.wait-a.wait,late:s.late-a.late,over:s.over-a.over,
      kept:typeof FB!=='undefined'&&FB.G?FB.G.size+' models, '+(FB.bytes/1e6).toFixed(1)+' MB':'-',worker:typeof FB!=='undefined'&&FB.W?'yes':'no',map:MAPK,
      mk:typeof FB!=='undefined'&&FB.st&&FB.st.mk!=null?' (storing each arriving model, between frames: '+(FB.st.mk/Math.max(1,FB.st.cut)).toFixed(1)+' ms on average, '+FB.st.mkx.toFixed(1)+' ms at most)':''}})())`));
    T.sort((a,b)=>a-b);const m=T.reduce((s,x)=>s+x,0)/T.length;
    console.log(`${label} (${S.map}): per frame mean ${m.toFixed(1)} ms, 95% ${q(T,.95).toFixed(1)} ms, worst ${T[T.length-1].toFixed(1)} ms; broke ${S.broken} things; bursts ${nb} (${S.wait} waited for their cut, ${S.late} late, ${S.over} over budget); `+
      `most pieces in the air ${peak.live} (${peak.calls} draw calls, ${Math.round(peak.tri/1000)}k triangles); kept ${S.kept}; worker ${S.worker}${S.mk}`+(slow.length?'\n   frames over 12 ms: '+slow.slice(0,12).join(' | ')+(slow.length>12?` | ... ${slow.length} in all`:''):''));
    if(errs.length)console.log('   page errors: '+errs.slice(0,4).join(' | '));
    await ctx.close()}
  await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
