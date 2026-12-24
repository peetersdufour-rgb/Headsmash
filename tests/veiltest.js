// See-through buildings: when something stands between the camera and the player, at least 60% of what is behind it must come through over the
// player, whatever the building looks like. Many random places in Classic on Suburban City and Candy Kingdom, a small and a bigger player.
// Two pictures are taken of only the see-through copies, on black and on white: what is left of the white is what comes through.
// Usage: node veiltest.js   env N (places a size, default 24), PAGE, LIST=1 (the worst places)   (test site on port 8765)
const {chromium}=require('playwright');const N=+process.env.N||24,PG=process.env.PAGE||'index.html';let bad=0;const ok=(c,m)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+m)};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
await Promise.all(['city','candy'].map(async MAP=>{const c=await b.newContext({viewport:{width:195,height:422},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await c.addInitScript(m=>{localStorage.clear();localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-world',m);localStorage.setItem('headsmash-save',JSON.stringify({v:6,tut:1,cbt:1,tutR:1,cbtR:1,coins:0,xp:2000,lvClaim:5,owned:['robot'],skin:'robot',
  map:m,maps:['city','candy'],wbar:{city:35000},wbT:{city:35000},abil:['shield','jump'],gq:'med',mus:false,sfx:false}))},MAP);
const p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(String(e.stack||e).slice(0,300)));await p.goto('http://localhost:8765/'+PG);
await p.waitForFunction(()=>window.__ev&&__ev("objs.length>0&&figLobbyOk()&&introGone"),null,{timeout:120000,polling:300});
const E=s=>p.evaluate(s=>__ev(s),s);await E(`MATCH={mode:'classic',map:'${MAP}',lastMp:'classic'};subLoad('classic','${MAP}').then(()=>{startGame();window.__go=1});0`);
await p.waitForFunction(()=>window.__go&&__ev("state==='play'&&!!player&&objs.length>0"),null,{timeout:120000,polling:300});
await E(`(()=>{window.__noAdapt=1;const gl=renderer.getContext(),W=195,H=422;window.__T=(sz,n,seed)=>{let s=seed;const rr=()=>(s=(s*16807)%2147483647)/2147483647,out=[];renderer.setPixelRatio(1);renderer.setSize(W,H,false);
  let lo=0,hi=1e6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(Rof(m)<sz)lo=m;else hi=m}
  for(let k=0,tries=0;k<n&&tries<n*30;tries++){const x=(rr()*2-1)*(B-12),z=(rr()*2-1)*(B-12);if(!subLand(x,z))continue;let bad=false;gEach(x,z,sz+4,o=>{if(!o.gone&&Math.hypot(o.x-x,o.z-z)<Math.min(o.hx,o.hz)+sz*.8)bad=true});if(bad)continue;
   // the player put there, the camera behind it as in the game, what is in the way turned see-through
   player.gp=lo;player.rs=sz;player.x=x;player.z=z;player.vx=player.vz=0;player.prot=99;player.alive=true;player.stun=0;for(const o of FADE){o.fa=1;o.inF=false}FADE.length=0;for(const h of heads)if(h!==player){h.x=B*3;h.z=B*3}timeLeft=170;
   player.g.position.set(x,0,z);camPos.set(x,sz*6+4,z+sz*6+8);camLook.set(x,sz,z);for(let i=0;i<50;i++){T+=1/30;NOW=T;updateCamera(1/30,T);camera.updateMatrixWorld();occUpdate(1/30)}
   if(!FADE.length)continue;for(const o of FADE)o.fa=occTo(o);k++;renderObjs();scene.updateMatrixWorld(true);
   const v=player.g.position.clone(),u=v.clone();v.y+=sz*1.1;u.y+=sz*2.2;v.project(camera);u.project(camera);const cx=(v.x*.5+.5)*W,cy=(v.y*.5+.5)*H,hh=Math.max(4,Math.abs((u.y-v.y)*.5*H));
   const vis=[],F=new Set();scene.traverse(o=>{if(o.isMesh||o.isPoints||o.isLine||o.isSprite)vis.push([o,o.layers.mask])});for(const st of ISL)if(st.fim&&st.fim.visible&&st.fim.count){F.add(st.fim);if(st.fz)F.add(st.fz)}
   for(const [o] of vis)if(!F.has(o))o.layers.mask=0;const bg=scene.background,cc=renderer.getClearColor(new THREE.Color()).clone(),ca=renderer.getClearAlpha(),sm=renderer.shadowMap.autoUpdate;scene.background=null;renderer.shadowMap.autoUpdate=false;
   const px=[];for(const col of[0x000000,0xffffff]){renderer.setClearColor(col,1);renderer.setRenderTarget(null);renderer.clear();renderer.render(scene,camera);const A=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,A);px.push(A)}
   for(const [o,m] of vis)o.layers.mask=m;scene.background=bg;renderer.setClearColor(cc,ca);renderer.shadowMap.autoUpdate=sm;
   let sT=0,nT=0;for(let y=0;y<H;y+=2)for(let q=0;q<W;q+=2)if(Math.abs(q-cx)<hh&&Math.abs(y-cy)<hh){const i=(y*W+q)*4;sT+=(px[1][i]-px[0][i]+px[1][i+1]-px[0][i+1]+px[1][i+2]-px[0][i+2])/765;nT++}
   out.push({x:+x.toFixed(1),z:+z.toFixed(1),me:nT?sT/nT:1,w:FADE.map(o=>o.ta?o.ta.a.n:'?')})}
  return out};return 0})()`);
for(const sz of[1.5,4]){const o=JSON.parse(await E(`JSON.stringify(__T(${sz},${N},${12345+sz*10}))`)),s=o.map(q=>q.me).sort((a,b)=>a-b);
  ok(o.length>=N*.8&&s[0]>=.6,`${await E(`MAPS['${MAP}'].n`)}, size ${sz}: in ${o.length} places behind a building ${(s.reduce((a,b)=>a+b,0)/s.length*100).toFixed(0)}% of the picture comes through over the player on average, ${(s[0]*100).toFixed(0)}% in the worst`);
  if(process.env.LIST)for(const q of o.sort((a,b)=>a.me-b.me).slice(0,5))console.log('     '+(q.me*100).toFixed(0)+'%',q.x,q.z,q.w.join(', '))}
ok(!er.length,MAP+': no page errors '+er.slice(0,2).join(' | '))}));
console.log(bad?'FAILED '+bad:'ALL PASS');await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('FAIL exception '+String(e.message).slice(0,500));process.exit(1)});
