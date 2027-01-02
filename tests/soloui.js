// Solo screens: the Smash Power panel, the world tracker, a full bar (the next world held back), the results row and the home panel (screenshots in shots/so_*)
const {chromium}=require('playwright');
(async()=>{const W=+process.env.W||390,H=+process.env.H||844,SAVE=process.env.SAVE?JSON.parse(process.env.SAVE):{v:4,tut:1,cbt:1,map:'city',maps:['city'],coins:0,owned:['robot','classic'],skin:'robot',fx:'classic',abil:['shield','jump']};
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:2,hasTouch:true,isMobile:true});
await ctx.addInitScript(s=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-save',JSON.stringify(s))},SAVE);
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,300))});
const S=__dirname+'/shots/so_'+W+'_';const ev=x=>p.evaluate(x=>__ev(x),x);
await p.goto('http://localhost:8765/index.html');
await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});await p.waitForTimeout(1500);
console.log('home',await ev("({wbar:save.wbar,wp:save.wp,maps:save.maps,front:wbFront(),wj:$('play').getAttribute('aria-label'),full:$('wjWp').textContent})"));
await p.screenshot({path:S+'home.png'});
let bad=0;const T=(c,m)=>{if(!c)bad++;console.log((c?'PASS ':'FAIL ')+m)};
await ev('playSolo()');await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000});await p.waitForTimeout(2500);
let q=await ev("({on:SOLOB.on,T:SOLOB.T,cap:SOLOB.cap,time:timeLeft,cls:$('hud').className,lb:getComputedStyle($('lb')).display,wpt:getComputedStyle($('wpt')).display,n:$('pwN').textContent,l:document.querySelector('.pwL').textContent.trim(),w:$('wptN')?1:0,wn:$('wpN').textContent,wp:$('wpP').textContent})");
T(q.on&&q.T===45000&&q.cap===45000,'the round tracks Suburban City');T(q.time>200&&q.time<=210,'three and a half minutes ('+q.time.toFixed(0)+' s)');T(/solo/.test(q.cls)&&q.lb==='none'&&q.wpt!=='none','Solo HUD: no leaderboard, the tracker is shown');
T(q.n==='1'&&/^Smash Power/i.test(q.l),'Smash Power, tier '+q.n);T(q.wn==='Suburban City'&&/%$/.test(q.wp),'tracker: '+q.wn+' '+q.wp);
// the panel says nothing about cars or houses, and nothing pops up in the middle of the screen when a tier is reached
const G=await ev("(()=>{let g=0;while(tierIdx(Rof(g)*.96)<4)g+=5;return g})()");await ev('player.gp='+G);await p.waitForFunction(()=>__ev("$('pwN').textContent==='4'"),null,{timeout:120000}).catch(()=>{});const mid=await p.evaluate(()=>{const o=[];for(const y of[.3,.4,.5,.6])for(const x of[.3,.5,.7]){const e=document.elementFromPoint(innerWidth*x,innerHeight*y);if(e&&e.tagName!=='CANVAS'&&e.id!=='app'&&!e.closest('#abBar,#mini'))o.push(e.id||e.className)}return [...new Set(o)]});
await p.waitForTimeout(900);q=await ev("({n:$('pwN').textContent,g:$('scoreCard').className,txt:$('scoreCard').textContent})");T(q.n==='4','tier 4 shown ('+q.n+')');T(!/car|house|bus|tower|skyscraper|apartment/i.test(q.txt),'no object names in the panel');T(mid.length===0,'nothing covers the middle of the screen: '+JSON.stringify(mid));
await ev('player.score=10800');await p.waitForFunction(()=>__ev("/^2[34]%/.test($('wpP').textContent)"),null,{timeout:15000}).catch(()=>{});await p.waitForTimeout(500);await p.screenshot({path:S+'hud1.png'});q=await ev("({p:$('wpP').textContent,wb:save.wbar.city|0})");T(q.p==='24%'||q.p==='23%','10,800 points: '+q.p);
{const r=await p.evaluate(()=>{const a=document.getElementById('wpt').getBoundingClientRect();return [a.left,a.width,a.height,innerWidth]});T(r[1]>r[3]*.9&&r[2]<=30,'the tracker is wide and thin: '+r.map(x=>Math.round(x)).join(' '))}
await ev('player.score=27000');await p.waitForFunction(()=>__ev("/^60%/.test($('wpP').textContent)"),null,{timeout:15000}).catch(()=>{});await p.waitForTimeout(500);await p.screenshot({path:S+'hud2.png'});q=await ev("({p:$('wpP').textContent})");T(/^60%/.test(q.p),'the bar follows the score: '+q.p);
await ev('timeLeft=0.05');await p.waitForFunction(()=>__ev("state==='end'"),null,{timeout:20000});await p.waitForTimeout(4500);
q=await ev("({rank:$('rank').textContent,of:$('of').textContent,wb:save.wbar.city})");T(q.rank==='60%'&&q.of==='World progress'&&q.wb===27000,'results: '+JSON.stringify(q));await p.screenshot({path:S+'res1.png'});
await ev("PLAYABLE.length=1;$('again').click()");await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000});await p.waitForTimeout(2000);await p.screenshot({path:S+'hud3.png'});
await ev('player.score=18500');await p.waitForFunction(()=>__ev('SOLOB.got'),null,{timeout:15000}).catch(()=>{});await p.waitForTimeout(700);q=await ev("({got:SOLOB.got,maps:save.maps.join(),wb:save.wbar.city,t:$('wpN').textContent})");T(q.got&&q.wb===45000&&q.maps==='city'&&q.t==='World Complete — Next World Coming Soon','full bar: '+JSON.stringify(q));
{const r=await p.evaluate(()=>{const e=document.getElementById('wpN'),a=e.getBoundingClientRect(),b=document.getElementById('wpt').getBoundingClientRect();return e.scrollWidth<=e.clientWidth+1&&a.left>=b.left&&a.right<=b.right});T(r,'and the message fits the tracker')}
await p.screenshot({path:S+'unlock.png'});
await ev('timeLeft=0.05');await p.waitForFunction(()=>__ev("state==='end'"),null,{timeout:20000});await p.waitForFunction(()=>__ev("$('rsWbT')&&/World Complete/.test($('rsWbT').textContent)"),null,{timeout:25000}).catch(()=>{});await p.waitForTimeout(300);
q=await ev("({rank:$('rank').textContent,of:$('of').textContent,row:document.querySelector('#rsWbT').textContent+' / '+document.querySelector('#rsWbX').textContent})");T(q.rank==='100%'&&q.of==='World Complete'&&/Next World Coming Soon/.test(q.row),'results: '+JSON.stringify(q));await p.screenshot({path:S+'res2.png'});
await ev("$('home').click()");await p.waitForTimeout(3500);await p.screenshot({path:S+'home2.png'});
q=await ev("({front:wbFront(),wj:$('play').getAttribute('aria-label'),full:$('wjWp').textContent})");T(q.front==='city'&&q.full==='Complete'&&/Suburban City/.test(q.wj),'home, inside PLAY SOLO: '+q.wj+', '+q.full);T(errs.length===0,'no page errors');console.log(bad?'FAILED '+bad:'ALL PASS');
console.log('errors',errs.slice(0,8));await b.close()})();
