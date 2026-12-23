/* The rooms behind the 3D stage: the Locker's changing room and the Shop's market hall. Built from the same parts library as the game's
   models, lit with many light positions and developed once into a picture (studio.js rooms). The game shows the picture behind the
   live character, seen from exactly the same camera (SETC in index.html and here), so the two fit together. Floor at y -.42 */
const SETC={y:1.2,D:12,p:.19,tx:.36,ty:.29};   // the camera: aimed at (0,y,0), D away, p radians down; the picture covers +-tx, +-ty (tangents)
const FL=-.42,EM=(c,k)=>({emissive:c,emissiveIntensity:k||1.2}),sq=(w,h,r)=>shpRound([[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]]);
const arc=(r,t,a0,a1,z,seg)=>{const p=[];for(let i=0;i<=(seg||40);i++){const a=a0+(a1-a0)*i/(seg||40);p.push([Math.cos(a)*r,Math.sin(a)*r,z||0])}return taperG(p,()=>t,seg||40,14)};
function floorTiles(g,cols,w,n,m,z0,o){for(let i=-n;i<n;i++)for(let j=0;j<m;j++){const c=cols[(i+j+200)%cols.length];P(g,RB(w-.02,.1,w-.02,.012),c,(i+.5)*w,FL-.05,z0+(j+.5)*w,1,1,1,o)}P(g,G.box,'#1a2360',0,FL-.075,z0+m*w/2,n*2*w,.06,m*w)}
function accProp(g,id,x,y,z,s,ry,rz){const h=sub(g,x,y,z,0,ry||0,rz||0);h.scale.setScalar(s);const a=sub(h,0,-(ACBASE[id]||1.35),0),low=LOWP;ACB[id](a);const mv=null;return h}
const ACBASE={ac_hard:1.36,ac_cone:1.86,ac_viking:1.33,ac_duck:1.9,ac_top:1.83,ac_party:1.75,ac_wiz:1.67,ac_crown:1.62,ac_phones:.5,ac_chef:1.66,ac_prop:1.3};
/* one tall sports locker: a rounded body, a door with a bevelled panel, vents, a handle, a number plate and a light on top */
function locker(g,x,z,ry,c,no,o){o=o||{};const w=.98,h=3.05,t=sub(g,x,FL,z,0,ry),D=shade(c,-.45),L=shade(c,.28);
  P(t,RB(w,h,.8,.07),D,0,h/2+.1,-.02,1,1,1,{roughness:.45});P(t,RB(w+.04,.14,.86,.05),'#1a2352',0,.06,0,1,1,1,{roughness:.5});P(t,RB(w+.05,.16,.88,.06),L,0,h+.1,0,1,1,1,{roughness:.35});
  if(o.open){P(t,RB(w-.16,h-.42,.1,.03),'#0f1740',0,h/2+.06,.36);P(t,RB(w-.2,.05,.5,.02),L,0,h*.62,.2,1,1,1,{roughness:.4});P(t,RB(w-.2,.05,.5,.02),L,0,.42,.2,1,1,1,{roughness:.4});
    P(t,G.cylL,'#c9d4f5',0,h*.6-.12,.26,.02,w-.24,.02,{metalness:.9,roughness:.25}).rotation.z=PI/2;for(let i=0;i<9;i++)P(t,RB(.055,.018,.018,.008),'#ffffff',-.3+i*.075,h-.3,.4,1,1,1,EM('#bfe6ff',1.6));
    // the door, swung open
    const d=sub(t,-w/2+.02,h/2+.06,.4,0,-1.95);P(d,RB(w-.08,h-.3,.09,.04),c,(w-.08)/2,0,0,1,1,1,{roughness:.32});P(d,RB(w-.3,h*.36,.05,.03),L,(w-.08)/2,-.6,.05,1,1,1,{roughness:.32});return t}
  P(t,RB(w-.1,h-.3,.1,.05),c,0,h/2+.06,.4,1,1,1,{roughness:.32,metalness:.1});
  for(const y of[h*.3,h*.72]){P(t,RB(w-.3,h*.3,.05,.03),L,0,y+.02,.452,1,1,1,{roughness:.3});P(t,RB(w-.38,h*.3-.08,.05,.025),c,0,y+.02,.466,1,1,1,{roughness:.3})}
  for(let i=0;i<4;i++){P(t,RB(w*.4,.035,.03,.014),D,0,h*.72+.25-i*.085,.5);P(t,RB(w*.4,.035,.03,.014),D,0,h*.3+.25-i*.085,.5)}
  P(t,RB(.08,.36,.08,.035),'#ffd35c',w*.33,h*.5,.49,1,1,1,{metalness:.95,roughness:.22});P(t,extG(sq(.34,.24,.05),.04,.014),'#ffffff',-.02,h*.86+.02,.475,1,1,1,{roughness:.35});
  const n=sub(t,-.02,h*.86+.02,.51);n.scale.setScalar(.15);letters(n,no,'#22306e',{d:.1,b:.02,sp:.03});P(t,G.sphL,'#7dffb0',w*.33,h*.62,.47,.026,.026,.02,EM('#5dffa0',2.4));return t}
function bench(g,x,z,w){const t=sub(g,x,FL,z);for(let i=0;i<3;i++)P(t,RB(w,.09,.17,.035),i%2?'#f0a856':'#ffc276',0,.52,-.2+i*.2,1,1,1,{roughness:.45});for(const s of[-1,1]){P(t,RB(.1,.5,.1,.03),'#2b3a86',s*(w/2-.22),.25,-.15,1,1,1,{metalness:.5,roughness:.35});P(t,RB(.1,.5,.1,.03),'#2b3a86',s*(w/2-.22),.25,.17,1,1,1,{metalness:.5,roughness:.35});P(t,RB(.12,.08,.56,.03),'#2b3a86',s*(w/2-.22),.45,0,1,1,1,{metalness:.5,roughness:.35})}return t}
function sportsBag(g,x,y,z,ry,c){const t=sub(g,x,y,z,0,ry),D=shade(c,-.35);P(t,CAP(.3,.6),c,0,.29,0,1,1,1,{roughness:.6}).rotation.z=PI/2;for(const s of[-1,1]){P(t,TR(.302,.028,TAU,8,32),D,s*.3,.29,0,1,1,1,{roughness:.55}).rotation.y=PI/2;P(t,G.sph,D,s*.6,.29,0,.05,.2,.2,{roughness:.6})}
  P(t,arc(.24,.03,.2,PI-.2,0,20),D,0,.46,.12,1,1,1,{roughness:.5});P(t,arc(.24,.03,.2,PI-.2,0,20),D,0,.46,-.12,1,1,1,{roughness:.5});P(t,extG(shpStar(5,.13,.06),.04,.015),'#ffd23f',0,.3,.3,1,1,1,{roughness:.3})}
function ball(g,x,y,z,r,a,b){P(g,G.sph,a,x,y,z,r,r,r,{roughness:.35});for(const q of[0,PI/3,-PI/3]){const m=P(g,TR(1.004,.035,TAU,8,48),b,x,y,z,r,r,r,{roughness:.4});m.rotation.set(.3,q+.4,.2)}}
function pennants(g,x0,y0,x1,y1,z,dip,n,C){const f=t=>[x0+(x1-x0)*t,y0+(y1-y0)*t-dip*Math.sin(t*PI)];const pts=[];for(let i=0;i<=16;i++){const q=f(i/16);pts.push([q[0],q[1],z])}P(g,taperG(pts,()=>.018,32,6),'#ffffff',0,0,0,1,1,1,{roughness:.6});
  for(let i=0;i<n;i++){const t=(i+.5)/n,q=f(t),a=Math.atan2((y1-y0)-dip*PI*Math.cos(t*PI),x1-x0),m=P(g,extG(shpRound([[-.15,0,.02],[.15,0,.02],[0,-.36,.03]]),.02,.01),C[i%C.length],q[0],q[1],z+.02,1,1,1,{roughness:.55});m.rotation.z=a;m.rotation.x=-.08}}

const RM={
  locker(g,fl){const W1='#3f74ee',W2='#2f5bd2',W3='#22409f',C='#5fe6ff';
    floorTiles(fl,['#2f55cf','#2849b6'],1.15,8,9,-5.2,{roughness:.5});
    // the wall: tall bevelled panels, a skirting, a light strip and a darker band above it
    for(let i=-9;i<=9;i++){const x=i*1.02;if(Math.abs(x)<1.9)continue;P(g,RB(.96,3.9,.16,.06),i%2?W1:W2,x,1.62,-5.05,1,1,1,{roughness:.5})}P(g,G.box,W3,0,2,-5.2,22,9,.1,{roughness:.7});
    P(g,RB(20,.34,.24,.06),'#1a2f86',0,FL+.17,-4.98,1,1,1,{roughness:.4});P(g,RB(20,.26,.3,.07),'#ffc94a',0,3.72,-4.98,1,1,1,{metalness:.9,roughness:.28});P(g,RB(20,.05,.06,.02),C,0,3.52,-4.86,1,1,1,EM(C,2.2));P(g,RB(20,.05,.06,.02),C,0,3.92,-4.86,1,1,1,EM(C,2.2));
    for(let i=-8;i<=8;i++){P(g,RB(1.1,1.7,.2,.07),i%2?'#2747b4':'#2140a4',i*1.2,5.0,-5.05,1,1,1,{roughness:.55});P(g,extG(shpStar(5,.27,.125),.06,.025),'#4f7bf0',i*1.2,4.9,-4.93,1,1,1,{roughness:.4})}
    // the portal behind the character: steps, a deep bevelled gold and white frame, light rings and a bright dish with rays
    const p=sub(g,0,.98,-4.9),R=2.02;P(p,lat([[0,-.1],[R-.1,-.1],[R-.1,.05],[0,.05]],72),'#2f9bf5',0,0,-.06,1,1,1,{roughness:.55}).rotation.x=PI/2;
    for(let i=0;i<20;i++){const a=i/20*TAU;const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(Math.cos(-.079)*(R-.12),Math.sin(-.079)*(R-.12));s.lineTo(Math.cos(.079)*(R-.12),Math.sin(.079)*(R-.12));s.closePath();const m=P(p,extG(s,.03,.008),'#66c4ff',0,0,.0,1,1,1,{roughness:.5});m.rotation.z=a+.079}
    P(p,lat([[0,0],[.95,0],[1.0,.05],[.95,.1],[0,.1]],64),'#8fe0ff',0,0,.0,1,1,1,Object.assign({roughness:.5},EM('#6fd2ff',.95))).rotation.x=PI/2;
    P(p,TR(R-.06,.05,TAU,10,96),C,0,0,.05,1,1,1,EM(C,2.4));P(p,TR(1.34,.026,TAU,8,80),'#ffffff',0,0,.04,1,1,1,EM('#d8f8ff',1.8));
    P(p,lat([[R,-.2],[R+.34,-.2],[R+.36,.1],[R+.3,.26],[R+.08,.26],[R,.14]],96),'#f3f6ff',0,0,0,1,1,1,{roughness:.25,metalness:.1}).rotation.x=PI/2;P(p,TR(R+.36,.075,TAU,12,96),'#ffc53d',0,0,.1,1,1,1,{metalness:.95,roughness:.22});P(p,TR(R+.02,.05,TAU,10,96),'#ffc53d',0,0,.22,1,1,1,{metalness:.95,roughness:.22});
    for(let i=0;i<28;i++){const a=i/28*TAU;P(p,G.sph,'#fff6d8',Math.cos(a)*(R+.19),Math.sin(a)*(R+.19),.27,.062,.062,.045,EM('#fff0c0',1.9))}
    // columns on both sides of the portal with light bars
    for(const s of[-1,1]){const x=s*2.72;P(g,RB(.42,4.3,.42,.1),'#dfe7ff',x*1.0,1.55,-4.72,1,1,1,{roughness:.3});P(g,RB(.09,3.6,.06,.03),C,x,1.5,-4.49,1,1,1,EM(C,2.1));P(g,RB(.56,.26,.56,.08),'#ffc53d',x,FL+.13,-4.7,1,1,1,{metalness:.95,roughness:.25});P(g,RB(.56,.22,.56,.08),'#ffc53d',x,3.5,-4.7,1,1,1,{metalness:.95,roughness:.25})}
    // lockers on both sides, turned a little towards the middle
    const CL=['#ff7a2f','#8f5bff','#ffc02e','#2fc56a','#ff4f8b'];const L=[[1.98,-3.5],[2.94,-3.36],[3.9,-3.16],[4.84,-2.9],[5.76,-2.58]];
    L.forEach(([x,z],i)=>{locker(g,x,z,-.1-i*.05,CL[i],['12','07','24','03','18'][i]);locker(g,-x,z,.1+i*.05,CL[(i+3)%5],['01','10','99','05','33'][i])});
    for(const [id,x,z,s,r] of[['ac_viking',2.02,-3.42,.4,-.25],['ac_duck',2.98,-3.28,.42,-.5],['ac_cone',3.92,-3.1,.46,.2],['ac_top',-2.02,-3.42,.42,.3],['ac_hard',-2.98,-3.28,.42,.4],['ac_party',-3.9,-3.1,.46,0]])accProp(g,id,x,FL+3.05+.2,z,s,r);
    bench(g,3.35,-1.75,2.6);sportsBag(g,3.0,FL+.57,-1.78,-.35,'#ff4f8b');ball(g,3.95,FL+.57+.27,-1.72,.27,'#ff9a2e','#5a2a08');
    bench(g,-3.35,-1.75,2.6);accProp(g,'ac_phones',-2.75,FL+.62,-1.72,.36,.4);sportsBag(g,-3.7,FL+.57,-1.78,.35,'#2fb8ff');
    ball(g,2.2,FL+.24,-2.15,.24,'#ffffff','#2f5bd2');P(g,RB(.5,.42,.42,.07),'#ffc02e',-2.18,FL+.21,-2.35,1,1,1,{roughness:.5}).rotation.y=.35;P(g,RB(.38,.32,.34,.06),'#ff7a2f',-2.12,FL+.58,-2.37,1,1,1,{roughness:.5}).rotation.y=-.2;
    pennants(g,-5.6,4.3,-1.2,3.3,-3.9,.45,11,['#ff4f8b','#ffd23f','#35d0ff','#7dff8a','#ffffff']);pennants(g,1.2,3.3,5.6,4.3,-3.9,.45,11,['#ffd23f','#35d0ff','#ff4f8b','#ffffff','#7dff8a'])},
  shop(g,fl){const V1='#8a48ea',V2='#7436d6',V3='#4f1fa8',Au='#ffc53d',au={metalness:.95,roughness:.23},B=EM('#fff0c0',2.1);
    floorTiles(fl,['#7a3bdc','#5a27b6'],1.15,8,9,-5.2,{roughness:.5});
    P(g,G.box,V3,0,2,-5.2,24,10,.1,{roughness:.7});for(let i=-9;i<=9;i++){const x=i*1.02;P(g,RB(.97,5.6,.16,.07),i%2?V1:V2,x,2.4,-5.05,1,1,1,{roughness:.5});P(g,extG(shpRound([[0,.2,.03],[.14,0,.03],[0,-.2,.03],[-.14,0,.03]]),.05,.02),'#a874ff',x,2.0,-4.95,1,1,1,{roughness:.35});P(g,extG(shpRound([[0,.2,.03],[.14,0,.03],[0,-.2,.03],[-.14,0,.03]]),.05,.02),'#a874ff',x,3.6,-4.95,1,1,1,{roughness:.35})}
    P(g,RB(20,.36,.26,.07),'#3d1688',0,FL+.18,-4.98,1,1,1,{roughness:.4});P(g,RB(20,.1,.28,.04),Au,0,FL+.4,-4.96,1,1,1,au);
    // the archway: a pink dish with rays, a gold frame with light bulbs
    const p=sub(g,0,.98,-4.86),R=2.02;P(p,lat([[0,-.1],[R-.1,-.1],[R-.1,.05],[0,.05]],72),'#ef4fb4',0,0,-.06,1,1,1,{roughness:.55}).rotation.x=PI/2;
    for(let i=0;i<20;i++){const a=i/20*TAU,s=new THREE.Shape();s.moveTo(0,0);s.lineTo(Math.cos(-.079)*(R-.12),Math.sin(-.079)*(R-.12));s.lineTo(Math.cos(.079)*(R-.12),Math.sin(.079)*(R-.12));s.closePath();const m=P(p,extG(s,.03,.008),'#ff8fd6',0,0,0,1,1,1,{roughness:.5});m.rotation.z=a+.079}
    P(p,lat([[0,0],[.95,0],[1.0,.05],[.95,.1],[0,.1]],64),'#ffb6e8',0,0,0,1,1,1,Object.assign({roughness:.5},EM('#ff98e0',.95))).rotation.x=PI/2;P(p,TR(1.34,.026,TAU,8,80),'#ffffff',0,0,.04,1,1,1,EM('#ffe6fa',1.7));P(p,TR(R-.06,.05,TAU,10,96),'#ff8fe0',0,0,.05,1,1,1,EM('#ff8fe0',2));
    P(p,lat([[R,-.2],[R+.44,-.2],[R+.46,.1],[R+.38,.28],[R+.08,.28],[R,.14]],96),'#e0367a',0,0,0,1,1,1,{roughness:.3}).rotation.x=PI/2;P(p,TR(R+.45,.09,TAU,12,96),Au,0,0,.12,1,1,1,au);P(p,TR(R+.02,.06,TAU,10,96),Au,0,0,.22,1,1,1,au);
    for(let i=0;i<30;i++){const a=i/30*TAU;P(p,G.sph,'#fff6d8',Math.cos(a)*(R+.235),Math.sin(a)*(R+.235),.3,.075,.075,.055,B)}
    // velvet curtains at the far sides, tied back with gold rope
    for(const s of[-1,1]){for(let i=0;i<9;i++){const x=s*(4.3+i*.26);P(g,taperG([[x,5.6,-3.7],[x+s*.02*i,3,-3.7],[x+s*.2,.9,-3.72],[x-s*.05,FL,-3.7]],()=>.19,22,12),i%2?'#c51f5b':'#e23a74',0,0,0,1,1,1,{roughness:.62})}P(g,TR(1.15,.075,PI,10,40),Au,s*5.35,.95,-3.62,1,.28,1,au).rotation.z=PI}
    // market stalls: a counter with a front panel, posts, a scalloped striped awning and goods on the shelves
    for(const s of[-1,1]){const t=sub(g,s*3.28,FL,-3.15,0,-s*.2),w=2.5;P(t,RB(w,1.02,.95,.08),'#5a2ab0',0,.51,0,1,1,1,{roughness:.4});P(t,RB(w+.16,.14,1.1,.05),Au,0,1.07,0,1,1,1,au);for(let i=0;i<4;i++){P(t,RB(.5,.68,.06,.05),i%2?'#ff5f9e':'#ffcf3f',-w/2+.36+i*.594,.52,.47,1,1,1,{roughness:.35});P(t,extG(shpStar(5,.15,.07),.05,.018),'#ffffff',-w/2+.36+i*.594,.53,.51,1,1,1,{roughness:.3})}
      for(const q of[-1,1])P(t,RB(.12,2.9,.12,.04),Au,q*(w/2-.06),2.2,-.36,1,1,1,au);P(t,RB(w-.1,.09,.6,.03),'#a874ff',0,2.02,-.3,1,1,1,{roughness:.4});P(t,G.box,'#3a1480',0,2.1,-.5,w-.1,2.1,.06,{roughness:.6});P(t,RB(w-.2,.05,.05,.02),'#fff0c0',0,1.96,-.02,1,1,1,B);
      const aw=sub(t,0,3.62,-.42,.42);for(let i=0;i<8;i++){const c=i%2?'#ffffff':'#ff3f7f',x=-w/2-.12+(i+.5)*(w+.24)/8,ww=(w+.24)/8;P(aw,RB(ww,.09,1.35,.03),c,x,0,.66,1,1,1,{roughness:.5});const sc=P(aw,lat([[0,-.05],[ww/2,-.05],[ww/2,.05],[0,.05]],24),c,x,-.02,1.32,1,1,1,{roughness:.5});sc.rotation.x=PI/2-.42}
      const goods=s>0?[['ac_top',-.75,1.14,.05,.42,.2],['ac_crown',0,1.14,.08,.42,-.1],['ac_party',.75,1.14,.05,.42,-.3]]:[['ac_chef',-.75,1.14,.05,.4,.3],['ac_viking',.02,1.14,.08,.4,.1],['ac_duck',.78,1.14,.02,.4,-.3]];
      for(const [id,x,y,z,k,r] of goods){P(t,lat([[0,0],[.26,0],[.28,.04],[.22,.1],[.2,.2],[0,.2]],32),'#fff3ff',x,y,z,1,1,1,{roughness:.3});accProp(t,id,x,y+.2,z,k,r)}
      const C2=['#35d0ff','#7dff8a','#ffd23f','#ff7ab8'];for(let i=0;i<4;i++){const x=-.86+i*.57,k=.36+((i*7)%3)*.05,b=sub(t,x,2.07+k/2,-.28,0,.3-i*.2);P(b,RB(k,k,k,.05),C2[(i+(s>0?0:2))%4],0,0,0,1,1,1,{roughness:.4});P(b,RB(k*.2,k+.02,k+.02,.02),'#ffffff',0,0,0,1,1,1,{roughness:.4});P(b,RB(k+.02,k+.02,k*.2,.02),'#ffffff',0,0,0,1,1,1,{roughness:.4});for(const q of[-1,1]){const l=P(b,TR(.075,.028,TAU,8,18),'#ffffff',q*.075,k/2+.06,0,1.1,.8,1,{roughness:.4});l.rotation.z=q*.5}}}
    // gift boxes and coin stacks on the floor
    for(const [x,z,k,c,d] of[[2.02,-2.35,.5,'#35d0ff','#ffffff'],[-2.05,-2.45,.56,'#ffd23f','#ff4f8b'],[-2.1,-2.44,.36,'#ff5f9e','#ffffff']]){const up=c==='#ff5f9e'?.56:0,b=sub(g,x,FL+k/2+up,z,0,x>0?-.4:.3+up);P(b,RB(k,k,k,.05),c,0,0,0,1,1,1,{roughness:.4});P(b,RB(k*.2,k+.02,k+.02,.02),d,0,0,0,1,1,1,{roughness:.4});P(b,RB(k+.02,k+.02,k*.2,.02),d,0,0,0,1,1,1,{roughness:.4});for(const q of[-1,1]){const l=P(b,TR(.11,.04,TAU,8,20),d,q*.11,k/2+.08,0,1.1,.8,1,{roughness:.4});l.rotation.z=q*.5}}
    for(let i=0;i<5;i++)coin(g,1.62,FL+.05+i*.085,-1.98,0,i*.7,0,.42);for(let i=0;i<3;i++)coin(g,1.28,FL+.05+i*.085,-1.72,0,i,0,.42);
    pennants(g,-6,4.6,-.9,3.55,-3.3,.5,12,['#ffd23f','#35d0ff','#ff4f8b','#ffffff','#7dff8a']);pennants(g,.9,3.55,6,4.6,-3.3,.5,12,['#35d0ff','#ff4f8b','#ffffff','#7dff8a','#ffd23f'])}};
// lights that belong to a room: [colour, intensity, x, y, z, reach]
const RL={locker:[['#8fe6ff',1.5,0,1.3,-3.2,7],['#5fd8ff',.9,-2.6,1.6,-3.6,4],['#5fd8ff',.9,2.6,1.6,-3.6,4],['#6fb0ff',.8,-5.5,3.6,-3.4,6],['#6fb0ff',.8,5.5,3.6,-3.4,6],['#ffffff',.55,0,3.2,1.5,10]],
  shop:[['#ff9fe0',1.5,0,1.3,-3.2,7],['#ffd9a0',1.1,-3.2,2.0,-1.9,4.5],['#ffd9a0',1.1,3.2,2.0,-1.9,4.5],['#c79bff',.8,-5.5,3.6,-2.6,6],['#c79bff',.8,5.5,3.6,-2.6,6],['#ffffff',.55,0,3.2,1.5,10]]};
