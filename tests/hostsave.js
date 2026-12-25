// a player of the previous live build (2026-12-22b, save version 4) opens the hosted page: everything they had is still there after the
// upgrade, smash effects are paid back, and a second visit changes nothing. Reads the save the page itself writes.
// node hostsave.js [url] [three.min.js, when the page's own copy on the CDN cannot be reached from here]
const {chromium}=require('playwright');const URL=process.argv[2]||'https://peetersdufour-rgb.github.io/Headsmash/',T=process.argv[3];let bad=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)bad++};
const OLD={v:4,coins:1234,xp:24000,lvClaim:35,tut:1,tutR:1,cbt:1,owned:['robot','classic','ninja','ninja~gold','pumpkin','confetti'],skin:'ninja',skv:{ninja:'ninja~gold'},fx:'confetti',map:'city',maps:['city','tropical','frozen'],
  titles:['rookie','street'],icons:['star','pc_robot','pc_ninja','pc_pumpkin'],abil:['magnet','double'],achD:['win1','m10','o1k'],matches:40,wins:9,best:15000,life:300000,wp:20000,st:{objs:5000,xpT:24000}};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:260,height:520},deviceScaleFactor:1,hasTouch:true,isMobile:true}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(String(e).slice(0,200)));
if(T){await c.route('**/three.min.js',r=>r.fulfill({path:T,contentType:'text/javascript'}));await c.route('**/fonts.g*/**',r=>r.abort())}
const P=/\/test\//.test(URL)?'hs-test:':'';await c.addInitScript(([s,P])=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.setItem(P+'headsmash-reset','2');localStorage.setItem(P+'headsmash-save',JSON.stringify(s))},[OLD,P]);
const visit=async()=>{await p.goto(URL);await require('./tapstart')(p);await p.waitForFunction(k=>{try{return !document.getElementById('intro')&&JSON.parse(localStorage.getItem(k)).v>=6}catch(e){return false}},P+'headsmash-save',{timeout:90000,polling:300});await p.waitForTimeout(1500);return p.evaluate(k=>JSON.parse(localStorage.getItem(k)),P+'headsmash-save')};
const A=await visit();ok(A.v===6,'the save is upgraded (version '+A.v+')');ok(A.xp===OLD.xp&&A.matches===OLD.matches&&A.wins===OLD.wins&&A.best===OLD.best,`level and record kept (${A.xp} XP, ${A.matches} matches, ${A.wins} wins, best ${A.best})`);
ok(A.owned.join()==='robot'&&A.skin==='robot'&&A.coins>=1234+3*500,'the old characters are gone and paid back in coins: '+A.coins);
ok(A.coins>OLD.coins,`coins kept, the smash effect paid back (${OLD.coins} before, ${A.coins} after)`);ok(OLD.titles.every(i=>A.titles.includes(i))&&OLD.icons.every(i=>A.icons.includes(i))&&OLD.abil.every(i=>A.abil.includes(i))&&OLD.achD.every(i=>A.achD.includes(i))&&A.wp>=OLD.wp,`titles, icons, abilities, achievements and World Points kept (${A.wp})`);
const B=await visit();ok(B.coins===A.coins&&B.xp===A.xp&&B.owned.length===A.owned.length,`a second visit changes nothing (${B.coins} coins)`);ok(!er.length,'no page errors '+er);
console.log(bad?bad+' FAILED':'ALL PASS');await b.close();process.exit(bad?1:0)})().catch(e=>{console.log('CRASH',String(e).slice(0,400));process.exit(1)});
