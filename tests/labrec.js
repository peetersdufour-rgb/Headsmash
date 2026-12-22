// node labrec.js ex1,ex2,...: records each destruction-lab example frame by frame (30 fps) into rec/<ex>/f0000.png next to this script,
// plus rec/info.json (merged with what is there). Real time, or for 'ex:slow' real time up to the blow, then 0.3x for 1.6 s of game time
// (rec/<ex>_slow; info.json's bf is the first slow frame). labvid.py makes the videos. The page runs on a virtual clock (as in labtest.js), so a slow software GPU
// does not change the timing. env SC (device pixel ratio, default 2), BASE (default the local site)
const {chromium}=require('playwright');const fs=require('fs');const D=__dirname,BASE=process.env.BASE||'http://127.0.0.1:8765';
const VCLOCK=`(()=>{const q=[];let vt=1000;window.__auto=true;window.__noAdapt=true;
  window.requestAnimationFrame=cb=>{q.push(cb);return q.length};window.cancelAnimationFrame=()=>{};
  window.__pump=(ms,n)=>{for(let i=0;i<(n||1);i++){vt+=ms;const L=q.splice(0);for(const cb of L){try{cb(vt)}catch(e){console.error('raf',e&&e.message)}}}return vt};
  setInterval(()=>{if(window.__auto)window.__pump(1000/60)},16)})();`;
(async()=>{const exs=(process.argv[2]||'tree,car,house,big,sky,block').split(','),SC=+process.env.SC||2;
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:SC,hasTouch:true,isMobile:true});await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());await ctx.addInitScript(VCLOCK);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED/.test(m.text()))errs.push(m.text().slice(0,300))});
  await p.goto(BASE+'/test/?lab');await p.waitForFunction(()=>window.__ev&&__ev('LAB.on'),null,{timeout:180000});await p.waitForTimeout(1500);
  // let the background break-up of nearby models finish first (as it would while you look around in the lab)
  await p.evaluate(()=>{__auto=false});for(let i=0;i<400&&await p.evaluate(()=>__ev('LAB.pre.length'));i++)await p.evaluate(()=>__pump(1000/60,4));
  await p.evaluate(()=>document.getElementById('lab').classList.add('min'));await p.evaluate(()=>__ev('LAB.ts=1'));
  const out={};
  for(const spec of exs){const [ex,mode]=spec.split(':'),slow=mode==='slow',dir=`${D}/rec/${ex}${slow?'_slow':''}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
    await p.evaluate(()=>{__ev('resetWorld();clearFx();LAB.ts=1')});for(let i=0;i<30;i++)await p.evaluate(()=>__pump(1000/60));
    await p.evaluate(e=>__ev(`labGo('${e}')`),ex);
    let f=0,burst=null,maxLive=0,bf=0;
    const snap=async()=>{await p.screenshot({path:`${dir}/f${String(f).padStart(4,'0')}.png`});f++};
    // until the burst (the walk records all the way), then 3.3 s of game time after it (slow: 1.6 s at 0.3x)
    for(let i=0;i<600;i++){await p.evaluate(()=>__pump(1000/60,2));await snap();
      const st=JSON.parse(await p.evaluate(()=>__ev('JSON.stringify({b:LAB.o&&LAB.o.dk==="ch",live:fbLive(),T:NOW})')));maxLive=Math.max(maxLive,st.live);
      if(burst===null&&st.b){burst=st.T;bf=f;if(slow)await p.evaluate(()=>__ev('LAB.ts=.3'))}if(burst!==null&&st.T-burst>(slow?1.6:3.3))break;if(ex==='block'&&i>4.6*30)break}
    const info=await p.evaluate(()=>__ev('JSON.stringify({n:LAB.o.ta.a.n,info:LAB.info,rs:+player.rs.toFixed(2)})'));
    out[spec]={frames:f,maxLive,bf,info:JSON.parse(info)};console.log(spec,f,'frames, most pieces in the air at once',maxLive,info)}
  const prev=fs.existsSync(D+'/rec/info.json')?JSON.parse(fs.readFileSync(D+'/rec/info.json')):{};fs.writeFileSync(D+'/rec/info.json',JSON.stringify(Object.assign(prev,out),null,1));
  console.log(errs.length?'ERRORS:\n'+errs.slice(0,8).join('\n'):'no errors');await b.close()})();
