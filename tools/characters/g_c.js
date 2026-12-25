MK('astronaut','Astronaut',(()=>{
  const W=VIN('#f4f7ff',.6),OR=VIN('#ff6a10',.55),GR=C('#56617f',0,.5),DRK=C('#1b2140',0,.3),SK=VIN('#d07f45',.42),BL=VIN('#ff7a55',.42),HR=VIN('#4a2416',.4),VG=C('#ffb526',.9,.93),AL=VIN('#6fd81f',.6),RDL=VIN('#ff2438',.9),PK=VIN('#ff5fa8',.55),YL=VIN('#ffcf2a',.55),ST=dec(.93,.36,.2,-.3);
  const ali=(h,x0,y0,z0)=>{const X0=x0+.42,Y0=y0-1.12,z=z0-.06;if(len3(X0,Y0,z)>.75)return h;const [x,y]=R2(X0,Y0,.28),ax=ab(x);let c=smin(ell(x,y,z,.27,.24,.23),ell(ax-.16,y+.2,z-.06,.11,.09,.13),.06);c=smin(c,cap(ax,y,z,.09,.18,0,.18,.4,0,.035,.03),.04);c=smin(c,sph(ax-.185,y-.43,z,.07),.02);let k=O(c,AL);k=PT(k,Mx(ab(y+.1-1.8*x*x)-.016,ax-.075,-z),INK,.012);k=PT(k,Mx(e2(ax-.2,y+.07,.045,.03),-z),PK,.03);for(const s of[-1,1])k=bead(k,x-.105*s,y-.03,z-.185,.072);return U(h,k,.006)};
  return (x,y,z)=>{const ax=ab(x),b=sup(x,y-.0,z,1.07,1.0,1.03,2.3);let h=O(b,W);const sl=rr2(x,y+.06,.74,.5,.42);
    if(z>-.05){h=S(h,O(smax(sl,-(b+.4),.04),DRK),.03);if(z>0){let f=O(pop(x,y+.05,z+.0,{w:.9,h:.82,d:.88}),SK);f=blush(f,x,y,z,BL,{x:.52,y:.28,a:.11,b:.075});f=U(f,O(smax(D(f)-.05,.38-y-.22*sin(x*3.2+.6)-.1*x,.05),HR),.01);f=grin(f,x,y,z,{k:'open',y:-.29,w:.16,h:.16,c:.4});f=toy(f,x,y,z,{x:.31,y:-.02,a:.16,b:.245});h=U(h,f,.01)}
      h=U(h,O(hy(sl-.035,b+.0)-.088,OR),.008)}
    // gold visor pushed up, ears, aerial
    if(z>-.3)h=U(h,O(lay(b,rr2(x,y-.74+.06*x*x,.62,.13,.12),.09,.06),VG),.006);
    h=U(h,O(cylX(ax-1.05,y-.02,z+.02,.27,.12,.07),OR),.01);h=U(h,O(cylX(ax-1.15,y-.02,z+.02,.16,.06,.04),GR),.006);
    h=U(h,O(cap(x,y,z,1.12,.15,-.06,1.2,.82,-.12,.034,.028),GR),.006);h=U(h,O(sph(x-1.21,y-.9,z+.13,.11),RDL,.25),.006);
    // planet sticker
    if(x>.4){const [p,q,d]=ST(x,y,z);if(d>.4&&ab(p)<.4){h=PT(h,hy(p+.02,q-.13)-.12,PK,.008);h=PT(h,Mx(ab(e2(p+.02,q-.13,.2,.06))-.018,-(Mx(q-.13,hy(p+.02,q-.13)-.12))),YL,.008)}}
    return ali(h,x,y,z)}})(),(()=>{
  const W=VIN('#f4f7ff',.55),OR=VIN('#ff6a10',.55),GR=C('#56617f',0,.5),RD=VIN('#ff2438',.8),YL=VIN('#ffcf2a',.8),BU=VIN('#2a9cff',.8),LG=VIN('#cfd8ea',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),ax=ab(x);let d=O(b,W);d=U(d,O(hy(hy(x,z)-.4,y-.58)-.1,OR),.01);d=tbelt(d,b,x,y,z,{y:.02,h:.055,c:OR,bk:GR,bw:.11,bh:.09,fl:1});
      if(z>0){d=U(d,O(lay(b,rr2(x,y-.29,.24,.15,.07),.075,.04),LG),.006);d=U(d,O(lay(b,hy(x+.13,y-.33)-.05,.12,.03),RD),.003);d=U(d,O(lay(b,hy(x-.0,y-.33)-.05,.12,.03),YL),.003);d=U(d,O(lay(b,hy(x-.13,y-.33)-.05,.12,.03),BU),.003);d=U(d,O(lay(b,rr2(x,y-.215,.16,.026,.02),.1,.02),GR),.003)}
      else{d=U(d,O(sup(x,y-.3,z+.52,.36,.4,.2,3),W),.02);d=PT(d,Mx(rr2(x,y-.42,.2,.05,.03),z+.6),OR,.01);d=U(d,O(cap(ax,y,z,.2,.0,-.7,.2,-.06,-.78,.07,.09),GR),.01)}
      return U(d,O(smax(ab(b-.02)-.035,ab(ax-.33+.12*(y-.3))-.05,.03)+(y<.2?1:0),OR),.01)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.19,.175),W);d=U(d,O(hy(hy(x-.03,z-.01)-.16,y+.08)-.045,OR),.01);d=tcuff(d,x,y,z,GR,{r:.155,h:.055,y:.275});return U(d,O(mitt(x,y,z),OR),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.2),W),x,y,z,{c:OR,cf:W,so:GR})}})());

MK('viking','Viking',(()=>{
  const SK=VIN('#ffb084',.42),BL=VIN('#ff7a5e',.42),OR=VIN('#ff7314',.4),OR2=VIN('#ffa03a',.4),IR=C('#93a0bd',.72,.7),IR2=C('#5c6784',.7,.6),HN=VIN('#fff0cf',.5),HN2=VIN('#e0a05a',.4),PL=VIN('#ff9d8a',.4),PL2=VIN('#ffd0c4',.4);
  const HO=tube([[.84,.52,.0,.23],[1.2,.6,.0,.205],[1.46,.86,.0,.155],[1.5,1.2,.0,.05]],22),BE=[[0,-.86,.62,.3],[.34,-.82,.56,.28],[.66,-.62,.44,.27],[.86,-.36,.26,.24],[.94,-.1,.08,.2],[.95,.16,-.1,.18],[0,-.62,.72,.25]],B1=braid(.34,-.92,.74,.48,.155,4,.04,.06);
  const MU=tube([[0,-.34,.96,.11],[.2,-.42,.97,.17],[.46,-.4,.88,.14],[.66,-.24,.78,.075],[.7,-.08,.76,.03]],24);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=blush(h,x,y,z,BL,{y:.2});
    if(y<.6&&z>-.5){const q=puffs(ax,y,z,BE,.1)+gro(at(x,z)*4+y*1.5,.018,2);h=U(h,O(q,mx(OR,OR2,.3+(y+.6)*.9)),.012);h=U(h,O(B1(ax,y,z),OR),.02);h=U(h,O(tor(ax-.37,y+1.36,z-.79,.1,.05),TGOLD),.006);h=U(h,O(ell(ax-.375,y+1.47,z-.8,.09,.11,.09),OR2),.01)}
    if(z<.5)h=U(h,O(smax(smax(b-.05,z-.1,.05),-.6-y,.06)+gro(at(x,z)*3.5,.02,2),OR),.02);
    h=toy(h,x,y,z,{y:.03});h=U(h,O(ell(x,y+.17,z-.96,.14,.12,.11),BL),.02);{const m=MU(ax,y,z);h=U(h,O(m[0]+gro(m[1]*4,.0,2),mx(OR,OR2,m[1]*.9)),.01)}h=brw(h,x,y,z,{y:.34,w:.14,r:.075,t:.24,c:OR});
    // the helmet, one horn with a plaster
    if(y>.05){const e=sup(x,y-.2,z,1.05,.92,1.0,2.3);let t=O(smax(e,.42-y,.04),IR);t=U(t,O(smax(ab(e-.0)-.055,ab(y-.47)-.09,.05),TGOLD),.008);t=U(t,O(smax(ab(e-.0)-.05,ab(x)-.09,.04)+(y<.5?1:0),TGOLD),.01);t=U(t,O(sph(x,y-1.16,z,.13),TGOLD),.02);
      for(let i=0;i<7;i++){const a=(i-3)*.62,X=sin(a),Z=cos(a);const l=1/Math.pow(Math.pow(ab(X)/1.05,2.3)+Math.pow(ab(Z)/1.0,2.3),1/2.3);t=U(t,O(len3(x-X*l*1.03,y-.47,z-Z*l*1.03)-.05,IR2),.006)}
      const o=HO(ax,y,z);let q=o[0]+gro(o[1]*5.5,.018,2)*(1-o[1]);if(x<0)q=smax(q,(ax-1.3)*.55+(y-.8)*.83-.06*sin(z*26)-.04*sin(ax*30),.02);let n=O(q,mx(HN2,HN,(o[1]-.05)*3.5));if(x<0){const w=(ax-1.12)*.75+(y-.62)*.66;n=U(n,O(smax(o[0]-.022,ab(w)-.085,.02),PL),.004);n=PT(n,Mx(ab(w)-.045,ab(z)-.08),PL2,.012)}t=U(t,O(sph(ax-.9,y-.53,z,.27),IR2),.02);t=U(t,O(tor(R2(ax-1.02,y-.56,.2)[1],R2(ax-1.02,y-.56,.2)[0],z,.215,.055),TGOLD),.01);t=U(t,n,.01);h=U(h,t,.008)}
    return h}})(),(()=>{
  const TU=FELT('#1c8f8a'),TU2=FELT('#126662'),FU=FELT('#8a5230'),FU2=FELT('#b9774a'),SK=VIN('#ffb084',.42),LE=VIN('#6b3517',.4),SO=VIN('#3a1c0e',.3),TR=FELT('#e8c48a');
  const FR=[];for(let i=0;i<13;i++){const a=i/13*2*PI;FR.push([sin(a)*.42,.52+.03*sin(i*2.3),cos(a)*.4,.17])}
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,TU);d=PT(d,ab(ab(x)-.0)-.05,TR,.01);
      const q=hy(x,z*1.05)-(.46+.34*Mx(0,.2-y));d=U(d,O(smax(smax(q-.04,y-.3,.05),-.2-y+.02*sin(at(x,z)*8),.05),TU),.03);d=PT(d,Mx(-.13-y,-(q-.0)),TR,.012);
      d=tbelt(d,smin(b,q,.05),x,y,z,{y:.1,h:.08,c:LE,bk:TGOLD,bw:.16,bh:.15,rd:1});
      return U(d,O(puffs(x,y,z,FR,.06)+.012*n3(x*22,y*22,z*22),mx(FU,FU2,.5+.5*sin(at(x,z)*13))),.02)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z),TU);d=tcuff(d,x,y,z,LE,{r:.15,h:.1,y:.26});d=U(d,O(hy(hy(x-.08,z-.025)-.2,y+.26)-.024,TGOLD),.004);return U(d,O(mitt(x,y,z),SK),.01)},
    leg:s=>(x,y,z)=>{let d=shoe(O(stub(x,y,z),TR),x,y,z,{c:LE,so:SO});return U(d,O(smax(ab(hy(x,z)-.18)-.075,ab(y+.12)-.08,.06)+.01*n3(x*24,y*24,z*24),FU2),.012)}}})());

MK('samurai','Samurai',(()=>{
  const SK=VIN('#ffc090',.42),BL=VIN('#ff8468',.42),RD=C('#d80f2a',.05,.86),RD2=C('#8f0a20',.05,.8),BK=C('#231b30',.05,.82),HR=VIN('#1e1622',.45),PK=VIN('#ff8fbc',.5),PK2=VIN('#ffd0e2',.5),YL=VIN('#ffcf2a',.5),CRD=FELT('#ffb21a');
  const blos=(h,x,y,z,X,Y,Z,r,al)=>{const p=x-X,q=y-Y,w=z-Z;if(len3(p,q,w)>r*2.2)return h;let c=1e9;for(let i=0;i<5;i++){const a=al+i*2*PI/5;const [u,v]=R2(q,w,a);c=smin(c,ell(u-r*.58,v,p-.02,r*.5,r*.42,r*.2),.012)}let f=O(c,PK);f=PT(f,hy(q,w)-r*.34,PK2,.03);f=U(f,O(ell(p-.05,q,w,r*.18,r*.2,r*.2),YL),.004);return U(h,f,.006)};
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=blush(h,x,y,z,BL);if(z<.35)h=U(h,O(smax(b-.05,z-.15,.05),HR),.01);
    h=toy(h,x,y,z,{y:-.06});h=brw(h,x,y,z,{y:.29,w:.14,r:.075,t:.36,c:HR});h=grin(h,x,y,z,{y:-.42,w:.15,c:-.9,ln:.028});h=U(h,O(ell(x,y+.24,z-.95,.085,.07,.07),BL),.02);
    // the helmet: ribbed bowl, brim, flared neck guard with cords
    if(z<.95||y>0){const e=sup(x,y-.24,z,1.07,.94,1.03,2.2),a=at(x,z);let t=O(smax(e-.022*Math.pow(ab(cos(a*4)),14)*clamp((1.12-y)*2,0,1),.4-y,.04),RD);t=PT(t,ab(sin(a*4+PI/2))-.035,TGOLD,.0+.02);
      t=U(t,O(sup(x,y-1.17,z,.17,.09,.17,2.4),TGOLD),.02);
      if(z>0){const bz=smax(ab(y-.4+.1*(hy(x,z)-1.05)+.13*x*x)-.04,smax(e2(x,z,1.13,1.32),-(e-.0),.02),.04);t=U(t,O(bz,BK),.012);t=U(t,O(hy(e2(x,z,1.13,1.32)+.0,y-.4+.1*(hy(x,z)-1.05)+.13*x*x)-.05,TGOLD),.006)}
      for(let k=0;k<3;k++){const y0=.27-.2*k,R=1.1+.11*k,Q=sup(x,0,z,R,1,R*.97,2.3);let g=smax(smax(ab(Q-.22*(y0-y))-.045,ab(y-y0)-.115,.045),z-.3+.05*k-(y<0?.0:0),.05);let s=O(g,k&1?RD:BK);s=PT(s,y-y0+.075,CRD,.008);t=U(t,s,.004)}
      // turned back wings beside the face
      {const w=smax(rr2(ax-1.17,y-.3,.17,.15,.07),ab(z-.33+.35*(ax-1.1))-.045,.04);t=U(t,O(w,BK),.006);t=U(t,O(hy(rr2(ax-1.17,y-.3,.17,.15,.07),z-.33+.35*(ax-1.1))-.032,TGOLD),.004)}
      // golden moon
      if(z>.4&&y>.4){const u=x,v=y-1.1,w=z-1.02+.22*(y-1.1);const m=smax(hy(u,v)-.56,-(hy(u,v-.24)-.47),.03);t=U(t,O(smax(m,ab(w)-.05,.045),TGOLD),.01);t=U(t,O(cylZ(x,y-.62,z-1.08,.13,.07,.05),TGOLD),.02);t=U(t,O(cylZ(x,y-.62,z-1.14,.07,.05,.03),RD),.006)}
      h=U(h,t,.008)}
    h=blos(h,x,y,z,1.13,.62,.02,.25,.2);return blos(h,x,y,z,1.02,.86,-.2,.16,.7)}})(),(()=>{
  const RD=C('#d80f2a',.05,.82),BK=C('#2a2138',.05,.75),NV=FELT('#33306e'),SK=VIN('#ffc090',.42),CRD=FELT('#ffb21a'),WT=FELT('#fff4e2'),ST=VIN('#e6b45c',.25);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z),ax=ab(x);let d=O(b,NV);
      for(let k=0;k<4;k++){const y0=.44-.115*k;let s=O(smax(b-.06+.02*k*0,ab(y-y0)-.066,.03),k&1?RD:BK);s=PT(s,Mx(ab(y-y0+.03)-.012,(ab(fr(a*5)-.5)-.3)*.2),CRD,.006);d=U(d,s,.004)}
      {const q=hy(x,z)-(.5+.34*Mx(0,.06-y)),n=ab(fr(a*6/(2*PI)+.5)-.5)*2*PI/6*.55;for(let k=0;k<2;k++){const y0=-.04-.12*k;let s=O(smax(smax(ab(q)-.035,ab(y-y0)-.066,.03),.03-(.288-n)*1.0>0?-(.288-n)+.03:-.05,.02),k?RD:BK);s=PT(s,Mx(ab(y-y0+.03)-.012,(ab(fr(a*7)-.5)-.3)*.2),CRD,.006);d=U(d,s,.004)}}
      d=U(d,O(smax(ab(b-.06)-.045,ab(y-.055)-.05,.04),WT),.008);if(z>0){d=U(d,O(smin(ell(ax-.1,y-.06,z-.56,.12,.07,.06),sph(x,y-.06,z-.58,.07),.02),WT),.01);d=U(d,O(cap(ax,y,z,.03,.02,.58,.09,-.14,.62,.035,.045),WT),.012)}
      d=U(d,O(hy(hy(x,z)-.36,y-.57)-.075,WT),.01);if(z>0)d=U(d,O(lay(b,hy(x,y-.36)-.12,.1,.04),TGOLD),.006);return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.165,.16),NV);for(let k=0;k<3;k++){const y0=.03-.115*k,[u,v]=R2(x-.17,y,-.2);let p=O(smax(smax(ab(u+.0)-.045,ab(v-y0)-.068,.03),ab(z)-.22,.04),k&1?RD:BK);p=PT(p,Mx(ab(v-y0+.035)-.012,(ab(fr(z*7+.5)-.5)-.3)*.14),CRD,.006);d=U(d,p,.006)}d=tcuff(d,x,y,z,BK,{h:.055,y:.29});return U(d,O(mitt(x,y,z),SK),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.2),NV),x,y,z,{c:WT,tp:null,cf:RD,so:ST})}})());

MK('detective','Detective',(()=>{
  const SK=VIN('#ffbd92',.42),BL=VIN('#ff8468',.42),TA=FELT('#d9994e'),TA2=FELT('#8a5226'),TA3=FELT('#5c3417'),HR=VIN('#5a2c14',.4),HR2=VIN('#8a4a20',.4),GL=C('#d4f3ff',0,1),WD=VIN('#4a2413',.6),BW=FELT('#e8313c');
  const MU=tube([[0,-.36,.95,.1],[.17,-.42,.96,.155],[.4,-.42,.88,.135],[.58,-.3,.78,.075],[.62,-.17,.75,.028]],24);
  const chk=(t,a,y)=>{const p=fr(a*1.9),q=fr(y*3.4+.1);t=PT(t,(ab(p-.5)-.25)*.4,TA2,.02);t=PT(t,(ab(q-.5)-.25)*.26,mx(TA2,TA3,ab(p-.5)<.25?1:0),.012);return t};
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=blush(h,x,y,z,BL);if(z<.35)h=U(h,O(smax(smax(b-.05,z-.1,.05),-.5-y,.05)+gro(at(x,z)*3.5,.018,2),HR),.01);
    // the looking glass makes one eye huge
    const F=D(h);h=toy(h,x,y,z,{only:-1,y:-.04,x:.38});if(z>0&&F<.4){const u=x-.38,v=y+.02,r=hy(u,v);h=U(h,O(lay(F,r-.36,.07,.04),GL),.006);h=toy(h,x,y,z,{only:1,x:.38,y:-.02,a:.235,b:.31});h=U(h,O(hy(r-.37,F-.07)-.06,TGOLD),.004);h=U(h,O(cap(x,y,z,.66,-.28,.76,.76,-.38,.74,.055,.055),TGOLD),.02);h=U(h,O(cap(x,y,z,.79,-.41,.74,1.06,-.7,.72,.07,.085),WD),.006)}
    h=U(h,O(ell(x,y+.2,z-.95,.11,.095,.09),BL),.02);{const m=MU(ax,y,z);h=U(h,O(m[0],mx(HR,HR2,m[1]*.8)),.01)}h=brw(h,x,y,z,{only:-1,y:.31,w:.13,r:.06,t:-.1,c:HR,cv:-.5});
    // cap with two peaks, ear flaps tied up with a bow
    if(y>.05){const e=sup(x,y-.26,z,1.04,.82,1.02,2.3),a=at(x,z);let t=chk(O(smax(e,.4-y,.05),TA),a,y);for(const s of[1,-1]){const Z=z*s,yb=y-.42+.2*Mx(0,Z-.9)+.16*x*x;let p=O(smax(ab(yb)-.045,smax(e2(x,Z-.55,.82,.92),-(e+.04),.03),.045),TA2);t=U(t,p,.02)}
      t=U(t,O(smax(ab(e)-.05,ab(y-.46)-.06,.04),TA3),.006);{const f=smax(e-.07,e2(z,y-.72,.42,.36),.05)+(ax<.3?1:0);t=U(t,chk(O(f,TA),a+.4,y),.008)}
      {const Y=y-1.12;let w=smin(ell(R2(ax-.17,Y-.04,.25)[0],R2(ax-.17,Y-.04,.25)[1],z,.17,.1,.09),sph(x,Y,z,.09),.02);w=smin(w,cap(ax,Y,z,.03,-.03,.05,.16,-.12,.2,.035,.045),.02);t=U(t,O(w,BW),.01)}h=U(h,t,.008)}
    return h}})(),(()=>{
  const TA=FELT('#d9994e'),TA2=FELT('#8a5226'),TA3=FELT('#5c3417'),CO=FELT('#b0702f'),SK=VIN('#ffbd92',.42),BW=FELT('#e8313c'),WT=FELT('#fff4e2'),SH=VIN('#4a2413',.6),TR=FELT('#4a4668');
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z);let d=O(b,WT);d=PT(d,y-.05,TR,.01);d=coat(d,b,x,y,z,{c:CO,in:TA3,g:.03,gv:.5,gl:.35,h:-.24,f:.32,w:1.04});for(const q of[.18,.02])d=btn(d,x,y,z,.12,q,.545,.045,TGOLD);
      // short shoulder cape in the same cloth as the cap
      {const q=hy(x,z*1.04)-(.36+.5*(.6-y))-.02*sin(a*7);let c=O(smax(smax(ab(q)-.035,Mx(.24-y,y-.62),.035),z>0?.1+.3*(.6-y)-ab(x):-1,.03),TA);const p=fr(a*1.6),r=fr(y*4.4);c=PT(c,(ab(p-.5)-.25)*.3,TA2,.02);c=PT(c,(ab(r-.5)-.25)*.2,mx(TA2,TA3,ab(p-.5)<.25?1:0),.012);d=U(d,c,.012)}
      if(z>0){const X=ab(x);d=U(d,O(smin(ell(R2(X-.13,y-.5,.15)[0],R2(X-.13,y-.5,.15)[1],z-.5,.14,.095,.075),sph(x,y-.5,z-.53,.07),.02),BW),.012)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z),CO);d=tcuff(d,x,y,z,TA3,{h:.05});return U(d,O(mitt(x,y,z),SK),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z),TR),x,y,z,{c:SH,cf:null,so:VIN('#e8b070',.3)})}})());

RARE('astroga','Galaxy Astronaut','astronaut',{'#f4f7ff':FX(C('#ffffff',0,.95),1),'#ff6a10':FX(C('#27e4ff',0,.9),0,.42),'#56617f':C('#2a1c6e',0,.85),'#ffb526':FX(C('#ffffff',.85,.97),0,0,1),'#6fd81f':FX(C('#ff62d0',0,.9),0,.22),'#cfd8ea':C('#1a1250',0,.9),'#ff2438':FX(C('#ff4fd0',0,.9),0,.6),TGOLD:TGOLD},{ex:ORBS([[-1.36,.62,.3,.16],[1.42,.35,.62,.1],[-1.25,-.2,.8,.075],[.45,1.42,.35,.1]],{p:C('#ff9a3c',0,.8),p2:C('#ffe0a0',0,.8),p3:C('#e0552a',0,.8),r:FX(C('#35e6ff',0,.9),0,.38),s:FX(C('#ffe23a',0,.9),0,.45)})});

RARE('vikice','Frost Viking','viking',(()=>{const I=FX(C('#e6f7ff',0,.96),0,0,-1),I2=FX(C('#ffffff',0,.96),0,.06,-1);return {'#ffb084':VIN('#a8d8ff',.6),'#ff7a5e':VIN('#5aa8ff',.6),'#ff7314':I,'#ffa03a':I2,'#93a0bd':C('#2f55c8',.75,.82),'#5c6784':C('#cfeaff',.8,.85),'#fff0cf':FX(C('#d6f6ff',0,1),0,.2,-1),'#e0a05a':FX(C('#8fd8ff',0,1),0,.1,-1),'#ff9d8a':C('#ffffff',0,.5),'#ffd0c4':C('#7fc4ff',0,.5),TGOLD:C('#eaf6ff',.8,.86),'#1c8f8a':FELT('#2a4fd0'),'#8a5230':FELT('#dcecff'),'#b9774a':FELT('#ffffff'),'#6b3517':VIN('#17296e',.6),'#e8c48a':FELT('#8fd4ff'),'#3a1c0e':VIN('#cfeaff',.6)}})(),{
  ex:(h,x,y,z)=>{if(y>.52||y<-.1||hy(x,z)>1.4)return h;const c=FX(C('#d6f6ff',0,1),0,.2,-1);for(let i=0;i<9;i++){const a=(i-4)*.36+.06,l=[.12,.22,.15,.3,.13,.2,.32,.14,.22][i],X=sin(a),Z=cos(a),r=1/Math.pow(Math.pow(ab(X)/1.05,2.3)+Math.pow(ab(Z)/1.0,2.3),1/2.3)*1.05;h=U(h,O(cap(x,y,z,X*r,.42,Z*r,X*r,.42-l,Z*r,.05,.008),c),.02)}return h}});

RARE('samneo','Neon Samurai','samurai',(()=>{const CY=FX(C('#1cf0ff',0,.9),0,.95),MG=FX(C('#ff2fd0',0,.9),0,.8),D1=C('#1d1a44',.55,.9),D2=C('#0e0c22',.4,.94);return {'#d80f2a':D1,'#8f0a20':D2,'#231b30':D2,'#2a2138':D2,'#ffb21a':CY,TGOLD:MG,'#ffc090':C('#141128',.2,.95),'#ff8468':C('#3a1458',0,.9),'#1e1622':MG,'#33306e':C('#1b1740',0,.7),'#fff4e2':C('#2c2570',.3,.85),'#e6b45c':CY,'#ff8fbc':FX(C('#ff5fd8',0,.9),0,.55),'#ffd0e2':FX(C('#ffd0f4',0,.9),0,.6),'#ffcf2a':CY,MTH:CY}})(),{rep:[["h=toy(h,x,y,z,{y:-.06})","h=toy(h,x,y,z,{y:-.06,c:NE,em:.95,nh:1})"],["const SK=VIN('#ffc090',.42),BL=","const NE=FX(C('#5ff8ff',0,.6),0,1),SK=VIN('#ffc090',.42),BL="],["ln:.028})","ln:.028,lc:NE})"]]});
