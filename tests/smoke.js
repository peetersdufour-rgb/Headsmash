// smoke: equip a skin, play a few seconds of a match, check errors and the player's material
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:844,height:390},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await ctx.addInitScript(MODE=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:500,xp:2000,owned:['robot','classic','robot~gold','robot~lava','ninja','ninja~gold'],skin:'robot',skv:{robot:'robot~lava'},fx:'classic',map:'city',mode:MODE,abil:['shield','jump']}))},process.env.MODE||'classic');
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e.stack||e).slice(0,400)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,300))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:120000});
const E=s=>p.evaluate(s=>__ev(s),s);
await E("for(const id of['lvup','unlock'])$(id).classList.add('hide');save.fresh=false;save.pend=[];save.pendMaps=[];MATCH={mode:'classic',map:save.map};startGame();0");
await p.waitForTimeout(4000);
console.log(await E("JSON.stringify({state,hue:player.hue,mat:player.c?player.c.body.children[0].children[0].material.userData.fin:null,heads:heads.length,botFins:heads.filter(h=>h.hue>=1000).map(h=>h.skin+'@'+h.hue)})"));
await p.screenshot({path:'shots/smoke_game.png'});
await E("for(const h of heads)if(h.bot){h.hue=FIN.chrome}0");
console.log(errs.length?errs:'no errors');await b.close()})();
