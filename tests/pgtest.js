// progression core: save upgrade, XP/levels, rewards once only (also across reloads), map unlocks, missions, achievements, mastery, modes, looks
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({coins:-50,owned:['robot','classic','pumpkin','pumpkin'],skin:'pumpkin',fx:'classic',map:'city',titles:['rookie','rookie'],cm:{robot:500},cmC:{robot:1},abil:['magnet','double']}))});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PE '+String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const load=async()=>{await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()'),null,{timeout:100000});
  await p.evaluate(()=>{const i=document.getElementById('intro');if(i)i.remove()});await p.waitForTimeout(300)};
const E=s=>p.evaluate(s=>__ev(s),s);
await load();
// 1. save repair and version 6
const S=await E('JSON.parse(JSON.stringify(save))');
ok(S.v===6,'save is now version 6 (got '+S.v+')');
ok(S.coins===0,'coins never below zero (got '+S.coins+')');
ok(S.owned.filter(x=>x==='pumpkin').length===1&&S.titles.filter(x=>x==='rookie').length===1,'duplicate items removed');
ok(S.icons.includes('pc_robot')&&S.icons.includes('pc_pumpkin'),'each owned character brings its portrait icon');
ok(!('cm' in S)&&!('cmC' in S),'character mastery data removed');
ok(S.xp===0&&(await E('pgLv()'))===1&&S.lvClaim===1,'level 1, no XP');
ok(Array.isArray(S.trails)&&Array.isArray(S.frames)&&Array.isArray(S.banners)&&S.trail===''&&S.st.atk===0&&S.st.dg===0&&S.st.wm,'new cosmetic lists, combat and per-mode win stats exist');
ok(JSON.stringify(S.abil)==='["magnet","double"]','equipped abilities kept');
const raw=await p.evaluate(()=>JSON.parse(localStorage.getItem('headsmash-save')));ok(raw.v===6,'the repaired save is written to storage');
// 1b. what a match pays (16 players): rank 1, 8, 16
const pay=await E("[pgPay(PRG.xp,{rank:1,n:16,score:12000},MODES.classic),pgPay(PRG.xp,{rank:8,n:16,score:8000},MODES.classic),pgPay(PRG.xp,{rank:16,n:16,score:0},MODES.classic),pgPay(PRG.coins,{rank:1,n:16,score:40000},MODES.classic)].map(p=>pgSum(p))");
ok(pay[0]===50+30+30+25,'winner, 12,000 points: 50 match + 30 points + 30 place + 25 victory = 135 XP (got '+pay[0]+')');
ok(pay[1]===50+20+16,'8th of 16, 8,000 points: 50 + 20 + 16 = 86 XP (got '+pay[1]+')');
ok(pay[2]===50,'last place, no points: the 50 XP for finishing (got '+pay[2]+')');
ok(pay[3]===20+60+40+30,'coins are capped too: at most 150 a match (got '+pay[3]+')');
ok((await E('[PRG.need(1),PRG.need(2),LVT[5],LVT[10]]')).join()===[180,280,180+280+(await E('PRG.need(3)+PRG.need(4)')),(await E('LVT[10]'))].join(),'level curve: 180 XP for level 2, 280 more for level 3');
// 2. reload: nothing is paid again
await load();const S2=await E('JSON.parse(JSON.stringify(save))');
ok(S2.coins===S.coins&&S2.xp===S.xp&&S2.owned.length===S.owned.length&&S2.lvClaim===1,'reloading pays nothing twice');
// 3. XP and multi-level rewards; map unlock queue
const c0=S2.coins;await E('pgAddXP(LVT[16]-save.xp+5);persist()');const S3=await E('JSON.parse(JSON.stringify(save))');
ok((await E('pgLv()'))===16&&S3.lvClaim===16,'big XP gain: level 16, every level in between paid');
ok(S3.pend.map(x=>x.L).join()==='2,3,4,5,6,7,8,9,10,11,12,13,14,15,16','levels 2..16 queued for the celebration');
{const g=S3.rv.find(x=>/^Level 10 /.test(x.src));const q=await E(`(()=>{const g=${JSON.stringify(g||{})};return g.id?[rarOf('char',g.id),rarOf('char','pumpkin')]:null})()`);ok(g&&g.t==='char'&&g.id!=='pumpkin'&&S3.owned.includes(g.id)&&q&&q[0]===q[1]&&/already had/.test(g.src),'level 10 (Pumpkin Jack, already owned) gives another character of the same rarity: '+(g&&g.id))}
ok(S3.titles.includes('street')&&S3.icons.includes('star')&&S3.accs.includes('ac_party')&&S3.emotes.includes('dance')&&S3.owned.includes('robot~frost')&&S3.owned.includes('robot~mint'),'character, accessory, emote, title and icon rewards granted');
ok(S3.tk.s===2&&S3.tk.e===2,'and free spins: '+S3.tk.s+' Skin Wheel, '+S3.tk.e+' Equipment Wheel');
ok(new Set(S3.owned).size===S3.owned.length&&(await E('S0=>0,CHARS.filter(c=>Object.values(LVR).flat().some(r=>r.t==="char"&&r.id===c.id)).length'))>=15,'at least 15 of the characters are guaranteed level rewards');
ok(S3.pendMaps.length===0&&S3.maps.join()==='city','levels never open worlds: still only Suburban City at level 16 ('+S3.maps.join()+')');
await E('pgAddXP(LVT[25]-save.xp);persist()');ok((await E('!save.maps.includes("neon")&&save.pendMaps.length===0')),'level 25 opens no world either');
await load();ok((await E('save.lvClaim'))===25&&(await E('save.maps.join()'))==='city'&&(await E('save.wp'))===0,'after a reload: level 25, nothing re-granted, no World Points from levels');
// 4. a match end through the real endGame
await E("save.map='city';persist();MATCH={mode:'classic',map:save.map};startGame()");await p.waitForTimeout(400);
ok((await E('PGT.on'))===true,'match counters running');
await E('const o=objs.find(o=>o.alive&&o.cat==="car");breakObj(o,player);const s=objs.find(o=>o.alive&&o.cat==="small");breakObj(s,player)');
ok((await E('PGT.car'))===1&&(await E('PGT.small'))===1&&(await E('PGT.objs'))===2,'player smashes are counted by kind');
await E('const b=heads.find(h=>h.bot);breakObj(objs.find(o=>o.alive),b)');ok((await E('PGT.objs'))===2,'bot smashes are not counted');
await E('abUse(player,0,null)');const u=await E('JSON.stringify(PGT.abu)');ok(u.length>2,'ability use counted '+u);
const pre=await E('({m:save.matches,w:save.wins,xp:save.xp,c:save.coins,st:save.st.objs})');
await E('for(const h of heads)h.score=h.bot?100:12000;player.score=12000;timeLeft=0.01');await p.waitForTimeout(1500);
const st=await E('state');ok(st==='end','match ended');const R=await E('JSON.parse(JSON.stringify(LASTR))');
ok(R&&R.r.rank===1&&R.xpM===50+30+30+25,'winner of 16 with 12,000 points gets 135 XP (got '+(R&&R.xpM)+')');
ok(R.r.coins===20+48+40+30&&R.c0===pre.c,'and 138 coins (got '+R.r.coins+')');
const post=await E('({m:save.matches,w:save.wins,xp:save.xp,c:save.coins,st:save.st.objs,ch:save.st.ch.robot,mp:save.st.mp.city})');
ok(post.m===pre.m+1&&post.w===pre.w+1,'matches and wins recorded once');ok(post.st===pre.st+2,'objects added to lifetime stats');
ok(!('cm' in R)&&!('cm' in (await E('save'))),'no character mastery anywhere');
ok((await E('save.st.wm.classic'))===1,'Classic win recorded in the per-mode wins');
ok(!R.mm&&!R.solo,'a Classic match gives no world stars (they come from Solo)');
ok((await E('save.wp'))===0&&(await E('save.maps.join()'))==='city','a Classic match pays no World Points and opens no world');
ok(R.ach.includes('win1')||(await E('save.achD.includes("win1")')),'first victory achievement');
await load();ok((await E('save.matches'))===post.m&&(await E('save.xp'))===post.xp,'reload after a match changes nothing');
// 4b. a Solo match: the score becomes World Points, and Solo earns the world stars
await E("MATCH={mode:'solo',map:'city'};startGame()");await p.waitForTimeout(400);const w0=await E('save.wp');
await E('for(const h of heads)h.score=h.bot?100:9000;player.score=9000;PGT.bld=Math.max(PGT.bld|0,mmBld("city"));timeLeft=0.01');await p.waitForTimeout(1500);
const R2=await E('JSON.parse(JSON.stringify(LASTR))'),w1=await E('save.wp');
ok(R2&&R2.solo&&R2.mm&&R2.mm.m==='city'&&R2.mm.s1>=1,'a Solo round on Suburban City with 80 buildings knocked down earns that world star ('+(R2&&R2.mm&&R2.mm.s1)+')');
ok(w1===w0+9000,'the Solo score becomes World Points (+'+(w1-w0)+')');
await load();ok((await E('save.wp'))===w1,'World Points kept after a reload, not paid twice');
// 5. missions
await E('save.mis={};pgMisRoll()');const M=await E('JSON.parse(JSON.stringify(save.mis))');
ok(M.d&&M.d.list.length===3&&M.w&&M.w.list.length===3,'3 daily and 3 weekly missions');
ok(M.d.list.every(q=>q.g>0&&q.rw[0]>0&&q.rw[1]>0),'each mission has a goal and a coin + XP reward');
const M2=await E('save.mis.d.key=-1;const a=JSON.stringify(save.mis.w);save.mis.d=pgMisGen("d");save.mis.d.key=pgDay();JSON.stringify(save.mis.d.list.map(q=>q.k))');
const M3=await E('JSON.stringify(pgMisGen("d").list.map(q=>q.k))');ok(M2===M3,'missions for a day are the same every time they are made');
const cl=await E('const q=save.mis.d.list[0];q.p=q.g;const c=save.coins,x=save.xp;const r=pgMisClaim("d",0);[save.coins-c,save.xp-x,r&&r.coins,pgMisClaim("d",0)]');
ok(cl[0]===cl[2]&&cl[1]>0&&cl[3]===null,'claiming pays coins and XP once; a second claim pays nothing');
const ro=await E('const q=save.mis.d.list[1];q.p=q.g;save.mis.d.key-=1;const c=save.coins;pgMisRoll();[save.coins-c,save.mis.d.key===pgDay()]');
ok(ro[0]>0&&ro[1],'a finished mission left unclaimed is paid when the day changes (nothing lost)');
const mr=await E(`(()=>{const W=save.mis.w;W.list[0]={k:'maps',a:null,g:3,p:1,c:0,rw:[321,123],seen:['city']};pgMisRoll();const q=W.list[0];return [q.k,q.g,q.p,q.rw.join(),new Set(W.list.map(x=>x.k)).size===W.list.length]})()`);
ok(mr[0]!=='maps'&&mr[1]>0&&mr[2]===0&&mr[3]==='321,123'&&mr[4],`a mission that needs more worlds than can be played becomes another one with the same reward (${mr[0]} ${mr[1]})`);
// 6. modes
await E("MATCH={mode:'giant',map:save.map};startGame()");await p.waitForTimeout(300);
// giants crumble the odd tiny thing they spawn on straight away, so a few points may already have come in
ok((await E('heads.every(h=>h.gp>=1500&&h.gp<1700&&h.rs>4)'))&&(await E('MODE.id'))==='giant','Giant Mode: everyone starts large');
await E('leaveMatch()');await E("MATCH={mode:'speed',map:save.map};startGame()");await p.waitForTimeout(300);ok((await E('MODE.spd'))===1.45,'Speed Madness: everyone 45% faster');
await E('leaveMatch()');await E("MATCH={mode:'wreck',map:save.map};startGame()");await p.waitForTimeout(300);
const sq=await E('const a=heads[0],b2=heads[1];a.gp=8000;a.rs=Rof(8000);b2.rs=.5;b2.gp=0;b2.prot=0;a.prot=0;b2.x=a.x+.3;b2.z=a.z;update(1/60,T);b2.stun');
ok(sq===0,'Destruction Challenge: nobody gets squashed');
await E('leaveMatch()');await E("MATCH={mode:'classic',map:save.map};startGame()");await p.waitForTimeout(300);
ok((await E('MODE.spd'))===1&&(await E('heads.every(h=>h.gp===0)')),'Classic: unchanged start and speed');
await E('leaveMatch()');
// 7. exclusive looks render
const lk=await E('try{for(const f of Object.values(FIN)){makeChar("robot",false,f);makeChar("ninja",true,f)}"ok"}catch(e){String(e)}');ok(lk==='ok','every finish builds on the real models');
await E("save.skv={robot:'robot~frost'};save.skin='robot';persist();heroUI()");await p.waitForTimeout(400);ok((await E('LOB.hv'))===1002,'lobby shows the equipped look');
ok(errs.length===0,'no page errors '+errs.slice(0,3).join(' | '));
console.log(fails?fails+' FAILED':'ALL PASS');await b.close()})();
