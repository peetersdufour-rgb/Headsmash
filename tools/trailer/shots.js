/* The trailer's two staged shots (see shoot.js): the characters posing on the main avenue, and the logo landing (the game's own start sequence).
   setup brings the game to the moment; frame(t) runs in the game's scope before every picture; speed(t): how fast the game runs then. */
const LAB=async({E,wait})=>{await E("subEnsure('city',MODES.solo,()=>labBegin(),()=>{});0");await wait('LAB.on');await E("LAB.ts=1;LAB.pre=[];$('lab')&&$('lab').remove();$('tags').style.visibility='hidden';0")};
const S={};
// who, the pose, where the pose starts and ends, how far turned
const WHO=[['pumpkin','flex',.02,.3,-.25],['ninja~crimson','kick',.05,.4,.55],['alien','dab',.02,.4,.2],['robot~rainbow','dance',.1,.42,0],['ninja~frost','salute',.02,.4,-.2],['robot~lava','flex',.02,.3,.25],['alien~neon','cheer',.05,.42,-.15],['robot~gold','dab',.02,.4,.2],['ninja~gold','cheer',.05,.62,0]],STEP=.25;
S.who=WHO.map(w=>w[0]);S.step=STEP;
S.chars={len:STEP*(WHO.length-1)+.75,async setup(c){await LAB(c);await c.E("for(const k of['robot','pumpkin','ninja','alien'])figWant(k,true);0");await c.wait("['robot','pumpkin','ninja','alien'].every(k=>FIGC[k])");
    await c.E(`(()=>{const W=window;labSize(12);player.x=.5;player.z=-34;player.face=0;player.vx=player.vz=0;W.CH=${JSON.stringify(WHO)}.map(w=>{const b=w[0].split('~')[0],ch=makeChar(b,0,chHue(w[0]));ch.g.traverse(m=>{if(m.isMesh)m.receiveShadow=false});ch.g.visible=false;scene.add(ch.g);return {c:ch,e:w[1],a:w[2],b:w[3],y:w[4]}});
      for(const o of objs)if(o.alive&&(Math.hypot(o.x-3,o.z-10)<15||(Math.abs(o.x-.5)<13&&Math.abs(o.z+34)<13)||(Math.abs(o.x)<9&&o.z>-34&&o.z<12&&o.h>3))){o.alive=false;o.ax=o.ay=o.az=.001;o.dirty=true}player.g.visible=false;return CH.length})()`);await c.pump(6)},
  frame(t){const i=Math.min(CH.length-1,Math.floor(t/.25+1e-6)),u=t-i*.25,h=CH[i];if(i!==CH.n){CH.n=i;CH.forEach((q,k)=>{q.c.g.visible=k===i})}
    FILM.cam=()=>{player.g.visible=false;const c=h.c,r=12,s=1-Math.pow(1-Math.min(1,u/.13),3),p=h.a+(h.b-h.a)*s+Math.max(0,u-.13)*.09,o={y:0,yaw:h.y,sq:0,lean:0,roll:0,pitch:0,hit:1,snd:false};
      c.armL.rotation.set(0,0,-.13);c.armR.rotation.set(0,0,.13);c.legL.rotation.set(0,0,0);c.legR.rotation.set(0,0,0);c.headP.rotation.set(0,0,0);c.body.rotation.set(0,0,0);c.body.position.y=0;EMO[h.e].f(c,p,o);
      const pop=1+.16*Math.exp(-u*16)*Math.cos(u*26);c.g.position.set(player.x,o.y*r,player.z);c.g.rotation.set(o.pitch,o.yaw,o.roll);c.inner.rotation.x=o.lean;c.inner.scale.set(r*(1+o.sq*.6)*pop,r*(1-o.sq)*(2-pop),r*(1+o.sq*.6)*pop);
      return {p:[1.5,5,player.z+50-t*1.2],l:[player.x,16.6,player.z],fov:62,sh:[player.x,player.z+10,52]}}}};
// the start sequence: the dive over the city, the logo lands (at 1.3 s), its pieces hang in the air
S.logo={len:4.35,async setup(c){await c.E("subEnsure('city',MODES.solo,()=>{window.__go=1},()=>{});0");await c.wait('window.__go===1');
    // the buildings around it are cut into their pieces first, as during the studio's logo; less dust, so that the letters stay clear
    await c.E('introCut();0');await c.wait('FB.J.size===0');await c.E("(()=>{const IH=introHit;introHit=function(){const pe=pEmit;pEmit=function(x,y,z,vx,vy,vz,c,l,s,k){pe(x,y,z,vx*1.7,vy*1.3,vz*1.7,c,l*.3,s*.5,k)};IH();pEmit=pe};return 1})()");
    await c.E("(()=>{INX.flash=INX.end=1e9;for(const e of[...app.children])if(e!==renderer.domElement)e.style.visibility='hidden';state='menu';introCity();INT.ph=3;INT.t=0;INT.hit=INT.gl=INT.sd=false;INT.l=performance.now();INT.on=true;return 1})()")},
  info:'INT.brk.length+" buildings burst"',frame(){}};
module.exports=S;
