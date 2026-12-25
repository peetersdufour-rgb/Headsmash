
MK('racer','Race Car Driver',(()=>{
  const SK=VIN('#eda878',.42),BL=VIN('#ff7a5e',.42),BU=VIN('#1f56ff',.85),OR=VIN('#ff7a10',.85),WH=VIN('#fbfcff',.8),BK=VIN('#1d1c38',.6),VS=C('#1c2f9c',.35,1),HR=VIN('#4a2616',.4),PD=VIN('#3b3a5c',.2);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=blush(h,x,y,z,BL,{x:.6,y:.28,a:.1});h=toy(h,x,y,z,{x:.34,y:-.03,b:.26});h=U(h,O(ell(x,y+.22,z-.95,.085,.07,.07),BL),.02);h=grin(h,x,y,z,{y:-.38,w:.18,c:.6,k2:.2,ln:.026});h=brw(h,x,y,z,{x:.35,y:.3,w:.13,r:.055,t:.18,c:HR});
    const H=sup(x,y-.03,z+.03,1.12,1.06,1.08,2.35),op=rr2(x,y+.05,.75,.47,.32);let q=O(z>0?smax(H,-op,.06):H,BU);q=PT(q,ab(ax-.2)-.055,OR,.01);q=PT(q,ax-.15,WH,.01);
    {const a=at(x,z)*24/(2*PI),v=(y+.78)/.13,t=Mx(ab(v)-1);if(t<.3)q=PT(q,-sin(a*PI)*sin(v*PI)*.05+(t>0?t*.13:0),BK,.008),q=PT(q,Mx(sin(a*PI)*sin(v*PI)*-.05*-1,t*.13),WH,.008)}
    if(z>0)q=U(q,O(hy(op,H)-.05,BK),.008);
    // lifted visor
    if(z>-.4&&y>.1){const r=hy(y-.12,z+.03),t=at(y-.12,z+.03),V=smax(smax(ab(H-.075)-.03,rr2(x,(t-.72)*1.05,.82,.24,.16),.03),-z-.1,.02);q=U(q,O(V,VS),.006);q=PT(q,Mx(rr2(...R2(x+.4,(t-.72)*1.05,-.35),.035,.17,.02),-(H-.09)),WHT,.012,.25)}
    q=U(q,O(cylX(ax-1.1,y-.12,z+.03,.17,.07,.05),OR),.008);q=U(q,O(cylX(ax-1.17,y-.12,z+.03,.07,.04,.03),BK),.006);
    // a small spoiler
    if(z<.1&&y>.3){let s=rbox(x,y-1.2-.12*(z+.75),z+.75,.7,.035,.2,.03);s=mn(s,rbox(ax-.7,y-1.18,z+.75,.035,.13,.23,.03));let S2=O(s,OR);S2=U(S2,O(rbox(ax-.36,y-1.05,z+.72,.035,.16,.08,.03),BK),.01);q=U(q,S2,.01)}
    return U(h,q,.006)}})(),(()=>{
  const BU=FELT('#1f56ff'),OR=FELT('#ff7a10'),WH=FELT('#fbfcff'),BK=VIN('#1d1c38',.55),GL=VIN('#fbfcff',.45),SO=VIN('#ff7a10',.6);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.49,h:.54}),a=at(x,z),ax=ab(x);let d=O(b,BU);d=PT(d,-(ab(a)-1.15),OR,.012);d=PT(d,ab(ab(a)-1.15)-.05,WH,.01);{const t=ab(y-.3)-.11,u=a*18/(2*PI),v=(y-.3)/.11;if(t<.1){d=PT(d,t,WH,.008);d=PT(d,Mx(t,-sin(u*PI)*sin(v*PI)*.05),BK,.008)}}
      if(z>0){d=PT(d,Mx(ax-.012,y-.18),BK,.008);const F=b;d=U(d,O(lay(F,poly((x-.2)/.1,(y-.04)/.1,STARR)*.1,.03,.02),TGOLD),.004);d=U(d,O(lay(F,rr2(x+.2,y-.06,.1,.035,.02),.025,.02),OR),.004);d=U(d,O(lay(F,rr2(x+.2,y+.03,.1,.025,.02),.025,.02),WH),.004)}
      d=tbelt(d,b,x,y,z,{y:-.12,h:.05,c:BK,bk:TSILV,bw:.1,bh:.08});return U(d,O(tor(x,y-.55,z*1.03,.37,.085),WH),.01)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.17,.165),BU);d=PT(d,Mx(ab(z-.02+.05*y)-.06,-x),OR,.01);d=tcuff(d,x,y,z,BK,{r:.15,h:.05,y:.27});return U(d,O(mitt(x,y,z,1.05),GL),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.195),BU);d=PT(d,Mx(ab(z)-.055,-x),OR,.01);return shoe(d,x,y,z,{c:GL,cf:BK,so:SO})}}})());

MK('banana','Banana',(()=>{
  const FR=VIN('#fff0bd',.4),FR2=VIN('#f3d48a',.4),YE=VIN('#ffd21a',.5),YE2=VIN('#e8a80a',.5),BR=VIN('#7a4a1c',.4),PK=VIN('#ff8f8a',.42),SG=C('#120e1c',.1,1),FM=VIN('#ff3d8b',.7);
  const PL=tube([[.72,-.8,0,.075],[.95,-.56,0,.07],[1.24,-.52,0,.06],[1.43,-.74,0,.05],[1.45,-.98,0,.04]],20);
  return (x,y,z)=>{const s0=y+.25,X=x+.14-.17*s0*s0*(s0>0?.62:.2),ax=ab(X);let b=sup(X,y-.24,z,.84,1.24,.8,2.25);let h=O(b,FR);h=PT(h,Mx(ab(fr(at(X,z)*6/(2*PI))-.5)*.9-.02,.5-y),FR2,.03);h=PT(h,1.36-y-.05*sin(X*20),BR,.05);
    h=blush(h,X,y,z,PK,{x:.56,y:.22,a:.12});h=toy(h,X,y,z,{x:.32,y:.07});h=grin(h,X,y,z,{k:'open',y:-.22,w:.24,h:.17,c:.5});
    // cool shades pushed up
    if(z>-.3){const F=b,u=ax-.33,v=y-.7+.12*(ax-.33);const m=rr2(u,v,.25,.155,.12);let q=O(lay(F,m-.045,.09,.04),FM);q=U(q,O(lay(F,m,.125,.04),SG),.004);q=PT(q,Mx(rr2(...R2(X+.33*(X<0?1:-1)+.05,v,-.5),.025,.1,.02),.1-F),WHT,.012,.35);q=U(q,O(lay(F,seg2(X,y-.75,-.1,0,.1,0)-.04,.1,.03),FM),.01);h=U(h,q,.006)}else h=U(h,O(lay(b,ab(y-.74)-.045,.06,.03),FM),.006);if(z<=.62)h=U(h,O(lay(b,Mx(ab(y-.73)-.05,z-.62),.07,.03),FM),.006);
    // the peel, folded down like a collar
    {const r=hy(x,z),a=at(x,z),n=5,st=2*PI/n,k=Math.floor(a/st),d=a-(k+.5)*st,t=PL(r,y,0),w=mix(.56,.05,Math.pow(clamp(t[1],0,1),1.25));let p=smax(t[0],ab(d)*mn(r,1.3)-w,.05);let P=O(p,YE);P=PT(P,Mx(ab(d)*r-.018,.12-t[1]),YE2,.02);P=PT(P,.94-t[1],BR,.03);let c=O(smax(b-.055,y+.7-.05*cos(a*n+PI),.05),YE);h=U(h,U(c,P,.05),.01)}
    return h}})(),(()=>{
  const YE=VIN('#ffd21a',.5),YE2=VIN('#e8a80a',.5),BR=VIN('#7a4a1c',.4),TE=VIN('#12c2b0',.55),WH=VIN('#fff8ec',.5),SO=VIN('#fff8ec',.5);
  const CH=tube([[-.3,.5,.26,.034],[-.2,.36,.47,.034],[0,.26,.545,.034],[.2,.36,.47,.034],[.3,.5,.26,.034]],24);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.47,h:.52}),a=at(x,z);let d=O(b-.018*Math.pow(ab(cos(a*2.5)),14),YE);d=PT(d,Mx(ab(fr(a*5/(2*PI)+.5)-.5)*.5-.014,-1),YE2,.02);for(const q of[[-.28,.02,.05],[.33,-.12,.04],[.2,.12,.03]])d=PT(d,Mx(e2(x-q[0],y-q[1],q[2],q[2]*1.3),-z),BR,.015);
      const c=CH(x,y,z);if(c[0]<.1)d=U(d,O(c[0]+.012*ab(sin(c[1]*60)),TGOLD),.004);if(z>0)d=U(d,O(smax(poly(x/.13,(y-.17)/.13,STARR)*.13-.01,ab(z-.56)-.035,.025),TGOLD),.006);return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.16,.15),YE);d=tcuff(d,x,y,z,TE,{r:.14,h:.05,y:.27});return U(d,O(mitt(x,y,z,1.05),WH),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.185),YE),x,y,z,{c:TE,cf:WH,so:SO,tp:WH})}})());

MK('hotdog','Hot Dog',(()=>{
  const SA=VIN('#e24a26',.75),SA2=VIN('#a82a14',.6),BN=VIN('#e89a3c',.4),BN2=VIN('#ffdc9c',.35),YE=VIN('#ffcc0f',.75),PK=VIN('#ff9a6a',.5),GR=VIN('#5fc22e',.55);
  return (x,y,z)=>{const ax=ab(x);let bn=sup(ax-.1,y-.05,z+.2,1.0,1.08,.78,2.5);bn=smax(bn,-cap(x,y,z,0,-1.4,.42,0,1.6,.42,.6,.6),.14);let h=O(bn,BN);h=PT(h,-(z-.18-.3*(ax-.6))-(.0),BN,.02);h=PT(h,Mx(.17-z,-bn-.03,ax-.95),BN2,.06);
    let s=cap(x,y,z,0,-.62,.22,.0,1.06,.12,.62,.58);let S1=O(s,SA);S1=PT(S1,Mx(ab(fr((y+.55*x)*2.1+.1)-.5)*.46-.05,.38-ax,-z-.2),SA2,.05);
    S1=blush(S1,x,y,z,PK,{x:.46,y:.2,a:.1,b:.08});S1=toy(S1,x,y,z,{x:.27,y:.06,a:.155,b:.25});S1=grin(S1,x,y,z,{k:'open',y:-.24,w:.22,h:.16,c:.55,tt:.05});
    // mustard
    if(y>.3){const zz=.3*(tri(y*1.9+.1)*2-1),v=y-.0;const m=smax(ab(x-.27*sin((y-.36)*8.2+(z<0?0:0)))*.62-.075,.42-y,.05);S1=U(S1,O(lay(s,m,.075,.06),YE),.01)}h=U(h,S1,.01);
    return h}})(),(()=>{
  const SA=VIN('#e24a26',.75),WH=FELT('#fffaf0'),RD=FELT('#ff2f3a'),GR=VIN('#5fc22e',.55),GR2=VIN('#3a8f1a',.5),GL=VIN('#fffaf0',.45),SH=VIN('#ff2f3a',.75),YE=VIN('#ffcc0f',.6);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.47,h:.55}),a=at(x,z);let d=O(b,SA);let p=O(smax(b-.045,y-.36-.05*(tri(a*14/(2*PI))*2-1),.02),WH);p=PT(p,(ab(fr(a*14/(2*PI))-.5)-.26)*.24,RD,.01);d=U(d,p,.008);if(z>0){d=U(d,O(smin(ell(ab(x)-.14,y-.5,z-.46,.14,.1,.07),sph(x,y-.5,z-.48,.065),.015),GR),.008);d=PT(d,Mx(ab(ab(x)-.15)-.014,ab(y-.5)-.1,.44-z),GR2,.012)}return d},
    arm:s=>(x,y,z)=>U(O(nub(x,y,z,.16,.145),SA),tcuff(O(mitt(x,y,z,1.06),GL),x,y,z,GL,{r:.14,h:.045,y:.27}),.01),
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.18),SA),x,y,z,{c:SH,cf:GL,so:YE})}})());

MK('pizza','Pizza',(()=>{
  const DO=VIN('#f0b25c',.35),DO2=VIN('#c9782a',.35),CH=VIN('#ffcb30',.6),CH2=VIN('#ffe48a',.55),PE=VIN('#d92f24',.6),PE2=VIN('#a81c1c',.5),GR=VIN('#3fae2f',.5),GR2=VIN('#257a22',.5),OV=VIN('#2a2140',.7),PK=VIN('#ff8a4a',.45);
  const T=round([[-1.12,.66],[0,.78],[1.12,.66],[.2,-1.0],[0,-1.12],[-.2,-1.0]],2),CR=tube([[-1.12,.62,0,.23],[-.6,.8,.0,.27],[0,.87,.0,.25],[.6,.8,0,.28],[1.12,.62,0,.23]],26);
  const DR=[[-.93,.3,.3,.085],[-.72,-.08,.32,.1],[-.42,-.52,.26,.085],[.36,-.6,.3,.09],[.62,-.2,.36,.105],[.88,.22,.26,.085]];
  const PP=[[-.66,.5,.17],[.7,.38,.17],[.2,.56,.13]];
  return (x,y,z)=>{const Z=z-.1*Mx(0,-y-.3)*Mx(0,-y-.3)*2,m=poly(x,y,T);let h=O(smax(m,ab(Z)-.27,.13),DO);h=PT(h,Mx(.0-Z+.1,-m-.3)*0+Z+.15,DO2,.08);
    let c=smax(m-.045,ab(Z-.2)-.16,.09);for(const q of DR)c=smin(c,cap(x,y,Z,q[0],q[1]+.1,.2,q[0],q[1]-q[2],.23,.1,q[3]),.07);let C1=O(c,CH);C1=PT(C1,.72-sin(x*5+1)*sin(y*6),CH2,.12);h=U(h,C1,.012);
    if(z>0){for(const q of PP){const u=x-q[0],v=y-q[1],r=hy(u,v);let p=O(lay(c,r-q[2],.07+.03*clamp((r-q[2]*.5)*6,0,1),.035),PE);p=PT(p,sin(u*31)*sin(v*29)-.55,PE2,.1);h=U(h,p,.006)}
      for(const q of[[.42,.64,.5,1],[-.24,.62,-.6,1]]){const [u,v]=R2(x-q[0],y-q[1],q[2]);let l=O(lay(c,Mx(e2(u,v,.15,.08),hy(u,v+.07)-.17),.1,.03),GR);l=PT(l,ab(v)-.01,GR2,.012);h=U(h,l,.006)}
      for(const q of[[-.7,.16],[.6,-.04],[.06,-.66]])h=U(h,O(smax(ab(hy(x-q[0],y-q[1])-.075)-.035,ab(c-.03)-.04,.03),OV),.005)}
    h=blush(h,x,y,z,PK,{x:.55,y:.14,a:.1,b:.07});h=toy(h,x,y,z,{x:.28,y:.14,a:.155,b:.24});h=grin(h,x,y,z,{k:'open',y:-.22,w:.22,h:.17,c:.5});
    {const t=CR(x,y,z);let q=O(t[0]-.03*sin(t[1]*24)*.6,DO);q=PT(q,.13-(y-.8-.0*x)-.12*sin(x*7+1)*.4,DO2,.09);for(const p of[[-.75,1.02,.12,.12],[.3,1.1,.08,.14],[.88,.92,.14,.1]])q=U(q,O(ell(x-p[0],y-p[1],z-p[2],p[3]*1.25,p[3]*.7,p[3]),DO2),.04);h=U(h,q,.02)}
    return h}})(),(()=>{
  const DO=VIN('#ffcf8c',.4),RD=FELT('#ff2f3a'),RD2=FELT('#ff8f86'),WH=FELT('#fffaf0'),GR=FELT('#2f9e44'),GL=VIN('#ffcf8c',.42),SH=VIN('#2f9e44',.65),SO=VIN('#fffaf0',.5);
  const ck=(d,u,v)=>{const A=ab(fr(u)-.5)<.25,B=ab(fr(v)-.5)<.25;return PT(PT(d,(ab(fr(u)-.5)-.25)*.24,B?RD:RD2,.008),Mx((ab(fr(v)-.5)-.25)*.24,-(ab(fr(u)-.5)-.25)*.24),RD2,.008)};
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.48,h:.55}),a=at(x,z);let d=O(b,GR);d=U(d,ck(O(smax(b-.035,-.12-y,.03),WH),a*13/(2*PI),y*4.2),.006);{const s=O(tor(x,y-.55,z*1.04,.36,.1),GR);d=U(d,s,.01);if(z>0){for(const q of[-1,1]){const [u,v]=R2(x-.07*q,y-.41,-.5*q);d=U(d,O(ell(u,v,z-.5,.075,.17,.05),GR),.015)}d=U(d,O(sph(x,y-.52,z-.46,.075),GR),.01)}}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.155,.14),DO);d=U(d,ck(O(smax(cap(x,y,z,0,0,0,.06,-.16,.02,.19,.195),-.14-y,.03),WH),at(x,z)*5/(2*PI),y*4.2),.008);return U(d,O(mitt(x,y,z,1.04),GL),.03)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.19),GR),x,y,z,{c:SH,so:SO,cf:SO})}})());

MK('donut','Donut',(()=>{
  const DO=VIN('#e0a04e',.35),DO2=VIN('#ffd791',.3),IC=VIN('#ff5fb0',.8),IC2=VIN('#ff9fd2',.8),PK=VIN('#ff3f7a',.6),SP=['#ffe23a','#33c8ff','#ffffff','#7b3dff','#4fe06a'].map(c=>VIN(c,.6));
  return (x,y,z)=>{const Y=y-.02,r=hy(x,Y),a=at(x,Y),f=at(r-.69,z),b=hy(r-.69,z*1.02)-.38;let h=O(b,DO);h=PT(h,ab(z+.06)-.05,DO2,.06);
    const edge=.02+.075*sin(a*7+.6)+.04*sin(a*4);let ic=smax(b-.06,edge-z,.07);let I=O(ic,IC);
    // sprinkles
    if(z>.1&&r>.47&&ab(ic)<.12&&hy(ab(x)-.46,(y-.36)*.72)>.24){const j=Math.round(f/.6),N=12,o=j&1?.5:0,i=Math.round(a*N/(2*PI)-o),k=((i%N)+N)%N,[p,q]=R2((a-(i+o)*2*PI/N)*r+.04*(hs(k,j+9)-.5),(f-j*.6)*.43,hs(k,j)*6.28);if(ab(j)<3)I=U(I,O(lay(ic,seg2(p,q,-.055,0,.055,0)-.034,.035,.03),SP[Math.floor(hs(k+7,j+3)*4.99)]),.004)}
    h=U(h,I,.01);h=blush(h,x,y,z,PK,{x:.76,y:.02,a:.1,b:.07});h=toy(h,x,y,z,{x:.46,y:.36,a:.165,b:.24});
    // the hole is the mouth
    h=U(h,O(smax(r-.4,ab(z+.1)-.05,.03),MTH),.01);h=U(h,O(ell(x,y+.24,z-.02,.2,.17,.17),TNG2),.01);
    // someone took a bite
    {const q=smin(smin(sph(x-.98,y-.72,z,.3),sph(x-.74,y-1.0,z,.28),.02),sph(x-1.2,y-.42,z,.26),.02);h=S(h,O(cylZ(0,0,0,9,9,.1)*0+q,DO2),.03)}
    return h}})(),(()=>{
  const DO=VIN('#e0a04e',.35),IC=VIN('#ff5fb0',.8),WH=VIN('#ffffff',.5),PU=VIN('#7b3dff',.6),SP=['#ffe23a','#33c8ff','#ffffff','#7b3dff','#4fe06a'].map(c=>VIN(c,.6));
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.48,h:.55}),a=at(x,z);let d=O(b,DO);const e=.12+.07*sin(a*6+.5)+.05*sin(a*3),ic=smax(b-.05,e-y,.06);let I=O(ic,IC);if(ab(ic)<.1){const v=(y-.1)/.15,j=Math.round(v),N=13,o=j&1?.5:0,i=Math.round(a*N/(2*PI)-o),k=((i%N)+N)%N,[p,q]=R2((a-(i+o)*2*PI/N)*.5,(v-j)*.15,hs(k,j+20)*6.28);if(j>0)I=U(I,O(lay(ic,seg2(p,q,-.04,0,.04,0)-.027,.03,.025),SP[Math.floor(hs(k+3,j+11)*4.99)]),.004)}return U(d,I,.01)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.165,.15),DO);const a=at(x-.09,z-.03);return U(d,O(smax(mitt(x,y,z,1.08),y+.3+.035*sin(a*5),.05),IC),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.19),DO),x,y,z,{c:PU,cf:WH,so:WH,tp:WH})}})());

MK('taco','Taco',(()=>{
  const SH=VIN('#ffbe3f',.4),SH2=VIN('#e08a22',.4),SH3=VIN('#ffd987',.35),LT=VIN('#5fd035',.5),LT2=VIN('#2f9a24',.45),TM=VIN('#ff3a2a',.75),CH=VIN('#ffe04a',.55),BF=VIN('#8a4a24',.4),PK=VIN('#ff7a4a',.45),LM=VIN('#3fae2f',.6),LM2=VIN('#d9ff8a',.7);
  const TS=[[-.72,.74,.24,.15,.3],[-.2,.9,.3,.14,.9],[.3,.86,.18,.16,.2],[.78,.66,.3,.13,.7],[.05,.98,.0,.15,.5],[-.48,.88,.02,.14,.4],[.56,.86,.02,.14,1]];
  const CS=[[-.95,.6,.28,-.62,.86,.36],[-.5,.72,.4,-.1,.7,.46],[.05,.84,.38,.42,.66,.46],[.5,.9,.1,.92,.66,.3],[-.35,1.02,.05,.05,1.0,.15],[.66,.7,.38,.98,.5,.32]];
  return (x,y,z)=>{const ax=ab(x);const bk=clamp((-z+.05)*5,0,1),m=smax(hy(x*.93,y-.36)-1.2-.03*bk,y-.5-.05*x*x-.018*sin(x*13)-.26*bk*(1-.35*x*x),.07),w=.1+.35*sq(clamp((y+.86)/1.35,0,1));let q=smax(m,(ab(z)-w)*.92,.16);let h=O(q,SH);h=PT(h,sin(x*7+z*3+1)*sin(y*8-z*2)-.68,SH2,.14);h=PT(h,.32-hy(x*.93,y-.36)+.8,SH3,.1);
    // filling
    if(y>.2){const a=x*9+z*7;let l=ell(x,y-.42,z-.02,1.04,.44,.31)-.055*sin(a)*sin(z*13+x*3)-.03*sin(x*23+2);let F1=O(l,mx(LT2,LT,(y-.42)*3.2));let b2=1e9;for(let i=0;i<5;i++)b2=smin(b2,sph(x+.8-.4*i,y-.6-.1*sin(i*2),z-.06-.08*cos(i*3),.18),.05);F1=U(F1,O(b2,BF),.01);
      for(const t of TS){const [u,v]=R2(x-t[0],y-t[1],t[4]),[u2,w2]=R2(u,z-t[2],t[4]);F1=U(F1,O(rbox(u2,v,w2,t[3]*.72,t[3]*.66,t[3]*.72,.05),TM),.008)}for(const c of CS)F1=U(F1,O(cap(x,y,z,...c,.042,.042),CH),.006);h=U(h,F1,.01)}
    h=blush(h,x,y,z,PK,{x:.64,y:.22});h=toy(h,x,y,z,{x:.36,y:.04});h=grin(h,x,y,z,{k:'open',y:-.26,w:.24,h:.18,c:.5});
    // a slice of lime
    {const [u,v]=R2(x-.92,y-.62,-.3),[u2,w2]=R2(u,z-.42,.45),r=hy(u2,v);let l=O(smax(cylZ(u2,v,w2,.32,.055,.03),-v-.02,.03),LM);l=PT(l,Mx(r-.265,-(ab(w2)-.03)),LM2,.012);const t=at(u2,v);l=PT(l,Mx(ab(fr(t*5/PI)-.5)*-1+.44,r-.26)*.2,WHT,.01);h=U(h,l,.01)}
    return h}})(),(()=>{
  const SH=VIN('#ffbe3f',.4),LT=VIN('#5fd035',.5),LT2=VIN('#2f9a24',.45),TM=VIN('#ff3a2a',.75),TE=FELT('#12a8b8'),GL=VIN('#fff6e2',.45),SW=VIN('#ff3a2a',.6),SO=VIN('#fff6e2',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.48,h:.55}),a=at(x,z),r=hy(x,z*1.04);let d=O(b,SH);d=U(d,O(smax(b-.03,y+.0,.03),TE),.008);for(const s of[-1,1])d=U(d,O(smax(b-.04,Mx(ab(x-.24*s-.0)-.05,-.05-y),.025),TE),.006);if(z>0)for(const s of[-1,1])d=btn(d,x,y,z,.24*s,.0,.505,.055,GL);
      const wv=.06*sin(a*9)*clamp((r-.25)*4,0,1);d=U(d,O(smax(ab(y-.52-wv)-.045,r-.62-.03*sin(a*14),.04),mx(LT2,LT,(r-.4)*4)),.012);if(z>0)d=U(d,O(smin(ell(ab(x)-.13,y-.43,z-.54,.12,.09,.06),sph(x,y-.43,z-.56,.06),.015),TM),.008);return d},
    arm:s=>(x,y,z)=>U(O(nub(x,y,z,.16,.145),SH),tcuff(O(mitt(x,y,z,1.05),GL),x,y,z,GL,{r:.14,h:.045,y:.27}),.01),
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.195),TE),x,y,z,{c:SW,cf:GL,so:SO,tp:GL})}})());

MK('sushi','Sushi',(()=>{
  const RI=VIN('#fdfbf4',.5),RI2=VIN('#d9d3c6',.4),SM=VIN('#ff7038',.8),SM2=VIN('#ffd6bf',.7),NO=VIN('#17352b',.55),PK=VIN('#ff8f9a',.42),WA=VIN('#a5dc4a',.45),RD=VIN('#d8202f',.8);
  return (x,y,z)=>{const ax=ab(x),b=sup(x,y+.06,z,1.0,.84,.84,2.9),fa=z>0?clamp((e2(x,y+.08,.72,.42)+.04)*7,0,1):1,aa=at(x,z)*24/(2*PI),vv=y*8.2+.35*sin(aa*1.3),jj=Math.round(vv),ii=Math.round(aa-(jj&1?.5:0)),[p0,q0]=R2(aa-(jj&1?.5:0)-ii,(vv-jj)*.62,(hs((ii+48)%24,jj)-.5)*1.9),g=sq(clamp(1-p0*p0/.25-q0*q0/.062,0,1));let h=O(b-.055*fa*g+.012*fa,RI);h=PT(h,(g-.12)*.12+(1-fa)*.3,RI2,.03);
    h=U(h,O(smax(b-.05,y+.55-.02*sin(at(x,z)*3),.03),NO),.01);h=blush(h,x,y,z,PK,{x:.62,y:.24});h=toy(h,x,y,z,{x:.36,y:-.0});h=grin(h,x,y,z,{y:-.31,w:.16,c:1.1,ln:.026});
    // the salmon
    if(y>-.1){const Y=y-.86+.2*z*z+.1*x*x,s=sup(x,Y,z*.96,1.12,.2,1.02,2.7);let S1=O(s-.02*sin((x*1.0+z*.55)*9),SM);const v=fr((x+.5*z)*1.75+.1*sin(z*5)+.5)-.5;S1=PT(S1,(ab(v)-.085)*.55,SM2,.02);h=U(h,S1,.012)}
    // chopsticks behind
    {let c=O(cap(x,y,z,.3,.8,-.32,1.0,1.75,-.5,.055,.075),RD);c=U(c,O(cap(x,y,z,-.1,.8,-.38,.5,1.86,-.58,.055,.075),RD),.004);const t=(x-.3)*.55+(y-.8)*.8;c=PT(c,Mx(-ab(y-1.55)+.05,ab(y-1.62)-.035),TGOLD,.01);h=U(h,c,.01)}
    // a little wasabi friend
    {const X=x+.4,Y=y-1.14,Z=z-.36;if(len3(X,Y,Z)<.7){let w=ell(X,Y,Z,.27,.22,.25);w=smin(w,cap(X,Y,Z,0,.12,0,.05,.32,-.02,.1,.03),.08)-.012*sin(X*30)*sin(Y*30)*sin(Z*30);let W=O(w,WA);for(const s of[-1,1]){W=bead(W,X-.1*s,Y-.02,Z-.225,.045);W=PT(W,Mx(e2(X-.17*s,Y+.05,.04,.03),-Z),PK,.02)}W=PT(W,Mx(ab(Y+.06-6*X*X)-.01,ab(X)-.045,-Z),MTH,.008);h=U(h,W,.012)}}
    return h}})(),(()=>{
  const RI=VIN('#fdfbf4',.5),BL=FELT('#2456d8'),BL2=FELT('#17388f'),WH=FELT('#fffdf6'),NO=VIN('#17352b',.55),RD=FELT('#e8263a'),WD=VIN('#c98a4a',.4),GL=VIN('#fdfbf4',.45);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z);let d=O(b,RI);d=coat(d,b,x,y,z,{c:BL,in:BL2,g:.1,gv:.36,gl:.24,h:-.2,f:.2,t:WH,tr:.034});const q=Mx(ab(ab(fr(a*9/(2*PI))-.5)*.35-ab(y+.09)-.0)-.022,ab(y+.09)-.075,-(b-.03));d=PT(d,q,WH,.01);d=PT(d,Mx(hy((fr(a*9/(2*PI)+.5)-.5)*.35,y-.22)-.035,-(b-.03),z>0?.16+.36*Mx(0,y-.3)-ab(x):-1),WH,.01);return tbelt(d,b,x,y,z,{y:.04,h:.06,c:NO,bk:RD,bw:.1,bh:.085,rd:1,fl:1})},
    arm:s=>(x,y,z)=>{let d=O(cap(x,y,z,0,-.02,0,.09,-.25,.03,.175,.2),BL);d=PT(d,ab(y+.27)-.035,WH,.01);d=S(d,O(cap(x,y,z,.09,-.27,.03,.12,-.6,.04,.14,.15),BL2),.02);return U(d,O(smin(mitt(x,y,z,1.02),cap(x,y,z,.05,-.15,.02,.1,-.4,.04,.1,.12),.04),GL),.01)},
    leg:s=>(x,y,z)=>{let d=O(smin(stub(x,y,z,.18),smax(ell(x-.01,y+.3,z-.07,.2,.14,.26),-(y+.36),.03),.05),RI);d=U(d,O(smax(sup(x-.01,y+.38,z-.07,.23,.1,.3,2.5),ab(y+.385)-.04,.02),WD),.004);if(z>.0)d=U(d,O(mn(cap(x,y,z,.01,-.2,.2,-.15,-.31,.05,.035,.035),cap(x,y,z,.01,-.2,.2,.17,-.31,.05,.035,.035)),RD),.006);return d}}})());

MK('pine','Pineapple',(()=>{
  const YE=VIN('#ffb814',.55),YE2=VIN('#d9780a',.45),YE3=VIN('#ffdf6a',.6),GR=VIN('#38c24a',.5),GR2=VIN('#0f7a3a',.45),GR3=VIN('#a4f06a',.5),PK=VIN('#ff6a4a',.45),HR=VIN('#7a4312',.4),PL=VIN('#ff3f9a',.6);
  const L1=tube([[.16,.78,0,.15],[.5,1.0,0,.14],[.82,1.02,0,.09],[1.02,.88,0,.03]],16),L2=tube([[.12,.86,0,.16],[.34,1.2,0,.15],[.62,1.4,0,.1],[.86,1.38,0,.03]],16),L3=tube([[.04,.9,0,.17],[.1,1.3,0,.16],[.22,1.62,0,.1],[.4,1.8,0,.03]],16);
  const lf=(x,y,z,L,n,ph)=>{const s=2*PI/n,a=at(x,z)+ph,t=Math.round(a/s)*s-ph,u=x*sin(t)+z*cos(t),w=x*cos(t)-z*sin(t);return L(u,y,w*.86)};
  return (x,y,z)=>{const ax=ab(x),b=sup(x,y,z,.96,.98,.9,2.3),a=at(x,z)*13/(2*PI),v=y*2.25,p=a+v,q=a-v,g=mn(ab(fr(p)-.5),ab(fr(q)-.5)),fa=z>0?clamp((e2(x,y+.08,.7,.44)+.02)*5,0,1):1;let h=O(b+.05*fa*(1-Math.pow(clamp(g*3.2,0,1),.6))-.018*fa,YE);h=PT(h,(g-.075)*.24+(1-fa)*.2,YE2,.03);{const u=fr(p+.5)-.5,w=fr(q+.5)-.5,r=hy(u,w);if(fa>.9)h=U(h,O((b-.075+r*.42)*.7,YE3),.03)}
    h=blush(h,x,y,z,PK,{x:.6,y:.27});h=toy(h,x,y,z,{x:.36,y:-.02});h=grin(h,x,y,z,{y:-.38,w:.22,c:.5,k2:.18,ln:.026});h=brw(h,x,y,z,{x:.37,y:.36,w:.14,r:.06,t:.25,c:HR});
    if(y>.55){let l=1e9,k=0;for(const [L,n,ph]of[[L1,9,0],[L2,7,.4],[L3,5,.1]]){const t=lf(x,y,z,L,n,ph);if(t[0]<l){l=t[0];k=t[1]}}h=U(h,O(l,k<.5?mx(GR2,GR,k*2.2):mx(GR,GR3,(k-.5)*2)),.012)}
    // a pink plaster, because punk
    {const [u,w]=R2(x+.6,y-.36,.6);h=U(h,O(lay(b,mn(rr2(u,w,.15,.05,.04),rr2(u,w,.05,.15,.04)),.04,.02),PL),.004)}
    return h}})(),(()=>{
  const YE=VIN('#ffb814',.55),BK=VIN('#231c38',.75),BK2=VIN('#3a3058',.5),PL=VIN('#ff3f9a',.6),PT1=FELT('#8a2fd0'),RD=FELT('#ff3f9a'),SO=VIN('#fff6e2',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.48,h:.55}),a=at(x,z);let d=O(b,YE);d=PT(d,y+.02,PT1,.01);d=PT(d,Mx(y+.02,(ab(fr(a*9/(2*PI))-.5)-.1)*.3),RD,.01);d=PT(d,Mx(y+.02,(ab(fr(y*5)-.5)-.1)*.2),RD,.01);d=coat(d,b,x,y,z,{c:BK,in:BK2,g:.14,gv:.36,gl:.1,h:-.04,f:.05});
      if(z>0){const F=b-.075;d=U(d,O(lay(b,poly((x-.32)/.1,(y-.16)/.1,STARR)*.1,.115,.03),PL),.004);for(const v of[.34,.22,.1,-.01])d=U(d,O(sph(ab(x)-.2-.36*Mx(0,v-.3),y-v,z-.52+.3*Mx(0,v-.15),.036),TSILV),.003)}
      // spiked collar
      {const r=hy(x,z*1.04);let c=O(tor(x,y-.55,z*1.04,.37,.07),BK);const s=2*PI/11,t=Math.round(a/s)*s,u=x*sin(t)+z*cos(t),w=x*cos(t)-z*sin(t);c=U(c,O(cap(u,y-.55,w,.42,0,0,.6,0,0,.055,.008),TSILV),.004);d=U(d,c,.01)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.16,.15),YE);d=U(d,O(smax(ell(x+.0,y+.02,z,.23,.17,.22),-.12-y,.03),BK),.008);const a=at(x-.09,z-.03),st=2*PI/7,t=Math.round(a/st)*st,X=x-.085,Z=z-.025,u=X*sin(t)+Z*cos(t),w=X*cos(t)-Z*sin(t);d=U(d,O(smax(ab(hy(X,Z)-.15)-.04,ab(y+.27)-.05,.03),BK),.006);d=U(d,O(cap(u,y+.27,w,.17,0,0,.26,0,0,.04,.008),TSILV),.004);return U(d,O(mitt(x,y,z,1.04),YE),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.195),PT1);d=PT(d,(ab(fr(at(x,z)*4/(2*PI))-.5)-.1)*.3,RD,.01);d=PT(d,(ab(fr(y*5)-.5)-.1)*.2,RD,.01);return shoe(d,x,y,z,{c:BK,cf:BK,so:SO})}}})());

RARE('bangol','Golden Banana','banana',{'#ffd21a':C('#ffb814',.84,.86),'#e8a80a':C('#d98a08',.84,.8),'#7a4a1c':C('#ff4f1a',.5,.8),'#fff0bd':C('#fffaf0',.12,.95),'#f3d48a':C('#ffd98a',.4,.9),'#ff8f8a':C('#ffb45a',.1,.8),'#120e1c':FX(C('#8fe9ff',0,1),0,.12,-1),'#ff3d8b':C('#1d1238',.4,.9),'#12c2b0':C('#1d1238',.4,.9),'#fff8ec':C('#1d1238',.4,.9),TGOLD:FX(C('#7ff0ff',0,1),0,.2,-1)},{rep:[["h=toy(h,X,y,z,{x:.32,y:.07})","h=toy(h,X,y,z,{x:.32,y:.07,st:1})"]]});

RARE('donga','Galaxy Donut','donut',{'#ff5fb0':FX(C('#ffffff',0,1),1),'#ff9fd2':FX(C('#c9b0ff',0,1),1),'#e0a04e':C('#5a3fd0',0,.75),'#ffd791':FX(C('#ff7ae8',0,.8),0,.2),'#ff3f7a':FX(C('#ff62d6',0,.9),.5,.2),'#7b3dff':C('#2a1a7a',.2,.9),'#ffffff':FX(C('#7ff3ff',0,.8),0,.35)},{rep:[["h=toy(h,x,y,z,{x:.46,y:.36,a:.165,b:.24})","h=toy(h,x,y,z,{x:.46,y:.36,a:.165,b:.24,st:1})"],["['#ffe23a','#33c8ff','#ffffff','#7b3dff','#4fe06a'].map(c=>VIN(c,.6))","['#ffd21f','#19d8ff','#ff5fe0','#ffd21f','#5fffc0'].map(c=>FX(C(c,0,.8),0,.4))"]],ex:ORBS([[-1.25,.95,.2,.16],[1.35,.35,.3,.1],[-1.3,-.2,.4,.08],[.3,1.35,.1,.09]],{p:C('#ff9a3c',0,.8),p2:C('#ffe0a0',0,.8),p3:C('#e0552a',0,.8),r:FX(C('#35e6ff',0,.9),0,.38),s:FX(C('#ffe23a',0,.9),0,.45)})});

RARE('pizla','Lava Pizza','pizza',{'#f0b25c':C('#2a1820',.1,.7),'#c9782a':FX(C('#ff5a05',0,.6),0,.22),'#ffcb30':FX(C('#6a2a20',0,.7),-1),'#ffe48a':FX(C('#ff7a05',0,.9),0,.24),'#d92f24':FX(C('#ff5a05',0,.9),0,.24),'#a81c1c':FX(C('#ffc21a',0,.9),0,.4),'#3fae2f':FX(C('#ffb01a',0,.9),0,.34),'#257a22':C('#3a1018',.1,.8),'#2a2140':C('#120810',.3,.95),'#ff8a4a':FX(C('#ff2a05',0,.9),0,.25),'#ffcf8c':C('#2a1820',.1,.75),'#ff2f3a':C('#1f0e16',.1,.75),'#ff8f86':FX(C('#ff4a05',0,.7),0,.18),'#fffaf0':FX(C('#ff8a0a',0,.7),0,.24),'#2f9e44':C('#1f0e16',.1,.75)},{rep:[["h=toy(h,x,y,z,{x:.28,y:.14,a:.155,b:.24})","h=toy(h,x,y,z,{x:.28,y:.14,a:.155,b:.24,rg:RG,rw:.035})"],["const DO=VIN('#f0b25c',.35),DO2=","const RG=FX(C('#ff8a05',0,.8),0,.4),DO=VIN('#f0b25c',.35),DO2="]]});

RARE('pincr','Crystal Pineapple','pine',{'#ffb814':FX(C('#ffd0f4',0,1),0,.04,-1),'#d9780a':FX(C('#ff4fd0',0,1),0,.16),'#ffdf6a':FX(C('#fff0ff',0,1),0,.1,-1),'#38c24a':FX(C('#7affea',0,1),0,.1,-1),'#0f7a3a':FX(C('#3a7aff',0,1),0,.06,-1),'#a4f06a':FX(C('#d8fff4',0,1),0,.2,-1),'#ff6a4a':FX(C('#ff4fd0',0,1),0,.22),'#7a4312':C('#5a1f9a',.2,.9),'#ff3f9a':FX(C('#ffe23a',0,.9),0,.35),'#231c38':C('#3a1a8a',.35,.92),'#3a3058':C('#5a2fd0',.2,.9),'#8a2fd0':C('#2a1470',.3,.9)},{rep:[["h=toy(h,x,y,z,{x:.36,y:-.02})","h=toy(h,x,y,z,{x:.36,y:-.02,st:1})"]]});
