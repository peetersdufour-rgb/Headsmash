// the audio manager: starts on the first tap, loads the sprites, one music track at a time (lobby -> Solo -> Classic -> Battle Royale),
// layers and stingers, pause ducking, hidden-page suspend, settings saved, smash materials, voice limits, no clipping, no errors
const {browser,player,sleep,waitE}=require('./ptlib');
(async()=>{const b=await browser();let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const SAVE={v:4,coins:1936,xp:3300,lvClaim:8,wp:45210,maps:['city'],bestW:{city:9800},cbt:1,tut:1};
try{
  const P=await player(b,{name:'NoahPD',vp:{width:390,height:844},extra:SAVE});const E=P.E;await sleep(800);
  ok(await E("AUD.ac===null"),'no audio before the first touch');
  // a meter on the master output: peak and level over the last moment
  const meter=`(()=>{if(!AUD.an){AUD.an=AUD.ac.createAnalyser();AUD.an.fftSize=2048;AUD.out.connect(AUD.an)}const d=new Float32Array(2048);AUD.an.getFloatTimeDomainData(d);let pk=0,s=0;for(const v of d){pk=Math.max(pk,Math.abs(v));s+=v*v}return JSON.stringify({pk,rms:Math.sqrt(s/d.length)})})()`;
  await P.p.mouse.click(195,300);await sleep(300);
  ok(await E("!!AUD.ac&&AUD.ac.state==='running'"),'the first tap starts audio ('+await E("AUD.ac&&AUD.ac.state")+')');await E(meter);
  await waitE(P,"!!(AUD.spr.sfx&&AUD.spr.kit&&AUD.spr.jingles&&AUD.mus&&AUD.mus.n==='lobby')",30000,'sprites and lobby music');
  ok(true,'sfx, kit and jingle sprites decoded; the lobby music plays');
  const offs=JSON.parse(await E("JSON.stringify(Object.fromEntries(Object.entries(AUD.spr).map(([k,v])=>[k,+v.o.toFixed(4)])))"));
  ok(Object.values(offs).every(o=>o>=0&&o<.06),'decoder offsets found from the marker clicks: '+JSON.stringify(offs));
  // every sound the game asks for exists
  const miss=JSON.parse(await E(`(()=>{const m=[],c=AUD.spr.sfx.c;for(const k in SFXD){const D=SFXD[k];if(D.n){for(let i=0;i<D.n;i++)if(!c[k+i])m.push(k+i)}else if(!c[k])m.push(k)}
    for(const k in ABS){const a=ABS[k];if(a&&!SFXD[a[0]])m.push('ABS '+k)}for(const j of['victory','podium','finish','levelup','unlock','ach','mission'])if(!AUD.spr.jingles.c[j])m.push(j);return JSON.stringify(m)})()`));
  ok(!miss.length,'every sound and tune the game uses is in the sprites'+(miss.length?' (missing '+miss+')':''));
  await sleep(1500);let m=JSON.parse(await E(meter));ok(m.rms>.003,'the lobby music is audible on the output (rms '+m.rms.toFixed(4)+', peak '+m.pk.toFixed(3)+')');
  let ahead=[];for(let i=0;i<8;i++){ahead.push(+(await E("(AUD.mus.k-(AUD.ac.currentTime-AUD.mus.t0)/AUD.mus.sec).toFixed(2)")));await sleep(300)}
  ok(ahead.every(a=>a>=0&&a<=12),'the sequencer stays just ahead of the audio clock (steps ahead: '+ahead.join(', ')+')');
  // menus: the lobby music carries on from screen to screen
  const k0=await E("AUD.mus.t0");await P.p.click('#gearBtn',{force:true});await sleep(700);
  ok(await E("!$('settings').classList.contains('hide')&&AUD.mus.n==='lobby'&&AUD.mus.t0==="+k0),'opening Settings keeps the same lobby track playing (no restart)');
  // settings: music and sound switches and volumes, saved on the device
  ok(await E("$('musBtn').getAttribute('aria-checked')==='true'&&$('sfxBtn').getAttribute('aria-checked')==='true'&&$('musVol').value==='80'&&$('sfxVol').value==='90'"),'Settings shows Music and Sound effects on, volumes 80% and 90%');
  await P.p.click('#musBtn');await sleep(500);
  ok(await E("save.mus===false&&AUD.mb.gain.value<.01&&JSON.parse(localStorage.getItem('headsmash-save')).mus===false"),'Music off: the music bus is silent and the choice is saved');
  ok(await E("$('musVol').closest('.vol').classList.contains('off')"),'the music volume slider dims while music is off');
  await P.p.click('#musBtn');await sleep(400);
  await P.p.evaluate(()=>{const el=document.getElementById('musVol');el.value='40';el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))});await sleep(500);
  ok(await E("save.musV===.4&&Math.abs(AUD.mb.gain.value-.16*.6)<.01&&$('musVolV').textContent==='40%'&&JSON.parse(localStorage.getItem('headsmash-save')).musV===.4"),'music volume 40%: bus gain '+(await E("AUD.mb.gain.value.toFixed(3)"))+', saved');
  await P.p.evaluate(()=>{const el=document.getElementById('sfxVol');el.value='0';el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))});await sleep(400);
  ok(await E("save.sfxV===0&&AUD.sb.gain.value<.01"),'sound effects volume 0: the effects bus is silent');
  await P.p.evaluate(()=>{for(const [id,v] of [['sfxVol','90'],['musVol','80']]){const el=document.getElementById(id);el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}});
  await P.p.click('#sfxBtn');await sleep(300);ok(await E("save.sfx===false&&AUD.sb.gain.value<.01&&sfx('tap')===null"),'Sound effects off: nothing plays');
  await P.p.click('#sfxBtn');await sleep(300);ok(await E("save.sfx!==false&&AUD.sb.gain.value>.7"),'Sound effects back on');
  await P.p.screenshot({path:'shots/aud_settings.png'});
  // the device keeps the audio settings when another player profile is chosen (they are device settings)
  ok(await E("PF_DEV.includes('mus')&&PF_DEV.includes('musV')&&PF_DEV.includes('sfxV')"),'audio settings belong to the device, not to a profile');
  await E("sheet('settings',false);0");await sleep(400);

  // smash materials and sizes
  const mats=JSON.parse(await E(`JSON.stringify([smMat({cat:'tree',s:2}),smMat({cat:'car',s:3}),smMat({cat:'car',s:4}),smMat({cat:'small',s:.5}),smMat({walk:1,s:.5}),smMat({cat:'stone',s:1}),smMat({bld:1,cat:'bld',s:7}),smMat({bld:1,cat:'bld',s:12}),smMat({bld:1,cat:'bld',s:22}),smMat({s:3})])`));
  ok(mats.join()==='wood,metal,metalh,pop,ppl,stone,house,househ,sky,stone','materials: '+mats.join());
  const cats=JSON.parse(await E(`(()=>{const o={};for(const x of objs){const m=smMat(x);o[m]=(o[m]||0)+1}return JSON.stringify(o)})()`));
  ok(['pop','ppl','wood','metal','house','sky'].every(k=>cats[k]>0),'City objects by smash sound: '+JSON.stringify(cats));
  // voice limits and grouping: 40 pops at once play as at most 4, and never more than 14 sounds together
  await E("for(let i=0;i<40;i++)sfx('pop');0");let vc=JSON.parse(await E("JSON.stringify({all:AUD.vo.length,pop:AUD.vo.filter(v=>v.k==='pop').length})"));
  ok(vc.pop<=4&&vc.all<=14,'40 pops at once: '+vc.pop+' pop voices, '+vc.all+' in all');
  await E("for(const k of['sky','househ','house','metalh','metal','wood','stone','burst','squash','counter','bonk','ab_smash','go','elim','wind','zone'])sfx(k);0");
  vc=JSON.parse(await E("JSON.stringify({all:AUD.vo.length,sky:AUD.vo.some(v=>v.k==='sky'),pops:AUD.vo.filter(v=>v.k==='pop').length})"));
  ok(vc.all<=14&&vc.sky,'a pile of big sounds: '+vc.all+' voices, the skyscraper kept (pops left: '+vc.pops+')');
  let pk=0;for(let i=0;i<10;i++){await sleep(60);pk=Math.max(pk,JSON.parse(await E(meter)).pk)}
  ok(pk<=1.0,'the limiter keeps the loudest moment under full scale (peak '+pk.toFixed(3)+')');
  // the same sound twice in a moment plays once
  await sleep(2500);const g=await E("(()=>{const a=sfx('bonk'),b=sfx('bonk');return a===b})()");ok(g,'the same sound twice within 40 ms is one voice');

  // Solo: its own track, never two tracks at once
  await sleep(500);let mem0=await E("JSON.stringify(Object.keys(AUD.spr).sort())");
  await E("playSolo();0");await sleep(300);
  ok(await E("state==='play'&&AUD.want==='solo'"),'PLAY SOLO asks for the Solo track');
  await waitE(P,"AUD.mus&&AUD.mus.n==='solo'",20000,'solo track');
  ok(await E("AUD.mus.t0>=AUD.gate-.001"),'the Solo track starts only after the lobby track has faded (no overlap)');
  ok(await E("!AUD.spr.lobby&&!!AUD.spr.solo"),'only one music track stays decoded: '+await E("Object.keys(AUD.spr).join()"));
  await sleep(1200);m=JSON.parse(await E(meter));ok(m.rms>.003,'Solo music is audible (rms '+m.rms.toFixed(4)+')');
  // a smash makes a sound by material
  const sm=await E(`(()=>{let o=null,bd=1e9;for(const x of objs)if(x.alive&&x.cat==='tree'&&!x.gone&&x.die<0){const d=Math.hypot(x.x-player.x,x.z-player.z);if(d<bd){bd=d;o=x}}if(!o)return 'none';const n0=AUD.vo.length;breakObj(o,player);return AUD.vo.some(v=>v.k==='wood')?'wood':'none ('+AUD.vo.map(v=>v.k)+')'})()`);
  ok(sm==='wood','the player smashing a tree plays a wood crack ('+sm+')');
  // last seconds: the clock ticks
  await E("timeLeft=4.5;0");await sleep(400);ok(await E("AUD.clk===5||AUD.clk===4"),'the clock ticks in the last five seconds (clk '+await E("AUD.clk")+')');
  // pause ducks the music, resume restores it
  await E("pauseGame();0");await sleep(500);ok(await E("paused&&AUD.dk.gain.value<.4&&AUD.ac.state==='running'"),'pause ducks the music to '+(await E("AUD.dk.gain.value.toFixed(2)"))+' (audio keeps running)');
  await E("resumeGame();0");await sleep(500);ok(await E("!paused&&AUD.dk.gain.value>.9"),'resume brings it back');
  // a hidden page suspends audio, a visible one resumes it
  await P.p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))});await sleep(500);
  ok(await E("AUD.ac.state==='suspended'"),'hidden page: audio suspended');
  await P.p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))});await sleep(600);
  ok(await E("AUD.ac.state==='running'"),'back on screen: audio resumes');
  await E("resumeGame();0");
  // the end: whistle, a tune for the result, then the lobby music
  await E("timeLeft=.05;0");await waitE(P,"state==='end'",8000,'match end');
  ok(await E("AUD.want===null&&AUD.vo.some(v=>v.k==='whistle')"),'match end: the music stops and the whistle blows');
  await sleep(1300);ok(await E("!!AUD.jv"),'then a result tune plays');
  await waitE(P,"AUD.mus&&AUD.mus.n==='lobby'",15000,'lobby after results');ok(true,'and the lobby music comes back after it');
  await E("for(const id of['lvup','unlock'])$(id).classList.add('hide');$('home').click();0");await sleep(800);ok(await E("state==='menu'&&AUD.mus.n==='lobby'"),'Return to Lobby: the lobby music carries on');

  // Classic: layer 1 in the last 30 seconds, the snare rise near the end
  await E("playMP('classic');0");await waitE(P,"state==='play'&&AUD.mus&&AUD.mus.n==='classic'",25000,'classic track');ok(true,'Classic plays its own track');
  ok(await E("AUD.mus.wl===0"),'Classic starts on the base layer');
  await E("timeLeft=29;0");await sleep(2500);ok(await E("AUD.mus.wl===1&&AUD.mus.lay===1"),'with 30 seconds left the Classic track adds its top layer (on a bar line)');
  await E("timeLeft=7.4;0");await sleep(400);ok(await E("AUD.rise===1&&AUD.st&&AUD.st.n==='classic'"),'with 7.5 seconds left the snare rise starts');
  const beat=await E("(()=>{const T=AUD.mus,b=T.sec*4,x=(AUD.st.t0-T.t0)/b;return Math.abs(x-Math.round(x))})()");ok(beat<.01,'the rise starts on a beat ('+beat.toFixed(4)+')');
  await E("leaveMatch();0");await sleep(1500);ok(await E("state==='menu'&&AUD.want==='lobby'&&!AUD.st"),'leaving the match: back to the lobby music, the rise stops');

  // Battle Royale: the intro sting lands on SMASH, then the track, layers grow with the zone
  await E("playMP('royale');0");await waitE(P,"state==='play'&&BRI.on",25000,'BR intro');
  ok(await E("AUD.want===null"),'during the intro the lobby music fades out');
  await waitE(P,"AUD.st&&AUD.st.k==='intro'",8000,'intro build');
  ok(await E("AUD.st.end-AUD.st.t0<=BRHIT+.001&&AUD.st.end-AUD.st.t0>.5"),'the intro build plays up to the hit ('+await E("(AUD.st.end-AUD.st.t0).toFixed(2)")+' s)');
  const hit=JSON.parse(await P.p.evaluate(()=>new Promise(r=>{const f=()=>{if(!__ev('BRI.on'))r(__ev("JSON.stringify({now:AUD.ac.currentTime,hit:AUD.hitAt,k:AUD.st&&AUD.st.k})"));else requestAnimationFrame(f)};f()})));
  ok(hit.k==='hit'&&Math.abs(hit.hit-hit.now)<.1,'the big hit plays on SMASH ('+(hit.hit-hit.now).toFixed(3)+' s)');
  await waitE(P,"!BRI.on&&AUD.mus&&AUD.mus.n==='royale'",20000,'royale track');ok(true,'after SMASH the Battle Royale track plays');
  ok(await E("AUD.mus.wl===0"),'it starts calm');
  await E("Z.st=3;0");await sleep(2500);ok(await E("AUD.mus.wl===2"),'as the zone closes (stage 4) it builds to layer 2 ('+await E("JSON.stringify({wl:AUD.mus.wl,lay:AUD.mus.lay,left:brLeft(),ph:Z.ph})")+')');
  await E("Z.st=6;0");await sleep(2500);ok(await E("AUD.mus.wl===3"),'late stages: the full track');
  await E("Z.st=1;0");await sleep(2500);ok(await E("AUD.mus.wl===3"),'and it never drops back during the match');
  m=JSON.parse(await E(meter));ok(m.rms>.003,'Battle Royale music is audible (rms '+m.rms.toFixed(4)+')');
  await E("leaveMatch();0");await sleep(1500);
  ok(await E("JSON.stringify(Object.keys(AUD.spr).filter(k=>MUSIC.includes(k)))")!=='[]','music decoded: '+await E("Object.keys(AUD.spr).join()"));
  ok(!P.errs.length,'no page errors'+(P.errs.length?': '+P.errs.slice(0,3).join(' | '):''));
}catch(e){console.log('FAIL exception '+(e.stack||e));fails++}
console.log(fails?`FAILED ${fails}`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
