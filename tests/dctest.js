// daily chest: shown once a day, fixed contents, pauses on a missed day, day 7 cosmetic
const {chromium}=require('playwright');
(async()=>{const W=+process.env.W||390,H=+process.env.H||844;const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:2,hasTouch:true,isMobile:true});
await ctx.addInitScript(s=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('hs-test-chest','1');localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-save',JSON.stringify(s))},
  {v:4,tut:1,cbt:1,map:'city',maps:['city'],coins:0,owned:['robot','classic'],skin:'robot',fx:'classic',abil:['shield','jump']});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,300))});
const ev=x=>p.evaluate(x=>__ev(x),x);const S=__dirname+'/shots/dc_'+W+'_';let ok=0,bad=0;const T=(c,m)=>{if(c)ok++;else{bad++;console.log('FAIL',m)}};
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:120000});
await p.waitForFunction(()=>__ev("!$('dchest').classList.contains('hide')"),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(800);
T(await ev("!$('dchest').classList.contains('hide')"),'chest shown on first visit');await p.screenshot({path:S+'1.png'});
console.log(await ev("({sub:$('dcSub').textContent,inside:$('dcIn').textContent,wk:$('dcWk').textContent})"));
const c0=await ev('save.coins');await p.click('#dcGo');await p.waitForTimeout(1400);await p.screenshot({path:S+'2.png'});
T(await ev('save.coins')===c0+150,'day 1 pays 150 coins');T(await ev('save.dc.n===1&&save.dc.d===pgDay()'),'streak saved');
await p.click('#dcGo');await p.waitForTimeout(800);T(await ev("$('dchest').classList.contains('hide')"),'closed');
T(!(await ev('dcReady()')),'not again today');await ev('pgCelebrate()');await p.waitForTimeout(300);T(await ev("$('dchest').classList.contains('hide')"),'no second chest today');
// three days later (missed two): day 2, not day 1, not day 4
await ev('save.dc.d-=3;persist()');T(await ev('dcReady()'),'ready after missed days');await ev('pgCelebrate()');await p.waitForTimeout(500);
T((await ev("$('dcSub').textContent")).startsWith('Day 2'),'streak paused not reset');const x0=await ev('save.xp');await p.click('#dcGo');await p.waitForTimeout(1200);T(await ev('save.xp')===x0+120,'day 2 pays 120 XP');
await p.click('#dcGo');await p.waitForTimeout(800);
// day 7: coins and a cosmetic
await ev('save.dc.n=6;save.dc.d=pgDay()-1;persist()');await ev('pgCelebrate()');await p.waitForTimeout(600);await p.screenshot({path:S+'7.png'});
const tr0=await ev('save.trails.includes("tr_bubble")');await p.click('#dcGo');await p.waitForTimeout(1300);await p.screenshot({path:S+'7b.png'});
T(!tr0&&await ev('save.trails.includes("tr_bubble")'),'day 7 gives the week cosmetic');await p.click('#dcGo');await p.waitForTimeout(800);
// week 2 day 7 when its cosmetic is owned: shown and paid as coins
await ev('save.frames.push("fr_silver");save.dc.n=13;save.dc.d=pgDay()-1;persist()');await ev('pgCelebrate()');await p.waitForTimeout(500);
const tx=await ev("$('dcIn').textContent");T(/600 coins/.test(tx)&&/250 coins/.test(tx),'owned cosmetic shown as coins: '+tx);await p.click('#dcGo');await p.waitForTimeout(1300);await p.click('#dcGo');await p.waitForTimeout(600);
T(await ev('save.dc.n===14'),'n=14');
console.log('ok',ok,'bad',bad,'errors',errs);await b.close()})();
