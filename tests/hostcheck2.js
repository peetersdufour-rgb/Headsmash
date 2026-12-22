// hosted test copy, build 2026-12-21a: fresh visitor sees the daily chest, collects it, the new Suburban City kit loads (gzipped), home shows the world bar
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const URL='https://peetersdufour-rgb.github.io/Headsmash/test/';
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
await ctx.route(/cdnjs\.cloudflare\.com\/.*three\.min\.js/,r=>r.fulfill({status:200,contentType:'application/javascript',body:fs.readFileSync(__dirname+'/site/three.min.js')}));
await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
const p=await ctx.newPage();const errs=[],req=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
p.on('response',r=>{if(/suburban/.test(r.url()))req.push(r.url().split('/').pop().split('?')[0]+' '+r.status())});
const t0=Date.now();await p.goto(URL,{timeout:120000});
await p.waitForFunction(()=>{const d=document.getElementById('dchest');return d&&!d.classList.contains('hide')},null,{timeout:180000}).catch(()=>{});
const chest=await p.evaluate(()=>!document.getElementById('dchest').classList.contains('hide'));console.log('chest shown on first visit:',chest,((Date.now()-t0)/1000).toFixed(1)+'s');
await p.waitForTimeout(1500);await p.screenshot({path:__dirname+'/shots/host_chest.png'});
const c0=await p.evaluate(()=>document.getElementById('cv')?.textContent||'');
if(chest){await p.click('#dcGo');await p.waitForTimeout(1500);console.log('after open:',await p.evaluate(()=>document.getElementById('dcIn').textContent));await p.click('#dcGo');await p.waitForTimeout(1200)}
await p.waitForTimeout(8000);await p.screenshot({path:__dirname+'/shots/host_home.png'});
console.log('home:',await p.evaluate(()=>({wj:document.getElementById('wjPanel').getAttribute('aria-label'),build:document.title,play:document.querySelector('#play small').textContent})));
console.log('map files:',req.join(', '));console.log('errors:',errs);await b.close()})();
