// chfile.js: the file format of a character in the game. Numbers are kept as differences from the one before, in planes that zip well.
// [u32 length of the text][text: JSON {n:[points, indices] per part, b:[corner xyz, size xyz] per part, c: its main colours, h: how tall, fx: 1 when a part moves or glows by itself}][planes]
const K=['legL','legR','torso','armL','armR','headP'],Q=16383;
const zz=v=>v<0?-2*v-1:2*v;
function octE(x,y,z){const s=Math.abs(x)+Math.abs(y)+Math.abs(z)||1;x/=s;y/=s;if(z<0){const a=(1-Math.abs(y))*(x<0?-1:1),b=(1-Math.abs(x))*(y<0?-1:1);x=a;y=b}return [Math.round(x*511),Math.round(y*511)]}
// parts: {k:{P,N,C,E,M,X,I}} with plain numbers (C linear, 0 to 1)
function pack(parts,extra){const H=Object.assign({n:[],b:[]},extra),pl=[];const w16=[],put=(a)=>{const lo=new Uint8Array(a.length),hi=new Uint8Array(a.length);for(let i=0;i<a.length;i++){lo[i]=a[i]&255;hi[i]=a[i]>>8}pl.push(lo,hi)};
  for(const k of K){const p=parts[k],n=p.P.length/3,m=p.I.length;if(n>65535)throw Error('too many points');const mn=[9,9,9],mx=[-9,-9,-9];for(let i=0;i<n*3;i++){const a=i%3;mn[a]=Math.min(mn[a],p.P[i]);mx[a]=Math.max(mx[a],p.P[i])}const sz=mx.map((v,a)=>Math.max(1e-4,v-mn[a]));H.n.push([n,m]);H.b.push([...mn,...sz].map(v=>+v.toFixed(5)));
    const b=H.b[H.b.length-1];for(let a=0;a<3;a++){let l=0;const d=new Uint16Array(n);for(let i=0;i<n;i++){const v=Math.min(Q,Math.max(0,Math.round((p.P[i*3+a]-b[a])/b[3+a]*Q)));d[i]=zz(v-l);l=v}put(d)}}
  for(const k of K){const p=parts[k],n=p.P.length/3,o=[new Uint16Array(n),new Uint16Array(n)];let l=[0,0];for(let i=0;i<n;i++){const e=octE(p.N[i*3],p.N[i*3+1],p.N[i*3+2]);for(let a=0;a<2;a++){o[a][i]=zz(e[a]-l[a]);l[a]=e[a]}}put(o[0]);put(o[1])}
  const u8=v=>Math.min(255,Math.max(0,Math.round(v)));
  for(let a=0;a<8;a++)for(const k of K){const p=parts[k],n=p.P.length/3,o=new Uint8Array(n);let l=0;for(let i=0;i<n;i++){const v=a<3?u8(Math.sqrt(Math.max(0,p.C[i*3+a]))*255):a===3?u8(p.E[i]*255):a<6?u8(p.M[i*2+a-4]*255):u8(p.X[i*2+a-6]*127+128);o[i]=v-l&255;l=v}pl.push(o)}
  for(const k of K){const I=parts[k].I,d=new Uint16Array(I.length);let h=0;for(let i=0;i<I.length;i++){d[i]=h-I[i];if(I[i]>=h)h=I[i]+1}put(d)}
  let t=Buffer.from(JSON.stringify(H));while(t.length%4)t=Buffer.concat([t,Buffer.from(' ')]);const l=Buffer.alloc(4);l.writeUInt32LE(t.length);return Buffer.concat([l,t,...pl.map(a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength))])}
// the reader the game uses (kept word for word the same there): P: places, N: directions, A: 8 bytes a point (colour, light, metal, gloss, two effects), I: triangles
function chUnpack(u){const L=new DataView(u.buffer,u.byteOffset).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(u.subarray(4,4+L))),R=[];let o=4+L;
  H.n.forEach(([n,m],j)=>{const b=H.b[j],P=new Float32Array(n*3);for(let a=0;a<3;a++){let x=0;const lo=o,hi=o+n,s=b[3+a]/16383;for(let i=0;i<n;i++){const z=u[lo+i]|u[hi+i]<<8;x+=z>>>1^-(z&1);P[i*3+a]=b[a]+x*s}o+=2*n}R.push({P,N:new Int16Array(n*4),A:new Uint8Array(n*8),I:new Uint16Array(m)})});
  for(const {N} of R){const n=N.length/4,p=o,q=o+n,r=o+2*n,s=o+3*n;let a=0,b=0;for(let i=0;i<n;i++){let z=u[p+i]|u[q+i]<<8;a+=z>>>1^-(z&1);z=u[r+i]|u[s+i]<<8;b+=z>>>1^-(z&1);let x=a/511,y=b/511;const c=1-Math.abs(x)-Math.abs(y);if(c<0){const t=x;x=(1-Math.abs(y))*(x<0?-1:1);y=(1-Math.abs(t))*(y<0?-1:1)}const l=32767/Math.sqrt(x*x+y*y+c*c);N[i*4]=x*l;N[i*4+1]=y*l;N[i*4+2]=c*l}o+=4*n}
  for(let a=0;a<8;a++)for(const {A} of R){let x=0;for(let i=a;i<A.length;i+=8)A[i]=x=x+u[o++]&255}
  for(const {I} of R){const m=I.length;let h=0;for(let i=0;i<m;i++){const v=h-(u[o+i]|u[o+m+i]<<8);I[i]=v;if(v>=h)h=v+1}o+=2*m}H.p=R;return H}
module.exports={K,pack,chUnpack};
