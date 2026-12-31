// The abilities bought with coins in a party: a guest and the host use each of them, and the other screen shows it. node tests/ptab.js (party server on 8787)
const {browser,player,waitE,sleep}=require('./ptlib');
(async()=>{const b=await browser();let fail=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fail++};try{
  const H=await player(b,{name:'Ana',skin:'robot',xp:9000}),G=await player(b,{name:'Ben',skin:'robot',xp:3000});
  const IDS=['ghost','dash','freeze','tornado','ball','minis','drop','giant'];
  for(const P of[H,G])await P.E("renderer.render=function(){};save.abo=AB_IDS.filter(id=>ABIL[id].p);save.abil=['ghost','dash'];persist();0");
  await H.E("partyOpen();0");await sleep(800);await H.p.click('#ptHost');await waitE(H,"NET.code.length===6&&!$('proom').classList.contains('hide')",30000,'room');const code=await H.E('NET.code');
  await G.E("partyOpen();0");await sleep(600);await G.p.click('#ptJoin');await sleep(300);await G.p.fill('#pjIn',code);await waitE(H,"NET.mem.length===2&&NET.mem.every(m=>m.on)",30000,'both in');
  await sleep(500);await H.p.click('#prStart');await waitE(G,"NET.g&&state==='play'",60000,'guest plays');await waitE(H,"!NET.w",40000,'go');await waitE(G,"!NET.w",40000,'go');
  const gi=await G.E('player.hi'),hi=await H.E('player.hi');ok(await H.E(`heads[${gi}].ab.join()`)==='ghost,dash','the host knows the guest\'s new abilities');
  await H.E(`timeLeft=600;for(const h of heads)if(h.bot){h.abk=1e9;h.acd=1e9;h.x=400;h.z=400;h.think=1e9;h.tx=400;h.tz=400}0`);await G.E('timeLeft=600;0');
  const set=async(j,id)=>{for(const P of[H,G])await P.E(`{const h=heads[${j}];abReset&&0;abInit(h,['${id}','speed']);h.stun=0;if(h===player)abHudSetup()}0`);await H.E(`{const h=heads[${j}],o=heads[${j===gi?hi:gi}];h.gp=h.score=900;o.gp=o.score=880;h.prot=o.prot=0;o.stun=0;o.x=h.x+9;o.z=h.z;abReset&&0}0`);await sleep(1500)};
  const nm=j=>j===gi?'guest':'host';
  for(const [me,ot,j] of[[G,H,gi],[H,G,hi]])for(const id of IDS){await set(j,id);await ot.E(`window.__S=0;window.__J=0;window.__F=0;window.__M=0;clearInterval(window.__iv);window.__iv=setInterval(()=>{const h=heads[${j}];if(h.at['${id}']>0)__S=1;__J=Math.max(__J,h.jy||0);__M=Math.max(__M,MINL.length);if(player.frz>0)__F=1;if(h.rs>__R)__R=h.rs},30);window.__R=0;0`);
    const x0=await H.E(`heads[${j}].score`);await me.E('window.__P=abPress(0);0');const on=await me.E(`player.at['${id}']>0`);await sleep(id==='minis'?6000:id==='giant'?4000:3300);
    const r=await ot.E('({s:__S,j:__J,f:__F,m:__M,r:__R})'),sc=await H.E(`heads[${j}].score`)-x0,d=await G.E(`(()=>{const h=heads[${j}];return [h.x,h.z,h.rs]})()`),e=await H.E(`(()=>{const h=heads[${j}];return [h.x,h.z,h.rs]})()`),gap=Math.hypot(d[0]-e[0],d[1]-e[1]);
    let c=on&&r.s&&gap<3;if(id==='drop')c=c&&r.j>4;if(id==='freeze')c=c&&r.f;if(id==='minis')c=c&&r.m===2&&sc>0;if(id==='giant')c=c&&r.r>4.4;ok(c,nm(j)+' '+id+': seen on the other screen, apart '+gap.toFixed(2)+' m, +'+sc+' '+JSON.stringify(r)+(on?'':' NOT ON'))}
  for(const P of[H,G])ok(!P.errs||!P.errs.length,'no errors '+(P.errs||[]).slice(0,2));
}catch(e){console.log('CRASH',String(e).slice(0,500));fail++}console.log(fail?fail+' FAILED':'ALL PASS');await b.close();process.exit(fail?1:0)})();
