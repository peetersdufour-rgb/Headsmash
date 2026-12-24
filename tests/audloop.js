// the music loops without a seam: the lobby's theme and the themes of the two maps are recordings that the audio engine repeats itself.
// Played from 3 s before its end, every single sample that comes out is the file's own, straight through the loop point; the sound never
// drops out or clicks there, and the file runs on past the loop point into its own beginning (phones start a decoded file a moment apart)
const {browser,player,sleep,waitE}=require('./ptlib');
(async()=>{const b=await browser();let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const SAVE={v:4,coins:500,xp:3300,lvClaim:8,wp:45210,maps:['city'],bestW:{city:9800},cbt:1,tut:1};
try{
  const P=await player(b,{name:'NoahPD',vp:{width:390,height:844},extra:SAVE});const E=P.E;const errs=[];P.p.on('pageerror',e=>errs.push(String(e)));await sleep(800);
  await P.p.mouse.click(195,300);await sleep(300);
  await waitE(P,"!!(AUD.spr.sfx&&AUD.spr.smash&&AUD.mus&&AUD.mus.n==='lobby')",30000,'lobby music');
  for(const [name,label] of [['lobby','the lobby theme'],['city','Suburban City'],['sweet','Candy Kingdom']]){
  await P.p.evaluate(n=>__ev(`audLoad('${n}').then(x=>!!x)`),name);
  const lx=JSON.parse(await P.p.evaluate(n=>__ev(`(async()=>{const ac=AUD.ac,sp=AUD.spr['${n}'],S=AUD.song['${n}'],R=[];
    const code="class X extends AudioWorkletProcessor{process(I){const h=I[0];if(h&&h[0]){const o=new Float32Array(256);o.set(h[0],0);o.set(h[1]||h[0],128);this.port.postMessage(o)}return true}}registerProcessor('x${n}',X)";
    await ac.audioWorklet.addModule(URL.createObjectURL(new Blob([code],{type:'application/javascript'})));const n=new AudioWorkletNode(ac,'x${n}',{numberOfInputs:1,numberOfOutputs:0});n.port.onmessage=e=>R.push(e.data);
    const A=AudioBufferSourceNode.prototype,st=A.start;A.start=function(t,o){return this.loop?st.call(this,t,this.loopEnd-3):st.apply(this,arguments)};const T=musMake('${n}',ac.currentTime+.4);A.start=st;T.g.disconnect();T.g.connect(n);
    await new Promise(r=>setTimeout(r,7500));T.src.stop();if('${n}'!=='lobby')audDrop('${n}');const q=sp.buf.sampleRate,a=Math.round(T.src.loopStart*q),b=Math.round(T.src.loopEnd*q),L=[0,1].map(c=>sp.buf.getChannelData(c)),N=R.length*128,O=[0,1].map(c=>{const o=new Float32Array(N);R.forEach((x,i)=>o.set(x.subarray(c*128,c*128+128),i*128));return o});
    let z=0;while(z<N&&!O[0][z]&&!O[1][z])z++;const pre=3*q,len=Math.min(6*q,N-z-8),want=(c,i)=>L[c][i<pre?b-pre+i:a+i-pre]*(S.gain||1),err=(d,i0,i1)=>{let m=0;for(let c=0;c<2;c++)for(let i=i0;i<i1;i++)m=Math.max(m,Math.abs(O[c][z+i]-want(c,i+d)));return m};
    let d=0,be=9;for(let k=0;k<6;k++){const e=err(k,0,4000);if(e<be){be=e;d=k}}
    const w=q/10|0;let lo=9;for(let i=pre-q;i<pre+q;i+=w){let s=0;for(let k=0;k<w;k++)s+=O[0][z+i+k]**2+O[1][z+i+k]**2;lo=Math.min(lo,Math.sqrt(s/w/2))}
    let dd=0,mm=0,st1=0;const us=[];for(let c=0;c<2;c++){for(let i=-4000;i<4000;i++){dd+=(L[c][b+i]-L[c][a+i])**2;mm+=L[c][a+i]**2}for(let i=-4000;i<4000;i++)us.push(Math.abs(L[c][a+i]-L[c][a+i-1]));st1=Math.max(st1,Math.abs(L[c][a]-L[c][b-1]))}us.sort((x,y)=>x-y);
    return JSON.stringify({sr:ac.sampleRate,q,sec:+((b-a)/q).toFixed(3),heard:+(len/q).toFixed(2),err:err(d,0,len),join:err(d,pre-w,pre+w),lo:+(20*Math.log10(lo)).toFixed(1),ov:+(10*Math.log10(dd/mm)).toFixed(1),step:+st1.toFixed(4),usual:+us[us.length*.99|0].toFixed(4),mb:+(sp.buf.length*sp.buf.numberOfChannels*4/1048576).toFixed(1)})})()`),name));
  console.log(`   ${label}: ${lx.sec} s, ${lx.mb} MB decoded at ${lx.q} Hz; ${lx.heard} s heard around the loop point; largest difference to the file ${lx.err.toExponential(1)} (${lx.join.toExponential(1)} at the loop point); quietest 100 ms ${lx.lo} dBFS; step at the loop point ${lx.step} (the music's own steps there reach ${lx.usual}); the music after the end against the start: ${lx.ov} dB (coding noise only)`);
  ok(lx.sec>=60&&lx.sec<=120,label+': '+lx.sec+' s long');
  ok(lx.heard>5.5&&lx.err<1e-6&&lx.join<1e-6,label+': every sample through the loop point is the file\'s own, no gap and no doubled moment');
  ok(lx.lo>-45,label+': no drop-out at the loop point');ok(lx.step<=lx.usual,label+': no click at the loop point');ok(lx.ov<-12,label+': the music runs on past its loop point into its own beginning, so a decoder that starts late or early cannot be heard');}
  ok(!errs.length,'no page errors'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
}catch(e){console.log('ERROR',e.message);fails++}
console.log(fails?fails+' FAILED':'ALL PASS');await b.close();process.exit(fails?1:0)})();
