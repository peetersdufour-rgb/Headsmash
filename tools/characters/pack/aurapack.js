// node aurapack.js <folder of aura.py> <files folder> id … : the aura skins with few triangles, in the characters' own file format -> <id>.a.bin.gz
const {MeshoptSimplifier:MS}=require('meshoptimizer'),F=require('./chfile.js'),fs=require('fs'),zlib=require('zlib');
MS.ready.then(()=>{const [,,src,out,...ids]=process.argv;for(const id of ids){const J=JSON.parse(fs.readFileSync(src+'/'+id+'.json')),R={};let tt=0;
  const P=new Float32Array(J.P),N=new Float32Array(J.N),PV=[0,.38,0];
  const [I]=MS.simplifyWithAttributes(new Uint32Array(J.I),P,3,N,3,[.2,.2,.2],null,4200*3,.05,[]),m=new Map(),V=[],T=[];for(const i of I){let j=m.get(i);if(j===undefined){m.set(i,j=V.length);V.push(i)}T.push(j)}tt=T.length/3;const n=V.length,a=(s,f)=>{const o=new Float32Array(n*s);for(let i=0;i<n;i++)for(let j=0;j<s;j++)o[i*s+j]=f(V[i],j);return o};
  // all of it in the place of the body; the other parts hold nothing. The light byte says how much a point goes with the head
  for(const k of F.K)R[k]={P:new Float32Array(9),N:new Float32Array(9).fill(1),C:new Float32Array(9),E:new Float32Array(3),M:new Float32Array(6),X:new Float32Array(6),I:new Uint32Array([0,1,2])};
  R.torso={P:a(3,(i,j)=>P[i*3+j]-PV[j]),N:a(3,(i,j)=>N[i*3+j]),C:new Float32Array(n*3).fill(1),E:a(1,i=>J.W[i]),M:new Float32Array(n*2),X:new Float32Array(n*2),I:new Uint32Array(T)};
  const z=zlib.gzipSync(F.pack(R,{c:[],h:0,fx:0}),{level:9});fs.writeFileSync(out+'/'+id+'.a.bin.gz',z);
  // the same for the studio pictures
  const r=R.torso,g={P:[...r.P].map(v=>+v.toFixed(4)),N:[...r.N].map(v=>+v.toFixed(3)),W:[...r.E].map(v=>+v.toFixed(3)),I:T};fs.writeFileSync(src+'/'+id+'.a.json',JSON.stringify(g));console.log(id,tt,'triangles',(z.length/1024).toFixed(1)+' KB')}});
