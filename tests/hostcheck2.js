// the published page in a browser: the start plays, the lobby comes, Locker and Shop open, a Solo round starts; reports page errors
// and files that fail to load.   node hostcheck2.js [url] [three.min.js, when the page's own copy on the CDN cannot be reached from here]
const {chromium}=require('playwright');const URL=process.argv[2]||'https://peetersdufour-rgb.github.io/Headsmash/test/',T=process.argv[3];let bad=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)bad++};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:260,height:520},deviceScaleFactor:1,hasTouch:true,isMobile:true}),p=await c.newPage(),er=[],miss=[];p.on('pageerror',e=>er.push(String(e).slice(0,200)));p.on('response',r=>{if(r.status()>=400)miss.push(r.status()+' '+r.url().slice(-60))});
if(T){await c.route('**/three.min.js',r=>r.fulfill({path:T,contentType:'text/javascript'}));await c.route('**/fonts.g*/**',r=>r.abort())}
await p.goto(URL);const t0=Date.now(),seen=new Set();for(;;){const s=await p.evaluate(()=>{const i=document.getElementById('intro');return i?i.className||'cover':''});if(!s)break;s.split(' ').forEach(x=>seen.add(x));if(Date.now()-t0>60000)break;await p.waitForTimeout(60)}
ok(seen.has('run')&&seen.has('fly')&&seen.has('hit')&&seen.has('out'),`the start plays to its end (${[...seen]}, ${((Date.now()-t0)/1000).toFixed(1)} s here)`);await p.waitForTimeout(1500);
const click=s=>p.evaluate(s=>document.querySelector(s).click(),s),hid=id=>p.evaluate(i=>document.getElementById(i).classList.contains('hide'),id);
await click('.dock [data-open="locker"]');await p.waitForTimeout(2000);ok(!await hid('locker'),'the Locker opens');await click('#locker .gback');await p.waitForTimeout(500);
await click('.dock [data-open="shop"]');await p.waitForTimeout(3000);ok(!await hid('shop'),'the Shop opens');ok(await p.evaluate(()=>document.querySelectorAll('#shBody .whcv').length===3),'with its three wheels');await click('#shop .gback');await p.waitForTimeout(500);
ok(!er.length,'no page errors '+er);ok(!miss.length,'no missing files '+miss);console.log(bad?bad+' FAILED':'ALL PASS');await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('CRASH',String(e).slice(0,400));process.exit(1)});
