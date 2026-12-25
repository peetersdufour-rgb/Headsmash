// tutorial layout check at several screen sizes: the card must not cover any visible HUD control, glows must sit on their targets
// node tutlayout.js [shots]
const {chromium}=require('playwright');
const SHOTS=process.argv[2]==='shots';
let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};
const VP=[{n:'phone',w:390,h:844,t:1},{n:'small',w:360,h:640,t:1},{n:'shortdesk',w:1280,h:600,t:0},{n:'tablet',w:820,h:1180,t:1},{n:'desk',w:1280,h:720,t:0}];
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  for(const v of VP){
    const ctx=await b.newContext({viewport:{width:v.w,height:v.h},deviceScaleFactor:1,hasTouch:!!v.t,isMobile:!!v.t});
    await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
      localStorage.setItem('headsmash-save',JSON.stringify({v:4,coins:100,xp:0,tut:0,cbt:0,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',name:'Noah'}))});
    const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:120000});
    await p.evaluate(()=>__ev("for(const id of['lvup','unlock'])$(id).classList.add('hide');save.pend=[];save.pendMaps=[];0"));await p.waitForTimeout(300);
    const ev=s=>p.evaluate(s=>__ev(s),s);
    await ev("tutStart('full','classic');0");await p.waitForFunction(()=>window.__ev('TUT.on&&!!TUT.mk'),null,{timeout:20000});await p.waitForTimeout(500);   // every step, with Attack and Dodge on screen (the Solo lesson shows a subset of these controls)
    await ev("paused=true;window.__run=function(sec){const dt=1/30;for(let t=0;t<sec;t+=dt){T+=dt;update(dt,T);updateCamera(dt,T);updateOverlay(dt);tutFrame(dt)}tutLayout();return 0};0");
    for(const s of[1,2,3,4,5,6,7]){
      if(s>1)await ev(`tutGo(${s});0`);
      if(s===5)await ev("TUT.k=1;tutGlow(['cbDg']);tutHand('cbDg');0");
      await ev("__run(1.2)");await p.waitForTimeout(800);await ev("tutLayout();0");await p.waitForTimeout(600);
      const r=JSON.parse(await ev(`(()=>{const a=app.getBoundingClientRect(),c=$('tutCard').getBoundingClientRect(),bad=[];
        for(const id of['scoreCard','pauseBtn','tm','lb','mini','cbAtk','cbDg','ab0','ab1']){const e=$(id);if(e.classList.contains('tuth')||e.classList.contains('hide')||e.offsetParent===null&&id!=='mini')continue;const r=e.getBoundingClientRect();if(r.width<2)continue;
          const ix=Math.min(r.right,c.right)-Math.max(r.left,c.left),iy=Math.min(r.bottom,c.bottom)-Math.max(r.top,c.top);if(ix>1&&iy>1)bad.push(id+' '+Math.round(ix)+'x'+Math.round(iy))}
        const gl=[];for(let i=0;i<2;i++){const id=TUT.gl[i];if(!id)continue;const g=$('tutG'+i).getBoundingClientRect(),e=$(id).getBoundingClientRect();const cx=Math.abs((g.left+g.right)/2-(e.left+e.right)/2),cy=Math.abs((g.top+g.bottom)/2-(e.top+e.bottom)/2);
          if(cx>3||cy>3||g.width<e.width)gl.push(id+' off by '+Math.round(cx)+','+Math.round(cy))}
        const k=$('tutOk').getBoundingClientRect();
        return JSON.stringify({bad,gl,top:Math.round(c.top),bot:Math.round(c.bottom),h:Math.round(c.height),okTop:Math.round(k.top),off:c.right>a.right+1||c.left<a.left-1})})()`));
      if(s===1){const g=JSON.parse(await ev("(()=>{const q=project(TUT.goal.x,0,TUT.goal.z),c=$('tutCard').getBoundingClientRect(),a=app.getBoundingClientRect();return JSON.stringify({y:q?Math.round(q[1]):-1,cb:Math.round(c.bottom-a.top),h:ovH,py:Math.round(project(player.x,player.rs,player.z)[1])})})()"));
        ok(g.y>g.cb+18&&g.y<g.h-120,`${v.n} step 1: goal circle on screen below the card (goal y ${g.y}, card bottom ${g.cb}, player y ${g.py}, screen ${g.h})`)}
      ok(!r.bad.length&&!r.gl.length&&!r.off,`${v.n} ${v.w}x${v.h} step ${s}: card ${r.top}-${r.bot}${r.bad.length?' COVERS '+r.bad.join(', '):''}${r.gl.length?' GLOW '+r.gl.join(', '):''}${r.off?' OFF-SCREEN':''}`);
      if(SHOTS&&(s===1||s===4||s===7)){await ev("pauseDraw=2;0");await p.waitForTimeout(350);await p.screenshot({path:`shots/tl_${v.n}_${s}.png`})}}
    // the Solo lesson's last step: the practice round shows the world tracker under the HUD
    {await ev("tutOff();tutBegin('solo');paused=true;tutGo(7);__run(1.2)");await p.waitForTimeout(800);await ev("tutLayout();0");await p.waitForTimeout(600);
      const r=JSON.parse(await ev(`(()=>{const a=app.getBoundingClientRect(),c=$('tutCard').getBoundingClientRect(),bad=[];
        for(const id of['scoreCard','pauseBtn','tm','wpt','mini','ab0','ab1']){const e=$(id);if(e.classList.contains('tuth')||e.classList.contains('hide')||e.offsetParent===null&&id!=='mini')continue;const r=e.getBoundingClientRect();if(r.width<2)continue;
          const ix=Math.min(r.right,c.right)-Math.max(r.left,c.left),iy=Math.min(r.bottom,c.bottom)-Math.max(r.top,c.top);if(ix>1&&iy>1)bad.push(id+' '+Math.round(ix)+'x'+Math.round(iy))}
        const gl=[];for(let i=0;i<2;i++){const id=TUT.gl[i];if(!id)continue;const g=$('tutG'+i).getBoundingClientRect(),e=$(id).getBoundingClientRect();const cx=Math.abs((g.left+g.right)/2-(e.left+e.right)/2),cy=Math.abs((g.top+g.bottom)/2-(e.top+e.bottom)/2);
          if(cx>3||cy>3||g.width<e.width)gl.push(id+' off by '+Math.round(cx)+','+Math.round(cy))}
        const sp=$('wpt').getBoundingClientRect(),n=$('wpN');
        return JSON.stringify({bad,gl,top:Math.round(c.top),bot:Math.round(c.bottom),off:c.right>a.right+1||c.left<a.left-1,spc:sp.width>200&&sp.height>12,cut:n.scrollWidth>n.clientWidth+1})})()`));
      ok(r.spc&&!r.bad.length&&!r.gl.length&&!r.off&&!r.cut,`${v.n} ${v.w}x${v.h} Solo practice round: card ${r.top}-${r.bot}${r.spc?'':' NO TRACKER'}${r.bad.length?' COVERS '+r.bad.join(', '):''}${r.gl.length?' GLOW '+r.gl.join(', '):''}${r.off?' OFF-SCREEN':''}${r.cut?' NAME CUT':''}`);
      if(SHOTS){await ev("pauseDraw=2;0");await p.waitForTimeout(350);await p.screenshot({path:`shots/tl_${v.n}_solo7.png`})}}
    ok(!errs.length,v.n+' no page errors '+(errs.length?errs.slice(0,2).join(' | '):''));
    await ctx.close()}
  // a phone held sideways: the 'turn upright' card covers the screen and a running match pauses under it
  {const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
    await ctx.addInitScript(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
      localStorage.setItem('headsmash-save',JSON.stringify({v:4,coins:100,xp:0,owned:['robot','classic'],skin:'robot',fx:'classic',map:'city',name:'Noah',tut:1,cbt:1}))});
    const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
    await p.goto('http://localhost:8765/index.html');await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&introGone'),null,{timeout:120000});
    await p.evaluate(()=>__ev("for(const id of['lvup','unlock'])$(id).classList.add('hide');save.pend=[];save.pendMaps=[];0"));
    ok(await p.evaluate(()=>getComputedStyle(document.getElementById('rotOv')).display==='none'),'portrait phone: no rotate card');
    await p.click('#play',{force:true});await p.waitForFunction(()=>window.__ev("TUT.on||state==='play'"),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(600);
    await p.setViewportSize({width:844,height:390});await p.waitForTimeout(500);
    ok(await p.evaluate(()=>getComputedStyle(document.getElementById('rotOv')).display==='flex'),'sideways phone: rotate card covers the screen');
    ok(await p.evaluate(()=>__ev("state==='play'&&paused&&!$('pause').classList.contains('hide')")),'sideways phone: the match pauses under it');
    if(SHOTS)await p.screenshot({path:'shots/tl_rot.png'});
    await p.setViewportSize({width:390,height:844});await p.waitForTimeout(400);
    ok(await p.evaluate(()=>getComputedStyle(document.getElementById('rotOv')).display==='none'),'upright again: card gone, pause menu waiting');
    ok(!errs.length,'rotate: no page errors '+errs.slice(0,2).join(' | '));await ctx.close()}
  console.log(fails?fails+' FAILED':'ALL PASS');await b.close()})();
