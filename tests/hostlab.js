// the destruction lab on the hosted test copy (build 2026-12-22b and later), driven like a player: test/?lab opens the lab over the Suburban
// City with nothing covering it (daily chest, welcome cards), the House and Skyscraper buttons smash their example and the lab's
// read-out names it with its pieces, the pieces show on screen, and nothing throws.
// node hostlab.js   env URL (default the hosted test copy), WANT (build); needs site/three.min.js next to it; screenshots in shots/
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const URL=process.env.URL||'https://peetersdufour-rgb.github.io/Headsmash/test/',WANT=process.env.WANT||'2026-12-22b';let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};
fs.mkdirSync(__dirname+'/shots',{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
await ctx.route(/cdnjs\.cloudflare\.com\/.*three\.min\.js/,r=>r.fulfill({status:200,contentType:'application/javascript',body:fs.readFileSync(__dirname+'/site/three.min.js')}));
await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED/.test(m.text()))errs.push(m.text().slice(0,200))});
const failed=[];p.on('requestfailed',r=>{if(!/fonts\.(googleapis|gstatic)/.test(r.url()))failed.push(r.url())});
await p.goto(URL+'?lab',{timeout:120000});
const build=await p.evaluate(()=>fetch(location.href,{cache:'no-store'}).then(r=>r.text()).then(t=>(t.match(/BUILD='([^']+)'/)||[])[1]));
ok(build===WANT,'the test copy serves build '+build);
await p.waitForSelector('#lab .lbTop button',{timeout:240000});await p.waitForTimeout(5000);
const cover=await p.evaluate(()=>['dchest','lvup','unlock','start','pause'].filter(id=>{const e=document.getElementById(id);return e&&!e.classList.contains('hide')&&getComputedStyle(e).display!=='none'}));
ok(cover.length===0,'the lab opens with nothing covering it'+(cover.length?': '+cover.join(', '):''));
await p.screenshot({path:__dirname+'/shots/hostlab_open.png'});
for(const [k,want] of[['house','Cedar Ranch'],['sky','Sunrise Spire']]){await p.click(`#lab .lbTop button[data-k="${k}"]`);
  const t=await p.waitForFunction(w=>{const e=document.getElementById('lbInfo');return e&&e.textContent.startsWith(w+':')&&/pieces from/.test(e.textContent)&&!/^0 pieces flying/.test(e.textContent.split('\n')[1]||'')?e.textContent:null},want,{timeout:60000,polling:200}).then(h=>h.jsonValue()).catch(()=>null);
  ok(!!t,`${k}: the lab's read-out after the smash: ${t?t.replace(/\n/g,' / '):'nothing'}`);await p.waitForTimeout(400);await p.screenshot({path:__dirname+`/shots/hostlab_${k}.png`});await p.waitForTimeout(4000)}
ok(failed.length===0,'every file loads'+(failed.length?': '+failed.slice(0,3).join(' '):''));
ok(errs.length===0,'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
console.log(bad?`FAILED ${bad}`:'ALL PASS');await b.close();process.exit(bad?1:0)})();
