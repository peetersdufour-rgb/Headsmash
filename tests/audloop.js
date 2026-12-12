// the music loops without a seam: 1) in the notes of all four tracks, no silent bar anywhere and no long gap across the loop point
// (the last bar runs straight into the first); 2) live, the lobby and Solo tracks jumped to two bars before their end: every note
// stays on the beat grid through the loop point (the loop is the same clock running on), and the sound never drops out
const {browser,player,sleep,waitE}=require('./ptlib');
(async()=>{const b=await browser();let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const SAVE={v:4,coins:500,xp:3300,lvClaim:8,wp:45210,maps:['city'],bestW:{city:9800},cbt:1,tut:1};
try{
  const P=await player(b,{name:'NoahPD',vp:{width:390,height:844},extra:SAVE});const E=P.E;const errs=[];P.p.on('pageerror',e=>errs.push(String(e)));await sleep(800);
  await P.p.mouse.click(195,300);await sleep(300);
  await waitE(P,"!!(AUD.spr.sfx&&AUD.spr.kit&&AUD.mus&&AUD.mus.n==='lobby')",30000,'lobby music');
  await P.p.evaluate(()=>__ev("Promise.all(MUSIC.map(audRaw)).then(()=>1)"));
  // 1) the notes
  const st=JSON.parse(await E(`JSON.stringify(MUSIC.map(n=>{const S=AUD.song[n],L=S.bars*S.spb,on=new Array(L).fill(0),bar=new Array(S.bars).fill(0);
    for(const id in S.ch){const q=S.seq[id];if(!q)continue;for(let b=0;b<S.bars;b++){const P=S.pat[q[b]];if(q[b]<0||!P)continue;for(const e of P){on[b*S.spb+e[0]]++;bar[b]++}}}
    const idx=[];on.forEach((c,i)=>{if(c)idx.push(i)});let gap=0,wrap=0;for(let i=0;i<idx.length;i++){const a=idx[i],b2=i+1<idx.length?idx[i+1]:idx[0]+L,g=b2-a;if(g>gap)gap=g;if(i===idx.length-1)wrap=g}
    return {n,bpm:S.bpm,bars:S.bars,sec:+(S.bars*S.spb*60/S.bpm/4*16/S.spb).toFixed(1),emptyBars:bar.filter(x=>!x).length,minBar:Math.min(...bar),gap,wrap,first:on[0],last:idx[idx.length-1]}}))`));
  for(const s of st){console.log(`   ${s.n}: ${s.bpm} BPM, ${s.bars} bars, ${s.sec} s; notes in the quietest bar ${s.minBar}; longest gap between notes ${s.gap} steps; across the loop point ${s.wrap} steps (last note on step ${s.last}, ${s.first} notes on the first step)`);
    ok(s.emptyBars===0&&s.gap<=4&&s.wrap<=4&&s.first>0,`${s.n}: no silent bar, never more than a beat without a note, the last bar runs into the first`)}
  const lb=st.find(s=>s.n==='lobby');ok(lb.bpm>=110&&lb.bpm<=125&&lb.sec>=60&&lb.sec<=120,`lobby track: ${lb.bpm} BPM and ${lb.sec} s (asked for 110-125 BPM, 60-120 s)`);
  // 2) live: a meter that sees every sample (100 ms blocks) and a record of every note scheduled
  await P.p.evaluate(()=>__ev(`(async()=>{const code="class M extends AudioWorkletProcessor{constructor(){super();this.b=[];this.s=0;this.n=0;this.port.onmessage=()=>{this.port.postMessage(this.b);this.b=[]}}"+
    "process(I){const ch=I[0]||[];const L=ch[0]?ch[0].length:128;for(let k=0;k<L;k++){let m=0;for(const c of ch)m+=c[k]*c[k];this.s+=m/Math.max(1,ch.length);this.n++;if(this.n>=4410){this.b.push(Math.sqrt(this.s/this.n));this.s=0;this.n=0}}return true}}registerProcessor('m1',M)";
    await AUD.ac.audioWorklet.addModule(URL.createObjectURL(new Blob([code],{type:'application/javascript'})));const n=new AudioWorkletNode(AUD.ac,'m1',{numberOfInputs:1,numberOfOutputs:0});AUD.mb.connect(n);
    window.__M=()=>new Promise(r=>{n.port.onmessage=e=>r(e.data);n.port.postMessage(0)});window.__N=[];const f=musNote;musNote=function(T,c,n2,l,v,t){__N.push([T.n,t,T.t0,T.sec,T.len]);return f(T,c,n2,l,v,t)};return 1})()`));
  async function live(name){
    // jump: the next step to schedule is two bars before the end, a moment from now; the track's own clock carries on from there
    const j=JSON.parse(await E(`(()=>{const T=AUD.mus,now=AUD.ac.currentTime;const k=T.len*3-2*T.spb;T.k=k;T.t0=now+.25-k*T.sec;__N.length=0;return JSON.stringify({len:T.len,spb:T.spb,sec:T.sec,wrapAt:T.t0+T.len*3*T.sec-now})})()`));
    await P.p.evaluate(()=>__ev('__M()'));await sleep(Math.round((j.wrapAt+j.sec*j.spb*1.2)*1000));const bl=await P.p.evaluate(()=>__ev('__M()'));
    const N=JSON.parse(await E("JSON.stringify(__N)")).filter(x=>x[0]===name);
    let off=0,steps=new Set();for(const [,t,t0,sec] of N){const k=(t-t0)/sec;off=Math.max(off,Math.abs(k-Math.round(k)));steps.add(Math.round(k))}
    const ks=[...steps].sort((a,b)=>a-b),wrapK=j.len*3;let gap=0;for(let i=1;i<ks.length;i++)gap=Math.max(gap,ks[i]-ks[i-1]);
    const before=ks.filter(k=>k<wrapK).length,after=ks.filter(k=>k>=wrapK).length;
    const db=x=>x>0?(20*Math.log10(x)).toFixed(1):'-inf';const mid=bl.slice(1,-1),lo=Math.min(...mid);
    console.log(`   ${name}: ${N.length} notes on ${ks.length} steps around the loop point (${before} before, ${after} after); longest gap ${gap} steps; furthest off the grid ${off.toExponential(1)} steps; quietest 100 ms ${db(lo)} dBFS of ${mid.length}`);
    ok(before>0&&after>0&&gap<=4&&off<1e-6,`${name}: the notes run on through the loop point on the same beat grid`);
    ok(lo>Math.pow(10,-40/20),`${name}: no drop-out at the loop point (quietest 100 ms ${db(lo)} dBFS)`)}
  await live('lobby');
  await E("playSolo();0");await waitE(P,"state==='play'&&AUD.mus&&AUD.mus.n==='solo'",30000,'solo track');await E("timeLeft=600;0");await sleep(1500);
  await live('solo');
  ok(!errs.length,'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
}catch(e){console.log('ERROR',e.message);fails++}
console.log(fails?fails+' FAILED':'ALL PASS');await b.close();process.exit(fails?1:0)})();
