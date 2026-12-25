MK('cowboy','Cowboy',(()=>{
  const SK=SKN('#dd9058'),SK2=SKN('#c0633a'),HR=HAR('#4a230e'),HR2=HAR('#8a4a1e'),FE=CLO('#b0662c'),FE2=CLO('#8a4a1c'),BND=LEA('#2a1710'),STB=SKN('#8f5638'),STRW=C('#f0bf4a',0,.3),PLS=C('#ffe0b8',0,.4);
  const E={x:.31,y:.1,z:.62,r:.265,ir:C('#23a148',0,1),lid:SKN('#c47442'),br:HR,bt:.085,by:-.05,m:'cool'},MU=tube([[-.02,-.27,1.0,.09],[.2,-.33,1.0,.15],[.44,-.44,.9,.14],[.58,-.68,.76,.1],[.6,-.9,.7,.03]],18);
  const crown=(x,y,z)=>{let c=smin(ell(x,y-.62,z,.74,.5,.7),rbox(x,y-.86,z,.6,.46,.56,.27),.1);c=smax(c,-cap(x,y,z,0,1.5,-.62,0,1.42,.6,.19,.15),.12);return smax(c,-sph(ab(x)-.58,y-1.16,z-.56,.25),.12)};
  return (x,y,z)=>{const ax=ab(x),b=skull(x,y,z,{w:.83,jw:.58,jh:.4,jd:.54,ch:.22,cy:.7});let h=O(b,SK);h=PT(h,y+.2-.25*ax+.06*n3(x*9,y*9,z*9),STB,.22);h=UB(h,O(ell(ax-.5,y+.16,z-.6,.19,.14,.16),SK2),.1,.22);h=ear(h,x,y,z,SK,SK2,.87);
    h=nose(h,x,y,z,{c:SK2,s:1.35,y:-.13,z:.87});{const n=D(h),[u,v]=R2(x-.02,y+.02,.16);if(z>.8){h=U(h,O(smax(n-.018,rr2(u,v,.17,.05,.045),.012),PLS),.002);h=PT(h,Mx(rr2(u,v,.055,.05,.005),n-.04),dk(PLS,.8),.008);h=PT(h,Mx(hy(fr(u*32)-.5,fr(v*32)-.5)/32-.006,rr2(u,v,.045,.035,.005)),SK2,.006)}}
    if(z<.42&&y>-.8){let k=smax(smax(ell(x,y+.02,z+.1,.9,.86,.86),y-.5,.05),smin(z-.02,smax(ax>.6?z-.3:9,-.4-y,.05),.05),.06);k=smax(k,-.62-y,.08)+gro(at(x,z)*7+y*.6,.022,2);h=U(h,O(k,HR),.012)}
    h=eyes(h,x,y,z,E);h=mouth(h,x,y,z,{y:-.52,x:.08,w:.24,h:.15,c:.4,k:.22,t:.1,n:.12,lp:SK2,tg:0});
    {const m=MU(ax,y,z);h=U(h,O(m[0]+gro((ax*.8+y*.35)*16*(ax<.35?0:1)+(ax<.35?y*15:0),.014,2),mx(HR,HR2,.25+m[1])),.012)}
    if(z>.5&&x>0){h=U(h,O(cap(x,y,z,.16,-.6,.82,.74,-.5,1.12,.02,.016),STRW),.002);for(let i=0;i<5;i++)for(const s of[-1,1]){const t=i*.058,[u,v]=R2(x-.74-t,y+.5-t*.35-.03*s,.35+.5*s);h=U(h,O(ell(u,v,z-1.12-t*.3,.052,.021,.024),STRW),.003)}}
    // hat: thick felt, brim rolled up at the sides, a bite missing (the horse), leather band with silver
    if(y>.05){const [X,Y]=R2(x,y-.5,.05),yy=Y+.35,r=hy(X/1.42,z/1.2),y0=.44+.42*Math.pow(ab(X)/1.3,2.4)-.07*z-.05*z*z,be=e2(X,z,1.42,1.2);let bd=smax((ab(yy-y0)-.045)*.8,be,.05);bd=smin(bd,hy(be+.02,(yy-y0)*.8)-.062,.02);for(const [a,c,q] of[[1.42,.62,.17],[1.36,.36,.15],[1.2,.82,.14]])bd=smax(bd,-sph(X-a,(yy-y0)*.5,z-c,q),.02);
      let t=O(bd,FE);t=PT(t,Mx(stit(be+.13,at(X,z)*1.3,.09),y0-yy),STRW,.006);const cr=crown(X,yy,z);t=U(t,O(cr,FE),.05);const yb=yy-.62-.04*X*X;t=U(t,O(smax(cr-.035,ab(yb)-.085,.02),BND),.004);t=PT(t,Mx(stit(ab(yb)-.062,at(X,z)*.7,.07),cr-.06),STRW,.005);
      for(let i=0;i<9;i++){const a=i*PI*2/9+.35,q=hy(X-sin(a)*.76,(yb),z-cos(a)*.71)-.052;if(q<.2)t=U(t,O(q,SILV),.003)}t=UB(t,O(smax(cr-.01,yy-.2,.02),FE2),.01,.01);h=U(h,t,.008)}
    return h}})(),(()=>{
  const SK=SKN('#dd9058'),DN=CLO('#2456b0'),DN2=CLO('#1a3d85'),LT=LEA('#6a3216'),LT2=LEA('#8f4a20'),JN=CLO('#23407e'),RD=CLO('#d01326'),WH2=CLO('#fff0dc'),ROP=C('#dba95a',0,.2),GLV=LEA('#c98a45');
  const fringe=(v,l,a,n)=>smax(v,l,.01)+gro(a*n,.03,1.5);
  return {torso:(x,y,z)=>{const b=trunk(x,y,z,{cw:.45,hw:.44}),a=at(x,z),ax=ab(x);let d=O(b,DN);d=PT(d,Mx(ax-.008,-z),DN2,.008);if(z>0)for(const q of[.24,.33,.42])d=btn(d,x,y,z,0,q,.4-.3*Mx(0,q-.36),.026,WHT);
      d=PT(d,y-.08,JN,.008);d=PT(d,Mx(y-.08,stit(ax-.2-.1*(y+.1),y,.045),-z),ROP,.006);
      let v=smax(b-.06,-(b+.0),.02);const g=.17+.22*Mx(0,y-.28)+.12*Mx(0,.25-y);v=smax(smax(v,z>0?g-ax:-1,.02),Mx(.12-y,y-.58),.02);let V=O(v,LT);if(z>0){V=PT(V,stit(ax-g-.03,y,.05),ROP,.006);const q=Mx(rr2(ax-.32,y-.26,.075,.06,.02));V=PT(V,ab(q)-.006,dk(LT,.4),.006)}V=PT(V,stit(y-.15,a*.5,.05),ROP,.006);d=U(d,V,.004);
      d=U(d,O(smax(smax(b-.075,-(b+.0),.01),Mx(-.02-y+.02*sin(a*30),y-.14),.01)+gro(a*9,.03,1.5)*(y<.12?1:0)+(z>0&&ax<g?.2:0),LT2),.003);
      if(z>0)d=U(d,O(ext(poly((x-.33)/.105,(y-.4)/.105,STAR5)*.105-.008,z-.385,.05,.02),GOLD),.003);
      d=belt(d,b,x,y,z,{y:.07,h:.052,c:LEA('#2a1710')});if(z>0){let k=O(smax(e2(x,y-.07,.17,.115),ab(z-.455)-.04,.025),GOLD);k=PT(k,ab(e2(x,y-.07,.17,.115)+.03)-.008,dk(GOLD,.4),.006);k=U(k,O(ext(poly(x/.07,(y-.066)/.07,STAR5)*.07,z-.49,.02,.012),SILV),.002);d=U(d,k,.002)}
      // bandana
      {let w=O(tor(x,y-.56,z*1.05,.33,.085)+.012*sin(a*14+y*30),RD);if(z>.05){const p=poly(x,y,[[-.36,.6],[.36,.6],[.05,.25],[-.05,.25]])-.02;w=U(w,O(smax(ab(b-.075+.0)-.022,p,.02),RD),.03)}w=PT(w,(hy(fr(x*7.5+.5)-.5,fr(y*7.5+(Math.floor(x*7.5+.5)&1?.5:0))-.5)-.2)*.12,WH2,.01);d=U(d,w,.006)}
      // a rope on the hip
      {const X=x-.5,Y=y+.03,Z=z-.12;if(len3(X,Y,Z)<.6){let r=1e9;for(let i=0;i<3;i++){const [p,q]=R2(Y+.05,Z,.15*i);r=mn(r,hy(hy(p,q)-.17-.012*i,X-.045*i+.03)-.032)}d=U(d,O(r+.007*sin(at(Y+.05,Z)*26+X*60),ROP),.004)}}return d},
    arm:s=>(x,y,z)=>{let d=O(sleeve(x,y,z,.15,.14),DN);d=cuff(d,x,y,z,{c:GLV,r:.155,f:.55,h:.075,y:.25});d=PT(d,Mx(stit(y+.215,at(x-.075,z)*.17,.045),.2-hy(x-.075,z-.02)),dk(GLV,.35),.006);return U(d,O(fist(x,y,z),GLV),.012)},
    leg:s=>(x,y,z)=>{let d=O(pant(x,y,z),JN);d=U(d,O(smax(smax(pant(x,y,z)-.03,-x-.02,.02),Mx(-.2-y,y-.02),.02)+gro(y*22,.02,1.5)*(x>.1?1:0),LT2),.004);d=boot(d,x,y,z,{c:LT,cf:LT2,tp:LEA('#3b1c0d'),so:LEA('#2a1710')});d=U(d,O(hy(hy(x-.01,z+.0)-.2,y+.3)-.02,SILV),.002);{const [u,v]=[y+.3,z+.3];d=U(d,O(cap(x,y,z,.01,-.3,-.19,.01,-.3,-.27,.022,.02),SILV),.004);d=U(d,O(ext(poly(u/.085,v/.085,star(7,1,.5))*.085,x-.01,.02,.01),GOLD),.002)}return d}}})());

MK('knight','Knight',(()=>{
  const DRK=C('#07060c',0,.2),RD1=CLO('#8d0a1c'),RD2=CLO('#f0263c'),EN=MET('#7d8aa5',.6);
  
  const E={x:.29,y:.14,z:.5,r:.25,ir:C('#1f8dff',0,1),so:0};
  return (x,y,z)=>{const ax=ab(x);const rq=hy(x,z*.98);let b=smin(ell(x,y-.12,z*.98,.94,.86,.94),cylY(x,y+.34,z*.98,.87,.46,.1),.16);b=smin(b,smax(ab(rq-.86-.16*clamp(-.62-y,0,.3))-.03,ab(y+.78)-.1,.03),.08);b=smax(b,-(sph(x-.72,y-.72,z-.52,.3)),.1);let h=O(b,STEEL);
    // the slit frowns; dark inside, two eyes
    const top=.32+.2*(ax-.3),bot=-.06-.1*ax*ax,sl=smax(smax(y-top,bot-y,.05),ax-.72,.07);h=S(h,O(Mx(sl,.12-z),DRK),.02);h=U(h,O(ell(x,y-.05,z,.76,.8,.72),DRK));h=eyes(h,x,y,z,E);
    // brow plate and visor lie on top, edges in gold
    const br=smax(smax(b-.05,-(b+.02),.01),Mx(top+.02-y,y-top-.17,.05-z),.02);h=U(h,O(br,STEEL),.006);
    let vb=smin(ell(x,y+.36,z-.06,.94,.66,.98),cap(x,y,z,0,-.3,.72,0,-.4,1.18,.3,.05),.26);let v=smax(smax(vb,-(vb+.07),.015),Mx(y-bot+.005,-.7-y,.12-z),.02);let V=O(v,STEEL);
    let ho=1e9;for(let i=0;i<3;i++)for(let j=0;j<3;j++)ho=mn(ho,hy(ax-.3-.13*i,y+.3+.13*j+.05*i)-.036);if(z>.2)V=S(V,O(Mx(ho,-(vb+.12)),DRK),.012);V=PT(V,Mx(ab(x)-.012,-(vb+.03)),EN,.01);h=U(h,V,.004);
    if(z>.05){h=U(h,O(hy(sl-.035,Mx(0,ab(b-.05)-.03))-.034,GOLD),.004)}
    // hinges, rivets, neck rim, comb
    h=U(h,O(cylX(ax-.95,y+.02,z-.08,.15,.05,.03),GOLD),.004);h=U(h,O(cylX(ax-1.0,y+.02,z-.08,.07,.03,.02),IRON),.003);
    for(let i=0;i<7;i++){const X=(i-3)*.2,q=hy(X,0);const Z=sq(Mx(0,.86-X*X));h=U(h,O(len3(x-X,y-top-.1,z-Z*1.0)-.034,GOLD),.003)}
    const q=hy(x,z*.98);h=U(h,O(hy(q-.905,y+.87)-.045,GOLD),.006);for(let i=0;i<14;i++){const a=(i+.5)*PI/7;if(cos(a)<.1)h=U(h,O(len3(x-sin(a)*.885,y+.7,z-cos(a)*.885)-.034,GOLD),.003)}
    h=U(h,O(smax(ab(x)-.045,smax(b-.075,Mx(.5-y,-z-9),.02),.025),GOLD),.004);h=U(h,O(cylY(x,y-1.0,z-.03,.13,.07,.03),GOLD),.004);
    // scratches from the last wall
    if(z>.2&&x>.2)h=PT(h,Mx(mn(seg2(x,y,.42,.74,.66,.52),seg2(x,y,.5,.8,.7,.63),seg2(x,y,.36,-.62,.52,-.74))-.008,b-.08),EN,.008);
    // the crest: a thick brush from the forehead to the neck
    {const Z=z+.03,rr=hy(y,Z),g=at(y,Z);if(rr>.7&&ax<.5){const G=g<-1.6?g+2*PI:g,u=clamp((G-.72)/2.75,0,1),e=Math.pow(sin(PI*Math.pow(u,.8)),.55),Ro=.98+.62*e+.03*sin(G*31)+.02*sin(G*53),w=(.07+.13*clamp((rr-.98)/.4,0,1))*(.55+.45*e);let p=smax(smax(ab(x)-w,rr-Ro,.09),Mx(.9-rr,(.7-G)*rr,(G-3.5)*rr),.03)*.9;p+=gro(G*7.5+.25*sin(rr*7),.03,2)+gro(x*13+.5,.012,2);h=U(h,O(p,mx(RD1,RD2,(rr-1.0)*2.2+.25*sin(G*47))),.006)}}
    return h}})(),(()=>{
  const BL=CLO('#1c4fd0'),BL2=CLO('#122f86'),LT=LEA('#4a2412');
  return {torso:(x,y,z)=>{const b=trunk(x,y,z,{cw:.5,hw:.41}),a=at(x,z),ax=ab(x);let d=O(smin(b,ell(x,y-.36,z-.08,.36,.24,.42),.1)-.02*Math.exp(-x*x*60)*(z>0?1:0),STEEL);d=PT(d,ab(b+.0*y)<9&&z>0?ab(hy(x,y-.62)-.42)-.012:1,GOLD,.01);
      // tabard with a crown
      const dd=D(d);let t=O(smax(smax(dd-.03,-(dd+.02),.01),Mx(ax-.2-.05*(.4-y),-.02-y+.1*ax*2,-z),.02),BL);t=PT(t,Mx(-(.17+.05*(.4-y)-ax),-1),GOLD,.008);d=U(d,t,.004);
      if(z>0){const Y=y-.36,cr=Mx(poly(x,Y,[[-.12,-.07],[.12,-.07],[.14,.07],[.07,.0],[0,.1],[-.07,.0],[-.14,.07]])-.008);d=U(d,O(smax(cr,ab(dd-.03)-.03,.012),GOLD),.003)}
      d=U(d,O(smax(tor(x,y-.58,z,.34,.075),-1,.01),STEEL),.006);d=U(d,O(tor(x,y-.63,z,.35,.03),GOLD),.004);
      for(let i=0;i<3;i++){const R=.46+.035*i+.18*(.1-.095*i-y);let f=smax(ab(hy(x,z*1.1)-R)-.024,ab(y-.05+.095*i)-.06,.015);f=smax(f,-(z>0?-(ax-.13-.02*i):-1)*-1<0?-1:-1,.01);let L=O(f,STEEL);L=PT(L,y-(.0-.095*i)-.012,GOLD,.008);d=U(d,L,.003);for(const s of[-2.2,-1.1,1.1,2.2])d=U(d,O(len3(x-sin(s)*(R+.02),y-.07+.095*i,z-cos(s)*(R+.02)/1.1)-.024,GOLD),.002)}
      d=belt(d,b-.03,x,y,z,{y:.13,h:.045,c:LT,bk:GOLD,bw:.12,bh:.09,bz:.47});return cape(d,x,y,z,{c:BL,i:BL2,t:GOLD,h:-.3})},
    arm:s=>(x,y,z)=>{let d=O(sleeve(x,y,z,.13,.12),IRON);let p=O(smax(ell(x-.01,y-.01,z,.27,.22,.27),-.05-y,.03),STEEL);p=U(p,O(hy(e2(x-.01,z,.262,.262),y+.045)-.026,GOLD),.004);let p2=O(smax(ell(x-.02,y+.08,z,.235,.17,.235),-.09-(y+.08),.03),STEEL);p2=U(p2,O(hy(e2(x-.02,z,.2,.2),y+.165)-.022,GOLD),.004);d=U(d,p2,.004);d=U(d,p,.004);for(const a of[.4,1.57,2.7])d=U(d,O(len3(x-.01-sin(a)*.25,y-.06,z-cos(a)*.25)-.028,GOLD),.002);
      d=cuff(d,x,y,z,{c:STEEL,t:GOLD,r:.145,f:.42,h:.07,y:.265});return U(d,O(fist(x,y,z)+gro(y*14,.012,2),STEEL),.01)},
    leg:s=>(x,y,z)=>{let d=O(pant(x,y,z),IRON);d=U(d,O(smax(cylY(x-.01,y+.2,z+.01,.2,.16,.05),ell(x-.01,y+.33,z-.13,.0+.2,.145,.27),0)<-9?0:smax(smin(cylY(x-.01,y+.2,z+.01,.2,.16,.05),ell(x-.01,y+.33,z-.13,.215,.155,.3),.07),-(y+.42),.02)+gro((z-.02)*11,.02,2)*(z>.1&&y<-.24?1:0),STEEL),.004);d=U(d,O(ell(x-.01,y+.06,z-.13,.14,.13,.12),STEEL),.004);d=U(d,O(ell(x-.01,y+.06,z-.24,.05,.05,.03),GOLD),.006);d=U(d,O(tor(x-.01,y+.155,z+.01,.2,.022),GOLD),.003);return d}}})());
