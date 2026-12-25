// simp.js: one character from full quality to a given number of triangles. Shape, shine and soft shades may give a little; the lines between two
// colours (eyes, mouths, stripes) stay lines: the kit has cut the mesh along them, and points on such a line only ever move along it
const {MeshoptSimplifier:MS,MeshoptEncoder:ME}=require('meshoptimizer'),fs=require('fs'),path=require('path');
const K=['headP','torso','armL','armR','legL','legR'],NA=12;
function load(dir,id){const J=JSON.parse(fs.readFileSync(path.join(dir,id+'.json'))),B=fs.readFileSync(path.join(dir,id+'.bin')),ab=B.buffer.slice(B.byteOffset,B.byteOffset+B.length),o={piv:J.piv,parts:{}};
  for(const k of K){const p=J.parts[k],A=(n,T)=>new T(ab,p[n][0],p[n][1]);o.parts[k]=clean({P:A('P',Float32Array),N:A('N',Float32Array),C:A('C',Float32Array),E:A('E',Float32Array),M:A('M',Float32Array),X:A('X',Float32Array),I:A('I',Uint32Array),W:p.W?A('W',Uint32Array):null,A:p.A?A('A',Float32Array):null})}return o}
// where two surfaces only touch along an edge, each gets its own points there: the simplifier leaves such edges alone otherwise. The two sides of
// a colour line keep the same place (W names the shared place). Attributes: normal 3, colour 3 (square root: closer to what the eye sees),
// light 1, metal/gloss 2, effect 2, how open the place is 1
function clean(p){const n=p.E.length,W=p.W||new Uint32Array(n).map((_,i)=>i),T=[],w=i=>W[T[i]];for(let i=0;i<p.I.length;i+=3){const a=p.I[i],b=p.I[i+1],c=p.I[i+2];if(W[a]!==W[b]&&W[b]!==W[c]&&W[a]!==W[c])T.push(a,b,c)}
  const nc=T.length,E=new Map(),nx=c=>c-c%3+(c%3+1)%3;for(let c=0;c<nc;c++){const x=w(c),y=w(nx(c)),q=x<y?x*4194304+y:y*4194304+x,l=E.get(q);if(l===undefined)E.set(q,c);else if(typeof l==='number')E.set(q,[l,c]);else l.push(c)}
  const uf=new Int32Array(nc).map((_,i)=>i),f=x=>{while(uf[x]!==x)x=uf[x]=uf[uf[x]];return x},J2=(a,b)=>{const na=nx(a),nb=nx(b);if(w(a)===w(b)){uf[f(a)]=f(b);uf[f(na)]=f(nb)}else{uf[f(a)]=f(nb);uf[f(na)]=f(b)}},P=p.P;
  const tn=c=>{const t=c-c%3,a=T[t]*3,b=T[t+1]*3,d=T[t+2]*3,u=[P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],v=[P[d]-P[a],P[d+1]-P[a+1],P[d+2]-P[a+2]],r=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],s=Math.hypot(...r)||1;return r.map(x=>x/s)};
  let nm=0;for(const l of E.values()){if(typeof l==='number')continue;if(l.length===2){J2(l[0],l[1]);continue}nm++;const d0=w(l[0]),fw=l.filter(c=>w(c)===d0),bw=l.filter(c=>w(c)!==d0);for(const c of fw){if(!bw.length)break;const q=tn(c);let bi=0,bd=-9;bw.forEach((d,i)=>{const z=tn(d),s=q[0]*z[0]+q[1]*z[1]+q[2]*z[2];if(s>bd){bd=s;bi=i}});J2(c,bw.splice(bi,1)[0])}}
  // a point of the new mesh: which fan of triangles, and which side of a colour line
  const id=new Map(),src=[],off=[],fan=new Map(),cnt=new Uint16Array(n),plc=[],I=new Uint32Array(nc);for(let c=0;c<nc;c++){const r=f(c),q=r*4194304+T[c];let j=id.get(q);if(j===undefined){j=src.length;id.set(q,j);src.push(T[c]);let k=fan.get(r);if(k===undefined){k=[cnt[w(c)]++,j];fan.set(r,k)}off.push(k[0]);plc.push(k[1])}I[c]=j}
  const m=src.length,Q=new Float32Array(m*3),A=new Float32Array(m*NA);for(let i=0;i<m;i++){const s=src[i],j=i*NA,b=W[s];for(let a=0;a<3;a++){Q[i*3+a]=P[b*3+a]-p.N[b*3+a]*2e-5*off[i];A[j+a]=p.N[b*3+a];A[j+3+a]=Math.sqrt(Math.max(0,p.C[s*3+a]))}A[j+6]=p.E[s];A[j+7]=p.M[s*2];A[j+8]=p.M[s*2+1];A[j+9]=p.X[s*2];A[j+10]=p.X[s*2+1];A[j+11]=p.A?p.A[b]:1}
  return {P:Q,A,I,nm}}
// colour lines: points that share their place with another one. 2: a clear line in plain sight, points move along it only. 1: the same in the
// face (eyes, mouth, visor), where the second pass leaves it as it is. Faint ones and those deep in a crease are free (0)
function lines(P,A,k,face,box){const n=P.length/3,H=new Map(),L=new Uint8Array(n);let c=0,fc=0;for(let i=0;i<n;i++){const q=P[i*3]+','+P[i*3+1]+','+P[i*3+2],l=H.get(q);if(l)l.push(i);else H.set(q,[i])}
  for(const l of H.values()){if(l.length<2)continue;let d=0;const o=A[l[0]*NA+11];for(let x=1;x<l.length;x++){const i=l[0]*NA,j=l[x]*NA;d=Math.max(d,Math.abs(A[i+3]-A[j+3])/.2,Math.abs(A[i+4]-A[j+4])/.2,Math.abs(A[i+5]-A[j+5])/.2,Math.abs(A[i+6]-A[j+6])/.2,Math.abs(A[i+7]-A[j+7])/.4,Math.abs(A[i+8]-A[j+8])/.5,Math.abs(A[i+9]-A[j+9])/.3,Math.abs(A[i+10]-A[j+10])/.3)}
    if(d<1||o<.22)continue;const p=l[0]*3,f=face&&k==='headP'&&P[p+2]>.3&&(box?Math.abs(P[p])<box[0]&&P[p+1]>box[1]&&P[p+1]<box[2]:Math.abs(P[p])<1&&P[p+1]>.3&&P[p+1]<1.9);for(const i of l){L[i]=f?1:2;c++;if(f)fc++}}return [L,c,fc]}
// only the points in use
function used(r){const [m,n]=MS.compactMesh(r.I),P=new Float32Array(n*3),A=new Float32Array(n*NA);for(let i=0;i<m.length;i++){const j=m[i];if(j===0xffffffff)continue;for(let a=0;a<3;a++)P[j*3+a]=r.P[i*3+a];for(let a=0;a<NA;a++)A[j*NA+a]=r.A[i*NA+a]}return {P,A,I:r.I}}
// W: how far (in figure units) a full change of the attribute counts as a shift of the surface
const W1={n:.012,c:.05,e:.02,m:.012,x:.02},W2={n:.02,c:.1,e:.06,m:.015,x:.03};
function run(p,err,w,lock,fl){const P=p.P.slice(),B=p.A.slice(),I=p.I.slice(),s=MS.getScale(P,3);const [n,e]=MS.simplifyWithUpdate(I,P,3,B,NA,[w.n,w.n,w.n,w.c,w.c,w.c,w.e,w.m,w.m,w.x,w.x,0].map(v=>v/s),lock,0,err,fl||['ErrorAbsolute','Prune','Permissive']);return {I:I.slice(0,n),P,A:B,e}}
// surfaces nobody can ever see (hollows between a jacket and the body, the inside of a shell) are left out: each part is looked at alone from
// 80 sides, so whatever a moving arm or head may uncover stays
const DIRS=(()=>{const L=[],n=80;for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.399963;L.push([Math.cos(a)*r,y,Math.sin(a)*r])}return L})(),R=720,Z=new Float32Array(R*R),D=new Int32Array(R*R);
function seen(p){const P=p.P,I=p.I,n=P.length/3,nt=I.length/3,X=new Float32Array(n),Y=new Float32Array(n),V=new Float32Array(n),pl=new Uint32Array(n),H=new Map();let mn=[9,9,9],mx=[-9,-9,-9];
  for(let i=0;i<n;i++){const q=P[i*3]+','+P[i*3+1]+','+P[i*3+2],j=H.get(q);if(j===undefined){H.set(q,i);pl[i]=i}else pl[i]=j;for(let a=0;a<3;a++){const v=P[i*3+a];if(v<mn[a])mn[a]=v;if(v>mx[a])mx[a]=v}}const vis=new Uint8Array(n),c=mn.map((v,a)=>(v+mx[a])/2);let rd=0;for(let i=0;i<n;i++)rd=Math.max(rd,Math.hypot(P[i*3]-c[0],P[i*3+1]-c[1],P[i*3+2]-c[2]));const k=(R/2-2)/rd;
  for(const d of DIRS){const u=Math.abs(d[1])<.9?[0,1,0]:[1,0,0];let a=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]];const l=Math.hypot(...a);a=a.map(v=>v/l);const b=[d[1]*a[2]-d[2]*a[1],d[2]*a[0]-d[0]*a[2],d[0]*a[1]-d[1]*a[0]];
    for(let i=0;i<n;i++){const x=P[i*3]-c[0],y=P[i*3+1]-c[1],z=P[i*3+2]-c[2];X[i]=(x*a[0]+y*a[1]+z*a[2])*k+R/2;Y[i]=(x*b[0]+y*b[1]+z*b[2])*k+R/2;V[i]=x*d[0]+y*d[1]+z*d[2]}
    Z.fill(-1e9);D.fill(-1);
    for(let t=0;t<nt;t++){const i=I[t*3],j=I[t*3+1],q=I[t*3+2],x0=X[i],y0=Y[i],x1=X[j],y1=Y[j],x2=X[q],y2=Y[q],ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(ar<1e-9&&ar>-1e-9)continue;
      const l0=Math.ceil(Math.min(x0,x1,x2)-.5),l1=Math.floor(Math.max(x0,x1,x2)-.5),m0=Math.ceil(Math.min(y0,y1,y2)-.5),m1=Math.floor(Math.max(y0,y1,y2)-.5);if(l0>l1||m0>m1)continue;const ia=1/ar;
      for(let m=m0;m<=m1;m++)for(let o=m*R+l0,l=l0;l<=l1;l++,o++){const px=l+.5-x0,py=m+.5-y0,w1=(px*(y2-y0)-(x2-x0)*py)*ia,w2=((x1-x0)*py-px*(y1-y0))*ia;if(w1<0||w2<0||w1+w2>1)continue;const z=(1-w1-w2)*V[i]+w1*V[j]+w2*V[q];if(z>Z[o]){Z[o]=z;D[o]=ar>0?t:-2}}}
    for(let o=0;o<R*R;o++){const t=D[o];if(t>=0)vis[pl[I[t*3]]]=vis[pl[I[t*3+1]]]=vis[pl[I[t*3+2]]]=1}}
  // one ring more, so that no visible triangle is lost for being seen edge-on
  const v2=vis.slice();for(let t=0;t<nt;t++){const a=pl[I[t*3]],b=pl[I[t*3+1]],d=pl[I[t*3+2]];if(vis[a]||vis[b]||vis[d])v2[a]=v2[b]=v2[d]=1}
  const J=[];for(let t=0;t<nt;t++)if(v2[pl[I[t*3]]]&&v2[pl[I[t*3+1]]]&&v2[pl[I[t*3+2]]])J.push(I[t*3],I[t*3+1],I[t*3+2]);p.hid=nt-J.length/3;p.I=new Uint32Array(J);return p}
// first pass: takes away what cannot be noticed and what cannot be seen. e: how far the surface and the colour lines may move
function first(o,e,box,free){const F={};let t=0,l=0,h=0,fc=0;for(const k of K){let p=o.parts[k];p=used(run(p,e,W1,free>1||free&&k==='headP'?null:lines(p.P,p.A,k)[0]));const n0=p.I.length;p=used(seen(p));h+=(n0-p.I.length)/3;const [L,c,f]=lines(p.P,p.A,k,1,box);if(free>1||free&&k==='headP')for(let i=0;i<L.length;i++)if(L[i]===2)L[i]=0;F[k]={P:p.P,A:p.A,I:p.I,L};t+=p.I.length/3;l+=c;fc+=f}return {F,t,l,h,fc}}
// then the same error for every part, searched until the whole figure has about T triangles
function figure(F1,T,w){let lo=3e-4,hi=.12,best=null;const F=F1.F;
  for(let i=0;i<9;i++){const e=Math.sqrt(lo*hi),R={};let t=0;for(const k of K){R[k]=run(F[k],e,Object.assign({},W2,w||{}),F[k].L);t+=R[k].I.length/3}if(!best||Math.abs(t-T)<Math.abs(best.t-T))best={R,t,e};if(Math.abs(t-T)<T*.04)break;if(t>T)lo=e;else hi=e}return best}
// order triangles and points for the graphics chip and for packing
function tidy(r){const I=r.I.slice(),[map,n]=ME.reorderMesh(I,true,true),P=new Float32Array(n*3),A=new Float32Array(n*NA);for(let i=0;i<map.length;i++){const j=map[i];if(j===0xffffffff)continue;for(let a=0;a<3;a++)P[j*3+a]=r.P[i*3+a];for(let a=0;a<NA;a++)A[j*NA+a]=r.A[i*NA+a]}
  for(let i=0;i<n;i++){const j=i*NA,l=Math.hypot(A[j],A[j+1],A[j+2])||1;A[j]/=l;A[j+1]/=l;A[j+2]/=l}return {I,P,A,n}}
function toGeo(piv,parts,dir,id,q){const J={id,q,piv,parts:{}},bufs=[];let off=0;for(const k of K){const t=parts[k],n=t.n,o={P:t.P,N:new Float32Array(n*3),C:new Float32Array(n*3),E:new Float32Array(n),M:new Float32Array(n*2),X:new Float32Array(n*2),I:t.I};
  for(let i=0;i<n;i++){const j=i*NA;for(let a=0;a<3;a++){o.N[i*3+a]=t.A[j+a];const c=Math.min(1,Math.max(0,t.A[j+3+a]));o.C[i*3+a]=c*c}o.E[i]=Math.max(0,t.A[j+6]);o.M[i*2]=t.A[j+7];o.M[i*2+1]=t.A[j+8];o.X[i*2]=t.A[j+9];o.X[i*2+1]=t.A[j+10]}
  J.parts[k]={};for(const c of['P','N','C','E','M','X','I']){const b=Buffer.from(o[c].buffer,o[c].byteOffset,o[c].byteLength);J.parts[k][c]=[off,o[c].length];bufs.push(b);off+=b.length}}
  fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,id+'.bin'),Buffer.concat(bufs));fs.writeFileSync(path.join(dir,id+'.json'),JSON.stringify(J))}
module.exports={K,NA,load,first,figure,tidy,toGeo,run,lines,used,seen,ready:Promise.all([MS.ready,ME.ready])};
