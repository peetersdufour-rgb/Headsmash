// How much each ability is worth: whole Classic matches without drawing, all played by rivals of one skill with random pairs; the mean score of
// everyone who carried it, against the mean of all. node tests/abbal.js [matches] [skill] [city|candy]
const {chromium}=require('playwright');const N=+(process.argv[2]||4),SK=+(process.argv[3]||.5),MAP=process.argv[4]||'city';
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({serviceWorkers:'block'});p.on('pageerror',e=>console.log('PE',String(e)));
await p.addInitScript(()=>{localStorage.setItem('headsmash-reset','2');localStorage.setItem('headsmash-save',JSON.stringify({v:7,tut:1,cbt:1,map:'city',maps:['city','candy'],owned:['robot'],skin:'robot',matches:3}))});
await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:100000});
const C={};for(let m=0;m<N;m++){await p.evaluate(m=>__ev(m),`MATCH={mode:'classic',map:'${MAP}'};startGame();0`);await p.waitForFunction(()=>__ev("state==='play'"),null,{timeout:60000});
 const r=await p.evaluate(s=>__ev(s),`(()=>{paused=true;pauseDraw=1;const ids=AB_IDS.filter(i=>i!=='shield'&&i!=='jump');for(const h of heads)if(h!==player){h.sk=${SK};const a=pick(ids);let c;do c=pick(ids);while(c===a);abInit(h,[a,c])}player.x=player.z=1e4;player.prot=1e9;
  while(timeLeft>.2&&state==='play'){T+=1/30;player.x=B;player.z=B;update(1/30,T)}const L=heads.filter(h=>h!==player).map(h=>[h.score,h.ab]);const q=L.reduce((a,x)=>a+x[0],0)/L.length;return L.map(x=>[x[0]/q,x[1]])})()`);
 for(const [v,ab] of r)for(const id of ab)(C[id]=C[id]||[]).push(v)}
console.log(JSON.stringify(C));await b.close()})().catch(e=>{console.log('CRASH',String(e).slice(0,300));process.exit(1)});
