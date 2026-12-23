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
let w=await p.E('JSON.stringify(save.wbar)');T(w===JSON.stringify({city:50000,tropical:70000}),'open worlds full, the furthest keeps its share (tropical 50% of the way to Frozen): '+w);
T((await p.E('save.maps.join()'))==='city,tropical','no world opened or lost by the move');T((await p.E('wbFront()'))==='city','the journey shows the only released world');
await p.E('save.wbar=null;pgDefaults(save)');T((await p.E('JSON.stringify(save.wbar)'))===w,'migration repeats the same (idempotent from the save)');
await p.context().close();
p=await page({...base,maps:['city'],wp:999999});w=await p.E('save.wbar.city');T(w===Math.round(.95*50000),'a full WP bar without the next world open stays just short: '+w);
T((await p.E('save.maps.join()'))==='city','and does not open it by itself');await p.context().close();
p=await page({...base,maps:['city','tropical','frozen','neon','royal'],wp:2e6});T((await p.E('JSON.stringify(save.wbar)'))===JSON.stringify({city:50000,tropical:140000,frozen:150000,neon:220000}),'every world open: every bar full');
await p.context().close();
// 1b. Suburban City was rebalanced from 75,000 to 50,000: every saved bar keeps its share
for(const [was,want,n]of[[30000,20000,'40% stays 40%'],[75000,50000,'full stays full'],[74990,49993,'almost full stays short of full'],[0,0,'empty stays empty']]){
  p=await page({...base,maps:['city'],wbar:{city:was}});w=await p.E('save.wbar.city');T(w===want,n+': '+was+' of 75000 -> '+w+' of 50000');
  await p.E('persist()');await p.reload();await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});T((await p.E('save.wbar.city'))===want,'  and is not scaled a second time');await p.context().close()}
// 2. a round, capped; leaving banks; Classic never fills
p=await page({...base,maps:['city']});
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);T(await p.E('SOLOB.on&&SOLOB.T===50000'),'Solo round tracks the city bar');
{const s=await p.E('timeLeft');T(s>178&&s<=180,'3-minute round: '+s.toFixed(1))}
await p.E('player.score=10000');await p.waitForTimeout(200);await p.E('leaveMatch()');await p.waitForTimeout(300);T((await p.E('save.wbar.city'))===10000,'leaving keeps what the round added');
T((await p.E('save.matches'))===0,'leaving pays no match');
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);await p.E('player.score=99999');await p.E('endGame()');await p.waitForTimeout(300);
T((await p.E('save.wbar.city'))===40000,'one round adds at most 60%: 10000+30000');T((await p.E('save.maps.join()'))==='city','40000 of 50000 opens nothing');
await p.E("$('end').classList.add('hide');state='menu'");
await p.E("MATCH={mode:'classic',map:'city'};startGame()");await p.waitForTimeout(300);T(!(await p.E('SOLOB.on')),'Classic has no world bar');T((await p.E('timeLeft|0'))>=119,'Classic still runs 2 minutes');await p.E('player.score=99999');await p.E('endGame()');await p.waitForTimeout(300);
T((await p.E('save.wbar.city'))===40000,'Classic adds nothing to the bar');await p.E("$('end').classList.add('hide');state='menu'");
// 3. the bar fills while the next world is not out: nothing opens, nothing is queued, the tracker and the results say so
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);await p.E('player.score=10000');await p.waitForFunction(()=>__ev('SOLOB.got'),null,{timeout:10000}).catch(()=>{});await p.waitForTimeout(700);
T((await p.E('save.maps.join()'))==='city'&&(await p.E('save.pendMaps.length'))===0,'a full bar opens no unreleased world');
T((await p.E("$('wpN').textContent"))==='World Complete — Next World Coming Soon','the tracker says: '+await p.E("$('wpN').textContent"));
await p.E('endGame()');await p.waitForTimeout(300);T((await p.E('LASTR.newW.length'))===0&&(await p.E('LASTR.bar.soon')),'the results know the next world is not out');T((await p.E('save.wbar.city'))===50000,'bar full');
T((await p.E("$('of').textContent"))==='World Complete'&&(await p.E("$('rank').textContent"))==='100%','results header: World Complete');
const c0=await p.E('({c:save.coins,x:save.xp})');await p.E("$('end').classList.add('hide');state='menu'");
await p.E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(300);await p.E('player.score=5000');await p.E('endGame()');await p.waitForTimeout(300);
{const c1=await p.E('({c:save.coins,x:save.xp})');T(c1.c>c0.c&&c1.x>c0.x,'a complete world still pays coins (+'+(c1.c-c0.c)+') and XP (+'+(c1.x-c0.x)+')')}
T((await p.E('save.wbar.city'))===50000&&(await p.E('LASTR.newW.length'))===0,'and its bar stays full');T((await p.E('save.wbar.tropical|0'))===0,'and does not fill the next world');
await p.E("$('end').classList.add('hide');state='menu'");
await p.reload();await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});
T((await p.E('JSON.stringify(save.wbar)'))===JSON.stringify({city:50000}),'bars kept after a reload');
// 4. the day the next world is released it opens by itself and its celebration is queued
await p.E("PLAYABLE.push('tropical');pgWorldSync(save);persist()");
T((await p.E('save.maps.join()'))==='city,tropical'&&(await p.E('save.pendMaps.join()'))==='tropical','released: the saved full bar opens Tropical and queues its celebration');
await p.E("MATCH={mode:'solo',map:'tropical'};startGame()");await p.waitForTimeout(300);T((await p.E('SOLOB.T'))===140000&&(await p.E('timeLeft|0'))>=179,'a later world gets its own bar and the same three minutes');
await p.E('player.score=1e6');await p.E('endGame()');await p.waitForTimeout(300);T((await p.E('save.wbar.tropical'))===84000,'Tropical capped at 60% of 140000');
T((await p.E("$('rank').textContent"))==='60%','results header shows its bar');await p.context().close();
// 5. worlds opened by an older build: kept in the save, not playable
p=await page({...base,map:'tropical',maps:['city','tropical'],wbar:{city:75000,tropical:21000},mm:{tropical:3},bestW:{tropical:9000}});
T((await p.E('save.maps.join()'))==='city,tropical'&&(await p.E('save.wbar.tropical'))===21000&&(await p.E('save.mm.tropical'))===3&&(await p.E('save.bestW.tropical'))===9000,'an unlocked world, its bar, stars and best score stay in the save');
await p.E('playSolo()');await p.waitForTimeout(400);T((await p.E('MAPID'))==='city'&&(await p.E('MATCH.map'))==='city','but Solo plays Suburban City');await p.E('leaveMatch()');await p.waitForTimeout(200);
{const seen=new Set();for(let i=0;i<6;i++){await p.E("playMP('"+(i%2?'royale':'classic')+"')");await p.waitForTimeout(250);seen.add(await p.E('MAPID'));await p.E('briEnd&&briEnd();leaveMatch()');await p.waitForTimeout(120)}T([...seen].join()==='city','Classic and Battle Royale only use released worlds: '+[...seen])}
T((await p.E("ptCfg({mode:'classic',map:'royal'}).map"))==='city','a party cannot be set to an unreleased world');
console.log('errors',p.errs);await b.close();console.log(bad?bad+' FAILED':'ALL PASS',ok)})();
