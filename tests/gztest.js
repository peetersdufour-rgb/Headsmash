const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const noDS of [false,true]){const ctx=await b.newContext({viewport:{width:390,height:844}});const got=[];
  await ctx.addInitScript(([n])=>{localStorage.setItem('headsmash-reset','2');if(n)delete window.DecompressionStream},[noDS]);
  const p=await ctx.newPage();p.on('request',r=>{if(/suburban/.test(r.url()))got.push(r.url().split('/').pop())});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});
  await p.evaluate(()=>__ev("subLoad('solo')"));const r=await p.evaluate(()=>__ev("({len:SUB.bin.byteLength,ok:subReady('solo'),err:SUB.err||''})"));
  console.log(noDS?'no DecompressionStream':'with DecompressionStream',JSON.stringify(r),got.join(' '),errs);await ctx.close()}
await b.close()})();
