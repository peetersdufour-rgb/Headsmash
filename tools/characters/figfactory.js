// the sculpting library the kit builds with (it lived in the game until the characters became finished models)
function FIGFACTORY(){
const PI=Math.PI,clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t;
const len3=(x,y,z)=>Math.sqrt(x*x+y*y+z*z);
// ---- primitives (iq) ----
const sph=(x,y,z,r)=>len3(x,y,z)-r;
function ell(x,y,z,a,b,c){const k0=len3(x/a,y/b,z/c),k1=len3(x/(a*a),y/(b*b),z/(c*c));return k1<1e-9?-Math.min(a,b,c):k0*(k0-1)/k1}
function cap(x,y,z,ax,ay,az,bx,by,bz,r1,r2){const px=x-ax,py=y-ay,pz=z-az,ex=bx-ax,ey=by-ay,ez=bz-az;const h=clamp((px*ex+py*ey+pz*ez)/(ex*ex+ey*ey+ez*ez),0,1);return len3(px-ex*h,py-ey*h,pz-ez*h)-mix(r1,r2==null?r1:r2,h)}
function rbox(x,y,z,bx,by,bz,r){const qx=Math.abs(x)-bx+r,qy=Math.abs(y)-by+r,qz=Math.abs(z)-bz+r;return len3(Math.max(qx,0),Math.max(qy,0),Math.max(qz,0))+Math.min(Math.max(qx,Math.max(qy,qz)),0)-r}
function tor(x,y,z,R,r){const q=Math.hypot(x,z)-R;return Math.hypot(q,y)-r}
function smin(a,b,k){const h=clamp(.5+.5*(b-a)/k,0,1);return mix(b,a,h)-k*h*(1-h)}
function smax(a,b,k){return -smin(-a,-b,k)}

// ---- material-aware SDF ops (distance-only unless PM=1, then [d,r,g,b,emis]) ----
let PM=0;
const O=(d,c,e)=>PM?[d,c[0],c[1],c[2],e||0]:d;
function U(a,b,k){if(!PM)return k?smin(a,b,k):Math.min(a,b);if(!k)return a[0]<b[0]?a:b;const h=clamp(.5+.5*(b[0]-a[0])/k,0,1);return [mix(b[0],a[0],h)-k*h*(1-h),mix(b[1],a[1],h),mix(b[2],a[2],h),mix(b[3],a[3],h),mix(b[4],a[4],h)]}
// subtract b from a; cut faces take colour c (default b's colour)
function S(a,b,k,c,e){if(!PM)return k?smax(a,-b,k):Math.max(a,-b);const kk=k||1e-4;const h=clamp(.5+.5*(b[0]+a[0])/kk,0,1),d=k?smax(a[0],-b[0],k):Math.max(a[0],-b[0]);const cc=c||[b[1],b[2],b[3]],ce=c?(e||0):b[4];
  return [d,mix(cc[0],a[1],h),mix(cc[1],a[2],h),mix(cc[2],a[3],h),mix(ce,a[4],h)]}
// paint region (mask<0 inside) with colour c, soft width w
function PT(a,mask,c,w,e){if(!PM)return a;const t=clamp(.5-mask/(w||.02),0,1),s=t*t*(3-2*t);return [a[0],mix(a[1],c[0],s),mix(a[2],c[1],s),mix(a[3],c[2],s),mix(a[4],e||0,s)]}
const rr2=(x,y,bx,by,r)=>{const qx=Math.abs(x)-bx+r,qy=Math.abs(y)-by+r;return Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-r};
const seg2=(x,y,ax,ay,bx,by)=>{const px=x-ax,py=y-ay,ex=bx-ax,ey=by-ay,h=clamp((px*ex+py*ey)/(ex*ex+ey*ey),0,1);return Math.hypot(px-ex*h,py-ey*h)};
const cylX=(x,y,z,r,h,rr)=>{const dx=Math.hypot(y,z)-r+rr,dy=Math.abs(x)-h+rr;return Math.min(Math.max(dx,dy),0)+Math.hypot(Math.max(dx,0),Math.max(dy,0))-rr};
const cylY=(x,y,z,r,h,rr)=>cylX(y,x,z,r,h,rr),cylZ=(x,y,z,r,h,rr)=>cylX(z,y,x,r,h,rr);
// ---- surface nets ----
const CE=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
function mesh(f,bmin,bmax,cs){const nx=Math.ceil((bmax[0]-bmin[0])/cs)+1,ny=Math.ceil((bmax[1]-bmin[1])/cs)+1,nz=Math.ceil((bmax[2]-bmin[2])/cs)+1;
  const G=new Float32Array(nx*ny*nz),gi=(i,j,k)=>i+nx*(j+ny*k);
  const B=4,hb=B*cs*.5,rad=hb*1.733*1.6;
  for(let K=0;K<nz;K+=B)for(let J=0;J<ny;J+=B)for(let Ii=0;Ii<nx;Ii+=B){const d=f(bmin[0]+(Ii+B/2)*cs,bmin[1]+(J+B/2)*cs,bmin[2]+(K+B/2)*cs),far=Math.abs(d)>rad;
    for(let k=K;k<Math.min(K+B+1,nz);k++)for(let j=J;j<Math.min(J+B+1,ny);j++)for(let i=Ii;i<Math.min(Ii+B+1,nx);i++){const q=gi(i,j,k);G[q]=far?d:f(bmin[0]+i*cs,bmin[1]+j*cs,bmin[2]+k*cs)}}
  const cx=nx-1,cy=ny-1,cz=nz-1,CV=new Int32Array(cx*cy*cz).fill(-1),ci=(i,j,k)=>i+cx*(j+cy*k),P=[],val=new Float32Array(8);
  for(let k=0;k<cz;k++)for(let j=0;j<cy;j++)for(let i=0;i<cx;i++){let m=0;for(let c=0;c<8;c++){const v=G[gi(i+(c&1),j+(c>>1&1),k+(c>>2&1))];val[c]=v;if(v<0)m|=1<<c}
    if(m===0||m===255)continue;let sx=0,sy=0,sz=0,n=0;
    for(const [a,b] of CE){const va=val[a],vb=val[b];if((va<0)===(vb<0))continue;const t=va/(va-vb);sx+=(a&1)+((b&1)-(a&1))*t;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;sz+=(a>>2&1)+((b>>2&1)-(a>>2&1))*t;n++}
    CV[ci(i,j,k)]=P.length/3;P.push(bmin[0]+(i+sx/n)*cs,bmin[1]+(j+sy/n)*cs,bmin[2]+(k+sz/n)*cs)}
  const I=[],D=[nx,ny,nz];
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=[i,j,k],v0=G[gi(i,j,k)];
    for(let a=0;a<3;a++){const u=(a+1)%3,w=(a+2)%3;if(p[a]>=D[a]-1||p[u]<1||p[w]<1||p[u]>=D[u]-1||p[w]>=D[w]-1)continue;const q=p.slice();q[a]++;const v1=G[gi(q[0],q[1],q[2])];if((v0<0)===(v1<0))continue;
      const c=(du,dw)=>{const r=p.slice();r[u]-=du;r[w]-=dw;return CV[ci(r[0],r[1],r[2])]};const A=c(0,0),B=c(1,0),C=c(1,1),Dd=c(0,1);if(A<0||B<0||C<0||Dd<0)continue;
      if(v0<0)I.push(A,B,C,A,C,Dd);else I.push(A,C,B,A,Dd,C)}}
  return {P,I}}
function grad(f,x,y,z,e){const a=f(x+e,y-e,z-e),b=f(x-e,y-e,z+e),c=f(x-e,y+e,z-e),d=f(x+e,y+e,z+e);return [a-b-c+d,-a-b+c+d,-a+b-c+d]}
// Build a part: refine verts onto surface, smooth normals, paint, AO from the whole figure
function part(def,all,off,ref){if(def.ev){const ev=def.ev;def.f=(x,y,z)=>ev(x,y,z);def.paint=(x,y,z)=>{PM=1;const r=ev(x,y,z);PM=0;return [r[1],r[2],r[3],r[4]]}}const M0=mesh(def.f,def.min,def.max,def.cs),P=M0.P;let I=M0.I;const N=[],C=[],E=[],K=[],A=[];
  // one surface point: pulled onto the surface, normal, paint, ambient occlusion against the whole figure in rest pose
  const vx=(x,y,z,it)=>{for(let k=0;k<it;k++){const g=grad(def.f,x,y,z,.002),l=Math.hypot(g[0],g[1],g[2])||1,d=def.f(x,y,z);x-=g[0]/l*d;y-=g[1]/l*d;z-=g[2]/l*d}
    const g=grad(def.f,x,y,z,.006),l=Math.hypot(g[0],g[1],g[2])||1,nx=g[0]/l,ny=g[1]/l,nz=g[2]/l,pc=def.paint(x,y,z,nx,ny,nz);
    const wx=x+off[0],wy=y+off[1],wz=z+off[2];let occ=0,wgt=1;for(const h of[.04,.1,.2,.34]){occ+=wgt*Math.max(0,h-all(wx+nx*h,wy+ny*h,wz+nz*h));wgt*=.6}
    let ao=clamp(1-occ*2.6,0,1);ao=.32+.68*ao*ao;const gy=clamp((wy+.05)/.5,0,1);ao*=.72+.28*gy;
    const em=pc[3]||0;if(em>0)ao=mix(ao,1,clamp(em*2,0,1));return [x,y,z,nx,ny,nz,pc[0]*ao,pc[1]*ao,pc[2]*ao,em,Math.sqrt(pc[0]),Math.sqrt(pc[1]),Math.sqrt(pc[2]),ao]};
  const put=(a,v)=>{P[v*3]=a[0];P[v*3+1]=a[1];P[v*3+2]=a[2];N[v*3]=a[3];N[v*3+1]=a[4];N[v*3+2]=a[5];C[v*3]=a[6];C[v*3+1]=a[7];C[v*3+2]=a[8];E[v]=a[9];K[v*4]=a[10];K[v*4+1]=a[11];K[v*4+2]=a[12];K[v*4+3]=a[9]*.5;A[v]=a[13]};
  const n0=P.length/3;for(let v=0;v<n0;v++)put(vx(P[v*3],P[v*3+1],P[v*3+2],1),v);
  // vertex colours blur across a triangle, so wherever the paint changes (eyes, panels, stripes) the triangles are split
  // (shared edge midpoints, no cracks) and the new points painted exactly: crisp colour edges without a finer mesh everywhere.
  // Sharp creases (seams, visor rims) are split the same way, so thin grooves keep a clean shape
  const NC=.82;
  const dif=(a,b)=>Math.max(Math.abs(K[a*4]-K[b*4]),Math.abs(K[a*4+1]-K[b*4+1]),Math.abs(K[a*4+2]-K[b*4+2]),Math.abs(K[a*4+3]-K[b*4+3]))>.13||N[a*3]*N[b*3]+N[a*3+1]*N[b*3+1]+N[a*3+2]*N[b*3+2]<NC,key=(a,b)=>a<b?a*4194304+b:b*4194304+a;
  for(let L=0;L<(ref|0);L++){const nT=I.length/3,em=new Map();
    const mid=(a,b)=>{const k=key(a,b);if(em.has(k))return;const v=P.length/3;put(vx((P[a*3]+P[b*3])/2,(P[a*3+1]+P[b*3+1])/2,(P[a*3+2]+P[b*3+2])/2,2),v);em.set(k,v)};
    for(let t=0;t<nT;t++){const a=I[t*3],b=I[t*3+1],c=I[t*3+2];if(dif(a,b)||dif(b,c)||dif(c,a)){mid(a,b);mid(b,c);mid(c,a)}}
    if(!em.size)break;const NI=[];
    for(let t=0;t<nT;t++){const a=I[t*3],b=I[t*3+1],c=I[t*3+2],ab=em.get(key(a,b)),bc=em.get(key(b,c)),ca=em.get(key(c,a));
      switch((ab!==undefined?1:0)|(bc!==undefined?2:0)|(ca!==undefined?4:0)){case 0:NI.push(a,b,c);break;case 7:NI.push(a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca);break;
        case 1:NI.push(a,ab,c,ab,b,c);break;case 2:NI.push(a,b,bc,a,bc,c);break;case 4:NI.push(a,b,ca,ca,b,c);break;
        case 3:NI.push(ab,b,bc,a,ab,bc,a,bc,c);break;case 5:NI.push(a,ab,ca,ab,b,c,ab,c,ca);break;case 6:NI.push(ca,bc,c,a,b,bc,a,bc,ca)}}
    I=NI}
  // fix winding against normals
  for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2];const ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],vx=P[c*3]-P[a*3],vy=P[c*3+1]-P[a*3+1],vz=P[c*3+2]-P[a*3+2];
    const fx=uy*vz-uz*vy,fy=uz*vx-ux*vz,fz=ux*vy-uy*vx;if(fx*N[a*3]+fy*N[a*3+1]+fz*N[a*3+2]<0){I[t+1]=c;I[t+2]=b}}
  return {P:new Float32Array(P),N:new Float32Array(N),C:new Float32Array(C),E:new Float32Array(E),A:new Float32Array(A),I:new Uint32Array(I)}}
const hex=h=>{const v=parseInt(h.slice(1),16);return [(v>>16&255)/255,(v>>8&255)/255,(v&255)/255].map(c=>c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4))};
// ================= FIGURES =================
const F={};
F.pumpkin=()=>{const OR=hex('#ff7f11'),OR2=hex('#f06a08'),BK=hex('#120c0a'),ST=hex('#1d1a14');
  const piv={legL:[-.23,.42,0],legR:[.23,.42,0],torso:[0,.38,0],armL:[-.5,.72,0],armR:[.5,.72,0],headP:[0,.74,0]};
  const HY=1.03; // head centre above neck pivot
  // --- head ---
  const eye2=(x,y,s)=>{const ex=x*s;const c=Math.hypot((ex-.4)*.92,(y-.2)*1.05)-.29;const line=y-(.13+.6*(ex-.13));const cut=.11-ex;return Math.max(c,line,cut)};
  const tri=u=>{u=u-Math.floor(u);return 1-Math.abs(u-.5)*2};
  const mouth2=(x,y)=>{const ax=Math.abs(x),cy=-.3+.3*Math.pow(ax/.86,2),th=.13*(1-Math.pow(ax/.92,2))+.014;const top=cy+th-.1*Math.pow(tri(x*4.6+.5),2.2),bot=cy-th+.09*Math.pow(tri(x*4.6),2.2);return Math.max(y-top,bot-y,ax-.88)};
  const headBase=(x,y,z)=>{const phi=Math.atan2(z,x),rxz=Math.hypot(x,z),lat=Math.atan2(y,rxz),cl=Math.cos(lat);
    const groove=.075*Math.pow(Math.abs(Math.cos(4*phi)),14)*Math.pow(cl,1.6);let d=ell(x,y,z,1.16,.96,1.08)+groove;
    d+=.16*Math.exp(-(x*x+z*z)/.05)*clamp(y/.9,0,1)-.02*Math.exp(-(x*x+z*z)/.6)*clamp(-y,0,1);return d};
  const stem=(x,y,z)=>smin(cap(x,y,z,0,.78,0,.07,1.06,-.02,.12,.08),cap(x,y,z,.07,1.06,-.02,.2,1.18,-.07,.08,.05),.05);
  const carve=(x,y,z,base)=>{const e=Math.min(eye2(x,y,1),eye2(x,y,-1)),m=mouth2(x,y),r2=Math.min(e,m);const inner=base+.055;return {c:Math.max(r2*.85,-inner,.25-z),r2}};
  const head=(x,y,z)=>{y-=HY;const b=headBase(x,y,z);const cv=carve(x,y,z,b);let d=smax(b,-cv.c,.04);return smin(d,stem(x,y,z),.07)};
  const headPaint=(x,y,z)=>{y-=HY;const st=stem(x,y,z),b=headBase(x,y,z);if(st<b-.01)return [...ST,0];const cv=carve(x,y,z,b);const phi=Math.atan2(z,x),g=Math.pow(Math.abs(Math.cos(4*phi)),14);let col=[mix(OR[0],OR2[0],g),mix(OR[1],OR2[1],g),mix(OR[2],OR2[2],g)];
    if(z>.25){const t=clamp((.045-cv.r2)/.05,0,1);col=col.map((c,i)=>mix(c,BK[i],t*t*(3-2*t)))}return [...col,0]};
  // --- body ---
  const torso=(x,y,z)=>{let d=ell(x,y-.25,z,.49,.38,.41);d=smin(d,ell(x,y-.04,z+.01,.42,.2,.35),.1);d=smin(d,cap(x,y,z,0,.3,0,0,.47,0,.2),.08);
    d=smax(d,-cap(x,y,z,-.2,.2,.33,.05,.27,.34,.018),.02);d=smax(d,-cap(x,y,z,.08,.12,.33,.28,.17,.3,.016),.02);return d};
  const arm=s=>(x,y,z)=>{x*=s;let d=cap(x,y,z,0,0,0,.07,-.2,.02,.16,.145);d=smin(d,sph(x-.1,y+.31,z-.02,.155),.07);
    for(const [fx,fz,a] of[[-.03,.06,0],[.07,.08,0],[.15,.03,0]])d=smin(d,cap(x,y,z,.09+fx*.6,-.36,.02+fz*.4,.09+fx,-.47,.03+fz,.05,.035),.03);d=smin(d,cap(x,y,z,.0,-.28,.1,-.05,-.37,.14,.045,.035),.03);
    d=smin(d,tor(x-.03,y+.17,z-.01,.15,.04),.05);return d};
  const leg=s=>(x,y,z)=>{x*=s;let d=cap(x,y,z,0,.02,0,.01,-.18,.01,.17,.18);d=smin(d,ell(x-.01,y+.28,z-.07,.23,.15,.3),.09);return d};
  const parts={headP:{f:head,min:[-1.24,HY-1.06,-1.16],max:[1.24,HY+1.32,1.18],cs:.025},torso:{f:torso,min:[-.58,-.22,-.5],max:[.58,.72,.5],cs:.022},
    armL:{f:arm(-1),min:[-.4,-.6,-.24],max:[.28,.24,.32],cs:.018},armR:{f:arm(1),min:[-.28,-.6,-.24],max:[.4,.24,.32],cs:.018},
    legL:{f:leg(1),min:[-.28,-.5,-.28],max:[.28,.24,.4],cs:.02},legR:{f:leg(-1),min:[-.28,-.5,-.28],max:[.28,.24,.4],cs:.02}};
  parts.headP.paint=headPaint;parts.torso.paint=()=>[...OR,0];parts.armL.paint=parts.armR.paint=parts.legL.paint=parts.legR.paint=()=>[...OR,0];
  return {piv,parts,mat:{rough:.5,clear:.35,clearRough:.32},hy:HY}};

F.robot=()=>{const CR=hex('#dccfb6'),SL=hex('#557a7e'),SL2=hex('#3e5d61'),CU=hex('#c4612c'),VB=hex('#07090c'),GL=hex('#ffd59a'),DM=hex('#3a3e44'),LN=hex('#12262c'),LG=hex('#6ff0ff');
  const piv={legL:[-.23,.42,0],legR:[.23,.42,0],torso:[0,.38,0],armL:[-.52,.72,0],armR:[.52,.72,0],headP:[0,.74,0]},HY=1.02;
  const hb=(x,y,z)=>ell(x,y,z,1.1,1.0,1.04);
  const visR=(x,y)=>rr2(x,y+.1,.74,.5,.32);
  const head=(x,y,z)=>{y-=HY;const b=hb(x,y,z);let h=O(b,CR);
    // teal helmet cap + side panels (painted), seam grooves
    const cp=y-(.42-.18*z);h=PT(h,-cp,SL,.02);
    const seam=Math.abs(cp)-.022;h=S(h,O(Math.max(seam,-(b+.035)),SL2),.02);
    const vseam=Math.max(Math.abs(x)-.016,-cp,-(b+.03));h=S(h,O(vseam,SL2),.018);
    // visor: glossy black lens proud of the shell with a recessed gutter
    const vr=visR(x,y);const gut=Math.max(Math.abs(vr-.035)-.04,.15-z,-(b+.07));h=S(h,O(gut,DM),.03);
    const vis=smax(smax(ell(x,y,z,1.12,1.02,1.08),vr,.04),.15-z,.04);let V=O(vis,VB);
    // glowing eyes: smug - left eyebrow-cut raised, right half-lidded
    const eL=Math.max(Math.hypot((x+.3)/.15,(y-.02)/.19)-1,(y-.13)-.22*(x+.3)) ,eR=Math.max(Math.hypot((x-.3)/.165,(y-.02)/.2)-1,(y-.08)+.05*(x-.3));
    const ee=Math.min(eL*.15,eR*.15),smile=Math.abs(y-(-.27+.55*Math.pow(x-.05,2)+.06*(x-.05)))-.026,sm=Math.max(smile,Math.abs(x-.05)-.2);
    const glow=Math.min(ee,sm);V=O(smax(Math.max(ell(x,y,z,1.135,1.035,1.095),.3-z),glow,.012),GL,1.6);V=U(O(vis,VB),V,.02);
    h=U(h,PM?V:V,.0);
    // ears: copper discs with cream bosses
    for(const s of[-1,1]){const ex=x*s-1.02;let ea=O(cylX(ex,y+.02,z+.02,.31,.14,.06),CU);ea=S(ea,O(Math.max(Math.abs(Math.hypot(y+.02,z+.02)-.19)-.02,-ex-.1),DM),.01);
      ea=U(ea,O(cylX(ex-.12,y+.02,z+.02,.12,.06,.04),CR),.02);h=U(h,ea,.04)}
    // antenna
    let an=O(cylY(x,y-.98,z+.05,.17,.06,.04),SL);an=U(an,O(cap(x,y,z,0,.98,-.05,.02,1.32,-.06,.045,.04),CU),.03);an=U(an,O(sph(x-.02,y-1.37,z+.06,.1),CU),.03);h=U(h,an,.04);
    // little bolts
    for(const s of[-1,1])h=U(h,O(sph(x-s*.86,y+.42,z-.42,.045),SL2),.01);
    return h};
  const torso=(x,y,z)=>{let d=O(ell(x,y-.25,z,.47,.37,.4),CR);d=U(d,O(ell(x,y-.03,z,.42,.2,.35),DM),.08);d=U(d,O(cylY(x,y-.47,z,.17,.08,.03)+.012*Math.sin(y*90),DM),.04);
    const side=Math.abs(x)-.3;d=PT(d,-side,SL,.02);d=S(d,O(Math.max(Math.abs(side)-.013,-(ell(x,y-.25,z,.47,.37,.4)+.03),.14-y),SL2),.01);
    d=U(d,O(tor(x,z-.36,y-.26,.15,.05),CU),.04);d=U(d,O(sph(x,y-.26,z-.3,.12),LN),.02);d=PT(d,sph(x+.03,y-.3,z-.41,.03),LG,.02,1.3);
    return d};
  const arm=s=>(x,y,z)=>{x*=s;let d=O(sph(x,y+.02,z,.18),SL);d=U(d,O(cap(x,y,z,.01,-.05,0,.04,-.15,.01,.13),CR),.03);d=U(d,O(sph(x-.045,y+.16,z-.01,.1),DM),.02);
    d=U(d,O(cap(x,y,z,.05,-.18,.01,.08,-.27,.02,.145,.15),SL),.03);d=U(d,O(tor(x-.08,y+.29,z-.02,.13,.035),CU),.02);
    let h=O(sph(x-.1,y+.37,z-.03,.13),DM);for(const [fx,fz] of[[-.04,.07],[.06,.08],[.15,.02]])h=U(h,O(cap(x,y,z,.09+fx*.6,-.42,.03+fz*.4,.09+fx,-.5,.03+fz,.045,.04),DM),.025);
    h=U(h,O(cap(x,y,z,0,-.33,.1,-.05,-.41,.14,.045,.04),DM),.025);return U(d,h,.03)};
  const leg=s=>(x,y,z)=>{x*=s;let d=O(cap(x,y,z,0,.02,0,.01,-.12,.01,.15,.16),DM);d=U(d,O(cylY(x-.01,y+.13,z-.01,.18,.06,.05),CU),.03);
    let b=O(ell(x-.01,y+.28,z-.07,.23,.15,.3),SL);b=PT(b,(y+.36),CU,.015);b=S(b,O(Math.max(Math.abs(y+.36)-.012,-(ell(x-.01,y+.28,z-.07,.23,.15,.3)+.03)),SL2),.008);
    return U(d,b,.05)};
  const parts={headP:{ev:head,min:[-1.4,HY-1.06,-1.12],max:[1.4,HY+1.52,1.16],cs:.025},torso:{ev:torso,min:[-.56,-.24,-.48],max:[.56,.62,.5],cs:.022},
    armL:{ev:arm(-1),min:[-.38,-.6,-.24],max:[.28,.24,.32],cs:.018},armR:{ev:arm(1),min:[-.28,-.6,-.24],max:[.38,.24,.32],cs:.018},
    legL:{ev:leg(1),min:[-.28,-.5,-.28],max:[.28,.24,.42],cs:.02},legR:{ev:leg(-1),min:[-.28,-.5,-.28],max:[.28,.24,.42],cs:.02}};
  return {piv,parts}};

F.ninja=()=>{const BK=hex('#1a1c23'),BK2=hex('#111217'),SK=hex('#e8b088'),EY=hex('#08080a'),CY=hex('#19f2df'),BL=hex('#24272f'),WH=hex('#ffffff');
  const piv={legL:[-.23,.42,0],legR:[.23,.42,0],torso:[0,.38,0],armL:[-.52,.72,0],armR:[.52,.72,0],headP:[0,.74,0]},HY=1.02;
  const top=x=>.4-.14*Math.max(0,1-Math.abs(x)/.66),bot=x=>-.13+.08*Math.max(0,1-Math.abs(x)/.55);
  const band=(x,y)=>smax(smax(y-top(x),bot(x)-y,.05),Math.abs(x)-.74,.1);
  const line=(x,y,z,d,w)=>Math.max(d-(w||.028),.2-z);
  const head=(x,y,z)=>{y-=HY;const hb=ell(x,y,z,1.1,1.0,1.05);let h=O(hb,BK);
    // lower mask bulge + centre seam
    h=U(h,O(ell(x,y+.33,z-.42,.78,.42,.62),BK2),.18);
    // face opening (recess) showing skin
    const col=Math.max(band(x,y),.25-z),cut=Math.max(col,-(hb+.12));h=S(h,O(cut,BK),.035);
    h=U(h,O(ell(x,y,z,1.0,.92,.95),SK),.025);
    h=U(h,O(smax(smax(Math.abs(band(x,y)-.05)-.04,hb-.035,.04),.3-z,.04),BK),.05);
    // eyes: glossy black ovals with angry cut + catch light
    for(const s of[-1,1]){const ex=x*s;const e=smax(ell(ex-.3,y-.1,z-.85,.165,.19,.12),(y-.22)+.45*(ex-.3),.03);let eo=O(e,EY);eo=PT(eo,Math.hypot(ex-.25,y-.17)-.035,WH,.012,.6);h=U(h,eo,.02)}
    // glowing lines on the hood: brow slashes + cheek lines + headband edge
    let g=1e9;for(const s of[-1,1]){const ex=x*s;g=Math.min(g,seg2(ex,y,.12,.5,.6,.78),seg2(ex,y,.8,.1,.62,-.4),seg2(ex,y,.62,-.4,.32,-.62))}
    const gl=line(x,y,z,g,.03);h=U(h,O(Math.max(hb-.014,gl),CY,1.4),.012);
    // headband tails + knot on the right
    let t=O(sph(x-.92,y-.36,z+.36,.16),BK);const zf=2.8;t=U(t,O(cap(x,y,z*zf,1.0,.42,-.38*zf,1.72,.92,-.5*zf,.17,.06)/zf*1.6,BK),.06);t=U(t,O(cap(x,y,z*zf,1.0,.3,-.38*zf,1.8,.3,-.46*zf,.16,.06)/zf*1.6,BK),.06);h=U(h,t,.05);
    return h};
  const torso=(x,y,z)=>{const tb=ell(x,y-.25,z,.48,.37,.41);let d=O(tb,BK);d=U(d,O(ell(x,y-.3,z-.12,.38,.25,.33),BK2),.08);
    d=U(d,O(cylY(x,y-.03,z,.43,.07,.04),BL),.05);d=U(d,O(cylZ(x,y-.03,z-.4,.08,.04,.02),BL),.02);d=PT(d,Math.abs(Math.hypot(x,y-.03)-.055)-.016,CY,.012,1.4);
    d=U(d,O(cylY(x,y-.48,z,.22,.08,.05),BK),.06);
    let g=1e9;for(const s of[-1,1]){const ex=x*s;g=Math.min(g,seg2(ex,y,.32,.48,.12,.28),seg2(ex,y,.12,.28,.05,.4),seg2(ex,y,.3,.18,.14,.13))}
    d=U(d,O(Math.max(tb-.02,g-.024,.1-z),CY,1.4),.012);return d};
  const arm=s=>(x,y,z)=>{x*=s;let d=O(cap(x,y,z,0,0,0,.07,-.22,.02,.155,.145),BK);d=U(d,O(ell(x+.02,y-.02,z,.2,.17,.19),BK2),.05);
    d=U(d,O(Math.max(Math.abs(Math.hypot(y-.0,z-0)-.09)-.022,-(x+.02)-.0,x-.21+0,Math.abs(ell(x+.02,y-.02,z,.2,.17,.19))-.02),CY,1.4),.01);
    d=U(d,O(tor(x-.07,y+.24,z-.02,.14,.032),CY,1.3),.015);
    let h=O(sph(x-.1,y+.33,z-.03,.15),BL);h=U(h,O(cap(x,y,z,.0,-.27,.1,-.04,-.36,.14,.05,.045),BL),.03);d=U(d,h,.04);return d};
  const leg=s=>(x,y,z)=>{x*=s;let d=O(cap(x,y,z,0,.02,0,.01,-.18,.01,.17,.18),BK);d=U(d,O(ell(x-.01,y+.06,z-.13,.12,.11,.06),BK2),.04);
    d=PT(d,Math.max(Math.abs(Math.hypot(x-.01,y+.06)-.06)-.016,.08-z),CY,.012,1.4);
    let b=O(ell(x-.01,y+.28,z-.07,.23,.15,.3),BL);b=PT(b,Math.abs(y+.37)-.016,CY,.012,1.4);return U(d,b,.08)};
  const parts={headP:{ev:head,min:[-1.18,HY-1.08,-1.14],max:[1.94,HY+1.08,1.18],cs:.025},torso:{ev:torso,min:[-.56,-.24,-.5],max:[.56,.62,.52],cs:.022},
    armL:{ev:arm(-1),min:[-.4,-.58,-.26],max:[.3,.26,.32],cs:.018},armR:{ev:arm(1),min:[-.3,-.58,-.26],max:[.4,.26,.32],cs:.018},
    legL:{ev:leg(1),min:[-.28,-.5,-.28],max:[.28,.24,.42],cs:.02},legR:{ev:leg(-1),min:[-.28,-.5,-.28],max:[.28,.24,.42],cs:.02}};
  return {piv,parts}};

F.alien=()=>{const GR=hex('#5ccf2e'),GR2=hex('#3fa81c'),WH=hex('#f6f6f0'),PU=hex('#0b0b0e'),MO=hex('#3a0b18'),TG=hex('#ff7c9c'),TT=hex('#fbfbf2');
  const piv={legL:[-.24,.42,0],legR:[.24,.42,0],torso:[0,.38,0],armL:[-.54,.7,0],armR:[.54,.7,0],headP:[0,.72,0]},HY=1.0;
  const mR=(x,y)=>{const ax=Math.abs(x),t=1-Math.pow(Math.min(ax/.74,1),2);const top=-.1+.07*ax*ax,bot=-.1-.5*Math.pow(Math.max(t,0),.6);return smax(smax(y-top,bot-y,.06),ax-.76,.08)};
  const head=(x,y,z)=>{y-=HY;const sx=1-.07*y;const hb=ell(x/sx,y,z,1.16,1.0,1.02)*Math.min(sx,1);let h=O(hb,GR);
    // big goofy mouth
    const cut=Math.max(mR(x,y),.2-z,-(hb+.3));h=S(h,O(cut,MO),.04);
    h=U(h,O(ell(x+.04,y+.47,z-.58,.44,.16,.32),TG),.04);
    h=U(h,O(Math.max(rr2(x,y+.1,.3,.08,.04)-.0,Math.abs(x)-.32+.0,ell(x,y,z,1.13,.97,.99)),TT),.02);
        // eyes: two big eyeballs, pupils crossing a little; heavy mischievous lids
    for(const s of[-1,1]){const cx=.37*s,cy=.38,cz=.68,r=s<0?.33:.31;let e=O(sph(x-cx,y-cy,z-cz,r),WH);
      const px=cx+(s<0?.09:-.05),py=cy+(s<0?-.02:.04),pz=cz+r*.9;e=PT(e,Math.hypot(x-px,y-py,z-pz)-r*.42,PU,.02);e=PT(e,Math.hypot(x-px+.05,y-py-.07,z-pz-.02)-.04,WH,.01);
      h=U(h,e,.05);
      const lid=Math.max(sph(x-cx,y-cy,z-cz,r+.045),-(y-cy-(s<0?.2:.12)+(s<0?.22:.26)*(x-cx)*-s));h=U(h,O(lid,GR),.03)}
    // antenna stalk + bobble
    let a=O(cap(x,y,z,0,.9,-.05,.07,1.28,-.08,.09,.06),GR);a=U(a,O(sph(x-.09,y-1.42,z+.09,.19),GR),.06);h=U(h,a,.08);
    // cheeks
    for(const s of[-1,1])h=U(h,O(sph(x-.66*s,y+.2,z-.6,.18),GR),.18);
    return h};
  const torso=(x,y,z)=>{let d=O(ell(x,y-.24,z,.5,.4,.43),GR);d=U(d,O(ell(x,y-.04,z,.43,.2,.36),GR),.12);d=U(d,O(cap(x,y,z,0,.3,0,0,.5,0,.26),GR),.1);
    d=PT(d,ell(x,y-.22,z-.32,.3,.26,.2),hex('#8be35c'),.08);return d};
  const arm=s=>(x,y,z)=>{x*=s;let d=O(cap(x,y,z,0,0,0,.07,-.2,.03,.16,.15),GR);d=U(d,O(sph(x-.1,y+.3,z-.04,.19),GR),.08);d=U(d,O(cap(x,y,z,-.02,-.27,.12,-.08,-.33,.18,.07,.06),GR),.04);return d};
  const leg=s=>(x,y,z)=>{x*=s;let d=O(cap(x,y,z,0,.02,0,.01,-.16,.01,.17,.19),GR);d=U(d,O(ell(x-.01,y+.29,z-.07,.25,.15,.31),GR),.1);
    for(const t of[-.11,0,.11])d=U(d,O(sph(x-.01-t,y+.32,z-.33,.08),GR),.06);return d};
  const parts={headP:{ev:head,min:[-1.3,HY-1.08,-1.1],max:[1.3,HY+1.66,1.18],cs:.025},torso:{ev:torso,min:[-.6,-.24,-.52],max:[.6,.8,.52],cs:.022},
    armL:{ev:arm(-1),min:[-.4,-.56,-.24],max:[.32,.24,.34],cs:.018},armR:{ev:arm(1),min:[-.32,-.56,-.24],max:[.4,.24,.34],cs:.018},
    legL:{ev:leg(1),min:[-.3,-.5,-.3],max:[.3,.24,.46],cs:.02},legR:{ev:leg(-1),min:[-.3,-.5,-.3],max:[.3,.24,.46],cs:.02}};
  return {piv,parts}};
function build(id,q){const fd=F[id]();if(q)for(const k in fd.parts)fd.parts[k].cs*=q;for(const k in fd.parts){const p=fd.parts[k];if(p.ev){const ev=p.ev;p.f=(x,y,z)=>ev(x,y,z)}}const all=(x,y,z)=>{let d=1e9;for(const k in fd.parts){const p=fd.piv[k];d=Math.min(d,fd.parts[k].f(x-p[0],y-p[1],z-p[2]))}return d};
  const out={piv:fd.piv,mat:fd.mat,parts:{}};for(const k in fd.parts)out.parts[k]=part(fd.parts[k],all,fd.piv[k],q&&q>1.6?1:2);return out}
return {build,has:id=>!!F[id],F}}
// the builder reads the library up to here:
// const FIGLIB=FIGFACTORY();
