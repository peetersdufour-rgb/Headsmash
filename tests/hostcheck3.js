// hosted test copy, build 2026-12-21b (destruction overhaul): the page is the new build, the debris pack and the new sound file
// load from GitHub Pages, a fresh visitor's first Play starts the tutorial on the new city, and nothing throws.
// node hostcheck3.js   (needs site/three.min.js next to it; screenshots in shots/)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const URL=process.env.URL||'https://peetersdufour-rgb.github.io/Headsmash/test/',WANT=process.env.WANT||'2026-12-21b';let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
await ctx.route(/cdnjs\.cloudflare\.com\/.*three\.min\.js/,r=>r.fulfill({status:200,contentType:'application/javascript',body:fs.readFileSync(__dirname+'/site/three.min.js')}));
await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
const p=await ctx.newPage();const errs=[],got={};p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
const failed=[];p.on('requestfailed',r=>failed.push(r.url()));
p.on('response',r=>{const u=r.url();if(/fx\/debris|audio\/sfx|suburban\/(kit|solo|tut)/.test(u))got[u.split('/').slice(-2).join('/')]=r.status()});
await p.goto(URL,{timeout:120000});
await p.waitForFunction(()=>{const d=document.getElementById('dchest');return d&&!d.classList.contains('hide')},null,{timeout:180000}).catch(()=>{});
const build=await p.evaluate(()=>fetch(location.href,{cache:'no-store'}).then(r=>r.text()).then(t=>(t.match(/BUILD='([^']+)'/)||[])[1]));
ok(build===WANT,'the test copy serves build '+build);
if(await p.evaluate(()=>!document.getElementById('dchest').classList.contains('hide'))){await p.click('#dcGo');await p.waitForTimeout(1500);await p.click('#dcGo');await p.waitForTimeout(1200)}
await p.waitForTimeout(6000);
// a new visitor may get a welcome or level card after the chest: tap through it, as a player would
for(let i=0;i<4;i++){if(await p.evaluate(()=>{const l=document.getElementById('lvup');return !!l&&!l.classList.contains('hide')})){await p.click('#luGo');await p.waitForTimeout(1200)}else break}
const k=Object.keys(got);
ok(k.some(u=>/fx\/debris\.json/.test(u)&&got[u]===200)&&k.some(u=>/fx\/debris\.bin/.test(u)&&got[u]===200),'the debris pack loads: '+k.filter(u=>/debris/.test(u)).map(u=>u+' '+got[u]).join(', '));
ok(k.some(u=>/audio\/sfx\.(json|mp3)\?v=a2/.test(u)&&got[u]===200),'the new sound file loads: '+k.filter(u=>/sfx/.test(u)).map(u=>u+' '+got[u]).join(', '));
// a fresh visitor's first Play starts the tutorial, on the new city
// the Play button pulses for a new player, so it is never 'stable': tap it directly
await p.click('#play',{force:true});await p.waitForFunction(()=>{const c=document.getElementById('tutCard');return c&&!c.classList.contains('hide')},null,{timeout:60000}).catch(()=>{});
await p.waitForTimeout(3000);await p.screenshot({path:__dirname+'/shots/host3_tut.png'});
const tut=await p.evaluate(()=>{const c=document.getElementById('tutCard');return {card:!!c&&!c.classList.contains('hide'),txt:c?c.textContent.slice(0,80):''}});
ok(tut.card,'the first Play starts the tutorial ('+tut.txt+')');
console.log('suburban files:',k.filter(u=>/suburban/.test(u)).map(u=>u+' '+got[u]).join(', '));
// the web fonts are blocked by this script (not reachable here): their 'Failed to load resource' lines are not the game's
const ownFail=failed.filter(u=>!/fonts\.(googleapis|gstatic)\.com/.test(u)),errs2=ownFail.length?errs:errs.filter(e=>!/^Failed to load resource/.test(e));
console.log('failed requests:',failed.length?failed.map(u=>u.slice(0,90)).join(', '):'none');
ok(!errs2.length,'no page errors'+(errs2.length?': '+errs2.slice(0,3).join(' | ')+' '+ownFail.slice(0,3).join(' '):''));
console.log(bad?'FAILED '+bad:'ALL PASS');await b.close();process.exit(bad?1:0)})();
