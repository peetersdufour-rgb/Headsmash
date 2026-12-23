/* Giggler Games: the studio's animated 3D logo, in one function that belongs to no single game (reuse it as it is; see README.md).
   gigglerLogo(THREE, {env, clear}) gives {scene, cam, len, hold, fit(aspect), update(t, idle), dispose()}. Needs three.js r128 or later.
   env: an environment texture for the reflections (optional); clear: true leaves the wall out, for pictures with a transparent
   background. Time runs from 0 to len seconds and matches giggler-signature.mp3: a letter lands on every giggle, the plate on the last.
   At `hold` everything stands still; a game that is still loading can wait there with update(hold, seconds waited). The last moments
   dive into an eye, so the picture ends in plain COLOR.end, ready to cut to whatever comes next. */
function gigglerLogo(THREE,o){
  o=o||{};const PI=Math.PI,TAU=PI*2,R=.14,C={wall0:'#4c1db4',wall1:'#270d74',wall2:'#110539',word:'#fff6ea',face:'#ffbe0a',white:'#ffffff',ink:'#1a0838',plate:'#ff4f8b',mark:'#3fe0e8',end:'#0d0326'},
    LT=[0,1,2,3,4,5,6].map(i=>.22+.095*i),PLATE=1.02,HOLD=1.4,DIVE=1.5,LEN=1.74,S=new THREE.Scene(),G=[],M=[],V=(x,y,z)=>new THREE.Vector3(x,y,z||0),
    clamp=(v,a,b)=>v<a?a:v>b?b:v,ez=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},mix=(a,b,u)=>a+(b-a)*u,lin=c=>new THREE.Color(c).convertSRGBToLinear(),
    mat=(c,r,x)=>{const m=new THREE.MeshStandardMaterial(Object.assign({color:lin(c),roughness:r,metalness:0,envMapIntensity:.5},x||{}));M.push(m);return m},keep=g=>{G.push(g);return g},
    mesh=(g,m,par,x,y,z)=>{const e=new THREE.Mesh(g,m);e.position.set(x||0,y||0,z||0);e.castShadow=true;e.receiveShadow=true;par.add(e);return e};
  if(o.env)S.environment=o.env;
  // ---- shapes: everything is drawn with one round pen
  const ball=(p,r)=>{const g=new THREE.SphereGeometry(r,22,16);g.translate(p.x,p.y,p.z);return g},ring=(x,y,r,t)=>{const g=new THREE.TorusGeometry(r,t,18,60);g.translate(x,y,0);return g},
    pen=(pts,r,n)=>{const v=pts.map(p=>V(p[0],p[1],p[2])),c=v.length===2?new THREE.LineCurve3(v[0],v[1]):new THREE.CatmullRomCurve3(v,false,'centripetal');return [new THREE.TubeGeometry(c,n||(v.length===2?1:34),r,18,false),ball(v[0],r),ball(v[v.length-1],r)]},
    arc=(x,y,r,a,b,n)=>{const p=[];for(let i=0;i<=n;i++){const q=a+(b-a)*i/n;p.push([x+Math.cos(q)*r,y+Math.sin(q)*r])}return p},
    join=L=>{let n=0,k=0;for(const g of L){n+=g.attributes.position.count;k+=g.index.count}const p=new Float32Array(n*3),q=new Float32Array(n*3),I=new(n>65535?Uint32Array:Uint16Array)(k);let a=0,b=0;
      for(const g of L){p.set(g.attributes.position.array,a*3);q.set(g.attributes.normal.array,a*3);const x=g.index.array;for(let i=0;i<x.length;i++)I[b+i]=x[i]+a;a+=g.attributes.position.count;b+=x.length;g.dispose()}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(q,3));g.setIndex(new THREE.BufferAttribute(I,1));return keep(g)};
  // ---- the letters (small letters: 1 high from the line they stand on; the two in the middle are the eyes of a face, their tails its grin)
  const gee=k=>{const A=.36*k,x=A+R,y=A+R,t=2*(A+R)-R;return {w:2*(A+R),x,y,A,L:[ring(x,y,A,R),...pen([[x+A,t],[x+A,y],[x+A,-.04],[x+A*.8,-.34*k],[x+A*.22,-.5*k],[x-A*.42,-.47*k],[x-A*.96,-.24*k]],R,44)]}},
    LET={g:()=>gee(1),G:()=>gee(1.32),i:()=>({w:.36,L:pen([[.18,R],[.18,1-R]],R),dot:[.18,1.33,.2]}),l:()=>({w:.47,L:pen([[R,1.52-R],[R,.8],[R,.42],[R+.035,.22],[R+.19,R]],R)}),
      e:()=>({w:1,L:[...pen([[.15,.5],[.85,.5]],R),...pen(arc(.5,.5,.36,0,TAU*.86,26),R,64)]}),r:()=>({w:.72,L:[...pen([[R,R],[R,1-R]],R),...pen([[R,.5],[R+.08,.73],[R+.24,.86],[R+.44,.82]],R)]})},
    root=new THREE.Group(),word=mat(C.word,.26),face=mat(C.face,.24),letters=[],eyes=[];S.add(root);
  const D=[...'giGGler'].map(c=>Object.assign({c},LET[c]())),GAP=[.09,.09,.03,.1,.07,.05,0],W=D.reduce((s,d,i)=>s+d.w+GAP[i],0);let x0=-W/2;
  D.forEach((d,i)=>{const g=new THREE.Group(),b=new THREE.Group();g.position.x=x0+d.w/2;x0+=d.w+GAP[i];const geo=join(d.L);geo.translate(-d.w/2,0,0);g.add(b);mesh(geo,d.A&&d.c==='G'?face:word,b);let dot=null;
    if(d.dot)dot=mesh(keep(new THREE.SphereGeometry(d.dot[2],26,20)),mat(C.plate,.24),b,d.dot[0]-d.w/2,d.dot[1],0);
    if(d.c==='G'){const e=new THREE.Group(),r=d.A-R*.35;e.position.set(d.x-d.w/2,d.y,0);const sq=new THREE.Group();sq.scale.z=.5;e.add(sq);mesh(keep(new THREE.SphereGeometry(r,36,26)),mat(C.white,.18),sq).castShadow=false;
      const lid=mesh(keep(new THREE.SphereGeometry(r*1.05,36,14,0,TAU,0,PI/2)),mat(C.face,.3,{side:THREE.DoubleSide}),sq),pu=new THREE.Group();lid.castShadow=false;e.add(pu);
      const ink=new THREE.MeshBasicMaterial({color:lin(C.ink)});M.push(ink);const p=mesh(keep(new THREE.SphereGeometry(r*.56,30,22)),ink,pu);p.scale.z=.42;p.castShadow=p.receiveShadow=false;
      const gl=new THREE.MeshBasicMaterial({color:0xffffff});M.push(gl);const q=mesh(keep(new THREE.SphereGeometry(r*.17,14,10)),gl,pu,-r*.2,r*.22,r*.2);q.castShadow=q.receiveShadow=false;b.add(e);eyes.push({e,lid,pu,r,ink,gl:q})}
    root.add(g);letters.push({g,b,dot,dy:d.dot?d.dot[1]:0,w:d.w})});
  // ---- GAMES on its plate
  const plate=new THREE.Group(),pw=3.05,ph=.74,sh=new THREE.Shape(),k0=ph/2;sh.moveTo(-pw/2+k0,-k0);sh.lineTo(pw/2-k0,-k0);sh.absarc(pw/2-k0,0,k0,-PI/2,PI/2,false);sh.lineTo(-pw/2+k0,k0);sh.absarc(-pw/2+k0,0,k0,PI/2,PI*1.5,false);
  const pg=keep(new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:true,bevelThickness:.09,bevelSize:.09,bevelOffset:-.09,bevelSegments:5,curveSegments:22}));pg.translate(0,0,-.1);mesh(pg,mat(C.plate,.28),plate);
  const T=.055,H=.36,U=(w,l)=>l.map(p=>[p[0]*w,p[1]*H]),GL={G:[.31,[[[.94,.8],[.62,1],[.22,.88],[.02,.5],[.22,.12],[.6,0],[.93,.16],[.97,.46]],[[.97,.46],[.6,.46]]]],A:[.33,[[[0,0],[.5,1]],[[.5,1],[1,0]],[[.2,.34],[.8,.34]]]],
    M:[.36,[[[0,0],[.06,1]],[[.06,1],[.5,.32]],[[.5,.32],[.94,1]],[[.94,1],[1,0]]]],E:[.25,[[[0,0],[0,1]],[[0,1],[1,1]],[[0,.51],[.84,.51]],[[0,0],[1,0]]]],S:[.27,[[[.94,.84],[.52,1],[.08,.82],[.2,.58],[.6,.46],[.94,.26],[.74,.03],[.42,-.01],[.03,.17]]]]},
    ws=[...'GAMES'],gs=.2;let gx=-(ws.reduce((s,c)=>s+GL[c][0]+gs,-gs))/2;const parts=[];for(const c of ws){const [w,L]=GL[c];for(const l of L)for(const g of pen(U(w,l),T)){g.translate(gx,-H/2,.13);parts.push(g)}gx+=w+gs}
  mesh(join(parts),mat(C.white,.3),plate).castShadow=false;plate.position.set(0,-1.36,.08);root.add(plate);
  // ---- little marks of laughter over the face
  const marks=[],mm=mat(C.mark,.3),fx=(letters[2].g.position.x+letters[3].g.position.x)/2;for(const [a,l] of[[.86,.2],[1.2,.27],[PI/2,.32],[PI-1.2,.27],[PI-.86,.2]]){const g=mesh(join(pen([[0,0],[l,0]],.065)),mm,root);g.userData={x:fx+Math.cos(a)*.95,y:.62+Math.sin(a)*.95,a,d:.1};marks.push(g)}
  // ---- the wall and the light
  if(!o.clear){const wg=keep(new THREE.PlaneGeometry(60,60,40,40)),P=wg.attributes.position,q=new Float32Array(P.count*3),a=lin(C.wall0),b=lin(C.wall1),c=lin(C.wall2),t=new THREE.Color();
    for(let i=0;i<P.count;i++){const d=Math.hypot(P.getX(i),P.getY(i)*.8);t.copy(a).lerp(b,ez(d/6.5)).lerp(c,ez((d-5)/9));q.set([t.r,t.g,t.b],i*3)}wg.setAttribute('color',new THREE.BufferAttribute(q,3));
    const w=mesh(wg,mat('#ffffff',.85,{vertexColors:true,envMapIntensity:.25}),S,0,0,-.62);w.castShadow=false}
  S.add(new THREE.HemisphereLight(0xfff4ff,0x5a24c8,.3));const key=new THREE.DirectionalLight(0xfff0da,1.75);key.position.set(-4.5,7,9);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=7;key.shadow.bias=-.0006;key.shadow.normalBias=.03;
  const sc=key.shadow.camera;sc.left=-5.4;sc.right=5.4;sc.top=4;sc.bottom=-4;sc.near=1;sc.far=26;S.add(key,key.target);const rim=new THREE.DirectionalLight(0xff8ade,.6);rim.position.set(7,2,3);S.add(rim);const cool=new THREE.DirectionalLight(0x58c8ff,.4);cool.position.set(-7,-3,2);S.add(cool);
  const cam=new THREE.PerspectiveCamera(26,1,.01,80),CY=-.14,at=V(),eye=eyes[1],E=V();let dist=20;
  const fit=a=>{cam.aspect=a;dist=Math.max((W+.75)/(2*Math.tan(cam.fov*PI/360)*a),9.5);cam.updateProjectionMatrix()};fit(.56);
  const ring1=(t,k,w)=>t<0?0:Math.exp(-k*t)*Math.cos(w*t);
  function update(t,idle){idle=idle||0;
    letters.forEach((l,i)=>{const u=t-LT[i],f=u/.17+1;l.g.visible=f>0;if(f<=0)return;const s=ring1(u,9,25),g=ring1(t-PLATE-.012*Math.abs(i-3),8,24);l.b.position.y=u<0?3.4*(1-f*f):0;
      l.b.scale.set(1+.24*s+.05*g,u<0?1.12:1-.36*s-.09*g,1+.2*s);l.b.rotation.z=(i%2?1:-1)*(.13*ring1(u,7,15)+.05*g+(idle?.035*Math.sin(idle*9+i*.9)*Math.exp(-((idle%1.7)*3)):0));
      if(l.dot){const v=u-.02,b=v<0?1:Math.abs(Math.cos(v*11))*Math.exp(-v*6);l.dot.position.y=l.dy+b*.55+(idle?.12*Math.abs(Math.sin(idle*5.5))*Math.exp(-(idle%1.7)*2.6):0)}});
    // the eyes: shut until the word stands, a look to each side, a wink
    const bl=idle?Math.max(0,1-Math.abs((idle%1.7)-1.2)/.09):0,op=ez((t-.8)/.09),wk=Math.max(0,1-Math.abs(t-1.29)/.1);
    eyes.forEach((e,i)=>{const sh=Math.max(1-op,i?0:ez(wk*1.6),ez(bl));e.lid.rotation.x=mix(-1.02,PI/2,sh);let lx=0,ly=0;const L=(a,b,x,y)=>{const k=ez((t-a)/.05)*(1-ez((t-b)/.05));lx+=x*k;ly+=y*k};L(.9,1.02,-.3,.12);L(1.06,1.2,.3,.1);if(idle){lx=.28*Math.sin(idle*2.3);ly=.1*Math.cos(idle*1.7)}
      const r=e.r;e.pu.position.set(lx*r,ly*r,Math.sqrt(Math.max(.05,1-lx*lx-ly*ly))*r*.5-r*.1);e.pu.visible=sh<.7});
    const u=t-PLATE,p=u/.09+1;plate.visible=p>0;const ps=u<0?clamp(p,0,1)*1.12:1+.17*ring1(u,8,24);plate.scale.set(ps,u<0?ps:1-.2*ring1(u,8,24),1);plate.position.y=-1.36-(u<0?0:.1*ring1(u,7,22));plate.rotation.z=.03*ring1(u,5,30);
    root.scale.setScalar(1+.045*ring1(u,7,24));root.position.y=.05*ring1(u,6,27);
    for(const m of marks){const q=m.userData,v=clamp(u/.32,0,1),s=u<0||v>=1?0:Math.sin(Math.min(1,v*1.25)*PI)*.9+.1;m.visible=s>0;const d=q.d+.34*(1-Math.pow(1-v,3));m.position.set(q.x+Math.cos(q.a)*d,q.y+Math.sin(q.a)*d,.1);m.rotation.z=q.a;m.scale.setScalar(Math.max(.01,s))}
    // the camera: a slow push, then into the right eye
    const k=clamp((t-DIVE)/(LEN-DIVE),0,1),z=dist*(1.035-.035*ez(t/1.2));at.set(0,CY,0);cam.position.set(0,CY,z);cam.fov=26;if(k>0){eye.pu.getWorldPosition(E);const a=Math.pow(k,1.5);at.lerp(E,Math.min(1,a*1.5));cam.position.set(mix(0,E.x,Math.min(1,a*1.35)),mix(CY,E.y,Math.min(1,a*1.35)),mix(z,E.z+eye.r*.34,a));eye.gl.visible=k<.8;eye.ink.color.copy(lin(C.ink)).lerp(lin(C.end),k)}
    cam.lookAt(at.x,at.y,Math.min(0,at.z));cam.updateMatrixWorld()}
  update(0);
  return {scene:S,cam,fit,update,len:LEN,hold:HOLD,COLOR:C,size:[W,3.2],dispose(){for(const g of G)g.dispose();for(const m of M)m.dispose();if(key.shadow.map)key.shadow.map.dispose()}}}
