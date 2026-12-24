// the music loops without a seam. The lobby theme is a recording: played from 3 s before its end, every single sample that comes out is
// the file's own, straight through the loop point. The three match tracks are notes: 1) no silent bar anywhere and no long gap across the
// loop point (the last bar runs straight into the first); 2) live, the Solo track jumped to two bars before its end: every note
// stays on the beat grid through the loop point (the loop is the same clock running on), and the sound never drops out
const {browser,player,sleep,waitE}=require('./ptlib');
(async()=>{const b=await browser();let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const SAVE={v:4,coins:500,xp:3300,lvClaim:8,wp:45210,maps:['city'],bestW:{city:9800},cbt:1,tut:1};
try{
  const P=await player(b,{name:'NoahPD',vp:{width:390,height:844},extra:SAVE});const E=P.E;const errs=[];P.p.on('pageerror',e=>errs.push(String(e)));await sleep(800);
  await P.p.mouse.click(195,300);await sleep(300);
  await waitE(P,"!!(AUD.spr.sfx&&AUD.spr.kit&&AUD.mus&&AUD.mus.n==='lobby')",30000,'lobby music');
  // 0) the theme
  const lx=JSON.parse(await P.p.evaluate(()=>__ev(`(async()=>{const ac=AUD.ac,sp=AUD.spr.lobby,S=AUD.song.lobby,R=[];
    const code="class X extends AudioWorkletProcessor{process(I){const h=I[0];if(h&&h[0]){const o=new Float32Array(256);o.set(h[0],0);o.set(h[1]||h[0],128);this.port.postMessage(o)}return true}}registerProcessor('x1',X)";
    await ac.audioWorklet.addModule(URL.createObjectURL(new Blob([code],{type:'application/javascript'})));const n=new AudioWorkletNode(ac,'x1',{numberOfInputs:1,numberOfOutputs:0});n.port.onmessage=e=>R.push(e.data);
    const A=AudioBufferSourceNode.prototype,st=A.start;A.start=function(t,o){return this.loop?st.call(this,t,this.loopEnd-3):st.apply(this,arguments)};const T=musLoop('lobby',ac.currentTime+.4,S,sp);A.start=st;T.g.disconnect();T.g.connect(n);
    await new Promise(r=>setTimeout(r,7500));T.src.stop();const q=sp.buf.sampleRate,a=Math.round(T.src.loopStart*q),b=Math.round(T.src.loopEnd*q),L=[0,1].map(c=>sp.buf.getChannelData(c)),N=R.length*128,O=[0,1].map(c=>{const o=new Float32Array(N);R.forEach((x,i)=>o.set(x.subarray(c*128,c*128+128),i*128));return o});
    let z=0;while(z<N&&!O[0][z]&&!O[1][z])z++;const pre=3*q,len=Math.min(6*q,N-z-8),want=(c,i)=>L[c][i<pre?b-pre+i:a+i-pre]*(S.gain||1),err=(d,i0,i1)=>{let m=0;for(let c=0;c<2;c++)for(let i=i0;i<i1;i++)m=Math.max(m,Math.abs(O[c][z+i]-want(c,i+d)));return m};
    let d=0,be=9;for(let k=0;k<6;k++){const e=err(k,0,4000);if(e<be){be=e;d=k}}
    const w=q/10|0;let lo=9;for(let i=pre-q;i<pre+q;i+=w){let s=0;for(let k=0;k<w;k++)s+=O[0][z+i+k]**2+O[1][z+i+k]**2;lo=Math.min(lo,Math.sqrt(s/w/2))}
    let dd=0,mm=0,st1=0;const us=[];for(let c=0;c<2;c++){for(let i=-4000;i<4000;i++){dd+=(L[c][b+i]-L[c][a+i])**2;mm+=L[c][a+i]**2}for(let i=-4000;i<4000;i++)us.push(Math.abs(L[c][a+i]-L[c][a+i-1]));st1=Math.max(st1,Math.abs(L[c][a]-L[c][b-1]))}us.sort((x,y)=>x-y);
    return JSON.stringify({sr:ac.sampleRate,q,sec:+((b-a)/q).toFixed(3),heard:+(len/q).toFixed(2),err:err(d,0,len),join:err(d,pre-w,pre+w),lo:+(20*Math.log10(lo)).toFixed(1),ov:+(10*Math.log10(dd/mm)).toFixed(1),step:+st1.toFixed(4),usual:+us[us.length*.99|0].toFixed(4),mb:+(sp.buf.length*sp.buf.numberOfChannels*4/1048576).toFixed(1)})})()`)));
  console.log(`   the theme: ${lx.sec} s, ${lx.mb} MB decoded at ${lx.q} Hz; ${lx.heard} s heard around the loop point; largest difference to the file ${lx.err.toExponential(1)} (${lx.join.toExponential(1)} at the loop point); quietest 100 ms ${lx.lo} dBFS; step at the loop point ${lx.step} (the music's own steps there reach ${lx.usual}); the music after the end against the start: ${lx.ov} dB (coding noise only)`);
  ok(lx.sec>=60&&lx.sec<=120,'the lobby theme is '+lx.sec+' s long (asked for: about a minute)');
  ok(lx.heard>5.5&&lx.err<1e-6&&lx.join<1e-6,'the theme: every sample through the loop point is the file\'s own, no gap and no doubled moment');
  ok(lx.lo>-45,'the theme: no drop-out at the loop point');ok(lx.step<=lx.usual,'the theme: no click at the loop point');ok(lx.ov<-12,'the theme runs on past its loop point into its own beginning, so a decoder that starts late or early cannot be heard');
  await P.p.evaluate(()=>__ev("Promise.all(MUSIC.map(audRaw)).then(()=>1)"));
  // 1) the notes
  const st=JSON.parse(await E(`JSON.stringify(MUSIC.filter(n=>!MUSF[n]).map(n=>{const S=AUD.song[n],L=S.bars*S.spb,on=new Array(L).fill(0),bar=new Array(S.bars).fill(0);
    for(const id in S.ch){const q=S.seq[id];if(!q)continue;for(let b=0;b<S.bars;b++){const P=S.pat[q[b]];if(q[b]<0||!P)continue;for(const e of P){on[b*S.spb+e[0]]++;bar[b]++}}}
    const idx=[];on.forEach((c,i)=>{if(c)idx.push(i)});let gap=0,wrap=0;for(let i=0;i<idx.length;i++){const a=idx[i],b2=i+1<idx.length?idx[i+1]:idx[0]+L,g=b2-a;if(g>gap)gap=g;if(i===idx.length-1)wrap=g}
    return {n,bpm:S.bpm,bars:S.bars,sec:+(S.bars*S.spb*60/S.bpm/4*16/S.spb).toFixed(1),emptyBars:bar.filter(x=>!x).length,minBar:Math.min(...bar),gap,wrap,first:on[0],last:idx[idx.length-1]}}))`));
  for(const s of st){console.log(`   ${s.n}: ${s.bpm} BPM, ${s.bars} bars, ${s.sec} s; notes in the quietest bar ${s.minBar}; longest gap between notes ${s.gap} steps; across the loop point ${s.wrap} steps (last note on step ${s.last}, ${s.first} notes on the first step)`);
    ok(s.emptyBars===0&&s.gap<=4&&s.wrap<=4&&s.first>0,`${s.n}: no silent bar, never more than a beat without a note, the last bar runs into the first`)}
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
  await E("playSolo();0");await waitE(P,"state==='play'&&AUD.mus&&AUD.mus.n==='solo'",30000,'solo track');await E("timeLeft=600;0");await sleep(1500);
  await live('solo');
  ok(!errs.length,'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
}catch(e){console.log('ERROR',e.message);fails++}
console.log(fails?fails+' FAILED':'ALL PASS');await b.close();process.exit(fails?1:0)})();
