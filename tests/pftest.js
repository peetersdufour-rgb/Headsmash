// players: migration of an existing save, add / switch / rename / delete, isolation, shared device settings, reload
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844}});
// an existing player's save from before profiles existed (seeded once, not on reloads)
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({coins:1234,owned:['robot','classic','ninja'],skin:'ninja',fx:'classic',best:4321,map:'city',life:0,wins:5,matches:9,gq:'med',abil:['magnet','double']}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const load=async()=>{await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()'),null,{timeout:100000});
  await p.evaluate(()=>{const i=document.getElementById('intro');if(i)i.remove()});await p.waitForTimeout(300);await calm()};
// the welcome / level-up / new-map celebrations come first for a player with progress: tap through them like a player would
const calm=async()=>{for(let k=0;k<8;k++){await p.waitForTimeout(600);const st=await p.evaluate(()=>({lv:!document.getElementById('lvup').classList.contains('hide'),ul:!document.getElementById('unlock').classList.contains('hide')}));
  if(st.lv)await p.evaluate(()=>document.getElementById('luGo').click());else if(st.ul)await p.evaluate(()=>{const b=document.getElementById('ulLater');if(b)b.click()});else if(k>2)break}};
const E=s=>p.evaluate(s=>__ev(s),s),txt=id=>p.evaluate(id=>document.getElementById(id).textContent,id),vis=id=>p.evaluate(id=>!document.getElementById(id).classList.contains('hide'),id);
const openPicker=async()=>{await calm();await p.click('#profBtn');await p.waitForTimeout(250);await p.click('#meSw');await p.waitForTimeout(250)};
const tapDel=()=>p.evaluate(()=>document.getElementById('peDel').click());
const LS=k=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),k);
await load();const c1=await E('save.coins');
// 1. migration
ok(await txt('profNm')==='Player 1'&&(await p.evaluate(()=>__ev('save.wins')))===5&&(await txt('profTt')).length>0&&(await p.evaluate(()=>__ev('save.coins')))>=1234,'existing progress becomes "Player 1" (5 wins, coins kept plus level rewards)');
ok(!(await vis('prof')),'one player: no picker at launch');
ok((await E('save.skin'))==='ninja'&&JSON.stringify(await E('save.abil'))==='["magnet","double"]','existing character and abilities kept');
// 2. add a player through the UI
await calm();await p.click('#profBtn');await p.waitForTimeout(300);ok(await vis('me'),'player pill opens the Profile page');await p.click('#meSw');await p.waitForTimeout(300);ok(await vis('prof'),'Switch player opens "Who\'s playing?"');
ok((await p.$$('#pfList .pfc')).length===1&&!!(await p.$('#pfList .pfadd')),'list shows 1 player and "Add player"');
await p.click('#pfList .pfadd');ok(await vis('pedit'),'add opens the editor');
await p.click('#peSave');ok(await vis('pedit')&&(await E('PROF.list.length'))===1,'empty name is refused');
await p.fill('#peName','  Sam   Lee ');await p.click('#peCols .pecol:nth-child(3)');
ok((await txt('peAv'))==='S','avatar preview shows the initial');
await p.click('#peSave');
ok(!(await vis('pedit'))&&!(await vis('prof')),'saving a new player returns to the lobby');
ok(await txt('profNm')==='Sam Lee'&&(await E('save.coins'))===300&&(await E('save.wins'))===0&&(await E('save.skin'))==='robot','new player starts fresh (extra spaces tidied)');
ok(JSON.stringify(await E('save.abil'))==='["speed","smash"]','new player gets the default abilities');
const L1=await LS('headsmash-profiles');ok(L1&&L1.list.length===2&&L1.cur===L1.list[1].id&&L1.list[1].c===2,'player list saved with the chosen colour');
{const f=await LS('headsmash-save');ok(f.coins>=1234&&f.wins===5,'first player\'s save untouched');}
// 3. isolation + shared device settings
await E("save.coins+=500;save.wins=1;save.gq='low';persist();menuUI();coinsUI()");
await openPicker();ok((await p.evaluate(()=>document.querySelector('#pfList .pfc.cur small').textContent)).endsWith(' 1 win'),'"1 win" in the singular');await E("sheet('prof',false)");
await openPicker();await p.click('#pfList .pfc[data-p="a"]');
ok(await txt('profNm')==='Player 1'&&(await E('save.coins'))===c1&&(await E('save.skin'))==='ninja','switching back restores Player 1');
ok((await E('save.gq'))==='low','device settings (graphics) are shared');
const sam=L1.list[1].id;await openPicker();await p.click(`#pfList .pfc[data-p="${sam}"]`);
ok((await E('save.coins'))===800&&(await E('save.wins'))===1,'Sam\'s coins and wins kept separately');
// 4. map progress is per player: Sam lives in Candy Kingdom (files of its own, loaded behind the menus), then in a world that is still closed
const behind=(m,ms=90000)=>p.waitForFunction(m=>__ev(`MAPID==='${m}'&&objs.length>0&&(!PACKS['${m}']||MAPK==='${m}:solo')`),m,{timeout:ms}).then(()=>1,()=>0);
const closed=await E("MAPORDER.find(m=>!PLAYABLE.includes(m))"),pick=async id=>{await openPicker();await p.click(`#pfList .pfc[data-p="${id}"]`)};
await E("save.maps.includes('candy')||save.maps.push('candy');save.map='candy';persist();menuWorld('candy');clearHeads();menuUI()");
ok(await behind('candy'),'Sam chooses Candy Kingdom and it stands behind the menus');
await pick('a');ok((await E('save.map'))==='city'&&await behind('city'),'Player 1 is back on their own map (world rebuilt)');
await pick(sam);ok((await E('save.map'))==='candy'&&await behind('candy'),'Sam is back in Candy Kingdom');
await E(`save.maps.push('${closed}');save.map='${closed}';persist()`);await pick('a');ok(await behind('city'),'Player 1 in the city again');
await pick(sam);await p.waitForTimeout(1500);ok(await behind('city')&&await E(`save.maps.includes('${closed}')`),'Sam keeps '+closed+' unlocked, and plays Suburban City while that world is not finished');
// 5. reload with two players: picker opens, last player selected
await load();ok(await vis('prof'),'two players: "Who\'s playing?" opens at launch');
ok(await p.evaluate(()=>document.querySelector('#pfList .pfc.cur').dataset.p)===sam,'the last player is marked as playing');
await p.click('#pfList .pfc[data-p="a"]');ok(!(await vis('prof'))&&(await txt('profNm'))==='Player 1','one tap picks the player and closes');
// 6. rename + recolour
await openPicker();await p.click('#pfList .pfed[data-e="a"]');ok((await p.inputValue('#peName'))==='Player 1'&&!(await p.evaluate(()=>document.getElementById('peDel').hidden)),'editor prefilled, delete offered');
await p.fill('#peName','Alex');await p.click('#peCols .pecol:nth-child(4)');await p.click('#peSave');
ok(await vis('prof')&&(await p.evaluate(()=>document.querySelector('#pfList .pfc.cur b.lil').textContent))==='Alex','rename shows in the list');
await p.click('[data-close="prof"]');ok(await txt('profNm')==='Alex'&&(await p.evaluate(()=>document.querySelector('#profAv .pvi').textContent))==='A','pill shows the new name and initial');
// 7. delete (needs two taps), current player can be deleted too
await openPicker();await p.click(`#pfList .pfed[data-e="${sam}"]`);await tapDel();
ok((await E('PROF.list.length'))===2&&(await txt('peDel'))==='Tap again to delete','first tap only arms delete');
await tapDel();const L2=await LS('headsmash-profiles');
ok(L2.list.length===1&&(await LS('headsmash-save-'+sam))===null,'second tap deletes the player and their save');
ok((await E('save.coins'))===c1,'still Alex after deleting someone else');
await p.click('#pfList .pfed[data-e="a"]');ok(await p.evaluate(()=>document.getElementById('peDel').hidden),'the last player cannot be deleted');
await p.click('[data-close="pedit"]');await p.click('[data-close="prof"]');
await load();ok(!(await vis('prof'))&&(await txt('profNm'))==='Alex','one player again: no picker, name kept after reload');
// 8. typing a name does not trigger game keys; deleting the current player switches to another
await openPicker();await p.click('#pfList .pfadd');await p.type('#peName','Qe12');ok(!(await E('keys.q||keys.e')),'typing in the name box does not press game keys');
await p.click('#peSave');const L3=await LS('headsmash-profiles');ok(L3.list.length===2&&await txt('profNm')==='Qe12','third player added');
await openPicker();await p.click(`#pfList .pfed[data-e="${L3.cur}"]`);await tapDel();await tapDel();
ok((await txt('profNm'))==='Alex'&&(await E('save.coins'))===c1,'deleting the player in use switches to the remaining one');
// 9. a match still records to the right player
await E("MATCH={mode:'classic',map:save.map};startGame();paused=true;pauseDraw=0;player.score=999;endGame()");
ok((await LS('headsmash-save')).matches===10,'a finished match is saved to the current player');
console.log(fails?fails+' FAILED':'all passed',errs.slice(0,4).join(' | '));await b.close()})();
