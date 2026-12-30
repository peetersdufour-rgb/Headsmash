// world bars: migration from World Points, rescaling when a world is rebalanced, the cap per round, leaving banks the bar, Multiplayer never fills it,
// a full bar waits while the next world is not released, and opens it the day it is
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log('PASS',m)}else{bad++;console.log('FAIL',m)}};
async function page(save){const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  await ctx.addInitScript(s=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-save',JSON.stringify(s))},save);
  const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(String(e)));await p.goto('http://localhost:8765/index.html');
  await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});p.E=x=>p.evaluate(x=>__ev(x),x);return p}
const base={v:4,tut:1,cbt:1,map:'city',coins:0,owned:['robot','classic'],skin:'robot',fx:'classic',abil:['shield','jump']};
// 1. migration: a save from the World Points build
let p=await page({...base,maps:['city','tropical'],wp:75000+150000});
let w=await p.E('JSON.stringify(save.wbar)');T(w===JSON.stringify({city:45000,tropical:70000}),'open worlds full, the furthest keeps its share (tropical 50% of the way to Frozen): '+w);
T((await p.E('save.maps.join()'))==='city,tropical,candy','no world lost by the move, and Candy Kingdom, which came later, is open');T((await p.E('wbFront()'))==='candy','the journey stands at Candy Kingdom');
await p.E("save.maps=['city','tropical'];save.wbar=null;pgDefaults(save)");T((await p.E('JSON.stringify(save.wbar)'))===w,'migration repeats the same (idempotent from the save)');
await p.context().close();
p=await page({...base,maps:['city'],wp:999999});w=await p.E('save.wbar.city');T(w===Math.round(.95*45000),'a full WP bar without the next world open stays just short: '+w);
T((await p.E('save.maps.join()'))==='city','and does not open it by itself');await p.context().close();
p=await page({...base,maps:['city','tropical','frozen','neon','royal'],wp:2e6});T((await p.E('JSON.stringify(save.wbar)'))===JSON.stringify({city:45000,tropical:140000,frozen:150000,neon:220000}),'every world open: every bar full');
await p.context().close();
// 1b. Suburban City was rebalanced from 75,000 to 50,000, 35,000 and now 45,000: a saved bar keeps its points; one that takes more now keeps its share
for(const [was,want,n]of[[30000,30000,'the points stay'],[75000,45000,'full stays full'],[52000,45000,'more than it takes now is full'],[0,0,'empty stays empty']]){
  p=await page({...base,maps:['city'],wbar:{city:was}});w=await p.E('save.wbar.city');T(w===want,n+': '+was+' of 75000 -> '+w+' of 45000');T((await p.E('save.maps.join()'))===(want===45000?'city,candy':'city'),'  open: '+await p.E('save.maps.join()'));
  await p.E('persist()');await p.reload();await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});T((await p.E('save.wbar.city'))===want,'  and is not scaled a second time');await p.context().close()}
// 2. a round, capped; leaving banks; Classic never fills
p=await page({...base,maps:['city']});
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);T(await p.E('SOLOB.on&&SOLOB.T===45000'),'Solo round tracks the city bar');
{const s=await p.E('timeLeft');T(s>208&&s<=210,'3:30 round: '+s.toFixed(1))}
await p.E('player.score=10000');await p.waitForTimeout(500);
{const k=await p.evaluate(()=>JSON.parse(localStorage.getItem('headsmash-save')).wbar.city);T(k===10000,'the bar is in the save while the round still runs: '+k)}
await p.E("$('pauseBtn').click();$('pzLeave').click()");T(/bar is saved/.test(await p.E("$('pzQ').textContent")),'leaving says so: '+await p.E("$('pzQ').textContent"));
await p.E("$('pzYes').click()");await p.waitForTimeout(300);T((await p.E('save.wbar.city'))===10000,'leaving keeps what the round added');
await p.reload();await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});T((await p.E('save.wbar.city'))===10000,'and so does closing the game');
T((await p.E('save.matches'))===0,'leaving pays no match');
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);await p.E('player.score=21000');await p.E('endGame()');await p.waitForTimeout(300);
T((await p.E('save.wbar.city'))===31000,'the next round goes on from there: 10000+21000');T((await p.E('save.maps.join()'))==='city','31000 of 45000 opens nothing');
await p.E("$('end').classList.add('hide');state='menu'");
await p.E("MATCH={mode:'classic',map:'city'};startGame()");await p.waitForTimeout(300);T(!(await p.E('SOLOB.on')),'Classic has no world bar');T((await p.E('timeLeft|0'))>=119,'Classic still runs 2 minutes');await p.E('player.score=99999');await p.E('endGame()');await p.waitForTimeout(300);
T((await p.E('save.wbar.city'))===31000,'Classic adds nothing to the bar');await p.E("$('end').classList.add('hide');state='menu'");
// 3. the bar fills while the next world is not out (here: Candy Kingdom held back): nothing opens, nothing is queued, the tracker and the results say so
await p.E('PLAYABLE.length=1');
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);await p.E('player.score=15000');await p.waitForFunction(()=>__ev('SOLOB.got'),null,{timeout:10000}).catch(()=>{});await p.waitForTimeout(700);
T((await p.E('save.maps.join()'))==='city'&&(await p.E('save.pendMaps.length'))===0,'a full bar opens no unreleased world');
T((await p.E("$('wpN').textContent"))==='World Complete — Next World Coming Soon','the tracker says: '+await p.E("$('wpN').textContent"));
await p.E('endGame()');await p.waitForTimeout(300);T((await p.E('LASTR.newW.length'))===0&&(await p.E('LASTR.bar.soon')),'the results know the next world is not out');T((await p.E('save.wbar.city'))===45000,'bar full');
T((await p.E("$('of').textContent"))==='World Complete'&&(await p.E("$('rank').textContent"))==='100%','results header: World Complete');
const c0=await p.E('({c:save.coins,x:save.xp})');await p.E("$('end').classList.add('hide');state='menu'");
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);await p.E('player.score=5000');await p.E('endGame()');await p.waitForTimeout(300);
{const c1=await p.E('({c:save.coins,x:save.xp})');T(c1.c>c0.c&&c1.x>c0.x,'a complete world still pays coins (+'+(c1.c-c0.c)+') and XP (+'+(c1.x-c0.x)+')')}
T((await p.E('save.wbar.city'))===45000&&(await p.E('LASTR.newW.length'))===0,'and its bar stays full');T((await p.E('save.wbar.candy|0'))===0,'and does not fill the next world');
await p.E("$('end').classList.add('hide');state='menu'");
T((await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('headsmash-save')).wbar)))===JSON.stringify({city:45000}),'bars kept in the save');
// 4. the day the next world is released it opens by itself and its celebration is queued
await p.reload();await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});
T((await p.E('save.maps.join()'))==='city,candy'&&(await p.E('save.pendMaps.join()'))==='candy','released: the saved full bar opens Candy Kingdom and queues its celebration');
await p.E("save.map='candy';playSolo()");await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000});T((await p.E('SOLOB.T'))===160000&&(await p.E('timeLeft|0'))>=208,'Candy Kingdom has its own bar and the same time');
await p.E('player.score=96000');await p.E('endGame()');await p.waitForTimeout(300);T((await p.E('save.wbar.candy'))===96000,'96000 of 160000');
T((await p.E("$('rank').textContent"))==='60%','results header shows its bar');
// its own bar full: the third world opens
await p.E("$('again').click()");await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000});await p.E('player.score=1e6');await p.waitForFunction(()=>__ev('SOLOB.got'),null,{timeout:10000}).catch(()=>{});await p.waitForTimeout(2500);
T((await p.E('save.maps.join()'))==='city,candy,toybox','Candy Kingdom complete: Toybox Town opens');T(await p.E("paused&&!$('unlock').classList.contains('hide')&&$('ulName').textContent==='Toybox Town'"),'and shows itself');await p.E("$('ulLater').click();0");await p.waitForTimeout(300);T(await p.E("state==='play'&&!paused&&$('unlock').classList.contains('hide')&&timeLeft>100"),'Keep Smashing: the round goes on');await p.context().close();
// the last released world complete: the next one is not out yet
p=await page({...base,map:'toybox',maps:['city','candy','toybox'],wbar:{city:45000,candy:160000,toybox:339000}});await p.E("playSolo()");await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000});await p.E('player.score=1e5');await p.waitForFunction(()=>__ev('SOLOB.got'),null,{timeout:10000}).catch(()=>{});await p.waitForTimeout(700);
T((await p.E("$('wpN').textContent"))==='World Complete — Next World Coming Soon'&&(await p.E('save.maps.join()'))==='city,candy,toybox','Toybox Town complete: the next world is coming soon: '+await p.E("$('wpN').textContent"));await p.context().close();
// no limit per round: one great round fills a whole bar from nothing
p=await page({...base,maps:['city']});await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);await p.E('player.score=46000');await p.waitForFunction(()=>__ev('SOLOB.got'),null,{timeout:10000}).catch(()=>{});await p.E('endGame()');await p.waitForTimeout(6000);
T((await p.E('save.wbar.city'))===45000&&(await p.E("$('of').textContent"))==='Candy Kingdom unlocked!'&&!/max/i.test(await p.E("$('rsBody').textContent")),'one round can fill a whole bar: '+await p.E("$('of').textContent"));
await p.E("$('home').click()");await p.waitForTimeout(1500);for(let i=0;i<5&&await p.E("$('unlock').classList.contains('hide')");i++){await p.E("(()=>{const q=[...document.querySelectorAll('#luGo,#rvl button')].find(e=>e.offsetParent);if(q)q.click()})()");await p.waitForTimeout(1500)}
T(await p.E("!$('unlock').classList.contains('hide')&&$('ulName').textContent==='Candy Kingdom'"),'after the results the new world is shown');await p.context().close();
// 5. worlds opened by an older build: kept in the save, not playable
p=await page({...base,map:'tropical',maps:['city','tropical'],wbar:{city:75000,tropical:21000},mm:{tropical:3},bestW:{tropical:9000}});
T((await p.E('save.maps.join()'))==='city,tropical,candy'&&(await p.E('save.wbar.tropical'))===21000&&(await p.E('save.mm.tropical'))===3&&(await p.E('save.bestW.tropical'))===9000,'an unlocked world, its bar, stars and best score stay in the save');
await p.E('playSolo()');await p.waitForTimeout(400);T((await p.E('MAPID'))==='city'&&(await p.E('MATCH.map'))==='city','but Solo plays Suburban City');await p.E('leaveMatch()');await p.waitForTimeout(200);
{const seen=new Set();for(let i=0;i<6;i++){await p.E("playMP('"+(i%2?'royale':'classic')+"')");await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000});seen.add(await p.E('MAPID'));await p.E('briEnd&&briEnd();leaveMatch()');await p.waitForTimeout(300)}T([...seen].sort().join()==='candy,city,toybox','Classic and Battle Royale use the released worlds in turn: '+[...seen])}
T((await p.E("ptCfg({mode:'classic',map:'royal'}).map"))==='city','a party cannot be set to an unreleased world');
console.log('errors',p.errs);await b.close();console.log(bad?bad+' FAILED':'ALL PASS',ok)})();
