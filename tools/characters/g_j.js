
MK('phoenix','Phoenix',(()=>{
  const RD=VIN('#ff3a1c',.45),OR=VIN('#ff8a14',.45),YE=VIN('#ffe04a',.45),F1=FX(C('#ff5208',0,.7),0,.16),F2=FX(C('#ffd21a',0,.7),0,.4),BK=VIN('#ffb81f',.75),BK2=VIN('#e8860c',.6),PK=VIN('#ff7a4a',.42),MA=VIN('#fffaf2',.4),TO=VIN('#d9964a',.4),WD=VIN('#8a5a34',.35);
  const FL=[[[0,.62,.44,.2],[.04,1.02,.52,.17],[.12,1.32,.42,.1],[.05,1.56,.34,.02]],[[0,.66,.12,.27],[-.07,1.22,.1,.21],[.06,1.62,-.05,.12],[-.05,1.93,-.12,.02]],[[-.28,.66,.1,.22],[-.52,1.06,.06,.17],[-.48,1.36,-.06,.1],[-.64,1.58,-.1,.02]],[[.28,.66,.1,.22],[.5,1.08,.04,.17],[.44,1.4,-.08,.1],[.6,1.64,-.12,.02]],[[0,.6,-.34,.28],[.02,1.02,-.54,.2],[-.06,1.32,-.74,.11],[.02,1.5,-.92,.02]],[[-.72,.26,-.16,.2],[-1.02,.56,-.24,.15],[-1.06,.82,-.32,.09],[-1.22,.98,-.34,.02]],[[.72,.26,-.16,.2],[1.02,.56,-.24,.15],[1.06,.82,-.32,.09],[1.22,.98,-.34,.02]]].map(p=>tube(p,12));
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,mx(OR,RD,.5+y*1.1));h=PT(h,Mx(mn(e2(ax-.35,y+.0,.34,.42),e2(x,y+.34,.44,.28)),-z),YE,.05);if(z<.35)h=PT(h,Mx(fea(at(x,z)*2.6,y*3.4),z-.3),OR,.02);h=blush(h,x,y,z,PK,{x:.6,y:.26});h=toy(h,x,y,z,{x:.35,y:.02});
    {const q=y-.3*x*x;let k=O(ell(x,q+.2,z-.96,.22,.1,.27),BK);k=U(k,O(ell(x,q+.32,z-.88,.15,.075,.2),BK2),.01);h=U(h,k,.015)}
    if(y>0){let d=1e9,t=0;for(const f of FL){const q=f(x,y,z);if(q[0]<d)t=q[1];d=d>1e8?q[0]:smin(d,q[0],.07)}h=U(h,O(d,mx(F1,F2,t*1.7-.45)),.05)}
    // a marshmallow over its own fire
    if(x>.2&&y>.5){h=U(h,O(cap(x,y,z,.34,.74,.36,1.02,1.4,.42,.03,.028),WD),.008);const X=x-1.1,Y=y-1.5,Z=z-.44;let m=O(cylY(X,Y,Z,.19,.16,.07),mx(MA,TO,(Y-.02+.05*sin(at(X,Z)*3))*7));for(const s of[-1,1]){m=bead(m,X-.065*s,Y+.01,Z-.185,.034);m=PT(m,Mx(e2(X-.11*s,Y+.055,.024,.016),-Z),PK,.01)}m=PT(m,Mx(ab(Y+.05-4*X*X)-.01,ab(X)-.03,-Z),MTH,.006);h=U(h,m,.01)}
    return h}})(),(()=>{
  const RD=VIN('#ff3a1c',.45),OR=VIN('#ff8a14',.45),YE=VIN('#ffe04a',.45),F1=FX(C('#ff5208',0,.7),0,.16),F2=FX(C('#ffd21a',0,.7),0,.4),BK=VIN('#ffb81f',.75),BL=FX(C('#19c8ff',0,.8),0,.2);
  const TA=[[[0,-.02,-.36,.14],[.12,-.04,-.72,.15],[.46,.16,-.94,.15],[.66,.6,-.9,.03]],[[0,-.06,-.36,.13],[.3,-.16,-.62,.13],[.74,-.06,-.74,.13],[1.02,.3,-.7,.03]],[[0,.06,-.36,.13],[-.1,.1,-.72,.14],[-.02,.4,-.98,.13],[.16,.86,-1.0,.03]]].map(p=>tube(p,14));
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z),r=hy(x,z*1.04);let d=O(b,RD);if(z>0){const m=e2(x,y-.1,.34,.42);d=PT(d,m,YE,.03);d=PT(d,Mx(m+.03,fea(x*6.4,y*6.4)),OR,.02)}d=U(d,O(smax(ab(y-.5+.5*Mx(0,r-.3))-.05,r-.62+.12*(tri(a*8/(2*PI))*2-1),.04),mx(F2,F1,(r-.36)*4)),.02);
      if(z<0){let q=1e9,t=0;for(const f of TA){const k=f(x,y,z);if(k[0]<q)t=k[1];q=q>1e8?k[0]:smin(q,k[0],.03)}let k=O(q,mx(F1,F2,t*1.9-.5));for(const p of[[.56,.32,-.93],[.86,.06,-.74],[.06,.56,-1.0]]){const l=len3(x-p[0],y-p[1],z-p[2]);k=PT(k,l-.15,BL,.03);k=PT(k,l-.085,YE,.02)}d=U(d,k,.03)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.17,.16),RD),q=1e9;for(const p of[[.36,-.36,.0],[.3,-.52,.02],[.16,-.64,.04],[.02,-.62,.05]]){const k=cap(x,y,z,.06,-.18,.02,p[0],p[1],p[2],.13,.045);q=q>1e8?k:smin(q,k,.025)}return U(d,O(q,mx(F2,F1,(hy(x,y)-.36)*-3.6+.2)),.04)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.18),OR);for(const q of[-.13,0,.13])d=U(d,O(smax(cap(x,y,z,.01,-.33,.02,.01+q*1.5,-.35,.36-ab(q)*.6,.08,.075),-(y+.425),.02),BK),.03);return d}}})());

MK('golem','Golem',(()=>{
  const ST=VIN('#b0a797',.3),ST2=VIN('#857c6e',.3),ST3=VIN('#d3cab7',.3),GL=FX(C('#14e6b0',0,.6),0,.42),MO=VIN('#7ccb3a',.35),MO2=VIN('#418f24',.35),PK=VIN('#ff8f7a',.42),BR=VIN('#7a4a2c',.4),BL=VIN('#ff9ecb',.4),BL2=VIN('#ff6fae',.4);
  const K1=[[.12,.95],[.24,.68],[.06,.52],[.2,.3]],K2=[[-1,-.1],[-.8,-.22],[-.72,-.4],[-.52,-.44]],K3=[[.62,.42],[.3,.18],[.4,-.1],[.06,-.34],[.12,-.6]],K4=[[.3,.18],[-.1,.26],[-.4,.08]],TR=tube([[-.04,.74,.0,.17],[.16,1.04,.02,.11],[.0,1.36,.0,.08]],10);
  return (x,y,z)=>{const ax=ab(x);let b=sup(x,y,z,.98,.84,.88,6);b=smax(b,(ax+y)*.707-1.12,.04);b=smax(b,x*.55+y*.5+z*.67-1.24,.03);b=smax(b,-x*.62-y*.45+z*.64-1.26,.03);b=smax(b,-x*.6+y*.62-z*.5-1.24,.03);let h=O(b-.012*n3(x*4,y*4,z*4),ST);h=PT(h,.42-n3(x*2.4+1,y*2.6,z*2.4),ST2,.12);
    h=U(h,O(smax(sup(x,y+.66,z-.13,.76,.2,.82,6),x*.6-y*.5+z*.62-1.24,.03),ST3),.015);h=U(h,O(rbox(ax-.3,y+.43,z-.88,.08,.09,.06,.035),TTH),.008);
    h=blush(h,x,y,z,PK,{x:.7,y:.26,a:.12,b:.08});h=toy(h,x,y,z,{x:.38,y:.03,b:.26});h=brw(h,x,y,z,{x:.4,y:.42,w:.2,r:.095,t:.14,c:ST2});
    if(z>.2)h=S(h,O(Mx(mn(crk(x,y,K1),crk(x,y,K2))-.022,-b-.07),GL),.01);if(x>.3)h=S(h,O(Mx(mn(crk(z,y,K3),crk(z,y,K4))-.024,-b-.07),GL),.01);if(x<-.3)h=S(h,O(Mx(crk(-z,y,K3)-.024,-b-.07),GL),.01);
    // moss and a small cherry tree
    if(y>.1){const a=at(x,z);h=U(h,O(smax(b-.075-.02*sin(x*15)*sin(z*14+1)*sin(y*13),.62+.13*sin(a*4+.6)+.07*sin(a*9)-y,.06),mx(MO2,MO,.6+n3(x*6,y*6,z*6))),.015);h=U(h,O(TR(x,y,z)[0],BR),.05);h=U(h,O(cap(x,y,z,.08,1.1,.02,.34,1.34,.04,.06,.04),BR),.03);
      const p=puffs(x,y,z,[[-.02,1.58,0,.3],[-.32,1.42,.08,.2],[.34,1.46,.02,.23],[.12,1.8,-.04,.2],[.02,1.46,.24,.2],[.0,1.5,-.24,.21]],.05)-.022*sin(x*22+y*6)*sin(y*24)*sin(z*23+x*5);h=U(h,O(p,mx(BL2,BL,.55+n3(x*7,y*7,z*7)*1.2+(y-1.5))),.01);for(const q of[[.42,.79,.5],[-.5,.8,.38],[.62,.72,.1]]){h=U(h,O(ell(x-q[0],y-q[1],z-q[2],.075,.03,.055),BL),.004)}}
    return h}})(),(()=>{
  const ST=VIN('#b0a797',.3),ST2=VIN('#857c6e',.3),ST3=VIN('#d3cab7',.3),GL=FX(C('#14e6b0',0,.6),0,.42),MO=VIN('#7ccb3a',.35),MO2=VIN('#418f24',.35);
  const K=[[.3,.12],[.16,.02],[.2,-.1]];
  return {torso:(x,y,z)=>{const b=smax(sup(x,y-.14,z,.56,.42,.46,6),(ab(x)-y)*.707-.62,.04),a=at(x,z);let d=O(b-.01*n3(x*5,y*5,z*5),ST);d=U(d,O(sup(x,y+.18,z,.44,.12,.38,5),ST2),.01);if(z>0){const q=hy(x,y-.2),v=y-.2;let m=mn(ab(q-.17)-.026,poly(x/.085,v/.12,DIA)*.085);for(const s of[-1,1])m=mn(m,seg2(ab(x),v,.17,s*.0,.36,s*.14)-.022);d=S(d,O(Mx(m,-b-.06),GL),.01)}d=U(d,O(smax(b-.05-.015*sin(x*16)*sin(z*15),.44+.09*sin(a*4)-.35*x-y,.05),mx(MO2,MO,.6+n3(x*6,y*6,z*6))),.015);return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.17,.15),ST2);d=U(d,O(sup(x+.01,y+.02,z,.21,.18,.21,5),ST),.01);const f=smax(sup(x-.12,y+.45,z-.03,.23,.24,.23,5),(x-.12)*.6+(y+.45)*.5+(z-.03)*.62-.3,.03);d=U(d,O(f,ST3),.015);if(z>0)d=S(d,O(Mx(crk(x-.12,y+.45,[[-.2,.1],[-.06,.04],[-.08,-.08],[.08,-.14]])-.02,-f-.05),GL),.008);return d},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.16),ST2);return U(d,O(smax(sup(x-.01,y+.29,z-.06,.22,.16,.26,6),-(y+.425),.02),ST),.015)}}})());

MK('unicorn','Unicorn',(()=>{
  const WH=VIN('#fff6fb',.5),PK=VIN('#ffc2df',.42),PK2=VIN('#ff7ab8',.42),R1=VIN('#ff5c8a',.5),R3=VIN('#ff9f3c',.5),R4=VIN('#ffe04a',.5),R5=VIN('#4fe08a',.5),R6=VIN('#4ab8ff',.5),R7=VIN('#b06aff',.5),DN=VIN('#e6a860',.4),IC=VIN('#ff5fae',.7),SP=VIN('#fff36a',.6),NO=VIN('#d94f8c',.5);
  const CO=[R1,R3,R4,R5,R6,R7],HN=tube([[0,.62,.5,.19],[0,1.08,.62,.13],[0,1.72,.8,.025]],14),ST=CO.map((c,i)=>{const z=.36-.2*i,w=i*.03;return tube([[-.22,.78,z,.13],[.3,1.02-w,z,.18],[.86,.72-w,z-.02,.19],[1.08,.12,z-.04+.02*i,.17],[1.0,-.4-.05*(i%2),z+.02,.13],[1.18,-.6-.05*(i%2),z+.08,.045]],18)}),FR=[tube([[0,.86,.36,.12],[-.3,.86,.66,.14],[-.5,.6,.8,.1],[-.46,.42,.88,.03]],12),tube([[-.1,.9,.2,.12],[-.52,.84,.46,.14],[-.74,.52,.6,.1],[-.72,.32,.72,.03]],12)];
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{w:.96,h:.88,d:.9});let h=O(b,WH);{const e=smin(ell(...R2(ax-.6,y-.98,-.3),z-.0,.17,.3,.1),1e3,.01);h=U(h,O(e,WH),.05);h=PT(h,Mx(ell(...R2(ax-.6,y-.98,-.3),z-.09,.1,.21,.09),-z),PK,.02)}
    h=U(h,O(ell(x,y+.38,z-.66,.52,.34,.38),PK),.05);if(z>.8)h=S(h,O(ell(ax-.22,y+.26,z-1.02,.05,.07,.06),NO),.02);h=blush(h,x,y,z,PK2,{x:.7,y:.14,a:.11,b:.07});h=toy(h,x,y,z,{x:.38,y:.12,b:.26});if(z>.4)h=U(h,O(mn(cap(ax,y,z,.5,.27,.74,.65,.38,.7,.034,.022),cap(ax,y,z,.54,.18,.72,.71,.23,.67,.034,.022)),INK),.004);h=grin(h,x,y,z,{k:'open',y:-.47,w:.17,h:.1,c:.5});
    // mane
    if(x>-.5){let d=1e9,c=WH;for(let i=0;i<6;i++){const q=ST[i](x,y,z)[0];if(q<d){d=q;c=CO[i]}}h=U(h,O(d,c),.012)}if(x<.3&&z>-.1&&y>0){const p=FR[0](x,y,z)[0],q=FR[1](x,y,z)[0];h=U(h,p<q?O(p,R1):O(q,R7),.012)}
    // golden horn with a donut on it
    if(y>.4&&z>0){const c=HN(x,y,z),dy=y-.62,dz=z-.5,w=dy*.965+dz*.262,v=-dy*.262+dz*.965;h=U(h,O(c[0]+.016*sin(w*30-at(x,v)),TGOLD),.02);const W=w-.5,r=hy(x,v);let k=O(hy(r-.235,W)-.115,DN);const a=at(x,v);k=PT(k,-(W-.0+.025*sin(a*7)),IC,.012);const t=[fr(a*13/(2*PI))-.5,(hy(r-.235,W)<.2?at(W,r-.235):0)];k=PT(k,Mx(e2(t[0],fr(t[1]*2.2+Math.floor(a*13/(2*PI))*.37)-.5,.13,.2)*.1,-W+.03),SP,.006);h=U(h,k,.01)}
    return h}})(),(()=>{
  const WH=VIN('#fff6fb',.5),PK=VIN('#ffc2df',.42),VS=FELT('#a78bff'),VS2=FELT('#7a5ae0'),R1=VIN('#ff5c8a',.5),R3=VIN('#ff9f3c',.5),R4=VIN('#ffe04a',.5),R5=VIN('#4fe08a',.5),R6=VIN('#4ab8ff',.5),R7=VIN('#b06aff',.5),ST=FELT('#ffe04a');
  const CO=[R1,R4,R5,R6,R7],TA=CO.map((c,i)=>{const k=i-2;return tube([[k*.03,.0,-.36,.08],[.16+k*.05,.16+k*.03,-.7,.1],[.5+k*.08,.0+k*.07,-.92,.11],[.72+k*.07,-.24+k*.1,-.84,.08],[.96+k*.04,-.2+k*.12,-.8,.03]],14)});
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,WH);if(z>0)d=PT(d,e2(x,y-.1,.3,.36),PK,.04);d=coat(d,b,x,y,z,{c:VS,in:VS2,g:.17,gv:.16,gl:.12,h:-.02,f:.0});if(z>0){const [u,v]=R2(x-.34,y-.24,.15);d=U(d,O(lay(b,poly(u/.11,v/.11,STARR)*.11-.012,.095,.025),ST),.005);d=U(d,O(lay(b,poly((x+.34)/.085,(y-.26)/.085,HEART)*.085-.01,.095,.025),R1),.005)}
      if(z<0){let q=1e9,c=WH;for(let i=0;i<5;i++){const k=TA[i](x,y,z)[0];if(k<q){q=k;c=CO[i]}}d=U(d,O(q,c),.02)}return d},
    arm:s=>(x,y,z)=>{let d=O(smin(nub(x,y,z,.165,.15),cap(x,y,z,.06,-.2,.02,.1,-.42,.04,.15,.17),.03),WH);d=U(d,O(smax(cap(x,y,z,.09,-.4,.04,.115,-.5,.045,.19,.21),y+.38,.03),TGOLD),.01);return d},
    leg:s=>(x,y,z)=>{let d=O(smin(stub(x,y,z,.18),cylY(x,y+.2,z,.19,.07,.06),.04),WH);let f=smax(cap(x,y,z,.0,-.2,.0,.01,-.36,.05,.18,.235),Mx(-(y+.425),y+.24),.03);return U(d,O(f,TGOLD),.01)}}})());

MK('duck','Rubber Duck',(()=>{
  const YE=VIN('#ffd21c',.9),YE2=VIN('#ffbf0a',.9),OR=VIN('#ff7a1a',.8),OR2=VIN('#e85c08',.7),CA=VIN('#46c8ff',.55),CA2=VIN('#fff6fb',.5),FO=VIN('#ffffff',.6),BU=FX(C('#e8f6ff',.12,.97),0,.05,.55),PK=VIN('#ff8a3a',.5);
  const DT=fib(46,p=>p[1]>.12);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,YE);h=blush(h,x,y,z,PK,{x:.66,y:.22});h=toy(h,x,y,z,{x:.39,y:.03});
    {const q=y+.05-.42*x*x;let k=O(smin(ell(x,q+.2,z-.98,.36,.085,.27),ell(x,q+.13,z-.86,.2,.12,.2),.06),OR);k=U(k,O(ell(x,q+.36,z-.92,.27,.07,.22),OR),.01);k=U(k,O(ell(x,q+.27,z-.88,.26,.09,.2),MTH),.004);k=U(k,O(ell(x,q+.32,z-.94,.15,.05,.15),TNG2),.01);if(z>1)k=S(k,O(sph(ax-.08,q+.11,z-1.13,.03),OR2),.01);h=U(h,k,.015)}
    // shower cap with dots and a frill
    if(y>.05){const a=at(x,z),X=x,Y=y-.56,l=len3(X/1.08,Y/.74,(z+.05)/1.04),c=(l-1)*.74+.02*sin(a*11)*clamp(1-Y*2.4,0,1);let k=O(smax(c,.46-y,.06),CA);if(l>.6){let m=1e9;for(const p of DT)m=mn(m,len3(X/1.08/l-p[0],Y/.74/l-p[1],(z+.05)/1.04/l-p[2]));k=PT(k,m-.115,CA2,.012)}const r=hy(x,z*1.03);k=U(k,O(hy(r-1.0-.05*sin(a*17),(y-.46)*.8)-.085,CA2),.015);h=U(h,k,.01);
      // foam and a baby duck
      if(y>.8){h=U(h,O(puffs(x,y,z,[[-.1,1.24,.3,.2],[.2,1.24,.26,.22],[.42,1.16,.06,.18],[-.34,1.2,.08,.19],[.04,1.28,.0,.26],[.0,1.24,-.28,.22],[-.3,1.12,.36,.13],[.44,1.1,.36,.13]],.035),FO),.02);const X=x-.02,Y=y-1.5,Z=z-.04;if(Y>-.3){let m=O(smin(ell(X,Y,Z+.04,.2,.16,.25),cap(X,Y,Z,0,.06,-.2,0,.18,-.34,.09,.03),.05),YE);m=U(m,O(sph(X,Y-.24,Z-.1,.165),YE),.02);m=U(m,O(ell(X,Y-.2,Z-.29,.09,.032,.08),OR),.005);for(const s of[-1,1])m=bead(m,X-.075*s,Y-.28,Z-.235,.036);h=U(h,m,.012)}}}
    // bubbles
    for(const p of[[1.02,.86,.44,.15],[1.2,1.16,.36,.09],[-1.0,.98,.4,.11]])h=U(h,O(sph(x-p[0],y-p[1],z-p[2],p[3]),BU),.004);
    return h}})(),(()=>{
  const YE=VIN('#ffd21c',.9),OR=VIN('#ff7a1a',.8),TW=FELT('#ff8fc8'),TW2=FELT('#fff6fb'),FO=VIN('#ffffff',.6);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.53,h:.52}),a=at(x,z);let d=O(smin(b,cap(x,y,z,0,.02,-.34,0,.3,-.72,.24,.06),.12),YE);let t=smax(smax(b-.075,-(b+.03),.03),Mx(y-.14-.12*x,-.3-y),.04)+.008*sin(x*60)*sin(y*60);let T=O(t,TW);T=PT(T,ab(y+.17)-.045,TW2,.01);T=PT(T,ab(y+.06)-.018,TW2,.01);d=U(d,T,.012);if(z>0){d=U(d,O(smax(ell(...R2(x-.24,y+.06,.2),z-.52,.11,.25,.05),-.34-y,.03),TW),.01)}return d},
    arm:s=>(x,y,z)=>{let d=O(smin(nub(x,y,z,.16,.15),smin(ell(...R2(x-.12,y+.36,.35),z-.02,.15,.27,.13),cap(x,y,z,.16,-.5,.02,.34,-.46,.02,.08,.04),.05),.05),YE);return d},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.17),YE);let f=smax(smin(smin(ell(x-.01,y+.36,z-.12,.19,.1,.24),cap(x,y,z,.01,-.36,.1,.2,-.38,.34,.08,.05),.06),smin(cap(x,y,z,.01,-.36,.1,-.18,-.38,.34,.08,.05),cap(x,y,z,.01,-.36,.1,.01,-.38,.42,.08,.05),.08),.08),-(y+.425),.02);return U(d,O(f,OR),.02)}}})());

MK('cone','Traffic Cone',(()=>{
  const OR=VIN('#ff6a12',.5),WH=VIN('#fbfbff',.6),BS=VIN('#2b2b3a',.5),PK=VIN('#ff3426',.42),LI=FX(C('#ffc81a',0,.95),0,.5),TR=VIN('#221f2b',.35),BA=VIN('#ffd0a0',.4),BA2=VIN('#fff0dc',.4);
  return (x0,y,z)=>{const e=Mx(0,y-.45),x=x0-.2*e*e,ax=ab(x),a=at(x,z),b=cone(x,y,z,-.72,1.26,.92,.25,.1);let h=O(b,OR);h=PT(h,ab(y-.64)-.13,WH,.01);h=PT(h,ab(y-1.04)-.075,WH,.01);
    {const w=(a-1.32-.28*y)*.62;h=PT(h,Mx(ab(w)-.16,(ab(fr(y*5.2+ab(w)*5)-.5)-.25)*.18),TR,.012)}
    h=blush(h,x,y,z,PK,{x:.52,y:.28,a:.12,b:.08});h=toy(h,x,y,z,{x:.31,y:.04,a:.155,b:.245});h=grin(h,x,y,z,{k:'open',y:-.36,w:.24,h:.16,c:.55,fg:[[-.1,.07,.05,1]]});h=brw(h,x,y,z,{x:.31,y:.4,w:.13,r:.05,t:.2,c:TR,up:.02});
    if(z>0&&y>0){const [u,v]=R2(x+.2,y-.93,-.5);let m=O(lay(b,rr2(u,v,.2,.075,.07),.045,.025),BA);m=PT(m,rr2(u,v,.075,.07,.02),BA2,.006);h=U(h,m,.004)}
    h=U(h,O(smax(rr2(x,z,.99,.99,.26),ab(y+.78)-.1,.06),BS),.015);for(const s of[-1,1])for(const t of[-1,1])h=U(h,O(smax(sph(x-.78*s,y+.69,z-.78*t,.09),-9,.01),TSILV),.004);
    // the lamp
    if(y>1){h=U(h,O(cylY(x,y-1.3,z,.29,.06,.04),BS),.01);let l=O(smax(ell(x,y-1.36,z,.225,.32,.225),1.34-y,.02),LI);l=PT(l,ab(sin(a*5))*.09-.02,FX(C('#ff9a0a',0,.95),0,.4),.01);h=U(h,l,.006);h=U(h,O(sph(x,y-1.69,z,.05),BS),.02)}
    return h}})(),(()=>{
  const AS=VIN('#45475c',.25),AS2=VIN('#5d6078',.25),YE=VIN('#ffd21a',.5),WH=VIN('#fbfbff',.5),OR=VIN('#ff6a12',.5),BS=VIN('#2b2b3a',.5),LM=FX(C('#d2ff2a',0,.6),0,.14);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z);let d=O(b-.004*sin(x*50)*sin(y*47)*sin(z*52),AS);d=PT(d,.5-sin(x*37+y*5)*sin(y*41)*sin(z*39+x*7),AS2,.04);d=PT(d,Mx(ab(x)-.045,(ab(fr(y*3.1+.2)-.5)-.29)*.32),YE,.008);d=PT(d,ab(ab(x)-.34)-.022,WH,.008);d=PT(d,Mx(ab(y+.14)-.1,(ab(fr(a*9/(2*PI))-.5)-.27)*.34),WH,.01);return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.165,.15),OR);d=PT(d,ab(y+.16)-.045,WH,.008);d=tcuff(d,x,y,z,LM,{r:.15,h:.055,y:.28});return U(d,O(mitt(x,y,z,1.04),BS),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.19),OR);d=PT(d,ab(y+.17)-.035,WH,.008);return shoe(d,x,y,z,{c:BS,cf:LM,so:OR,tp:WH})}}})());

MK('snowman','Snowman',(()=>{
  const SN=VIN('#f8fbff',.4),SN2=VIN('#c8ddfa',.4),CR=VIN('#ff8a1f',.5),CR2=VIN('#ffbe6a',.45),CO=VIN('#2a2633',.5),HT=FELT('#30285a'),HT2=FELT('#211a40'),RD=FELT('#ff3a44'),FU=FELT('#ff5f7a'),TW=VIN('#7a4a2c',.35),LF=VIN('#3fae3f',.5),BE=VIN('#ff2430',.92),PK=VIN('#ffa3c0',.42);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z)-.014*n3(x*3.4,y*3.2,z*3.4);let h=O(b,mx(SN2,SN,.95+y*.9));h=blush(h,x,y,z,PK,{x:.64,y:.24});h=toy(h,x,y,z,{y:.05});
    if(z>0)for(let i=-2;i<3;i++)h=U(h,O(lay(b,e2(x-i*.15,y+.5-.026*i*i,.052,.046),.05,.04),CO),.005);
    if(z>.6){const t=clamp((z-.8)/.72,0,1.1),r=hy(x,y+.18+.06*t);let c=O(smax(r-mix(.15,.075,t),z-1.46,.03)+gro(z*8+sin(at(x,y+.18))*.3,.009,3),CR);c=S(c,O(mn(sph(x-.05,y+.12,z-1.5,.085),sph(x+.055,y+.24,z-1.5,.08)),CR2),.008);h=U(h,c,.012)}
    // earmuffs
    h=U(h,O(hy(hy(x,y+.02)-1.0,z)-.045,TSILV),.006);h=U(h,O(ell(ax-1.02,y+.02,z,.17,.28,.28)-.018*sin(y*23+x*7)*sin(z*24)*sin(x*22+z*9),FU),.02);
    // a small top hat with holly, tilted
    if(y>.3){const [u,v]=R2(x-.12,y-.8,-.17),r=hy(u,z+.02);let q=O(smax(r-.7,ab(v-.05*r*r)-.05,.045),HT);q=U(q,O(smax(r-.45-.05*(v-.35),Mx(-v,v-.66),.05),HT),.04);q=PT(q,Mx(ab(v-.14)-.075,-(.5-r)-.2),RD,.008);for(const s of[[-.13,.35],[.1,-.5]]){const [m,n]=R2(u+.12-s[0]*.8,v-.17,s[1]*2.2);q=U(q,O(smax(e2(m,n,.16,.085)-.016*sin(m*40),ab(z-.45+m*m)-.03,.02),LF),.005)}for(const p of[[-.1,.2],[-.17,.12],[-.05,.11]])q=U(q,O(sph(u-p[0],v-p[1],z-.5,.055),BE),.004);
      q=U(q,O(smax(ell(u,v-.66,z+.02,.44,.09,.44),-.02-(v-.64)+.03*sin(at(u,z)*5),.03),SN),.01);q=U(q,O(puffs(u,v,z,[[.52,.1,.2,.09],[.6,.1,.02,.08],[-.5,.1,.3,.08]],.05),SN),.02);h=U(h,q,.01)}
    return h}})(),(()=>{
  const SN=VIN('#f8fbff',.4),SN2=VIN('#c8ddfa',.4),CO=VIN('#2a2633',.5),RD=FELT('#ff3a44'),WH=FELT('#fff8ec'),TW=VIN('#7a4a2c',.35),BO=VIN('#2f86ff',.55),SO=VIN('#fff8ec',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.55,h:.55})-.01*n3(x*4,y*4,z*4),a=at(x,z);let d=O(b,mx(SN2,SN,.9+y));if(z>0)for(const q of[.18,-.06])d=U(d,O(lay(b,e2(x,y-q,.062,.062),.05,.04),CO),.006);const str=v=>ab(fr(v)-.5)-.25;let c=O(tor(x,y-.54-.03*sin(a+.6),z*1.03,.37,.115)-.008*sin(a*40),RD);c=PT(c,str(a*8/(2*PI))*.24,WH,.012);d=U(d,c,.012);if(z>0){const [u,v]=R2(x-.27,y-.24,.18);let e=O(smax(rr2(u,v,.12,.25,.05),ab(z-.53+.35*(u*u)+.18*ab(v))-.045,.03),RD);e=PT(e,str(v*5.2+.2)*.18,WH,.012);e=S(e,O(Mx(ab(fr(u*22)-.5)/22-.008,v+.17),WH),.004);d=U(d,e,.01)}return d},
    arm:s=>(x,y,z)=>{let d=O(mn(cap(x,y,z,-.04,.04,0,.1,-.4,.04,.065,.05),cap(x,y,z,.05,-.16,.02,.24,-.1,.03,.034,.022)),TW);d=U(d,O(mitt(x,y,z,1.12),RD),.01);return tcuff(d,x,y,z,WH,{r:.13,h:.05,y:.3})},
    leg:s=>(x,y,z)=>shoe(O(smin(stub(x,y,z,.19),ell(x,y+.12,z,.24,.16,.24),.05),SN),x,y,z,{c:BO,cf:WH,so:SO})}})());

MK('ginger','Gingerbread Man',(()=>{
  const CK=VIN('#c8752e',.3),CK2=VIN('#a4561a',.3),CR=VIN('#eab06a',.28),IC=VIN('#fffaf4',.6),PNK=VIN('#ff6fae',.6),GM=VIN('#2fd45c',.8),SU=VIN('#e6ffe9',.7);
  return (x,y,z)=>{const ax=ab(x),o=(Math.pow(Math.pow(ax/.98,2.6)+Math.pow(ab(y)/.9,2.6),1/2.6)-1)*.9,b=smax(o,ab(z)-.47,.22)-.008*n3(x*6,y*6,z*6);let h=O(b,mx(CK,CK2,(o+.16)*4));h=PT(h,.55-sin(x*17+y*3)*sin(y*15)*sin(z*13+x*4),CK2,.12);
    if(z>0){h=U(h,O(lay(b,ab(o+.17+.022*sin(at(x,y)*17))-.032,.06,.035),IC),.004);for(const s of[-1,1]){const u=x-.63*s,v=y+.3,r=hy(u,v);h=U(h,O(lay(b,r-.125,.05,.03),PNK),.006);h=PT(h,Mx(ab(fr(r*11-at(v,u)/(2*PI))-.5)*.09-.018,r-.105),IC,.006)}}
    h=toy(h,x,y,z,{x:.35,y:.06});h=grin(h,x,y,z,{k:'open',y:-.32,w:.26,h:.17,c:.55});h=brw(h,x,y,z,{x:.36,y:.42,w:.12,r:.045,t:-.08,c:IC,cv:.45,h:.07});
    // somebody took a bite
    h=S(h,O(mn(hy(x-.84,y-.68)-.2,hy(x-.58,y-.9)-.17,hy(x-1.0,y-.4)-.16),CR),.012);
    // gumdrop hat
    if(y>.4){const X=x+.16,Y=y-.8,s=sin(x*43+y*7)*sin(y*41)*sin(z*39+x*9);let g=O(smax(smax(ell(X,Y-.1,z,.42,.6,.4),-Y,.08),0*Y-9,.01)-.012*Mx(0,s),GM);g=PT(g,.42-s,SU,.03);h=U(h,g,.01)}
    return h}})(),(()=>{
  const CK=VIN('#c8752e',.3),CK2=VIN('#a4561a',.3),IC=VIN('#fffaf4',.6),PNK=VIN('#ff3f6a',.75),GM=VIN('#2fd45c',.85),YE=VIN('#ffd21f',.85);
  return {torso:(x,y,z)=>{const b=smax(bean(x,y,z,{c:.52,h:.54}),ab(z)-.35,.13);let d=O(b,mx(CK,CK2,(ab(x)-.34)*4));if(z>0){d=U(d,O(lay(b,ab(y+.1-.055*sin(x*15))-.032,.05,.032),IC),.005);for(const q of[[.34,GM],[.13,YE]])d=U(d,O(smax(ell(x,y-q[0],z-.35,.085,.085,.1),-9,.01),q[1]),.006);
      for(const s of[-1,1])d=U(d,O(ell(...R2(x-.2*s,y-.53,.35*s),z-.4,.18,.12,.09)-.01*sin(x*30),PNK),.01);d=U(d,O(sph(x,y-.52,z-.45,.085),PNK),.008)}return d},
    arm:s=>(x,y,z)=>{let d=O(smin(nub(x,y,z,.17,.17),mitt(x,y,z,1.1),.05),CK);d=PT(d,y+.5,CK2,.1);return U(d,O(hy(hy(x-.085,z-.03)-.178,y+.3-.028*sin(at(x-.085,z-.03)*6))-.032,IC),.004)},
    leg:s=>(x,y,z)=>{let d=O(smax(smin(stub(x,y,z,.2),ell(x-.01,y+.28,z-.05,.23,.2,.25),.06),-(y+.425),.04),CK);return U(d,O(hy(hy(x-.008,(z-.035)*.94)-.222,y+.2-.026*sin(at(x,z)*7))-.032,IC),.004)}}})());

MK('teddy','Teddy Bear',(()=>{
  const BR=VIN('#b8763a',.2),BR2=VIN('#8f5726',.2),LT=VIN('#f2d0a0',.2),NS=VIN('#3a2018',.9),TH=VIN('#54290f',.4),BU=VIN('#2f8fff',.75),BU2=VIN('#1552b8',.75),ST=VIN('#fffaf0',.2),PC=FELT('#ff5f52'),PC2=FELT('#ffe9c2'),PK=VIN('#ff8f7a',.3);
  const fz=(x,y,z)=>.012*sin(x*31+2.5*sin(y*11))*sin(y*29+2*sin(z*9))*sin(z*30+2*sin(x*10));
  return (x,y,z)=>{const ax=ab(x),b0=pop(x,y,z,{w:.99,h:.87,d:.9}),n=fz(x,y,z),b=b0-n;let h=O(smin(b,ell(ax-.76,y-.7,z+.04,.34,.34,.2)-n,.05),BR);{const eo=ell(ax-.76,y-.7,z+.04,.34,.34,.2)-n-b+.02,pm=Mx(hy(x-.88,y-.88)-.24,-(z-.02),eo);h=PT(h,Mx(hy(ax-.77,y-.71)-.2,-(z-.06),eo),LT,.02);h=PT(h,pm,PC,.012);h=PT(h,Mx(pm,(ab(fr(x*8)-.5)-.12)*.12),PC2,.008);h=PT(h,Mx(pm,(ab(fr(y*8)-.5)-.12)*.12),PC2,.008)}
    h=U(h,O(ell(x,y+.34,z-.7,.44,.3,.32)-n,LT),.04);h=blush(h,x,y,z,PK,{x:.72,y:.2});h=toy(h,x,y,z,{only:1,x:.37,y:.1,b:.26});
    // the button eye
    if(z>.2){const u=x+.38,v=y-.1,r=hy(u,v);let k=O(lay(b0,r-.2,.085,.03),BU);k=U(k,O(lay(b0,ab(r-.17)-.03,.12,.025),BU2),.01);k=S(k,O(Mx(hy(ab(u)-.06,ab(v)-.06)-.028,-(b0-.05)),BU2),.005);k=U(k,O(lay(b0,mn(seg2(u,v,-.06,-.06,.06,.06),seg2(u,v,-.06,.06,.06,-.06))-.02,.115,.018),TH),.003);h=U(h,k,.006)}
    if(z>.5){h=U(h,O(ell(x,y+.17,z-1.0,.14,.095,.09),NS),.01);h=PT(h,Mx(ab(x)-.013,ab(y+.33)-.07),TH,.006)}h=grin(h,x,y,z,{y:-.42,w:.19,c:.7,ln:.024});
    // seam down the forehead
    if(z>0&&y>.1){h=DG(h,gro(x*.5+.0,.0,2));h=PT(h,Mx(ab(x)-.014,.18-y),TH,.006);h=PT(h,Mx(ab(x)-.07,(ab(fr(y*6.4)-.5)-.09)*.16,.2-y),TH,.006)}
    // stuffing
    if(y>.4&&x>0){h=PT(h,ab(ell(...R2(x-.4,y-.8,-.2),z-.34,.24,.18,.28))-.016,TH,.008);h=U(h,O(puffs(x,y,z,[[.34,.82,.38,.13],[.46,.9,.3,.12],[.3,.95,.26,.11],[.44,.78,.48,.09],[.52,.8,.2,.09],[.38,1.02,.34,.08]],.03),ST),.015);}
    return h}})(),(()=>{
  const BR=VIN('#b8763a',.2),BR2=VIN('#8f5726',.2),LT=VIN('#f2d0a0',.2),TH=VIN('#54290f',.4),PC=FELT('#ff5f52'),PC2=FELT('#ffe9c2'),BW=FELT('#2f8fff'),BW2=FELT('#fff8ec');
  const fz=(x,y,z)=>.01*sin(x*31+2.5*sin(y*11))*sin(y*29+2*sin(z*9))*sin(z*30+2*sin(x*10));
  return {torso:(x,y,z)=>{const b0=bean(x,y,z,{c:.52,h:.54}),b=b0-fz(x,y,z);let d=O(b,BR);if(z>0){d=PT(d,e2(x,y-.08,.36,.38),LT,.03);const u=(x-.17)/.17,v=(y-.02)/.17,m=poly(u,v,HEART)*.17;let k=O(lay(b0,m,.05,.02),PC);k=PT(k,Mx(ab(m+.03)-.009,(ab(fr(at(u,v)*3)-.5)-.28)*.06),PC2,.005);d=U(d,k,.005);d=PT(d,Mx(ab(x+.12)-.011,ab(y-.1)-.18),TH,.005);d=PT(d,Mx(ab(x+.12)-.05,(ab(fr(y*9)-.5)-.1)*.11,ab(y-.1)-.18),TH,.005);
        let w=1e9;for(const s of[-1,1])w=mn(w,ell(...R2(x-.21*s,y-.52,.3*s),z-.42,.2,.145,.11)-.01*sin(x*26));let W=O(w,BW);W=PT(W,hy(fr(x*7)-.5,fr(y*7+.5*Math.floor(x*7))-.5)*.14-.034,BW2,.008);W=U(W,O(ell(x,y-.52,z-.5,.085,.1,.08),BW),.008);d=U(d,W,.012)}d=U(d,O(sph(x,y-.1,z+.58,.15)-fz(x,y,z),BR),.03);return d},
    arm:s=>(x,y,z)=>{const n=fz(x,y,z);let d=O(smin(nub(x,y,z,.175,.17),mitt(x,y,z,1.12),.05)-n,BR);d=PT(d,ab(y+.29)-.012,TH,.006);return PT(d,Mx(ab(y+.29)-.045,(ab(fr(at(x-.08,z-.03)*2.4)-.5)-.1)*.3),TH,.006)},
    leg:s=>(x,y,z)=>{const n=fz(x,y,z);let d=O(smax(smin(stub(x,y,z,.2),ell(x-.01,y+.28,z-.08,.23,.18,.29),.05)-n,-(y+.425),.03),BR);return PT(d,Mx(e2(x-.01,y+.27,.13,.1),-(z-.2)),LT,.02)}}})());

RARE('phofr','Frostfire Phoenix','phoenix',{'#ff3a1c':C('#1a2fd8',.05,.75),'#ff8a14':C('#2f8dff',.05,.75),'#ffe04a':C('#d6f6ff',0,.75),'#ff5208':C('#0a5cff',0,.9),'#ffd21a':C('#7aecff',0,.95),'#ffb81f':C('#dfe9ff',.7,.9),'#e8860c':C('#8fb0e0',.7,.85),'#ff7a4a':FX(C('#ff6ad8',0,.7),0,.15),'#fffaf2':C('#ffe0f6',0,.6),'#d9964a':C('#ff8ad0',0,.6),'#19c8ff':C('#ff4fd0',0,.9)},{rep:[["h=toy(h,x,y,z,{x:.35,y:.02})","h=toy(h,x,y,z,{x:.35,y:.02,st:1})"]]});

RARE('unigal','Galaxy Unicorn','unicorn',{'#fff6fb':FX(C('#ffffff',0,.92),1),'#ffc2df':C('#8a5cff',0,.75),'#ff7ab8':FX(C('#ff6ad8',0,.8),0,.25),'#ff5c8a':FX(C('#ff2fd0',0,.9),0,.2),'#ff9f3c':FX(C('#ff7ae8',0,.9),0,.2),'#ffe04a':FX(C('#ffe23a',0,.9),0,.25),'#4fe08a':FX(C('#3ff5e0',0,.9),0,.2),'#4ab8ff':FX(C('#2fb0ff',0,.9),0,.2),'#b06aff':FX(C('#a04dff',0,.9),0,.2),'#e6a860':C('#2a1a7a',.1,.85),'#ff5fae':FX(C('#19e8ff',0,.9),0,.25),'#fff36a':C('#ffffff',0,.9),'#d94f8c':C('#2a1470',0,.6),'#a78bff':C('#1a1040',.15,.85),'#7a5ae0':C('#0f0a2a',.15,.85),TGOLD:C('#e4f0ff',.75,.95)},{rep:[["h=toy(h,x,y,z,{x:.38,y:.12,b:.26})","h=toy(h,x,y,z,{x:.38,y:.12,b:.26,st:1})"]],ex:ORBS([[-1.2,.62,.5,.15],[-1.02,1.3,.3,.085],[1.42,.98,.3,.09],[-1.3,.05,.45,.07]],{p:C('#ff9a3c',0,.8),p2:C('#ffe0a0',0,.8),p3:C('#e0552a',0,.8),r:FX(C('#35e6ff',0,.9),0,.38),s:FX(C('#ffe23a',0,.9),0,.45)})});

RARE('ducgo','Golden Duck','duck',{'#ffd21c':FX(C('#ffc531',.78,.84),0,.05),'#ffbf0a':C('#e08a08',.9,.85),'#ff7a1a':C('#ff1f4f',.15,.96),'#e85c08':C('#8a0a2a',.1,.9),'#46c8ff':C('#4a1fc0',.12,.88),'#fff6fb':C('#ffe2a0',.75,.9),'#ffffff':FX(C('#ffffff',.15,.96),0,0,.6),'#e8f6ff':FX(C('#ffffff',.2,.98),0,0,1),'#ff8a3a':C('#ff6a4a',.4,.8),'#ff8fc8':C('#4a1fc0',.05,.6)},{rep:[["h=toy(h,x,y,z,{x:.39,y:.03})","h=toy(h,x,y,z,{x:.39,y:.03,st:1})"]]});

RARE('tednm','Nightmare Teddy','teddy',{'#b8763a':C('#33265a',0,.35),'#8f5726':C('#1a1230',0,.35),'#f2d0a0':C('#6a56a8',0,.35),'#3a2018':C('#0a0614',0,.95),'#54290f':FX(C('#ff2f7a',0,.8),0,.32),'#2f8fff':FX(C('#ff1838',0,.95),0,.3),'#1552b8':C('#6a0820',0,.9),'#fffaf0':FX(C('#c04dff',0,.6),0,.2),'#ff5f52':C('#a01848',0,.4),'#ffe9c2':FX(C('#ff7ac0',0,.6),0,.2),'#ff8f7a':FX(C('#ff2f7a',0,.7),0,.18),'#fff8ec':C('#1a0a20',0,.5)},{rep:[["h=toy(h,x,y,z,{only:1,x:.37,y:.1,b:.26})","h=toy(h,x,y,z,{only:1,x:.37,y:.1,b:.26,c:NE,em:.34})"],["const BR=VIN('#b8763a',.2),BR2=VIN('#8f5726',.2),LT=VIN('#f2d0a0',.2),NS=","const NE=C('#ff0a2a',0,.95),BR=VIN('#b8763a',.2),BR2=VIN('#8f5726',.2),LT=VIN('#f2d0a0',.2),NS="]]});
