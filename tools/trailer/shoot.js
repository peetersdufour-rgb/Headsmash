/* Films shots of the real game for the trailer: node shoot.js <shot,shot,…> <out folder> [--scale 3] [--fps 60] [--every 1] [--from f] [--to f]
   Every shot runs in the game's own page (served at BASE with the __ev hook of tests/sync.sh) on a clock of its own: each picture moves the
   game on by exactly the time the shot asks for, so slow motion and speed-ups are real, however slowly this machine draws. The pictures go
   to <out>/<shot>/00000.jpg; the sounds the game would have played, with their moments, to <out>/<shot>/sound.json (sound.py mixes them).
   scale 3 = 1080 x 1920. --every n keeps one picture in n (for a quick look). The shots are in shots.js. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),opt=(k,d)=>{const i=A.indexOf('--'+k);return i<0?d:+A[i+1]},NAMES=A[0].split(','),OUT=A[1],SC=opt('scale',3),FPS=opt('fps',60),EV=opt('every',1);
const BASE=process.env.BASE||'http://127.0.0.1:8765',FONTS=process.env.FONTS||'',SHOTS=require('./shots.js');
const CLOCK=`(()=>{let vt=1000,s=20261223;const q=[],pn=performance.now.bind(performance);window.__auto=true;window.__noAdapt=true;window.__pn=pn;
  Math.random=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};window.__seed=n=>{s=n|0};let s2=99;window.__r2=()=>{s2=s2+0x6D2B79F5|0;let t=Math.imul(s2^s2>>>15,1|s2);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  performance.now=()=>vt;window.requestAnimationFrame=cb=>{q.push(cb);return q.length};window.cancelAnimationFrame=()=>{};
  window.__pump=ms=>{vt+=ms;for(const cb of q.splice(0)){try{cb(vt)}catch(e){console.error('raf '+(e&&e.stack))}}};setInterval(()=>{if(window.__auto)window.__pump(1000/60)},16)})();`;
// inside the game: the film camera, no pictures for the steps in between, the sounds written down instead of played
const KIT=`(()=>{const UC=updateCamera,RF=renderFrame,W=window;W.FILM={cam:null,nor:false,log:[],t:0,ev:[]};
  updateCamera=function(dt,T){UC(dt,T);if(FILM.cam){const c=FILM.cam(dt,T);if(c)filmCam(c)}};renderFrame=function(t){if(!FILM.nor)RF(t)};const ID=introDraw;introDraw=function(s,c){if(!FILM.nor)ID(s,c)};
  W.filmCam=c=>{const C=camera;C.up.set(c.roll?Math.sin(c.roll):0,c.roll?Math.cos(c.roll):1,0);C.fov=c.fov||55;C.near=c.near||.1;C.far=c.far||900;C.position.set(c.p[0],c.p[1],c.p[2]);C.updateProjectionMatrix();C.lookAt(c.l[0],c.l[1],c.l[2]);C.updateMatrixWorld();
    camPos.copy(C.position);camLook.set(c.l[0],c.l[1],c.l[2]);sky.scale.setScalar(C.far*.9/950);sky.position.copy(C.position);scene.fog.near=c.fog?c.fog[0]:170;scene.fog.far=c.fog?c.fog[1]:560;PU.uS.value=renderer.domElement.height/(2*Math.tan(C.fov*PI/360));
    if(c.sh)setShadow(c.sh[0],c.sh[1],c.sh[2])};
  AUD.ac={state:'running',get currentTime(){return FILM.t},resume(){},suspend(){}};
  sfx=function(k,o){o=o||{};const D=SFXD[k]||{v:.5,p:2,m:2};let key=k;if(D.n){let i=Math.random()*D.n|0;if(i===SFXL[k])i=(i+1)%D.n;SFXL[k]=i;key=k+i}const rr=D.rr||0;
    const e={f:'sfx',k:key,t:FILM.t+(o.at||0),r:(o.r||1)*(1+(Math.random()*2-1)*rr),v:clamp(D.v*(o.v==null?1:o.v),0,1.2),off:o.off||0};if(e.v>=.01)FILM.log.push(e);return {g:{gain:{setTargetAtTime(){}}},s:{stop(){}},k,p:1,t0:0,vol:e.v,end:0}};
  jingle=function(k){FILM.log.push({f:'jingles',k,t:FILM.t,r:1,v:.75,off:0})};introPlay=function(k,off){FILM.log.push({f:'intro',k,t:FILM.t,r:1,v:.9,off:Math.max(0,off||0)});return true};
  audFrame=musTick=musWant=musRise=musIntro=musIntroHit=function(){};setPR=function(){};initAudio=function(){};occUpdate=function(){};
  W.filmBig=s=>{renderer.setPixelRatio(s);renderer.setSize(app.clientWidth,app.clientHeight,false)};
  W.filmPic=q=>renderer.domElement.toDataURL('image/jpeg',q);
  // one picture: the game moves on by dt seconds in steps of at most 1/60 s, only the last one is drawn
  W.filmStep=(dt,draw)=>{const n=Math.max(1,Math.ceil(dt*60-1e-6));for(let i=0;i<n;i++){FILM.nor=!draw||i<n-1;if(FILM.step)FILM.step(dt/n);__pump(dt*1000/n);FILM.g=(FILM.g||0)+dt/n}FILM.nor=false};
  return 'kit'})()`;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  for(const name of NAMES){const S=SHOTS[name];if(!S){console.log('no shot '+name);continue}const T0=Date.now();
    const c=await b.newContext({viewport:{width:360,height:640},deviceScaleFactor:S.hud?SC:1,hasTouch:true,isMobile:true});await c.addInitScript(CLOCK);
    await c.addInitScript(([s,intro])=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-save',JSON.stringify(s));if(intro)localStorage.setItem('hs-test-intro','1')},
      [Object.assign({v:6,tut:1,cbt:1,coins:12500,owned:['robot','classic'],skin:'robot',map:'city',maps:['city'],abil:['shield','jump'],gq:'high'},S.save||{}),!!S.intro]);
    await c.route(/three\.min\.js/,async r=>{const q=await r.fetch();await r.fulfill({response:q,body:(await q.text()).replace(/4294967295\*Math\.random\(\)\|0/g,'4294967295*__r2()|0')})});await c.route(/fonts\.(googleapis|gstatic)\.com/,r=>/css2/.test(r.request().url())&&FONTS?r.fulfill({contentType:'text/css',body:fs.readFileSync(FONTS+'/local.css','utf8').replace(/url\(\/trfonts\/(f\d)\.woff2\)/g,(m,f)=>`url(data:font/woff2;base64,${fs.readFileSync(FONTS+'/'+f+'.woff2').toString('base64')})`)}):r.abort());
    const p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(String(e).slice(0,300)));p.on('console',m=>{if(/^raf|FILM/.test(m.text()))er.push(m.text().slice(0,300))});
    await p.goto(BASE+'/index.html');const E=s=>p.evaluate(s=>__ev(s),s);
    if(S.intro)await p.waitForFunction(()=>window.__ev,null,{timeout:240000,polling:200});else await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:240000,polling:300});
    await p.evaluate(()=>document.fonts.ready.then(()=>1));await E(KIT);await E("for(const id of['lvup','unlock'])$(id)&&$(id).classList.add('hide');save.pend=[];save.pendMaps=[];save.rv=[];0");
    await S.setup({E,p,pump:async(n,ms)=>{for(let i=0;i<n;i++){await p.evaluate(ms=>__pump(ms),ms||1000/60);if(i%4===3)await p.waitForTimeout(6)}},wait:(f,t)=>p.waitForFunction(f=>__ev(f),f,{timeout:t||240000,polling:100})});
    if(!S.hud)await E(`filmBig(${SC});0`);
    const dir=path.join(OUT,name);fs.mkdirSync(dir,{recursive:true});for(const f of fs.readdirSync(dir))fs.unlinkSync(path.join(dir,f));
    const N=Math.round(S.len*FPS),FR=opt('from',0),TO=Math.min(N,opt('to',N));await p.evaluate(()=>{window.__auto=false;window.__seed(7)});await E('FILM.log=[];FILM.t=0;FILM.g=0;window.__shot=('+String(S.frame||(()=>0)).replace(/^frame\(/,'function(')+');0');
    let dms=0,dn=0;for(let i=0;i<TO;i++){const t0=Date.now(),t=i/FPS,v=S.speed?S.speed(t):1,draw=i>=FR&&(i-FR)%EV===0;
      const pic=await p.evaluate(([t,dt,draw,hud])=>{FILM.t=t;__ev('window.__shot('+t+')');filmStep(dt,draw);return draw&&!hud?filmPic(.93):0},[t,v/FPS,draw,!!S.hud]);
      if(draw){const f=path.join(dir,String(i).padStart(5,'0')+'.jpg');if(S.hud)await p.screenshot({path:f,type:'jpeg',quality:93});else fs.writeFileSync(f,Buffer.from(pic.split(',')[1],'base64'))}
      else if(i%6===5)await p.waitForTimeout(4);if(draw){dms+=Date.now()-t0;dn++}}
    const log=await E('JSON.stringify(FILM.log)');fs.writeFileSync(path.join(dir,'sound.json'),log);const info=S.info?await E(S.info):'';
    console.log(`${name}: ${TO} frames, ${((Date.now()-T0)/1000).toFixed(1)} s (${dn?(dms/dn/1000).toFixed(2):0} s a picture), sounds ${JSON.parse(log).length}${info?' | '+info:''}${er.length?' | ERRORS '+er.slice(0,3).join(' | '):''}`);await c.close()}
  await b.close()})().catch(e=>{console.log('CRASH',String(e.stack||e).slice(0,600));process.exit(1)});
