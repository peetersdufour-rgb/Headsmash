/* Card pictures for the wheels, the Locker and the reward lists: the same models the game shows live (characters at full detail).
   Runs inside the game page after icons.js (it uses its helpers). Ids: type:id, coins:amount, tk:s and tk:e (a free spin). */
const FULL=['robot','pumpkin','ninja','alien'];for(const k of FULL)figWant(k,true);
// a soft shadow on the ground that fades out before the edge of the picture
const GROUND=(()=>{const m=new THREE.ShadowMaterial({opacity:.46,color:0x120a3a});m.onBeforeCompile=sh=>{sh.vertexShader='varying vec2 vGp;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGp=position.xy;');sh.fragmentShader='varying vec2 vGp;\n'+sh.fragmentShader.replace('#include <fog_fragment>','gl_FragColor.a*=1.-smoothstep(.35,1.02,length(vGp));\n#include <fog_fragment>')};
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2),m);q.rotation.x=-PI/2;q.receiveShadow=true;q.userData.ground=1;return q})();
const VIEW={acc:[.42,.16],trail:[.14,.06],tk:[.2,.1],icon:[.24,.08],frame:[.24,.08],banner:[.1,.05],coins:[.12,.3],xp:[.28,.12],title:[.12,.06]};
// stances: [right arm x,y,z, left arm x,y,z, head x,y,z, right leg x,z, left leg x,z, lean forward]. Every character has its own, so a page full of them is a crowd and not a set of copies
const STN={
  stand:[-.35,0,.34, .2,0,-.2, .04,-.14,.04, -.08,0, .1,0, 0],arms:[-.2,0,.72, -.15,0,-.62, .03,-.12,-.06, 0,.05, 0,-.05, 0],
  guard:[-1.05,0,-.18, .42,0,-.3, .08,-.2,.02, -.24,0, .26,0, .06],wave:[-.1,0,.46, -2.5,0,-.28, -.02,-.1,.07, -.06,0, .06,0, 0],
  hello:[-2.55,0,.34, .1,0,-.42, 0,-.06,-.08, .06,.04, -.06,-.04, 0],cheer:[-2.7,0,.42, -2.7,0,-.42, -.1,-.06,.05, 0,.1, 0,-.1, 0],
  run:[-1.0,0,.12, .95,0,-.16, .02,-.1,.03, .55,0, -.5,0, .16],strong:[-.55,0,1.0, -.55,0,-1.0, .06,-.1,0, 0,.12, 0,-.12, 0],
  show:[-.75,0,.85, -.1,0,-.3, .02,-.22,.1, .04,.03, -.08,-.05, 0],point:[-1.5,.15,-.05, .35,0,-.35, .04,-.02,-.04, .1,0, -.14,0, .05],
  sway:[.25,0,.5, -.7,0,-.42, .02,-.18,-.12, -.02,-.05, .1,.03, -.04],step:[.5,0,.28, -.75,0,-.24, .02,-.12,.02, -.36,0, .34,0, .05]};
const STANCE={robot:'stand','robot~racer':'step','robot~mint':'wave','robot~brick':'strong','robot~frost':'hello','robot~camo':'guard','robot~rainbow':'cheer','robot~chrome':'arms','robot~neon':'point','robot~lava':'strong','robot~nebula':'show','robot~gold':'sway',
  pumpkin:'arms','pumpkin~grape':'wave','pumpkin~lime':'hello','pumpkin~candy':'show','pumpkin~tiger':'guard','pumpkin~frost':'stand','pumpkin~toxic':'strong','pumpkin~pixel':'step','pumpkin~midnight':'sway','pumpkin~gold':'arms',
  ninja:'guard','ninja~crimson':'stand','ninja~ivory':'hello','ninja~tiger':'strong','ninja~frost':'point','ninja~midnight':'sway','ninja~chrome':'step','ninja~neon':'run','ninja~gold':'arms',
  alien:'wave','alien~blueb':'stand','alien~cherry':'show','alien~camo':'point','alien~pixel':'arms','alien~candy':'cheer','alien~toxic':'guard','alien~rainbow':'hello','alien~neon':'step','alien~gold':'strong'};
const pose=(c,n)=>{const p=STN[n]||STN.stand;c.armR.rotation.set(p[0],p[1],p[2]);c.armL.rotation.set(p[3],p[4],p[5]);c.headP.rotation.set(p[6],p[7],p[8]);c.legR.rotation.x=p[9];c.legR.rotation.z=p[10];c.legL.rotation.x=p[11];c.legL.rotation.z=p[12];c.inner.rotation.x=p[13]};
const figure=(cid,code,emo,who)=>{const c=makeChar(cid,false,code||0),w=new THREE.Group();
  if(emo&&EMO[emo]){const q={y:0,yaw:0,sq:0,lean:0,roll:0,pitch:0,hit:1,snd:false};EMO[emo].f(c,EMOP[emo]||.5,q);c.g.rotation.set(q.pitch,q.yaw,q.roll);c.g.position.y=Math.max(0,q.y);c.inner.scale.set(1+q.sq*.6,1-q.sq,1+q.sq*.6);c.inner.rotation.x=q.lean}else pose(c,STANCE[who]);
  c.g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c.g),ce=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3()),k=2/Math.max(sz.y,sz.x*.95);w.scale.setScalar(k);const h=new THREE.Group();h.position.copy(ce).multiplyScalar(-1);h.add(c.g);w.add(h);
  const y=(emo==='headspin'||emo==='kick'||emo==='jacks'||emo==='twirl'?Math.min(0,b.min.y):b.min.y)-ce.y;w.updateMatrixWorld(true);return {w,floor:Math.min(y,b.min.y-ce.y)*k}};
const IT={
  list(){const L=[];for(const c of CHARS)L.push('char:'+c.id);for(const a of ACCK)L.push('acc:'+a);for(const t in TRAILS)L.push('trail:'+t);
    for(const i in ICONS)L.push('icon:'+i);for(const f in FRAMES)L.push('frame:'+f);for(const b in BANNERS)L.push('banner:'+b);for(const n of[100,150,250,500])L.push('coins:'+n);for(const n of[50,100])L.push('xp:'+n);
    for(const e in EMOTES)L.push('emote:'+e);L.push('tk:s','tk:e');return L},
  async shot(key,n){for(let i=0;i<900&&!FULL.every(k=>FIGC[k]);i++)await new Promise(r=>setTimeout(r,100));
    const i=key.indexOf(':'),t=key.slice(0,i),id=key.slice(i+1),V=VIEW[t]||[.42,.1];let g,ex;
    if(t==='char'||t==='emote'){const F=t==='emote'?figure('robot',0,id):figure(chOf(id).b,chHue(id),null,id);
      g=ST.model(x=>x.add(F.w));ST.aim(g,.4,.12,.93);GROUND.position.y=F.floor+.004;g.add(GROUND);const u=ST.shoot(g,n,{ex:1.12});g.remove(GROUND);for(const k in FIGV){const V=FIGV[k],B=FIGC[k.split('@')[0]];for(const p in V.geo){const a=V.geo[p];for(const s in a.attributes)if(B&&B.geo[p]&&a.attributes[s]===B.geo[p].attributes[s])a.deleteAttribute(s);a.setIndex(null);a.dispose()}delete FIGV[k]}return u}
    if(t==='icon'){const o=itemObj(t,id,0,{full:true});if(o.wait)await new Promise(r=>{if(o.wait.ok)r();else{o.wait.cb=r;setTimeout(r,4000)}});g=ST.model(q=>q.add(o.g))}   // the medal carries the icon's own artwork, as on the profile
    else g=ST.model(q=>q.add(itemObj(t,t==='coins'||t==='xp'?'':id,+id||0,{full:true}).g));
    ST.aim(g,V[0],V[1],.92);return ST.shoot(g,n,{ex:t==='acc'||t==='trail'?1.12:1.08})}};
