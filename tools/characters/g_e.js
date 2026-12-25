MK('frog','Frog',(()=>{
  const GR=VIN('#4cc52a',.62),GR2=VIN('#2c961a',.62),BE=VIN('#f4ffb4',.5),PK=VIN('#ff8f80',.45),TG=VIN('#ff5f86',.7),FB=VIN('#3b3366',.75),WG=C('#e2f6ff',0,.95);
  const SP=[[.0,.62,-.25,.2],[.5,.42,-.62,.17],[-.5,.36,-.66,.2],[.0,.18,-.92,.19],[.82,.18,-.45,.13],[-.84,.1,-.4,.15],[.18,.72,.1,.1]];
  const fly=(h,x0,y0,z0)=>{const x=x0+.5,y=y0-1.12,z=z0-.22;if(len3(x,y,z)>.5)return h;let c=O(smin(ell(x,y,z,.15,.12,.13),ell(x+.04,y+.02,z+.13,.12,.1,.14),.04),FB);for(const s of[-1,1]){const [u,v]=R2(x*s-.13,y-.1,.75);c=U(c,O(ell(u-.1,v,z+.1,.17,.03,.1),WG),.01);c=bead(c,x-.085*s,y-.03,z-.1,.07)}return U(h,c,.01)};
  return (x,y,z)=>{const ax=ab(x);let b=sup(x,y+.12,z,1.12,.76,.93,2.35);b=smin(b,ell(ax-.48,y-.6,z-.3,.385,.41,.42),.1);let h=O(b,GR);for(const s of SP)h=PT(h,len3(x-s[0],y-s[1],z-s[2])-s[3],GR2,.03);
    const ym=-.23+.3*Mx(0,z)*x*x;h=PT(h,y-ym,BE,.02);h=blush(h,x,y,z,PK,{x:.8,y:.1,a:.12,b:.08});h=PT(h,Mx(e2(ax-.1,y-.1,.032,.022),-z),GR2,.012);
    h=grin(h,x,y,z,{y:-.23,w:.72,c:.27,ln:.028});if(z>.4&&y<-.1)h=U(h,O(lay(b,smax(e2(x-.26,y+.36,.12,.17),y+.24,.04),.05,.05),TG),.01);
    h=toy(h,x,y,z,{x:.48,y:.7,a:.185,b:.235});return fly(h,x,y,z)}})(),(()=>{
  const YL=VIN('#ffcb12',.72),YL2=VIN('#e09a00',.6),GR=VIN('#4cc52a',.62),RD=VIN('#ff2b3c',.8),RD2=VIN('#c2122a',.7),WT=VIN('#fff8ec',.5),HO=tube([[.0,.5,-.42,.17],[.3,.5,-.32,.15],[.42,.52,-.05,.1]],12);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.48,h:.5}),a=at(x,z),ax=ab(x),q=hy(x,z*1.05)-(.47+.42*Mx(0,.3-y))-.012*sin(a*6);let B=smin(b-.05,smax(q,y-.35,.1),.06);let d=O(smax(B,-.24-y,.05),YL);
      if(z>0){d=SG(d,smax(ab(x)-.008,.02-ab(B),.01),.02);d=PT(d,Mx(ab(x-.05)-.012,0),YL2,.01);for(const v of[.34,.14,-.06])d=U(d,O(lay(B,hy(x+.03,y-v)-.055,.045,.03),WT),.004);d=U(d,O(lay(B,rr2(ax-.3,y+.0,.1,.06,.03),.035,.03),YL),.01);d=PT(d,Mx(ab(rr2(ax-.3,y+.0,.1,.06,.03)+.01)-.008,-(B-.0)),YL2,.01)}
      d=U(d,O(HO(ax,y,z)[0],YL),.03);return U(d,O(smax(ab(hy(x,z)-.37)-.045,ab(y-.58)-.05,.04),YL2),.015)},
    arm:s=>(x,y,z)=>{let d=O(smin(nub(x,y,z,.185,.18),ell(x-.08,y+.27,z-.02,.2,.09,.2),.05),YL);d=U(d,O(hy(hy(x-.09,z-.03)-.185,y+.31)-.03,YL2),.01);return U(d,O(mitt(x,y,z),GR),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.17),GR);d=shoe(d,x,y,z,{c:RD,so:RD2});d=U(d,O(smax(hy(x,z)-.2,ab(y+.12)-.13,.04),RD),.03);return U(d,O(hy(hy(x,z)-.2,y-.0)-.035,RD2),.01)}}})());

MK('lion','Lion',(()=>{
  const YL=VIN('#ffb62a',.45),OR=VIN('#ff7410',.4),OR2=VIN('#ff9428',.4),BR=VIN('#a83808',.4),BR2=VIN('#c24d10',.4),WT=VIN('#fff6e6',.45),NO=VIN('#6b2418',.75),PK=VIN('#ff7f6a',.42);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y+.02,z,{w:.9,h:.82,d:.9});let h=O(b,YL);
    if(hy(x,y)>.5||z<0){let m=smin(petals(x,y,z,14,1.02,.27,.42,-.32,.3,.22),ell(x,y,z+.32,1.02,1.0,.72),.12);m+=z<-.4?.03*sin(at(x,y)*14)*clamp(hy(x,y)*1.4,0,1)*clamp((-z-.4)*3,0,1):0;h=U(h,O(m,mx(BR,BR2,(hy(x,y)-1.05)*2.4)),.02);h=U(h,O(petals(x,y,z,13,.94,.245,.33,.0,.24,0),mx(OR,OR2,(hy(x,y)-.95)*3)),.015)}
    {let e=O(ell(ax-.68,y-1.0,z-.02,.23,.22,.15),YL);e=PT(e,Mx(ell(ax-.68,y-.99,z-.14,.13,.13,.09)),PK,.02);h=U(h,e,.02)}
    h=blush(h,x,y,z,PK,{x:.58,y:.3,a:.11,b:.075});h=U(h,O(smin(ell(ax-.15,y+.33,z-.82,.215,.165,.17),ell(x,y+.46,z-.76,.16,.12,.14),.05),WT),.02);
    if(z>.5){h=U(h,O(smax(poly(x,y+.16,round([[-.15,.06],[.15,.06],[.07,-.07],[0,-.11],[-.07,-.07]],3))-.03,ab(z-.98)-.07,.05),NO),.01);h=PT(h,Mx(ab(x)-.014,y+.2,-.36-y),NO,.01);for(const q of[[.2,-.3],[.27,-.36],[.16,-.4]])h=PT(h,hy(ax-q[0],y-q[1])-.018,NO,.01);h=grin(h,x,y,z,{y:-.4,w:.17,c:1.5,ln:.02,lc:NO})}
    h=toy(h,x,y,z,{x:.33,y:.08,a:.15,b:.235});return brw(h,x,y,z,{x:.34,y:.42,w:.1,r:.05,t:.12,c:BR})}})(),(()=>{
  const YL=VIN('#ffb62a',.45),RD=FELT('#e3182f'),RD2=FELT('#8f0c20'),WT=FELT('#fff6e6'),BK=VIN('#231a2b',.6),BW=FELT('#2a2140'),OR=VIN('#ff7410',.4);
  const TA=tube([[0,-.02,-.3,.1],[.2,-.14,-.7,.085],[.62,-.06,-.86,.08],[.86,.22,-.8,.075]],18);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,WT);d=PT(d,y+.0,WT,.01);const t=TA(x,y,z);d=U(d,O(t[0],YL),.05);d=U(d,O(smin(ell(x-.9,y-.34,z+.78,.16,.18,.16),cap(x,y,z,.9,.36,-.78,.96,.6,-.74,.12,.03),.06),OR),.02);
      d=coat(d,b,x,y,z,{c:RD,in:RD2,t:TGOLD,g:.16,gv:.35,gl:.7,h:-.24,f:.24,tr:.034});if(z>0){for(const v of[.24,.1])d=U(d,O(lay(b,hy(ab(x)-.29,y-v)-.05,.12,.03),TGOLD),.004);d=U(d,O(smin(ell(R2(ab(x)-.12,y-.48,.15)[0],R2(ab(x)-.12,y-.48,.15)[1],z-.5,.13,.09,.07),sph(x,y-.48,z-.52,.065),.02),BW),.01)}
      return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z),RD);d=pad(d,x,y,z,{c:TGOLD,t:TGOLD,r:.23,fr:1});d=tcuff(d,x,y,z,TGOLD,{h:.05});return U(d,O(mitt(x,y,z),YL),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z),WT),x,y,z,{c:BK,cf:TGOLD,so:BK})}})());

MK('monkey','Monkey',(()=>{
  const BR=VIN('#8c4a1f',.4),BR2=VIN('#6b3413',.4),PE=VIN('#ffc48f',.42),PE2=VIN('#f09a6a',.42),PK=VIN('#ff8468',.42),YL=VIN('#ffd81f',.55),YL2=VIN('#fff0a0',.5),TI=VIN('#6e4a18',.4),NO=C('#5a2412',0,.5);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{w:.97,h:.88,d:.92});let h=O(b,BR);
    {const e=smax(ell(ax-1.1,y-.0,z+.0,.32,.34,.16),-ell(ax-1.14,y-.0,z-.14,.2,.22,.1),.04);h=U(h,O(e,BR),.03);h=PT(h,ell(ax-1.14,y-.0,z-.1,.22,.24,.13),PE,.02)}
    if(z>0){const m=smin(e2(ax-.32,y-.04,.35,.38),e2(x,y+.38,.54,.34),.08);h=U(h,O(lay(b,m,.04,.05),PE),.01);h=U(h,O(ell(x,y+.36,z-.76,.44,.27,.25),PE),.05);h=S(h,O(ell(ax-.08,y+.2,z-1.02,.035,.028,.05),NO),.015)}
    h=blush(h,x,y,z,PK,{x:.6,y:.2,a:.11,b:.075});h=grin(h,x,y,z,{k:'open',y:-.34,w:.27,h:.21,c:.55,tt:.07});h=toy(h,x,y,z,{x:.33,y:.06,a:.155,b:.24});h=brw(h,x,y,z,{x:.34,y:.39,w:.1,r:.045,t:-.18,c:BR2,h:.05});
    // a banana peel for a hat
    if(y>-.1){const r=hy(x,z),th=at(r,y-.02),n=5,s=2*PI/n,a=at(x,z)+.32,da=(a/s-Math.round(a/s))*s,T=clamp((th+.3)/1.62,0,1),w=.42*Math.pow(sin(PI*Math.pow(T,.8)),.8);const up=.05+.16*Mx(0,th-.7);const m=smax(ab(da)*r*.95-w,(th-1.24)*.9,.06);let p=O(smax(ab(b-up)-.035,m,.035),YL);if(PM&&b<up)p=PT(p,-1,YL2);p=PT(p,(1.12-th)*.9,TI,.03);h=U(h,p,.012);
      let k=smin(ell(x,y-.86,z,.24,.12,.24),cap(x,y,z,0,.86,0,.07,1.22,-.02,.12,.07),.08);k=U(O(k,YL),O(cap(x,y,z,.07,1.24,-.02,.085,1.32,-.02,.085,.08),TI),.01);h=U(h,k,.04)}
    return h}})(),(()=>{
  const BR=VIN('#8c4a1f',.4),PE=VIN('#ffc48f',.42),RD=FELT('#ff3048'),WT=FELT('#fff6e6'),BL=FELT('#2467e8');
  const TA=tube([[0,-.02,-.3,.11],[.12,-.16,-.68,.1],[.52,-.08,-.92,.1],[.84,.26,-.9,.095],[.72,.62,-.84,.09],[.44,.58,-.8,.085],[.46,.36,-.8,.08]],34);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,BR);const t=TA(x,y,z);d=U(d,O(t[0],BR),.05);let s=O(smax(b-.045,-.02-y,.04),WT);s=PT(s,(ab(fr(y*4.4)-.5)-.25)*.22,RD,.012);d=U(d,s,.008);d=U(d,O(hy(hy(x,z*1.03)-.36,y-.57)-.06,RD),.012);return U(d,O(smax(b-.05,Mx(y-.0,-.24-y),.03),BL),.008)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.15,.145),BR);let v=O(smax(cap(x,y,z,0,0,0,.06,-.16,.02,.19,.2),-.15-y,.03),WT);v=PT(v,(ab(fr(y*4.4+.35)-.5)-.25)*.22,RD,.012);d=U(d,v,.008);return U(d,O(mitt(x,y,z),PE),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.18),BR);d=U(d,O(smax(hy(x,z)-.225,ab(y-.0)-.12,.04),BL),.01);return U(d,O(smax(smin(ell(x-.01,y+.33,z-.1,.21,.13,.3),ell(x+.12,y+.34,z-.14,.09,.08,.13),.05),-(y+.425),.03),PE),.02)}}})());

MK('axolotl','Axolotl',(()=>{
  const PK=VIN('#ff9dc2',.6),PK2=VIN('#ffd3e4',.55),MG=VIN('#ff2f86',.5),MG2=VIN('#ff7ab4',.5),BL=VIN('#ff5f94',.45),DOT=VIN('#f0609a',.5);
  const GI=[[.86,.42,.62,.62],[1.02,.1,.1,.66],[.88,-.22,-.42,.52]];
  return (x,y,z)=>{const ax=ab(x);let b=sup(x,y+.04,z,1.12,.8,.92,2.25);let h=O(b,PK);h=PT(h,y+.36-.1*x*x*(z>0?1:0),PK2,.03);
    // three feathery gills on each side
    if(ax>.6&&ab(z)<.7)for(const g of GI){const [u,v]=R2(ax-g[0],y-g[1],g[2]),w=z+.12+.1*u,L=g[3];if(u>-.2&&u<L+.3&&ab(v)<.45){const T=clamp(u/L,0,1),wd=.055+.15*sin(PI*Math.pow(T,.7))+.045*Math.pow(ab(sin(u*15+(v>0?1.2:0))),.7)*(T>.05?1:0);let q=smax(smax((ab(v)-wd)*.8,u-L-.0,.08),ab(w)-.055+.02*ab(v)/.2,.05);let G=O(q,mx(MG,MG2,ab(v)*5-.15));G=U(G,O(seg2(u,v,-.1,0,L*.8,0)*1-0>9?9:hy(seg2(u,v,-.1,0,L*.8,0),w)-.075*(1-.5*T),MG),.03);h=U(h,G,.03)}}
    // small fin on top
    if(y>.4)h=U(h,O(ell(x,y-.74,z+.25,.07,.2,.42),MG2),.08);
    for(const q of[[.72,.36],[.82,.24],[.66,.24]])h=PT(h,Mx(hy(ax-q[0],y-q[1])-.035,-z),DOT,.015);
    h=blush(h,x,y,z,BL,{x:.76,y:.18,a:.13,b:.085});h=grin(h,x,y,z,{k:'open',y:-.18,w:.24,h:.17,c:.5});return toy(h,x,y,z,{x:.52,y:.06,a:.155,b:.225})}})(),(()=>{
  const PK=VIN('#ff9dc2',.6),PK2=VIN('#ffd3e4',.55),MG=VIN('#ff2f86',.5),MG2=VIN('#ff7ab4',.5),OR=VIN('#ff9412',.75),YL=VIN('#ffe04a',.7),WT=VIN('#fff8ec',.6);
  const TL=round([[-.35,.12],[-.62,.34],[-.95,.52],[-1.2,.42],[-1.24,.1],[-1.08,-.14],[-.75,-.2],[-.4,-.16]],4);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.47,h:.54});let d=O(b,PK);if(z>0)d=PT(d,e2(x,y-.14,.33,.5),PK2,.025);
      const [p,q]=R2(x,z,-.32);let f=O(ext(poly(q,y,TL)-.02,p,.055,.05),mx(MG2,MG,(-.7-q)*2));d=U(d,f,.05);d=U(d,O(cap(p,y,q,0,.05,-.3,0,.1,-.95,.24,.05),PK),.06);return d},
    arm:s=>(x,y,z)=>{let d=U(O(nub(x,y,z,.15,.14),PK),O(mitt(x,y,z,.95),PK),.04);let r=O(smax(cap(x,y,z,.02,-.02,0,.06,-.17,.02,.27,.27),Mx(-.21-y,y-.06),.09),OR);r=PT(r,ab(y+.08)-.045,YL,.015);r=U(r,O(cylZ(x-.1,y+.08,z-.27,.045,.05,.02),WT),.01);return U(d,r,.008)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.18),PK);let f=smin(ell(x-.01,y+.33,z-.05,.2,.13,.23),ell(ab(x-.01)-.1,y+.36,z-.24,.075,.07,.1),.05);return U(d,O(smax(f,-(y+.425),.02),PK2),.05)}}})());

MK('capy','Capybara',(()=>{
  const BR=VIN('#a9632c',.35),BR2=VIN('#c5824a',.35),DB=VIN('#5c2f16',.6),DB2=C('#1f0d06',0,.4),PK=VIN('#ff8a62',.42),OR=VIN('#ff8c0a',.6),LF=VIN('#4fb92a',.6),ST=VIN('#5f7a2a',.4);
  return (x,y,z)=>{const ax=ab(x);let b=smin(sup(x,y-.12,z+.06,.88,.76,.84,2.8),sup(x,y+.26,z-.5,.72,.48,.72,3.0),.13);let h=O(b,BR);h=PT(h,sup(x,y+.36,z-.78,.7,.46,.5,2.6)+.02,BR2,.1);
    {let e=O(ell(ax-.6,y-.86,z+.12,.14,.16,.1),BR);e=PT(e,ell(ax-.6,y-.85,z+.0,.08,.09,.06),DB,.02);h=U(h,e,.03)}
    if(z>.6){h=U(h,O(ell(x,y-.06,z-1.13,.29,.13,.12),DB),.03);h=S(h,O(ell(ax-.13,y-.06,z-1.25,.055,.04,.05),DB2),.02);h=PT(h,Mx(ab(x)-.014,y+.05,-.32-y),DB,.012)}
    h=blush(h,x,y,z,PK,{x:.6,y:.16,a:.1,b:.07});h=grin(h,x,y,z,{y:-.34,w:.2,c:1.1,ln:.022,lc:DB});
    h=toy(h,x,y,z,{x:.5,y:.43,a:.14,b:.185,lid:[BR,.3,-.1]});
    // an orange on the head, perfectly still
    {const Y=y-1.08;if(Y>-.5){let o=O(sph(x,Y,z-.02,.32)+.002*sin(x*52)*sin(y*52)*sin(z*52),OR);o=U(o,O(cap(x,y,z,0,1.36,.02,.02,1.46,.02,.03,.035),ST),.01);const [u,v]=R2(x-.02,y-1.43,.35);const wd=.1*Math.pow(sin(PI*clamp(u/.34,0,1)),.8);let l=smax(smax(ab(z-.02)-wd,ab(v-.05*sin(u*8))-.022,.02),Mx(-u,u-.34),.02);o=U(o,O(l,LF),.008);h=U(h,o,.01)}}
    return h}})(),(()=>{
  const BR=VIN('#a9632c',.35),BR2=VIN('#c5824a',.35),DB=VIN('#5c2f16',.6),TW=FELT('#fff8ee'),BL=FELT('#35a7ff'),DU=VIN('#ffcd1c',.7);
  const T1=tube([[.3,.52,.3,.1],[.31,.36,.46,.115],[.33,.1,.55,.12],[.33,-.1,.56,.12]],12,1.7);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.52,h:.57}),ax=ab(x);let d=O(b,BR);if(z>0)d=PT(d,e2(x,y-.08,.36,.5),BR2,.05);
      let t=O(tor(x,y-.55,z*1.05,.4,.115),TW);d=U(d,t,.01);const q=T1(ax,y,z);if(q[0]<.2){let c=O(smax(q[0],-.14-y,.03),TW);c=PT(c,Mx(ab(ab(y+.0)-.05)-.02,0),BL,.01);d=U(d,c,.01)}return d},
    arm:s=>(x,y,z)=>{let d=U(O(nub(x,y,z,.18,.17),BR),O(mitt(x,y,z),BR),.05);for(const q of[-.09,0,.09])d=U(d,O(ell(x-.105-q,y+.56-ab(q)*.25,z-.13,.04,.05,.045),DB),.01);return d},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.2),BR);d=U(d,O(smax(ell(x-.01,y+.32,z-.08,.225,.16,.28),-(y+.425),.03),BR),.05);for(const q of[-.11,0,.11])d=U(d,O(smax(ell(x-.01-q,y+.37,z-.33+ab(q)*.35,.05,.055,.06),-(y+.425),.02),DB),.01);return d}}})());

MK('zombie','Zombie',(()=>{
  const GN=VIN('#7fc84a',.4),GN2=VIN('#56993a',.4),BR=VIN('#ff7ea6',.65),BR2=VIN('#d94c7e',.6),HR=VIN('#2f3b2c',.4),VI=VIN('#5b3f73',.4),SK=VIN('#5a8f34',.4),PK=VIN('#b9e06a',.42);
  const HL=[[-.62,.72,.28,.24],[-.82,.48,.1,.24],[-.5,.92,-.05,.27],[-.3,.94,.3,.2],[-.78,.62,-.35,.28],[-.4,.86,-.45,.28],[-.88,.14,-.22,.22],[-.6,.3,-.72,.28],[0,.6,-.82,.28],[.5,.3,-.78,.26],[.0,.1,-.95,.24]];
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,GN);h=PT(h,len3(x-.7,y+.5,z-.5)-.2,GN2,.04);h=PT(h,len3(x+.8,y-.02,z-.45)-.13,GN2,.04);
    // open head with a pink brain
    const bx=x-.3,by=y-.62,bz=z-.05,rim=e2(bx,bz,.54,.58);if(y>.2){h=S(h,O(smax(smax(rim,.56-y,.02),-(b+.35),.03),SK),.03);const q=ell(bx,by,bz,.47,.44,.5)+gro(bx*3.2+.32*sin(bz*9)+.25*sin(by*8),.05,2)+.02*sin(bz*15+bx*6);h=U(h,O(q,mx(BR2,BR,(by-.1)*4+.6)),.006);const n=.62+.05*sin(at(bx,bz)*7);h=U(h,O(smax(ab(rim)-.05,ab(y-n+.02+.2*bx*bx)-.06,.04),GN),.03)}
    h=U(h,O(puffs(x,y,z,HL,.06),HR),.01);
    // tired eyes, one lid hangs
    for(const s of[-1,1])h=PT(h,Mx(e2(x-.37*s,y+.06,.25,.34),-z),VI,.06);h=toy(h,x,y,z,{x:.37,y:-.04,only:1,a:.185,b:.285});h=toy(h,x,y,z,{x:.37,y:-.04,only:-1,a:.16,b:.24,lid:[GN2,.22,.3]});
    h=blush(h,x,y,z,PK,{x:.7,y:.34});h=grin(h,x,y,z,{k:'open',y:-.4,w:.26,h:.17,c:-.4,k2:.12,g:null,fg:[[.12,.09,.05]]});h=U(h,O(ell(x,y+.23,z-.94,.09,.07,.07),GN2),.03);
    // stitches
    if(z>0){const F=D(h),u=x-.62,v=y+.36,[p,q]=R2(u,v,.5);if(ab(p)<.3&&ab(q)<.15){let m=ab(q)-.012;for(const k of[-.14,-.05,.04,.13])m=mn(m,smax(ab(p-k)-.012,ab(q)-.055,.005));h=PT(h,Mx(m,ab(p)-.19),HR,.012)}}
    return h}})(),(()=>{
  const GN=VIN('#7fc84a',.4),GN2=VIN('#56993a',.4),SH=FELT('#5aa9e6'),SH2=FELT('#3b7fc0'),TI=FELT('#e0243c'),TR=FELT('#6a4a34'),SN=VIN('#3a2c4a',.5),BO=VIN('#fff4dc',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z);let d=O(b,GN);const hem=-.1+.1*tri(a*2.1)+.03*sin(a*9);let s=O(smax(b-.05,hem-y,.03),SH);const ho=hy(x+.24,y-.1)-.12-.02*sin(at(x+.24,y-.1)*5);if(z>0)s=SG(s,smax(ho,-(b+.1),.01),.02);d=U(d,s,.008);d=U(d,O(smax(b-.035,y-.0,.03),TR),.008);if(z>0&&y>.0)d=PT(d,ho+.01,GN2,.03);
      let c=smax(ab(hy(x,z*1.04)-(.34+.5*(.6-y)))-.04,Mx(.44-y-.2*ab(x),y-.62),.035);c=smax(c,z>0?.03+.2*(.6-y)-ab(x):-1,.03);d=U(d,O(c,SH2),.012);
      if(z>0){const [u,v]=R2(x-.02,y-.4,.18);const t=smin(poly(u,v,[[-.07,.1],[.07,.1],[.045,.0],[-.045,.0]])-.02,poly(u,v,[[-.045,.0],[.045,.0],[.1,-.34],[.0,-.44],[-.1,-.34]])-.012,.01);d=U(d,O(lay(b,t,.105,.03),TI),.006);d=PT(d,Mx(ab(ab(v+.18)-.05)-.02,t,-(b-.08)),SH2,.01)}return d},
    arm:s=>(x,y,z)=>{let d=O(smin(nub(x,y,z),mitt(x,y,z),.05),GN);const l=s<0?-.12:-.24;d=U(d,O(smax(cap(x,y,z,0,-.01,0,.075,-.24,.02,.2,.195),l-.035*sin(at(x-.05,z)*6)-y,.02),SH),.008);return d},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.18),GN);d=U(d,O(smax(hy(x,z)-.215,-.1-.03*sin(at(x,z)*7)-y,.02),TR),.008);if(s<0){d=U(d,O(smax(ell(x-.01,y+.33,z-.08,.2,.13,.27),-(y+.425),.03),GN),.04);for(const q of[-.12,-.04,.05,.13])d=U(d,O(smax(sph(x-.01-q,y+.36,z-.32+ab(q)*.3,q<-.1?.075:.055),-(y+.425),.02),GN),.02);return d}return shoe(d,x,y,z,{c:SN,so:BO})}}})());

MK('skeleton','Skeleton',(()=>{
  const BO=VIN('#fff3dc',.5),BO2=VIN('#e6cfa8',.45),DK=C('#1b1226',0,.95),RD=FELT('#ff2d46'),RD2=FELT('#b3152e'),WT=FELT('#fff6e6'),YL=VIN('#ffcf2a',.5);
  return (x,y,z)=>{const ax=ab(x);let b=smin(pop(x,y-.06,z,{w:1.0,h:.84,d:.93,p:2.4}),sup(x,y+.55,z-.2,.6,.32,.6,2.8),.1);let h=O(b,BO);
    h=PT(h,Mx(e2(ax-.78,y+.32,.14,.12),-z),BO2,.1);h=toy(h,x,y,z,{x:.36,y:.0,a:.215,b:.275,c:DK});
    if(z>0){const n=smin(e2(ax-.045,y+.33,.045,.075),e2(x,y+.28,.05,.05),.03);h=S(h,O(smax(n,-(D(h)+.08),.02),DK),.02);
      let m=Mx(ab(y+.6-.18*x*x)-.016,ax-.36);for(const k of[0,.1,.2,.3])m=mn(m,Mx(ab(ax-k)-.014,ab(y+.6-.18*x*x)-.075+.05*k));h=PT(h,Mx(m,-z),DK,.012)}
    // red cap, turned around
    if(y>.05){const e=sup(x,y-.3,z,1.04,.8,.99,2.3),a=at(x,z);let t=O(smax(e,.42-y,.04)+gro(a*3/PI+.5,.016,3)*clamp((1.05-y)*4,0,1),RD);if(z>0){const q=e2(x,y-.44,.34,.26);t=S(t,O(smax(q,-(e+.2),.03),RD2),.03);t=U(t,O(smax(ab(e)-.05,Mx(ab(y-.47)-.055,ax-.42),.03),RD2),.01)}
      const yb=y-.44+.1*Mx(0,-z-.9)+.14*x*x;t=U(t,O(smax(ab(yb)-.05,smax(e2(x,z+.62,.8,.95),-(e+.05),.03),.045),RD2),.02);t=U(t,O(sup(x,y-1.1,z,.1,.05,.1,2.2),WT),.01);if(z<0)t=U(t,O(lay(e,poly(x/.22,(y-.74)/.22,STARR)*.22-.015,.04,.025),WT),.004);h=U(h,t,.008)}
    return h}})(),(()=>{
  const BO=VIN('#fff3dc',.5),BK=FELT('#2b2140'),BK2=FELT('#1c1530'),RD=VIN('#ff2d46',.5),WT=VIN('#fff6e6',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),ax=ab(x);let d=O(b,BK);
      for(let k=0;k<4;k++){const w=[.36,.38,.35,.27][k],y0=.44-.125*k,yy=y-y0+.32*x*x*(z>0?1:.2);d=U(d,O(lay(b,Mx(ab(yy)-.038,z>0?ax-w:ax-.4),.045,.035),BO),.006)}
      if(z>0)d=U(d,O(lay(b,rr2(x,y-.27,.045,.24,.04),.05,.035),BO),.02);else for(let k=0;k<5;k++)d=U(d,O(lay(b,rr2(x,y-.46+.12*k,.075,.045,.035),.055,.035),BO),.006);
      if(z>0)d=U(d,O(lay(b,smin(e2(ax-.13,y+.13,.15,.1),e2(x,y+.16,.09,.07),.03),.045,.035),BO),.006);
      return U(d,O(cylY(x,y-.62,z,.11,.09,.04),BO),.02)},
    arm:s=>(x,y,z)=>{let d=O(smax(cap(x,y,z,0,-.01,0,.06,-.16,.02,.18,.185),-.16-y,.03),BK);let b=cap(x,y,z,.03,-.1,0,.09,-.32,.03,.07,.065);b=smin(b,ell(x-.07,y+.2,z-.025,.1,.055,.1),.03);d=U(d,O(b,BO),.008);return U(d,O(mitt(x,y,z,.95),BO),.02)},
    leg:s=>(x,y,z)=>{let d=O(smax(cap(x,y,z,0,.04,0,0,-.05,0,.19,.2),-.08-y,.03),BK);d=U(d,O(cap(x,y,z,0,-.02,0,0,-.26,0,.085,.08),BO),.008);d=U(d,O(ell(x,y+.13,z-.02,.115,.05,.11),BO),.02);const X=x-.01;d=shoe(d,x,y,z,{c:RD,tp:WT,so:WT});return z>.05?U(d,O(smin(cap(X,y,z,-.075,-.16,.2,.075,-.16,.2,.022,.022),cap(X,y,z,-.08,-.215,.27,.08,-.215,.27,.022,.022),.005),WT),.004):d}}})());

MK('vampire','Vampire',(()=>{
  const SK=VIN('#cdb8ff',.45),SK2=VIN('#a98de8',.45),HR=VIN('#1d1430',.7),PK=VIN('#ff7fb8',.42),BT=VIN('#4a3a78',.5),BT2=VIN('#7a63b8',.5),VI=VIN('#8f6fe0',.45);
  const BW=round([[.1,.13],[.26,.2],[.42,.36],[.6,.3],[.7,.08],[.62,-.08],[.52,.02],[.42,-.12],[.32,-.02],[.2,-.14],[.1,-.1]],3);
  const bat=(h,x0,y0,z0)=>{const [x,y]=R2(x0-.42,y0-1.2,-.22),z=z0-.02,ax=ab(x);if(len3(x,y,z)>.8)return h;let c=O(ell(x,y,z,.2,.19,.18),BT);c=U(c,O(smax(ell(ax-.12,y-.2,z,.065,.13,.05),-(y-.05),.02),BT),.02);const W=BW;c=U(c,O(smax(poly(ax,y,W)-.02,ab(z+.02+.12*ax*ax)-.03,.03),BT2),.03);for(const s of[-1,1]){c=bead(c,x-.08*s,y-.02,z-.15,.055);c=U(c,O(cap(x,y,z,.04*s,-.08,.165,.04*s,-.125,.165,.018,.006),WHT),.004)}return U(h,c,.01)};
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);{const [u,v]=R2(ax-.98,y-.12,-.35);let e=ell(u-.1,v-.05,z+.02,.3,.17*(1-clamp(u,0,.4)*1.6),.1);h=U(h,O(e,SK),.04);h=PT(h,ell(u-.12,v-.05,z-.06,.2,.09*(1-clamp(u,0,.4)*1.5),.06),PK,.03)}
    h=blush(h,x,y,z,PK);for(const s of[-1,1])h=PT(h,Mx(e2(x-.37*s,y+.02,.22,.33),-z),SK2,.07);h=toy(h,x,y,z,{y:-.04,lid:[VI,.62,.25]});
    h=grin(h,x,y,z,{y:-.4,w:.22,c:1.0,ln:.024,fg:[[.13,.14,.05]]});h=brw(h,x,y,z,{y:.33,w:.14,r:.045,t:.3,c:HR});h=U(h,O(ell(x,y+.2,z-.95,.075,.065,.06),SK2),.02);
    // slick hair with a peak
    {const m=smin(.6-.36*Math.pow(Mx(0,1-ax/.34),1.3)-y,smax(smin(.78-ax,z-.1,.1),-.42-y,.06),.1);const q=b-.075+.02*Math.pow(ab(sin(x*9)),2)*clamp(z*2.5,0,1);h=U(h,O(smax(q,m,.05),HR),.012)}
    return bat(h,x,y,z)}})(),(()=>{
  const SK=VIN('#cdb8ff',.45),BK=FELT('#211638'),RD=FELT('#e0143a'),RD2=FELT('#a30c2c'),WT=FELT('#fff8f0'),VS=FELT('#7a1fb0'),TR=FELT('#2a2044'),SH=VIN('#1d1430',.8);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),ax=ab(x);let d=O(b,WT);d=PT(d,y-.0,TR,.01);{const g=.05+.55*Mx(0,y-.22);d=U(d,O(smax(smax(b-.045,-.04-y-.2*Mx(0,.12-ax)*(z>0?1:0),.03),z>0?(y>.22?g-ax:-1):-1,.03),VS),.008)}for(const v of[.18,.05])d=btn(d,x,y,z,0,v,.535,.042,TGOLD);
      if(z>0){d=U(d,O(lay(b,hy(x,y-.4)-.1,.11,.04),TGOLD),.006);d=U(d,O(lay(b,hy(x,y-.4)-.06,.135,.04),RD),.004)}
      // cape with a high open collar
      const a=at(x,-z);{const q=hy(x,z)-(.5+.36*Mx(0,.5-y))-.03*sin(a*7)*clamp(.45-y,0,.8);let v=O(smax(smax(ab(q)-.035,Mx(-.3+.03*sin(a*7)-y,y-.56),.03),z+.02,.04),BK);if(PM&&q<0)v=PT(v,-1,RD);d=U(d,v,.012)}
      {const q=(hy(x,z)-(.44+1.52*(y-.46)))*.58,top=1.16-.16*Math.pow(ab(cos(a*1.0)),4);let v=O(smax(smax(ab(q)-.04,Mx(.44-y,y-top),.04),z-.1-.45*(y-.46),.05),BK);if(PM&&q<0)v=PT(v,-1,RD);d=U(d,v,.012)}
      return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z),BK);d=tcuff(d,x,y,z,WT,{r:.15,h:.045,y:.285});return U(d,O(mitt(x,y,z),SK),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z),TR),x,y,z,{c:SH,so:RD2})}})());

RARE('frogpo','Poison Frog','frog',{'#4cc52a':FX(C('#1a4dff',.2,.95),0,.05),'#2c961a':FX(C('#ffe81a',0,.9),0,.35),'#f4ffb4':FX(C('#ff7a12',0,.9),0,.22),'#ff8f80':C('#ff4fb0',0,.7),'#ffcb12':FX(C('#ffffff',.75,.97),0,0,1),'#e09a00':C('#2a1470',.3,.9),'#ff2b3c':FX(C('#ffe81a',0,.9),0,.3),'#c2122a':C('#141032',0,.8),'#fff8ec':C('#141032',0,.9),'#3b3366':FX(C('#b7ff2a',0,.9),0,.4)});

RARE('lionsun','Solar Lion','lion',(()=>{const F1=FX(C('#ff8a05',0,.8),0,.3),F2=FX(C('#ffc414',0,.8),0,.36),R1=FX(C('#f01e05',0,.8),0,.3),R2=FX(C('#ff4a08',0,.8),0,.36);return {'#ffb62a':C('#ffc233',.86,.84),'#ff7410':F1,'#ff9428':F2,'#a83808':R1,'#c24d10':R2,'#fff6e6':C('#fff1c4',.5,.85),'#6b2418':C('#7a1030',0,.9),'#ff7f6a':C('#ff8a3a',.3,.8),'#e3182f':C('#5a0f8c',.2,.9),'#8f0c20':C('#2c0650',0,.8),'#231a2b':C('#ffc233',.86,.84),'#2a2140':FX(C('#ff3a0a',0,.8),0,.5)}})(),{rep:[["h=toy(h,x,y,z,{x:.33,y:.08,a:.15,b:.235})","h=toy(h,x,y,z,{x:.33,y:.08,a:.15,b:.235,st:1})"]]});

RARE('axoga','Galaxy Axolotl','axolotl',{'#ff9dc2':FX(C('#ffffff',0,.95),1),'#ffd3e4':FX(C('#c9b0ff',0,.85),0,.12),'#ff2f86':FX(C('#0a8cff',0,.9),0,.3),'#ff7ab4':FX(C('#2ee6ff',0,.9),0,.3),'#ff5f94':FX(C('#ff62d6',0,.9),.5,.15),'#f0609a':FX(C('#ffe23a',0,.9),0,.8),'#ff9412':FX(C('#ff4fd0',0,.9),0,.35),'#ffe04a':FX(C('#ffffff',0,.9),0,.5),'#fff8ec':FX(C('#ffe23a',0,.9),0,.6)},{rep:[["h=toy(","h=toy("],["{x:.52,y:.06,a:.155,b:.225}","{x:.52,y:.06,a:.155,b:.225,st:1}"]].slice(1),ex:ORBS([[-1.2,1.05,.3,.16],[1.25,.95,.4,.1],[-.35,1.3,.3,.075],[1.5,-.45,.5,.09]],{p:C('#ff9a3c',0,.8),p2:C('#ffe0a0',0,.8),p3:C('#e0552a',0,.8),r:FX(C('#35e6ff',0,.9),0,.38),s:FX(C('#ffe23a',0,.9),0,.45)})});

RARE('skelcr','Crystal Skeleton','skeleton',(()=>{const I=FX(C('#e9ddff',0,1),0,.12,-1),V=FX(C('#c26bff',0,.95),0,.3);return {'#fff3dc':FX(C('#e0a8ff',0,1),0,.05,-1),'#e6cfa8':FX(C('#b45cff',0,1),0,.1,-1),'#ff2d46':FX(C('#ffffff',.8,.97),0,0,1),'#b3152e':C('#2a1470',.4,.9),'#fff6e6':FX(C('#ff8af0',0,.9),0,.4),'#2b2140':C('#1a0f45',.3,.85),'#1c1530':C('#120a30',0,.8)}})());
