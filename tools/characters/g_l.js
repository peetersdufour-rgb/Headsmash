
MK('crystal','Crystal Warrior',(()=>{
  const K1=FX(C('#ff5ad8',0,1),0,.06,-1),K2=FX(C('#8a3dff',0,1),0,.08,-1),T1=FX(C('#2ff0e0',0,1),0,.14,-1),T2=FX(C('#1a9cff',0,1),0,.1,-1),PK=FX(C('#ff3f7a',0,.6),0,.06);
  const GH=gem(44,.98,.88,.9,4).filter(p=>!(p[2]>.5&&ab(p[0])<.8)).concat([[0,0,1,.86],[0,.5,.866,.93],[0,-.45,.893,.92],[.6,0,.8,1.1],[-.6,0,.8,1.1]]);
  const CS=[[[0,.7,.44],[0,.75,.62],.46,.12],[[0,.8,.2],[0,.95,.3],.74,.16],[[.02,.84,-.08],[.04,1,-.08],.96,.18],[[0,.78,-.34],[0,.85,-.55],.78,.16],[[0,.6,-.58],[0,.5,-.85],.58,.14],[[.18,.78,.1],[.5,.85,.1],.42,.1],[[-.18,.78,.0],[-.5,.85,.0],.46,.1],[[.14,.72,-.3],[.45,.7,-.5],.42,.1],[[-.14,.72,-.3],[-.45,.7,-.5],.42,.1]];
  const CG=[[-.2,.5],[.34,.5],[.5,.12],[.36,-.42],[.1,-.58],[-.02,-.14]];
  return (x,y,z)=>{const ax=ab(x),b=facet(x,y,z,GH);let h=O(b,mx(K2,K1,.5+y*.8+.3*n3(x*2.3,y*2.1,z*2.2)));h=blush(h,x,y,z,PK,{x:.62,y:.2,a:.12,b:.08});h=toy(h,x,y,z,{y:-.02});h=grin(h,x,y,z,{y:-.42,w:.17,c:.8,k2:.25,ln:.028});h=brw(h,x,y,z,{x:.37,y:.33,w:.15,r:.05,t:.25,c:K2,h:.07});
    if(y>.3){let d=1e9,i=0;CS.forEach((s,j)=>{const q=shd(x,y,z,s[0],s[1],s[2],s[3]);if(q<d){d=q;i=j}});h=U(h,O(d,i<5?mx(T2,T1,(y-.8)*1.2):T2),.01)}
    // golden circlet with cheek guards
    {const c=smax(smax(b-.075,-(b+.03),.02),ab(y-.5-.1*Mx(0,.4-ax))-.085,.035);h=U(h,O(c,TGOLD),.008);if(ax>.5)h=U(h,O(lay(b,poly(z,y,CG),.075,.035),TGOLD),.008);if(z>.4){h=U(h,O(smax(poly(x/.15,(y-.56)/.2,DIA)*.14,ab(b-.05)-.09,.02),T1),.006);h=U(h,O(smax(ab(poly(x/.15,(y-.56)/.2,DIA)*.14-.02)-.022,ab(b-.05)-.075,.02),TGOLD),.004)}if(ax>.6)h=U(h,O(ell(ax-.96,y-.32,z-.14,.09,.09,.09),T1),.006)}
    return h}})(),(()=>{
  const K1=FX(C('#ff5ad8',0,1),0,.06,-1),K2=FX(C('#8a3dff',0,1),0,.08,-1),T1=FX(C('#2ff0e0',0,1),0,.14,-1),T2=FX(C('#1a9cff',0,1),0,.1,-1),CP=FELT('#16b8b0'),CP2=FELT('#0b6f78'),SK=FELT('#4a1fc0');
  const GT=gem(30,.58,.52,.5,5),GF=gem(22,.23,.24,.23,7),GB=gem(20,.24,.2,.28,9);
  return {torso:(x,y,z)=>{const b=facet(x,y-.14,z,GT),w=bean(x,y,z),a=at(x,z);let d=O(b,mx(K2,K1,.5+y));let c=O(smax(smax(w-.06,-(w+.03),.03),Mx(.14+.1*Mx(0,.3-ab(x))-y,y-.56),.05),TGOLD);d=U(d,c,.01);if(z>0){d=U(d,O(smax(poly(x/.13,(y-.3)/.17,DIA)*.12,ab(w-.05)-.08,.02),T1),.006);d=PT(d,Mx(ab(ab(x)-.26)-.012,ab(y-.36)-.14,.05-w),T2,.008)}
      let k=smax(smax(w-.07-.05*Mx(0,.05-y),-(w+.02),.02),Mx(y-.05,-.24-y),.04);k=smax(k,.035-ab(fr(a*9/(2*PI))-.5)*.42,.02);let K=O(k,SK);K=PT(K,y+.17,TGOLD,.01);d=U(d,K,.01);d=tbelt(d,w,x,y,z,{y:.06,h:.05,c:TGOLD,bk:T1,bw:.12,bh:.1,rd:1,fl:1});return cape(d,x,y,z,{c:CP,i:CP2})},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.15,.14),K2);d=U(d,O(facet(x-.11,y+.44,z-.04,GF),mx(K2,K1,.8+(y+.44)*2)),.012);d=U(d,O(hy(hy(x-.075,z-.025)-.165,y+.24)-.05,TGOLD),.008);d=U(d,O(smax(ell(x-.02,y+.02,z,.25,.2,.25),-.08-y-.0,.03),TGOLD),.01);d=U(d,O(mn(shd(x,y,z,[.05,.06,0],[.5,.8,.05],.36,.085),shd(x,y,z,[.12,.02,-.04],[.9,.45,-.1],.28,.065)),T1),.008);return d},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.17),K2);d=U(d,O(smax(facet(x-.01,y+.29,z-.07,GB),-(y+.425),.01),mx(K2,K1,.9+(y+.3)*2.5)),.012);return U(d,O(hy(hy(x-.008,(z-.03)*.95)-.2,y+.16)-.045,TGOLD),.008)}}})());

MK('galaxy','Galaxy Creature',(()=>{
  const GA=FX(C('#ffffff',0,.92),1),IN=FX(C('#ff8af0',0,.7),0,.2),YE=FX(C('#ffe23a',0,.9),0,.42),PK=FX(C('#ff6ad8',0,.7),0,.22),FA=FX(C('#c9a4ff',0,.75),0,.05);
  const EA=tube([[.56,.42,-.02,.27],[.94,.84,-.06,.24],[1.2,1.3,-.14,.03]],14),AN=tube([[.2,.78,.3,.075],[.26,1.12,.42,.055],[.44,1.4,.5,.05],[.62,1.42,.54,.045]],14);
  const OB=ORBS([[-1.34,.3,.45,.16],[-1.12,.92,.4,.08],[1.5,.42,.35,.1],[-1.08,-.5,.55,.07]],{p:C('#ff9a3c',0,.8),p2:C('#ffe0a0',0,.8),p3:C('#e0552a',0,.8),r:FX(C('#35e6ff',0,.9),0,.38),s:FX(C('#ffe23a',0,.9),0,.45)});
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z),t=EA(ax,y,z),e=smax(t[0],ab(z+.05+.12*(y-.4))-.1,.06);let h=O(smin(b,e,.1),GA);h=PT(h,Mx(t[0]+.1,-(z+.05+.12*(y-.4)),b*-1+.0),IN,.03);h=PT(h,Mx(e2(x,y+.12,.7,.54),-z),FA,.12);h=blush(h,x,y,z,PK,{x:.6,y:.26});h=toy(h,x,y,z,{st:1,b:.28,a:.18});h=grin(h,x,y,z,{k:'open',y:-.37,w:.18,h:.13,c:.6,fg:[[.1,.06,.04]]});h=U(h,O(ell(x,y+.2,z-.95,.06,.045,.05),IN),.01);
    if(z>.2)h=PT(h,Mx(hy(x,y-.6)-.17,.155-hy(x-.075,y-.65)),YE,.01);
    if(y>.6){h=U(h,O(AN(ax,y,z)[0],GA),.03);const [u,v]=R2(ax-.72,y-1.44,-.3);h=U(h,O(smax(poly(u/.19,v/.19,STARR)*.19-.025,ab(z-.55)-.055,.05),YE),.01)}
    return OB(h,x,y,z)}})(),(()=>{
  const GA=FX(C('#ffffff',0,.92),1),IN=FX(C('#ff8af0',0,.7),0,.2),YE=FX(C('#ffe23a',0,.9),0,.42),FA=FX(C('#c9a4ff',0,.75),0,.05),CY=FX(C('#35e6ff',0,.9),0,.28);
  const TA=tube([[0,-.08,-.34,.12],[.24,-.14,-.7,.17],[.7,-.02,-.86,.23],[.98,.36,-.8,.2],[.94,.72,-.72,.07]],20),CT=[[-.2,.3],[-.05,.36],[.08,.24],[.2,.3],[.16,.1],[.02,.04],[.08,.24]];
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,GA);if(z>0){const m=e2(x,y-.12,.33,.38);d=PT(d,m,FA,.05);d=PT(d,Mx(crk(x,y-.02,CT)-.011,m+.03),YE,.006);let s=1e9;for(const p of CT)s=mn(s,hy(x-p[0],y-.02-p[1]));d=PT(d,Mx(s-.034,m+.02),YE,.008)}const t=TA(x,y,z);if(t[0]<.5)d=U(d,O(t[0],mx(GA,CY,t[1]*2.6-1.5)),.03);{const [u,v]=R2(x-.92,y-.86,.25);d=U(d,O(smax(poly(u/.21,v/.21,STARR)*.21-.03,ab(z+.7)-.065,.05),YE),.015)}return d},
    arm:s=>(x,y,z)=>{let d=O(smin(nub(x,y,z,.165,.16),mitt(x,y,z,1.12),.05),GA);return PT(d,.0+(-.36-y)*-1-.0,FA,.12)},
    leg:s=>(x,y,z)=>{let d=O(smax(smin(stub(x,y,z,.19),ell(x-.01,y+.31,z-.09,.22,.15,.3),.05),-(y+.425),.03),GA);d=PT(d,.12-z,FA,.1);if(z>.1)for(const q of[-.1,0,.1])d=PT(d,Mx(e2(x-.01-q,y+.3-ab(q)*.0,.034,.045),.2-z),IN,.01);return d}}})());

MK('hole','Black Hole',(()=>{
  const VO=C('#0a0613',0,.35),W1=FX(C('#fff4d0',0,.6),0,.6),Y1=FX(C('#ffc21a',0,.6),0,.44),O1=FX(C('#ff5a0a',0,.6),0,.32),M1=FX(C('#e01f8a',0,.6),0,.2),P1=FX(C('#5a1fd0',0,.6),0,.14),EY=FX(C('#fff6e0',0,.6),0,.65),CW=VIN('#fffdf8',.4),CB=VIN('#2a2230',.4),CP=VIN('#ffa0b8',.42),PL=C('#35d0ff',0,.8),PL2=C('#1f7ad0',0,.8),RR=C('#ffd27a',0,.8);
  const cs=t=>t<.25?mx(W1,Y1,t*4):t<.55?mx(Y1,O1,(t-.25)*3.33):t<.8?mx(O1,M1,(t-.55)*4):mx(M1,P1,(t-.8)*5);
  return (x,y,z)=>{const R=len3(x,y,z)-.94;let h=O(R,VO);
    if(z>.2){for(const s of[-1,1]){h=PT(h,e2(x-.36*s,y-.02,.17,.27),EY,.012);h=PT(h,e2(x-.62*s,y+.24,.12,.07),M1,.05)}h=PT(h,Mx(ab(y+.36-1.1*x*x)-.026,ab(x)-.17),EY,.01)}
    // the glow behind it and the bright disc it eats
    {const q=hy(x,y),w=q-1.13-.03*sin(at(x,y)*9)-.02*sin(at(x,y)*14+1);h=U(h,O(smax(smax(w,.9-q,.02),ab(z+.2)-.05,.04),cs((q-.92)*3.4)),.02)}
    {const [x1,y1]=R2(x,y,-.13),c=.906,s=.423,v=y1*c+z*s+.1,w=-y1*s+z*c,q=hy(x1,w),a=at(x1,w),t=(q-1.02)/.46+.09*sin(a*3+q*9);if(ab(v)<.4)h=U(h,O(smax(smax(q-1.46-.035*sin(a*6)-.02*sin(a*11+2),1.0-q,.03),ab(v)-.05-.012*sin(q*42+a*2),.035),cs(t)),.012)}
    // a cow and a planet are on their way in
    {const [X,Y]=R2(x-1.12,y-.98,.5),Z=z-.32;if(len3(X,Y,Z)<.7){let k=O(ell(X,Y,Z,.24,.17,.16),CW);k=PT(k,Mx(ell(X-.1,Y-.1,Z-.1,.1,.09,.12)),CB,.01);k=PT(k,ell(X+.12,Y+.04,Z-.12,.07,.08,.1),CB,.01);k=PT(k,ell(X+.02,Y-.12,Z+.1,.12,.08,.1),CB,.01);for(const p of[[.13,.08],[.13,-.08],[-.12,.08],[-.12,-.08]]){k=U(k,O(cap(X,Y,Z,p[0],-.1,p[1],p[0]*1.4,-.27,p[1]*1.2,.045,.04),CW),.02);k=U(k,O(sph(X-p[0]*1.42,Y+.29,Z-p[1]*1.2,.045),CB),.006)}
      let H=O(ell(X+.27,Y-.13,Z-.03,.13,.12,.12),CW);H=U(H,O(ell(X+.33,Y-.08,Z-.1,.09,.065,.085),CP),.02);H=U(H,O(mn(ell(X+.22,Y-.2,Z-.15,.05,.03,.07),ell(X+.22,Y-.2,Z+.1,.05,.03,.07)),CB),.01);for(const q of[-.02,.09])H=bead(H,X+.31+q*-.6,Y-.17,Z-.13+(q>0?.0:.02),.028);k=U(k,H,.015);k=U(k,O(cap(X,Y,Z,.22,.06,0,.36,.18,.02,.022,.03),CB),.01);h=U(h,k,.01)}}
    {const X=x+1.2,Y=y-.86,Z=z-.3;let p=O(sph(X,Y,Z,.15),PL);p=PT(p,sin(X*20+Z*9)*sin(Y*19)-.1,PL2,.1);const [u,v]=R2(X,Y,.4);p=U(p,O(smax(ab(hy(u,Z)-.24)-.035,ab(v)-.022,.015),RR),.005);h=U(h,p,.01)}
    return h}})(),(()=>{
  const VO=C('#0a0613',0,.35),Y1=FX(C('#ffc21a',0,.6),0,.44),O1=FX(C('#ff5a0a',0,.6),0,.32),M1=FX(C('#e01f8a',0,.6),0,.2),W1=FX(C('#fff4d0',0,.6),0,.6);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,VO);if(z>0){const u=x,v=y-.12,r=hy(u,v*1.15),a=at(v,u),q=ab(fr(a*2/(2*PI)-r*2.6)-.5);let m=Mx((q-.17+.28*r)*.3,r-.34);d=PT(d,m,mx(Y1,M1,r*3.2),.03);d=PT(d,r-.075,W1,.03);for(let i=0;i<9;i++){const p=[hs(i,1)*.8-.4,hs(i,2)*.7-.2];d=PT(d,Mx(hy(x-p[0],y-p[1])-.013,.3-r),W1,.006)}}return U(d,O(hy(hy(x,z*1.04)-.4,(y-.5)*.9)-.055,O1),.01)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.165,.15),VO);d=U(d,O(hy(hy(x-.075,z-.025)-.155,y+.27)-.04,Y1),.006);return U(d,O(mitt(x,y,z,1.06),VO),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.18),VO),x,y,z,{c:VO,so:Y1,cf:O1,tp:VO})}})());

MK('cyborg','Cyborg',(()=>{
  const SK=VIN('#eab08a',.42),BL=VIN('#ff7a5a',.42),ME=C('#cdd5e4',.8,.84),ME2=C('#7f8aa4',.8,.78),DK=C('#252a3d',.5,.8),RD=FX(C('#ff1828',0,.9),0,.42),HR=VIN('#19b8ff',.5),HR2=VIN('#0a68c8',.5),YE=C('#ffd21f',.1,.7);
  const RV=[[.3,.62,.72],[.66,.6,.45],[.86,.52,.05],[.3,-.6,.74],[.74,-.55,.38],[.86,.3,.42]].map(d=>{const l=hy(d[0],d[1],d[2]);let r=1;for(let i=0;i<14;i++)r-=pop(d[0]/l*r,d[1]/l*r,d[2]/l*r);return d.map(v=>v/l*r)});
  const SP=[[[-.05,.74,.5],[-.3,1.12,.62],.2],[[-.05,.8,.3],[-.22,1.36,.36],.22],[[-.04,.82,.05],[-.12,1.48,.02],.23],[[-.05,.78,-.2],[-.2,1.4,-.34],.22],[[-.08,.62,-.48],[-.26,1.12,-.76],.22],[[-.4,.62,.36],[-.78,.86,.5],.2],[[-.46,.66,.05],[-.9,.98,.04],.22],[[-.46,.56,-.3],[-.88,.84,-.44],.22],[[-.36,.3,-.6],[-.66,.4,-.94],.22],[[-.7,.3,-.1],[-1.08,.42,-.2],.18]];
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z),sm=.05+.05*(tri(y*1.55+.2)*2-1);let h=O(b,SK);h=U(h,O(ell(x+.98,y+.05,z,.12,.17,.11),SK),.04);h=blush(h,x,y,z,BL,{only:-1});
    // the metal half
    let m=smax(b-.03,sm-x,.02);m+=Mx(gro((y-.44)*.9,.018,40),x>.3&&ab(y+.02)<.42?gro((z-.1)*.7,.018,40):0,ab(y)>.4?0:0);let M=O(m,ME);M=PT(M,Mx(y+.38,sm-x),ME2,.012);h=U(h,M,.004);for(const p of RV)h=U(h,O(sph(x-p[0],y-p[1],z-p[2],.045),ME2),.004);
    h=toy(h,x,y,z,{only:-1});h=brw(h,x,y,z,{only:-1,x:.38,y:.34,w:.14,r:.055,t:.2,c:HR2});
    // laser eye
    if(z>.2){const q=hy(x-.4,y+.03);h=U(h,O(lay(b,ab(q-.215)-.05,.12,.035),ME2),.006);h=PT(h,Mx(q-.19,-9),DK,.01);h=U(h,O(lay(b,q-.13,.085,.06),RD),.006);h=PT(h,ab(q-.165)-.012,RD,.006);h=PT(h,hy(x-.36,y-.03)-.035,WHT,.008)}
    h=grin(h,x,y,z,{k:'open',y:-.4,w:.26,h:.15,c:.5,tt:.05});
    // ear with antenna
    if(x>.6){h=U(h,O(smax(hy(y+.02,z)-.25,ab(x-1.0)-.085,.05),ME2),.01);h=U(h,O(smax(ab(hy(y+.02,z)-.15)-.03,ab(x-1.09)-.03,.02),RD),.005);h=U(h,O(cap(x,y,z,1.04,.12,-.02,1.12,.92,-.12,.04,.028),ME2),.01);h=U(h,O(sph(x-1.13,y-.98,z+.13,.08),RD),.006)}
    // hair on the human side
    if(x<.4){let d=smax(b-.06,Mx(x+.02,hairm(x,y,z,{y:.5,c:.1,z:-.05,b:-.35})),.05);for(const s of SP)d=smin(d,cap(x,y,z,...s[0],...s[1],s[2],.035),.06);h=U(h,O(d,mx(HR2,HR,(y-.3)*1.1)),.015)}
    return h}})(),(()=>{
  const JK=VIN('#23273a',.5),JK2=VIN('#3a4060',.5),SK=VIN('#eab08a',.42),ME=C('#cdd5e4',.8,.84),ME2=C('#7f8aa4',.8,.78),DK=C('#151827',.4,.9),D2=C('#3d4666',.2,.7),RD=FX(C('#ff1828',0,.9),0,.42),RL=VIN('#ff3040',.6),WH=VIN('#f4f6ff',.5),YE=VIN('#ffd21f',.6),GN=FX(C('#2ff07a',0,.9),0,.4);
  const CB=tube([[0,.0,-.42,.045],[-.1,-.2,-.72,.045],[.34,-.26,-.9,.045],[.74,-.08,-.82,.045],[.78,.26,-.74,.045]],22);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,JK);d=PT(d,ab(ab(x)-.36-.1*(y-.2))-.016,RL,.008);d=PT(d,ab(y+.12)-.016,RL,.008);d=U(d,O(hy(hy(x,z*1.04)-.38,(y-.5)*.8)-.095,JK2),.02);
      if(z>0){const u=x-.02,v=y-.17;let k=O(lay(b,rr2(u,v,.24,.135,.05),.08,.03),ME);k=U(k,O(smax(rr2(u-.26,v,.035,.055,.015),ab(b-.03)-.04,.02),ME),.004);k=S(k,O(Mx(rr2(u,v,.195,.09,.03),-(b-.055)),DK),.008);k=PT(k,Mx(rr2(u+.135,v,.032,.062,.012),-(b-.03)),RD,.006);for(const q of[-.045,.045,.135])k=PT(k,Mx(rr2(u-q,v,.032,.062,.012),-(b-.03)),D2,.005);d=U(d,k,.006)}
      if(z<0){d=U(d,O(CB(x,y,z)[0],YE),.01);const X=x-.78,Y=y-.36,Z=z+.72;d=U(d,O(smax(hy(X,Z)-.13+.25*Mx(0,-Y),ab(Y)-.12,.04),YE),.01);d=U(d,O(rbox(ab(X)-.055,Y-.2,Z,.022,.1,.034,.015),ME),.004)}return d},
    arm:s=>(x,y,z)=>{if(s<0){let d=O(nub(x,y,z,.165,.155),JK);d=PT(d,ab(y+.16)-.018,RL,.008);d=tcuff(d,x,y,z,JK2,{r:.15,h:.045,y:.27});return U(d,O(mitt(x,y,z),SK),.01)}
      let d=O(sph(x,y+.01,z,.2),ME2);d=U(d,O(smax(ab(x*.4+y+.03)-.02,sph(x,y+.01,z,.215),.01),RL),.004);d=U(d,O(cap(x,y,z,.02,-.06,.01,.085,-.36,.03,.1,.105),ME2),.02);d=U(d,O(cap(x,y,z,.15,-.1,.06,.2,-.32,.07,.035,.035),ME),.008);d=U(d,O(hy(hy(x-.08,z-.028)-.12,y+.3)-.05,ME),.01);let m=O(mitt(x,y,z,1.14),ME);m=PT(m,ab(y+.47)-.014,DK,.008);return U(d,m,.01)},
    leg:s=>(x,y,z)=>{if(s<0)return shoe(O(stub(x,y,z,.18),JK2),x,y,z,{c:RL,so:WH,cf:WH,tp:WH});let d=O(cap(x,y,z,0,.02,0,.005,-.22,.03,.13,.12),ME2);d=U(d,O(hy(hy(x-.004,z-.02)-.13,y+.1)-.05,ME),.01);let f=O(smax(sup(x-.01,y+.33,z-.08,.215,.13,.28,3),-(y+.425),.02),ME);f=PT(f,Mx(ab(z-.16)-.012),DK,.008);d=U(d,f,.01);return PT(d,Mx(ab(y+.375)-.02),RD,.008)}}})());

MK('reaper','Grim Reaper',(()=>{
  const CL=FELT('#4a3590'),CL2=FELT('#2b1d58'),IN=VIN('#120a22',.3),BO=VIN('#fffaf0',.5),PK=VIN('#ff9ac0',.42),GH=FX(C('#9af5ff',0,.75),0,.18),DW=VIN('#fffdf8',.45),DY=VIN('#ffcf2a',.5),TR=FELT('#8f66f0');
  const TP=tube([[0,.2,-.1,.8],[0,.66,-.16,.58],[.06,1.08,-.4,.37],[.22,1.36,-.74,.2],[.44,1.28,-1.06,.05]],16);
  return (x,y,z)=>{const a=at(x,z),op=e2(x,y+.03,.82,.77);let hd=smin(pop(x,y-.03,z+.1,{w:1.08,h:1.0,d:1.02}),TP(x,y,z)[0],.16)-.014*sin(a*9+y*4)*clamp(.3-z*3,0,1);let h=O(hd,CL);h=PT(h,Mx(ab(op-.06)-.035,.15-z),TR,.01);h=S(h,O(Mx(op,.26-z),IN),.06);
    {const b=pop(x,y+.05,z-.04,{w:.79,h:.72,d:.86});let s=O(b,BO);s=blush(s,x,y,z,PK,{x:.52,y:.24,a:.12,b:.08});s=toy(s,x,y,z,{x:.33,y:.0,b:.27});s=PT(s,Mx(poly(x/.06,-(y+.21)/.07,HEART)*.06,-z),INK,.008);s=grin(s,x,y,z,{y:-.38,w:.24,c:.5,ln:.022});if(z>0)s=PT(s,Mx((ab(fr(x*8.5)-.5)-.07)*.11,ab(y+.38-.5*x*x)-.052,ab(x)-.24),MOU,.008);h=U(h,s,.012)}
    // a daisy on the hood
    {let f=O(petals(x+.56,y-.76,z,9,.115,.05,.09,.6,.045,0,.01),DW);f=U(f,O(ell(x+.56,y-.76,z-.63,.075,.075,.05),DY),.006);h=U(h,f,.008)}
    // a little soul keeps it company
    {const X=x-1.2,Y=y-.7,Z=z-.36;if(len3(X,Y,Z)<.7){let g=O(smin(smax(cap(X,Y,Z,0,.06,0,0,-.16,0,.21,.19),-.2-.045*sin(at(X,Z)*4)-Y,.03),cap(X,Y,Z,.02,.24,0,.1,.36,-.02,.06,.02),.06),GH);g=U(g,O(ell(ab(X)-.21,Y+.02,Z-.03,.06,.05,.05),GH),.03);for(const s of[-1,1]){g=bead(g,X-.08*s,Y-.07,Z-.18,.045);g=PT(g,Mx(e2(X-.135*s,Y+.0,.034,.022),-Z),PK,.015)}g=PT(g,Mx(e2(X,Y+.01,.026,.034),-Z),INK,.008);h=U(h,g,.01)}}
    return h}})(),(()=>{
  const CL=FELT('#4a3590'),CL2=FELT('#2b1d58'),IN=VIN('#120a22',.3),BO=VIN('#fffaf0',.5),TR=FELT('#8f66f0'),RP=VIN('#ffcf6a',.3),SL=FELT('#ff8fc4'),SL2=FELT('#ffd9ec'),LI=FX(C('#ffe04a',0,.9),0,.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z),r=hy(x,z*1.04),zz=.045*(tri(a*9/(2*PI))*2-1),q=smax(smin(b-.05,(r-.43-.17*clamp((.45-y)/.6,0,1.1)-.026*sin(a*9)*clamp((.3-y)*2,0,1))*.93,.06),Mx(-.075-zz-y,y-.56),.04);let d=O(q,CL);d=PT(d,y+.0+zz,CL2,.015);d=PT(d,ab(y-.02+zz)-.014,TR,.008);d=U(d,O(smax(smax(q-.055,-(q+.02),.02),ab(y-.17)-.045,.035)-.008*sin(a*34+y*50),RP),.008);if(z>0){d=U(d,O(mn(sph(x-.13,y-.17,z-.55,.075),cap(x,y,z,.13,.15,.57,.17,.03,.61,.032,.032),cap(x,y,z,.13,.15,.57,.07,.0,.61,.032,.032)),RP),.01);d=U(d,O(mn(sph(x-.17,y-.02,z-.61,.045),sph(x-.07,y+.01,z-.61,.045)),RP),.01)}return d},
    arm:s=>(x,y,z)=>{const c=cap(x,y,z,0,-.02,0,.1,-.3,.04,.17,.25);let d=O(smax(c,-.4-y+.0,.03),CL);d=S(d,O(smax(cap(x,y,z,.05,-.2,.02,.11,-.5,.05,.12,.23),y+.26,.02),IN),.03);d=PT(d,Mx(ab(y+.345)-.022,-c-.05),TR,.008);d=U(d,O(smin(mitt(x,y+.02,z,1.0),cap(x,y,z,.05,-.15,.02,.1,-.42,.04,.075,.08),.03),BO),.01);
      if(s>0){const X=(x-.2)/.78,Y=(y+.5)/.78,Z=(z-.27)/.78,p=hy(X,Z);if(ab(Y)<.7&&p<.6){let l=O(ell(X,Y,Z,.14,.17,.14)*.78,LI);l=U(l,O(mn(cylY(X,Y+.17,Z,.165,.035,.02),cylY(X,Y-.17,Z,.165,.03,.02),cone(X,Y,Z,.19,.3,.13,.05,.02),smax(hy(ab(X)-.11,ab(Z)-.11)-.02,ab(Y)-.17,.01),hy(hy(X,Y-.36)-.075,Z)-.026)*.78,TGOLD),.008);d=U(d,l,.006)}}return d},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.15),BO);let f=O(smax(ell(x-.01,y+.29,z-.14,.24,.19,.33),-(y+.425),.03),SL);for(const q of[-1,1]){f=U(f,O(cap(x,y,z,.01+.08*q,-.13,.16,.01+.25*q,-.27,.22,.05,.065),SL),.02);f=PT(f,Mx(ell(x-.01-.24*q,y+.25,z-.25,.05,.08,.06),.2-z),SL2,.01);f=bead(f,x-.01-.09*q,y+.23,z-.425,.036)}f=U(f,O(sph(x-.01,y+.28,z-.475,.045),SL2),.01);f=U(f,O(hy(hy(x-.005,(z-.03)*.95)-.19,y+.15)-.045,SL2),.01);return U(d,f,.01)}}})());

MK('cloud','Living Thundercloud',(()=>{
  const W=VIN('#f6f8ff',.35),G1=VIN('#98a6d0',.35),G2=VIN('#4b5688',.35),BO=FX(C('#ffd81f',0,.7),0,.36),RA=FX(C('#2fa8ff',0,1),0,.08),PK=VIN('#ff86b4',.42),SU=VIN('#ffcf2a',.5),SU2=FX(C('#ffb01a',0,.6),0,.12);
  const P=[[0,.6,0,.5],[-.46,.54,.04,.4],[.48,.54,.0,.42],[-.86,.12,0,.37],[.88,.1,-.02,.39],[-.7,-.4,.04,.35],[.72,-.42,.0,.35],[0,-.56,.0,.42],[.3,.86,-.1,.33],[-.26,.9,.02,.31],[0,.3,-.66,.46],[.5,.1,-.6,.4],[-.5,.1,-.6,.4],[0,-.35,-.55,.42],[.38,-.62,.26,.28],[-.38,-.62,.26,.28],[.62,.26,.4,.3],[-.62,.26,.4,.3],[.2,.62,.42,.28],[-.2,.62,.42,.28]];
  const cc=y=>y>.1?mx(G1,W,(y-.1)*1.5):mx(G2,G1,(y+.75)*1.2);
  return (x,y,z)=>{const ax=ab(x),q=smin(puffs(x,y,z,P,.05),pop(x,y+.02,z-.03,{w:.84,h:.7,d:.86}),.06);let h=O(q,cc(y));h=blush(h,x,y,z,PK,{x:.6,y:.26});h=toy(h,x,y,z,{x:.36,y:-.02});h=brw(h,x,y,z,{x:.37,y:.33,w:.16,r:.07,t:.34,c:G2});h=grin(h,x,y,z,{y:-.42,w:.17,c:-1.1,ln:.028});
    // lightning ears
    {const [u,v]=R2(ax-.86,y-.98,-.55);h=U(h,O(smax(poly(u/.4,v/.44,BOLT)*.4-.02,ab(z+.02)-.075,.04),BO),.015)}
    // the sun is hiding behind it
    {const X=x-.36,Y=y-1.24,Z=z+.36,l=hy(X,Y),t=at(X,Y);h=U(h,O(smax(l-.34-.07*Mx(0,cos(t*9)),ab(Z)-.07,.04),SU2),.01);let s=O(ell(X,Y,Z-.02,.26,.26,.17),SU);for(const e of[-1,1])s=bead(s,X-.09*e,Y-.04,Z-.165,.036);s=PT(s,Mx(ab(Y+.05-4*X*X)-.011,ab(X)-.05,-Z),MTH,.006);h=U(h,s,.01)}
    // rain
    if(y<-.5)for(const p of[[1.02,-.8,.2],[.8,-1.02,.44],[-1.0,-.82,.24],[-.82,-1.08,.42],[1.12,-1.16,.1],[-1.14,-1.2,.1]])h=U(h,O(smin(sph(x-p[0],y-p[1],z-p[2],.062),cap(x,y,z,p[0],p[1],p[2],p[0],p[1]+.15,p[2],.045,.01),.03),RA),.002);
    return h}})(),(()=>{
  const W=VIN('#f6f8ff',.35),G1=VIN('#98a6d0',.35),G2=VIN('#4b5688',.35),BO=FX(C('#ffd81f',0,.7),0,.36),BT=VIN('#ffc21a',.8),BT2=VIN('#fff6e0',.6);
  const P=[[0,.3,0,.36],[-.3,.16,.04,.28],[.3,.16,.04,.28],[-.22,-.02,.06,.26],[.22,-.02,.06,.26],[0,.0,.14,.29],[0,.1,-.24,.34],[0,.2,.2,.3],[-.2,-.02,-.18,.26],[.2,-.02,-.18,.26]];
  return {torso:(x,y,z)=>{const q=puffs(x,y,z,P,.05);let d=O(q,mx(G2,G1,(y+.3)*1.5));if(z>0)d=U(d,O(smax(poly((x-.0)/.17,(y-.1)/.2,BOLT)*.17-.015,ab(q-.02)-.05,.03),BO),.008);return d},
    arm:s=>(x,y,z)=>O(puffs(x,y,z,[[.0,-.02,0,.18],[.06,-.2,.02,.16],[.1,-.42,.045,.185],[.0,-.4,.12,.1],[.2,-.46,.06,.12],[.1,-.54,.02,.13]],.035),mx(G1,W,(-.1-y)*2.2)),
    leg:s=>(x,y,z)=>{let d=shoe(O(stub(x,y,z,.18),G2),x,y,z,{c:BT,so:BT2,cf:BT,tp:BT});d=U(d,O(cap(x,y,z,0,-.1,.01,.005,-.26,.03,.21,.2),BT),.02);return U(d,O(hy(hy(x,(z-.01)*.98)-.2,y+.06)-.045,BT2),.008)}}})());

MK('holo','Hologram',(()=>{
  const HA=FX(C('#ffffff',0,.9),1,0,1),HB=FX(C('#7f9cff',0,.9),1,0,1),HC=FX(C('#ff9cf2',0,.9),1,.08,1),EY=FX(C('#e8ffff',0,.6),0,.75),CY=FX(C('#19e0ff',0,.9),0,.42),MG=FX(C('#ff4fd8',0,.9),0,.36);
  const SP=[[.1,.84,.4,-.42,.62,.94,.27],[.3,.82,.36,.36,.6,.9,.24],[-.4,.74,.3,-.84,.42,.56,.24],[.56,.72,.2,.88,.42,.5,.22],[.0,.9,.0,-.12,1.42,.12,.3],[.0,.8,-.4,.06,1.16,-.7,.3]];
  const gl=y=>y>.36&&y<.45?.1:0;
  return (x0,y,z)=>{const x=x0-gl(y),b=pop(x,y,z);let h=O(b,HA);h=toy(h,x,y,z,{y:-.04,c:EY,em:.75,nh:1});if(z>.2)h=PT(h,Mx(ab(y+.4-1.0*x*x)-.026,ab(x)-.15),EY,.01);h=blush(h,x,y,z,MG,{x:.62,y:.27});
    // hair
    {let d=smax(b-.07,hairm(x,y,z,{y:.56,c:.1,z:-.02,b:-.5}),.05);for(const s of SP)d=smin(d,cap(x,y,z,s[0],s[1],s[2],s[3],s[4],s[5],s[6],.04),.05);h=U(h,O(d,HB),.015)}
    // headset with cat ears
    const X0=x0,A0=ab(x0);h=U(h,O(smax(hy(hy(X0,y)-1.12,z+.02)-.06,-y,.03),HC),.012);h=U(h,O(smax(hy(y+.04,z)-.29,ab(A0-1.05)-.1,.06),HC),.01);h=U(h,O(smax(ab(hy(y+.04,z)-.17)-.03,ab(A0-1.16)-.03,.02),CY),.005);{const [u,v]=R2(A0-.62,y-1.08,-.5);h=U(h,O(smax(poly(u/.24,v/.3,[[0,1],[-1,-.7],[1,-.7]])*.24-.04,ab(z+.02)-.07,.04),HC),.02);h=PT(h,Mx(poly(u/.13,(v+.02)/.17,[[0,1],[-1,-.7],[1,-.7]])*.13,-(z-.03)),CY,.01)}
    if(X0>.1&&y<0)h=U(h,O(mn(cap(X0,y,z,1.06,-.26,.14,.84,-.56,.66,.042,.042),ell(X0-.74,y+.58,z-.76,.11,.075,.075)),HC),.006);
    // floating symbols
    {const [u,v]=R2(x0-1.34,y-.66,.15);h=U(h,O(smax(poly(u/.16,v/.16,HEART)*.16-.03,ab(z-.4)-.05,.04),MG),.004)}{const [u,v]=R2(x0+1.32,y-.72,-.2);h=U(h,O(smax(poly(u/.16,v/.16,STARR)*.16-.035,ab(z-.35)-.05,.04),CY),.004)}
    return h}})(),(()=>{
  const HA=FX(C('#ffffff',0,.9),1,0,1),HB=FX(C('#7f9cff',0,.9),1,0,1),HC=FX(C('#ff9cf2',0,.9),1,.08,1),CY=FX(C('#19e0ff',0,.9),0,.42),MG=FX(C('#ff4fd8',0,.9),0,.36),DK=C('#1c2036',.6,.85);
  const gl=y=>0;
  return {torso:(x0,y,z)=>{const x=x0-gl(y),b=bean(x,y,z);let d=O(b,HA);d=coat(d,b,x,y,z,{c:HB,in:HB,g:.14,gv:.18,gl:.12,h:-.06,f:.03,t:HC,tr:.03});d=U(d,O(hy(hy(x,z*1.04)-.4,(y-.5)*.8)-.085,HC),.02);if(z>0){const u=x-.02,v=y-.14;d=U(d,O(lay(b,ab(hy(u,v)-.11)-.022,.06,.025),CY),.005);d=PT(d,Mx(poly((u+.0)/.07,v/.07,[[1,0],[-.7,.95],[-.7,-.95]])*.07,.02-z),CY,.008)}return d},
    arm:s=>(x0,y,z)=>{const x=x0-(y>-.24&&y<-.18?.06:0);let d=O(nub(x,y,z,.165,.155),HB);d=tcuff(d,x,y,z,HC,{r:.15,h:.05,y:.28});return U(d,O(mitt(x,y,z,1.04),HA),.01)},
    leg:s=>(x,y,z)=>{let d=shoe(O(stub(x,y-.04,z,.18),HB),x,y-.075,z,{c:HA,so:HC,cf:HC,tp:HC});d=U(d,O(cylY(x-.01,y+.39,z-.06,.32,.034,.02),DK),.004);return U(d,O(hy(hy(x-.01,z-.06)-.29,y+.355)-.026,CY),.004)}}})());

MK('mosh','Mosh the Ram',(()=>{
  const WO=VIN('#fffaf2',.35),WO2=VIN('#cfc6de',.35),FA=VIN('#ffd6ab',.42),MZ=VIN('#fff0dc',.42),DK=VIN('#4a3d66',.45),PK=VIN('#ff8a8a',.42),IN=VIN('#ff9fc0',.42),HN=VIN('#ffb52e',.5),HN2=VIN('#c9720f',.45),MO=VIN('#ff2f9c',.55),MO2=VIN('#ff93d2',.55),NS=VIN('#2b2140',.9),BD=FELT('#fffdf8');
  const WL=fib(74,p=>!(p[2]>.3&&hy(p[0]/.8,(p[1]+.14)/.74)<1)).map((p,i)=>[p[0]*.82,p[1]*.72+.03,p[2]*.76,.24+.03*(i%3)]);
  const HO=tube([[.4,.6,.0,.2],[.86,.94,-.08,.235],[1.28,.74,-.12,.235],[1.42,.22,-.02,.21],[1.24,-.12,.24,.17],[1.04,.02,.5,.115],[1.08,.27,.62,.035]],34);
  const MH=[[.7,.5,.98,.86,.2],[.8,.32,1.3,.62,.24],[.86,.08,1.5,.2,.27],[.84,-.2,1.46,-.3,.27],[.7,-.48,1.24,-.78,.25],[.46,-.7,.86,-1.12,.23]];
  return (x,y,z)=>{const ax=ab(x),q=smin(puffs(x,y,z,WL,.035),ell(x,y,z+.08,.8,.74,.74),.05);let h=O(q,mx(WO2,WO,.72+(y*.5)+(q<.02?0:0)));h=U(h,O(ell(x,y+.1,z-.3,.72,.64,.64),FA),.03);h=U(h,O(ell(x,y+.38,z-.7,.4,.25,.28),MZ),.04);h=blush(h,x,y,z,PK,{x:.56,y:.22,a:.12,b:.08});h=toy(h,x,y,z,{x:.33,y:.04,b:.26,a:.165});h=brw(h,x,y,z,{x:.34,y:.38,w:.15,r:.065,t:.32,c:MO,h:.09});
    h=U(h,O(ell(x,y+.2,z-.98,.13,.09,.08),NS),.01);h=U(h,O(hy(hy(x,y+.31)-.085,z-1.02)-.028,TGOLD),.006);h=grin(h,x,y,z,{k:'open',y:-.47,w:.22,h:.12,c:.6,fg:[[.1,.06,.045]]});
    {const e=ell(...R2(ax-1.04,y+.34,.55),z-.02,.27,.12,.09);h=U(h,O(e,DK),.03);h=PT(h,Mx(ell(...R2(ax-1.08,y+.35,.55),z-.09,.17,.065,.07),-z),IN,.02)}
    // big curled horns, one with a bandage
    {const c=HO(ax,y,z);if(c[0]<.5){let H=O(c[0]+gro(c[1]*17,.026,3)*(1-c[1]*.6),mx(HN,HN2,ab(sin(PI*c[1]*17))<.28?.85:c[1]*.35));if(x>0){H=U(H,O(smax(c[0]-.03-.008*sin(c[1]*150),ab(c[1]-.5)-.05,.02),BD),.006)}h=U(h,H,.03)}}
    // pink mohawk
    if(y>.2||z<-.4){let d=1e9;for(const s of MH)d=smin(d,cap(x,y,z,0,s[0],s[1],0,s[2],s[3],s[4],.05),.08);h=U(h,O(d,mx(MO,MO2,(hy(y,z)-1.0)*1.5)),.02)}
    return h}})(),(()=>{
  const WO=VIN('#fffaf2',.35),WO2=VIN('#cfc6de',.35),VS=FELT('#2f7bff'),VS2=FELT('#1a4fb8'),BL=FELT('#ffd91f'),BK=VIN('#2b2536',.55),JN=FELT('#2a3560'),SN=VIN('#ff3fa0',.6),WH=VIN('#fff8ee',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),n=.02*sin(x*15)*sin(y*14+1)*sin(z*15);let d=O(b-n,WO);d=PT(d,y+.02,JN,.01);d=coat(d,b,x,y,z,{c:VS,in:VS2,g:.15,gv:.18,gl:.12,h:.02,f:.0,t:BL,tr:.022});if(z>0)d=U(d,O(lay(b,poly((x+.32)/.12,(y-.24)/.15,BOLT)*.12-.008,.1,.025),BL),.005);if(z>0&&x>0){const [u,v]=R2(x-.33,y-.24,.2);d=U(d,O(lay(b,poly(u/.095,v/.095,STARR)*.095-.01,.1,.025),SN),.005)}d=tbelt(d,b,x,y,z,{y:-.02,h:.06,c:BK,bk:TGOLD,bw:.12,bh:.1});for(let i=-4;i<5;i++)if(i)d=U(d,O(sph(x-sin(i*.42)*.565,y+.02,z-cos(i*.42)*.525,.03),TSILV),.004);return U(d,O(puffs(x,y,z,[[0,-.06,-.6,.13],[.07,-.02,-.64,.09],[-.07,-.02,-.64,.09],[0,.03,-.62,.09]],.03),WO),.02)},
    arm:s=>(x,y,z)=>{let d=O(puffs(x,y,z,[[0,-.02,0,.18],[.05,-.14,.02,.17],[.08,-.24,.03,.155],[-.03,-.16,.08,.12],[.1,-.1,-.06,.12]],.03),WO);d=tcuff(d,x,y,z,BK,{r:.155,h:.06,y:.3});for(let i=0;i<6;i++){const a=i*PI/3;d=U(d,O(sph(x-.083-sin(a)*.185,y+.3,z-.028-cos(a)*.185,.03),TSILV),.003)}return U(d,O(mitt(x,y,z,1.05),BK),.01)},
    leg:s=>(x,y,z)=>{let d=shoe(O(stub(x,y,z,.18),JN),x,y,z,{c:SN,so:WH,cf:WH,tp:SN});if(z>.1)d=PT(d,Mx(ab(ab(x-.01)-.0)-.08,(ab(fr(y*11+.2)-.5)-.16)*.09,-.31-y,.24-z),WH,.006);return d}}})());

RARE('whiho','White Hole','hole',{'#0a0613':C('#ffffff',0,.7),'#fff4d0':C('#ffffff',0,.6),'#ffc21a':C('#7af0ff',0,.7),'#ff5a0a':C('#1f8aff',0,.7),'#e01f8a':C('#6a3dff',0,.7),'#5a1fd0':C('#d04dff',0,.7),'#fff6e0':C('#0a0618',0,.95),'#35d0ff':C('#ff6ad0',0,.8),'#1f7ad0':C('#c42a9a',0,.8),'#ffd27a':C('#ffe89a',0,.8)});

RARE('reagf','Ghostfire Reaper','reaper',{'#4a3590':C('#16243c',.05,.5),'#2b1d58':C('#080f1e',.05,.5),'#8f66f0':FX(C('#0affc0',0,.8),0,.34),'#120a22':FX(C('#0a6a58',0,.5),0,.1),'#fffaf0':FX(C('#b8ffe8',0,.7),0,.1),'#ff9ac0':FX(C('#0affc0',0,.7),0,.2),'#9af5ff':C('#ff8a1f',0,.8),'#fffdf8':FX(C('#2affcc',0,.7),0,.28),'#ffcf2a':C('#ffffff',0,.6),'#ffcf6a':FX(C('#0affc0',0,.7),0,.22),'#ffe04a':C('#0affc0',0,.9),'#ff8fc4':C('#1c3050',.05,.5),'#ffd9ec':FX(C('#0affc0',0,.7),0,.22),TGOLD:C('#8fa6c8',.8,.85)},{rep:[["s=toy(s,x,y,z,{x:.33,y:.0,b:.27})","s=toy(s,x,y,z,{x:.33,y:.0,b:.27,st:1})"]],ex:(()=>{const F1=FX(C('#00c890',0,.8),0,.22),F2=FX(C('#a8ffe0',0,.8),0,.42),FL=[[[-.1,.9,.1,.22],[-.3,1.24,.12,.15],[-.22,1.52,.04,.03]],[[.12,.94,.06,.24],[.1,1.36,.08,.17],[.24,1.74,.0,.03]],[[.44,.8,-.02,.2],[.62,1.1,.0,.14],[.56,1.38,-.06,.03]],[[-.5,.72,-.06,.2],[-.76,.98,-.04,.14],[-.72,1.24,-.1,.03]]].map(p=>tube(p,10));return (h,x,y,z)=>{if(y<.5)return h;let d=1e9,t=0;for(const f of FL){const q=f(x,y,z);if(q[0]<d)t=q[1];d=d>1e8?q[0]:smin(d,q[0],.06)}return U(h,O(d,mx(F1,F2,t*1.5-.3)),.05)}})()});

RARE('clora','Rainbow Storm','cloud',{'#f6f8ff':FX(C('#ffffff',.06,.8),0,.02,1),'#98a6d0':FX(C('#f4eaff',.06,.8),0,.02,1),'#4b5688':FX(C('#e0ccff',.06,.8),0,.02,1),'#ffd81f':C('#ff2fb8',0,.85),'#2fa8ff':C('#ffffff',0,1),'#ff86b4':FX(C('#ff5fd0',0,.8),0,.15),'#ffcf2a':C('#ffe45a',0,.8),'#ffb01a':C('#ff8a1f',0,.7),'#ffc21a':C('#7a3dff',.05,.92),'#fff6e0':C('#ffffff',0,.7)},{rep:[["h=toy(h,x,y,z,{x:.36,y:-.02})","h=toy(h,x,y,z,{x:.36,y:-.02,st:1})"]]});

RARE('moinf','Inferno Mosh','mosh',{'#fffaf2':FX(C('#5a2c30',0,.5),-1),'#cfc6de':FX(C('#341a20',0,.5),-1),'#ffd6ab':C('#3a222c',0,.5),'#fff0dc':C('#5a3440',0,.5),'#4a3d66':C('#241418',0,.6),'#ff8a8a':FX(C('#ff5a05',0,.8),0,.18),'#ff9fc0':FX(C('#ff5a05',0,.8),0,.2),'#ffb52e':C('#2c2230',.45,.88),'#c9720f':FX(C('#ff5a05',0,.8),0,.4),'#ff2f9c':FX(C('#ff4a05',0,.8),0,.26),'#ff93d2':FX(C('#ffd21a',0,.8),0,.44),'#2b2140':C('#120a10',0,.95),'#fffdf8':C('#c01f1f',0,.4),'#2f7bff':C('#1c1218',.25,.88),'#1a4fb8':C('#0e080c',.2,.85),'#ffd91f':FX(C('#ff8a05',0,.8),0,.42),'#2b2536':C('#140d12',.3,.9),'#2a3560':C('#1c1218',0,.5),'#ff3fa0':C('#e0281a',.05,.88),'#fff8ee':C('#ffb52e',.1,.8)},{rep:[["h=toy(h,x,y,z,{x:.33,y:.04,b:.26,a:.165})","h=toy(h,x,y,z,{x:.33,y:.04,b:.26,a:.165,c:NE,em:.5,nh:1})"],["const WO=VIN('#fffaf2',.35),WO2=VIN('#cfc6de',.35),FA=","const NE=FX(C('#ffd83a',0,.7),0,.5),WO=VIN('#fffaf2',.35),WO2=VIN('#cfc6de',.35),FA="]]});
