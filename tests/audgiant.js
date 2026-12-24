// late-game destruction with very large characters: the sound stays clear. Measured on every sample of the output (an AudioWorklet),
// not on snapshots: voices at once, peak, short-term loudness, how hard the limiter works, how many sounds start each second,
// how varied the smash sounds are. 1) Solo with a giant player walking through the city 2) Classic with every competitor a giant
// around the player. Drawing is far too slow here (software rendering), so while measuring the game runs without drawing, at its
// real speed: 60 updates a second against the audio clock, as on a phone.
const {browser,player,sleep,waitE}=require('./ptlib');
(async()=>{const b=await browser();let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const SAVE={v:4,coins:500,xp:3300,lvClaim:8,wp:45210,maps:['city'],bestW:{city:9800},cbt:1,tut:1};
const SEC=+(process.env.SEC||12);
try{
  const P=await player(b,{name:'NoahPD',vp:{width:390,height:844},extra:SAVE});const E=P.E;const errs=[];P.p.on('pageerror',e=>errs.push(String(e)));await sleep(800);
  await P.p.mouse.click(195,300);await sleep(300);
  await waitE(P,"!!(AUD.spr.sfx&&AUD.spr.smash&&AUD.spr.jingles&&AUD.mus&&AUD.mus.n==='lobby')",30000,'sprites and lobby music');
  // a meter that sees every sample: inputs 0 the output, 1 the effects bus, 2 the music bus. 100 ms blocks.
  await P.p.evaluate(()=>__ev(`(async()=>{const code="class M extends AudioWorkletProcessor{constructor(){super();this.r();this.port.onmessage=()=>{this.port.postMessage(this.s);this.r()}}"+
    "r(){this.s=[0,1,2].map(()=>({pk:0,ss:0,n:0,bs:0,bn:0,bmax:0,blocks:[]}))}"+
    "process(I){for(let i=0;i<3;i++){const s=this.s[i],ch=I[i]||[];const L=ch[0]?ch[0].length:128;for(let k=0;k<L;k++){let m=0;for(const c of ch){const v=c[k];if(Math.abs(v)>s.pk)s.pk=Math.abs(v);m+=v*v}m/=Math.max(1,ch.length);s.ss+=m;s.n++;s.bs+=m;s.bn++;"+
    "if(s.bn>=4410){const r=Math.sqrt(s.bs/s.bn);if(r>s.bmax)s.bmax=r;s.blocks.push(r);s.bs=0;s.bn=0}}}return true}}registerProcessor('m3',M)";
    await AUD.ac.audioWorklet.addModule(URL.createObjectURL(new Blob([code],{type:'application/javascript'})));
    const n=new AudioWorkletNode(AUD.ac,'m3',{numberOfInputs:3,numberOfOutputs:0});AUD.out.connect(n,0,0);AUD.sb.connect(n,0,1);AUD.mb.connect(n,0,2);
    window.__M=()=>new Promise(r=>{n.port.onmessage=e=>r(e.data);n.port.postMessage(0)});
    window.__ST={calls:0,started:0,keys:{},maxVo:0,red:0,redS:0,redN:0};
    const f=sfx;sfx=function(k,o){__ST.calls++;const v=f(k,o);if(v&&!v.__c){v.__c=1;__ST.started++;const kk=k+(SFXD[k]&&SFXD[k].n?SFXL[k]:'');__ST.keys[kk]=(__ST.keys[kk]||0)+1}return v};
    setInterval(()=>{const t=AUD.ac.currentTime;__ST.maxVo=Math.max(__ST.maxVo,AUD.vo.filter(v=>v.end>t).length);const r=AUD.lim.reduction;__ST.red=Math.min(__ST.red,r);__ST.redS+=r;__ST.redN++},30);
    return 1})()`));
  await sleep(300);
  const SM=['pop','ppl','wood','woodh','veg','metal','metalh','glass','glassh','stone','conc','brick','house','househ','sky','burst','rubble','thud'];
  async function measure(label){
    await E("__ST.calls=0;__ST.started=0;__ST.keys={};__ST.maxVo=0;__ST.red=0;__ST.redS=0;__ST.redN=0;0");await P.p.evaluate(()=>__ev('__M()'));
    await E(`(()=>{paused=true;pauseDraw=0;let last=performance.now(),acc=0;window.__steps=0;window.__drv=setInterval(()=>{const now=performance.now();acc+=Math.min(.1,(now-last)/1000);last=now;let k=0;
      while(acc>=1/60&&k<4){acc-=1/60;T+=1/60;update(1/60,T);__steps++;k++}updateCamera(1/60,T);audFrame();renderObjs();pFlush(T);updateOverlay(1/60)},16);return 1})()`);
    const brk0=await E("window.__brk|0");const t0=Date.now();await sleep(SEC*1000);const sec=(Date.now()-t0)/1000;
    await E("clearInterval(__drv);paused=false;0");const steps=await E("__steps");const rs=await E("player.rs.toFixed(1)"),hf=await E("hearF().toFixed(2)");
    const M=await P.p.evaluate(()=>__ev('__M()'));const S=JSON.parse(await E("JSON.stringify(__ST)"));const brk=(await E("window.__brk|0"))-brk0;
    const db=x=>x>0?(20*Math.log10(x)).toFixed(1):'-inf';const st=s=>({pk:s.pk,rms:Math.sqrt(s.ss/Math.max(1,s.n)),bmax:s.bmax,b95:s.blocks.slice().sort((a,b)=>a-b)[Math.floor(s.blocks.length*.95)]||0});
    const [o,x,m]=M.map(st);
    const smash=Object.entries(S.keys).filter(([k])=>SM.includes(k.replace(/\d$/,'')));const nSm=smash.reduce((a,[,c])=>a+c,0);
    const top=smash.sort((a,b)=>b[1]-a[1])[0]||['-',0];
    console.log(`${label}: ${sec.toFixed(1)} s, ${(steps/sec).toFixed(0)} game updates a second, player size ${rs}, sounds carry ${hf} x as far, objects broken ${brk} (${(brk/sec).toFixed(0)}/s), sound requests ${S.calls} (${(S.calls/sec).toFixed(0)}/s), sounds started ${S.started} (${(S.started/sec).toFixed(1)}/s)`);
    console.log(`   voices at once: most ${S.maxVo}; output peak ${o.pk.toFixed(3)} (${db(o.pk)} dBFS), loudest 100 ms ${db(o.bmax)} dBFS, 95th pct ${db(o.b95)}, average ${db(o.rms)} dBFS`);
    console.log(`   effects bus: peak ${db(x.pk)}, average ${db(x.rms)} dBFS; music bus: average ${db(m.rms)} dBFS; limiter: deepest ${S.red.toFixed(1)} dB, average ${(S.redS/Math.max(1,S.redN)).toFixed(2)} dB`);
    console.log(`   smash sounds ${nSm}: `+Object.entries(S.keys).filter(([k])=>SM.includes(k.replace(/\d$/,''))).sort().map(([k,c])=>k+' '+c).join(', '));
    console.log(`   other sounds: `+Object.entries(S.keys).filter(([k])=>!SM.includes(k.replace(/\d$/,''))).map(([k,c])=>k+' '+c).join(', '));
    return {sec,brk,S,o,x,m,nSm,top,smash,steps}}
  function judge(r,label,minBrk){
    ok(r.steps/r.sec>=50,`${label}: the game ran at its real speed (${(r.steps/r.sec).toFixed(0)} updates a second)`);
    ok(r.brk>=minBrk,`${label}: the giants really are smashing (${r.brk} objects broken)`);
    ok(r.S.maxVo<=14,`${label}: never more than 14 sounds at once (most ${r.S.maxVo})`);
    ok(r.o.pk<=1.0,`${label}: the output never clips (peak ${r.o.pk.toFixed(3)})`);
    ok(r.o.bmax<=.5,`${label}: no wall of sound (loudest 100 ms at ${(20*Math.log10(r.o.bmax)).toFixed(1)} dBFS, limit -6)`);
    ok(r.S.started/r.sec<=30,`${label}: sounds start at a calm rate (${(r.S.started/r.sec).toFixed(1)} per second; ${(r.S.calls/r.sec).toFixed(0)} requests per second merged or skipped)`);
    ok(r.S.redS/Math.max(1,r.S.redN)>-4,`${label}: the limiter only touches the peaks (average reduction ${(r.S.redS/Math.max(1,r.S.redN)).toFixed(2)} dB)`);
    const share=r.nSm?r.top[1]/r.nSm:0;
    ok(r.smash.length>=4&&share<=.5,`${label}: smash sounds vary (${r.smash.length} different clips, the most used is ${r.top[0]} at ${(share*100).toFixed(0)}%)`);
    ok(r.m.rms>.004,`${label}: the music keeps playing underneath (music bus ${(20*Math.log10(r.m.rms)).toFixed(1)} dBFS)`)}
  await E("{const f=breakObj;breakObj=function(...a){window.__brk=(window.__brk|0)+1;return f(...a)}}0");

  // 1) Solo: the player is a giant and walks on its own through the city
  await E("playSolo();0");await waitE(P,"state==='play'&&AUD.mus&&AUD.mus.n==='city'",30000,'the city theme');
  await E("player.bot=true;botProfile(player,{s:.5,tier:'me',p:'explorer'});player.gp=14000;player.rs=RofH(player.gp);timeLeft=600;0");await sleep(1500);
  const a=await measure('Solo, giant player');judge(a,'Solo giant',SEC*10);
  await E("leaveMatch();0");await sleep(1500);

  // 2) Classic, late game: everyone is a giant, all close to the player
  await E(`save.map='city';MATCH={mode:'classic',map:'city'};startGame();0`);await waitE(P,"state==='play'&&AUD.mus&&AUD.mus.n==='city'",30000,'the city theme');
  await E(`player.bot=true;botProfile(player,{s:.5,tier:'me',p:'explorer'});let i=0;for(const h of heads){h.gp=h===player?14000:9000+i*400;h.rs=RofH(h.gp);if(h!==player){const a=i*.8,d=18+(i%4)*9;h.x=player.x+Math.cos(a)*d;h.z=player.z+Math.sin(a)*d}h.prot=999;i++}timeLeft=600;0`);
  await sleep(1500);
  const c=await measure('Classic, giants all around');judge(c,'Classic giants',SEC*20);
  ok(!errs.length,'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
}catch(e){console.log('ERROR',e.message);fails++}
console.log(fails?fails+' FAILED':'ALL PASS');await b.close();process.exit(fails?1:0)})();
