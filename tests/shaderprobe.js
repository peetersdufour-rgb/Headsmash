// Which shaders are compiled during a match (each one is a hitch the first time an effect appears: tens to hundreds of ms
// on a phone). Plays a bot-driven match with real frames and lists every program created after the match started, with the
// frame it appeared in and how long that frame took.  node shaderprobe.js [solo|classic|royale] [seconds]   env URL
const {chromium}=require('playwright');
(async()=>{const URL=process.env.URL||'http://localhost:8765/index.html',mode=process.argv[2]||'classic',SEC=+(process.argv[3]||60);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:4,coins:0,tut:1,cbt:1,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',maps:['city','tropical','frozen','neon','royal'],wp:2e6,abil:['shield','jump'],gq:'high'}))});
await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto(URL,{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:180000});
const E=s=>p.evaluate(s=>__ev(s),s);
const r=await E(`(async()=>{const mode=${JSON.stringify(mode)};const t0=performance.now();save.map='city';if(mode==='solo')playSolo();else{MATCH={mode,map:'city',lastMp:null};startGame()}const tStart=performance.now()-t0;
  if(BRI.on)briEnd();paused=true;pauseDraw=0;window.__noAdapt=true;renderer.setPixelRatio(.5);renderer.setSize(app.clientWidth,app.clientHeight,false);
  player.bot=true;botProfile(player,{s:.5,tier:'me',p:'explorer'});
  const seen=new Set(renderer.info.programs.map(x=>x.cacheKey)),out=[],slow=[];let f=0;
  const frame=()=>{const q=performance.now();T+=1/60;update(1/60,T);audFrame();updateCamera(1/60,T);lobbyUpdate(1/60);occUpdate(1/60);renderObjs();pFlush(T);if(typeof dbFlush==='function')dbFlush(T);updateOverlay(1/60);renderer.shadowMap.autoUpdate=true;renderFrame(T);fc++;
    const ms=performance.now()-q;for(const x of renderer.info.programs)if(!seen.has(x.cacheKey)){seen.add(x.cacheKey);let who='';scene.traverse(o=>{if(who)return;const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];for(const m of ms){const pr=renderer.properties.get(m);if(pr&&pr.program===x){who=(o.type+(o.name?' '+o.name:'')+' / '+m.type+(m.transparent?' transparent':'')+(m.onBeforeCompile&&m.onBeforeCompile.toString().length>30?' custom':'')+(o.isInstancedMesh?' instanced':'')+(o.parent&&o.parent.type?' parent '+o.parent.type:''));return}}});
          const ks=x.cacheKey.split(',');let best=null,bd=1e9;for(const y of renderer.info.programs){if(y===x)continue;const kt=y.cacheKey.split(',');if(kt.length!==ks.length)continue;let d=0;const diff=[];for(let i=0;i<ks.length;i++)if(ks[i]!==kt[i]){d++;diff.push(i+':'+kt[i].slice(0,20)+'->'+ks[i].slice(0,20))}if(d<bd){bd=d;best=diff}}
          out.push({f,T:+T.toFixed(1),ms:+ms.toFixed(0),name:x.name,key:x.cacheKey.slice(0,90),who:who+' nearest diff '+JSON.stringify(best)})}if(ms>40)slow.push([f,+ms.toFixed(0)]);f++};
  const N=${SEC}*60;for(let i=0;i<N&&state==='play';i++){frame();await new Promise(r=>setTimeout(r,0));if(i===N/2|0&&mode!=='royale'){player.gp=9000;player.rs=Rof(player.gp)}}
  return {tStart:+tStart.toFixed(0),programs0:seen.size-out.length,during:out,slow:slow.slice(0,30),state}})()`);
console.log(mode+': match start '+r.tStart+' ms, programs at start '+r.programs0+', compiled during play '+r.during.length);
for(const x of r.during)console.log('  frame '+x.f+' (T '+x.T+') '+x.ms+' ms  '+x.name+'  '+x.who+'  '+x.key);
console.log('  frames over 40 ms: '+JSON.stringify(r.slow));if(errs.length)console.log('errors',errs.slice(0,3));await b.close()})().catch(e=>{console.log('FAIL',e);process.exit(1)});
