// many giants smashing at once, stepped at 60 per second: main-thread cost per frame and how many effects are alive (all in one
// go, so the worker's cuts only arrive at the end: bursts here are those whose models were cut before; the rest just go)
// node giantstep.js [gp] [seconds]   env URL, MODE
const {chromium}=require('playwright');
(async()=>{const GP=+(process.argv[2]||12000),SEC=+(process.argv[3]||20),URL=process.env.URL||'http://localhost:8765/index.html',MODE=process.env.MODE||'royale';
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:0,tut:1,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',abil:['shield','jump'],gq:'high'}))});
await p.goto(URL);await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:180000});
const r=await p.evaluate(([GP,MODE,SEC])=>__ev(`(()=>{Math.random=(a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(77);
  save.map='city';MATCH={mode:${JSON.stringify(MODE)},map:save.map};save.tut=1;startGame();if(typeof BRI!=='undefined'&&BRI.on)briEnd();
  player.bot=true;botProfile(player,{s:.5,tier:'me',p:'explorer'});let i=0;for(const h of heads){h.gp=${GP};h.rs=typeof RofH==='function'?RofH(h.gp):Rof(h.gp);const a=i*2.4,d=20+(i%4)*14;h.x=Math.cos(a)*d;h.z=Math.sin(a)*d;h.prot=999;i++}
  const PM={slam:0,brk:0,emit:0,deb:0,chk:0,boom:0,pop:0};const dLive=()=>{let n=0;for(const p of DBR.L){const P=p.F[0],V=p.F[1];for(let i=0;i<p.hw;i++){const t0=P[i*4+3],L=V[i*4+3];if(L>0&&NOW-t0<L&&NOW>=t0)n++}}return n};
  const w=(n,k)=>{const f=eval(n);eval(n+'=function(...a){PM.'+k+'++;return f.apply(this,a)}')};
  {const f=impact;impact=function(h){PM.slam++;return f(h)}}{const f=breakObj;breakObj=function(...a){PM.brk++;return f(...a)}}
  {const f=pEmit;pEmit=function(...a){PM.emit++;return f(...a)}}{const f=dbp;dbp=function(...a){PM.deb++;return f(...a)}}{const f=fbBurst;fbBurst=function(...a){const r=f(...a);if(r)PM.chk++;return r}}
  {const f=sfx;sfx=function(...a){PM.boom++;return f(...a)}}{const f=pop;pop=function(...a){PM.pop++;return f(...a)}}
  paused=true;pauseDraw=0;const dt=1/60,N=${SEC}*60;let tu=0,tf=0,tw=[],liveP=0,liveD=0,maxP=0,maxD=0,ns=0,liveC=0,maxC=0;
  for(let s=0;s<N;s++){T+=dt;const t0=performance.now();update(dt,T);const t1=performance.now();updateCamera(dt,T);renderObjs();pFlush(T);dbFlush(T);fbFlush(T);updateOverlay(dt);const t2=performance.now();tu+=t1-t0;tf+=t2-t0;tw.push(t2-t0);fc++;
    if(s%30===0){let n=0;for(let i=0;i<PN;i++){const st=PK[i*4],L=PK[i*4+1];if(L>0&&T-st<L&&T>=st)n++}const d=dLive(),fl=fbLive();liveC+=fl;maxC=Math.max(maxC,fl);liveP+=n;liveD+=d;ns++;maxP=Math.max(maxP,n);maxD=Math.max(maxD,d)}}
  paused=false;tw.sort((a,b)=>a-b);
  return {upd:tu/N,frame:tf/N,p95:tw[Math.floor(N*.95)],max:tw[N-1],PM,liveP:liveP/ns,liveD:liveD/ns,maxP,maxD,liveC:liveC/ns,maxC,sizes:heads.map(h=>h.rs.toFixed(1)).slice(0,4).join(',')}})()`),[GP,MODE,SEC]);
const f=x=>(x/SEC).toFixed(1);
console.log(`gp ${GP} (sizes ${r.sizes}) ${MODE}: main thread per frame (no drawing): update ${r.upd.toFixed(2)} ms, frame ${r.frame.toFixed(2)} ms, p95 ${r.p95.toFixed(2)}, worst ${r.max.toFixed(1)}`);
console.log(`   per second: smash animations ${f(r.PM.slam)}, objects broken ${f(r.PM.brk)}, particles emitted ${f(r.PM.emit)}, debris pieces ${f(r.PM.deb)}, burst into their pieces ${f(r.PM.chk)}, sound calls ${f(r.PM.boom)}, pop texts ${f(r.PM.pop)}`);
console.log(`   alive on average: particles ${r.liveP.toFixed(0)} (most ${r.maxP}), debris ${r.liveD.toFixed(0)} (most ${r.maxD}), burst pieces ${r.liveC.toFixed(0)} (most ${r.maxC})`);
if(errs.length)console.log(errs.slice(0,3).join('\n'));await b.close()})();
