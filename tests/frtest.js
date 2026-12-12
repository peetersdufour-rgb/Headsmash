// profile frames and banners: lobby avatar, Profile screen (pickers), Stats header; equips persist
const {chromium}=require('playwright');
const W=+process.env.W||390,H=+process.env.H||844,TAG=process.env.TAG||'';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1,hasTouch:true,isMobile:W<700});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:2500,xp:9000,tut:2,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',mode:'classic',abil:['shield','jump'],
    frames:['fr_wood','fr_neon','fr_gold'],banners:['bn_sky','bn_beach'],frame:'fr_neon',banner:'bn_beach',icon:''}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e.stack||e).slice(0,500)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,300))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:180000});
const E=s=>p.evaluate(s=>__ev(s),s);const out={};
await E("for(const id of['lvup','unlock','tutDone'])$(id).classList.add('hide');save.fresh=false;save.pend=[];save.pendMaps=[];0");await p.waitForTimeout(800);
out.lobby=await E("JSON.stringify({cls:$('profAv').className,sty:$('profAv').getAttribute('style').slice(0,90),frame:save.frame,banner:save.banner,frames:save.frames,banners:save.banners})");
await p.screenshot({path:`shots/fr_${TAG}lobby.png`,clip:{x:0,y:0,width:W,height:Math.min(260,H)}});
await E("meOpen();0");await p.waitForTimeout(700);await p.screenshot({path:`shots/fr_${TAG}me.png`});
out.me=await E("JSON.stringify({card:document.querySelector('.mecard').className,av:document.querySelector('.mecard .pav').className,frames:[...document.querySelectorAll('.pick.frames button')].map(b=>b.dataset.v+(b.classList.contains('on')?'*':'')+(b.classList.contains('plk')?'!':'')),banners:[...document.querySelectorAll('.pick.banners button')].map(b=>b.dataset.v+(b.classList.contains('on')?'*':'')+(b.classList.contains('plk')?'!':''))})");
await p.evaluate(()=>{const f=document.querySelector('.pick.frames');f.scrollIntoView({block:'start'})});await p.waitForTimeout(400);await p.screenshot({path:`shots/fr_${TAG}me_pick.png`});
// equip the gold frame by tapping it
await p.tap('.pick.frames button[data-v="fr_gold"]');await p.waitForTimeout(300);out.eqGold=await E("save.frame+' '+$('profAv').className");
// a locked frame says how to get it and does not equip
await p.tap('.pick.frames button[data-v="fr_mythic"]');await p.waitForTimeout(300);out.locked=await E("save.frame+' | '+$('meHint').textContent");
// banners
await p.tap('.pick.banners button[data-v=""]');await p.waitForTimeout(300);out.bnNone=await E("JSON.stringify({b:save.banner,card:document.querySelector('.mecard').className})");
await p.tap('.pick.banners button[data-v="bn_sky"]');await p.waitForTimeout(300);out.bnSky=await E("JSON.stringify({b:save.banner,card:document.querySelector('.mecard').className,bg:document.querySelector('.mecard').style.background.slice(0,60)})");
await p.tap('.pick.frames button[data-v=""]');await p.waitForTimeout(300);out.frNone=await E("save.frame+' '+$('profAv').className");
await p.tap('.pick.frames button[data-v="fr_neon"]');await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('.pick.frames').scrollIntoView({block:'start'}));await p.waitForTimeout(300);await p.screenshot({path:`shots/fr_${TAG}me_pick2.png`});
await E("$('meBody').scrollTop=0;0");await p.waitForTimeout(300);await p.screenshot({path:`shots/fr_${TAG}me_top.png`,clip:{x:0,y:0,width:W,height:Math.min(420,H)}});
await E("sheet('me',false);stTab='all';renderStats();sheet('stats',true);0");await p.waitForTimeout(700);await p.screenshot({path:`shots/fr_${TAG}stats.png`,clip:{x:0,y:0,width:W,height:Math.min(420,H)}});
out.stats=await E("JSON.stringify({card:document.querySelector('.sthead').className,av:document.querySelector('.sthead .pav').className})");
await p.reload();await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:180000});
out.after=await E("JSON.stringify({frame:save.frame,banner:save.banner,cls:$('profAv').className})");
console.log(JSON.stringify(out,null,1));console.log(errs.length?errs:'no errors');await b.close()})();
