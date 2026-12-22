// node labperf.js: frame cost in the destruction lab (the test copy's ?lab), phone size at 1x, on a virtual clock (as in labtest.js).
// Prints the cutting done while the lab opens, then for nothing smashed and for the house, big building, skyscraper and the giant's
// walk: the button's own cost, script time per frame (mean, 95%, worst; JavaScript and WebGL calls, not the drawing), the most
// pieces in the air with the draw calls and triangles then, and every frame over 12 ms with what happened in it (shader programs
// compiled, models cut on the spot). env BASE (default the local site, http://127.0.0.1:8765)
const {chromium}=require('playwright');const BASE=process.env.BASE||'http://127.0.0.1:8765';
const VCLOCK=`(()=>{const q=[];let vt=1000;window.__auto=true;window.__noAdapt=true;
  window.requestAnimationFrame=cb=>{q.push(cb);return q.length};window.cancelAnimationFrame=()=>{};
  window.__pump=(ms,n)=>{for(let i=0;i<(n||1);i++){vt+=ms;const L=q.splice(0);for(const cb of L){try{cb(vt)}catch(e){console.error('raf',e&&e.message)}}}return vt};
  setInterval(()=>{if(window.__auto)window.__pump(1000/60)},16)})();`;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());await ctx.addInitScript(VCLOCK);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(BASE+'/test/?lab');await p.waitForFunction(()=>window.__ev&&__ev('LAB.on'),null,{timeout:240000});
  const E=s=>p.evaluate(s=>__ev(s),s);
  await p.evaluate(()=>{__auto=false});for(let i=0;i<400&&await E('LAB.pre.length');i++)await p.evaluate(()=>__pump(1000/60,4));
  const C=JSON.parse(await E('JSON.stringify([...FB.G.values()].map(e=>[e.ms,e.bytes]))')).sort((a,b)=>a[0]-b[0]);
  const q=(a,f)=>a[Math.min(a.length-1,Math.floor(a.length*f))];
  console.log(`cut while the lab opens: ${C.length} models, ${(C.reduce((s,c)=>s+c[1],0)/1e6).toFixed(1)} MB; a model ${q(C.map(c=>c[0]),.5).toFixed(1)} ms (median), ${q(C.map(c=>c[0]),.9).toFixed(1)} ms (90%), ${C[C.length-1][0].toFixed(1)} ms at most`);
  // one frame, timed, with the shader programs compiled and the models cut in it
  await E(`window.__fr=()=>{const P0=new Set(renderer.info.programs.map(x=>x.cacheKey)),g=FB.G.size,cm=[...FB.G.values()].reduce((s,e)=>s+e.ms,0),t=performance.now();__pump(1000/60);
    const dt=performance.now()-t;return {dt,prog:renderer.info.programs.filter(x=>!P0.has(x.cacheKey)).map(x=>x.name),cut:[...FB.G.values()].reduce((s,e)=>s+e.ms,0)-cm,live:fbLive(),
    calls:renderer.info.render.calls,tri:renderer.info.render.triangles}};1`);
  const run=async(label,k,n)=>{let button='';
    if(k){await E('resetWorld();clearFx()');const t=await p.evaluate(k=>{const t=performance.now();__ev(`labGo('${k}')`);return performance.now()-t},k);button=`button ${t.toFixed(1)} ms; `}
    const T=[],slow=[];let peak={live:-1};
    for(let i=0;i<n;i++){const r=await p.evaluate(()=>__fr());T.push(r.dt);if(r.live>=peak.live)peak=r;
      if(r.dt>12)slow.push(`f${i} ${r.dt.toFixed(1)} ms${r.prog.length?', compiled '+r.prog.join(' '):''}${r.cut>0?', cut '+r.cut.toFixed(1)+' ms':''}`)}
    T.sort((a,b)=>a-b);const m=T.reduce((s,x)=>s+x,0)/T.length;
    console.log(`${label}: ${button}per frame mean ${m.toFixed(1)} ms, 95% ${q(T,.95).toFixed(1)} ms, worst ${T[T.length-1].toFixed(1)} ms; most pieces in the air ${peak.live} (${peak.calls} draw calls, ${Math.round(peak.tri/1000)}k triangles)`+
      (slow.length?'\n   frames over 12 ms: '+slow.join(' | '):''))};
  await run('nothing smashed',null,120);
  for(const k of['house','big','sky','block'])await run(k,k,k==='block'?300:240);
  console.log('kept:',await E('(FB.bytes/1e6).toFixed(1)+" MB in "+FB.G.size+" models"'));
  console.log(errs.length?'page errors: '+errs.slice(0,5).join(' | '):'no page errors');await b.close()})();
