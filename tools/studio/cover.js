/* The app icon's picture: a giant Robo-Bonk leaning over the towers of the Suburban City. Runs inside the game page after icons.js and
   items.js (it uses their helpers). Layers, each a square picture: clouds, back (towers far away), hero, city (the front
   rows, streets, water).
   The view is wider than the icon (WIDE times), so Android's version, which gets cropped to a circle, has scenery all around.
   tools/app_icon.py puts the layers together, paints the sky and writes the icon files. */
const CV=(()=>{
  let sd=7;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*rn();
  const WIDE=1.3,CZ=5.4,HALF=Math.tan(20*PI/180),C=new THREE.PerspectiveCamera(2*Math.atan(HALF*WIDE)*180/PI,1,.1,60);C.position.set(0,0,CZ);C.lookAt(0,0,0);C.updateMatrixWorld(true);
  // at: a point given in icon coordinates (-1..1 across the icon) at a depth z
  const at=(u,v,z)=>[u*HALF*(CZ-z),v*HALF*(CZ-z),z];
  // the visor's screen with a face of its own: fierce eyes and a cocky grin, drawn, glowing
  const face=()=>{const W=1520,H=1040,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),X=u=>(u+.76)/1.52*W,Y=v=>(.42-v)/1.04*H,K=W/1.52;x.fillStyle='#000';x.fillRect(0,0,W,H);
    const EY={'-1':{x:-.325,y:.03,rx:.205,ry:.262,in:-.005,out:.375},'1':{x:.325,y:.015,rx:.205,ry:.25,in:-.03,out:.27}};
    const eye=s=>{const e=EY[s];x.beginPath();x.moveTo(X(s*.03),Y(e.in-.05));x.lineTo(X(s*.72),Y(e.out+.07));x.lineTo(X(s*.72),Y(-.6));x.lineTo(X(s*.03),Y(-.6));x.closePath();x.clip();x.beginPath();x.ellipse(X(e.x),Y(e.y),e.rx*K,e.ry*K,0,0,TAU)};
    const cheek=s=>{const e=EY[s];x.beginPath();x.ellipse(X(e.x+s*.02),Y(e.y-.42),.33*K,.235*K,0,0,TAU)};
    const mouth=()=>{x.beginPath();x.moveTo(X(-.31),Y(-.285));x.quadraticCurveTo(X(.06),Y(-.37),X(.43),Y(-.19));x.quadraticCurveTo(X(.4),Y(-.53),X(.07),Y(-.54));x.quadraticCurveTo(X(-.22),Y(-.53),X(-.31),Y(-.285));x.closePath()};
    const F=['#ff5a00','#ffa012','#fffef4','#fff3bd','#ffc233'];
    for(const [bl,al,col] of [[70,.8,F[0]],[26,1,F[1]],[0,1,null]]){x.save();x.globalAlpha=al;if(bl)x.filter='blur('+bl+'px)';
      for(const s of[-1,1]){x.save();eye(s);const e=EY[s];if(col)x.fillStyle=col;else{const g=x.createRadialGradient(X(e.x),Y(e.y+.03),10,X(e.x),Y(e.y),e.ry*K*1.05);g.addColorStop(0,F[2]);g.addColorStop(.62,F[3]);g.addColorStop(1,F[4]);x.fillStyle=g}x.fill();if(!col){x.fillStyle='#000';cheek(s);x.fill()}x.restore()}
      mouth();if(col)x.fillStyle=col;else{const g=x.createLinearGradient(0,Y(-.22),0,Y(-.54));g.addColorStop(0,'#ffffff');g.addColorStop(1,F[3]);x.fillStyle=g}x.fill();x.restore()}
    x.save();mouth();x.clip();x.strokeStyle='#170a02';x.lineWidth=14;for(const u of[-.17,-.03,.11,.25,.36]){x.beginPath();x.moveTo(X(u),Y(-.15));x.lineTo(X(u*.9+.006),Y(-.6));x.stroke()}x.beginPath();x.moveTo(X(-.36),Y(-.355));x.quadraticCurveTo(X(.06),Y(-.5),X(.46),Y(-.285));x.lineWidth=13;x.stroke();x.restore();
    const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t};
  const screen=()=>{const A=1.146,B=1.046,Q=1.106,w=.735,h=.495,r=.31,N=96,M=40,ps=[],uv=[],id=[],edge=t=>{let lo=0,hi=1.2;const c=Math.cos(t),s=Math.sin(t);for(let i=0;i<26;i++){const m=(lo+hi)/2,qx=Math.abs(c*m)-w+r,qy=Math.abs(s*m)-h+r,d=Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-r;if(d<0)lo=m;else hi=m}return lo};
    for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const t=i/N*TAU,e=edge(t)*j/M,x=Math.cos(t)*e,y=Math.sin(t)*e-.1,k=j/M>.95?1-(j/M-.95)*.6:1;ps.push(x,y,Q*Math.sqrt(Math.max(0,1-x*x/A/A-y*y/B/B))*k);uv.push((x+.76)/1.52,(y+.62)/1.04)}
    for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+N+1;id.push(a,b,b+1,a,b+1,a+1)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(ps,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();
    const m=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({color:0x04060a,roughness:.14,metalness:0,clearcoat:1,clearcoatRoughness:.03,emissive:0xffffff,emissiveIntensity:1.5,emissiveMap:face()}));m.position.y=1.02;
    m.material.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_begin>','#include <lights_fragment_begin>\nreflectedLight.directSpecular=vec3(0.);')};return m};   // the glass mirrors the studio, not each of the many light positions
  const rims=h=>{const on=(x,y,k)=>{const z=1-(x/1.1)**2-y*y;return new THREE.Vector3(x*k,y*k,1.04*Math.sqrt(Math.max(0,z))*k)},put=(p,r,c,cl)=>P(h,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p,!!cl,'centripetal'),p.length*3,r,14,!!cl),c,0,1.02,0,1);
    const edge=(o,n)=>{const p=[],w=.74+o,hh=.5+o,rad=.32+o;for(let i=0;i<n;i++){const t=(i+.5)/n*TAU,c=Math.cos(t),s=Math.sin(t);let lo=0,hi=1.4;for(let k=0;k<26;k++){const m=(lo+hi)/2,qx=Math.abs(c*m)-w+rad,qy=Math.abs(s*m)-hh+rad,d=Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-rad;if(d<0)lo=m;else hi=m}p.push(on(c*lo,s*lo-.1,1.0))}return p};
    put(edge(.045,72),.068,'#23282f',true);put(edge(-.004,72).map(v=>v.multiplyScalar(1.05)),.022,'#4a525c',true);   // the visor's frame, and a thin bright lip inside it
    // the cap's lower edge: where y = .42 - .18 z meets the shell, from ear to ear; then the line down its middle
    const cap=[];for(let i=0;i<=90;i++){const a=.78+i/90*(TAU-1.56);let z=.5*Math.cos(a);for(let k=0;k<40;k++){const y=.42-.18*z;z=1.04*Math.cos(a)*Math.sqrt(Math.max(0,1-y*y))}const y=.42-.18*z;cap.push(new THREE.Vector3(1.104*Math.sin(a)*Math.sqrt(Math.max(0,1-y*y)),y*1.004,z*1.004))}put(cap,.028,'#1f4a50');
    const mid=[];for(let i=0;i<=22;i++){const a=.47+i*(PI/2-.52)/22;mid.push(new THREE.Vector3(0,Math.sin(a)*1.004,Math.cos(a)*1.044))}put(mid,.03,'#1f4a50')};
  const seams=h=>{for(const s of[-1,1]){const p=[];for(let i=0;i<=20;i++){const a=-.3+i*.105;p.push(new THREE.Vector3(s*.3,.25+.287*Math.cos(a),.31*Math.sin(a)))}P(h,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),60,.026,12),'#1f4a50',0,0,0,1)}};
  // a building or tree of the Suburban City, standing on the ground
  const kit=(g,id,x,z,yaw,k,y)=>{const a=SUB.kit.assets[id],r=SUB.kit.geoms[a.g],h=new THREE.Group(),m=new THREE.Mesh(subGeo(a.g),ST.paint);m.position.set(...r.c);m.scale.setScalar(r.s);m.castShadow=m.receiveShadow=true;h.add(m);h.position.set(x,y||0,z);h.rotation.y=yaw||0;h.scale.setScalar(k||1);g.add(h);return h};
  // the town's camera: level, so every tower stands upright; the picture is shifted up instead. 50 m to each side of the icon at z = 0
  const TZ=110,TH=22,MID=36.6,TC=()=>{const c=new THREE.PerspectiveCamera(2*Math.atan(WIDE*50/TZ)*180/PI,1,1,900);c.position.set(0,TH,TZ);c.updateMatrixWorld(true);return c},SHIFT=-(MID-TH)/(50*WIDE);
  const TOWN={sun:0xffe9c8,key:2.1,dir:[.75,.78,.55],soft:.12,sky:'#bcd8ff',low:'#ffdcb4',dome:.95,sm:3072,size:105,at:[0,10,0],nb:.12,sat:1.2,ex:1.06,shift:SHIFT};
  const tree=(g,x,z,k)=>kit(g,['hs_veg_01','hs_veg_08','hs_veg_10','hs_veg_12','hs_veg_03','hs_veg_09'][Math.floor(rn()*6)],x,z,rr(0,6),(k||1)*rr(.85,1.15));
  // the antenna, pushed in a little: the ball keeps its shape
  const short=(m,d)=>{const g=m.geometry=m.geometry.clone(),p=g.attributes.position,k=p.normalized?32767:1;for(let i=0;i<p.count;i++){const x=p.getX(i)/k,y=p.getY(i)/k-1.02,z=p.getZ(i)/k;if(y<1.0||Math.hypot(x,z)>.3)continue;p.setY(i,(1.02+(y>1.26?y-d:1.0+(y-1.0)*(.26-d)/.26))*k)}p.needsUpdate=true};
  const L={
    // the front rows: towers, then smaller houses and shops, trees along the quay, water
    city(){const g=new THREE.Group();sd=5;
      // [model, x, z, turn, size]; under the grin the towers stay low
      const B=[['hs_dt_13',-63,-12,.3,.44],['hs_dt_11',-41,-9,.42,.66],['hs_dt_09',-27.5,-12,.36,.5],['hs_dt_05',-15.5,-12,.2,.46],['hs_dt_06',-3,-13,.5,.6],['hs_dt_07',9.5,-12,.45,.56],['hs_dt_02',27,-7,.5,.5],['hs_dt_12',41.5,-12,.36,.4],['hs_dt_14',57,-10,.4,.42],
        ['hs_dt_10',-52,4,.3,.6],['hs_dt_03',-35.5,5,.3,.8],['hs_lm_09',-19.5,5,.18,.78],['hs_dt_01',-4,6,.35,.56],['hs_lm_04',12,5,-.12,.74],['hs_dt_04',35.5,6,.4,.62],['hs_dt_10',47,5,.35,.55],['hs_dt_04',60,5,.3,.62],
        ['hs_com_14',-60,17,.25,.62],['hs_com_01',-46,17,.2,.62],['hs_com_02',-32.5,17,.25,.6],['hs_com_11',-9.5,18,.2,.6],['hs_com_19',2,18,.1,.6],['hs_res_20',24,18,.2,.55],['hs_com_01',37,18,.15,.6],['hs_com_14',49,18,.2,.62],['hs_lm_15',-39.5,29.5,0,.58]];
      for(const [id,x,z,y,k] of B)kit(g,id,x,z,y,k);
      const V=['hs_veh_07','hs_veh_01','hs_veh_03_b','hs_veh_04','hs_veh_05','hs_veh_09','hs_veh_02_c','hs_veh_10'];for(let k=0;k<17;k++)kit(g,V[k%V.length],-66+k*8.2+rr(-1.5,1.5),25.6+(k&1)*2.6,k&1?PI/2:-PI/2,.95);
      for(let x=-72;x<74;x+=3.7)if(rn()<.84)tree(g,x+rr(-.8,.8),31.6+rr(-.7,.7),.72);for(let x=-70;x<72;x+=5.2)if(rn()<.62)tree(g,x+rr(-1,1),12.4+rr(-.8,.8),.7);
      const w=ST.model(q=>{P(q,G.box,'#cfd4dd',0,-.6,-10,190,1.2,68);P(q,G.box,'#4a5062',0,.03,26.9,190,.1,6.4);for(let x=-90;x<90;x+=4)P(q,G.box,'#ffffff',x,.1,26.9,1.8,.04,.24);P(q,G.box,'#7ccb4e',0,.05,31.7,190,.3,3.2);P(q,G.box,'#f2e6cf',0,-.45,33.9,190,1.5,1);P(q,G.box,'#2f93e4',0,-1.7,90,320,1,113);for(let k=0;k<150;k++)P(q,G.box,k%3?'#7cc8ff':'#1f7fd2',rr(-85,85),-1.18,34.8+Math.pow(rn(),1.4)*26,rr(1.2,6),.02,rr(.1,.34))});g.add(w);
      return Object.assign({g,cam:TC()},TOWN)},
    // towers further away, seen left and right of the giant; they get the colour of the air later
    back(){const g=new THREE.Group();for(const [id,x,z,y,k] of [['hs_dt_15',-84,-62,.4,.5],['hs_dt_14',-66,-52,.4,.62],['hs_dt_12',-104,-60,.3,.7],['hs_dt_02',88,-62,.4,.72],['hs_dt_15',70,-58,.5,.46],['hs_dt_13',106,-60,.3,.7],['hs_dt_11',54,-52,.4,.8],['hs_dt_09',-50,-54,.4,.8],['hs_dt_05',38,-56,.4,.75],['hs_dt_06',-34,-56,.4,.8],['hs_dt_07',20,-58,.4,.8],['hs_dt_10',-16,-58,.4,.9]])kit(g,id,x,z,y,k);
      return Object.assign({g,cam:TC()},TOWN,{at:[0,10,-55],size:130})},
    clouds(){sd=77;const g=ST.model(q=>{const puff=(u,v,z,s)=>{for(let k=0;k<70;k++){const a=rr(-1,1),h=Math.pow(Math.max(0,1-a*a),.55)*(.75+.25*Math.sin(a*7+u*9)),b=Math.pow(rn(),.7)*h,r=s*(.09+.15*rn())*(.55+.6*h),[x,y]=at(u+a*s*.95,v+b*s*.42,z);P(q,G.sph,'#ffffff',x,y,z+rr(-.5,.5)*s,r*3,r*2.7,r*3)}};
        puff(-.98,.1,-3,.52);puff(1.02,.02,-3.2,.6);puff(.78,.72,-4,.3);puff(-.72,.86,-4,.36);puff(-1.25,.55,-3.6,.3);puff(.16,-.12,-3.5,.62);puff(1.3,.42,-3.6,.3)});
      return {g,cam:C,size:9,sun:0xfff3dc,key:1.5,dir:[.75,.78,.55],soft:.5,sky:'#d6e6ff',low:'#b9d2ff',dome:1.25,sat:1,ex:1.0}},
    // the giant: the game's own robot, its body and arms made stronger for this close view
    hero(){const g=ST.model(q=>{const c=makeChar('robot',false,0),W=new THREE.Group();q.add(W);W.add(c.g);c.g.updateMatrixWorld(true);
        const put=(k,p,r,s)=>{const m=c[k];W.add(m);m.position.set(...at(...p));m.rotation.set(r[0],r[1],r[2],'YXZ');m.scale.setScalar(s);return m};
        for(const m of c.headP.children)if(m.userData.figPart)short(m,.17);c.headP.add(screen());rims(c.headP);seams(c.torso);const h=put('headP',[0,0,0],CV.head,CV.size),o=new THREE.Vector3(0,1.02,0).applyEuler(h.rotation).multiplyScalar(CV.size);h.position.set(...at(CV.pos[0],CV.pos[1],.2)).sub(o);
        for(const [k,p,r,s] of CV.body)put(k,p,r,s);for(const k of['legL','legR'])c[k].visible=false;c.legL.parent.remove(c.legL);c.legR.parent.remove(c.legR)});
      return {g,cam:C,size:5,sun:0xffeed2,key:1.95,dir:[.72,.8,.75],soft:.42,sky:'#c4dcff',low:'#ffd9b0',dome:.92,rim:[[0xffc36a,3.4,5,3.2,-4.5],[0x4fb4ff,2.6,-6,1,-4]],sat:1.36,ex:1.1,teal:1}}};
  // one picture: soft light from many passes, each with its own sun and sky position
  const snap=(id,n,R)=>{const S=new THREE.Scene(),o=L[id](),{g,cam,size}=o,hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r};S.add(g);
    const key=new THREE.DirectionalLight(o.sun||0xfff0dc,o.key||1.9),dome=new THREE.DirectionalLight(0xffffff,1),D=size*3;for(const l of[key,dome]){l.castShadow=true;l.shadow.mapSize.set(o.sm||2048,o.sm||2048);l.shadow.bias=-.0006;l.shadow.normalBias=o.nb||size*.002;const c=l.shadow.camera;c.left=c.bottom=-size;c.right=c.top=size;c.near=size*.5;c.far=size*6;S.add(l);S.add(l.target);if(o.at)l.target.position.set(...o.at)}
    const rim=(o.rim||[]).map(([c,i,x,y,z])=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);S.add(l);S.add(l.target);return l});
    const rt=new THREE.WebGLRenderTarget(R,R,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});rt.texture.encoding=THREE.LinearEncoding;const acc=new Float32Array(R*R*4),px=new Float32Array(R*R*4),sd=o.dir||[.6,.8,.75],T=o.at||[0,0,0];
    renderer.toneMapping=THREE.NoToneMapping;renderer.shadowMap.autoUpdate=true;renderer.setScissorTest(false);renderer.setRenderTarget(rt);renderer.setClearColor(0,0);
    for(let i=0;i<n;i++){const a=hal(i+1,2),b=hal(i+1,3),c=hal(i+1,5),d=hal(i+1,7),w=o.soft||.25;key.position.set(sd[0]+(a-.5)*w,sd[1]+(b-.5)*w,sd[2]+(c-.5)*w).normalize().multiplyScalar(D);key.position.add(key.target.position);
      const z=-.3+1.3*c,q=Math.sqrt(Math.max(0,1-z*z)),f=d*TAU;dome.position.set(Math.cos(f)*q,z,Math.abs(Math.sin(f)*q)*.9+.15).normalize().multiplyScalar(D);dome.position.add(dome.target.position);dome.color.set(z>0?(o.sky||'#cfe2ff'):(o.low||'#ffe2c0'));dome.intensity=(z>0?1:.5)*(o.dome||1);
      cam.setViewOffset(R,R,(hal(i+1,11)-.5)*1.25,(o.shift||0)*R/2+(hal(i+1,13)-.5)*1.25,R,R);renderer.clear();renderer.render(S,cam);renderer.readRenderTargetPixels(rt,0,0,R,R,px);for(let e=0;e<px.length;e++)acc[e]+=px[e]}
    renderer.setRenderTarget(null);rt.dispose();const cv=document.createElement('canvas');cv.width=cv.height=R;const x=cv.getContext('2d'),im=x.createImageData(R,R),O=im.data,e=u=>255*(u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055),ex=o.ex||1.1;
    for(let y=0;y<R;y++)for(let X=0;X<R;X++){const s=((R-1-y)*R+X)*4,t=(y*R+X)*4,al=acc[s+3]/n;if(al<=.002)continue;let r=acc[s]/n/al*ex,g2=acc[s+1]/n/al*ex,b=acc[s+2]/n/al*ex;const l=r*.25+g2*.62+b*.13,tl=o.teal?Math.min(1,Math.max(0,(Math.min(g2,b)-r)/Math.max(g2,b,1e-4)*2.4)):0,sa=(o.sat||1.15)+tl*.55;r=Math.max(0,l+(r-l)*sa);g2=Math.max(0,l+(g2-l)*sa);b=Math.max(0,l+(b-l)*sa);
      const m=Math.max(r,g2,b),K=.62;if(m>K){const m2=K+(1-K)*(1-Math.exp(-(m-K)/(1-K)*.85)),w=clamp((m-1.45)/2.6,0,1)*.8;r=r/m*m2;g2=g2/m*m2;b=b/m*m2;r+=(m2-r)*w;g2+=(m2-g2)*w;b+=(m2-b)*w}O[t]=e(r);O[t+1]=e(g2);O[t+2]=e(b);O[t+3]=Math.min(1,al)*255}
    x.putImageData(im,0,0);return cv.toDataURL('image/png')};
  return {L,snap,WIDE,head:[.2,.18,-.37],size:1.13,pos:[-.03,.225],body:[['torso',[-.16,-.6,-.9],[.25,.1,-.3],2.3],['armL',[-.55,-.17,-.6],[0,.25,-1.86],2.05],['armR',[.46,-.33,-.5],[0,-.25,1.62],2.05]]}})();
