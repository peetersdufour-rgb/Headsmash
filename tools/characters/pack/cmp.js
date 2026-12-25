// node cmp.js out.png h ids -- dirs : the same characters from several folders, next to each other
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');(async()=>{const A=process.argv.slice(2),out=A.shift(),h=+A.shift(),i=A.indexOf('--'),ids=A.slice(0,i),dirs=A.slice(i+1),O=Object.assign({w:Math.round(h*.93),h,yaw:-24,pose:'cool',d:12,cy:1.84,el:6,nosh:0},JSON.parse(process.env.O||'{}'));
const W=3,jobs=[];for(const id of ids)for(const d of dirs)jobs.push([id,d]);await Promise.all([...Array(W)].map(async(_,w)=>{const L=jobs.filter((_,j)=>j%W===w);if(!L.length)return;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']}),p=await b.newPage({viewport:{width:900,height:900}});p.on('pageerror',e=>console.log('PE',String(e).slice(0,300)));await p.goto('file://'+path.resolve(__dirname,'studio.html'));
for(const [id,dir] of L){const d=await p.evaluate(async([id,dir,o])=>{window.GDIR=dir+'/';await loadFile(id);const r=show(id,o);G0.remove(FG[id].g);FG[id].g.traverse(m=>m.geometry&&m.geometry.dispose());delete FG[id];return r},[id,dir,O]);fs.writeFileSync(path.join(__dirname,'c_'+id+'_'+path.basename(dir)+'.png'),Buffer.from(d.split(',')[1],'base64'))}await b.close()}));
require('child_process').execFileSync('python3',['-c',`
import sys
from PIL import Image
ids=sys.argv[2].split(',');ds=sys.argv[3].split(',');I=[[Image.open('c_%s_%s.png'%(i,d)).convert('RGBA') for d in ds] for i in ids];w,h=I[0][0].size;s=Image.new('RGB',(w*len(ds),h*len(ids)),(98,104,128))
for r,R in enumerate(I):
    for c,a in enumerate(R): s.paste(a,(c*w,r*h),a)
s.save(sys.argv[1])`,out,ids.join(','),dirs.map(d=>path.basename(d)).join(',')],{cwd:__dirname})})()
