/* Card pictures for the Shop, the Locker and the reward lists: the same models the game shows live (characters at full detail).
   Runs inside the game page after icons.js (it uses its helpers). Ids: type:id, coins:amount, emote:id@character. */
const FULL=['robot','pumpkin','ninja','alien'];for(const k of FULL)figWant(k,true);
// a soft shadow on the ground that fades out before the edge of the picture
const GROUND=(()=>{const m=new THREE.ShadowMaterial({opacity:.46,color:0x120a3a});m.onBeforeCompile=sh=>{sh.vertexShader='varying vec2 vGp;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvGp=position.xy;');sh.fragmentShader='varying vec2 vGp;\n'+sh.fragmentShader.replace('#include <fog_fragment>','gl_FragColor.a*=1.-smoothstep(.35,1.02,length(vGp));\n#include <fog_fragment>')};
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2),m);q.rotation.x=-PI/2;q.receiveShadow=true;q.userData.ground=1;return q})();
const VIEW={acc:[.42,.16],trail:[.14,.06],fx:[.18,.08],icon:[.24,.08],frame:[.24,.08],banner:[.1,.05],coins:[.12,.3],xp:[.28,.12],title:[.12,.06]};
const POSE={ // a stance per character, so four of them side by side do not look like copies
  robot:c=>{c.armR.rotation.set(-.35,0,.34);c.armL.rotation.set(.2,0,-.2);c.headP.rotation.set(.04,-.14,.04);c.legL.rotation.x=.1;c.legR.rotation.x=-.08},
  pumpkin:c=>{c.armR.rotation.set(-.2,0,.72);c.armL.rotation.set(-.15,0,-.62);c.headP.rotation.set(.03,-.12,-.06);c.legL.rotation.z=-.05;c.legR.rotation.z=.05},
  ninja:c=>{c.armR.rotation.set(-1.05,0,-.18);c.armL.rotation.set(.42,0,-.3);c.headP.rotation.set(.08,-.2,.02);c.legL.rotation.x=.26;c.legR.rotation.x=-.24;c.inner.rotation.x=.06},
  alien:c=>{c.armR.rotation.set(-.1,0,.46);c.armL.rotation.set(-2.5,0,-.28);c.headP.rotation.set(-.02,-.1,.07);c.legL.rotation.x=.06;c.legR.rotation.x=-.06}};
const figure=(cid,code,emo)=>{const c=makeChar(cid,false,code||0),w=new THREE.Group();
  if(emo&&EMO[emo]){const q={y:0,yaw:0,sq:0,lean:0,roll:0,pitch:0,hit:1,snd:false};EMO[emo].f(c,EMOP[emo]||.5,q);c.g.rotation.set(q.pitch,q.yaw,q.roll);c.g.position.y=Math.max(0,q.y);c.inner.scale.set(1+q.sq*.6,1-q.sq,1+q.sq*.6);c.inner.rotation.x=q.lean}else POSE[cid](c);
  c.g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(c.g),ce=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3()),k=2/Math.max(sz.y,sz.x*.95);w.scale.setScalar(k);const h=new THREE.Group();h.position.copy(ce).multiplyScalar(-1);h.add(c.g);w.add(h);
  const y=(emo==='headspin'||emo==='kick'||emo==='jacks'||emo==='twirl'?Math.min(0,b.min.y):b.min.y)-ce.y;w.updateMatrixWorld(true);return {w,floor:Math.min(y,b.min.y-ce.y)*k}};
const IT={
  list(){const L=[];for(const k of SK)L.push('char:'+k.id);for(const v of VARS)L.push('skin:'+v.id);for(const a of ACCK)L.push('acc:'+a);for(const t in TRAILS)L.push('trail:'+t);for(const f of FX)L.push('fx:'+f.id);
    for(const i in ICONS)L.push('icon:'+i);for(const f in FRAMES)L.push('frame:'+f);for(const b in BANNERS)L.push('banner:'+b);for(const n of[100,150,250,500])L.push('coins:'+n);for(const n of[50,100])L.push('xp:'+n);
    for(const k of SK)for(const e in EMOTES)L.push('emote:'+e+'@'+k.id);return L},
  async shot(key,n){for(let i=0;i<900&&!FULL.every(k=>FIGC[k]);i++)await new Promise(r=>setTimeout(r,100));
    const i=key.indexOf(':'),t=key.slice(0,i),id=key.slice(i+1),V=VIEW[t]||[.42,.1];let g,ex;
    if(t==='char'||t==='skin'||t==='emote'){const v=t==='skin'?varOf(id):null,q=id.split('@'),cid=t==='emote'?q[1]:v?v.b:id,F=figure(cid,v?FIN[v.f]:0,t==='emote'?q[0]:null);
      g=ST.model(x=>x.add(F.w));ST.aim(g,.4,.12,.93);GROUND.position.y=F.floor+.004;g.add(GROUND);const u=ST.shoot(g,n,{ex:1.12});g.remove(GROUND);for(const k in FIGV){const V=FIGV[k],B=FIGC[k.split('@')[0]];for(const p in V.geo){const a=V.geo[p];for(const s in a.attributes)if(B&&B.geo[p]&&a.attributes[s]===B.geo[p].attributes[s])a.deleteAttribute(s);a.setIndex(null);a.dispose()}delete FIGV[k]}return u}
    if(t==='icon'){const o=itemObj(t,id,0,{full:true});if(o.wait)await new Promise(r=>{if(o.wait.ok)r();else{o.wait.cb=r;setTimeout(r,4000)}});g=ST.model(q=>q.add(o.g))}   // the medal carries the icon's own artwork, as on the profile
    else g=ST.model(q=>q.add(itemObj(t,t==='coins'||t==='xp'?'':id,+id||0,{full:true}).g));
    ST.aim(g,V[0],V[1],.92);return ST.shoot(g,n,{ex:t==='acc'||t==='trail'||t==='fx'?1.12:1.08})}};
