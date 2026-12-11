// locker + shop: render every tab, open the detail view, and run a purchase end to end (screenshots in shots/cz_*.png)
const {chromium}=require('playwright');
const W=+(process.env.W||390),H=+(process.env.H||844),DS=+(process.env.DS||1),TAG=process.env.TAG||'';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:DS,hasTouch:true,isMobile:true});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:6000,xp:2000,tut:2,owned:['robot','classic','robot~gold','ninja','confetti'],skin:'robot',skv:{robot:'robot~gold'},fx:'classic',map:'city',mode:'classic',abil:['shield','jump'],emotes:['dance'],trails:['tr_neon']}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e.stack||e).slice(0,500)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,300))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:180000});
const E=s=>p.evaluate(s=>__ev(s),s);const shot=n=>p.screenshot({path:`shots/cz_${TAG}${n}.png`});
const art=async(sel,t)=>{try{await p.waitForFunction(s=>!document.querySelector(s+' .cart:not(.on)'),sel,{timeout:t||90000})}catch(e){console.log('art timeout',sel,await E(`document.querySelectorAll('${sel} .cart:not(.on)').length+' left, queue '+CARTQ.length`))}};
await E("for(const id of['lvup','unlock','tutDone'])$(id).classList.add('hide');save.fresh=false;save.pend=[];save.pendMaps=[];0");
await p.waitForTimeout(600);
const res={};
// ---- locker
await p.click('.row5 [data-open="locker"]',{force:true});await p.waitForTimeout(400);
for(const t of['char','skin','fx','trail','emote']){await p.click(`#lkTabs [data-tb="${t}"]`,{force:true});await p.waitForTimeout(450);await art('#lkBody');await p.waitForTimeout(300);await shot('lk_'+t);
  res['lk_'+t]=await E(`document.querySelectorAll('#lkBody .cc').length`)}
// detail of a character from the locker
await p.click('#lkTabs [data-tb="char"]',{force:true});await p.waitForTimeout(400);
await p.click('#lkBody .cc[data-i="robot"]',{force:true});await p.waitForTimeout(1500);await art('#idSk');await shot('det_robot');
res.det=await E(`JSON.stringify({on:DET.on,stage:!!LOB.stage,id:LOB.id,hv:LOB.hv,draw:LOB.draw,name:$('idN').textContent,go:$('idGo').textContent,looks:$('idSk').children.length})`);
// pick another look (locked one) and spin
await E(`const b=[...$('idSk').children].find(x=>x.classList.contains('lkd'));if(b)b.click();0`);await p.waitForTimeout(1200);await shot('det_robot_look');
res.det2=await E(`JSON.stringify({sel:DET.sel,id:LOB.id,hv:LOB.hv,go:$('idGo').textContent,st:$('idSt').textContent})`);
const st=await p.$('#idStage');const bx=await st.boundingBox();await p.mouse.move(bx.x+bx.width/2,bx.y+bx.height/2);await p.mouse.down();await p.mouse.move(bx.x+bx.width/2+120,bx.y+bx.height/2,{steps:6});await p.mouse.up();
await p.waitForTimeout(500);res.yaw=await E(`LOB.stage.yaw.toFixed(2)`);await shot('det_spun');
await p.click('#idNext',{force:true});await p.waitForTimeout(1500);res.next=await E(`DET.id+' '+$('idN').textContent`);await shot('det_next');
await p.click('#idBack',{force:true});await p.waitForTimeout(500);
// emote and trail and fx previews
await p.click('#lkTabs [data-tb="emote"]',{force:true});await p.waitForTimeout(400);await p.click('#lkBody .cc[data-i="dance"]',{force:true});await p.waitForTimeout(1800);await shot('det_emote');
res.emo=await E(`JSON.stringify({mode:LOB.stage&&LOB.stage.mode,emo:LOB.emo})`);await p.click('#idBack',{force:true});await p.waitForTimeout(400);
await p.click('#lkTabs [data-tb="trail"]',{force:true});await p.waitForTimeout(400);await p.click('#lkBody .cc[data-i="tr_neon"]',{force:true});await p.waitForTimeout(2500);await shot('det_trail');
res.trail=await E(`JSON.stringify({mode:LOB.stage&&LOB.stage.mode,live:STP.A?[...STP.A].filter((v,i)=>i%4===1&&v>0).length:-1})`);await p.click('#idBack',{force:true});await p.waitForTimeout(400);
await p.click('#lkTabs [data-tb="fx"]',{force:true});await p.waitForTimeout(400);await p.click('#lkBody .cc[data-i="confetti"]',{force:true});try{await p.waitForFunction(()=>__ev("STP.A&&[...STP.A].filter((v,i)=>i%4===1&&v>0).length>20"),null,{timeout:15000})}catch(e){console.log('no fx particles')}await p.waitForTimeout(150);await shot('det_fx');
res.fx=await E(`JSON.stringify({mode:LOB.stage&&LOB.stage.mode,live:STP.A?[...STP.A].filter((v,i)=>i%4===1&&v>0).length:-1})`);await p.click('#idBack',{force:true});await p.waitForTimeout(400);
await p.click('#locker .gback',{force:true});await p.waitForTimeout(500);
// ---- shop
await p.click('.row5 [data-open="shop"]',{force:true});await p.waitForTimeout(400);
for(const t of['feat','char','skin','fx','trail','emote','prof','bundle']){await p.click(`#shTabs [data-tb="${t}"]`,{force:true});await p.waitForTimeout(450);await art('#shBody');await p.waitForTimeout(300);await shot('sh_'+t);
  res['sh_'+t]=await E(`document.querySelectorAll('#shBody .cc,#shBody .bdc,#shBody .shf').length`)}
// buy: a character from the shop's character tab, through the confirmation dialog
await p.click('#shTabs [data-tb="char"]',{force:true});await p.waitForTimeout(400);
const c0=await E('save.coins');await p.click('#shBody .cc[data-i="pumpkin"] [data-buy]',{force:true});await p.waitForTimeout(700);await art('#buyDlg',20000);await shot('buy_dlg');
res.dlg=await E(`JSON.stringify({open:!$('buyDlg').classList.contains('hide'),t:$('bdT').textContent,b0:$('bdB0').textContent,b1:$('bdB1').textContent,yes:$('bdYes').textContent})`);
await p.click('#bdYes',{force:true});await E("$('bdYes').click();0");await p.waitForTimeout(1600);await art('#buyOk',20000);await shot('buy_ok');
res.buy=await E(`JSON.stringify({coins:save.coins,owned:save.owned.includes('pumpkin'),buys:save.st.buys,spent:save.st.spent,cele:!$('buyOk').classList.contains('hide')})`);res.c0=c0;
await p.click('#boEq',{force:true});await p.waitForTimeout(600);res.eq=await E('save.skin');
// a bundle and a too-expensive item
await p.click('#shTabs [data-tb="bundle"]',{force:true});await p.waitForTimeout(500);await art('#shBody');
await p.click('#shBody .bdc[data-i="bd_cyber"]',{force:true});await p.waitForTimeout(700);await art('#buyDlg',20000);await shot('buy_bundle');
res.bun=await E(`JSON.stringify({t:$('bdT').textContent,msg:$('bdMsg').textContent,yes:!$('bdYes').hidden,inc:$('bdInc').textContent.slice(0,200)})`);
await p.click('#bdNo',{force:true});await p.waitForTimeout(300);
// reload: purchases and equips persist
await p.reload();await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&introGone'),null,{timeout:180000});
res.after=await E(`JSON.stringify({coins:save.coins,skin:save.skin,owned:save.owned})`);
console.log(JSON.stringify(res,null,1));console.log(errs.length?errs:'no errors');await b.close()})();
