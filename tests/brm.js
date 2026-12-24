// Battle Royale pacing and size metrics over whole matches (player driven by the bot brain).
// node brm.js <matches> [seed0] [player skill]   env URL, MAP (city or candy), SIMOUT, TWEAK (JS run before each match)
const {chromium}=require('playwright');
(async()=>{const N=+(process.argv[2]||6),seed0=+(process.argv[3]||11),PSK=+(process.argv[4]||.3),URL=process.env.URL||'http://localhost:8765/index.html',TWEAK=process.env.TWEAK||'0',MAPX=process.env.MAP||'city';
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,300))});
await p.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
  localStorage.setItem('headsmash-save',JSON.stringify({v:3,coins:0,tut:1,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',abil:['shield','jump']}))});
await p.goto(URL);await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:180000});
await p.evaluate(()=>__ev(`window.SR=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}`));
await p.evaluate(()=>__ev(`window.BL=[];window.__mc={imp:0,impBig:0,brk:0,brkBig:0,emit:0,deb:0,boom:0};
 {const _bl=brLife;brLife=function(h,by){const l0=h.lives,o0=h.out;_bl(h,by);if(!o0&&h.lives<l0||h.out&&!o0)BL.push({t:+Z.T.toFixed(1),z:by?0:1,out:h.out?1:0})}}
 {const f=impact;impact=function(h){__mc.imp++;if(h.rs>5)__mc.impBig++;return f(h)}}
 {const f=breakObj;breakObj=function(o,h,b){__mc.brk++;if(h&&h.rs>5)__mc.brkBig++;return f(o,h,b)}}
 {const f=pEmit;pEmit=function(...a){__mc.emit++;return f(...a)}}
 {const f=dbp;dbp=function(...a){__mc.deb++;return f(...a)}}
 {const f=sfx;sfx=function(...a){__mc.boom++;return f(...a)}}`));
await p.evaluate(m=>__ev("subLoad('royale','"+m+"').then(()=>1)"),MAPX);
const all=[];
for(let m=0;m<N;m++){const r=await p.evaluate(([psk,seed,TWEAK,MAPX])=>__ev(`(()=>{const R0=Math.random;Math.random=SR(${seed});${TWEAK};BL.length=0;for(const k in __mc)__mc[k]=0;MATCH={mode:'royale',map:'${MAPX}'};save.tut=1;startGame();
    player.bot=true;botProfile(player,{s:${psk},tier:'me',p:'explorer'});paused=true;pauseDraw=0;const dt=1/30;let st=0,ut=0,utMax=0;const ser=[];let at10=null,at6=null,at4=null,stg=[];let lastSt=-1,maxRs=0;
    const snap=()=>{const A=heads.filter(h=>!h.out),rs=A.map(h=>h.rs),sum2=rs.reduce((s,x)=>s+x*x,0);return {t:+Z.T.toFixed(0),n:A.length,zr:+Z.r.toFixed(1),st:Z.st,ph:Z.ph,mx:+Math.max(...rs).toFixed(2),mean:+(rs.reduce((a,x)=>a+x,0)/rs.length).toFixed(2),crowd:+(sum2/Math.max(1,Z.r*Z.r)).toFixed(3),hd:Z.hold?1:0}};
    let nextS=0;
    while(state==='play'&&st<40000){T+=dt;const t0=performance.now();update(dt,T);const u=performance.now()-t0;ut+=u;if(u>utMax)utMax=u;updateCamera(dt,T);fc++;st++;
      for(const h of heads)if(!h.out&&h.rs>maxRs)maxRs=h.rs;
      if(Z.T>=nextS){nextS+=5;ser.push(snap())}
      const L=brLeft();if(!at10&&L<=10)at10=snap();if(!at6&&L<=6)at6=snap();if(!at4&&L<=4)at4=snap();
      if(Z.on&&(Z.st*2+Z.ph+(Z.hold?7:0))!==lastSt){lastSt=Z.st*2+Z.ph+(Z.hold?7:0);stg.push(snap())}}
    paused=false;Math.random=R0;const z=BL.filter(x=>x.z).length,zo=BL.filter(x=>x.z&&x.out).length;
    return {len:+Z.T.toFixed(1),steps:st,rank:LASTR.r.rank,zl:z,sl:BL.length-z,zo,so:BL.filter(x=>!x.z&&x.out).length,at10,at6,at4,stg,ser,maxRs:+maxRs.toFixed(2),mc:Object.assign({},__mc),ut:+(ut/st).toFixed(3),utMax:+utMax.toFixed(1)}})()`),[PSK,seed0+m*7919,TWEAK,MAPX]);if(!m)console.log('world:',await p.evaluate(()=>__ev('MAPK')));
  const f=s=>s?`n${s.n} t${s.t}s zone r${s.zr} sizes max ${s.mx} mean ${s.mean} crowd ${s.crowd}`:'-';
  console.log(`match ${m+1}: ${(r.len/60).toFixed(2)} min, player #${r.rank}, lives lost squash ${r.sl} zone ${r.zl}, elim squash ${r.so} zone ${r.zo}, biggest ever ${r.maxRs}`);
  console.log(`   10 left: ${f(r.at10)}\n    6 left: ${f(r.at6)}\n    4 left: ${f(r.at4)}`);
  console.log(`   per match: slams ${r.mc.imp} (by size>5: ${r.mc.impBig}), objects broken ${r.mc.brk} (by size>5: ${r.mc.brkBig}), particles ${r.mc.emit}, debris pieces ${r.mc.deb}, sound calls ${r.mc.boom}; update ${r.ut} ms avg, ${r.utMax} max`);
  console.log('   zone: '+r.stg.map(s=>`${s.t}s:${s.hd?'H':s.ph===1?'S':'W'}${s.st} r${s.zr} n${s.n} m${s.mean}`).join(' | '));
  all.push(r)}
const mean=f=>all.reduce((s,r)=>s+f(r),0)/all.length,L=all.map(r=>r.len/60);
console.log(`AVG length ${(mean(r=>r.len)/60).toFixed(2)} min (range ${Math.min(...L).toFixed(2)}-${Math.max(...L).toFixed(2)}), biggest ${mean(r=>r.maxRs).toFixed(1)}, zone share of eliminations ${(mean(r=>r.zo)/15*100).toFixed(0)}%, at 10 left: zone r ${mean(r=>r.at10?r.at10.zr:0).toFixed(1)} t ${mean(r=>r.at10?r.at10.t:0).toFixed(0)}s mean size ${mean(r=>r.at10?r.at10.mean:0).toFixed(2)} crowd ${mean(r=>r.at10?r.at10.crowd:0).toFixed(3)}`);
console.log(`    at 6 left: zone r ${mean(r=>r.at6?r.at6.zr:0).toFixed(1)} t ${mean(r=>r.at6?r.at6.t:0).toFixed(0)}s size ${mean(r=>r.at6?r.at6.mean:0).toFixed(2)} crowd ${mean(r=>r.at6?r.at6.crowd:0).toFixed(3)};  at 4 left: zone r ${mean(r=>r.at4?r.at4.zr:0).toFixed(1)} t ${mean(r=>r.at4?r.at4.t:0).toFixed(0)}s size ${mean(r=>r.at4?r.at4.mean:0).toFixed(2)} max ${mean(r=>r.at4?r.at4.mx:0).toFixed(2)}`);
require('fs').writeFileSync(process.env.SIMOUT||'brm.json',JSON.stringify(all));
console.log(errs.slice(0,5).join('\n'));await b.close()})();
