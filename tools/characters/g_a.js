MK('pirate','Pirate',(()=>{
  const SK=VIN('#f0945a',.42),BL=VIN('#ff6a4a',.42),BR=VIN('#4a2616',.4),BR2=VIN('#6e3c22',.4),NV=FELT('#2b3aa0'),NV2=FELT('#1c2775'),BONE=VIN('#fff4e0',.45),RD=FELT('#e3223c'),PA=VIN('#231a2b',.6),CR=VIN('#ff5630',.6),CR2=VIN('#ffb08a',.5);
  const AR=round([[-1.42,.5],[-1.2,.78],[-.84,1.06],[-.44,1.25],[0,1.33],[.44,1.25],[.84,1.06],[1.2,.78],[1.42,.5],[1.04,.38],[.55,.33],[0,.36],[-.55,.33],[-1.04,.38]],4),BE=[[0,-.84,.6,.27],[.37,-.76,.54,.26],[.69,-.55,.42,.25],[.87,-.32,.24,.23],[.94,-.08,.06,.2],[.95,.16,-.1,.19]];
  const crab=(h,X,Y,z)=>{const x=X+.42,y=Y-1.42,ax=ab(x);z-=.62;if(len3(x,y,z)>.75)return h;let c=ell(x,y,z,.27,.18,.2);for(const q of[-.1,.05])c=smin(c,cap(ax,y,z,.2,-.05,q,.36,-.14,q*1.7,.055,.04),.03);c=smin(c,cap(ax,y,z,.2,.04,.08,.37,.16,.12,.05,.05),.03);let k=O(c,CR);const [u,v]=R2(ax-.42,y-.27,-.35);k=U(k,O(smax(ell(u,v,z-.13,.13,.16,.1),-(Mx(ab(u)-.035-.12*Mx(0,v),-v-.01)),.02),CR),.02);k=PT(k,Mx(ell(x,y+.1,z-.12,.2,.12,.14),-z),CR2,.03);for(const s of[-1,1]){k=U(k,O(cap(x,y,z,.09*s,.1,.08,.1*s,.24,.09,.035,.035),CR),.02);k=bead(k,x-.1*s,y-.28,z-.1,.075)}return U(h,k,.006)};
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=blush(h,x,y,z,BL,{y:.26});
    h=grin(h,x,y,z,{k:'open',y:-.33,w:.21,h:.19,c:.35,g:.09});
    if(y<.6&&z>-.5){const q=puffs(ax,y,z,BE,.1);h=U(h,O(q,mx(BR2,BR,.5+(y+.6)*1.2)),.012)}
    if(z<.5)h=U(h,O(smax(smax(b-.05,z-.1,.05),-.55-y,.06)+gro(at(x,z)*3.5,.02,2),BR),.02);
    h=toy(h,x,y,z,{only:1,y:.0});h=U(h,O(ell(x,y+.17,z-.95,.11,.095,.09),BL),.02);
    // eye patch
    if(z>0){const F=D(h);h=U(h,O(lay(b,Mx(ab(y-.02-(x+.37)*(x>-.37?.4:-.1))-.028),.028,.02),PA),.004);h=U(h,O(lay(b,sup(x+.37,y-.0,0,.215,.235,1,2.5),.055,.05),PA),.004)}
    // the hat, with a friend on top
    let [X,Y]=R2(x,y-.45,-.05);Y+=.32;if(y>.02){const zE=.88+.14*(Y-.4),q=e2(X,z,1.46,zE),p=poly(X,Y,AR);let t=O(smax(p-.02,ab(q)-.065,.05),NV);t=PT(t,q+.02,NV2,.02);t=U(t,O(smax(ell(X,Y-.42,z,1.0,.6,.8),.36-Y,.03),NV2),.03);t=U(t,O(hy(p,q)-.082,TGOLD),.006);
      if(z>0){const zs=zE*sq(Mx(0,1-X*X/2.13))+.055,u=X,v=Y-.84,w=z-zs,au=ab(u);let bo=1e9;for(const k of[-1,1]){bo=mn(bo,cap(u*k,v,w,-.36,-.17,-.02,.36,.17,-.02,.045,.045));for(const e of[-1,1])bo=smin(bo,smin(sph(u*k-.36*e,v-.17*e-.045,w+.02,.062),sph(u*k-.4*e,v-.17*e+.02,w+.02,.062),.02),.02)}t=U(t,O(bo,BONE),.006);
        let s=O(smin(ell(u,v-.05,w,.235,.2,.1),rbox(u,v+.14,w,.125,.09,.075,.06),.06),BONE);for(const g of[-1,1])s=PT(s,Mx(e2(u-.09*g,v-.02,.058,.078),-w),PA,.008);s=PT(s,Mx(e2(u,v+.085,.024,.02),-w),PA,.008);t=U(t,s,.006)}
      h=U(h,t,.006);h=crab(h,X,Y,z)}
    return U(h,O(tor(x-.98,z+.0,y+.36,.12,.042),TGOLD),.004)}})(),(()=>{
  const SK=VIN('#f0945a',.42),RD=FELT('#e3223c'),RD2=FELT('#9c1230'),WT=FELT('#fff4e2'),NV=FELT('#2b3aa0'),BK=VIN('#2a1c26',.5),WD=VIN('#d08a48',.35);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,WT);d=PT(d,(ab(fr(y*4.6+.2)-.5)-.24)*.2,NV,.012);d=PT(d,y-.02,NV,.01);d=tbelt(d,b,x,y,z,{y:.09,h:.075,c:BK,bk:TGOLD,bw:.17,bh:.14});
      d=coat(d,b,x,y,z,{c:RD,in:RD2,t:TGOLD,g:.28,h:-.2,f:.3,w:1.05,tr:.036});return collar(d,x,y,z,{c:RD2,h:.66,g:.18})},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z),RD);d=tcuff(d,x,y,z,RD2,{r:.155,h:.075,y:.26});d=U(d,O(hy(hy(x-.08,z-.025)-.2,y+.335)-.028,TGOLD),.004);return U(d,O(mitt(x,y,z),SK),.01)},
    leg:s=>(x,y,z)=>{if(s<0){let d=O(cap(x,y,z,0,.04,0,0,-.1,0,.18,.165),NV);d=U(d,O(cylY(x,y+.17,z,.165,.055,.03),TGOLD),.006);return U(d,O(cone(x,y,z,-.425,-.14,.105,.135,.03),WD),.006)}let d=shoe(O(stub(x,y,z),NV),x,y,z,{c:BK,cf:BK,so:VIN('#6e3c22',.3)});return z>.1?U(d,O(smax(rr2(x-.01,y+.24,.085,.07,.025),ab(z-.3)-.09,.02),TGOLD),.004):d}}})());

MK('knight','Knight',(()=>{
  const DRK=C('#1a1430',0,.3),RD=VIN('#f01230',.4),RD2=VIN('#a00822',.4),EY=C('#f2fbff',0,.6),ST2=C('#aebcd6',.7,.7);
  const PT0=[];for(let i=0;i<10;i++){const t=i/9,A=(60+t*142)*PI/180,L=.3+.36*Math.pow(sin(PI*(.12+.76*t)),.8);PT0.push([sin(A),cos(A),L])}
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{w:.98,h:.92,d:.95,p:2.7,ck:.03});let h=O(b,TSILV);
    // window with two bright eyes
    const sl=rr2(x,y-.04+.0,.68,.3-.05*ax,.19);h=S(h,O(smax(sl,-(b+.15),.04)+(z<0?1:0),DRK),.03);h=toy(h,x,y,z,{x:.3,y:.02,a:.125,b:.22,c:EY,em:.55,nh:1,lid:[DRK,.5,.55]});
    if(z>0)h=U(h,O(hy(sl-.02,b-.0)-.07,TGOLD),.006);
    // air holes, band over the top, hinges, rim
    if(z>0)for(const q of[[.2,-.5],[.42,-.47],[.31,-.65]])h=S(h,O(Mx(hy(ax-q[0],y-q[1])-.058,-(b+.09)),DRK),.025);
    h=U(h,O(smax(smax(b-.05,ab(x)-.085,.04),z>0?.34-y:-.62-y,.03),TGOLD),.006);h=U(h,O(cylX(ax-.96,y-.02,z+.08,.17,.06,.05),TGOLD),.006);h=U(h,O(cylX(ax-1.02,y-.02,z+.08,.08,.05,.04),TSILV),.004);
    {const q=sup(x,0,z,.86,1,.86,2.5);h=U(h,O(hy(q,y+.78)-.085,TGOLD),.01)}
    // the big soft plume
    if(ax<.5&&hy(y,z)>.7&&(y>-.5||z<0)){let c=1e9;for(const q of PT0){const p=y*q[0]+z*q[1]-.92-q[2]*.5,w=-y*q[1]+z*q[0]+.22*p;c=smin(c,ell(x,p,w,.17,q[2]*.5+.17,.18),.05)}h=U(h,O(c,mx(RD2,RD,(hy(y,z)-.98)*2.6)),.02)}
    return h}})(),(()=>{
  const BL=FELT('#2a63f0'),BL2=FELT('#1a3fae'),IR=C('#7f8cab',.55,.6);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,TSILV);const m=Mx(ab(x)-.25-.1*(.4-y),-.16-y+.5*x*x);if(z>0){d=U(d,O(lay(b,m,.045,.035),BL),.006);d=U(d,O(hy(m,b-.03)-.026,TGOLD),.004);const cr=poly(x,y-.3,[[-.15,-.1],[.15,-.1],[.18,.09],[.085,.01],[0,.14],[-.085,.01],[-.18,.09]]);d=U(d,O(lay(b,cr-.012,.085,.03),TGOLD),.004)}
      d=tbelt(d,b-.02,x,y,z,{y:.03,h:.06,c:VIN('#7a3a1c',.4),bk:TGOLD,bw:.12,bh:.1});return cape(d,x,y,z,{c:BL,i:BL2,h:-.2,w:1.06,n:6})},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.15,.14),IR);d=U(d,O(smax(ell(x-.0,y+.0,z,.25,.22,.25),-.06-y,.05),TSILV),.006);d=U(d,O(hy(hy(x,z)-.235,y+.055)-.036,TGOLD),.005);d=tcuff(d,x,y,z,TSILV,{r:.14,h:.07,y:.275});return U(d,O(mitt(x,y,z),TSILV),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z),IR),x,y,z,{c:TSILV,cf:TGOLD,so:IR})}})());

MK('shark','Shark',(()=>{
  const BL=VIN('#0f7be8',.5),BL2=VIN('#0c55b8',.5),WT=VIN('#fbfdff',.5),PK=VIN('#ff9fb8',.5);
  const FN=round([[.36,.62],[.16,1.06],[-.14,1.42],[-.5,1.6],[-.56,1.3],[-.58,.98],[-.66,.6]],4);
  return (x,y,z)=>{const ax=ab(x);let b=smin(pop(x,y,z,{w:1.02,h:.86,d:.9}),ell(x,y+.02,z-.58,.74,.52,.55),.3);let h=O(b,BL);
    h=PT(h,y+.13-.16*clamp(1-ax/.5,0,1)*(z>0?1:0)-.1*ax,WT,.02);h=PT(h,Mx(e2(ax-.72,y+.3,.13,.09),-z),PK,.12);
    for(let k=0;k<3;k++)h=S(h,O(cap(ax,y,z,.99,.2,-.08-.17*k,.97,-.08,-.12-.17*k,.045,.04),BL2),.04);
    h=PT(h,Mx(e2(ax-.13,y-.2,.036,.028),-z),BL2,.012);
    h=grin(h,x,y,z,{k:'open',y:-.2,w:.5,h:.42,c:.34,zz:.152,zl:.13,d:.2});
    if(y>.35){let f=ext(poly(z,y,FN)-.04,x,.17-.06*clamp((y-.8)/.8,0,1),.12);f=smax(f,-(hy(z+.68,y-1.16)-.17),.04);h=U(h,O(f,mx(BL,BL2,(y-.85)*1.1)),.1)}
    return toy(h,x,y,z,{x:.52,y:.18,a:.155,b:.245})}})(),(()=>{
  const BL=VIN('#0f7be8',.5),BL2=VIN('#0c55b8',.5),WT=VIN('#fbfdff',.5),YL=VIN('#ffcd1c',.72),OR=VIN('#ff7a12',.6),FL=round([[-.13,-.16],[.13,-.16],[.27,.34],[.14,.4],[0,.43],[-.14,.4],[-.27,.34]],3),TL=round([[-.45,.18],[-.8,.56],[-1.05,.66],[-1.02,.3],[-.9,.08],[-1.0,-.12],[-.82,-.14],[-.45,.0]],3);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,BL);if(z>0)d=PT(d,e2(x,y-.2,.33,.48),WT,.02);d=U(d,O(smin(cap(x,y,z,0,.1,-.3,0,.1,-.72,.25,.1),ext(poly(z,y,TL)-.03,x,.09,.07),.08),BL),.06);
      const r=hy(hy(x,z)-.58,y-.1);let k=O(r-.185,YL);const X=x+.2,Y=y-.44,Z=z-.76;k=U(k,O(smin(cap(x,y,z,-.18,.16,.62,-.2,.34,.72,.15,.13),sph(X,Y,Z,.215),.06),YL),.04);k=U(k,O(ell(X,Y+.035,Z-.22,.125,.05,.12),OR),.01);for(const s of[-1,1])k=bead(k,X-.115*s,Y-.06,Z-.16,.05);k=U(k,O(smin(cap(X,Y,Z,0,.17,0,.02,.27,-.05,.04,.03),cap(X,Y,Z,0,.17,-.02,-.05,.25,-.1,.035,.025),.02),YL),.03);
      k=U(k,O(cap(x,y,z,.08,.16,-.7,.1,.36,-.9,.13,.05),YL),.06);return U(d,k,.006)},
    arm:s=>(x,y,z)=>{const f=flip(x,y,z);return O(f[0]-.015,mx(BL,BL2,f[1]*1.3-.4))},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.17),BL);let f=smin(ext(poly(x-.01,z,FL)-.02,y+.37,.05,.045),ell(x-.01,y+.31,z-.03,.2,.13,.21),.06);return U(d,O(smax(f+gro(x*6+.5,.015,2)*(z>.18?1:0),-(y+.42),.02),OR),.01)}}})());

MK('cowboy','Cowboy',(()=>{
  const SK=VIN('#ffab70',.42),BL=VIN('#ff7a52',.42),HR=VIN('#7c3714',.4),HR2=VIN('#a8521f',.4),FE=FELT('#cf8436'),FE2=FELT('#93531f'),BND=VIN('#e0213a',.4);
  const MU=tube([[0,-.33,.95,.1],[.18,-.41,.95,.17],[.42,-.42,.84,.155],[.62,-.27,.72,.09],[.7,-.1,.68,.035]],24);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=blush(h,x,y,z,BL);
    if(z<.4)h=U(h,O(smax(smax(b-.055,z-.12-.1*y,.05),-.5-y,.06)+gro(at(x,z)*3.5,.02,2),HR),.01);
    h=toy(h,x,y,z,{y:-.02});h=U(h,O(ell(x,y+.2,z-.95,.11,.095,.09),BL),.02);{const m=MU(ax,y,z);h=U(h,O(m[0],mx(HR,HR2,m[1]*.8)),.01)}h=brw(h,x,y,z,{y:.34,w:.13,r:.06,t:.2,c:HR,up:.02});
    if(y>.05){const [X,Y]=R2(x,y-.5,.05),yy=Y+.38,y0=.46+.42*Math.pow(ab(X)/1.3,2.4)-.06*z-.04*z*z,be=e2(X,z,1.44,1.2);let bd=smax((ab(yy-y0)-.06)*.8,be,.06);let t=O(bd,FE);t=PT(t,yy-y0+.01,FE2,.03);t=U(t,O(hy(be+.02,(yy-y0)*.8)-.08,FE2),.01);
      let c=smin(sup(X,yy-.7,z,.79,.6,.73,2.6),sup(X,yy-1.02,z,.63,.36,.57,2.6),.12);c=smax(c,-cap(X,yy,z,0,1.63,-.6,0,1.55,.62,.2,.16),.14);t=U(t,O(c,FE),.06);const yb=yy-.68-.04*X*X;t=U(t,O(smax(c-.05,ab(yb)-.1,.04),BND),.006);if(z>0)t=U(t,O(smax(poly(X/.2,(yb-.01)/.2,STARR)*.2-.02,ab(c-.06)-.06,.03),TGOLD),.004);h=U(h,t,.008)}
    return h}})(),(()=>{
  const SK=VIN('#ffab70',.42),DN=FELT('#2f74ea'),VE=VIN('#8a451c',.35),VE2=VIN('#5c2b12',.35),JN=FELT('#274a9c'),RD=FELT('#e0213a'),WT=FELT('#fff4e2'),BT=VIN('#7c3714',.42),ROP=VIN('#f0bd63',.25);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),ax=ab(x);let d=O(b,DN);d=PT(d,y-.04,JN,.01);
      const g=.2+.25*Mx(0,y-.3)+.25*Mx(0,.22-y);d=U(d,O(smax(smax(smax(b-.065,-(b+.03),.02),z>0?g-ax:-1,.04),Mx(.07-y,y-.6),.04),VE),.006);if(z>0){const u=x-.36,v=y-.33;d=U(d,O(smax(poly(u/.115,v/.115,STARR)*.115-.014,ab(b-.075)-.05,.025),TGOLD),.004)}
      d=tbelt(d,b,x,y,z,{y:.03,h:.07,c:VE2});if(z>0)d=U(d,O(lay(b,e2(x,y-.03,.19,.135),.115,.04),TGOLD),.004);if(z>0)d=U(d,O(lay(b,e2(x,y-.03,.13,.08),.13,.02),dk(TGOLD,.72)),.004);
      let w=O(tor(x,y-.56,z*1.05,.33,.11),RD);if(z>.05){const p=poly(x,y,[[-.33,.58],[.33,.58],[.06,.22],[-.06,.22]])-.03;w=U(w,O(smax(ab(b-.08)-.035,p,.04),RD),.04)}w=PT(w,(hy(fr(x*5.6+.5)-.5,fr(y*5.6+(Math.floor(x*5.6+.5)&1?.5:0))-.5)-.2)*.16,WT,.012);d=U(d,w,.008);
      return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z),DN);d=tcuff(d,x,y,z,VE,{r:.15,h:.07,y:.27});return U(d,O(mitt(x,y,z),SK),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z),JN),x,y,z,{c:BT,cf:VE2,so:VIN('#f0c48a',.3)})}})());

MK('burger','Hamburger',(()=>{
  const BN=VIN('#e8841c',.55),BN2=VIN('#ffbf66',.5),CR=VIN('#ffe9bd',.3),SEED=VIN('#fff6d8',.5),LT=VIN('#7ed321',.55),LT2=VIN('#b8f04c',.55),TO=VIN('#ff3b2a',.75),CH=VIN('#ffc81e',.6),PT1=VIN('#74381a',.5),PT2=VIN('#94502a',.5),BL=VIN('#ff7a52',.5),FG=FELT('#ff2b47'),WD=VIN('#e8b878',.3);
  const SD=fib(64,p=>p[1]>.32&&!(p[2]>.25&&p[1]<.8&&ab(p[0])<.78)).map((p,i)=>[p[0]*1.08,p[1]*.95+.05,p[2]*1.04,i*2.4]);
  return (x,y,z)=>{const r=hy(x,z),a=at(x,z),ax=ab(x);let h=O(cylY(x,y+.72,z,1.0,.17,.15),mx(BN,BN2,(-.6-y)*2));h=PT(h,-.57-y,CR,.04);
    h=U(h,O(cylY(x,y+.42,z,1.05,.135,.12)+.012*n3(x*9,y*9,z*9),mx(PT1,PT2,.5+.6*n3(x*7+1,y*7,z*7))),.006);
    {const [u,v]=R2(x,z,.78),q=smax(ab(u)-.92,ab(v)-.92,.12),dr=Mx(0,r-1.02),y0=-.25-dr*1.5,sl=clamp((r-1.0)/.12,0,1);h=U(h,O(smax(ab(y-y0)*mix(.95,.55,sl)-.045,q*.85,.05),CH),.01)}
    h=U(h,O(cylY(x,y+.15,z,1.04,.055,.05),TO),.006);
    if(ab(y)<.45){const A=.085*clamp((r-.75)/.4,0,1),y0=-.045+A*sin(a*9)-.1*Mx(0,r-1),R=1.19+.03*sin(a*9+1);h=U(h,O(smax(ab(y-y0)*.62-.042,r-R,.045),mx(LT,LT2,(r-1.0)*4)),.008)}
    if(y>-.2){const t=ell(x,y-.05,z,1.1,.96,1.06);let b=O(smax(t,.0-y,.16),mx(BN2,BN,(y-.05)*2.2));b=PT(b,y-.03,CR,.04);b=PT(b,Mx(e2(ax-.68,y-.24,.13,.085),-z),BL,.13);b=grin(b,x,y,z,{k:'open',y:.27,w:.17,h:.17,c:.4});b=toy(b,x,y,z,{x:.38,y:.42});
      if(t<.12&&t>-.08)for(const s of SD){const p=x-s[0],q=y-s[1],w=z-s[2];if(p*p+q*q+w*w<.05){const c=cos(s[3]),k=sin(s[3]);b=U(b,O(ell(p*c+w*k,q,-p*k+w*c,.05,.05,.085),SEED),.008);break}}h=U(h,b,.008);
      // a little flag
      {const X=x-.2,Z=z+.1;if(y>.8&&ab(X)<.9){h=U(h,O(cap(X,y,Z,0,.8,0,.1,1.68,0,.035,.035),WD),.008);h=U(h,O(sph(X-.1,y-1.72,Z,.07),TGOLD),.006);const u=X-.36,v=y-1.5,wv=.05*sin(u*8);let f=O(smax(rr2(u,v-.02*sin(u*6),.27,.17,.05),ab(Z-wv)-.04,.035)*.9,FG);f=PT(f,poly((u-.0)/.115,(v-.02*sin(u*6))/.115,STARR)*.115,WHT,.008);h=U(h,f,.01)}}}
    return h}})(),(()=>{
  const RD=VIN('#ff2b47',.5),WT=VIN('#fff8ec',.5),YL=VIN('#ffcd1c',.5);
  return {torso:(x,y,z)=>{const a=at(x,z);let d=O(cone(x,y,z,-.18,.56,.37,.5,.08),RD);d=PT(d,(ab(fr(a*8/(2*PI)+.25)-.5)-.25)*.35,WT,.012);d=U(d,O(hy(hy(x,z)-.5,y-.55)-.06,WT),.008);if(z>0){const b=cone(x,y,z,-.18,.56,.37,.5,.08);d=U(d,O(lay(b,hy(x,y-.2)-.2,.03,.03),YL),.006);d=U(d,O(smax(poly(x/.14,(y-.195)/.14,STARR)*.14-.012,ab(b-.04)-.035,.025),WT),.004)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z),YL);d=tcuff(d,x,y,z,RD,{h:.05});return U(d,O(mitt(x,y,z),WT),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.17),YL),x,y,z,{c:RD,tp:WT,cf:WT,so:WT})}})());

const DRG=P=>[(()=>{
  const {RD,RD2,BE,OR,YL,HN,PK,H2,FI,FM,CW}=P;
  const HO=tube([[.44,.6,-.05,.19],[.66,.92,-.12,.18],[.84,1.22,-.26,.13],[.8,1.5,-.42,.045]],20),FF=round([[-.05,.24],[.28,.46],[.52,.42],[.46,.16],[.62,-.02],[.42,-.14],[.38,-.36],[.1,-.28],[-.05,-.2]],3),CR=[[.18,.98,.32],[-.18,.98,.36],[-.52,.8,.34],[-.8,.5,.3],[-.93,.14,.26]];
  return (x,y,z)=>{const ax=ab(x);let b=smin(pop(x,y,z,{h:.86}),ell(x,y+.33,z-.7,.54,.31,.42),.2);b=smin(b,ell(ax-.17,y+.1,z-1.0,.13,.1,.12),.09);let h=O(b,RD);h=PT(h,y+.5-.12*Mx(0,ax-.1)*(z>0?1:0),BE,.02);h=PT(h,Mx(e2(ax-.68,y+.24,.13,.09),-z),PK,.13);
    h=PT(h,Mx(e2(ax-.17,y+.1,.045,.038),-(z-.8)),RD2,.014);h=grin(h,x,y,z,{y:-.42,w:.33,c:.55,ln:.022,fg:[[.22,.15,.06,1]],z0:.3});h=toy(h,x,y,z,{x:.45,y:.23,b:.255,st:P.st});h=brw(h,x,y,z,{x:.46,y:.57,w:.14,r:.065,t:.28,c:RD2});
    for(const c of CR){const n=hy(c[0],c[1]);h=U(h,O(cap(x,y,z,0,c[1]*.82,c[0]*.8,0,c[1]*.82+c[1]/n*c[2]+.02,c[0]*.8+c[0]/n*c[2]-.08,.16,.045),mx(OR,YL,(hy(y,z)-.95)*3)),.025)}
    {const [u,w]=R2(ax-.86,z+.1,-.55);if(u>-.3&&ab(w)<.35){let f=O(smax(poly(u,y-.02,FF)-.03,ab(w)-.06,.05),OR);f=PT(f,.12-u,FI,.12);for(const t of[[.5,.42],[.6,-.02],[.38,-.34]])f=SG(f,smax(seg2(u,y-.02,.1,t[1]*.25,t[0],t[1])-.012,.03-w,.01),.03);h=U(h,f,.03)}}
    const o=HO(ax,y,z);h=U(h,O(o[0]+gro(o[1]*5.2,.022,2)*(1-o[1]*.7),mx(HN,H2,(o[1]-.35)*1.6)),.03);
    // a crown it found somewhere
    {const X=x-.74,Y=y-1.08,Z=z+.2;if(len3(X,Y,Z)<.7){const [v,u]=R2(X,Y,.55),q=hy(u,Z),t=at(u,Z);let c=smax(ab(q-.25-.14*v)-.035,ab(v-.02)-.1-.1*Math.pow(ab(cos(t*2.5)),2)*(v>0?1:0),.03);let k=O(c,CW);for(let i=0;i<5;i++){const g=i*PI*2/5;k=U(k,O(len3(u-sin(g)*.285,v-.25,Z-cos(g)*.285)-.05,CW),.01);k=U(k,O(len3(u-sin(g+.63)*.26,v+.02,Z-cos(g+.63)*.26)-.045,i%2?C('#ff2b47',0,1):C('#2aa8ff',0,1)),.004)}h=U(h,k,.004)}}
    return P.ex?P.ex(h,x,y,z):h}})(),(()=>{
  const {RD,RD2,BE,OR,YL,HN,FI,FM,F1,F2}=P;
  const WG=round([[-.05,.12],[.25,.62],[.62,.86],[1.0,.86],[.98,.5],[.78,.42],[.72,.14],[.5,.14],[.38,-.12],[.18,.0],[-.05,-.14]],3),TA=tube([[0,.02,-.3,.26],[.1,-.12,-.68,.2],[.48,-.16,-.92,.14],[.84,.0,-.82,.09],[.98,.2,-.7,.06]],20);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),ax=ab(x);let d=O(b,RD);if(z>0)d=U(d,O(lay(b,e2(x,y-.16,.32,.42),.025,.04)+gro(y*6.4+.2,.024,2),BE),.008);const t=TA(x,y,z);d=U(d,O(t[0],RD),.06);
      {const X=x-1.02,Y=y-.42,Z=z+.66;d=U(d,O(smin(sph(X,Y+.06,Z,.16),cap(X,Y,Z,0,.0,0,.03,.26,0,.12,.03),.06),mx(F1,F2,(.12-Y)*3),P.fe||.18),.02)}
      {const [u,w]=R2(ax-.14,z+.36,-.4),Y=y-.32;if(u>-.25&&ab(w)<.4){let f=O(smax(poly(u,Y,WG)-.03,ab(w)-.05,.045),FM);f=U(f,O(hy(Mx(0,smin(seg2(u,Y,0,0,.25,.62),seg2(u,Y,.25,.62,1.0,.86),.05)-.03),w)-.055,RD),.02);for(const q of[[.78,.42],[.5,.14]])f=U(f,O(hy(seg2(u,Y,.25,.6,q[0],q[1]),w)-.045,RD),.02);d=U(d,f,.03)}}return d},
    arm:s=>(x,y,z)=>{let d=U(O(nub(x,y,z),RD),O(mitt(x,y,z),RD),.04);for(const q of[-.1,0,.1])d=U(d,O(ell(x-.105-q,y+.55-ab(q)*.25,z-.15,.045,.06,.05),HN),.012);return d},
    leg:s=>(x,y,z)=>{let d=U(O(stub(x,y,z),RD),O(smax(ell(x-.01,y+.31,z-.07,.225,.17,.28),-(y+.42),.03),RD),.05);for(const q of[-.12,0,.12])d=U(d,O(smax(ell(x-.01-q,y+.37,z-.32+ab(q)*.35,.055,.055,.065),-(y+.42),.02),HN),.012);return d}}})()];
{const V={RD:VIN('#ea1c2b',.5),RD2:VIN('#ad0f28',.5),BE:VIN('#ffdc96',.45),OR:VIN('#ff8f1a',.45),YL:VIN('#ffd23a',.45),HN:VIN('#fff0cf',.5),PK:VIN('#ff8a5c',.5),CW:TGOLD};Object.assign(V,{H2:V.YL,FI:V.RD,FM:V.OR,F1:V.YL,F2:V.OR});
const G1=C('#ffc02e',.86,.84),G2=C('#d98612',.86,.8),G3=C('#ffe796',.8,.86),AU={RD:G1,RD2:G2,BE:MET('#fff0b8',.8),OR:G3,YL:G3,HN:C('#fffaf0',0,.95),H2:C('#ffe9b0',0,.95),FI:G1,FM:G3,PK:G3,F1:FX(C('#fff3b0',0,.8),0,.5),F2:FX(C('#ffb52a',0,.8),0,.4),CW:C('#e8102e',.25,1),st:1};
const RK=C('#4a3238',0,.35),LA={RD:FX(RK,-1),RD2:C('#1c1014',0,.4),BE:FX(C('#ff8a1a',0,.6),0,.5),OR:FX(C('#ff5a0a',0,.6),0,.45),YL:FX(C('#ffc22e',0,.6),0,.6),HN:C('#2a181c',0,.6),H2:FX(C('#ff7a14',0,.6),0,.9),FI:C('#4a1a18',0,.5),FM:FX(C('#ff5a0a',0,.6),0,.45),PK:FX(RK,-1),F1:FX(C('#ffe46a'),0,1),F2:FX(C('#ff5a0a'),0,1),CW:C('#3a2a30',.8,.7),st:0};
const WHG=C('#ffffff',0,.95),CY=FX(C('#35e6ff',0,.9),0,.38),MA=FX(C('#ff4fd0',0,.9),0,.32),ORB=[[-1.28,.98,.38,.17],[1.3,.62,.62,.1],[-1.05,.35,.75,.075],[.2,1.72,.3,.1]];
const GA={RD:FX(WHG,1),RD2:C('#2a1470',0,.8),BE:FX(C('#c9b6ff',0,.8),0,.12),OR:CY,YL:MA,HN:FX(C('#dff6ff',0,1),0,.12),H2:CY,FI:FX(WHG,1),FM:FX(C('#d77bff',0,.9),1,0),PK:FX(C('#ff62d6',0,.9),.55,.1),F1:FX(C('#d8fbff'),0,1),F2:FX(C('#2ab8ff'),0,1),CW:TGOLD,st:1,
  // a small planet and stars that travel with it
  ex:(h,x,y,z)=>{const q=ORB[0],X=x-q[0],Y=y-q[1],Z=z-q[2];if(len3(X,Y,Z)<.6){let p=O(sph(X,Y,Z,q[3]),C('#ff9a3c',0,.8));p=PT(p,ab(Y-.03-.2*X)-.028,C('#ffe0a0',0,.8),.02);p=PT(p,ab(Y+.085-.2*X)-.02,C('#e0552a',0,.8),.02);const [u,v]=R2(X,Y,.38);const [v2,w]=R2(v,Z,.32),r=hy(u,w);p=U(p,O(smax(ab(v2)-.03,ab(r-.31)-.06,.03),CY),.002);h=U(h,p)}
    for(let i=1;i<4;i++){const q=ORB[i],X=x-q[0],Y=y-q[1],Z=z-q[2];if(len3(X,Y,Z)<.4){const [u,v]=R2(X,Y,.3*i);h=U(h,O(smax(poly(u/q[3],v/q[3],STARR)*q[3]-.02,ab(Z)-.035,.03),FX(C('#ffe23a',0,.9),0,.45)))}}return h}};
MK('dragon','Dragon',...DRG(V));
MK('dragonau','Golden Dragon',...DRG(AU));
MK('dragonla','Lava Dragon',...DRG(LA));
MK('dragonga','Galaxy Dragon',...DRG(GA));
}
