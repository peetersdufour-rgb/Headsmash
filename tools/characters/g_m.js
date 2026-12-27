MK('philo','The Philosopher',(()=>{
  const SK=VIN('#ffb980',.42),BL=VIN('#ff7f5e',.42),HR=VIN('#8a4f28',.62),HR2=VIN('#54290f',.6),GL=C('#ffbf2e',.82,.8),GL2=C('#d98708',.82,.78);
  const HL=LOCK([[[-.34,.9,.35,.05,.13],[.05,.84,.68,.12,.19],[.44,.6,.8,.12,.16],[.76,.32,.7,.1,.03]],[[-.42,.88,.4,.05,.12],[-.1,.72,.8,.1,.17],[.22,.54,.9,.1,.13],[.5,.42,.86,.09,.03]],[[-.3,.95,.2,.05,.15],[.2,.93,.42,.13,.2],[.66,.62,.5,.13,.18],[.95,.2,.42,.14,.04]],
    [[-.36,.9,.3,.05,.13],[-.62,.72,.52,.1,.17],[-.8,.5,.5,.09,.12],[-.86,.28,.48,.08,.03]],[[-.3,.92,.1,.05,.14],[-.75,.72,.2,.12,.19],[-1,.45,.2,.12,.14],[-1.05,.2,.26,.18,.03]],[[-.2,1,.1,.04,.15],[.0,1,.2,.16,.19],[.24,1,.24,.22,.13],[.44,1,.3,.3,.03]],[[-.3,1,-.1,.04,.15],[-.55,.95,.05,.18,.17],[-.85,.8,.12,.26,.1],[-1,.8,.12,.34,.02]],
    ...SHAG(96,p=>p[2]<.28&&p[1]<.9&&p[1]>-.12&&!(p[2]>.05&&p[1]<.2),(p,i)=>({l:.42,r:.17,up:.1+.07*hs(i,3),tw:(p[0]>0?-1:1)*.35+.5*(hs(i,1)-.5),cv:.4*(hs(i,2)-.5),tip:.02}))],.015);
  const LV=[];for(const s of[-1,1]){const W=[];for(let i=0;i<=11;i++){const t=i/11,a=.5+t*2.35;W.push(HDS([sin(a)*s,.66-.3*t+.1*sin(t*3),cos(a)],.26))}for(let i=0;i<11;i++){const a=W[i],b=W[i+1],d=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],l=len3(...d),n=[a[0],a[1]*.5,a[2]],nl=len3(...n);for(const q of[-1,1]){const D1=[d[0]/l+n[0]/nl*.12,d[1]/l+q*.8,d[2]/l+n[2]/nl*.12],c=[a[0]+D1[0]*.1,a[1]+D1[1]*.12,a[2]+D1[2]*.1];LV.push(LEAF(c,D1,n,.19,.1,.045))}}}
  return (x,y,z)=>{const b=pop(x,y,z);let h=O(b,SK);h=U(h,O(smax(b-.13,hairm(x,y,z,{y:.56,c:.2,z:-.05,b:-.2}),.08),mx(HR2,HR,.4)),.012);const t=HL(x,y,z);h=U(h,O(t[0],mx(HR2,HR,.35+.9*t[1])),.012);
    if(ab(x)>.8)h=U(h,O(smax(ell(ab(x)-.93,y+.14,z-.02,.12,.17,.13),-ell(ab(x)-1.0,y+.14,z-.07,.05,.09,.08),.03),SK),.03);
    h=blush(h,x,y,z,BL,{x:.6,y:.27});h=toy(h,x,y,z,{x:.35,y:-.06,a:.155,b:.245});h=U(h,O(ell(x,y+.24,z-.93,.075,.06,.06),SK),.03);
    h=brw(h,x,y,z,{only:-1,x:.39,y:.36,w:.14,r:.05,t:.3,c:HR2,cv:-.35});h=brw(h,x,y,z,{only:1,x:.35,y:.25,w:.15,r:.052,t:.14,c:HR2,cv:-.1});h=grin(h,x,y,z,{x:.06,y:-.46,w:.17,c:.7,k2:-.28,ln:.026});
    if(y>-.1)h=LEAVES(h,x,y,z,LV,GL,GL2);return h}})(),(()=>{
  const SK=VIN('#ffb980',.42),RD=FELT('#9c1029'),RD2=FELT('#7a0a20'),CM=FELT('#fff0cf'),CM2=FELT('#e6c78e'),GL=C('#f0a81e',.55,.6),LE=VIN('#7a4422',.5),LE2=VIN('#54290f',.5),BK=VIN('#5a2f1a',.5),BK2=VIN('#8a4a26',.5),PG=FELT('#fff3d0'),LT=FX(C('#fff0b0',0,.4),0,.22);
  const EL=[.12,-.24,.22],HD=[-.1,.24,.8],EB=[.13,-.25,.12],HB=[.24,-.3,.44];
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z),r=hy(x,z*1.04);let q=smax(smin(b,smax((r-.47-.16*clamp(.2-y,0,.6)-.016*sin(a*11)*clamp((.1-y)*3,0,1))*.94,y-.2,.08),.06),-.24-y,.03);let d=O(q,CM);d=PT(d,Mx(ab(y+.13)-.075,-9),CM2,.01);d=PT(d,KEY(a*14/(2*PI),(y+.13)/.1)*.02,GL,.008);if(z>0)d=PT(d,(ab(x*.9+(y-.35)*.3+.0)-.008),CM2,.02);
      d=tbelt(d,b,x,y,z,{y:.03,h:.06,c:LE});if(z>0){d=U(d,O(smax(rr2(x-.06,y-.03,.055,.08,.03),ab(b-.05)-.045,.02),LE2),.005);d=U(d,O(smax(rr2(x-.1-.1*(.0-y),y+.13,.035,.13,.025),ab(z-.565-.1*(0-y))-.03,.02),LE),.005)}
      d=coat(d,b,x,y,z,{c:RD,in:RD2,t:GL,tr:.03,g:.2,gv:.3,gl:.35,h:-.31,f:.34,w:1.04,p:(d,B,a,g)=>{const ax=ab(x),m=ax-g-.12;if(z>0){const v=y*5,s=fr(v)-.5;d=PT(d,Mx(mn(ab(hy(m*5,s)-.3)*.2-.012,hy(m,s*.2)-.022),-(B+.04)),GL,.008)}const u=a*20/(2*PI);return PT(d,Mx(mn(ab(hy((fr(u)-.5)*.16,y+.2)-.045)-.011,hy((fr(u)-.5)*.16,y+.2)-.018),-(B+.04),z>0?g+.14-ax:-1),GL,.008)}});
      d=U(d,O(tor(x,y-.5+.12*z,z*1.02,.42,.115)-.012*sin(a*9+y*8),RD),.03);if(z>0){d=U(d,O(smax(hy(x-.2,y-.36)-.115,ab(z-.51)-.05,.04),GL),.006);d=PT(d,ab(hy(x-.2,y-.36)-.075)-.01,LE2,.008);d=U(d,O(ell(x-.2,y-.36,z-.56,.055,.055,.03),C('#ff9a1f',.2,.95)),.004)}return d},
    arm:s=>(x,y,z)=>{const E=s<0?EL:EB,H=s<0?HD:HB;let d=O(bend(x,y,z,E,H,.13,.115),SK);{const W=E.map((v,i)=>mix(v,H[i],.42));let q=smin(cap(x,y,z,0,-.02,0,E[0],E[1],E[2],.18,.2),cap(x,y,z,...E,...W,.2,.215),.05);const n=[H[0]-E[0],H[1]-E[1],H[2]-E[2]],l=len3(...n),t=((x-W[0])*n[0]+(y-W[1])*n[1]+(z-W[2])*n[2])/l;q=smax(q,t-.05,.03);const near=len3(x-W[0],y-W[1],z-W[2])<.34;let S1=O(q,RD);if(near)S1=PT(S1,-t-.005,GL,.01);d=U(d,S1,.008)}
      if(s<0){let q=smin(ball(x,y,z,HD,.98),cap(x,y,z,HD[0]-.03,HD[1]+.08,HD[2]+.05,HD[0]-.17,HD[1]+.18,HD[2]+.04,.07,.064),.03);q=smin(q,cap(x,y,z,HD[0]-.06,HD[1]+.07,HD[2]+.1,HD[0]+.08,HD[1]+.1,HD[2]+.13,.062,.056),.025);for(const f of[-.03,-.12])q=smin(q,cap(x,y,z,HD[0]+.06,HD[1]+f,HD[2]+.12,HD[0]-.08,HD[1]+f,HD[2]+.15,.055,.055),.015);return U(d,O(q,SK),.02)}
      d=U(d,O(smin(ball(x,y,z,HB,.98),cap(x,y,z,HB[0]-.1,HB[1]+.02,HB[2]+.08,HB[0]-.2,HB[1]+.1,HB[2]+.12,.07,.06),.03),SK),.02);
      // three books and an open one on top
      const X0=x-.34,Z0=z-.47;for(let i=0;i<3;i++){const [X,Z]=R2(X0,Z0,[.12,-.1,.2][i]),Y=y+.12-i*.135,w=.29-.012*i;if(ab(Y)>.4)continue;let k=O(smax(rr2(X,Z,w,.21,.03),ab(Y)-.06,.02),[BK,BK2,BK][i]);k=U(S(k,O(smax(rr2(X+.05,Z+.06,w,.21,.01),ab(Y)-.034,.004),PG),.006),O(smax(rr2(X+.01,Z+.01,w-.03,.185,.02),ab(Y)-.036,.006),PG),.002);k=PT(k,Mx(ab(ab(X)-.17)-.016,.1-Z),GL,.006);d=U(d,k,.004)}
      {const [X,Z]=R2(X0,Z0,-.05),Y=y-.31,cv=.09*sq(clamp(ab(X)/.3,0,1))-.12*X*X*1.5;let k=O(smax(rr2(X,Z,.3,.205,.02),ab(Y-cv+.03)-.022,.012),BK);k=U(k,O(smax(rr2(X,Z,.275,.185,.015),ab(Y-cv-.02)-.035,.012),PG),.003);k=PT(k,Mx(ab(fr(Z*16)-.5)*.0625-.012,Mx(ab(ab(X)-.14)-.09,Mx(ab(Z)-.14,cv+.03-Y))),BK2,.005);d=U(d,k,.004)}return d},
    leg:s=>(x,y,z)=>sandal(x,y,z,SK,LE,LE2)}})());

MK('thewiz','The Wizard',(()=>{
  const SK=VIN('#ffb980',.42),BL=VIN('#ff7f5e',.42),HR=VIN('#6a3a1e',.62),HR2=VIN('#3c1d0d',.6),HT=FELT('#20257a'),HT2=FELT('#12154a'),GL=C('#ffb929',.75,.75),ST=C('#ffc83a',.45,.75);
  const HL=LOCK([[[.05,.8,.62,.03,.15],[-.1,.5,.92,.07,.16],[-.28,.3,.98,.07,.1],[-.42,.2,.95,.07,.02]],[[.2,.8,.6,.03,.15],[.12,.5,.95,.07,.16],[.02,.34,1,.07,.1],[-.1,.26,1,.07,.02]],[[.3,.8,.6,.03,.14],[.4,.5,.86,.07,.17],[.42,.33,.92,.07,.11],[.32,.22,.98,.06,.02]],[[-.4,.75,.5,.03,.14],[-.62,.45,.7,.07,.16],[-.74,.3,.64,.07,.12],[-.78,.12,.6,.06,.02]],[[.45,.7,.5,.03,.14],[.72,.4,.62,.07,.16],[.82,.24,.54,.07,.12],[.84,.04,.5,.06,.02]],
    ...SHAG(96,p=>p[2]<.35&&p[1]<.55&&p[1]>-.08&&!(p[2]>.12&&p[1]<.2),(p,i)=>({l:.4,r:.165,up:.1+.05*hs(i,3),tw:.5*(hs(i,1)-.5),cv:.7*(hs(i,2)-.5),tip:.02}))],.015);
  const CR=tube([[0,.42,-.02,.93],[-.02,.82,-.05,.7],[.03,1.24,-.1,.49],[.2,1.62,-.13,.32],[.56,1.86,-.12,.2],[.9,1.74,-.06,.12],[1.02,1.46,-.0,.05]],36);
  const SR=[[-.34,.82,.17,.25],[.34,.98,.15,-.2],[-.1,1.28,.13,.1],[.62,1.75,.075,.4],[.05,.7,.06,.1],[.62,.72,.08,.3],[-.62,.72,.07,0]];
  return (x,y,z)=>{const b=pop(x,y,z);let h=O(b,SK);h=U(h,O(smax(smax(b-.12,hairm(x,y,z,{y:.45,c:.2,z:.0,b:-.16}),.08),y-.44,.03),mx(HR2,HR,.4)),.012);const t=HL(x,y,z);h=U(h,O(smax(t[0],y-.46,.03),mx(HR2,HR,.35+.9*t[1])),.012);if(ab(x)>.8)h=U(h,O(ell(ab(x)-.92,y+.16,z-.05,.11,.15,.12),SK),.03);
    h=blush(h,x,y,z,BL,{x:.6,y:.29});h=toy(h,x,y,z,{x:.35,y:-.1,a:.155,b:.245});h=U(h,O(ell(x,y+.28,z-.92,.075,.06,.06),SK),.03);h=brw(h,x,y,z,{x:.36,y:.24,w:.12,r:.045,t:.06,c:HR2,cv:-.4});h=grin(h,x,y,z,{y:-.47,w:.19,c:.75,ln:.026});
    if(y>.1){const r=hy(x,z),a=at(x,z),bY=y-.5-.07*sin(a*2+.6)+.1*Mx(0,r-.8);let q=O(smax(r-1.3,ab(bY)-.045,.045),HT);q=PT(q,bY+.0,HT2,.02);q=U(q,O(hy(r-1.28,bY)-.055,GL),.006);const c=CR(x,y,z);let C1=O(smax(c[0]+.012*sin(y*13+x*4)*clamp((y-.9)*2,0,1),.48-y,.04),HT);C1=PT(C1,Mx(ab(y-.6)-.02,-(c[0]+.1)),GL,.012);const g=z<0?.6:0;for(const s of SR){const X=z<0?-x+.1:x,[u,v]=R2(X-s[0],y-s[1],s[3]);C1=U(C1,O(smax(poly(u/s[2],v/s[2],STARR)*s[2],c[0]-.022,.015),ST),.004)}
      q=U(q,C1,.05);const B=r-1.38;for(let i=0;i<9;i++){const A=i*2*PI/9+.35,[u,v]=[r*(a-A-2*PI*Math.round((a-A)/(2*PI))),r-1.1];if(ab(u)<.2)q=PT(q,Mx(poly(u/.075,v/.075,STARR)*.075,-(bY-.02)),ST,.01)}h=U(h,q,.01)}
    return h}})(),(()=>{
  const SK=VIN('#ffb980',.42),RB=FELT('#20257a'),RB2=FELT('#12154a'),BK=FELT('#23222e'),GL=C('#ffb929',.7,.7),RP=C('#f0ac3a',.3,.5),ST=C('#ffc83a',.45,.75),SH=VIN('#54290f',.5),SH2=VIN('#7a4422',.5),WD=C('#c9801e',.6,.7),WD2=C('#8a4a10',.5,.65),OR=FX(C('#ff9a12',0,.98),0,.42);
  const SS=[];for(let i=0;i<40;i++)SS.push([(hs(i,5)-.5)*2*PI,-.24+hs(i,6)*.62,.045+.035*hs(i,7),hs(i,8)*3]);const S2=[];for(const s of SS)if(!S2.some(q=>hy((q[0]-s[0])*.6,q[1]-s[1])<.2))S2.push(s);
  const TW=[0,1].map(k=>tube([...Array(12)].map((_,i)=>{const t=i/11,a=t*11+k*PI;return [cos(a)*.045,-.68+t*2.0,sin(a)*.045,.052-.006*t]}),60)),FK=[0,1,2].map(k=>{const a=k*2*PI/3+.4;return tube([[cos(a)*.03,1.26,sin(a)*.03,.05],[cos(a)*.17,1.38,sin(a)*.17,.05],[cos(a)*.215,1.54,sin(a)*.215,.042],[cos(a)*.15,1.68,sin(a)*.15,.02]],12)});
  const RG=tube([...Array(15)].map((_,i)=>{const t=i/14,a=t*8;return [cos(a)*(.32-.03*t),1.36+.34*t,sin(a)*(.32-.03*t),.006+.02*sin(t*PI)]}),44);
  const E=[.22,-.2,.26],H=[.56,-.12,.72];
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z),r=hy(x,z*1.04);let q=smax(smin(b,smax((r-.46-.1*clamp(.1-y,0,.5))*.95,y-.1,.08),.05),-.16-y,.03);let d=O(q,BK);
      d=U(d,O(smax(smax(b-.045,-(b+.03),.01),ab(y-.05-.01*sin(a*40))-.035,.02),RP),.005);if(z>0){const F=z-.52+.1*y;for(const s of[-1,1]){d=U(d,O(cap(ab(x),y,z,.0,.05,.53,.1,.09,.53,.036,.03),RP),.01);const X=x-.055*s-.02*s*(.05-y)*4,Y=y+.09-(s>0?.03:0);d=U(d,O(cap(x,y,z,.02*s,.03,.56,.07*s,-.12+(s>0?.04:0),.6,.028,.03),RP),.008);d=U(d,O(cap(x,y,z,.07*s,-.12+(s>0?.04:0),.6,.08*s,-.2+(s>0?.04:0),.61,.03,.052),RP),.006)}d=U(d,O(sph(x,y-.05,z-.56,.055),RP),.01)}
      d=coat(d,b,x,y,z,{c:RB,in:RB2,t:GL,tr:.028,g:.19,gv:.25,gl:.3,h:-.32,f:.36,w:1.05,p:(d,B,a,g)=>{const ax=ab(x),K=-(B+.04);if(z>0){const m=ax-g-.085,s=fr(y*8)-.5;d=PT(d,Mx(ab(m-.055)-.008,K,.0),GL,.008);d=PT(d,Mx(ab(ab(m)*8-ab(s)*-1-.34)*.12-.0+(-.014),K,m-.05),GL,.008)}for(const s of S2){const da=a-s[0],R=.62;if(ab(da)>.4||(z>0&&ax<g+.24))continue;const [u,v]=R2(da*R,y-s[1],s[3]);d=PT(d,Mx(poly(u/s[2],v/s[2],STARR)*s[2],K),ST,.008)}return PT(d,Mx(ab(y+.24)-.007,K,z>0?g+.05-ax:-1),GL,.008)}});
      d=U(d,O(tor(x,y-.49+.12*z,z*1.02,.42,.125)-.014*sin(a*8+y*9),RB),.03);if(z>0){d=U(d,O(smax(hy(x,y-.36)-.1,ab(z-.54)-.05,.04),GL),.006);d=U(d,O(ell(x,y-.36,z-.59,.06,.06,.035),C('#ffd86a',.3,1)),.004)}return d},
    arm:s=>(x,y,z)=>{if(s<0){let d=O(bend(x,y,z,E,H,.12,.11),SK);{const n=[H[0]-E[0],H[1]-E[1],H[2]-E[2]],l=len3(...n),t=((x-H[0])*n[0]+(y-H[1])*n[1]+(z-H[2])*n[2])/l;let q=smax(smin(cap(x,y,z,0,-.02,0,...E,.185,.21),cap(x,y,z,...E,...H,.21,.24),.05),t+.14,.03);let S1=O(q,RB);if(len3(x-H[0],y-H[1],z-H[2])<.4)S1=PT(S1,-t-.19,GL,.01);d=U(d,S1,.008);d=S(d,O(cap(x,y,z,mix(E[0],H[0],.55),mix(E[1],H[1],.55),mix(E[2],H[2],.55),H[0],H[1],H[2],.165,.2),RB2),.02);d=U(d,O(bend(x,y,z,E,H,.12,.11),SK),.006)}
        d=U(d,O(smin(ball(x,y,z,H,1.02),cap(x,y,z,H[0]-.1,H[1]+.06,H[2]+.06,H[0]-.03,H[1]+.1,H[2]+.17,.065,.06),.03),SK),.02);
        // the staff: two twisted strands, three prongs, a glowing ball
        const X=x-H[0]-.0,Y=y,Z=z-H[2]-.06;if(hy(X,Z)<.5){let w=O(9,WD),i=0;for(const T of TW){const q=T(X,Y,Z);w=U(w,O(q[0],i++?WD2:WD),.012)}if(Y>.9){for(const T of FK)w=U(w,O(T(X,Y,Z)[0],WD),.02);w=U(w,O(sph(X,Y-1.52,Z,.175),OR),.004)}w=U(w,O(hy(hy(X,Z)-.085,Y+.62)-.03,WD2),.01);if(Y>.9)w=U(w,O(hy(hy(X,Z)-.09,Y-1.24)-.03,GL),.01);d=U(d,w,.004)}return d}
      let d=O(cap(x,y,z,0,-.02,0,.09,-.27,.03,.175,.225),RB);d=PT(d,ab(y+.3)-.045,GL,.01);for(const q of[[.24,-.1,.055],[-.1,-.16,.05]]){const [u,v]=R2(z-q[0]+.12,y-q[1],.3);d=PT(d,Mx(poly(u/q[2],v/q[2],STARR)*q[2],.05-x),ST,.008)}d=S(d,O(cap(x,y,z,.09,-.32,.03,.12,-.6,.04,.17,.18),RB2),.02);return U(d,O(smin(mitt(x,y,z,1.02),cap(x,y,z,.05,-.15,.02,.1,-.4,.04,.1,.12),.04),SK),.01)},
    leg:s=>(x,y,z)=>sandal(x,y,z,SK,SH2,SH)}})());

MK('drool','The Drooler',(()=>{
  const SK=VIN('#ffb980',.42),BL=VIN('#ff7f5e',.42),HR=VIN('#b57840',.6),HR2=VIN('#7a4a20',.58),DR=FX(C('#5fcfff',0,1),0,.12),MT=C('#6a1220',0,.5),TG=C('#ff7d8e',0,.7);
  const HL=LOCK([[[-.1,.9,.4,.04,.15],[-.2,.66,.8,.1,.17],[-.32,.54,.9,.13,.11],[-.44,.48,.92,.17,.02]],[[.1,.9,.4,.04,.15],[.1,.66,.85,.1,.17],[.06,.52,.94,.12,.11],[-.04,.46,.98,.16,.02]],[[.3,.85,.4,.04,.15],[.42,.62,.76,.1,.17],[.5,.5,.84,.13,.11],[.44,.42,.9,.16,.02]],[[.0,1,.05,.05,.17],[.12,1,.12,.2,.16],[.06,1,.2,.29,.08],[-.06,1,.2,.32,.02]],[[-.2,1,-.05,.05,.16],[-.4,.95,.05,.2,.15],[-.5,.95,.1,.24,.08],[-.54,1,.1,.28,.02]],
    ...SHAG(120,p=>p[1]<.93&&p[1]>-.12&&(p[2]<.2||(p[1]>.4&&p[2]<.75))&&!(p[2]>-.02&&p[1]<.15),(p,i)=>({l:.46,r:.175,up:p[2]>.1?.13:.035,tw:.5*(hs(i,1)-.5),cv:.5*(hs(i,2)-.5),tip:.05}))],.015);
  const A=-.24,B2=.1;
  return (X,Y,Z)=>{// he looks up: the whole head is tipped back
    let [y,z]=R2(Y,Z,A),x;[x,y]=R2(X,y,B2);const b=pop(x,y,z);let h=O(b,SK);h=U(h,O(smax(b-.12,hairm(x,y,z,{y:.6,c:.25,z:-.05,b:-.2}),.08),mx(HR2,HR,.35)),.012);const t=HL(x,y,z);h=U(h,O(t[0],mx(HR2,HR,.3+1*t[1])),.012);if(ab(x)>.8)h=U(h,O(smax(ell(ab(x)-.93,y+.14,z-.05,.13,.18,.14),-ell(ab(x)-1.01,y+.14,z-.1,.05,.09,.08),.03),SK),.03);
    h=blush(h,x,y,z,BL,{x:.62,y:.24});h=toy(h,x,y,z,{x:.34,y:.06,a:.15,b:.23});h=U(h,O(ell(x,y+.13,z-.94,.08,.065,.06),SK),.03);h=brw(h,x,y,z,{x:.36,y:.4,w:.12,r:.042,t:-.18,c:HR2,cv:-.5});
    // the wide open mouth
    if(z>0){const u=x,v=y+.46,m=e2(u,v,.24+.05*clamp(-v*3,-1,1),.27),F=b;h=U(h,O(lay(F,ab(m)-.03,.02,.03),SK),.03);h=S(h,O(smax(m,-(F+.26),.04),MT),.03);h=U(h,O(smax(smax(e2(u,v+.2,.2,.16),m+.012,.02),F+.05,.03),TG),.008);h=U(h,O(smax(smax(-(v-.17),m+.006,.02),F+.05,.02),TTH),.004)}
    // drool: runs over the lip and hangs down in a fat drop
    if(Z>.3&&Y<0&&ab(X)<.5){let q=cap(X,Y,Z,.07,-.56,.86,.09,-.72,.98,.1,.07);q=smin(q,cap(X,Y,Z,.09,-.72,.98,.09,-.82,.98,.07,.055),.03);q=smin(q,ell(X-.09,Y+.95,Z-.98,.12,.15,.115),.09);let k=O(q,DR);k=PT(k,Mx(e2(X-.055,Y+.89,.018,.04),1-Z),WHT,.01,.5);h=U(h,k,.012)}
    return h}})(),(()=>{
  const SK=VIN('#ffb980',.42),BK=FELT('#26252f'),WH=FELT('#fffdf6'),LE=VIN('#7a4422',.5),LE2=VIN('#54290f',.5),TD=['#ff4f8a','#ffd21f','#ff3b2f','#2f6bff','#19c8c0','#ffe04a','#ff7a1f','#8a3dff'].map(c=>FELT(c)),CH=VIN('#ffcf3a',.6),CRU=VIN('#d98a3a',.4),PE=VIN('#e0352a',.55),PE2=VIN('#ff6a4a',.55);
  const dye=(u,v)=>{const r=hy(u,v),a=at(u,v),k=r*8.2+.5*sin(a*5+r*7)+.28*sin(a*13+r*4)+.15*sin(a*22),i=Mx(0,Math.floor(k)),t=clamp((k-i-.62)*2.6,0,1);return mx(TD[i%8],TD[(i+1)%8],t)};
  const E=[.13,-.22,.16],H=[.2,-.12,.5];
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.47,h:.53}),a=at(x,z),u=a*.5;let d=O(b,BK);let q=smax(smin(b-.045,smax(hy(x,z*1.06)-.545-.03*sin(a*5)*clamp(-y*4,0,1),y-.1,.1),.08),-.13-y,.035);let T=O(q,dye(z>0?u:u-Math.sign(u)*PI*.5,y-.16));d=U(d,T,.006);if(z>0)d=U(d,O(lay(q,poly((x)/.19,(y-.12)/.23,BOLT)*.18-.012,.022,.015),WH),.004);d=S(d,O(smax(hy(x,z*1.02)-.3,.5-y,.02),TD[3]),.02);d=U(d,O(tor(x,y-.5,z*1.02,.33,.038),TD[0]),.006);return U(d,O(cylY(x,y-.45,z,.26,.12,.05),SK),.01)},
    arm:s=>(x,y,z)=>{const sl=(d)=>{const q=smax(cap(x,y,z,0,-.0,0,.09,-.2,.05,.19,.225),-.18-y*1+.1*x,.03);return U(d,O(q,dye(z*1.1+.12,y+.02+.1*s)),.008)};if(s<0)return sl(U(O(nub(x,y,z,.13,.125),SK),O(mitt(x,y,z,1.03),SK),.02));
      let d=sl(O(bend(x,y,z,E,H,.13,.12),SK));d=U(d,O(smin(ball(x,y,z,H,1),cap(x,y,z,H[0]-.1,H[1]+.03,H[2]+.06,H[0]-.1,H[1]+.17,H[2]+.1,.065,.06),.03),SK),.02);
      // the slice: the crust on top, the tip hangs, melting cheese
      let [X,Y]=R2(x-H[0]-.05,y-H[1]-.3,.3),Z=z-H[2]-.08;[Y,Z]=R2(Y,Z,.18);if(len3(X,Y,Z)<1){const tr=(k)=>Mx(Y-.2,(ab(X)-(Y+.36)*.58)*.86)-k;let p=O(smax(tr(.0),ab(Z)-.035,.03),CRU);p=U(p,O(smax(tr(-.012)+.01*sin(X*22),ab(Z-.035)-.028,.02),CH),.004);p=U(p,O(cap(X,Y,Z,-.33,.235,0,.33,.235,0,.085,.085)+.01*sin(X*18),CRU),.012);for(const c of[[-.13,.09,.085],[.13,.06,.08],[0,-.12,.075]])p=U(p,O(smax(hy(X-c[0],Y-c[1])-c[2],ab(Z-.06)-.022,.015),PE),.004);for(const c of[[-.13,.09,.085],[.13,.06,.08],[0,-.12,.075]])p=PT(p,Mx(ab(hy(X-c[0],Y-c[1])-c[2]*.72)-.008,-Z),PE2,.008);
        p=U(p,O(smin(cap(X,Y,Z,.04,-.27,.05,.02,-.5,.06,.05,.026),ell(X-.02,Y+.53,Z-.06,.045,.065,.045),.03),CH),.02);p=U(p,O(cap(X,Y,Z,-.14,-.08,.05,-.16,-.24,.05,.04,.03),CH),.02);d=U(d,p,.004)}return d},
    leg:s=>(x,y,z)=>{let d=sandal(x,y,z,SK,LE,LE2);let q=smax(cap(x,y,z,.01,.06,0,.015,-.12,.01,.215,.24),-.13-y,.03);let P=O(q,BK);P=PT(P,ab(y+.095)-.012,WH,.008);return U(d,P,.008)}}})());

MK('theelf','The Elf',(()=>{
  const SK=VIN('#ffb980',.42),BL=VIN('#ff7f5e',.42),IN=VIN('#ff9670',.42),HR=VIN('#7a4122',.62),HR2=VIN('#43200f',.6);
  const HL=LOCK([[[-.05,.92,.4,.03,.16],[-.16,.76,.72,.12,.19],[-.36,.64,.76,.13,.16],[-.46,.52,.8,.12,.09]],[[.15,.92,.4,.03,.16],[.16,.76,.76,.12,.19],[.0,.62,.85,.13,.16],[-.14,.52,.88,.12,.09]],[[.4,.85,.35,.03,.16],[.5,.68,.64,.12,.19],[.36,.58,.8,.13,.16],[.2,.48,.87,.12,.09]],[[.55,.75,.3,.03,.16],[.76,.5,.5,.1,.18],[.72,.32,.64,.1,.15],[.58,.24,.76,.08,.08]],[[-.45,.82,.35,.03,.16],[-.64,.6,.56,.1,.19],[-.74,.38,.6,.1,.16],[-.66,.24,.7,.08,.08]],
    ...SHAG(120,p=>p[1]>-.4&&(p[2]<.12||(p[1]>.62&&p[2]<.7))&&!(p[2]>-.1&&p[1]<.12),(p,i)=>({l:.52,r:.2,up:.07,tw:(i&1?1:-1)*1.1,cv:(i&1?1:-1)*2.6,tip:.09}))],.012);
  const EA=tube([[.8,-.1,.02,.22],[1.12,-.0,-.06,.2],[1.44,.2,-.18,.11],[1.68,.38,-.26,.025]],18);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z),t=EA(ax,y,z),zz=z+.02+.22*(ax-.8);let h=O(smin(b,smax(t[0],ab(zz)-.085,.06),.06),SK);if(ax>.88)h=PT(h,Mx(t[0]+.075,-zz),IN,.03);
    h=U(h,O(smax(b-.14,hairm(x,y,z,{y:.58,c:.2,z:-.1,b:-.4}),.08),mx(HR2,HR,.35)),.012);const q=HL(x,y,z);h=U(h,O(q[0],mx(HR2,HR,.3+.9*sin(q[1]*PI))),.01);
    h=blush(h,x,y,z,BL,{x:.6,y:.27});h=toy(h,x,y,z,{x:.35,y:-.06,a:.15,b:.24});h=U(h,O(ell(x,y+.24,z-.93,.075,.06,.06),SK),.03);h=brw(h,x,y,z,{x:.37,y:.27,w:.14,r:.048,t:.2,c:HR2,cv:-.2});h=grin(h,x,y,z,{x:.04,y:-.46,w:.2,c:.8,k2:-.22,ln:.026});return h}})(),(()=>{
  const SK=VIN('#ffb980',.42),GR=FELT('#25682c'),GR2=FELT('#1b4d22'),TN=FELT('#5f8f3a'),TN2=FELT('#466f28'),GL=C('#ffbf2e',.75,.75),GL2=C('#d98708',.75,.75),EM=C('#e8c23a',.4,.55),LE=VIN('#7a4422',.5),LE2=VIN('#54290f',.5);
  const BR=[LEAF([0,.44,.62],[0,1,.1],[0,0,1],.13,.075,.035),LEAF([-.13,.38,.6],[-1,.15,0],[-.1,0,1],.14,.07,.035),LEAF([.13,.38,.6],[1,.15,0],[.1,0,1],.14,.07,.035),LEAF([-.08,.29,.6],[-.7,-.8,0],[0,0,1],.1,.055,.03),LEAF([.08,.29,.6],[.7,-.8,0],[0,0,1],.1,.055,.03)];
  const vine=(u,v)=>{const w=.032*sin(v*22),s=fr(v*7),k=Math.floor(v*7)&1?1:-1;return mn(ab(u-w)-.009,e2(...R2(u-w-.035*k,(s-.5)/7,.7*k),.036,.017))};
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z),r=hy(x,z*1.04);let q=smax(smin(b-.01,smax((r-.47-.2*clamp(.05-y,0,.5)-.012*sin(a*8)*clamp(-y*5,0,1))*.94,y-.1,.08),.05),-.13-y,.03);let d=O(b,TN2);let T=O(q,TN);T=PT(T,ab(y+.1)-.012,EM,.008);if(z>0)T=PT(T,Mx(ab(x)-.01,.02-y),TN2,.012);d=U(d,T,.006);
      // strap across the chest
      {const p=(x+.0)*.72+(y-.2)*.72;d=U(d,O(smax(smax(b-.05,-(b+.03),.01),Mx(ab(p)-.055,-y+.02),.02),LE),.005);d=PT(d,Mx(ab(ab(p)-.036)-.006,.05-b),C('#c9905a',0,.4),.006)}
      d=tbelt(d,b,x,y,z,{y:.02,h:.07,c:LE,bk:GL,bw:.14,bh:.115});
      d=coat(d,b,x,y,z,{c:GR,in:GR2,t:GL,tr:.024,g:.27,gv:.1,gl:.35,h:-.3,f:.34,w:1.05,p:(d,B,a,g)=>{const ax=ab(x),K=-(B+.04);if(z>0)d=PT(d,Mx(vine(ax-g-.1,y),K),EM,.007);const u=a*.62;return PT(d,Mx(vine(y+.2,u),K,z>0?g+.18-ax:-1),EM,.007)}});
      d=U(d,O(tor(x,y-.48+.14*z,z*1.02,.42,.135)-.016*sin(a*7+y*9),GR),.03);if(z>0){const c=LEAVES(O(ell(x,y-.36,z-.6,.05,.05,.05),GL),x,y,z,BR,GL,GL2);d=U(d,c,.004)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.125,.12),SK);let q=smax(cap(x,y,z,0,-.0,0,.09,-.2,.03,.185,.215),-.17-y+.1*x,.03);let G1=O(q,GR);G1=PT(G1,-(-.17-y+.1*x)-.035,GL,.008);d=U(d,G1,.008);d=tcuff(d,x,y,z,LE,{r:.115,h:.045,y:.27});return U(d,O(mitt(x,y,z,1.03),SK),.02)},
    leg:s=>(x,y,z)=>{let d=sandal(x,y,z,SK,LE,LE2);let q=smax(cap(x,y,z,.01,.06,0,.015,-.12,.01,.205,.225),-.11-y,.03);let P=O(q,TN2);P=PT(P,ab(y+.08)-.01,TN,.008);return U(d,P,.008)}}})());

MK('giggle','The Giggler',(()=>{
  const SK=VIN('#ffb980',.42),BL=VIN('#ff6f50',.42),HR=VIN('#5e3018',.62),HR2=VIN('#2f150a',.6),TR=FX(C('#7fd8ff',0,1),0,.14),MT=C('#6a1220',0,.5),TG=C('#ff7d8e',0,.7);
  const CU=fib(170,p=>p[1]>-.2&&(p[2]<.12||(p[2]<.4&&p[1]>.22)||(p[1]>.46&&p[2]<.62)||(p[1]>.56&&p[2]<.8))&&!(p[2]>-.1&&p[1]<.12)).map((p,i)=>[...HDS(p,.05+.07*hs(i,1)),.165+.05*hs(i,2)]);
  const FRN=[[-.5,.62,.72,.18],[-.24,.7,.8,.19],[.03,.66,.86,.18],[.29,.7,.78,.19],[.54,.6,.7,.18],[-.74,.42,.55,.17],[.77,.4,.54,.17],[-.86,.2,.34,.16],[.88,.2,.34,.16],[.84,.36,.3,.18],[-.84,.38,.3,.18]].map(q=>[...HDS(q,.05),q[3]*.92]);const AL=CU.concat(FRN);
  return (X,Y,Z)=>{let [y,z]=R2(Y,Z,.12),x;[x,y]=R2(X,y,-.16);const b=pop(x,y,z);let h=O(b,SK);
    h=U(h,O(smax(b-.14,hairm(x,y,z,{y:.6,c:.2,z:-.08,b:-.24}),.08),HR2),.012);{let d=1e9,q1=1e9,N=AL[0];for(const w of AL){const q=len3(x-w[0],y-w[1],z-w[2])-w[3];if(q<d+.06)d=d>1e8?q:smin(d,q,.03);if(q<q1){q1=q;N=w}}let sw=0;if(d<.1){const l=len3(N[0],N[1],N[2]),nx=N[0]/l,ny=N[1]/l,nz=N[2]/l,g=hy(nx,nz)||1,X1=x-N[0],Y1=y-N[1],Z1=z-N[2],u=(X1*nz-Z1*nx)/g,v=(-X1*nx*ny-Z1*nz*ny)/g+Y1*g;sw=sin(at(v,u)+hy(u,v)*34+N[0]*9)}h=U(h,O((d+.018*sw)*.66,mx(HR2,HR,.6+.4*-sw)),.01)}
    if(ab(x)>.8)h=U(h,O(smax(ell(ab(x)-.93,y+.14,z-.05,.13,.18,.14),-ell(ab(x)-1.01,y+.14,z-.1,.05,.09,.08),.03),SK),.03);
    h=blush(h,x,y,z,BL,{x:.64,y:.2,a:.15,b:.1});
    // eyes squeezed shut from laughing
    if(z>0){const F=D(h),ax=ab(x);const q=mn(seg2(ax,y,.52,.14,.24,.02),seg2(ax,y,.24,.02,.5,-.1))-.042;if(q<.2&&F<.3)h=U(h,O(lay(F,q,.03,.03),EYK),.006)}
    h=brw(h,x,y,z,{x:.4,y:.31,w:.13,r:.048,t:.25,c:HR2,cv:-.3});h=U(h,O(ell(x,y+.12,z-.95,.075,.06,.06),SK),.03);
    if(z>0){const v=y+.2-.25*x*x,m=smax(e2(x,v,.36,.44),v,.06);h=S(h,O(smax(m,-(b+.24),.04),MT),.03);h=U(h,O(smax(smax(e2(x,v+.4,.25,.2),m+.014,.02),b+.05,.03),TG),.008);h=U(h,O(smax(smax(-(v+.1),m+.006,.03),b+.03,.02),TTH),.004)}
    // big tears
    for(const s of[-1,1]){const [u,v]=R2(x*s-.86,y-.02+(s<0?.12:0),.5+(s<0?.5:0)),w=z-.62;const q=smin(ell(u-.06,v,w,.135,.105,.09),cap(u,v,w,.0,0,0,-.19,.0,.04,.075,.012),.05);if(q<.3){let k=O(q,TR);k=PT(k,Mx(e2(u-.02,v-.035,.05,.02),-w),WHT,.01,.5);h=U(h,k,.008)}}
    return h}})(),(()=>{
  const SK=VIN('#ffb980',.42),SH=FELT('#fff0d6'),SH2=FELT('#e0c49a'),VE=VIN('#7a4020',.45),VE2=VIN('#4f2712',.45),PN=FELT('#6a3f22'),PN2=FELT('#8a5a34'),GR=FELT('#25602c'),GR2=FELT('#1b4522'),CP=VIN('#e2322b',.7),ST=VIN('#fff3dc',.45),ST2=VIN('#e6c79a',.4),SP2=fib(17,p=>p[1]>.12).map((p,i)=>[p[0]*.31,.3+p[1]*.29,p[2]*.31,.05+.03*hs(i,4)]),BP=VIN('#8a3f22',.5),BP2=VIN('#5c2614',.5),GL=C('#ffb929',.75,.75),LE=VIN('#7a4422',.5),LE2=VIN('#54290f',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.47,h:.52}),a=at(x,z);let d=O(b,SH);d=PT(d,y+.09,PN,.01);if(z>0){d=PT(d,Mx(ab(x)-.012-.35*Mx(0,y-.32),.1-y),SK,.012);d=PT(d,Mx(ab(ab(x)-.03-.35*Mx(0,y-.32))-.012,.1-y),SH2,.01);for(const v of[.24,.33])d=U(d,O(mn(cap(x,y,z,-.07,v-.03,.49,.07,v+.03,.49,.012,.012),cap(x,y,z,-.07,v+.03,.49,.07,v-.03,.49,.012,.012)),LE),.003)}
      d=coat(d,b,x,y,z,{c:VE,in:VE2,t:VE2,tr:.018,g:.2,gv:.15,gl:.5,h:-.1,f:.04});if(z>0)for(const s of[-1,1])for(const v of[.02,.15,.28])d=btn(d,x,y,z,(.28)*s,v,.47-.06*ab(v-.1),.028,GL);
      d=tbelt(d,b,x,y,z,{y:-.07,h:.045,c:LE2});
      // cloak on the back, hood round the neck, backpack with a rolled blanket
      d=cape(d,x,y,z,{c:GR,i:GR2,h:-.31,w:1.12,n:7});d=U(d,O(tor(x,y-.49+.14*z,z*1.02,.42,.12)-.015*sin(a*7+y*9),GR),.03);if(z>0)d=U(d,O(smax(hy(x,y-.36)-.075,ab(z-.56)-.04,.03),GL),.006);
      if(z<.1){const Z=z+.72,Y=y-.1;let k=O(sup(x,Y,Z,.4,.4,.26,3.2),BP);k=U(k,O(smax(sup(x,Y,Z,.425,.425,.285,3.2),-(Y-.1)-.12*(ab(x)>.3?1:.4),.03),BP2),.006);k=U(k,O(sup(x,Y+.17,Z+.24,.26,.16,.1,3),BP2),.01);for(const s of[-1,1]){k=U(k,O(smax(ab(x-.2*s)-.032,sup(x,Y,Z,.43,.435,.35,3.2),.015),LE),.004);k=U(k,O(smax(rr2(x-.2*s,Y+.02,.055,.045,.01),ab(Z+.34)-.035,.01),GL),.004);k=U(k,O(sup(ab(x)-.42,Y+.14,Z,.1,.17,.17,3),BP2),.01)}
        const R=hy(Y-.5,Z);let r=O(smax(R-.15,ab(x)-.42,.05),GR);r=PT(r,Mx(ab(fr(R*13)-.5)*.077-.018,.40-ab(x)),GR2,.01);r=U(r,O(smax(R-.165,ab(ab(x)-.22)-.035,.015),LE),.004);k=U(k,r,.01);d=U(d,k,.006)}
      if(z>-.2)d=U(d,O(smax(smax(b-.095,-(b+.0),.01),Mx(ab(ab(x)-.33)-.05,.0-y),.02),BP2),.005);return d},
    arm:s=>(x,y,z)=>{const E=s<0?[.15,-.24,.2]:[.14,-.22,.16],H=s<0?[-.4,-.24,.66]:[.24,-.12,.52];let d=O(bend(x,y,z,E,H,.12,.11),SK);const W=E.map((v,i)=>mix(v,H[i],.38)),n=H.map((v,i)=>v-E[i]),l=len3(...n),t=((x-W[0])*n[0]+(y-W[1])*n[1]+(z-W[2])*n[2])/l;let q=smax(smin(cap(x,y,z,0,-.02,0,...E,.18,.195),cap(x,y,z,...E,...W,.195,.185),.05)+.007*sin(y*30+x*9),t-.03,.03);d=U(d,O(q,SH),.008);{const R=len3(x-W[0]-n[0]/l*t,y-W[1]-n[1]/l*t,z-W[2]-n[2]/l*t);d=U(d,O(hy(R-.15,(t-.02)*.8)-.045,SH2),.008)}
      if(s<0)return U(d,O(smin(ball(x,y,z,H,1),cap(x,y,z,H[0]+.02,H[1]+.08,H[2],H[0]-.04,H[1]+.2,H[2]-.02,.065,.058),.03),SK),.02);
      d=U(d,O(smin(ball(x,y,z,H,1),cap(x,y,z,H[0]-.11,H[1]+.02,H[2]+.06,H[0]-.05,H[1]+.1,H[2]+.17,.065,.06),.03),SK),.02);
      // a mushroom in his hand
      let [X,Y]=R2(x-H[0],y-H[1],-.16),Z=z-H[2]-.03;if(len3(X,Y-.3,Z)<.8){const q=hy(X,Z),a=at(X,Z);let m=O(smin(cap(X,Y,Z,0,-.2,0,0,.26,0,.1,.075),ell(X,Y+.2,Z,.12,.09,.12),.04),ST);m=U(m,O(smax(ab(q-.1-.25*(.2-Y))-.022,ab(Y-.19)-.045,.02),ST),.01);
        let c=O(smax(ell(X,Y-.3,Z,.31,.29,.31),.27-Y,.05),CP);c=PT(c,Mx(Y-.285,-(.29-q)),ST2,.012);if(Y<.3)c=PT(c,(ab(fr(a*18/(2*PI))-.5)-.36)*-.12+0*q,ST,.01);for(const p of SP2)c=U(c,O(smax(len3(X-p[0],Y-p[1],Z-p[2])-p[3],ab(ell(X,Y-.3,Z,.31,.29,.31))-.022,.015),ST),.004);d=U(d,U(m,c,.008),.004)}return d},
    leg:s=>(x,y,z)=>{let d=sandal(x,y,z,SK,LE,LE2);let q=smax(cap(x,y,z,.01,.06,0,.015,-.1,.01,.21,.225),-.1-y,.03);d=U(d,O(q,PN),.008);return U(d,O(smax(ab(hy(x-.015,z-.01)-.215)-.035,ab(y+.1)-.055,.03),PN2),.006)}}})());

// things that float around a rare one: letters, bubbles, leaves, sound waves
const FLOAT=(L)=>(h,x,y,z)=>{for(const f of L)h=f(h,x,y,z);return h};
const STR=(x0,y0,z0,r,c,a)=>(h,x,y,z)=>{const X=x-x0,Y=y-y0,Z=z-z0;if(len3(X,Y,Z)>r*4)return h;const [u,v]=R2(X,Y,a||0);return U(h,O(smax(poly(u/r,v/r,STARR)*r-.02,ab(Z)-.035,.03),c))};
const PI3=(x0,y0,z0,k,c,a)=>(h,x,y,z)=>{let X=(x-x0)/k,Y=(y-y0)/k;const Z=z-z0;if(hy(X,Y)>3)return h;[X,Y]=R2(X,Y,a);const d=mn(seg2(X,Y,-1,.72,1,.72),seg2(X,Y,-.42,.72,-.55,-.9),seg2(X,Y,.42,.72,.5,-.9))-.2;return U(h,O(smax(d*k,ab(Z)-.045,.03),c))};
const PHI=(x0,y0,z0,k,c,a)=>(h,x,y,z)=>{let X=(x-x0)/k,Y=(y-y0)/k;const Z=z-z0;if(hy(X,Y)>3)return h;[X,Y]=R2(X,Y,a);const d=mn(ab(hy(X,Y*1.12)-.72),seg2(X,Y,0,-1.25,0,1.25))-.18;return U(h,O(smax(d*k,ab(Z)-.045,.03),c))};
const BUB=(x0,y0,z0,r,c)=>(h,x,y,z)=>{const X=x-x0,Y=y-y0,Z=z-z0;if(len3(X,Y,Z)>r*3)return h;let p=O(sph(X,Y,Z,r),c);p=PT(p,Mx(e2(...R2(X+r*.38,Y-r*.42,-.7),r*.26,r*.14),-Z),WHT,.012,.55);return U(h,PT(p,Mx(hy(X-r*.4,Y+r*.45)-r*.09,-Z),WHT,.012,.4))};
const LFF=(p,d,n,l,c,c2)=>{const f=LEAF(p,d,n,l,l*.5,.045);return (h,x,y,z)=>len3(x-p[0],y-p[1],z-p[2])>l*3?h:LEAVES(h,x,y,z,[f],c,c2)};
const WAVE=(R,a0,w,r,c)=>(h,x,y,z)=>{const Z=z-.35,q=hy(x,y);if(q<R-.5||q>R+.6)return h;let a=at(y,x)-a0;a-=2*PI*Math.round(a/(2*PI));const t=clamp(a,-w,w),A=a0+t;return U(h,O(len3(x-cos(A)*R,y-sin(A)*R,Z)-r*(1-.35*ab(t)/w),c))};

const HAA=(x0,y0,z0,k,c,a)=>(h,x,y,z)=>{let X=(x-x0)/k,Y=(y-y0)/k;const Z=z-z0;if(hy(X,Y)>4.5)return h;[X,Y]=R2(X,Y,a);const H=X+1.15,A=X-1.1,d=mn(seg2(H,Y,-.6,-1,-.6,1),seg2(H,Y,.6,-1,.6,1),seg2(H,Y,-.6,0,.6,0),seg2(ab(A),Y,0,1,.75,-1),seg2(A,Y,-.45,-.3,.45,-.3))-.27;return U(h,O(smax(d*k,ab(Z)-.055,.03),c))};
// a ribbon of light winding up around the middle c: from radius R0 to R1, y0 to y1, w turns
const SWIRL=(c,R0,R1,y0,y1,w,r,ph)=>{const n=Mx(8,Math.round(w*9));return tube([...Array(n)].map((_,i)=>{const t=i/(n-1),a=ph+t*w*2*PI,R=mix(R0,R1,t);return [c[0]+cos(a)*R,mix(y0,y1,t),c[1]+sin(a)*R,.014+(r-.008)*sin(t*PI)]}),n*3)};
const WITH=(T,part,c)=>(e,x,y,z,n)=>n===part?U(e,O(T(x,y,z)[0],c),.004):e;
const GLO=(k,e)=>FX(C(k,0,.9),0,e);

RARE('philra','Genius Philosopher','philo',{'#9c1029':C('#a80a2c',.12,.7),'#ffbf2e':FX(C('#ffc02a',.7,.9),0,.1),'#d98708':C('#b87408',.8,.85),'#f0a81e':GLO('#ffb01f',.2),'#fff0cf':C('#fff8e8',0,.5),'#7a4422':C('#ffb929',.8,.85),'#54290f':C('#54290f',.0,.6),'#8a4f28':C('#8a4f28',0,.72),'#5a2f1a':C('#5a1a3a',.1,.8),'#8a4a26':C('#2a3a8a',.1,.8),'#fff3d0':GLO('#ffdf7a',.4)},{rep:[["b:.245})","b:.245,st:1})"]],
  all:WITH(SWIRL([.34,.47],.42,.3,-.25,.62,1.6,.022,.6),'armR',GLO('#ffc02a',.55)),
  ex:FLOAT([PHI(1.62,1.0,.75,.15,GLO('#ffc02a',.5),-.2),PI3(-1.52,.62,.35,.15,GLO('#ffc02a',.5),.2),STR(1.3,1.4,.2,.1,GLO('#ffe27a',.55),.3),STR(-1.2,1.28,.2,.08,GLO('#ffe27a',.55),-.3),STR(-1.6,.12,.3,.07,GLO('#ffe27a',.55),.1)])});

RARE('wizra','Cosmic Wizard','thewiz',{'#20257a':FX(C('#8f9cff',0,.8),1),'#12154a':C('#12154a',0,.7),'#ffb929':C('#ffb929',.82,.88),'#ffc83a':GLO('#ffd23a',.45),'#f0ac3a':C('#ffb929',.7,.8),'#c9801e':C('#ffb929',.8,.85),'#8a4a10':C('#c9780f',.8,.8),'#ff9a12':GLO('#ffb01f',.7),'#7a4422':C('#7a4422',0,.7)},{rep:[["b:.245})","b:.245,st:1})"]],
  all:WITH(SWIRL([-.56,.78],.12,.34,.95,1.75,1.7,.024,.4),'armL',GLO('#b04dff',.55)),
  ex:ORBS([[1.62,.95,.3,.16],[1.5,.1,.45,.08],[-1.05,1.45,.35,.1],[1.35,1.62,.1,.08],[-.55,2.05,.2,.075]],{p:C('#a05cff',0,.8),p2:C('#d8b0ff',0,.8),p3:C('#6a2fe0',0,.8),r:GLO('#ffc83a',.35),s:GLO('#ffe23a',.5)})});

RARE('drora','Bubble Drooler','drool',{'#5fcfff':FX(C('#6fdcff',.05,1),0,.2,.45),'#26252f':C('#26252f',.05,.6),'#fffdf6':GLO('#ffffff',.6),'#ffcf3a':FX(C('#ffcf3a',0,.85),0,.08),'#7a4422':C('#ffb929',.8,.85)},{rep:[["b:.23})","b:.23,st:1})"],["map(c=>FELT(c))","map(c=>FX(C(c,0,.7),0,.05))"]],
  ex:FLOAT([BUB(1.45,1.0,.3,.24,FX(C('#d8f0ff',.05,1),0,.05,.6)),BUB(-1.42,1.12,.3,.17,FX(C('#d8f0ff',.05,1),0,.05,.6)),BUB(-1.62,.35,.45,.12,FX(C('#d8f0ff',.05,1),0,.05,.6)),BUB(1.72,.42,.4,.1,FX(C('#d8f0ff',.05,1),0,.05,.6)),BUB(-1.5,-.5,.5,.2,FX(C('#d8f0ff',.05,1),0,.05,.6)),BUB(1.05,1.55,.1,.1,FX(C('#d8f0ff',.05,1),0,.05,.6))])});

RARE('elfra','Enchanted Elf','theelf',{'#25682c':C('#0f7a3a',.15,.8),'#1b4d22':C('#0a3a1e',0,.6),'#5f8f3a':C('#5f9f3a',.05,.6),'#ffbf2e':C('#ffc02a',.82,.9),'#d98708':C('#c98008',.82,.85),'#e8c23a':GLO('#c8ff4a',.35)},{rep:[["b:.24})","b:.24,st:1})"]],
  all:WITH(SWIRL([0,0],1.2,.98,-.2,.42,1.35,.03,2.4),'torso',GLO('#8dff3a',.5)),
  ex:FLOAT([[[1.3,1.15,.25],[1,.7,.1],[.1,-.2,1],.2],[[-1.35,1.05,.25],[-.8,.9,.1],[0,.1,1],.19],[[-1.72,-.3,.5],[-.5,1,.1],[.2,0,1],.15],[[1.72,-.35,.5],[.8,.5,.1],[-.2,0,1],.17],[[-.85,1.55,.1],[.6,.9,.1],[0,0,1],.12],[[1.85,.85,.0],[.2,1,.1],[0,0,1],.1]].map(q=>LFF(q[0],q[1],q[2],q[3],GLO('#4dff3a',.3),GLO('#e8ff9a',.6))))});

RARE('gigra','Super Giggler','giggle',{'#e2322b':FX(C('#ff3a2f',0,.85),0,.12),'#fff3dc':GLO('#fff3c0',.2),'#7fd8ff':GLO('#5fd0ff',.3),'#25602c':C('#0f7a3a',.15,.8),'#4f2712':C('#ffb929',.8,.85),'#5c2614':C('#5c2614',0,.75),'#54290f':C('#54290f',0,.7),'#e0c49a':C('#ffb929',.8,.85)},{
  ex:FLOAT([WAVE(1.5,.95,.24,.05,GLO('#ffc21f',.5)),WAVE(1.72,.95,.21,.05,GLO('#ffc21f',.5)),WAVE(1.42,PI+.42,.24,.045,GLO('#ffc21f',.5)),WAVE(1.64,PI+.42,.22,.045,GLO('#ffc21f',.5)),HAA(1.95,.42,.45,.17,GLO('#ffe23a',.5),.25),HAA(-1.6,.85,.4,.14,GLO('#ffe23a',.5),-.25),STR(-1.05,1.45,.3,.09,GLO('#ffe23a',.5),-.2),STR(1.7,-.2,.4,.08,GLO('#ffe23a',.5),.2)])});
