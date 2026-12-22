// world bars: migration from World Points, cap per round, leaving banks the bar, parties and Multiplayer never fill it, worlds open in order
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log('PASS',m)}else{bad++;console.log('FAIL',m)}};
async function page(save){const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await ctx.addInitScript(s=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-save',JSON.stringify(s))},save);
  const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(String(e)));await p.goto('http://localhost:8765/index.html');
  await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});p.E=x=>p.evaluate(x=>__ev(x),x);return p}
const base={v:4,tut:1,cbt:1,map:'city',coins:0,owned:['robot','classic'],skin:'robot',fx:'classic',abil:['shield','jump']};
// 1. migration: a save from the World Points build
let p=await page({...base,maps:['city','tropical'],wp:75000+150000});
let w=await p.E('JSON.stringify(save.wbar)');T(w===JSON.stringify({city:75000,tropical:70000}),'open worlds full, the furthest keeps its share (tropical 50% of the way to Frozen): '+w);
T((await p.E('save.maps.join()'))==='city,tropical','no world opened or lost by the move');T((await p.E('wbFront()'))==='tropical','journey at Tropical');
await p.E('save.wbar=null;pgDefaults(save)');T((await p.E('JSON.stringify(save.wbar)'))===w,'migration repeats the same (idempotent from the save)');
await p.context().close();
p=await page({...base,maps:['city'],wp:999999});w=await p.E('save.wbar.city');T(w===Math.round(.95*75000),'a full WP bar without the next world open stays just short: '+w);
T((await p.E('save.maps.join()'))==='city','and does not open it by itself');await p.context().close();
p=await page({...base,maps:['city','tropical','frozen','neon','royal'],wp:2e6});T((await p.E('JSON.stringify(save.wbar)'))===JSON.stringify({city:75000,tropical:140000,frozen:150000,neon:220000}),'every world open: every bar full');
T((await p.E('wbFront()'))==='royal','journey at the last world');await p.context().close();
// 2. a round, capped; leaving banks; Classic never fills
p=await page({...base,maps:['city']});
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);T(await p.E('SOLOB.on&&SOLOB.T===75000'),'Solo round tracks the city bar');
T((await p.E('timeLeft|0'))>=299,'5-minute Suburban City round');
await p.E('player.score=20000');await p.waitForTimeout(200);await p.E('leaveMatch()');await p.waitForTimeout(300);T((await p.E('save.wbar.city'))===20000,'leaving keeps what the round added');
T((await p.E('save.matches'))===0,'leaving pays no match');
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);await p.E('player.score=99999');await p.E('endGame()');await p.waitForTimeout(300);
T((await p.E('save.wbar.city'))===65000,'one round adds at most 60%: 20000+45000');T((await p.E('save.maps.join()'))==='city','65000 of 75000 opens nothing');
await p.E("$('end').classList.add('hide');state='menu'");
await p.E("MATCH={mode:'classic',map:'city'};startGame()");await p.waitForTimeout(300);T(!(await p.E('SOLOB.on')),'Classic has no world bar');await p.E('player.score=99999');await p.E('endGame()');await p.waitForTimeout(300);
T((await p.E('save.wbar.city'))===65000,'Classic adds nothing to the bar');await p.E("$('end').classList.add('hide');state='menu'");
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);await p.E('player.score=10000');await p.waitForFunction(()=>__ev('SOLOB.got'),null,{timeout:10000}).catch(()=>{});
{const mj=await p.E('save.maps.join()');T(mj==='city,tropical','filling the bar mid-round opens Tropical at once: '+mj)}T((await p.E('save.pendMaps.join()'))==='tropical','and queues its celebration for the lobby');
await p.E('endGame()');await p.waitForTimeout(300);T((await p.E('LASTR.newW.join()'))==='tropical','results know the round opened it');T((await p.E('save.wbar.city'))===75000,'bar full');
await p.E("$('end').classList.add('hide');state='menu'");
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);await p.E('player.score=50000');await p.E('endGame()');await p.waitForTimeout(300);
T((await p.E('save.wbar.city'))===75000&&(await p.E('LASTR.newW.length'))===0,'a finished world stays full and opens nothing twice');T((await p.E('save.wbar.tropical|0'))===0,'and does not fill the next world');
await p.E("$('end').classList.add('hide');state='menu'");
await p.E("MATCH={mode:'solo',map:'tropical'};startGame()");await p.waitForTimeout(300);T((await p.E('timeLeft|0'))>=359,'6-minute Tropical round');
await p.E('player.score=1e6');await p.E('endGame()');await p.waitForTimeout(300);T((await p.E('save.wbar.tropical'))===84000,'Tropical capped at 60% of 140000');
T((await p.E("$('rank').textContent"))==='60%','results header shows the bar');
await p.reload();await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});
T((await p.E('JSON.stringify(save.wbar)'))===JSON.stringify({city:75000,tropical:84000}),'bars kept after a reload');
T((await p.E('save.maps.join()'))==='city,tropical','worlds kept after a reload');
console.log('errors',p.errs);await b.close();console.log(bad?bad+' FAILED':'ALL PASS',ok)})();
