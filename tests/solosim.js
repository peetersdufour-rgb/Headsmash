// How many Solo rounds fill the bar of a world, measured: whole rounds are simulated without drawing, a bot brain stands in for a person.
//   node solosim.js <most rounds> <skill 0..1> <seed> [world: city, candy, toybox] [abilities json] [page]
// Rounds follow one another on the same save, exactly like a player's, until the bar is full (or <most rounds> is reached).
const {chromium}=require('playwright');
(async()=>{const N=+(process.argv[2]||6),psk=+(process.argv[3]||.4),seed0=+(process.argv[4]||1),MAP=process.argv[5]||'city',AB=JSON.parse(process.argv[6]||'["speed","magnet"]'),PAGE=process.argv[7]||'http://localhost:8765/index.html';
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.addInitScript(ab=>{localStorage.clear();localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-save',JSON.stringify({v:4,tut:1,cbt:1,coins:0,xp:20000,lvClaim:99,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',maps:['city',...(ab.m==='city'?[]:[ab.m])],abil:ab.a}))},{a:AB,m:MAP});
await p.goto(PAGE);await p.waitForFunction(()=>window.__ev&&__ev('figLobbyOk()&&introGone'),null,{timeout:120000});
await p.evaluate(()=>__ev(`window.SR=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}`));
await p.evaluate(m=>__ev(`PACKS['${m}']?subLoad('solo','${m}'):0`),MAP);
const A=[];let full=0;for(let m=0;m<N&&!full;m++){const r=await p.evaluate(([psk,seed,map])=>__ev(`(()=>{const R0=Math.random;Math.random=SR(${seed});save.map='${map}';MATCH={mode:'solo',map:'${map}',lastMp:''};startGame();
    player.bot=true;botProfile(player,{s:${psk},p:'explorer'});player.pace=Math.min(1,.7+.36*${psk});paused=true;pauseDraw=0;const dt=1/30;let st=0;const TR=[],at={},n0=objs.length;
    while(state==='play'&&st<40000){T+=dt;update(dt,T);updateCamera(dt,T);fc++;st++;const ti=tierIdx(player.rs);if(!(ti in at))at[ti]=+(st*dt).toFixed(0);if(st%900===0)TR.push([st/30,player.score|0,+player.rs.toFixed(2)])}
    paused=false;Math.random=R0;return {me:player.score,rs:+player.rs.toFixed(2),sec:Math.round(st*dt),bld:LASTR.r.bld,objs:LASTR.r.objs,n0,TR,at,bar:LASTR.bar&&+(LASTR.bar.b1/LASTR.bar.T).toFixed(3),gain:LASTR.bar&&LASTR.bar.g,coins:save.coins}})()`),[psk,seed0+m*7919,MAP]);A.push(r);if(r.bar>=1)full=m+1;await p.evaluate(()=>__ev("$('home').click()"))}
const S=A.map(r=>r.me).sort((a,b)=>a-b),mean=f=>A.reduce((s,r)=>s+f(r),0)/A.length;
console.log(`skill ${psk} ${MAP}: ${full?'bar full after '+full+' rounds':'bar '+Math.round((A[A.length-1].bar||0)*100)+'% after '+N+' rounds'} of ${A[0].sec} s · bar after each: ${A.map(r=>Math.round((r.bar||0)*100)+'%').join(' ')} · objects at the start of each: ${A.map(r=>r.n0).join(' ')}`);
console.log(`  score mean ${Math.round(mean(r=>r.me))} median ${Math.round(S[S.length>>1])} min ${S[0]} max ${S[S.length-1]} · size at the end ${mean(r=>r.rs).toFixed(2)} · buildings ${mean(r=>r.bld).toFixed(0)} · things ${mean(r=>r.objs).toFixed(0)}`);
console.log('  score/size every 30 s:',A[0].TR.map((_,i)=>Math.round(A.reduce((s,r)=>s+(r.TR[i]?r.TR[i][1]:0),0)/A.length)+'/'+(A.reduce((s,r)=>s+(r.TR[i]?r.TR[i][2]:0),0)/A.length).toFixed(1)).join(' '));
const at={};for(const r of A)for(const k in r.at)(at[k]=at[k]||[]).push(r.at[k]);console.log('  Smash Power tier reached at (s, rounds):',Object.keys(at).map(k=>k+':'+Math.round(at[k].reduce((a,x)=>a+x,0)/at[k].length)+'s('+at[k].length+'/'+A.length+')').join(' '));
if(errs.length)console.log('  page errors',errs.slice(0,3));await b.close()})();
