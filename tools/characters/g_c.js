MK('shark','Shark',(()=>{
  const B1=C('#0f5596',0,.5),B2=C('#093263',0,.45),B3=C('#4aa0e0',0,.5),W=C('#e6eff6',0,.5),GUM=C('#d23a58',0,.8),FN=round([[.4,.55],[.2,1.05],[-.16,1.46],[-.62,1.7],[-.56,1.3],[-.6,.95],[-.78,.55]],4);
  const E={x:.55,y:.29,z:.53,r:.265,ir:C('#ffbe0a',0,1),lid:B2,m:'mad',cr:-.03,lk:[0,-.03],p:.95};
  return (x,y,z)=>{const ax=ab(x);let b=smin(ell(x,y,z+.05,.92,.86,.88),ell(x,y-.1,z-.6,.68,.45,.64),.3);b=smin(b,ell(x,y-.17,z-1.06,.34,.2,.3),.24);b=smin(b,ell(x,y+.46,z-.44,.62,.3,.56),.16);let h=O(b,B1);
    h=PT(h,.5-n3(x*5.5+1,y*5.5,z*5.5)-.5*Mx(0,.35-y),B2,.35);h=PT(h,y+.0-(z>.55?.32*ax-.42*clamp((ax-.3)*3.2,0,1):-.2)+.04*sin(ax*13+z*7),W,.02);
    h=UG(h,cap(ax,y,z,.3,.4,.76,.74,.57,.44,.085,.05),.12);
    for(let k=0;k<3;k++){const zz=-.0-.17*k;h=S(h,O(cap(ax,y,z,.96,.2,zz,.93,-.26,zz-.1,.035,.028),B2),.03)}
    h=S(h,O(cap(ax,y,z,.13,.27,1.25,.19,.19,1.24,.022,.03),B2),.015);
    h=mouth(h,x,y,z,{y:-.13,w:.7,h:.5,c:.5,e:.46,zz:1,t:.21,b:.17,n:.165,gm:GUM,d:.32,tz:.62});
    // fin with a bite out of it and a ring
    if(y>.4){let f=ext(poly(z,y,FN)-.03,x,.2-.12*clamp((y-.7)/.9,0,1),.075);for(const [a,c,r] of[[-.6,1.18,.12],[-.66,1.02,.1],[-.58,1.33,.09]])f=smax(f,-(hy(z-a,y-c)-r),.02);h=UB(h,O(f,mx(B1,B2,(y-.8)*1.2)),.12,.2);h=U(h,O(tor(z+.62,x,y-1.5,.1,.03),GOLD),.002)}
    h=eyes(h,x,y,z,E);
    // an old scar over one eye
    if(z>.3&&x<0){const s=seg2(x,y,-.36,.62,-.72,-.02)-.018;h=PT(h,s,B3,.012);for(const t of[.12,.85,.99]){const X=mix(-.36,-.72,t),Y=mix(.62,-.02,t);h=PT(h,seg2(x,y,X-.05,Y-.03,X+.05,Y+.03)-.013,B3,.01)}}
    return h}})(),(()=>{
  const B1=C('#0f5596',0,.5),B2=C('#093263',0,.45),W=C('#e6eff6',0,.5),YL=C('#ffbf00',0,.85),OR=C('#ff6a00',0,.8),FL=[[-.13,-.16],[.13,-.16],[.3,.44],[.14,.4],[.02,.47],[-.1,.4],[-.24,.42]],TL=[[-.5,.2],[-.86,.62],[-1.16,.74],[-1.0,.24],[-1.12,-.2],[-.86,-.12],[-.5,.02]],FI=tube([[-.02,0,0,.13],[.18,-.05,0,.17],[.4,-.2,-.03,.13],[.58,-.42,-.06,.03]],16,2);
  return {torso:(x,y,z)=>{const b=trunk(x,y,z,{cw:.44,hw:.45,bl:.08}),ax=ab(x),a=at(x,z);let d=O(b,B1);if(z>0)d=PT(d,e2(x,y-.2,.3,.42),W,.02);
      d=U(d,O(smin(cap(x,y,z,0,.12,-.3,0,.12,-.75,.26,.1),ext(poly(z,y,TL)-.02,x,.07,.05),.08),B1),.06);
      // a duck to swim with
      const r=hy(hy(x,z)-.57,y-.12);let k=O(r-.175,YL);k=PT(k,ab(hy(hy(x,z)-.57,y-.12)>.1?y-.12:1)-.007,dk(YL,.6),.006);k=U(k,O(smin(cap(x,y,z,-.22,.2,.6,-.24,.42,.7,.12,.11),sph(x+.25,y-.52,z-.74,.185),.05),YL),.03);
      const X=x+.25,Y=y-.52,Z=z-.74;k=U(k,O(smin(ell(X,Y+.04,Z-.2,.12,.032,.12),ell(X,Y+.075,Z-.17,.09,.028,.09),.01),OR),.008);for(const s of[-1,1]){k=U(k,O(ell(X-.085*s,Y-.055,Z-.135,.042,.052,.04),INK),.003);k=PT(k,len3(X-.085*s+.012,Y-.075,Z-.175)-.017,WHT,.006)}
      k=U(k,O(cap(x,y,z,.1,.22,-.66,.12,.4,-.86,.13,.03),YL),.05);d=U(d,k,.004);return d},
    arm:s=>(x,y,z)=>{const f=FI(x,y,z);let d=O(f[0],mx(B1,B2,f[1]*1.3-.3));const [u,v]=R2(x-.2,y+.06,-.34);let t=1e9;for(const q of[-.055,.055])t=smin(t,hy(hy(v,z)-.15,u-q)-.072,.012);d=U(d,O(t,OR),.004);return U(d,O(cylZ(u,v-.0,z-.215,.03,.025,.01),WHT),.004)},
    leg:s=>(x,y,z)=>{let d=O(pant(x,y,z,.16),B1);d=U(d,O(ell(x-.01,y+.3,z-.03,.16,.13,.2),B1),.05);let f=ext(poly(x-.02,z,FL)-.02,y+.385-.03*clamp(z,0,.5),.032,.02);f=smin(f,smax(ell(x-.01,y+.33,z-.06,.2,.14,.21),-(y+.4),.02),.05);let F=O(f+gro(x*6+.5,.012,3)*(z>.2?1:0),YL);F=S(F,O(ell(x-.01,y+.18,z+.0,.14,.12,.15),B1),.01);return U(d,F,.003)}}})());

MK('burger','Hamburger',(()=>{
  const BN=C('#c4650f',0,.62),BN2=C('#f0a544',0,.45),CRU=C('#ffdf9e',0,.2),SEED=C('#fff0c4',0,.5),LT=C('#58b010',0,.55),LT2=C('#b9ec4c',0,.55),TO=C('#e01c10',0,.95),TO2=C('#a80d08',0,.9),CH=C('#ffa200',0,.75),PT1=C('#33140a',0,.5),PT2=C('#6d3214',0,.55),PK=C('#7fae22',0,.8),PK2=C('#3b6a0c',0,.7);
  const SD=fib(120,p=>p[1]>.34&&!(p[2]>.4&&p[1]<.86&&ab(p[0])<.75)).map((p,i)=>[p[0]*1.1,p[1]*.88+.14,p[2]*1.1,i*2.4]);
  const E={x:.35,y:.45,z:.79,r:.295,ir:C('#8a4a12',0,1),lid:C('#b3560c',0,.55),m:'cool',z0:.2},TG=tube([[0,-.7,.5,.2],[.03,-.67,.92,.21],[.08,-.8,1.17,.17],[.09,-1.0,1.16,.1]],14);
  return (x,y,z)=>{const r=hy(x,z),a=at(x,z),ax=ab(x),f=clamp(z,0,1.1);let h;
    // bottom bun, sloping down at the front: that gap is the mouth
    const ys=-.47-.29*clamp(z+.15,0,1.15);h=O(smax(ell(x,y+.64,z,1.06,.4,1.06),y-ys,.07),mx(BN,BN2,.35+(y+1)*1.6));h=PT(h,ys-.035-y,CRU,.03);
    h=U(h,O(smax(r-.86,ab(y+.56)-.14,.04),MOU));{const t=TG(x,y,z);h=U(h,O(t[0]*.9+.016*Math.exp(-Math.pow((x-.06)/.03,2)),TNG),.004)}
    if(z>.3&&y<-.3&&y>-1){for(const up of[1,0]){const n=up?.2:.185,g=a/n+(up?.5:0),i=Math.round(g),q=(g-i)*n*.97;if(ab(i-(up?.5:0))<4.2){const len=up?(i===0||i===1?.19:.125):.1,yT=up?-.43+.03*f:ys+.0,v=up?yT-y:y-yT,R=up?.99:.95;h=U(h,O(smax(rr2(q,v-(len-.08)/2,n*.46,(len+.08)/2,.04),ab(r-R)-.05,.03),up&&i===2?GOLD:TOOTH),.002)}}}
    // patty, cheese running down, tomato, lettuce
    h=U(h,O(cylY(x,y+.355-.03*f,z,1.06,.125,.1)+.022*n3(x*13,y*13,z*13)+.012*n3(x*27,y*27,z*27),mx(PT1,PT2,.5+.7*n3(x*13,y*13,z*13))),.004);
    if(y>-1&&y<.2){const [u,v]=R2(x,z,.14),e=Mx(ab(u),ab(v))-.93,c=hy(Mx(0,ab(u)-.85),Mx(0,ab(v)-.85)),dr=Mx(0,r-1.03),y0=-.2-dr*2.1-.02*sin(a*7),sl=clamp((r-1.0)/.1,0,1);let q=smax(ab(y-y0)*mix(.9,.43,sl)-.034,smax(ab(u)-.93,ab(v)-.93,.1)*.8,.03);h=U(h,O(q,CH),.012)}
    {let t=cylY(x-.05,y+.115,z-.03,1.05,.05,.03);h=U(h,O(t,TO),.004);h=PT(h,Mx(t-.01,1.03-r),TO2,.02)}
    if(ab(y)<.4){const A=.1*clamp((r-.7)/.42,0,1),y0=.02+A*sin(a*11+1.4*sin(a*3))-.12*Mx(0,r-1),R=1.21+.05*sin(a*19)+.04*sin(a*7);h=U(h,O(smax(ab(y-y0)*.55-.027,r-R,.025),mx(LT,LT2,(r-.98)*4+.25*sin(a*38))),.004)}
    // top bun
    if(y>-.2){const t=ell(x,y-.14,z,1.12,.88,1.12);let b=O(smax(t,.09-y,.13),mx(BN2,BN,(y-.12)*2.4));b=PT(b,y-.1,CRU,.03);h=U(h,b,.006);
      if(t<.12&&t>-.06)for(const s of SD){const p=x-s[0],q=y-s[1],w=z-s[2];if(p*p+q*q+w*w<.03){const c=cos(s[3]),k=sin(s[3]);h=U(h,O(ell(p*c+w*k,q,-p*k+w*c,.036,.036,.062),SEED),.006);break}}
      h=eyes(h,x,y,z,E);
      // pickles for eyebrows
      if(z>.3)for(const s of[-1,1]){const [u,v]=R2(x-.37*s,y-(s<0?.9:.84),.3*s),w=z-.83+.1*ax;const e=e2(u,v,.27+.008*sin(at(u,v)*22),.115+.006*sin(at(u,v)*22));let p=O(smax(e,ab(w)-.045,.02),PK2);p=PT(p,Mx(e+.03,-w),PK,.012);for(const q of[-.13,-.04,.05,.14])p=PT(p,Mx(el2(u-q,v,.022,.034),-w),SEED,.01);h=U(h,p,.004)}}
    return h}})(),(()=>{
  const RD=C('#d3101c',0,.6),WT=C('#fff8ec',0,.6),YL=C('#ffb400',0,.6),GL=C('#ffffff',0,.35);
  const straw=(d,x,y,z,k)=>PT(O(d,WT),(ab(fr(y*k+at(x,z)/(2*PI))-.5)-.24)*.16,RD,.012);
  return {torso:(x,y,z)=>{const a=at(x,z),q=cone(x,y,z,-.16,.56,.35,.485,.03);let d=O(q,RD);const w=y-.22-.07*sin(a*2.0+.5);d=PT(d,ab(w)-.1,WT,.01);d=PT(d,ab(ab(w)-.125)-.013,YL,.008);
      if(z>0)d=U(d,O(ext(poly((x+.0)/.16,(y-.22)/.16,STAR5)*.16-.012,z-.415,.035,.02),YL),.004);d=U(d,O(hy(hy(x,z)-.49,y-.56)-.045,WT),.006);return U(d,O(hy(hy(x,z)-.35,y+.14)-.03,WT),.006)},
    arm:s=>(x,y,z)=>{let d=straw(cap(x,y,z,-.02,0,0,.085,-.3,.02,.085,.085),x-.04,y,z,5.5);d=U(d,O(smax(tor(x-.09,y+.31,z-.02,.105,.055),-9,.01),GL),.006);const X=(x-.105)/1.22,Y=(y+.47)/1.22,Z=(z-.045)/1.22;return U(d,O(fist(X+.105,Y-.45,Z+.045)*1.2,GL),.012)},
    leg:s=>(x,y,z)=>{let d=straw(cap(x,y,z,0,.03,0,0,-.2,0,.095,.095),x,y,z,5.5);return sneak(d,x,y,z,{c:RD,so:WT,sw:YL,cf:WT})}}})());

MK('dragon','Dragon',(()=>{
  const RD=C('#c4141c',0,.5),RD2=C('#7d0a18',0,.45),BE=C('#ffc56a',0,.4),OR=C('#ff8a0c',0,.4),YL=C('#ffd84a',0,.4),HN=C('#ffe6bd',0,.6),HN2=C('#3a1a12',0,.6),GUM=C('#a81430',0,.8);
  const HO=tube([[.34,.6,-.02,.21],[.6,1.0,-.16,.19],[.98,1.22,-.36,.14],[1.32,1.16,-.44,.085],[1.5,.9,-.34,.02]],26),CR=[];for(let i=0;i<8;i++){const g=(46+i*22)*PI/180,l=.34+.1*sin(PI*(i+1)/9);CR.push([sin(g),cos(g),l])}
  const E={x:.35,y:.2,z:.58,r:.255,ir:C('#ffd21a',0,1),i2:C('#c23a00',0,1),i3:C('#fff29a',0,1),lid:RD2,sl:1,m:'mad'},FF=[[0,.2],[.34,.26],[.72,.56],[.56,.2],[.86,.06],[.58,-.1],[.7,-.44],[.34,-.24],[0,-.2]];
  return (x,y,z)=>{const ax=ab(x);let b=smin(ell(x,y-.08,z+.05,.88,.82,.82),rbox(x,y+.17,z-.66,.52,.28,.56,.25),.26);b=smin(b,ell(ax-.25,y-.05,z-1.08,.17,.15,.16),.1);
    const fade=clamp((.42-z)*3,0,1)*clamp((y+.55)*3,0,1);if(b<.12&&b>-.1&&fade>0)b-=.03*fade*scal(at(x,z)*4.4,-at(y-.1,hy(x,z))*5.2+9);
    let h=O(b,RD);h=UB(h,O(ell(ax-.5,y+.08,z-.5,.25,.2,.26),RD),.12,.2);h=PT(h,.62-y-.3*z,RD2,.5);
    h=UB(h,O(rbox(x,y+.52,z-.5,.46,.15,.56,.14),BE),.08,.03);h=S(h,O(ell(ax-.26,y-.1,z-1.24,.055,.07,.08),RD2),.025);
    h=mouth(h,x,y,z,{y:-.24,w:.49,h:.34,c:.42,k:.06,zz:1,t:.14,b:.12,n:.135,f:[[.35,.22,.062,1]],gm:GUM,mc:C('#ff5a00',0,.5),me:.55,d:.26,tz:.78});
    h=UG(h,smin(cap(ax,y,z,.14,.4,.88,.5,.55,.66,.09,.11),cap(ax,y,z,.5,.55,.66,.86,.78,.28,.1,.015),.03),.07);h=eyes(h,x,y,z,E);
    // cheek spikes, fins behind them
    for(const q of[[.72,-.16,.36,1.02,-.24,.2,.1],[.68,-.4,.36,.94,-.56,.22,.085]])h=U(h,O(cap(ax,y,z,q[0],q[1],q[2],q[3],q[4],q[5],q[6],.01),HN),.03);
    {const [u,w]=R2(ax-.76,z+.14,-.5);if(u>-.2&&ab(w)<.3){let f=O(smax(poly(u,y-.02,FF),ab(w)-.03,.025),OR);f=PT(f,.5-u,RD,.5);let r=1e9;for(const t of[[.72,.56],[.86,.06],[.7,-.44]])r=mn(r,hy(seg2(u,y-.02,0,t[1]*.2,t[0],t[1]),w)-.055+.035*clamp(u/.8,0,1));f=U(f,O(r,RD),.02);h=U(h,f,.03)}}
    // crest
    for(let i=0;i<CR.length;i++){const c=CR[i],t=(y*c[0]+z*c[1]-.78)/c[2];h=U(h,O(cap(x*1.5,y,z,0,c[0]*.74,c[1]*.74-.03,0,c[0]*(.8+c[2]),c[1]*(.8+c[2])-.16,.17,.012)*.8,mx(OR,YL,t)),.02)}
    const o=HO(ax,y,z);h=U(h,O(o[0]+gro(Math.pow(o[1],.8)*13,.022,3)*(1-o[1]*.6),mx(HN,HN2,o[1]*2.2-1)),.02);
    // a stolen crown hangs on one horn
    {const X=x-.86,Y=y-1.19,Z=z+.31;if(len3(X,Y,Z)<.6){const [v,u]=R2(X,Y,.42),q=hy(u,Z),t=at(u,Z);let c=smax(ab(q-.235-.12*v)-.022,ab(v)-.09-.1*Math.pow(ab(cos(t*2.5)),3)*(v>0?1:0),.012);let k=O(c,GOLD);for(let i=0;i<5;i++){const g=i*PI*2/5;k=U(k,O(len3(u-sin(g)*.26,v-.215,Z-cos(g)*.26)-.034,GOLD),.004);k=U(k,O(len3(u-sin(g+.63)*.245,v+.03,(Z-cos(g+.63)*.245))-.034,i%2?C('#e0102a',0,1):C('#12a0ff',0,1)),.002)}h=U(h,k,.002)}}
    return h}})(),(()=>{
  const RD=C('#c4141c',0,.5),RD2=C('#7d0a18',0,.45),BE=C('#ffc56a',0,.4),OR=C('#ff8a0c',0,.4),YL=C('#ffd84a',0,.4),HN=C('#ffe6bd',0,.6);
  const WG=[[-.05,.1],[.3,.78],[1.32,1.06],[1.2,.5],[1.04,.58],[.86,.1],[.7,.24],[.5,-.2],[.3,.0],[-.05,-.14]],TA=tube([[0,.04,-.3,.25],[.12,-.12,-.72,.18],[.55,-.16,-.98,.12],[.98,.02,-.82,.075],[1.12,.24,-.62,.04]],22);
  return {torso:(x,y,z)=>{const b=trunk(x,y,z,{cw:.45,hw:.46,bl:.1}),ax=ab(x);let d=O(b-(z<.1?.02*scal(at(x,z)*4.2,9-y*7):0),RD);if(z>0){const m=e2(x,y-.2,.31,.46);d=U(d,O(smax(b-.022,m,.03)+gro(y*9.5,.03,2),BE),.006)}
      const t=TA(x,y,z);d=U(d,O(t[0],RD),.06);for(let i=0;i<5;i++){const q=i/5,p=[mix(0,.9,q*q),mix(.24,.12,q)+.04,-.42-.55*sin(q*2.4)];}
      {const [u,v]=R2(x-1.15,y-.34,-.3);d=U(d,O(ext(poly(u,v,[[-.06,-.12],[-.23,.04],[-.1,.06],[0,.34],[.1,.06],[.23,.04],[.06,-.12]])-.02,z+.58,.06,.045),OR),.03)}
      {const [u,w]=R2(ax-.16,z+.33,-.42),Y=y-.4;if(u>-.2&&ab(w)<.35){let f=O(smax(poly(u,Y,WG),ab(w+.06*sin(u*7))-.03,.025),OR);f=PT(f,.75-u-.3*Y,RD,.7);let r=smin(seg2(u,Y,0,0,.3,.78)-.06,seg2(u,Y,.3,.78,1.32,1.06)-.05+.03*clamp(u/1.3,0,1),.02);for(const q of[[1.2,.5],[.86,.1],[.5,-.2]])r=mn(r,seg2(u,Y,.3,.78,q[0],q[1])-.036+.02*clamp(u,0,1));f=U(f,O(hy(Mx(0,r+.05),w+.06*sin(u*7))-.05,RD),.015);f=U(f,O(cap(u,Y,w,.3,.8,0,.26,1.0,.02,.05,.008),HN),.01);d=U(d,f,.03)}}
      {const [p,q]=R2(y-.5,z-.06,.5);d=U(d,O(hy(hy(x,q)-.39,p)-.036+.008*sin(at(x,q)*34),GOLD),.003)}if(z>0){d=U(d,O(smax(hy(x,y-.24)-.13,ab(z-.5)-.03,.015),GOLD),.003);d=PT(d,ab(hy(x,y-.24)-.1)-.008,dk(GOLD,.4),.006);d=U(d,O(ext(poly(x/.07,(y-.236)/.07,STAR5)*.07,z-.53,.018,.01),GOLD),.002)}return d},
    arm:s=>(x,y,z)=>{let d=O(sleeve(x,y,z,.15,.135)-.014*scal(at(x-.05,z)*3,y*10)*(z<.05?1:.3),RD);d=U(d,O(paw(x,y,z),RD),.04);return claws(d,x,y,z,HN)},
    leg:s=>(x,y,z)=>{let d=O(pant(x,y,z,.18),RD);return foot(d,x,y,z,RD,HN)}}})());
