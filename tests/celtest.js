// celebrations: one after another on the same screen, but never over a page the player opened in between
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({coins:1000,owned:['robot','classic'],skin:'robot',fx:'classic',best:9000,map:'city',fresh:2}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:120000});
const E=s=>p.evaluate(s=>__ev(s),s);let bad=0;const chk=(n,c)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+n)};
const vis=id=>E(`!$('${id}').classList.contains('hide')`);
await p.waitForFunction(()=>__ev("!$('lvup').classList.contains('hide')"),null,{timeout:30000});
chk('fresh-start notice shows in the lobby',(await E('CEL'))==='f');
// queue one more level-up behind the welcome, then dismiss and at once open the World Map (a fast or slow-device tap)
await E("save.pend.length||save.pend.push({L:pgLv(),rw:[]})");const q=await E('save.pend.length+save.pendMaps.length');
await E("$('luGo').click();$('mapsBtn').click()");await p.waitForTimeout(1500);
chk('next celebration waits while the World Map is open',q>0&&!(await vis('lvup'))&&!(await vis('unlock'))&&(await vis('maps')));
await E("document.querySelector('[data-close=maps]').click()");await p.waitForFunction(()=>__ev("!$('lvup').classList.contains('hide')||!$('unlock').classList.contains('hide')"),null,{timeout:15000}).catch(()=>{});
chk('and shows once back in the lobby',(await vis('lvup'))||(await vis('unlock')));
// dismissing with nothing else opened: the next one follows straight on (results / missions flow unchanged)
await E("PLAYABLE.push('tropical');save.maps.push('tropical');save.pendMaps.push('tropical')");const wasLv=await vis('lvup');await E(wasLv?"$('luGo').click()":"$('ulLater').click()");await p.waitForFunction(()=>__ev("!$('unlock').classList.contains('hide')"),null,{timeout:8000}).catch(()=>{});
chk('the next one follows straight on when nothing else was opened',(await vis('lvup'))||(await vis('unlock')));
console.log(bad?bad+' FAILED':'all passed',errs.slice(0,4).join(' | '));await b.close()})();
