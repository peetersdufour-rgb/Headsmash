// the city's models come as a gzip file (6 MB instead of 28 MB) on every phone: unpacked by the browser, or by the page's own reader where the
// browser has none (iPhones before iOS 16.4); if the small file is missing the big one is used. The three runs must give the same bytes
const {chromium}=require('playwright');let bad=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const run=async k=>{const ctx=await b.newContext({viewport:{width:260,height:520}}),got=[],errs=[];
  await ctx.addInitScript(k=>{localStorage.setItem('headsmash-reset','2');if(k)delete window.DecompressionStream},k);if(k===2)await ctx.route('**/kit.bin.gz*',r=>r.fulfill({status:404,body:''}));
  const p=await ctx.newPage();p.on('request',r=>{if(/suburban/.test(r.url()))got.push(r.url().split('/').pop().split('?')[0])});p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:150000});await p.evaluate(()=>__ev("subLoad('solo')"));
  const r=await p.evaluate(()=>__ev("(()=>{const u=new Uint32Array(SUB.bin,0,SUB.bin.byteLength>>2);let h=0;for(let i=0;i<u.length;i++)h=(Math.imul(h,31)+u[i])|0;return {len:SUB.bin.byteLength,h,ok:subReady('solo'),err:SUB.err||''}})()"));await ctx.close();return {r,got,errs}};
const [a,c,d]=await Promise.all([run(0),run(1),run(2)]);
ok(a.r.ok&&a.r.len>2e7&&a.got.includes('kit.bin.gz')&&!a.got.includes('kit.bin'),'unpacked by the browser: '+a.r.len+' bytes from the small file');
ok(c.r.ok&&c.r.len===a.r.len&&c.r.h===a.r.h&&!c.got.includes('kit.bin'),'an older iPhone (no DecompressionStream): the same bytes, also from the small file');
ok(d.r.ok&&d.r.h===a.r.h&&d.got.includes('kit.bin'),'the small file missing: the big one is used, the same bytes');
ok(![a,c,d].some(x=>x.errs.length||x.r.err),'no errors '+[a,c,d].map(x=>x.errs.concat(x.r.err||[])).flat().join(' | '));console.log(bad?bad+' FAILED':'ALL PASS');await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('CRASH',String(e).slice(0,400));process.exit(1)});
