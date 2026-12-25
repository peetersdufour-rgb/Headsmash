MK('ghost','Ghost',(()=>{
  const W=VIN('#f7fbff',.45),BL=VIN('#ff9fc4',.42),SH=VIN('#cfe0ff',.45),BW=FELT('#ff3b6b'),BW2=FELT('#b8143f');
  return (x,y,z)=>{const ax=ab(x);let b=sup(x,y-.04,z,.97,.96,.93,2.3);const lf=smin(ell(x+.05,y-1.02,z+.05,.3,.22,.28),cap(x,y,z,-.05,1.05,-.05,.2,1.3,-.1,.14,.05),.1);b=smin(b,lf,.12);let h=O(b,W);h=PT(h,-.4-y,SH,.5);
    h=blush(h,x,y,z,BL,{x:.64,y:.24});h=toy(h,x,y,z,{x:.34,y:.04,b:.28});h=grin(h,x,y,z,{k:'open',y:-.29,w:.17,h:.24,c:.1});
    // a bow
    {const [X,Y]=R2(x-.5,y-.86,-.35),Z=z-.3;if(len3(X,Y,Z)<.6){let w=smin(ell(R2(ab(X)-.17,Y,.18)[0],R2(ab(X)-.17,Y,.18)[1],Z,.18,.135,.1),sph(X,Y,Z-.02,.085),.02);h=U(h,O(w,BW),.012);h=PT(h,Mx(sph(X,Y,Z-.02,.088),-1),BW2,.01)}}
    return h}})(),(()=>{
  const W=VIN('#f7fbff',.45),SH=VIN('#b9d0ff',.45),RD=VIN('#ff3b6b',.55),WT=VIN('#fff8ec',.5),DK=C('#3b3f7a',0,.2);
  return {torso:(x,y,z)=>{const a=at(x,z),r=hy(x,z*1.04),fl=.4+.34*clamp((.62-y)/.9,0,1),w=.035*sin(a*8)*clamp((.35-y)*2,0,1);let q=(r-fl-w)*.93;const hem=-.13+.055*sin(a*8+1.2);let d=smax(q,Mx(hem-y,y-.62),.06);d=smax(d,-(smax(r-fl-w+.07,y-.1,.1)),.03);let v=O(d,mx(SH,W,(y+.3)*1.6));if(PM&&r<fl+w-.05&&y<.1)v=PT(v,-1,DK);return v},
    arm:s=>(x,y,z)=>O(smin(smin(cap(x,y,z,0,-.03,0,.1,-.24,.06,.17,.16),ell(x-.13,y+.34,z-.09,.165,.17,.165),.06),ell(x-.01,y+.3,z-.2,.06,.08,.07),.05),W),
    leg:s=>(x,y,z)=>{const X=x-.01;let d=O(cap(x,y,z,0,-.04,0,0,-.26,0,.1,.11),W);let b=O(smin(sup(X,y+.29,z-.075,.215,.15,.285,2.4),cylY(X,y+.12,z,.18,.13,.05),.07),RD);b=PT(b,sph(X,y+.34,z-.34,.16),WT,.012);d=U(d,b,.006);d=U(d,O(smax(sup(X,y+.35,z-.075,.245,.16,.318,2.4),ab(y+.382)-.043,.025),WT),.005);d=U(d,O(tor(X,y+.0,z,.165,.045),WT),.006);
      if(z>.05)for(const [q,zz] of[[.09,.19],[.17,.225],[.235,.29]])d=U(d,O(cap(x,y,z,-.07,-q,zz,.09,-q,zz,.022,.022),WT),.004);return PT(d,Mx(poly((z-.0)/.075,(y+.16)/.075,STARR)*.075,.1-ab(X)),WT,.01)}}})());

MK('mummy','Mummy',(()=>{
  const WR=FELT('#f4e4bd'),WR2=FELT('#d9bd85'),DK=C('#8d6b9c',0,.35),RD=VIN('#ff3d4a',.9),BU=C('#1aa3d8',.3,.9),BU2=C('#0d6fae',.3,.85);
  const TP1=tube([[.5,.86,-.1,.05],[.78,1.06,-.12,.07],[.98,1.0,-.1,.075],[1.12,.82,-.06,.03]],16,1),TP2=tube([[-.78,-.42,-.3,.05],[-1.02,-.5,-.3,.075],[-1.16,-.72,-.28,.07],[-1.3,-.78,-.26,.03]],16,1);
  const wr=(x,y,z,k)=>{const a=at(x,z);return y*k+.35*sin(a+.6)+.18*sin(a*2+y*3)};
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z),v=wr(x,y,z,5.2);let h=O(b+.02-.034*Math.pow(ab(sin(PI*v)),.55),WR);h=PT(h,ab(fr(v+.5)-.5)-.045,WR2,.05);
    // a gap where the eyes look out
    if(z>0){const m=smax(ab(y+.02+.04*sin(x*2.4))-.325+.05*sin(x*5+1),ax-.86,.1);h=S(h,O(smax(m,-(b+.1),.03),DK),.04)}
    {const e2b=O(b+.075,DK);h=U(h,e2b,.004)}
    h=toy(h,x,y,z,{x:.36,y:-.03,a:.175,b:.25,rg:null});
    // loose ends
    for(const L of[TP1,TP2]){const t=L(x,y,z);h=U(h,O(t[0],WR),.03)}
    // golden scarab with a red sun
    if(z>.3&&y>.3){const u=x,V=y-.66,F=D(h);let s=O(smin(ell(u,V,z-.84,.17,.21,.13),ell(u,V+.2,z-.88,.11,.08,.1),.02),BU);s=PT(s,Mx(ab(u)-.012,V-.08),BU2,.012);s=PT(s,ab(V-.08)-.012,BU2,.012);h=U(h,s,.01);let w=1e9;for(let k=0;k<3;k++){const [p,q]=R2(ab(u)-.12,V+.02-.02*k,.75-.5*k);w=mn(w,ell(p-.17,q,z-.78+.12*ab(u),.2-.01*k,.055,.06))}h=U(h,O(w,TGOLD),.01);h=U(h,O(sph(u,V+.0-.3,z-.78,.1),RD),.01);h=U(h,O(hy(hy(u,V-.3)-.12,z-.76)-.035,TGOLD),.004)}
    return h}})(),(()=>{
  const WR=FELT('#f4e4bd'),WR2=FELT('#d9bd85'),BU=C('#1aa3d8',.3,.9),C2=VIN('#ff3d4a',.8),T3=tube([[-.3,-.05,-.38,.05],[-.42,-.16,-.6,.07],[-.56,-.12,-.76,.065],[-.62,.02,-.86,.03]],14),T4=tube([[.1,-.36,.0,.04],[.28,-.42,-.06,.06],[.36,-.56,-.1,.055],[.46,-.6,-.12,.02]],12);
  const w=(d,v)=>PT(d,ab(fr(v+.5)-.5)-.045,WR2,.05);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z),v=y*6+.5*sin(a+.4)+.2*sin(a*3);let d=w(O(b-.02*Math.pow(ab(sin(PI*v)),.55),WR),v);{const q=hy(x,z*1.05)-(.33+.62*(.6-y));let c=O(smax(ab(q)-.045,Mx(.3-y,y-.62),.04),TGOLD);c=PT(c,ab(y-.46)-.03,BU,.012);c=PT(c,ab(y-.36)-.02,C2,.012);d=U(d,c,.01)}const t=T3(x,y,z);return U(d,O(t[0],WR),.02)},
    arm:s=>(x,y,z)=>{const v=y*7+.5*sin(at(x,z)+1);let d=w(O(smin(nub(x,y,z,.16,.15),mitt(x,y,z),.05)-.014*Math.pow(ab(sin(PI*v)),.55),WR),v);d=U(d,O(hy(hy(x-.05,z-.015)-.165,y+.15)-.04,TGOLD),.01);if(s>0){const t=T4(x,y,z);d=U(d,O(t[0],WR),.02)}return d},
    leg:s=>(x,y,z)=>{const v=y*7+.4*sin(at(x,z)*1+s);return w(O(smax(smin(stub(x,y,z,.18),ell(x-.01,y+.31,z-.08,.215,.16,.28),.05)-.014*Math.pow(ab(sin(PI*v)),.55),-(y+.425),.03),WR),v)}}})());

MK('werewolf','Werewolf',(()=>{
  const FU=VIN('#6f7690',.35),FU2=VIN('#50566f',.35),LT=VIN('#cfd6e6',.4),NO=VIN('#231a2b',.85),PK=VIN('#ff8d86',.42),IN=VIN('#ff9fa6',.4);
  const rot3=(x,y,z)=>{const [u,v]=R2(x,y,-.32);return [u,v,z]};
  const CH=[[.98,-.18,.0,.62],[.93,-.45,.06,.5],[.78,-.68,.1,.42]];
  return (x,y,z)=>{const ax=ab(x);let b=pop(x,y,z,{w:.95,h:.86,d:.9});let q=b;for(const c of CH)q=smin(q,cap(ax,y,z,c[0]*.62,c[1]*.7,c[2],c[0]*1.22,c[1]*1.0-.14,c[2]-.05,.24,.03),.1);
    for(const c of[[0,1.28,.24],[.2,1.18,.16],[.4,1.05,.0]])q=smin(q,cap(ax,y,z,c[0]*.5,.7,c[2]-.12,c[0]*1.25,c[1],c[2]+.05,.2,.03),.08);
    let h=O(q,FU);{let e=ell(...rot3(ax-.62,y-.98,z+.02),.21,.36,.13);h=U(h,O(e,FU),.05);h=PT(h,ell(...rot3(ax-.62,y-.96,z-.1),.12,.24,.09),IN,.02)}
    if(z>0){h=PT(h,smin(e2(ax-.34,y-.0,.24,.3)+.02,e2(x,y+.42,.62,.42),.12)-.03,LT,.03)}
    let m=ell(x,y+.3,z-.88,.36,.23,.32);h=U(h,O(m,LT),.08);h=U(h,O(ell(x,y+.17,z-1.17,.13,.09,.08),NO),.015);h=blush(h,x,y,z,PK,{x:.66,y:.26,a:.1,b:.07});
    h=grin(h,x,y,z,{y:-.42,w:.27,c:.9,ln:.024,fg:[[.17,.15,.055]]});h=PT(h,Mx(ab(x)-.013,y+.24,-.42-y,.9-z),NO,.01);
    h=toy(h,x,y,z,{x:.38,y:.1});return brw(h,x,y,z,{x:.38,y:.45,w:.14,r:.07,t:.3,c:FU2})}})(),(()=>{
  const FU=VIN('#6f7690',.35),LT=VIN('#cfd6e6',.4),RD=FELT('#e0342e'),BK=FELT('#2a2036'),JN=FELT('#2f5fae'),NO=VIN('#231a2b',.7);
  const TA=tube([[0,-.02,-.3,.13],[.16,-.1,-.7,.2],[.5,.08,-.95,.21],[.78,.42,-.9,.05]],18);
  const pl=(d,u,v)=>{d=PT(d,(ab(fr(u)-.5)-.2)*.3,mx(RD,BK,.55),.012);return PT(d,(ab(fr(v)-.5)-.2)*.24,(ab(fr(u)-.5)<.2)?BK:mx(RD,BK,.55),.012)};
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.49,h:.5}),a=at(x,z);let d=O(b,FU);const t=TA(x,y,z);d=U(d,O(t[0],mx(FU,LT,(t[1]-.75)*5)),.06);if(z>0){let q=puffs(x,y,z,[[0,.48,.36,.17],[-.1,.36,.42,.13],[.1,.36,.42,.13],[0,.24,.46,.11]],.05);d=U(d,O(q,LT),.03)}
      const g=.13+.2*Mx(0,y-.2),hem=.0+.1*tri(a*2.3)+.03*sin(a*11);let s=O(smax(smax(b-.055,z>0?g-ab(x):-1,.03),hem-y,.03),RD);d=U(d,pl(s,a*1.9+.25,y*4.2),.008);d=U(d,O(smax(b-.04,y-.0,.03),JN),.008);return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.17,.165),FU);let v=O(smax(cap(x,y,z,0,0,0,.06,-.18,.02,.2,.21),-.13-.05*tri(at(x,z)*1.2)-y,.02),RD);d=U(d,pl(v,at(x,z)*1.4,y*4.2),.008);d=U(d,O(mitt(x,y,z,1.08),FU),.04);for(const q of[-.1,0,.1])d=U(d,O(cap(x-.11-q,y,z,0,-.52,.17,0,-.6,.21,.04,.012),NO),.01);return d},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.19),JN);d=PT(d,y+.13+.05*tri(at(x,z)*1.1),FU,.012);d=U(d,O(smax(ell(x-.01,y+.31,z-.09,.225,.17,.29),-(y+.425),.03),FU),.05);for(const q of[-.12,0,.12])d=U(d,O(cap(x-.01-q,y,z,0,-.36,.33-ab(q)*.35,0,-.4,.4-ab(q)*.35,.04,.012),NO),.012);return d}}})());

MK('yeti','Yeti',(()=>{
  const WH=VIN('#eaf4ff',.35),WH2=VIN('#b5d4ff',.35),FA=VIN('#4aa3ff',.42),FA2=VIN('#2a7fe0',.42),HN=VIN('#ffe9bd',.5),PK=VIN('#ff8fc0',.42),HN2=VIN('#e0b070',.45),HO=tube([[.5,.74,.05,.17],[.68,1.04,.06,.14],[.72,1.32,.02,.045]],14);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{w:.98,h:.9,d:.92});let q=petals(x,y,z,15,.93,.2,.36,.06,.3,.1,.05);q=smin(q,petals(x,y,z,14,.98,.24,.36,-.32,.34,.32,.06),.05);q=smin(q,smin(b,ell(x,y-.02,z+.28,1.02,1.0,.78),.1)+.03*sin(ax*13)*sin(y*9)*clamp(-z*2,0,1),.08);
    let h=O(q,mx(WH2,WH,.55+y*.6));if(z>0){const m=smin(e2(ax-.3,y-.06,.36,.36),e2(x,y+.28,.52,.36),.08);h=U(h,O(lay(b,m,.075,.06),FA),.012)}
    h=blush(h,x,y,z,PK,{x:.55,y:.22,a:.1,b:.07});h=grin(h,x,y,z,{k:'open',y:-.32,w:.28,h:.14,c:.15,fg:null});
    if(z>.3)for(const s of[-1,1]){const u=x-.17*s,v=y+.5,F=b;h=U(h,O(smax(smax(hy(u,(v)*.0)-.065*(1-.6*clamp((v+.05)/.2,0,1)),Mx(-v-.05,v-.16),.04),F-.16,.03),TTH),.008)}
    h=toy(h,x,y,z,{x:.32,y:.06,a:.155,b:.24});h=brw(h,x,y,z,{x:.33,y:.41,w:.15,r:.08,t:.1,c:WH2,h:.09});h=U(h,O(ell(x,y+.13,z-.98,.12,.08,.07),FA2),.02);
    // short horns
    const o=HO(ax,y,z);h=U(h,O(o[0]+gro(o[1]*4,.02,2)*(1-o[1]),mx(HN2,HN,o[1]*2)),.02);return h}})(),(()=>{
  const WH=VIN('#eaf4ff',.35),WH2=VIN('#b5d4ff',.35),FA=VIN('#4aa3ff',.42),FA2=VIN('#2a7fe0',.42),SC=FELT('#ff5f3a'),SC2=FELT('#ffd23a');
  const TL=tube([[-.2,.44,.44,.1],[-.27,.28,.55,.14],[-.28,.0,.585,.14]],12,1.9);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.52,h:.56}),a=at(x,z);let q=1e9;for(let k=0;k<4;k++){const y0=.42-.19*k,n=11,s=2*PI/n,p=k*.5,i0=Math.round((a/s)-p);for(let j=-1;j<=1;j++){const t=(i0+j+p)*s,R=[.4,.47,.5,.44][k];q=smin(q,ell(R2(x*cos(t)-z*sin(t),0,0)[0],y-y0,x*sin(t)+z*cos(t)-R,.16,.17,.13),.03)}}let d=O(smin(b,q,.05),mx(WH2,WH,.6+y*.7));if(z>0)d=U(d,O(lay(b,e2(x,y-.1,.25,.27),.13,.06),FA),.012);
      let s=O(tor(x,y-.56,z*1.03,.38,.12)-.008*sin(a*30),SC);s=PT(s,(ab(fr(a*10/(2*PI))-.5)-.22)*.26,SC2,.012);d=U(d,s,.008);const t=TL(x,y,z);if(t[0]<.2){let c=O(smax(t[0],-.12-y,.03),SC);c=PT(c,(ab(fr(y*4.4+.2)-.5)-.22)*.24,SC2,.012);d=U(d,c,.008)}return d},
    arm:s=>(x,y,z)=>{let q=smin(nub(x,y,z,.2,.2),smin(ell(x-.02,y+.02,z,.22,.17,.21),ell(x-.08,y+.2,z-.02,.23,.16,.22),.04),.04);const a=at(x-.05,z);q=smin(q,cylY(x-.09,y+.24,z-.03,.17,.08,.06)-.05*ab(sin(a*4)),.04);let d=O(q,mx(WH2,WH,.7+y));return U(d,O(mitt(x,y-.0,z,1.12),FA),.012)},
    leg:s=>(x,y,z)=>{const a=at(x,z);let d=O(smin(stub(x,y,z,.21),cylY(x,y+.13,z,.19,.09,.06)-.045*ab(sin(a*4)),.04),mx(WH2,WH,.7+y));d=U(d,O(smax(ell(x-.01,y+.32,z-.1,.235,.15,.3),-(y+.425),.03),FA),.02);for(const q of[-.13,0,.13])d=U(d,O(smax(sph(x-.01-q,y+.35,z-.36+ab(q)*.35,.085),-(y+.425),.02),FA),.02);return d}}})());

MK('cyclops','Cyclops',(()=>{
  const PU=VIN('#9a4fe0',.45),PU2=VIN('#6f2fb0',.45),LT=VIN('#c79bff',.45),HN=VIN('#ffe9bd',.5),HN2=VIN('#e0a25a',.45),PK=VIN('#ff7fb8',.42),W=VIN('#fffdf6',.8),IN=VIN('#ff9fd0',.4);
  const HO=tube([[0,.78,.12,.2],[.0,1.06,.2,.155],[.0,1.36,.14,.04]],14);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{w:1.02,h:.9,d:.93});let h=O(b,PU);for(const s of[[.62,.6,.3,.13],[.78,.42,-.1,.17],[-.7,.55,.1,.15],[-.5,.75,-.3,.13],[.2,.5,-.85,.18],[-.35,.1,-.93,.14]])h=PT(h,len3(x-s[0],y-s[1],z-s[2])-s[3],PU2,.025);
    {const e=ell(ax-1.02,y-.02,z+.02,.2,.17,.11);h=U(h,O(e,PU),.04);h=PT(h,ell(ax-1.05,y-.02,z-.07,.12,.1,.08),IN,.02)}
    if(z>0){const F=D(h),m=e2(x,y-.1,.42,.46);h=U(h,O(smax(F-.02-.12*sq(Mx(0,1-(x*x+(y-.1)*(y-.1))/.2)),m,.03),W),.008);h=toy(h,x,y,z,{only:1,mid:1,x:1e-4,y:.09,a:.27,b:.33});h=U(h,O(smax(F-.17,smax(m-.05,.36+.18*x*x-y,.04),.05),LT),.012)}
    h=blush(h,x,y,z,PK,{x:.66,y:.32});h=grin(h,x,y,z,{k:'open',y:-.45,w:.36,h:.2,c:.35});if(z>.3)for(const q of[[-.17,.075,.1],[.15,.06,.085]]){const u=x-q[0],v=y+.45-.35*q[0]*q[0];h=U(h,O(smax(smax(rr2(u,v+.03,q[1],q[2],.045),D(h)-.0-.02,.03),b-.0,.02),TTH),.006)}
    const o=HO(x,y,z);h=U(h,O(o[0]+gro(o[1]*4,.025,2)*(1-o[1]),mx(HN2,HN,o[1]*2.2)),.03);return h}})(),(()=>{
  const PU=VIN('#9a4fe0',.45),PU2=VIN('#6f2fb0',.45),LT=VIN('#c79bff',.45),OR=FELT('#ff9a24'),OR2=FELT('#6b3517'),HN=VIN('#ffe9bd',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.5,h:.56}),a=at(x,z);let d=O(b,PU);if(z>0)d=PT(d,e2(x,y-.12,.34,.45),LT,.03);
      // one shoulder fur with spots
      const l=.24+.75*x*(z>-.9?1:1),hem=-.2+.07*tri(a*1.9)+.02*sin(a*13);let s=O(smax(smax(b-.06,y-Mx(l,.02)-.06,.04),hem-y,.03),OR);const [p,q,i,j]=tile(a*1.6,y*4.2);s=PT(s,Mx(ab(e2(p,q,.26,.2))-.055,-(.12-ab(p*.7+q))-.2),OR2,.03);d=U(d,s,.01);
      if(z>0)d=U(d,O(smin(cap(x-.34,y-.44,z-.36,-.09,-.03,.0,.09,.05,-.02,.045,.045),sph(x-.34+.1,y-.4,z-.37,.055),.02),HN),.01);return d},
    arm:s=>(x,y,z)=>{let d=U(O(nub(x,y,z,.185,.18),PU),O(mitt(x,y,z,1.1),PU),.05);return U(d,O(smax(ab(hy(x-.085,z-.025)-.17)-.04,ab(y+.26)-.06,.04),OR2),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.2),PU);d=U(d,O(smax(ell(x-.01,y+.32,z-.09,.23,.16,.29),-(y+.425),.03),PU),.05);for(const q of[-.12,0,.12])d=U(d,O(smax(ell(x-.01-q,y+.36,z-.34+ab(q)*.35,.06,.055,.05),-(y+.425),.02),HN),.012);return d}}})());

MK('franken','Frankenstein',(()=>{
  const A=VIN('#86d9b0',.42),B=VIN('#a78fe6',.42),HR=VIN('#2a2140',.45),YL=VIN('#ffe04a',.5),ST=VIN('#3b2a52',.4),CU=C('#e08a4a',.8,.7),GL=FX(C('#59e6ff',0,1),0,.45),PK=VIN('#ff8fa8',.42),SC=VIN('#5fae8a',.42);
  return (x,y,z)=>{const ax=ab(x),b=sup(x,y,z,.96,.93,.88,3.1)*.97,sm=x+.12+.05*sin(y*4);let h=O(b,A);h=PT(h,-sm,B,.012);
    // seam with stitches over the face
    {let m=ab(sm)-.013;const v=y*5.2,k=ab(fr(v)-.5);m=mn(m,Mx((k-.1)*.19,ab(sm)-.075));h=PT(h,m,ST,.012)}
    h=blush(h,x,y,z,PK,{x:.66,y:.3});h=toy(h,x,y,z,{only:1,x:.38,y:-.02,a:.19,b:.29});h=toy(h,x,y,z,{only:-1,x:.42,y:-.05,a:.155,b:.225,lid:[B,.45,-.2]});
    h=grin(h,x,y,z,{y:-.42,w:.24,c:.5,k2:.15,ln:.026});if(z>.3)h=U(h,O(smax(rr2(x-.1,y+.47-.02,.055,.07,.03),b-.035,.03),TTH),.006);h=U(h,O(ell(x,y+.2,z-.88,.09,.07,.07),SC),.02);
    h=brw(h,x,y,z,{y:.36,w:.15,r:.06,t:.05,c:HR,up:-.03});
    // flat hair with a lightning streak
    {const y0=.6+.07*Math.pow(ab(sin(x*7.5+.6)),.8)*(z>0?1:0)-(z<.2?.5*clamp(.2-z,0,.9):0)-.3*Mx(0,ax-.78),q=smax(b-.075,y0-y,.05);let H=O(q,HR);const u=(x-.3)*1.0+.05*z,w=.075+.03*sin(z*9),zz=.1*(tri(z*1.7+.2)-.5);H=PT(H,Mx(ab(u+zz)-w,-(y-.5)),YL,.012);h=U(h,H,.012)}
    // two copper coils that spark
    {const [u,v]=R2(ax-.98,y-.2,-.7);h=U(h,O(cylX(ax-.97,y-.12,z+.02,.17,.06,.04),HR),.01);let q=hy(hy(v,z+.02)-.105,(fr(u*7.5)-.5)/7.5)-.036;q=smax(q,Mx(-u-.02,u-.34),.02);const p=smin(q,cap(u,v,z+.02,0,0,0,.36,0,0,.05,.05),.01);h=U(h,O(p,CU),.008);h=U(h,O(sph(u-.44,v,z+.02,.12),GL),.01)}
    return h}})(),(()=>{
  const A=VIN('#86d9b0',.42),B=VIN('#a78fe6',.42),JK=FELT('#5a3f7a'),JK2=FELT('#3a2852'),SH=FELT('#ff7a3a'),PA=FELT('#ffc93a'),ST=FELT('#fff4e2'),TR=FELT('#3f5fae'),BT=VIN('#2a2140',.6),SO=VIN('#6a5a8a',.4);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,SH);d=PT(d,y-.05,TR,.01);d=coat(d,b,x,y,z,{c:JK,in:JK2,g:.14,gv:.4,gl:.1,h:-.14,f:.2});
      if(z>0){const u=x-.32,v=y-.04,m=rr2(...R2(u,v,.15),.105,.1,.02);d=U(d,O(lay(b,m,.1,.02),PA),.004);d=PT(d,Mx(ab(m+.028)-.009,(ab(fr((u+v)*12)-.5)-.28)*.08,-(b-.07)),JK2,.008);for(const q of[.3,.12])d=btn(d,x,y,z,-.2,q,.51,.05,ST)}
      let c=smax(ab(hy(x,z*1.04)-(.35+.5*(.6-y)))-.045,Mx(.4-y-.3*ab(x),y-.63),.035);c=smax(c,z>0?.08+.5*(.62-y)-ab(x):-1,.03);return U(d,O(c,JK2),.012)},
    arm:s=>(x,y,z)=>{let d=O(cap(x,y,z,.01,-.02,0,.09,-.24,.03,.19,.17),JK);d=tcuff(d,x,y,z,JK2,{r:.15,h:.04,y:.25});d=U(d,O(mitt(x,y+.01,z,1.12),s<0?B:A),.01);return PT(d,Mx(ab(y+.33)-.012,(ab(fr(at(x-.1,z)*3)-.5)-.5)),BT,.01)},
    leg:s=>(x,y,z)=>{let d=shoe(O(stub(x,y,z,.2),TR),x,y,z,{c:BT,cf:BT,so:SO});return U(d,O(smax(sup(x-.01,y+.33,z-.075,.25,.16,.32,2.6),ab(y+.365)-.06,.03),SO),.01)}}})());

MK('slime','Slime',(()=>{
  const G1=FX(C('#4fe01a',0,1),0,.05),G2=FX(C('#b4ff3a',0,1),0,.1),G3=FX(C('#1f9e12',0,1),0,.02),PK=VIN('#ff8fa0',.7),BU=FX(C('#e2ff9a',0,1),0,.14);
  const DR=[[.0,.78,.16,.2],[.62,.55,.14,.26],[1.25,.62,.13,.16],[1.95,.6,.15,.3],[2.7,.62,.13,.18],[3.4,.6,.15,.27],[4.15,.6,.13,.15],[4.9,.6,.15,.29],[5.6,.6,.13,.2]].map(d=>[sin(d[0])*.8,cos(d[0])*.74,d[2],d[3]]);
  const BB=[[.62,.42,.55,.09],[.76,.18,.52,.055],[-.72,.5,.4,.08],[-.6,.66,.42,.05],[.45,.7,.5,.06],[.9,.4,.1,.08],[-.9,.1,.2,.07],[.5,.5,-.72,.1],[-.3,.62,-.68,.08],[.1,.1,-.95,.09]];
  return (x,y,z)=>{const ax=ab(x);let b=smin(pop(x,y,z,{w:.99,h:.86,d:.92,p:2.3}),ell(x-.06,y-.9,z,.36,.26,.34),.2);b=smin(b,cap(x,y,z,-.02,1.0,0,.2,1.28,-.04,.17,.07),.1);
    if(y<0){const a=at(x,z);b=smin(b,smax(hy(x,z*1.08)-.88-.03*sin(a*9),ab(y+.5)-.11,.1),.12);for(const d of DR)b=smin(b,cap(x-d[0],y,z-d[1],0,-.5,0,0,-.62-d[3],0,d[2],d[2]*.82),.07)}
    let h=O(b,mx(G1,G2,(-.25-y)*1.4));h=PT(h,.95-y+.0>0?1:-(y-1.0),G2,.2);
    for(const q of BB){const r=len3(x-q[0],y-q[1],z-q[2])/1;if(r<.3){const t=b+Mx(0,0);h=PT(h,r-q[3]*1.35,BU,.015);h=PT(h,r-q[3]*.95,G1,.03)}}
    h=blush(h,x,y,z,PK);h=grin(h,x,y,z,{k:'open',y:-.3,w:.26,h:.2,c:.5});h=toy(h,x,y,z,{});
    // a coin it swallowed
    {const X=x+.74,Y=y-.62,Z=z-.3;if(len3(X,Y,Z)<.6){const [u,w]=R2(X,Z,-.7);const [u2,v]=R2(u,Y,.35);let c=O(cylZ(u2,v,w,.24,.05,.03),TGOLD);c=U(c,O(hy(hy(u2,v)-.21,ab(w)-.045)-.03,TGOLD),.004);c=U(c,O(smax(poly(u2/.12,v/.12,STARR)*.12-.01,ab(w)-.066,.015),TGOLD),.004);h=U(h,c,.03)}}
    return h}})(),(()=>{
  const G1=FX(C('#4fe01a',0,1),0,.05),G2=FX(C('#b4ff3a',0,1),0,.1);
  return {torso:(x,y,z)=>{const a=at(x,z);let b=smin(bean(x,y,z,{c:.46,h:.54}),smax(hy(x,z)-.54-.04*sin(a*7),ab(y+.12)-.12,.1),.12);for(let i=0;i<7;i++){const t=i*.9+.3;b=smin(b,cap(x-sin(t)*.5,y,z-cos(t)*.47,0,-.12,0,0,-.2-.05*(i%3),0,.1,.075),.06)}return O(b,mx(G1,G2,(.15-y)*1.7))},
    arm:s=>(x,y,z)=>{let b=smin(nub(x,y,z,.18,.15),mitt(x,y,z,1.05),.08);b=smin(b,cap(x-.14,y,z-.02,0,-.5,0,0,-.63,0,.07,.05),.05);return O(b,mx(G1,G2,(-.25-y)*3))},
    leg:s=>(x,y,z)=>{const a=at(x-.01,z-.05);return O(smax(smin(stub(x,y,z,.2),ell(x-.01,y+.38,z-.06,.27+.03*sin(a*5),.13,.32+.03*sin(a*4+1)),.1),-(y+.425),.02),mx(G1,G2,(-.1-y)*3))}}})());

MK('chef','Chef',(()=>{
  const SK=VIN('#ffbd92',.42),BL=VIN('#ff7a5e',.42),WT=FELT('#fffaf0'),WT2=FELT('#e6dccb'),HR=VIN('#2b1a18',.55),YK=VIN('#ffb014',.85),EG=VIN('#ffffff',.8);
  const MU=tube([[0,-.33,.96,.085],[.16,-.4,.97,.12],[.38,-.38,.9,.09],[.56,-.24,.84,.06],[.6,-.08,.84,.045],[.5,-.03,.88,.035]],28);
  const PF=fib(15,p=>p[1]>-.3).map(p=>[p[0]*.56,1.24+p[1]*.3,p[2]*.54,.34]);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=blush(h,x,y,z,BL,{y:.22});if(z<.4)h=U(h,O(smax(smax(b-.05,z-.14,.05),-.35-y,.06)+gro(at(x,z)*3.5,.018,2),HR),.01);
    h=toy(h,x,y,z,{y:.02});h=U(h,O(ell(x,y+.17,z-.96,.13,.11,.11),BL),.02);{const m=MU(ax,y,z);h=U(h,O(m[0],HR),.01)}h=grin(h,x,y,z,{k:'open',y:-.5,w:.13,h:.11,c:.3});h=brw(h,x,y,z,{y:.36,w:.12,r:.05,t:-.12,c:HR,cv:-.4});
    if(y>.2){const e=hy(x,z*1.04);let t=O(smax(ab(e-.78-.04*(y-.4))-.07,ab(y-.66)-.2,.05),WT);t=U(t,O(cylY(x,y-.72,z,.78,.12,.05),WT),.02);let p=puffs(x,y,z,PF,.05);p=smin(p,ell(x,y-1.08,z,.72,.4,.7),.05);p=smin(p,cylY(x,y-.86,z,.69,.14,.06),.06);const a=at(x,z);p+=.018*Math.pow(ab(sin(a*11)),2)*clamp((1.15-y)*3,0,1);t=U(t,O(p,mx(WT2,WT,(y-.8)*4+.4)),.03);t=PT(t,Mx(ab(y-.49)-.016,-(e-.8)),WT2,.012);
      // a fried egg landed on it
      {const X=x-.4,Y=y-1.36,Z=z-.72;if(len3(X,Y,Z)<.6){const [u,w]=R2(X,Z,-.5);const [v,w2]=R2(Y,w,.42);const r=hy(u,v),th=at(u,v),R=.25+.04*sin(th*3+1)+.025*sin(th*5);t=U(t,O(smax(r-R,ab(w2+.6*r*r)-.05,.045),EG),.02);t=U(t,O(ell(u-.02,v-.01,w2-.03,.11,.11,.085),YK),.008)}}
      h=U(h,t,.008)}
    return h}})(),(()=>{
  const SK=VIN('#ffbd92',.42),WT=FELT('#fffaf0'),WT2=FELT('#e6dccb'),RD=FELT('#ff3b30'),BK=VIN('#2b2233',.6),TR=FELT('#4a5a78'),GY=FELT('#33405a');
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.49,h:.56}),a=at(x,z);let d=O(b,TR);let j=O(smax(smin(b-.04,hy(x,z*1.05)-(.55+.2*Mx(0,.1-y)),.05),-.17-y,.04),WT);if(z>0){j=PT(j,ab(x+.24*clamp((y+.2)/.8,0,1)-.27+.0)-.008,WT2,.01);for(const v of[.33,.17,.01])for(const s of[-1,1])j=btn(j,x,y,z,.125*s,v,.52+(v<.2?.035:0),.045,BK)}d=U(d,j,.008);
      let s=O(tor(x,y-.55,z*1.04,.36,.1),RD);if(z>0){for(const q of[-1,1]){const [u,v]=R2(x-.07*q,y-.42,-.5*q);s=U(s,O(ell(u,v,z-.5,.075,.16,.05),RD),.015)}s=U(s,O(sph(x,y-.52,z-.46,.075),RD),.01)}return U(d,s,.01)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.175,.17),WT);d=tcuff(d,x,y,z,WT2,{r:.155,h:.06,y:.27});return U(d,O(mitt(x,y,z),SK),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.19),TR);d=PT(d,(ab(fr(at(x,z)*1.6)-.5)-.2)*.12,GY,.01);return shoe(d,x,y,z,{c:BK,so:WT})}}})());

RARE('mumgol','Golden Pharaoh','mummy',{'#f4e4bd':C('#ffc233',.86,.84),'#d9bd85':C('#c9780f',.86,.75),'#8d6b9c':C('#1c0f3a',0,.7),'#ff3d4a':FX(C('#ff2f86',0,1),0,.4),'#1aa3d8':FX(C('#19c8ff',0,1),0,.35),'#0d6fae':C('#1138b8',.3,.9),TGOLD:C('#fff0b0',.8,.88)},{rep:[["a:.175,b:.25,rg:null}","a:.175,b:.25,c:NE,em:.8,nh:1}"],["DK=C('#8d6b9c',0,.35)","DK=C('#8d6b9c',0,.35),NE=FX(C('#3ff0ff',0,.6),0,.9)"]]});

RARE('wolfmo','Blood Moon Wolf','werewolf',{'#6f7690':C('#2b1626',.1,.75),'#50566f':C('#14090f',.1,.8),'#cfd6e6':C('#5c1024',0,.7),'#231a2b':C('#ff2a2a',.3,.95),'#ff8d86':FX(C('#ff1f3a',0,.8),0,.5),'#ff9fa6':FX(C('#ff1f3a',0,.8),0,.45),'#e0342e':FX(C('#ff2036',0,.8),0,.2),'#2a2036':C('#120610',0,.6),'#2f5fae':C('#241433',0,.6)},{rep:[["h=toy(h,x,y,z,{x:.38,y:.1})","h=toy(h,x,y,z,{x:.38,y:.1,c:NE,em:.5,nh:1})"],["const FU=VIN('#6f7690',.35),FU2=","const NE=FX(C('#ff1c08',0,.6),0,.5),FU=VIN('#6f7690',.35),FU2="]],
  ex:(()=>{const M=FX(C('#ff2a1c',0,.6),0,.24),M2=FX(C('#b00d1e',0,.6),0,.15);return (h,x,y,z)=>{const X=x+1.02,Y=y-1.12,Z=z+.25;if(len3(X,Y,Z)>.6)return h;let m=O(smax(sph(X,Y,Z,.3),-sph(X-.17,Y-.08,Z-.05,.25),.02),M);m=PT(m,len3(X+.2,Y+.08,Z-.15)-.06,M2,.02);m=PT(m,len3(X+.08,Y+.22,Z-.15)-.045,M2,.02);return U(h,m)}})()});

RARE('yetiau','Aurora Yeti','yeti',{'#eaf4ff':FX(C('#ffffff',.25,.9),0,0,1),'#b5d4ff':FX(C('#c8b8ff',.25,.9),0,0,1),'#4aa3ff':C('#24146b',.1,.85),'#2a7fe0':C('#160a45',.1,.85),'#ffe9bd':FX(C('#8ffcff',0,1),0,.3,-1),'#e0b070':FX(C('#3ae0ff',0,1),0,.2,-1),'#ff8fc0':FX(C('#ff4fd0',0,.9),0,.35),'#ff5f3a':FX(C('#20e8ff',0,.9),0,.3),'#ffd23a':FX(C('#ff5fe0',0,.9),0,.3)},{rep:[["h=toy(h,x,y,z,{x:.32,y:.06,a:.155,b:.24})","h=toy(h,x,y,z,{x:.32,y:.06,a:.155,b:.24,st:1,rg:RG,rw:.03})"],["const WH=VIN('#eaf4ff',.35),WH2=VIN('#b5d4ff',.35),FA=VIN('#4aa3ff',.42),FA2=VIN('#2a7fe0',.42),HN=","const RG=FX(C('#5ff0ff',0,.9),0,.6),WH=VIN('#eaf4ff',.35),WH2=VIN('#b5d4ff',.35),FA=VIN('#4aa3ff',.42),FA2=VIN('#2a7fe0',.42),HN="]]});

RARE('slimga','Galaxy Slime','slime',{'#ff8fa0':FX(C('#ff62d6',0,.9),.5,.15)},{rep:[["FX(C('#4fe01a',0,1),0,.05)","FX(C('#ffffff',0,1),1)"],["FX(C('#b4ff3a',0,1),0,.1)","FX(C('#ff62e8',0,1),0,.2)"],["FX(C('#1f9e12',0,1),0,.02)","FX(C('#8f6bff',0,1),1)"],["FX(C('#e2ff9a',0,1),0,.14)","FX(C('#4feaff',0,1),0,.35)"],["h=toy(h,x,y,z,{})","h=toy(h,x,y,z,{st:1})"]],ex:ORBS([[-1.15,1.15,.2,.16],[1.2,.75,.5,.1],[-1.32,.1,.5,.075],[.75,1.3,.1,.085]],{p:C('#ff9a3c',0,.8),p2:C('#ffe0a0',0,.8),p3:C('#e0552a',0,.8),r:FX(C('#35e6ff',0,.9),0,.38),s:FX(C('#ffe23a',0,.9),0,.45)})});
