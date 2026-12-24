// The far models of Suburban City: every model of the kit once more with very few triangles, for a giant who sees half the city at once.
//
// usage: HS_NODE=<a folder with node_modules/meshoptimizer 1.x> node tools/suburban_far.mjs [assets/suburban]
//
// Reads kit.json and kit.bin.gz (written by suburban_pack.py) and writes far.json and far.bin.gz next to them: the same kinds of numbers
// as the kit's own models (positions in the model's own unit cube, so a far model uses the matrix of the full one). The full model is
// looked at from 17 sides: what is never seen from outside goes, the rest is simplified, and each flat face of the far model gets the
// paint seen in its place (mostly the paint that covers most of it, a little of the average, so a wall keeps its colour). Models that are small already are left out (the game keeps drawing the full ones).
import fs from 'node:fs';import path from 'node:path';import zlib from 'node:zlib';import {createRequire} from 'node:module';import {pathToFileURL} from 'node:url';
const DIR=process.argv[2]||'assets/suburban',req=createRequire(path.join(path.resolve(process.env.HS_NODE||'.'),'x.js'));
const {MeshoptSimplifier:MS}=await import(pathToFileURL(req.resolve('meshoptimizer')).href);await MS.ready;
const K=JSON.parse(fs.readFileSync(path.join(DIR,'kit.json'))),raw=zlib.gunzipSync(fs.readFileSync(path.join(DIR,'kit.bin.gz'))),bin=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length);
const used=new Set();for(const m of['solo','classic','royale'])JSON.parse(fs.readFileSync(path.join(DIR,m+'.json'))).ids.forEach(i=>used.add(i));
// how many triangles a far model may have: by what it is and how big it stands on the screen when it is used
function budget(id,a){const d=a.dim,big=Math.max(d[0],d[1],d[2]);
  if(/^hs_road/.test(id))return a.tri>600?230:120;if(a.db==='building')return Math.round(Math.min(620,Math.max(240,190+big*9)));
  if(a.cat==='Landmarks')return 700;if(a.cat==='Vehicles'||a.db==='vehicle')return 140;if(a.cat==='Vegetation')return a.sz==='small'?52:76;
  if(/^hs_nat/.test(id))return 200;return Math.round(Math.min(260,Math.max(36,30+big*8)))}
const mesh=g=>{const r=K.geoms[g];return{P:new Int16Array(bin,r.op,r.v*3),N:new Int8Array(bin,r.on,r.v*3),C:new Uint16Array(bin,r.oc,r.v*3),R:new Uint8Array(bin,r.or,r.v*3),I:r.u32?new Uint32Array(bin,r.oi,r.i):new Uint16Array(bin,r.oi,r.i)}};
// the 17 looks: eight around at 35 degrees, eight between them at 58, one from the top. A tiny drawing machine: which triangle is seen in each dot
const VIEWS=[];for(let i=0;i<17;i++){const e=(i===16?89.9:i<8?35:58)*Math.PI/180,a=(i<8?i:i+.5)*Math.PI/4,d=[Math.cos(e)*Math.sin(a),Math.sin(e),Math.cos(e)*Math.cos(a)],r=[Math.cos(a),0,-Math.sin(a)],u=[d[1]*r[2]-d[2]*r[1],d[2]*r[0]-d[0]*r[2],d[0]*r[1]-d[1]*r[0]];VIEWS.push({d,r,u})}
const PX=112;function look(P,I,vw,fit){const n=P.length/3,X=new Float32Array(n),Y=new Float32Array(n),Z=new Float32Array(n),{d,r,u}=vw;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  for(let i=0;i<n;i++){const a=P[i*3],b=P[i*3+1],c=P[i*3+2];X[i]=a*r[0]+b*r[1]+c*r[2];Y[i]=a*u[0]+b*u[1]+c*u[2];Z[i]=a*d[0]+b*d[1]+c*d[2]}
  if(!fit){for(const v of I){x0=Math.min(x0,X[v]);x1=Math.max(x1,X[v]);y0=Math.min(y0,Y[v]);y1=Math.max(y1,Y[v])}const s=(PX-2)/Math.max(x1-x0,y1-y0,1e-6);fit={x0,y0,s}}
  const id=new Int32Array(PX*PX).fill(-1),z=new Float32Array(PX*PX).fill(-1e9);
  for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2],ax=(X[a]-fit.x0)*fit.s+1,ay=(Y[a]-fit.y0)*fit.s+1,bx=(X[b]-fit.x0)*fit.s+1,by=(Y[b]-fit.y0)*fit.s+1,cx=(X[c]-fit.x0)*fit.s+1,cy=(Y[c]-fit.y0)*fit.s+1,A=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);
    if(A<=1e-9)continue;   // turned away
    const i0=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-.5)),i1=Math.min(PX-1,Math.floor(Math.max(ax,bx,cx)-.5)),j0=Math.max(0,Math.ceil(Math.min(ay,by,cy)-.5)),j1=Math.min(PX-1,Math.floor(Math.max(ay,by,cy)-.5));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=i+.5,y=j+.5,w0=((bx-x)*(cy-y)-(cx-x)*(by-y))/A,w1=((cx-x)*(ay-y)-(ax-x)*(cy-y))/A,w2=1-w0-w1;if(w0<0||w1<0||w2<0)continue;const q=w0*Z[a]+w1*Z[b]+w2*Z[c],o=j*PX+i;if(q>z[o]){z[o]=q;id[o]=t/3}}}
  return{id,fit}}
const sub3=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]);
// a piece of a model, simplified to about T triangles: [positions, triangles]
function simp(P,C,ix,T,W){if(ix.length<=T*3)return ix;let [I]=MS.simplifyWithAttributes(ix,P,3,C,3,[W,W,W],null,T*3,1,['Permissive','Prune']);
  if(I.length>T*3*1.25||!I.length){const [J]=MS.simplifySloppy(ix,P,3,null,T*3,1);if(J.length>=T*3*.4)I=J}return I}
// lumps that run into each other (the crown of a tree, the flowers of a bed) become one skin first
function skin(P,ix,T,res){const S=MS.remesh(ix,P,3,res,[]);if(!S||S.length<36)return null;const n=S.length/3,M=new Map(),pos=[],I=new Uint32Array(n);for(let i=0;i<n;i++){const k=[0,1,2].map(j=>Math.round(S[i*3+j]*8192)).join();let q=M.get(k);if(q===undefined){q=pos.length/3;M.set(k,q);pos.push(S[i*3],S[i*3+1],S[i*3+2])}I[i]=q}
  const Q=new Float32Array(pos);let [J]=I.length<=T*3?[I]:MS.simplify(I,Q,3,T*3,1,['Prune','Regularize']);if(J.length>T*3*1.3||!J.length)[J]=MS.simplifySloppy(I,Q,3,null,T*3,1);return J.length?[Q,J]:null}
function far(id,a){const m=mesh(a.g),S=1/32767,T=budget(id,a),n=m.I.length/3;if(n<=T*1.3)return null;const nv=m.P.length/3,FP=new Float32Array(nv*3);for(let i=0;i<nv*3;i++)FP[i]=m.P[i]*S;
  const road=/^hs_road/.test(id),VW=road?VIEWS.slice(8):VIEWS,L=VW.map(v=>look(FP,m.I,v)),seen=new Uint8Array(n);for(const l of L)for(const t of l.id)if(t>=0)seen[t]=1;
  // which section each triangle belongs to: 1 a tree's trunk and branches, 2 lumps that get a skin, 0 the rest
  const kind=new Uint8Array(n),veg=a.cat==='Vegetation',lump=veg&&!/fir|palm|cactus|spruce/i.test(a.n)||/planter|bed$/i.test(a.n);if(lump)kind.fill(2);if(a.pr&&veg)for(const p of a.pr)if(p[8]===4)kind.fill(1,p[0]/3,(p[0]+p[1])/3);
  const M=new Map(),pos=[],col=[],ix=[[],[],[]];
  for(let t=0;t<n;t++){if(!seen[t]&&kind[t]!==2)continue;for(let j=0;j<3;j++){const v=m.I[t*3+j],k=m.P[v*3]+','+m.P[v*3+1]+','+m.P[v*3+2]+','+(m.C[v*3]>>10)+','+(m.C[v*3+1]>>10)+','+(m.C[v*3+2]>>10);let q=M.get(k);
    if(q===undefined){q=pos.length/3;M.set(k,q);pos.push(FP[v*3],FP[v*3+1],FP[v*3+2]);col.push(...[0,1,2].map(c=>Math.sqrt(m.C[v*3+c]/65535)))}ix[kind[t]].push(q)}}
  const P=new Float32Array(pos),C=new Float32Array(col),OP=[],OI=[],OK=[],add=(Q,I,k)=>{const b=OP.length/3;for(const x of Q)OP.push(x);for(const i of I)OI.push(b+i);for(let i=0;i<I.length;i+=3)OK.push(k||0)};
  if(ix[1].length){// a trunk: four sides from the ground up into the crown
    let y0=1e9,cy=1e9;for(const v of ix[1])y0=Math.min(y0,P[v*3+1]);for(const v of ix[ix[2].length?2:0])cy=Math.min(cy,P[v*3+1]);const top=Math.max(cy+.18,y0+.12),B=[1e9,-1e9,1e9,-1e9],U=[1e9,-1e9,1e9,-1e9];
    for(const v of ix[1]){const x=P[v*3],y=P[v*3+1],z=P[v*3+2],q=y<y0+.1?B:y<top+.05&&y>y0+.12?U:null;if(q){q[0]=Math.min(q[0],x);q[1]=Math.max(q[1],x);q[2]=Math.min(q[2],z);q[3]=Math.max(q[3],z)}}
    if(U[0]>U[1])U.splice(0,4,...B);const cx=(U[0]+U[1])/2,cz=(U[2]+U[3])/2,w=Math.min((U[1]-U[0])/2,(B[1]-B[0])/2)*.9+.01,ww=Math.min((U[3]-U[2])/2,(B[3]-B[2])/2)*.9+.01,bx=(B[0]+B[1])/2,bz=(B[2]+B[3])/2,R=(B[1]-B[0])/2*.92,Rz=(B[3]-B[2])/2*.92;
    const q=[];for(const [x,y,z,r,s] of[[bx,y0,bz,R,Rz],[cx,top,cz,w,ww]])for(const [e,f] of[[-1,-1],[1,-1],[1,1],[-1,1]])q.push(x+e*r*.8,y,z+f*s*.8);const t=[];for(let i=0;i<4;i++){const j=(i+1)%4;t.push(i,i+4,j,j,i+4,j+4)}add(q,t,1)}
  if(ix[2].length){const r=skin(P,new Uint32Array(ix[2]),T,a.sz==='small'?20:26);if(r)add(...r);else add(P,simp(P,C,new Uint32Array(ix[2]),T,.25))}
  if(ix[0].length)add(P,simp(P,C,new Uint32Array(ix[0]),T,road?1.2:veg?.25:.6));
  // faces with no area go; the paint comes from what the full model shows in the same dots
  const F=[],IX=[];for(let i=0;i<OI.length;i+=3){const t=[0,1,2].map(j=>[OP[OI[i+j]*3],OP[OI[i+j]*3+1],OP[OI[i+j]*3+2]]),c=cross(sub3(t[1],t[0]),sub3(t[2],t[0])),l=len(c);if(!(l>2e-7))continue;F.push({t,n:c.map(x=>x/l),k:OK[i/3],w:0,c:[0,0,0],r:[0,0,0],h:new Map()});IX.push(OI[i],OI[i+1],OI[i+2])}
  if(!F.length)return null;const FQ=new Float32Array(OP);let miss=0,cov=0,err=0;
  const G=VW.map((v,k)=>look(FQ,IX,v,L[k].fit)),paint=t=>{const v=m.I[t*3],w=m.I[t*3+1],x=m.I[t*3+2];return[0,1,2].map(j=>(m.C[v*3+j]+m.C[w*3+j]+m.C[x*3+j])/196605)};const PC=new Map(),pc=t=>{let c=PC.get(t);if(!c)PC.set(t,c=paint(t));return c};
  for(let k=0;k<VW.length;k++)for(let o=0;o<PX*PX;o++){const f=G[k].id[o],t=L[k].id[o];if(t>=0)cov++;if((f>=0)!==(t>=0))miss++;if(f<0||t<0)continue;const q=F[f],c=pc(t),v=m.I[t*3];if(q.k&&kind[t]!==1)continue;q.w++;for(let j=0;j<3;j++){q.c[j]+=c[j];q.r[j]+=m.R[v*3+j]/255}const hk=c.map(x=>Math.round(Math.sqrt(x)*14)).join();let H=q.h.get(hk);if(!H)q.h.set(hk,H=[0,0,0,0]);H[0]++;for(let j=0;j<3;j++)H[j+1]+=c[j]}
  const mean=[0,0,0],bark=[0,0,0];let mw=0,bw=0;for(let t=0;t<n;t++)if(kind[t]===1){bw++;pc(t).forEach((x,j)=>bark[j]+=x)}for(const f of F)if(f.w){mw+=f.w;for(let j=0;j<3;j++)mean[j]+=f.c[j]}
  const V=[],J=[],D=new Map();for(const f of F){const c=f.w>2?f.c.map(x=>x/f.w):f.k&&bw?bark.map(x=>x/bw):f.w?f.c.map(x=>x/f.w):mean.map(x=>x/Math.max(1,mw)),r=f.w?f.r.map(x=>x/f.w):[.74,0,0];if(f.w>2){let H=[0];for(const x of f.h.values())if(x[0]>H[0])H=x;for(let j=0;j<3;j++)c[j]=c[j]*.3+H[j+1]/H[0]*.7}f.o=c;
    for(let j=0;j<3;j++){const q=[...f.t[j].map(x=>Math.round(Math.max(-1,Math.min(1,x))*32767)),...f.n.map(x=>Math.round(x*127)),...c.map(x=>Math.round(Math.min(1,x)*65535)),...r.map(x=>Math.round(Math.min(1,x)*255))],k=q.join();let o=D.get(k);if(o===undefined){o=V.length;D.set(k,o);V.push(q)}J.push(o)}}
  for(let k=0;k<VW.length;k++)for(let o=0;o<PX*PX;o++){const f=G[k].id[o],t=L[k].id[o];if(f<0||t<0)continue;const c=pc(t),q=F[f].o;err+=Math.abs(Math.sqrt(c[0])-Math.sqrt(q[0]))+Math.abs(Math.sqrt(c[1])-Math.sqrt(q[1]))+Math.abs(Math.sqrt(c[2])-Math.sqrt(q[2]))}
  return{V,J,n,miss:miss/cov,err:err/cov/3}}
const out={v:1,far:{}},B=[];let off=0,t0=0,t1=0;const put=a=>{const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength);B.push(b);off+=b.length;const p=(4-off%4)%4;if(p){B.push(Buffer.alloc(p));off+=p}};
const ids=[...used].sort().filter(i=>!process.env.ONLY||new RegExp(process.env.ONLY).test(i));
for(const id of ids){const a=K.assets[id],f=far(id,a);if(!f)continue;const v=f.V.length,q=(s,T)=>{const o=off;put(T.from(f.V.flatMap(x=>x.slice(s,s+3))));return o};
  const r=[v,f.J.length,q(0,Int16Array),q(3,Int8Array),q(6,Uint16Array),q(9,Uint8Array),off];put(Uint16Array.from(f.J));out.far[id]=r;t0+=f.n;t1+=f.J.length/3;if(process.env.LOG)console.log(id,JSON.stringify(a.n),f.n,'->',f.J.length/3,'outline',f.miss.toFixed(3),'paint',f.err.toFixed(3))}
const z=zlib.gzipSync(Buffer.concat(B),{level:9});out.bytes=off;fs.writeFileSync(path.join(DIR,'far.bin.gz'),z);fs.writeFileSync(path.join(DIR,'far.json'),JSON.stringify(out));
console.log('far models',Object.keys(out.far).length,'of',ids.length,'| triangles',t0,'->',t1,'| bytes',off,'zipped',z.length);
