/* Head Smash picture studio: photographs the game's own 3D models with real soft light (many light positions added up) and writes
   small pictures with a clear background. It runs the game page in headless Chromium, so every model is exactly the one in the game.
     node tools/studio/studio.js icons all out/          every interface icon (icons.js)
     node tools/studio/studio.js icons i-coin,i-gear out/ --n 16      a quick look at some
     node tools/studio/studio.js items all out/          card pictures: characters, accessories, trails, emotes ... (items.js)
     node tools/studio/studio.js rooms locker,shop out/ --size 1280 --n 48     the rooms behind the 3D stage (rooms.js; finish with room.py)
     node tools/studio/studio.js cover all out/ --size 1332 --n 48 --lanes 2     the app icon's layers (cover.js; finish with tools/app_icon.py)
   Options: --size 144 (final pixels), --n 72 (light positions), --lanes 3, --base http://localhost:8765/index.html
   The page must be served with the test hook (tests/sync.sh). Not part of the game. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const A=process.argv.slice(2),opt=(k,d)=>{const i=A.indexOf('--'+k);if(i<0)return d;const v=A[i+1];A.splice(i,2);return v};
const SIZE=+opt('size',144),N=+opt('n',72),LANES=+opt('lanes',3),BASE=opt('base','http://localhost:8765/index.html');
const [kind='icons',which='all',out='out']=A;fs.mkdirSync(out,{recursive:true});
const src=f=>fs.readFileSync(path.join(__dirname,f),'utf8');

// runs inside the page
const STUDIO=`(()=>{
window.__RW=${SIZE};renderer.shadowMap.type=THREE.BasicShadowMap;   // every pass has its own light position: the passes together make the soft shadow, and the shifts below smooth the edges
const S=new THREE.Scene(),RES=${SIZE},SM=${+opt('shadow',768)},ST={};
// what shiny surfaces mirror: a big softbox high on the left, a strip on the right, a bright horizon and a violet floor
const env=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);for(const [a,b] of [[0,'#7f8fe0'],[.3,'#b9c8ff'],[.47,'#eef2ff'],[.53,'#a48fd6'],[.75,'#5b4a9e'],[1,'#3b2f74']])g.addColorStop(a,b);x.fillStyle=g;x.fillRect(0,0,512,256);
  const es=new THREE.Scene(),t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;es.add(new THREE.Mesh(new THREE.SphereGeometry(50,48,24),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide})));
  const box=(w,h,p,k,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c||'#ffffff').multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);es.add(m)};
  box(17,11,[-15,19,17],9);box(5,20,[24,7,9],5,'#ffeeda');box(22,5,[2,28,-8],6,'#e6ecff');box(9,9,[-24,2,-6],3,'#a9d4ff');box(8,5,[9,-14,18],1.4,'#ffd0f0');
  const pm=new THREE.PMREMGenerator(renderer),r=pm.fromScene(es,.012).texture;pm.dispose();return r})();
const key=new THREE.DirectionalLight(0xfff4e6,1.18),dome=new THREE.DirectionalLight(0xffffff,1.6),fill=new THREE.DirectionalLight(0xffffff,.0);
for(const l of [key,dome]){l.castShadow=true;l.shadow.mapSize.set(SM,SM);l.shadow.radius=2.2;l.shadow.bias=-.0006;l.shadow.normalBias=.012;const c=l.shadow.camera;c.left=c.bottom=-1.9;c.right=c.top=1.9;c.near=1;c.far=16;S.add(l);S.add(l.target)}
// paint: the colour stays rich (little of the sky's own light, shadows from every side), gloss from the softboxes, metal mirrors the studio
const tweak=(mt,rme)=>{mt.envMap=env;const old=mt.onBeforeCompile;mt.onBeforeCompile=(sh,r)=>{if(rme){sh.vertexShader='attribute vec3 rme;\\nvarying vec3 vRme;\\n'+sh.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\\nvRme=rme;');
    sh.fragmentShader='varying vec3 vRme;\\n'+sh.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\\nroughnessFactor=vRme.x;').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\\nmetalnessFactor=vRme.y;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\\ntotalEmissiveRadiance+=vColor*vRme.z*.5;diffuseColor.rgb*=1.-.5*vRme.z;')}
  else if(old)old(sh,r);
  sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>\\n{float dv=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,vDirectionalShadowCoord[1]);float me='+(rme?'vRme.y':'metalnessFactor')+';iblIrradiance*=mix(.05,.9,me);radiance*=mix(.35,1.,dv)*mix(.4,1.75,me);\\n#ifdef CLEARCOAT\\nclearcoatRadiance*=mix(.25,1.,dv)*.72;\\n#endif\\n}');
  sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\\n{vec3 Vd=normalize(vViewPosition);float fr=pow(1.-clamp(abs(dot(normal,Vd)),0.,1.),2.6);gl_FragColor.rgb+=fr*(diffuseColor.rgb*.5+.03)*gl_FragColor.a;}')};
  mt.customProgramCacheKey=()=>'studio'+(rme?1:0)+(mt.userData.fin||'')+mt.type;mt.needsUpdate=true;return mt};
ST.paint=tweak(new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.5,metalness:0,clearcoat:.55,clearcoatRoughness:.12,envMapIntensity:1}),true);
const RT=new THREE.WebGLRenderTarget(RES,RES,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});RT.texture.encoding=THREE.LinearEncoding;
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};
const cam=new THREE.PerspectiveCamera(18,1,.1,60),v3=new THREE.Vector3();
// aim: yaw/pitch of the camera, then the picture is cropped to the object (projected points), so everything fills its cell the same
ST.aim=(g,yaw,pitch,fillK)=>{const D=8;cam.position.set(Math.sin(yaw)*Math.cos(pitch)*D,Math.sin(pitch)*D,Math.cos(yaw)*Math.cos(pitch)*D);cam.lookAt(0,0,0);cam.clearViewOffset();cam.updateMatrixWorld(true);cam.updateProjectionMatrix();g.updateMatrixWorld(true);
  let x0=9,x1=-9,y0=9,y1=-9;g.traverse(m=>{if(!m.isMesh||m.layers.mask!==1||m.userData.ground)return;const p=m.geometry.attributes.position,st=Math.max(1,Math.floor(p.count/9000));for(let i=0;i<p.count;i+=st){v3.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld).project(cam);if(v3.x<x0)x0=v3.x;if(v3.x>x1)x1=v3.x;if(v3.y<y0)y0=v3.y;if(v3.y>y1)y1=v3.y}});
  const w=x1-x0,h=y1-y0,s=Math.max(w,h,Math.sqrt(w*h)*1.12)/(2*(fillK||.9)),full=RES/s;ST.view=[full,(full/2)*(1+(x0+x1)/2)-RES/2,(full/2)*(1-(y0+y1)/2)-RES/2];ST.box=[x0,x1,y0,y1]};
ST.shoot=(g,n,o)=>{o=o||{};S.add(g);const acc=new Float32Array(RES*RES*4),px=new Float32Array(RES*RES*4),q=cam.quaternion,R=(x,y,z)=>v3.set(x,y,z).applyQuaternion(q);
  const sv=[renderer.toneMapping,renderer.outputEncoding,renderer.shadowMap.autoUpdate,renderer.shadowMap.type,renderer.getScissorTest()];renderer.toneMapping=THREE.NoToneMapping;renderer.shadowMap.autoUpdate=true;renderer.setScissorTest(false);const cc=renderer.getClearColor(new THREE.Color()),ca=renderer.getClearAlpha();
  S.background=null;S.environment=null;renderer.setRenderTarget(RT);renderer.setClearColor(0,0);
  for(let i=0;i<n;i++){const a=hal(i+1,2),b=hal(i+1,3),c=hal(i+1,5),d=hal(i+1,7);
    // key: an area light up on the left, 1.5 wide
    let p=R(-3.3+(a-.5)*3,4.7+(b-.5)*3,5.2);key.position.copy(p);
    // dome: every direction above the floor plus some light from below, tinted like the sky / the floor
    const z=-.42+1.42*c,r=Math.sqrt(1-z*z),f=d*TAU;p=v3.set(Math.cos(f)*r,z,Math.sin(f)*r);const up=clamp(z,-1,1),front=.5+.5*clamp(p.dot(cam.position)/8,-1,1);dome.position.set(p.x*7,p.y*7,p.z*7);dome.color.set(up>0?'#e4eaff':'#c9a2ff');dome.intensity=(up>0?1.12:.62)*(.7+.6*front);
    const [full,ox,oy]=ST.view,j=hal(i+1,11),k=hal(i+1,13);cam.setViewOffset(full,full,ox+(j-.5)*1.25,oy+(k-.5)*1.25,RES,RES);
    renderer.clear();renderer.render(S,cam);renderer.readRenderTargetPixels(RT,0,0,RES,RES,px);for(let e=0;e<px.length;e++)acc[e]+=px[e]}
  renderer.setRenderTarget(null);renderer.toneMapping=sv[0];renderer.shadowMap.autoUpdate=sv[2];renderer.setScissorTest(sv[4]);renderer.setClearColor(cc,ca);S.remove(g);
  // develop: exposure, a soft shoulder on the strongest channel (colours keep their hue), a touch more saturation
  const c=document.createElement('canvas');c.width=c.height=RES;const x=c.getContext('2d'),id=x.createImageData(RES,RES),D=id.data,ex=o.ex||1.08;
  for(let y=0;y<RES;y++)for(let X=0;X<RES;X++){const s=((RES-1-y)*RES+X)*4,t=(y*RES+X)*4,al=acc[s+3]/n;if(al<=.002){D[t+3]=0;continue}let r=acc[s]/n/al*ex,g2=acc[s+1]/n/al*ex,b=acc[s+2]/n/al*ex;const l=r*.25+g2*.62+b*.13,sa=1.1;r=Math.max(0,l+(r-l)*sa);g2=Math.max(0,l+(g2-l)*sa);b=Math.max(0,l+(b-l)*sa);
    const m=Math.max(r,g2,b),K=.62;if(m>K){const m2=K+(1-K)*(1-Math.exp(-(m-K)/(1-K)*.85)),w=clamp((m-1.45)/2.6,0,1)*.8;r=r/m*m2;g2=g2/m*m2;b=b/m*m2;r+=(m2-r)*w;g2+=(m2-g2)*w;b+=(m2-b)*w}
    const e=u=>255*(u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055);D[t]=e(r);D[t+1]=e(g2);D[t+2]=e(b);D[t+3]=Math.min(1,al)*255}
  x.putImageData(id,0,0);return c.toDataURL('image/png')};
// merge the P() parts of a model into one mesh with the studio paint (figures and other meshes stay as they are)
ST.model=f=>{const g=new THREE.Group(),low=LOWP;LOWP=false;try{f(g)}finally{LOWP=low}const w=new THREE.Group(),p=collect(g,false).parts[0];if(p){const m=new THREE.Mesh(p.geo,ST.paint);m.castShadow=m.receiveShadow=true;w.add(m)}
  g.updateMatrixWorld(true);const fg=[];g.traverse(m=>{if(m.isMesh&&!(m.material.userData&&m.material.userData.lin))fg.push(m)});for(const m of fg){const q=new THREE.Mesh(m.geometry,ST.wear(m.material));q.matrixAutoUpdate=false;q.matrix.copy(m.matrixWorld);q.castShadow=!m.material.transparent;q.receiveShadow=true;w.add(q)}return w};
const WM=new Map();ST.wear=mt=>{if(WM.has(mt))return WM.get(mt);let q;if(mt===accMat())q=ST.paint;else{q=mt.clone();if(mt.onBeforeCompile)q.onBeforeCompile=mt.onBeforeCompile;q.userData=Object.assign({},mt.userData,{fin:mt.uuid});if(q.isMeshStandardMaterial){q.envMapIntensity=mt.envMapIntensity*(mt.transparent?1:1.25);tweak(q,false)}}WM.set(mt,q);return q};

/* ---- rooms: a large scene from the stage's own camera. Two shadowed lights per pass (a ceiling softbox and the open front as a dome), plus the room's own lamps ---- */
ST.room=(id,W,n)=>{const {SETC,RM,RL}=window.__RM,H=Math.round(W*SETC.ty/SETC.tx),R=new THREE.Scene(),w=new THREE.Group(),g=new THREE.Group(),f=new THREE.Group(),low=LOWP;R.add(w);LOWP=false;try{RM[id](g,f)}finally{LOWP=low}
  g.traverse(m=>{if(m.isMesh&&m.geometry.attributes.position.array.some(Number.isNaN))console.error('NaN in',m.geometry.type,m.material.userData.hex)});
  const mt=tweak(new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.5,metalness:0,clearcoat:.3,clearcoatRoughness:.2,envMapIntensity:.8}),true);mt.customProgramCacheKey=()=>'studioRoom';
  const mk=q=>{const m=new THREE.Mesh(collect(q,false).parts[0].geo,mt);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;w.add(m);return m},room=mk(g),floor=mk(f);console.log('room '+id+': '+(room.geometry.index.count/3|0)+' triangles');
  const k=new THREE.DirectionalLight(0xfff2e2,1.15),d=new THREE.DirectionalLight(0xffffff,.95);for(const l of[k,d]){l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.bias=-.0012;l.shadow.normalBias=.03;const c=l.shadow.camera;c.left=c.bottom=-8.5;c.right=c.top=8.5;c.near=1;c.far=40;l.target.position.set(0,1.4,-3);w.add(l);w.add(l.target)}
  for(const [c,i,x,y,z,r] of RL[id]){const q=new THREE.PointLight(new THREE.Color(c).convertSRGBToLinear(),i,r,1.6);q.position.set(x,y,z);w.add(q)}
  const c=new THREE.PerspectiveCamera(2*Math.atan(SETC.ty)*180/Math.PI,SETC.tx/SETC.ty,.5,60);c.position.set(0,SETC.y+SETC.D*Math.sin(SETC.p),SETC.D*Math.cos(SETC.p));c.lookAt(0,SETC.y,0);c.updateMatrixWorld(true);
  const rt=new THREE.WebGLRenderTarget(W,H,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});rt.texture.encoding=THREE.LinearEncoding;const px=new Float32Array(W*H*4);
  renderer.toneMapping=THREE.NoToneMapping;renderer.shadowMap.autoUpdate=true;renderer.setScissorTest(false);renderer.setRenderTarget(rt);renderer.setClearColor(0,1);
  const add=(acc,i)=>{c.setViewOffset(W,H,(hal(i+1,11)-.5)*1.3,(hal(i+1,13)-.5)*1.3,W,H);renderer.clear();renderer.render(R,c);renderer.readRenderTargetPixels(rt,0,0,W,H,px);for(let j=0;j<px.length;j++)acc[j]+=px[j]};
  const lit=(m)=>{const acc=new Float32Array(W*H*4);for(let i=0;i<m;i++){const a=hal(i+1,2),b=hal(i+1,3),e=hal(i+1,5),q0=hal(i+1,7);k.position.set(-3.5+(a-.5)*7,9+(b-.5)*1.5,4+(e-.5)*5);
    const z=.08+.92*q0,r=Math.sqrt(1-z*z),q=hal(i+1,17)*TAU;let x=Math.cos(q)*r,zz=Math.sin(q)*r;if(zz<-.25)zz=-zz;d.position.set(x*16,1.4+z*16,-3+zz*16);d.color.set(z>.55?'#e2e8ff':'#cdb8ff');add(acc,i)}for(let j=0;j<acc.length;j++)acc[j]/=m;return acc};
  // three pictures under each other: the room, the same room mirrored in the floor (seen through it), and where the floor is
  const A=lit(n);floor.visible=false;w.scale.y=-1;w.position.y=2*window.__RM.FL;const B=lit(Math.max(6,n>>2));w.scale.y=1;w.position.y=0;floor.visible=true;room.material=new THREE.MeshBasicMaterial({color:0});floor.material=new THREE.MeshBasicMaterial({color:0xffffff});const C=new Float32Array(W*H*4);for(let i=0;i<8;i++)add(C,i);for(let j=0;j<C.length;j++)C[j]/=8;
  renderer.setRenderTarget(null);const cv2=document.createElement('canvas');cv2.width=W;cv2.height=H*3;const x=cv2.getContext('2d'),im=x.createImageData(W,H*3),D=im.data,e=u=>255*(u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055);
  [A,B,C].forEach((acc,p)=>{for(let y=0;y<H;y++)for(let X=0;X<W;X++){const s=((H-1-y)*W+X)*4,t=((y+p*H)*W+X)*4;let r=acc[s],g2=acc[s+1],b=acc[s+2];const m=Math.max(r,g2,b),K=.6;if(p<2&&m>K){const m2=K+(1-K)*(1-Math.exp(-(m-K)/(1-K)*.8)),q=clamp((m-1.2)/2,0,1)*.6;r=r/m*m2;g2=g2/m*m2;b=b/m*m2;r+=(m2-r)*q;g2+=(m2-g2)*q;b+=(m2-b)*q}D[t]=e(r);D[t+1]=e(g2);D[t+2]=e(b);D[t+3]=255}});
  x.putImageData(im,0,0);return cv2.toDataURL('image/png')};
ST.tweak=tweak;ST.S=S;ST.cam=cam;ST.env=env;window.__ST=ST;return true})()`;

(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const open=async()=>{const p=await b.newPage({viewport:{width:420,height:420}});if(kind==='cover')await p.route('**/chars/robot.f.bin.gz*',r=>r.fulfill({body:fs.readFileSync(path.join(__dirname,'../characters/pack/robogrin.f.bin.gz')),contentType:'application/gzip'}));p.on('pageerror',e=>console.log('PAGE ERROR',String(e).slice(0,400)));p.on('console',m=>{if(m.type()==='error')console.log('console',m.text().slice(0,600))});
    await p.addInitScript(()=>{localStorage.clear();localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-save',JSON.stringify({v:7,tut:1,cbt:1,coins:0,owned:['robot'],skin:'robot',map:'city',maps:['city']}))});
    await p.goto(BASE);await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:180000});
    await p.evaluate(()=>__ev('paused=true;pauseDraw=0;0'));   // the game stands still while the studio works
    await p.evaluate(s=>__ev(s),STUDIO);return p};
  const run=async(pick,body)=>{let k=0,jobs=null,ms=0;const t0=Date.now();await Promise.all([...Array(LANES)].map(async()=>{const p=await open(),ids=await p.evaluate(c=>__ev(c),body.setup);if(!jobs)jobs=pick(ids);while(k<jobs.length){const id=jobs[k++],t1=Date.now();try{const u=await p.evaluate(body.shot,[id,N]);fs.writeFileSync(path.join(out,body.file(id)+'.png'),Buffer.from(u.split(',')[1],'base64'))}catch(e){console.log('FAILED',id,String(e).slice(0,500))}ms+=Date.now()-t1}await p.close()}));console.log(jobs.length+' pictures in '+((Date.now()-t0)/1000).toFixed(1)+' s, '+(ms/jobs.length/1000).toFixed(2)+' s each')};
  if(kind==='icons'){const code='(()=>{'+src('icons.js')+'\nwindow.__IC=IC;window.__ICV=ICV;return Object.keys(IC)})()';
    await run(ids=>which==='all'?ids:which.split(','),{setup:code,shot:([id,n])=>{window.__a=[id,n];return __ev('(()=>{const [id,n]=__a,V=__ICV[id]||[],g=__ST.model(q=>__IC[id](q));__ST.aim(g,V[0]==null?.3:V[0],V[1]==null?.18:V[1],V[2]);return __ST.shoot(g,n)})()')},file:id=>id})}
  else if(kind==='rooms')await run(()=>which==='all'?['locker','shop']:which.split(','),{setup:'window.__RM=(()=>{'+src('rooms.js')+'\nreturn {SETC,RM,RL,FL}})();0',shot:([id,n])=>{window.__a=[id,n];return __ev('__ST.room(__a[0],__RW,__a[1])')},file:id=>'room_'+id});
  else if(kind==='cover'){const code='(()=>{'+src('icons.js')+'\nconst ST=window.__ST;'+src('items.js')+'\n'+src('cover.js')+'\nwindow.__CV=CV;window.__FIGS=()=>FULL.every(k=>FIGC[k]);return Object.keys(CV.L)})()';
    await run(ids=>which==='all'?ids:which.split(','),{setup:code,shot:async([id,n])=>{window.__a=[id,n];for(let i=0;i<900&&!__ev('__FIGS()');i++)await new Promise(r=>setTimeout(r,100));await __ev("new Promise(r=>subEnsure('city',MODES.solo,r,r,[]))");return __ev('__CV.snap(__a[0],__a[1],__RW)')},file:id=>'cover_'+id})}
  else{const code='(()=>{'+src('icons.js')+'\nconst ST=window.__ST;'+src('items.js')+'\nwindow.__IT=IT;return IT.list()})()';await run(ids=>which==='all'?ids:ids.filter(i=>which.split(',').some(w=>i===w||i.startsWith(w+':'))),{setup:code,shot:([id,n])=>{window.__a=[id,n];return __ev('__IT.shot(__a[0],__a[1])')},file:id=>id.replace(/:/g,'__')})}
  await b.close()})();
