// pictures of the Giggler Games logo, straight from brand/giggler-logo.js. Usage: node brand.js <three.js file> <out.png> strip|logo|dark|icon [width] [height]
// strip: the animation at sixteen moments (to check it); logo: at rest on a transparent background; dark: on the studio's purple; icon: the face alone
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,three,out,kind='logo',W0,H0]=process.argv,W=+(W0||(kind==='strip'?195:kind==='icon'?1024:2400)),H=+(H0||(kind==='strip'?422:kind==='icon'?1024:1500));
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',String(e.stack||e).slice(0,500)));
  await p.setContent('<body style="margin:0"></body>');await p.addScriptTag({content:fs.readFileSync(three,'utf8')});await p.addScriptTag({content:fs.readFileSync(path.join(__dirname,'../../brand/giggler-logo.js'),'utf8')});
  const url=await p.evaluate(({kind,W,H})=>{const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H,false);r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.LinearToneMapping;r.toneMappingExposure=.8;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
    // a soft studio light for the reflections
    const c=document.createElement('canvas');c.width=8;c.height=256;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);for(const [a,k] of[[0,'#ffffff'],[.3,'#f3e9ff'],[.5,'#b79cf0'],[.75,'#5b34b8'],[1,'#2b1166']])g.addColorStop(a,k);x.fillStyle=g;x.fillRect(0,0,8,256);
    const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.encoding=THREE.sRGBEncoding;const pm=new THREE.PMREMGenerator(r),env=pm.fromEquirectangular(t).texture;
    const L=gigglerLogo(THREE,{env,clear:kind==='logo'||kind==='icon'});
    if(kind==='strip'){const N=16,o=document.createElement('canvas');o.width=W*8;o.height=H*2;const k=o.getContext('2d');L.fit(W/H);for(let i=0;i<N;i++){const q=.2+i*(L.len-.2)/(N-1);L.update(q);r.render(L.scene,L.cam);k.drawImage(r.domElement,(i%8)*W,(i>>3)*H);k.fillStyle='#fff';k.font='12px sans-serif';k.fillText(q.toFixed(2),(i%8)*W+6,(i>>3)*H+16)}return o.toDataURL('image/png')}
    L.fit(W/H);L.update(L.hold);if(kind==='icon'){L.scene.children[0].children.forEach((g,i)=>{if(i!==2&&i!==3)g.visible=false});const a=L.scene.children[0].children[2].position.x,z=L.scene.children[0].children[3].position.x;L.cam.position.set((a+z)/2,.32,8.4);L.cam.lookAt((a+z)/2,.32,0)}
    r.render(L.scene,L.cam);return r.domElement.toDataURL('image/png')},{kind,W,H});
  fs.writeFileSync(out,Buffer.from(url.split(',')[1],'base64'));await b.close()})().catch(e=>{console.log('CRASH',String(e.stack||e).slice(0,500));process.exit(1)});
