MK('panda','Panda',(()=>{
  const W=VIN('#fffaf0',.4),BK=VIN('#40375f',.45),BK2=VIN('#5a4f80',.45),PK=VIN('#ff8fb4',.45),MK1=VIN('#ff6fa8',.45),MK2=VIN('#ffc2dc',.45),NO=C('#1d1428',0,.9);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{w:1.03,h:.88,d:.93});let h=O(b,W);
    {const e=ell(ax-.74,y-.74,z+.05,.31,.3,.2);h=U(h,O(e,BK),.05);if(z>-.05)h=PT(h,ell(ax-.75,y-.73,z-.12,.18,.17,.12),BK2,.03)}
    if(z>0){const [u,v]=R2(ax-.42,y+.08,.5);h=PT(h,e2(u,v,.27,.36),BK,.02)}
    h=blush(h,x,y,z,PK,{x:.72,y:.38});h=toy(h,x,y,z,{x:.4,y:-.05,b:.25,a:.165,lid:[BK2,.44,-.16]});
    {const m=smin(ell(x,y+.27,z-.93,.13,.085,.08),ell(x,y+.32,z-.93,.05,.07,.06),.04);h=U(h,O(m,NO),.015)}h=grin(h,x,y,z,{y:-.44,w:.13,c:1.6,ln:.022});
    // sleep mask pushed up, dreaming
    if(y>.2){const yb=y-.5+.1*z;h=U(h,O(smax(ab(yb)-.055,b-.035,.03),MK1),.006);if(z>0){const u=ax,v=y-.52+.05*ax*ax,m=smin(e2(u-.28,v,.31,.235),e2(u,v,.2,.15),.08);h=U(h,O(lay(b,m-.035,.075,.05),MK1),.006);h=U(h,O(lay(b,m+.025,.105,.05),MK2),.006);const a=ab(hy(u-.28,(v-.09)*1.15)-.15);h=PT(h,Mx(a-.02,v-.075,-(b-.07)),BK,.012);for(const q of[-.6,0,.6])h=PT(h,Mx(seg2(u-.28,v-.09,sin(q)*.16,-cos(q)*.14,sin(q)*.24,-cos(q)*.205)-.017,-(b-.07)),BK,.012)}}
    return h}})(),(()=>{
  const PJ=FELT('#5ab4ff'),PJ2=FELT('#2f7fe0'),YL=FELT('#ffe14a'),W=FELT('#fff6e8'),BK=VIN('#40375f',.45),PK=FELT('#ff7db0'),PK2=FELT('#ffc2dc');
  const st=(d,u,v,on)=>{const [p,q,i,j]=tile(u,v);return ((i*7+j*3)%3+3)%3?PT(d,hy(p,q)-.1,W,.03):PT(d,poly(p/.3,q/.3,STARR)*.3,YL,.03)};
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.48,h:.54}),a=at(x,z);let d=O(b,PJ);d=st(d,a*2.2,y*4.4);if(z>0){d=PT(d,ab(x)-.045,PJ2,.012);for(const q of[.33,.14,-.05])d=btn(d,x,y,z,0,q,.5+(q<.2?.03:-.02),.05,W)}
      let c=smax(ab(hy(x,z*1.04)-(.34+.5*(.6-y)))-.04,Mx(.42-y-.25*ab(x),y-.62),.035);c=smax(c,z>0?.03+.2*(.6-y)-ab(x):-1,.03);return U(d,O(c,W),.015)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.18,.18),PJ);d=st(d,at(x,z)*1.4+.3,y*5);d=tcuff(d,x,y,z,W,{r:.16,h:.05,y:.28});return U(d,O(mitt(x,y,z),BK),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.2),PJ);d=PT(d,hy(at(x,z)*.2,y+.02)-.05,YL,.02);const X=x-.01;let b=O(smax(smin(ell(X,y+.29,z-.1,.235,.165,.31),cylY(X,y+.2,z,.19,.07,.05),.06),-(y+.425),.02),PK);
      for(const q of[-1,1]){b=U(b,O(cap(X*q,y,z,.07,-.15,.27,.215,-.3,.25,.05,.062),PK),.015);b=PT(b,cap(X*q,y,z,.12,-.19,.31,.215,-.3,.3,.028,.034),PK2,.012)}b=bead(b,X-.09,y+.24,z-.335,.035);b=bead(b,X+.09,y+.24,z-.335,.035);b=U(b,O(ell(X,y+.29,z-.4,.035,.026,.025),PK2),.006);return U(d,b,.008)}}})());

MK('penguin','Penguin',(()=>{
  const NV=VIN('#22397f',.5),W=VIN('#fbfdff',.45),OR=VIN('#ff8a12',.55),OR2=VIN('#e06a06',.55),PK=VIN('#ff96ac',.45),RD=FELT('#e8213c'),WL=FELT('#fff6e6'),FI=C('#4fc3ff',.25,.8),FI2=C('#1f86e0',.25,.8);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{w:1.0,h:.9,d:.92});let h=O(b,NV);if(z>0){const m=smin(e2(ax-.36,y+.02,.37,.45),e2(x,y+.4,.68,.4),.1);h=PT(h,m,W,.018)}
    h=blush(h,x,y,z,PK,{x:.66,y:.33});h=toy(h,x,y,z,{x:.38,y:-.02});
    // the beak holds a little fish
    if(z>.5){let k=ell(x,y+.19,z-.96,.23,.095,.26);h=U(h,O(k,OR),.02);h=U(h,O(ell(x,y+.4,z-.9,.17,.06,.2),OR2),.015);
      const [u,v]=R2(x,y+.31,.12),w=z-1.12;let f=ell(u-.02,v,w,.36,.115,.085);f=smin(f,ext(poly(u,v,[[-.28,0],[-.52,.17],[-.45,0],[-.52,-.17]])-.02,w,.035,.03),.03);let q=O(f,mx(FI2,W,.5-(v)*5));q=PT(q,Mx(ab(hy(u-.36,v)-.17)-.012,ab(v)-.09),FI2,.01);h=U(h,q,.008);h=bead(h,u-.28,v-.025,w-.055,.038)}
    // knitted hat with a pompom
    if(y>.2){const e=sup(x,y-.3,z,1.02,.86,.98,2.3),a=at(x,z),kn=(x,y,z)=>.014*Math.pow(ab(sin(a*17)),1)+.008*sin(y*44);const lean=.0;let t=smin(smax(e,.4-y,.05),ell(x+.12*lean,y-1.0,z+.05,.55,.3,.52),.15);let c=O(t-kn(x,y,z),RD);c=PT(c,ab(y-.82)-.085,WL,.012);const cz=(y-.86)/.06+tri(a*3)*1.4-.7;c=U(c,O(smax(ab(e-.05)-.09,ab(y-.47)-.14,.08)-.014*Math.pow(ab(sin(a*13)),.8),WL),.012);
      const X=x-.0,Y=y-1.38,Z=z+.05;let p=sph(X,Y,Z,.23);if(p<.2)p+=.05*(n3(X*13+2,Y*13,Z*13)*n3(X*7,Y*9+1,Z*8)-.2)-.02*ab(sin(X*30)*sin(Y*30)*sin(Z*30));c=U(c,O(p,WL),.02);h=U(h,c,.008)}
    return h}})(),(()=>{
  const NV=VIN('#22397f',.5),NV2=VIN('#16275c',.5),W=VIN('#fbfdff',.45),OR=VIN('#ff8a12',.55),RD=FELT('#e8213c'),WL=FELT('#fff6e6'),FL=round([[-.13,-.16],[.13,-.16],[.27,.34],[.14,.4],[0,.43],[-.14,.4],[-.27,.34]],3);
  const TL=tube([[.17,.46,.42,.1],[.25,.3,.53,.14],[.27,.0,.565,.14]],12,1.9);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.48,h:.56}),a=at(x,z);let d=O(b,NV);if(z>0)d=PT(d,e2(x,y-.12,.38,.56),W,.018);d=U(d,O(cap(x,y,z,0,-.05,-.42,0,-.13,-.68,.16,.03),NV),.08);
      let s=O(tor(x,y-.55,z*1.03,.37,.125)-.01*sin(a*30),RD);s=PT(s,(ab(fr(a*5/(2*PI)*2)-.5)-.22)*.3,WL,.012);d=U(d,s,.008);const t=TL(x,y,z);if(t[0]<.2){let q=O(smax(t[0]-.01*sin(y*46),-.13-y,.03),RD);q=PT(q,(ab(fr(y*4.2+.1)-.5)-.22)*.24,WL,.012);q=U(q,O(smax(Mx(ab(z-.565)-.05,ab(y+.17)-.06),ab(x-.27)-.13,.02)+gro(x*18,.03,2),WL),.01);d=U(d,q,.008)}return d},
    arm:s=>(x,y,z)=>{const f=flip(x,y,z);return PT(O(f[0]-.015,mx(NV,NV2,f[1]*1.3-.4)),x-.12+f[1]*.2,W,.02)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.18),NV);let f=smin(ext(poly(x-.01,z,FL)-.02,y+.37,.05,.045),ell(x-.01,y+.31,z-.03,.2,.13,.21),.06);return U(d,O(smax(f+gro(x*6+.5,.015,2)*(z>.18?1:0),-(y+.42),.02),OR),.01)}}})());

MK('gorilla','Gorilla',(()=>{
  const FU=VIN('#46416b',.35),FU2=VIN('#5d5789',.35),FT=VIN('#5d5788',.35),FA=VIN('#c99a92',.42),FA2=VIN('#a8736f',.42),PK=VIN('#ff8d86',.42),RD=FELT('#ff2d46'),WL=FELT('#fff6e6'),NO=C('#3a1c2c',0,.5);
  return (x,y,z)=>{const ax=ab(x);let b=smin(pop(x,y,z,{w:1.02,h:.9,d:.92}),ell(x,y-.62,z+.14,.58,.42,.62),.2);b+=.02*Math.pow(ab(sin(at(x,z)*5+y*2)),3)*clamp(.2-z,0,.4)*2;let h=O(b,mx(FU,FU2,(y-.2)*.9));
    // ears, face, big muzzle
    {const e=ell(ax-1.0,y+.02,z+.02,.17,.22,.12);h=U(h,O(e,FU),.03);h=PT(h,Mx(ell(ax-1.03,y+.02,z-.08,.1,.14,.08)),FA,.02)}
    if(z>0){const m=smin(e2(ax-.33,y-.06,.37,.36),e2(x,y+.3,.6,.4),.08);h=U(h,O(lay(b,m,.045,.05),FA),.01);let q=ell(x,y+.36,z-.74,.55,.33,.36);h=U(h,O(q,FA),.06);h=PT(h,Mx(e2(ax-.66,y+.12,.11,.07),-z),PK,.12);
      h=U(h,O(smin(ell(ax-.14,y+.16,z-.98,.15,.105,.1),ell(x,y+.13,z-.98,.12,.09,.09),.05),FA2),.04);h=S(h,O(ell(ax-.14,y+.17,z-1.07,.06,.045,.06),NO),.02)}
    h=grin(h,x,y,z,{k:'open',y:-.38,w:.3,h:.2,c:.5,tt:.07,d:.14});h=toy(h,x,y,z,{x:.36,y:.12,a:.15,b:.215});h=brw(h,x,y,z,{x:.36,y:.385,w:.17,r:.085,t:.12,c:FU,h:.09});
    {let q=1e9;for(const c of[[0,1.38,.12,.15],[.2,1.26,.02,.13],[.36,1.12,-.12,.12]])q=smin(q,cap(ax,y,z,c[0]*.6,.86,-.05,c[0]*1.25,c[1],c[2]-.02,.2,.05),.05);h=U(h,O(q,FT),.05)}
    // sweatband
    {const Y=y-.6;h=U(h,O(smax(smax(b-.06,-(b+.05),.02),ab(Y)-.125,.06),RD),.008);h=PT(h,Mx(ab(Y)-.035,-(b-.03)),WL,.012)}
    return h}})(),(()=>{
  const FU=VIN('#46416b',.35),FA=VIN('#c99a92',.42),YL=FELT('#ffc91f'),RD=FELT('#ff2d46'),WL=FELT('#fff6e6'),BA=VIN('#ffe45c',.5),BA2=VIN('#7a4a1c',.4),BA3=VIN('#e0a820',.4),VIN2=VIN('#ff7a12',.4),SH=FELT('#2467e8'),SN=VIN('#ff2d46',.5);
  const BN=round([[-.2,.1],[-.13,-.04],[.02,-.11],[.17,-.07],[.24,.05],[.2,.09],[.12,.04],[.0,.02],[-.1,.08],[-.15,.15]],3);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.56,h:.5}),ax=ab(x);let d=O(b,FU);const g=Mx(.02-y,Mx(y-.3-(z>0?.0:.12),0)*1.0+0-(0)),st=smax(smax(b-.045,.0-y,.03),smin(y-.34+.0,smax(ab(ax-.27)-.075,y-.66,.02),.06),.04);d=U(d,O(st,YL),.008);
      if(z>0){const u=x+.02,v=y-.34,r=hy(u,v),a=at(u,-v),t=ab(a)/1.18;let q=smax((ab(r-.19-.02*a)-.075*sq(Mx(.03,1-t*t*.96)))*.9,(ab(a)-1.22)*.19,.02);d=U(d,O(lay(b,q-.022,.062,.03),VIN2),.004);d=U(d,O(lay(b,q,.1,.04),BA),.004);d=PT(d,Mx(ab(ab(a)-1.2)-.1,ab(r-.21)-.05,-(b-.045)),BA2,.012);d=PT(d,Mx(ab(r-.2)-.007,ab(a)-.85,-(b-.07)),BA3,.01)}
      d=U(d,O(smax(b-.05,Mx(y-.04,-.22-y),.03),SH),.008);d=U(d,O(smax(b-.065,ab(y-.03)-.05,.03),WL),.006);return d},
    arm:s=>(x,y,z)=>{let d=O(cap(x,y,z,.02,-.02,0,.1,-.28,.03,.215,.205),FU);d=U(d,O(smax(ab(hy(x-.09,z-.03)-.19)-.045,ab(y+.25)-.065,.04),RD),.008);d=PT(d,Mx(ab(y+.25)-.02,-(hy(x-.09,z-.03)-.21)),WL,.01);return U(d,O(smin(ell(x-.115,y+.42,z-.05,.215,.19,.22),ell(x+.02,y+.38,z-.2,.075,.095,.08),.05),FA),.012)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.2),FU);d=U(d,O(smax(hy(x,z)-.235,ab(y-.04)-.1,.04),SH),.008);d=shoe(d,x,y,z,{c:SN,tp:WL,so:WL,cf:WL});return z>.1?U(d,O(smin(cap(x-.01,y,z,-.07,-.18,.24,.07,-.18,.24,.022,.022),cap(x-.01,y,z,-.075,-.235,.3,.075,-.235,.3,.022,.022),.005),WL),.004):d}}})());

MK('croc','Crocodile',(()=>{
  const GR=VIN('#3fb02e',.5),GR2=VIN('#23761f',.5),BE=VIN('#ffeaa0',.45),PK=VIN('#ff9a7a',.45),NO=C('#1c4a18',0,.5),ST=FELT('#f2c46a'),ST2=FELT('#d99a3a'),BA=FELT('#ff4f6d');
  const TE=[78,52,24].map(d=>{const a=d*PI/180;return [.6*Math.pow(cos(a),2/2.7)*.985,.78+.68*Math.pow(sin(a),2/2.7)*.985]});
  return (x,y,z)=>{const ax=ab(x);let b=pop(x,y,z,{w:.98,h:.84,d:.88});const sn=sup(x,y+.26,z-.78,.6-.06*clamp(z-.6,0,1),.33,.68,2.7);b=smin(b,sn,.16);b=smin(b,ell(ax-.4,y-.5,z-.42,.29,.3,.3),.08);b=smin(b,ell(ax-.24,y-.03,z-1.24,.13,.1,.13),.07);
    let h=O(b,GR);h=PT(h,y+.4-.05*clamp(z-.4,0,1),BE,.02);h=PT(h,Mx(e2(ax-.76,y+.08,.12,.08),-z),PK,.12);
    // mouth line around the snout with round teeth
    const ym=-.345+.05*clamp(z-.4,0,1)+.12*Mx(0,.62-z)*(z>.2?1:0);if(z>.28)h=S(h,O(Mx(ab(y-ym)-.02,-(b+.05)),MTH),.025);
    if(z>.5&&y<.0&&b<.2)for(const t of TE){const v=(ym+.03-y)/.17,q=hy(ax-t[0],z-t[1])-.082*(1-.72*clamp(v,0,1));h=U(h,O(smax(smax(q,(v-1)*.17,.05),-(v+.1)*.17,.02),TTH),.006)}
    h=S(h,O(ell(ax-.24,y-.03,z-1.36,.045,.035,.05),NO),.02);
    h=toy(h,x,y,z,{x:.4,y:.47,a:.165,b:.235,z0:.3});h=brw(h,x,y,z,{x:.4,y:.78,w:.0,r:.0001,t:0,c:GR2});
    // bumps down the back
    for(const c of[[.8,-.35,.15],[.6,-.66,.16],[.28,-.87,.15],[-.08,-.92,.13]])h=U(h,O(ell(ax-.14,y-c[0],z-c[1],.11,c[2],c[2]),GR2),.03);
    // little straw hat
    {const X=x+.0,Y=y-.86,Z=z+.0;if(Y>-.35){const [v,w]=R2(Y,Z,-.18),r=hy(X,w);let t=O(smax(ab(v-.05*r*r)-.04,r-.72,.04)+.008*sin(r*70),ST);t=U(t,O(smax(ell(X,v,w,.42,.44,.42),-v,.03)+.008*sin(v*60),ST),.02);t=U(t,O(smax(ell(X,v,w,.445,.465,.445),ab(v-.1)-.075,.02),BA),.006);t=U(t,O(tor(X,v-.05*.52,w,.72,.045),ST2),.008);h=U(h,t,.008)}}
    return h}})(),(()=>{
  const GR=VIN('#3fb02e',.5),GR2=VIN('#23761f',.5),BE=VIN('#ffeaa0',.45),SH=FELT('#ff4f7d'),SH2=FELT('#ffe04a'),W=FELT('#fff6e8'),LF=FELT('#1fa88a'),SO=FELT('#2a7fe0'),CM=VIN('#2b2740',.6),LN=C('#8fe4ff',0,1),STR=VIN('#ffcf2a',.4);
  const TA=tube([[0,.02,-.3,.3],[.08,-.1,-.68,.24],[.36,-.2,-.98,.17],[.74,-.2,-1.02,.1],[.95,-.1,-.86,.04]],20);
  const hib=(d,u,v)=>{const [p,q,i,j]=tile(u,v),k=((i*5+j*3)%4+4)%4;if(k===3){return PT(d,smin(e2(p-.1,q,.2,.08),e2(p+.1,q+.05,.08,.2),.02),LF,.03)}d=PT(d,flower(p,q,.33,5),k===1?W:SH2,.03);return PT(d,hy(p,q)-.09,k===1?SH2:W,.03)};
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.5,h:.53}),a=at(x,z),ax=ab(x);let d=O(b,GR);if(z>0)d=PT(d,e2(x,y-.2,.24,.6),BE,.015);d=PT(d,y+.02,SO,.01);const t=TA(x,y,z);let k=O(t[0],GR);d=U(d,k,.05);for(let i=0;i<5;i++){const u=.18+i*.16,p=[[.03,.24,-.5],[.13,.11,-.76],[.34,.03,-.99],[.6,-.03,-1.06],[.82,-.05,-.99]][i];d=U(d,O(ell(x-p[0],y-p[1],z-p[2],.06,.12-.012*i,.09),GR2),.02)}
      // open flower shirt
      const g=.12+.3*Mx(0,y-.32)+.1*Mx(0,.1-y);let s=smax(smax(smax(b-.07,-(b+.03),.02),z>0?g-ax:-1,.04),Mx(-.1-y,y-.6),.04);let S1=hib(O(s,SH),a*2.1,y*4.3);d=U(d,S1,.006);{let c=smax(ab(hy(x,z*1.04)-(.34+.5*(.62-y)))-.04,Mx(.44-y-.2*ax,y-.62),.035);c=smax(c,z>0?.08+.35*(.62-y)-ax:-1,.03);d=U(d,O(c,SH),.015)}
      // camera around the neck
      if(z>.1){d=U(d,O(smax(ab(b-.085)-.018,ab(ax-.05-.42*(y-.12))-.025+(y<.1?1:0),.01),STR),.004);const X=x,Y=y-.09,Z=z-.62;let c=O(rbox(X,Y,Z,.17,.12,.07,.045),CM);c=U(c,O(rbox(X+.07,Y-.13,Z,.06,.03,.05,.02),CM),.01);c=U(c,O(cylZ(X,Y,Z-.09,.095,.07,.03),TSILV),.006);c=PT(c,Mx(hy(X,Y)-.068,-(Z-.12)),LN,.01);c=U(c,O(sph(X-.12,Y-.085,Z-.06,.026),SH),.004);d=U(d,c,.006)}
      return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.165,.155),GR);let v=smax(cap(x,y,z,0,-.0,0,.06,-.18,.02,.2,.215),-.17-y,.03);d=U(d,hib(O(v,SH),at(x,z)*1.4+.4,y*4.6),.006);d=U(d,O(mitt(x,y,z),GR),.03);for(const q of[-.1,0,.1])d=U(d,O(ell(x-.105-q,y+.55-ab(q)*.25,z-.15,.04,.055,.045),TTH),.012);return d},
    leg:s=>(x,y,z)=>{let d=U(O(stub(x,y,z),GR),O(smax(ell(x-.01,y+.31,z-.07,.225,.17,.28),-(y+.42),.03),GR),.05);d=U(d,O(smax(hy(x,z)-.22,ab(y+.0)-.12,.04),SO),.008);for(const q of[-.12,0,.12])d=U(d,O(smax(ell(x-.01-q,y+.37,z-.32+ab(q)*.35,.055,.055,.065),-(y+.42),.02),TTH),.012);return d}}})());

RARE('gorlav','Magma Gorilla','gorilla',(()=>{const R=FX(C('#54393d',0,.35),-1),D1=C('#2b1b20',0,.5),D2=C('#1a0f13',0,.6),G=FX(C('#ff5a0a',0,.7),0,.6),Y=FX(C('#ffc22e',0,.7),0,.75);return {'#46416b':R,'#5d5789':R,'#5d5788':FX(C('#ff7a14',0,.6),0,.85),'#c99a92':D1,'#a8736f':D2,'#ff8d86':G,'#ff2d46':G,'#fff6e6':FX(C('#ff9a1e',0,.7),0,.5),'#ffc91f':D2,'#ffe45c':Y,'#7a4a1c':G,'#e0a820':G,'#ff7a12':D1,'#2467e8':D2,'#3a1c2c':G}})(),{rep:[["h=toy(h,x,y,z,{x:.36,y:.12,a:.15,b:.215})","h=toy(h,x,y,z,{x:.36,y:.12,a:.15,b:.215,c:NE,em:.9,nh:1})"],["const FU=VIN('#46416b',.35),FU2=","const NE=FX(C('#ffd84a',0,.6),0,1),FU=VIN('#46416b',.35),FU2="]]});
