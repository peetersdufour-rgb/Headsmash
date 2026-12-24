// The Candy Kingdom pack, unpacked by the game's own code (ckUnpack and gunz are taken out of index.html), written as plain bytes for
// tests/candycheck.py, which compares every model and the ground with the files Codex delivered.
//   node tests/candycheck.js <folder for the bytes> && python3 -I tests/candycheck.py <package> <add-on> [<add-on> ...] <that folder>
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const out=process.argv[2],root=path.join(__dirname,'..'),src=fs.readFileSync(path.join(root,'index.html'),'utf8');
const cut=(a,b)=>{const i=src.indexOf(a);if(i<0)throw Error('not found: '+a);return src.slice(i,src.indexOf(b,i))};
const ckUnpack=eval('('+cut('function ckUnpack(','\n')+src.slice(src.indexOf('\n',src.indexOf('function ckUnpack(')),src.indexOf('return o}',src.indexOf('function ckUnpack('))+9)+')');
const gz=cut('function gunz(','\nfunction '),gunz=eval('('+gz.trim().replace(/\n\/\/[^\n]*$/,'')+')');
const A=path.join(root,'assets/candy/');let bad=0;
const rd=(f)=>{const b=fs.readFileSync(A+f),z=zlib.gunzipSync(b),g=Buffer.from(gunz(new Uint8Array(b)));if(!z.equals(g)){console.log('gunz() differs from zlib on',f);bad++}return new Uint8Array(z)};
const kit=JSON.parse(fs.readFileSync(A+'kit.json')),G=[];for(const r of kit.geoms)G.push(r[0],r[1]);
fs.mkdirSync(out,{recursive:true});let t=process.hrtime.bigint();const u=rd('kit.bin.gz');t=process.hrtime.bigint();const o=ckUnpack(u,G,kit.sec);console.log('kit unpacked in',Number(process.hrtime.bigint()-t)/1e6|0,'ms,',o.byteLength,'bytes');fs.writeFileSync(path.join(out,'kit.raw'),Buffer.from(o));
for(const k of['solo','classic','royale']){const L=JSON.parse(fs.readFileSync(A+k+'.json')),g=[];for(const r of L.gnd)g.push(r[0],r[1]);fs.writeFileSync(path.join(out,k+'.raw'),Buffer.from(ckUnpack(rd(k+'.bin.gz'),g,L.gsec)))}
process.exit(bad?1:0);
