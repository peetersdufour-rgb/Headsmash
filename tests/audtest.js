// the audio manager: starts on the first tap, loads the sprites, one music track at a time (the lobby's theme -> the map's theme, in
// Solo, Classic and Battle Royale), the lift near the end, build-ups, pause ducking, hidden-page suspend, settings saved, smash materials, voice limits, no clipping, no errors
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
  await waitE(P,"!!(AUD.spr.sfx&&AUD.spr.smash&&AUD.spr.cues&&AUD.spr.jingles&&AUD.mus&&AUD.mus.n==='lobby')",30000,'sprites and lobby music');
  ok(true,'effects, breaking sounds, build-ups and tunes decoded; the lobby music plays');
  const offs=JSON.parse(await E("JSON.stringify(Object.fromEntries(Object.entries(AUD.spr).map(([k,v])=>[k,+v.o.toFixed(4)])))"));
  ok(Object.values(offs).every(o=>o>=0&&o<.06),'decoder offsets found from the marker clicks: '+JSON.stringify(offs));
  // every sound the game asks for exists
  // (Candy Kingdom's own sounds are a sprite apart, loaded with that world only: worldtest.js listens to them)
  await E("window.__cc=0;fetch('audio/candy.json').then(r=>r.json()).then(j=>{window.__cc=j.clips});0");await waitE(P,'!!__cc',15000,'the list of Candy Kingdom\'s sounds');
  const miss=JSON.parse(await E(`(()=>{const m=[],c=Object.assign({},__cc,AUD.spr.sfx.c,AUD.spr.smash.c);for(const k in SFXD){const D=SFXD[k];if(D.n){for(let i=0;i<D.n;i++)if(!c[k+i])m.push(k+i)}else if(!c[k])m.push(k)}
    for(const k in ABS){const a=ABS[k];if(a&&!SFXD[a[0]])m.push('ABS '+k)}for(const j of['victory','podium','finish','levelup','unlock','ach','mission'])if(!AUD.spr.jingles.c[j])m.push(j);return JSON.stringify(m)})()`));
  ok(await E("!AUD.spr.candy&&Object.keys(__cc).every(k=>!AUD.spr.sfx.c[k]&&!AUD.spr.smash.c[k])"),'in Suburban City Candy Kingdom\'s sounds are not loaded');
  ok(!miss.length,'every sound and tune the game uses is in the sprites'+(miss.length?' (missing '+miss+')':''));
  await sleep(1500);let m=JSON.parse(await E(meter));ok(m.rms>.003,'the lobby music is audible on the output (rms '+m.rms.toFixed(4)+', peak '+m.pk.toFixed(3)+')');
  ok(await E("(()=>{const s=AUD.mus.src,q=s.buffer.sampleRate,c=AUD.spr.lobby.c.loop;return AUD.spr.lobby.buf===s.buffer&&s.loop&&Math.abs(s.loopEnd-s.loopStart-c.d)<2/q&&[s.loopStart,s.loopEnd].every(x=>x*q===Math.round(x*q))&&s.loopStart>.2&&s.loopEnd<s.buffer.duration-.05})()"),'it is the theme: a finished recording that the audio engine repeats by itself, from whole sample to whole sample, never the marker click');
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

  // smash sounds by material and size (the kinds the debris uses): main sound first, then its accents
  const mats=JSON.parse(await E(`JSON.stringify([smOf('tree',2)[0],smOf('tree',.8)[0],smOf('car',3)[0],smOf('car',4)[0],smOf('prop',.5)[0],smOf('ppl',.5)[0],smOf('stone',1)[0],
    smOf('house',7)[0],smOf('house',12)[0],smOf('tower',22)[0],smOf('bush',1)[0],smOf('glass',2)[0],smOf('wood',3)[0],smOf('stone',5)[0],smOf('shop',10).join('+'),smOf('lmk',30).join('+')])`));
  ok(mats.join()==='wood,veg,metal,metalh,pop,ppl,stone,house,househ,sky,veg,glass,woodh,conc,househ+glassh+brick,sky+rubble+conc','materials: '+mats.join());
  const cats=JSON.parse(await E(`(()=>{const o={};for(const x of objs){const m=smOf(dxKind(x),x.s)[0];o[m]=(o[m]||0)+1}return JSON.stringify(o)})()`));
  ok(['pop','ppl','wood','veg','metal','house','sky'].every(k=>cats[k]>0),'City objects by smash sound: '+JSON.stringify(cats));
  ok(await E("smR('sky',20)<smR('sky',8)&&smR('pop',2)<smR('pop',.5)&&smR('house',12)<smR('house',6)"),'bigger things play lower');
  // voice limits and grouping: 40 pops at once play as at most 4, and never more than 14 sounds together
  await E("for(let i=0;i<40;i++)sfx('pop');0");let vc=JSON.parse(await E("JSON.stringify({all:AUD.vo.length,pop:AUD.vo.filter(v=>v.k==='pop').length})"));
  ok(vc.pop<=4&&vc.all<=14,'40 pops at once: '+vc.pop+' pop voices, '+vc.all+' in all');
  await E("for(const k of['sky','househ','house','metalh','metal','wood','stone','burst','glassh','rubble','brick','conc','squash','counter','bonk','ab_smash','go','elim','wind','zone'])sfx(k);0");
  vc=JSON.parse(await E("JSON.stringify({all:AUD.vo.length,sky:AUD.vo.some(v=>v.k==='sky'),pops:AUD.vo.filter(v=>v.k==='pop').length})"));
  ok(vc.all<=14&&vc.sky,'a pile of big sounds: '+vc.all+' voices, the skyscraper kept (pops left: '+vc.pops+')');
  let pk=0;for(let i=0;i<10;i++){await sleep(60);pk=Math.max(pk,JSON.parse(await E(meter)).pk)}
  ok(pk<=1.0,'the limiter keeps the loudest moment under full scale (peak '+pk.toFixed(3)+')');
  // the same sound twice in a moment plays once
  await sleep(2500);const g=await E("(()=>{const a=sfx('bonk'),b=sfx('bonk');return a===b})()");ok(g,'the same sound twice within 40 ms is one voice');

  // Solo: its own track, never two tracks at once
  await sleep(500);let mem0=await E("JSON.stringify(Object.keys(AUD.spr).sort())");
  await E("playSolo();0");await sleep(300);
  ok(await E("state==='play'&&AUD.want==='city'"),'PLAY SOLO asks for the theme of Suburban City');ok(await E("!AUD.spr.lobby&&!AUD.ld.lobby"),'the decoded theme (the biggest sound in the game) is let go right away');
  await waitE(P,"AUD.mus&&AUD.mus.n==='city'",20000,'the map\'s theme');
  ok(await E("AUD.mus.t0>=AUD.gate-.001"),'the city theme starts only after the lobby track has faded (no overlap)');
  ok(await E("!AUD.spr.lobby&&!!AUD.spr.city&&!AUD.spr.sweet"),'only one music track stays decoded: '+await E("Object.keys(AUD.spr).join()"));
  await sleep(1200);m=JSON.parse(await E(meter));ok(m.rms>.003,'the city theme is audible (rms '+m.rms.toFixed(4)+')');
  ok(await E("(()=>{const s=AUD.mus.src,q=s.buffer.sampleRate,c=AUD.spr.city.c.loop;return s.loop&&Math.abs(s.loopEnd-s.loopStart-c.d)<2/q&&[s.loopStart,s.loopEnd].every(x=>x*q===Math.round(x*q))&&s.playbackRate.value===1})()"),'it goes round by itself, on whole samples, at its own speed');
  await E("timeLeft=20;0");await sleep(700);ok(await E("AUD.mus.lift===0&&AUD.mus.src.playbackRate.value===1&&!AUD.rise"),'a Solo round stays relaxed to the end: no faster music, no drum roll');await E("timeLeft=150;0");
  // a smash makes a sound by material: a tree cracks (wood) with a leafy accent, or rustles (leaves) with a crack when small
  let sm=JSON.parse(await E(`(()=>{let o=null,bd=1e9;for(const x of objs)if(x.alive&&dxKind(x)==='tree'&&!x.gone&&x.die<0){const d=Math.hypot(x.x-player.x,x.z-player.z);if(d<bd){bd=d;o=x}}if(!o)return '{}';
    for(const v of AUD.vo.slice())vStop(v,AUD.ac.currentTime);breakObj(o,player,true);flushBatch(player,0,true);return JSON.stringify({s:+o.s.toFixed(2),ks:AUD.vo.map(v=>v.k)})})()`));
  const want=sm.s>=1.2?['wood','veg']:['veg','wood'];
  ok(sm.ks&&sm.ks[0]===want[0]&&sm.ks.includes(want[1]),`the player smashing a tree (size ${sm.s}) plays ${want[0]} with a ${want[1]} accent (${sm.ks})`);
  // several things in one smash: the biggest plays its own sound, at most two accents and two other materials, a burst for many
  sm=JSON.parse(await E(`(()=>{for(const v of AUD.vo.slice())vStop(v,AUD.ac.currentTime);const h=player;h.bk=h.bk||new Float32Array(NSK);h.bk.fill(0);
    for(const [k,s] of [['house',7],['car',2.5],['tree',2],['bush',.8],['ppl',.5],['prop',.6]])h.bk[SMKI[k]]=s;smMix(h,6,1);return JSON.stringify({ks:AUD.vo.map(v=>v.k),left:[...h.bk].some(x=>x>0)})})()`));
  ok(sm.ks[0]==='house'&&sm.ks.includes('brick')&&sm.ks.includes('glass')&&sm.ks.includes('metal')&&sm.ks.includes('wood')&&sm.ks.includes('rubble')&&sm.ks.length<=7&&!sm.left,
    'house + car + tree + bush + person + prop at once: '+sm.ks.join(', ')+' ('+sm.ks.length+' sounds, record cleared)');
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

  // Classic: the same theme; faster and a semitone higher in the last 30 seconds, a drum roll into the whistle
  await E("MATCH.lastMp='';MPN='city';playMP('classic');0");await waitE(P,"state==='play'&&AUD.mus&&AUD.mus.n==='city'",25000,'the map\'s theme in Classic');ok(true,'Classic plays the map\'s theme too');
  ok(await E("AUD.mus.lift===0&&AUD.mus.src.playbackRate.value===1"),'Classic starts at the normal speed');
  await E("timeLeft=29;0");await sleep(1800);ok(await E("AUD.mus.lift===3&&Math.abs(AUD.mus.src.playbackRate.value-1.0595)<.005"),'with 30 seconds left the music lifts: '+await E("AUD.mus.src.playbackRate.value.toFixed(3)")+' times as fast');
  await E("{const f=musRise;musRise=()=>{const t=timeLeft;f();window.__rs=AUD.st?AUD.st.end-AUD.st.t0-.4-t:9}}timeLeft=6.9;0");await sleep(400);ok(await E("AUD.rise===1&&AUD.st&&AUD.st.k==='rise'"),'with 7 seconds left the drum roll starts');
  const top=await E("__rs");ok(Math.abs(top)<.05,'it is loudest when the whistle blows ('+top.toFixed(3)+' s apart; the roll\'s last .4 s ring on after it)');
  await E("leaveMatch();0");await sleep(1500);ok(await E("state==='menu'&&AUD.want==='lobby'&&!AUD.st"),'leaving the match: back to the lobby music, the rise stops');

  // Battle Royale: the build-up lands on SMASH, then the map's theme, which lifts as the zone closes
  await E("MATCH.lastMp='';MPN='candy';playMP('royale');0");await waitE(P,"state==='play'&&BRI.on",45000,'BR intro');
  ok(await E("AUD.want===null"),'during the intro the lobby music fades out');
  await waitE(P,"AUD.st&&AUD.st.k==='intro'",8000,'intro build');
  ok(await E("AUD.st.end-AUD.st.t0<=BRHIT+.001&&AUD.st.end-AUD.st.t0>.5"),'the intro build plays up to the hit ('+await E("(AUD.st.end-AUD.st.t0).toFixed(2)")+' s)');
  const hit=JSON.parse(await P.p.evaluate(()=>new Promise(r=>{const f=()=>{if(!__ev('BRI.on'))r(__ev("JSON.stringify({now:AUD.ac.currentTime,hit:AUD.hitAt,k:AUD.st&&AUD.st.k})"));else requestAnimationFrame(f)};f()})));
  ok(hit.k==='hit'&&Math.abs(hit.hit-hit.now)<.1,'the big hit plays on SMASH ('+(hit.hit-hit.now).toFixed(3)+' s)');
  await waitE(P,"!BRI.on&&AUD.mus&&AUD.mus.n==='sweet'",20000,'Candy Kingdom\'s theme after the intro');const late=await E("AUD.mus.t0-AUD.hitAt");ok(late<.7,'after SMASH Candy Kingdom\'s own theme plays ('+late.toFixed(2)+' s after the hit)');
  ok(await E("AUD.mus.lift===0&&AUD.mus.src.playbackRate.value===1&&AUD.st&&AUD.st.k==='hit'"),'it starts calm, and the hit rings on');
  await E("Z.st=3;0");await sleep(2500);ok(await E("AUD.mus.lift===2&&AUD.mus.src.playbackRate.value>1.02"),'as the zone closes (stage 4) it gets a little faster ('+await E("JSON.stringify({lift:AUD.mus.lift,rate:+AUD.mus.src.playbackRate.value.toFixed(3),left:brLeft(),ph:Z.ph})")+')');
  await E("Z.st=6;0");await sleep(2500);ok(await E("AUD.mus.lift===3&&AUD.mus.src.playbackRate.value>1.05"),'late stages: a semitone up');
  await E("Z.st=1;0");await sleep(2500);ok(await E("AUD.mus.lift===3"),'and it never drops back during the match');
  m=JSON.parse(await E(meter));ok(m.rms>.003,'Battle Royale music is audible (rms '+m.rms.toFixed(4)+')');
  await E("leaveMatch();0");await sleep(1500);
  // music off from the start: the theme is neither fetched nor decoded; switched on, it comes
  const Q=await player(b,{name:'Quiet',vp:{width:390,height:844},extra:{...SAVE,mus:false}});const get=[];Q.p.on('request',r=>get.push(r.url()));await sleep(600);await Q.p.mouse.click(195,300);
  await waitE(Q,"!!(AUD.spr.sfx&&AUD.spr.smash)",30000,'effects without music');await sleep(9000);
  ok(await Q.E("!AUD.mus&&!AUD.spr.lobby&&!AUD.raw.lobby&&save.mus===false")&&!get.some(u=>/theme/.test(u)),'music off: the lobby theme is not loaded at all');
  await Q.E("playSolo();0");await waitE(Q,"state==='play'&&AUD.want===null",60000,'a match without music');await sleep(1500);ok(await Q.E("!AUD.mus&&!AUD.spr.city&&!AUD.raw.city")&&!get.some(u=>/city\.(mp3|json)/.test(u)),'a match without music does not load the map\'s theme either');await Q.E("leaveMatch();0");await sleep(2500);ok(await Q.E("state==='menu'&&!AUD.mus&&!AUD.spr.lobby")&&!get.some(u=>/theme/.test(u)),'nor after a match');
  await Q.p.click('#gearBtn',{force:true});await sleep(600);await Q.p.click('#musBtn',{force:true});await waitE(Q,"AUD.mus&&AUD.mus.n==='lobby'&&AUD.mb.gain.value>.1",15000,'theme after switching music on');ok(true,'switched on in Settings: the theme comes');
  ok(await E("JSON.stringify(Object.keys(AUD.spr).filter(k=>MUSIC.includes(k)))")!=='[]','music decoded: '+await E("Object.keys(AUD.spr).join()"));
  ok(!P.errs.length,'no page errors'+(P.errs.length?': '+P.errs.slice(0,3).join(' | '):''));
}catch(e){console.log('FAIL exception '+(e.stack||e));fails++}
console.log(fails?`FAILED ${fails}`:'ALL PASS');await b.close();process.exit(fails?1:0)})();
