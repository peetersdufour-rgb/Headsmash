// the live game as hosted (env URL, default the live address; WANT the build; MAP=candy: in Candy Kingdom), with the test hook added to the page on its way in
// (as sync.sh does locally; every other file comes from the host as it is): a Solo match on Suburban City or Candy Kingdom, a player of size 5
// walked through town by the bot brain in real time. Checks that things burst into their pieces from models cut in the worker,
// that nothing is squashed, and that nothing throws; saves a screenshot with pieces in the air (shots/hostburst.png).
// node hostburst.js   (needs site/three.min.js next to it, like hostcheck3.js)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const URL=process.env.URL||'https://peetersdufour-rgb.github.io/Headsmash/',WANT=process.env.WANT||'2026-12-24b',MAP=process.env.MAP||'city';let bad=0;const ok=(c,n)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true});
await ctx.route(/cdnjs\.cloudflare\.com\/.*three\.min\.js/,r=>r.fulfill({status:200,contentType:'application/javascript',body:fs.readFileSync(__dirname+'/site/three.min.js')}));
await ctx.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
const page0=u=>{const h=u.href.split('?')[0];return h===URL||h===URL+'index.html'};
await ctx.route(page0,async r=>{const res=await r.fetch();let t=await res.text();const i=t.lastIndexOf('requestAnimationFrame(loop);');if(i>0)t=t.slice(0,i)+'window.__ev=s=>eval(s);'+t.slice(i);await r.fulfill({response:res,body:t})});
await ctx.addInitScript(m=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();for(const k of['','hs-test:']){localStorage.setItem(k+'headsmash-reset','2');   // the test copy keeps its saves under names of its own
  localStorage.setItem(k+'headsmash-save',JSON.stringify({v:4,tut:1,cbt:1,coins:0,owned:['robot','classic'],skin:'robot',fx:'classic',map:m,maps:['city','candy'],abil:['shield','jump'],gq:'high'}))}},MAP);
const p=await ctx.newPage();const errs=[],got={};p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error'&&!/favicon|Failed to load resource: net::ERR_FAILED/.test(m.text()))errs.push(m.text().slice(0,200))});
p.on('response',r=>{const u=r.url();if(/suburban\/|candy|fx\/debris/.test(u))got[u.split('/').slice(-2).join('/')]=r.status()});
// requests this check blocks itself (the web fonts) fail by design; any other failed request is reported
const failed=[];p.on('requestfailed',r=>{if(!/fonts\.(googleapis|gstatic)\.com/.test(r.url()))failed.push(r.url().slice(0,120)+' '+(r.failure()||{}).errorText)});
await p.goto(URL+'?nc='+Date.now(),{timeout:120000});
await require('./tapstart')(p);
await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&typeof figLobbyOk==="function"&&figLobbyOk()&&introGone'),null,{timeout:240000,polling:500});
const E=s=>p.evaluate(s=>__ev(s),s);
ok(await E('BUILD')===WANT,'the live page is build '+await E('BUILD'));
await E("for(const id of['lvup','unlock'])$(id)&&$(id).classList.add('hide');save.fresh=false;save.pend=[];save.pendMaps=[];save.map='"+MAP+"';playSolo();0");
await p.waitForFunction(m=>__ev("state==='play'&&MAPK==='"+m+":solo'&&SUB.kit&&objs.length>0"),MAP,{timeout:240000,polling:500});
ok(true,'a Solo match in '+await E("MAPS['"+MAP+"'].n")+' starts from the published files ('+Object.keys(got).map(k=>k+' '+got[k]).join(', ')+')');
await E(`(()=>{let lo=0,hi=1e6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(Rof(m)<5)lo=m;else hi=m}player.gp=lo;player.rs=5;player.prot=1e9;player.bot=true;botProfile(player,{s:.5,tier:'me',p:'explorer'});player.think=0;window.__sq=0;window.__mx=0;return 0})()`);
let shot=false;
for(let i=0;i<40;i++){await p.waitForTimeout(500);const r=JSON.parse(await E("JSON.stringify({live:fbLive(),sq:dying.filter(o=>o.die>0&&o.dk!=='ch'&&o.dk!=='fbw'&&dxKind(o)!=='ppl'&&o.ay<.999).length})"));
  await E(`window.__sq+=${r.sq};window.__mx=Math.max(__mx,${r.live});0`);if(!shot&&r.live>150){await p.screenshot({path:__dirname+'/shots/hostburst'+(MAP==='city'?'':'_'+MAP)+'.png'});shot=true}}
const S=JSON.parse(await E("JSON.stringify({nb:FB.nb,worker:!!FB.W,st:FB.st,G:FB.G.size,MB:+(FB.bytes/1e6).toFixed(1),sq:__sq,mx:__mx,score:player.score})"));
ok(S.nb>=10&&S.worker&&S.st.cut>0&&S.st.bad===0,`things burst into their pieces: ${S.nb} bursts in 20 s, models cut in the worker (${S.st.cut} cut, ${S.G} kept, ${S.MB} MB; ${S.st.wait} waited a moment, ${S.st.late} late), at most ${S.mx} pieces in the air`);
ok(S.sq===0,'nothing squashed');
ok(S.score>0,'the smashes score as usual ('+S.score+')');
if(!shot)await p.screenshot({path:__dirname+'/shots/hostburst'+(MAP==='city'?'':'_'+MAP)+'.png'});
ok(!errs.length,'no errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
ok(!failed.length,'every request the game made loaded'+(failed.length?': '+failed.slice(0,4).join(' | '):''));
console.log(bad?'FAILED '+bad:'ALL PASS');await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('FAIL exception '+e.message);process.exit(1)});
