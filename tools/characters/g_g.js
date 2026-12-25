
MK('fire','Firefighter',(()=>{
  const SK=VIN('#ffc299',.42),BL=VIN('#ff7d62',.42),RD=VIN('#e81f1f',.75),RD2=VIN('#a90f18',.6),HR=VIN('#5a2f1a',.45),SO=VIN('#8a6a62',.3),FL=VIN('#ff5a14',.7),FL2=VIN('#ffe04a',.7),KT=VIN('#ff9d3c',.4),KT2=VIN('#d96a14',.4),KW=VIN('#fff2dc',.4),PK=VIN('#ff7f98',.5);
  const SHD=round([[-.27,.21],[0,.28],[.27,.21],[.26,-.06],[0,-.31],[-.26,-.06]],2),FLM=round([[.02,.21],[.07,.07],[.12,.11],[.15,-.03],[.09,-.16],[-.07,-.17],[-.15,-.04],[-.12,.07],[-.07,.02]],3);
  const TA=tube([[.0,1.2,-.4,.06],[-.26,1.14,-.6,.065],[-.56,1.04,-.5,.06],[-.7,.98,-.22,.055],[-.62,1.06,.0,.045]],18);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);if(z<.4)h=U(h,O(smax(smax(b-.045,z-.2,.05),-.3-y,.06),HR),.01);
    h=blush(h,x,y,z,BL,{y:.24});h=PT(h,Mx(e2(...R2(x-.5,y+.6,.35),.13,.045),-z),SO,.05);h=PT(h,Mx(e2(...R2(x+.62,y+.42,-.3),.12,.04),-z),SO,.05);
    h=toy(h,x,y,z,{y:-.06});h=U(h,O(ell(x,y+.26,z-.94,.085,.07,.07),BL),.02);h=grin(h,x,y,z,{k:'open',y:-.41,w:.21,h:.16,c:.4,tt:.05});h=brw(h,x,y,z,{y:.31,w:.12,r:.055,t:.12,c:HR});
    if(y>.15){const r=hy(x,z+.02),a=at(x,z);let H=smax(sup(x,y-.42,z+.02,1.0,.76,.99,2.3),.36-y,.05);H-=.03*Math.pow(ab(cos(a*3)),10)*clamp((y-.5)*4,0,1)*clamp(r*3-.5,0,1);let q=O(H,RD);
      const R=hy(x*1.02,z<0?z*.82:z*.98),bY=y-.45-.07*x*x+.13*Mx(0,-z-.4);q=U(q,O(smax(R-1.18,ab(bY)-.05,.05),RD),.05);q=U(q,O(hy(R-1.18,bY)-.062,RD2),.008);
      if(z>0){const F=H,v=y-.87;q=U(q,O(lay(F,poly(x,v,SHD),.085,.04),TGOLD),.008);q=U(q,O(lay(F,poly(x*.92,v*.92+.005,FLM),.12,.03),FL),.006);q=PT(q,poly(x*1.75,(v+.07)*1.75,FLM),FL2,.012)}h=U(h,q,.01)}
    // the kitten from the tree
    {const X=x-.06,Y=y-1.4,Z=z-.12;if(len3(X,Y+.1,Z+.2)<1.1){const [eu,ev]=R2(ab(X)-.155,Y-.18,-.3);let k=ell(X,Y+.2,Z+.3,.25,.17,.32);k=smin(k,sup(X,Y,Z,.25,.2,.2,2.2),.06);k=smin(k,cap(eu,ev,Z,0,-.04,0,0,.11,0,.075,.022),.03);k=smin(k,ell(ab(X)-.13,Y+.23,Z-.1,.075,.065,.12),.02);const t=TA(x,y,z);k=smin(k,t[0],.04);let K=O(k,KT);
      K=PT(K,Mx((ab(fr(Z*5.4+.1)-.5)-.2)*.18,Z+.12),KT2,.02);K=PT(K,Mx(ab(fr(X*8.5+.5)-.5)*.118-.018,.09-Y,-Z),KT2,.012);K=PT(K,Mx((ab(fr(t[1]*6)-.5)-.2)*.2,t[0]-.02),KT2,.02);K=PT(K,Mx(e2(X,Y+.09,.12,.075),-Z),KW,.02);K=PT(K,Mx(e2(ab(X)-.13,Y+.24,.07,.05),.05-Z),KW,.02);
      for(const s of[-1,1])K=bead(K,X-.1*s,Y+.0,Z-.185,.042);K=U(K,O(ell(X,Y+.065,Z-.21,.026,.02,.02),PK),.004);h=U(h,K,.01)}}
    return h}})(),(()=>{
  const CO=FELT('#2c3557'),CO2=FELT('#1f2644'),YL=FX(C('#e2ff1f',0,.4),0,.12),SV=C('#e3ebf5',.35,.6),BT=VIN('#23202e',.75),GL=VIN('#ffb319',.42),SO=VIN('#ffcf1a',.5);
  const st=(d,v)=>{d=PT(d,ab(v)-.07,YL,.01);return PT(d,ab(v)-.028,SV,.01)};
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.48,h:.54});let d=O(b,CO2),j=st(O(jak(b,x,y,z,-.21),CO),y+.05);if(z>0){j=PT(j,ab(x)-.009,CO2,.01);const F=D(j);for(const v of[.37,.2])j=U(j,O(lay(F,rr2(x,y-v,.12,.038,.03),.045,.025),TGOLD),.004);j=U(j,O(lay(F,rr2(x-.31,y-.24,.085,.075,.02),.03,.02),CO2),.004)}d=U(d,j,.008);return collar(d,x,y,z,{c:CO,h:.7,g:.1})},
    arm:s=>(x,y,z)=>{let d=st(O(nub(x,y,z,.18,.175),CO),y+.15);d=tcuff(d,x,y,z,GL,{r:.155,h:.05,y:.27});return U(d,O(mitt(x,y,z,1.06),GL),.01)},
    leg:s=>(x,y,z)=>{let d=st(O(stub(x,y,z,.2),CO),y+.05);return shoe(d,x,y,z,{c:BT,cf:BT,so:SO})}}})());

MK('doctor','Doctor',(()=>{
  const SK=VIN('#b3693f',.42),BL=VIN('#ff6a52',.42),HR=VIN('#33182a',.5),BD=VIN('#19c2cf',.5),MR=C('#eaf2fb',.8,.9),GH=C('#8fa3bd',.6,.75),TH=VIN('#ffffff',.8),RED=VIN('#ff2f45',.7),DK=C('#2a3350',.2,.6);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=U(h,O(smax(b-.06,hairm(x,y,z,{y:.6,c:.45,z:.12,b:-.3}),.05),HR),.012);
    // two buns
    {let q=sph(ax-.74,y-.86,z+.1,.34)-.014*sin(at(ax-.74,y-.86)*3+len3(ax-.74,y-.86,z+.1)*20);h=U(h,O(q,HR),.02);h=U(h,O(hy(hy(...R2(ax-.6,z+.08,0))-.0,9)-0,HR),.001);const [u,v]=R2(ax-.6,y-.68,.72);h=U(h,O(tor(u,v,z+.08,.2,.055),BD),.006)}
    h=blush(h,x,y,z,BL);h=toy(h,x,y,z,{y:-.03});h=U(h,O(ell(x,y+.2,z-.95,.085,.07,.07),SK),.03);h=grin(h,x,y,z,{y:-.42,w:.18,c:.7});h=brw(h,x,y,z,{y:.33,w:.11,r:.045,t:-.1,c:HR,cv:-.4});
    // thermometer in the mouth
    {let t=O(cap(x,y,z,.05,-.42,.86,.42,-.36,1.2,.045,.055),TH);t=PT(t,Mx(ab(y+.39-.17*(x-.23))-.013,x-.36,.1-x,-(z-.9+0*x)),RED,.008);t=U(t,O(sph(x-.43,y+.358,z-1.21,.07),RED),.01);h=U(h,t,.004)}
    // head mirror
    h=U(h,O(smax(b-.095,ab(y-.52+.0*x)-.06,.04),BD),.006);{const X=x-.2,Y=y-.66,Z=z-.93;if(len3(X,Y,Z)<.6){const [v,w0]=R2(Y,Z,-.3),[u,w]=R2(X,w0,-.12);let m=O(smax(cylZ(u,v,w,.27,.045,.03),-sph(u,v,w-.42,.42),.01),MR);m=U(m,O(hy(hy(u,v)-.26,w)-.04,GH),.006);m=PT(m,hy(u,v)-.055,DK,.01);h=U(h,m,.008)}}
    return h}})(),(()=>{
  const WT=FELT('#fbfdff'),WT2=FELT('#c3d2e2'),SC=FELT('#19c2cf'),SC2=FELT('#1391a4'),SK=VIN('#b3693f',.42),TU=VIN('#2f3658',.75),HE=VIN('#ff4f78',.6),SH=VIN('#ffffff',.5);
  const ST=tube([[-.3,.56,.12,.036],[-.29,.38,.45,.038],[-.13,.2,.6,.038],[.13,.2,.6,.038],[.29,.38,.45,.038],[.3,.56,.12,.036]],24),ST2=tube([[0,.19,.6,.038],[.02,.1,.64,.038],[.05,.0,.65,.038]],8);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,SC);if(z>0)d=PT(d,ab(x)-.55*(y-.32),SK,.012);d=coat(d,b,x,y,z,{c:WT,in:WT2,g:.15,gv:.42,gl:.1,h:-.22,f:.24});d=collar(d,x,y,z,{c:WT,h:.68,g:.16});
      if(z>0){const u=x-.33,v=y-.1;d=U(d,O(lay(b,rr2(u,v,.11,.1,.03),.1,.02),WT2),.004);d=U(d,O(lay(b,poly(u/.06,v/.06,HEART)*.06,.125,.02),HE),.004);for(const v of[-.02,-.14])d=btn(d,x,y,z,-.22,v,.57,.045,SC2);d=U(d,O(mn(ST(x,y,z)[0],ST2(x,y,z)[0]),TU),.006);let q=O(cylZ(x-.05,y+.06,z-.655,.1,.035,.025),TSILV);q=PT(q,Mx(hy(x-.05,y+.06)-.055,.66-z),TU,.01);d=U(d,q,.006)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.175,.17),WT);d=tcuff(d,x,y,z,WT2,{r:.155,h:.045,y:.27});return U(d,O(mitt(x,y,z),SK),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.19),SC),x,y,z,{c:SH,so:SC2})}})());

MK('builder','Construction Worker',(()=>{
  const SK=VIN('#f2a873',.42),BL=VIN('#ff7a5e',.42),YL=VIN('#ffc414',.72),YL2=VIN('#e69500',.6),OR=VIN('#ff5f14',.6),BK=VIN('#2b2a3f',.55),HR=VIN('#5a3018',.4),SB=VIN('#c9835a',.35),PL=VIN('#ffe2bd',.3),BR=VIN('#ffe2b0',.3),BR2=VIN('#d98f3c',.35),LT=VIN('#5fd03a',.45),HM=VIN('#ff8fa3',.45),CH=VIN('#ffb81a',.5),OL=VIN('#7ea82a',.8);
  const TR=round([[-.34,-.24],[.36,-.22],[.0,.36]],1);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=PT(h,smax(e2(x,y+.56,.72,.36),-(y+.24+.5*x*x)*0-9,.01),SB,.1);if(z<.4)h=U(h,O(smax(smax(b-.045,z-.18,.05),-.25-y,.06),HR),.01);
    h=blush(h,x,y,z,BL,{y:.24});h=toy(h,x,y,z,{y:-.06});h=U(h,O(ell(x,y+.24,z-.95,.13,.1,.1),BL),.02);h=PT(h,Mx(rr2(...R2(x,y+.2,.15),.12,.035,.03),.95-z),PL,.012);h=grin(h,x,y,z,{y:-.46,w:.24,c:.5,ln:.028});if(z>.3)h=U(h,O(smax(rr2(x+.09,y+.5,.05,.05,.025),b-.035,.03),TTH),.005);h=brw(h,x,y,z,{y:.31,w:.15,r:.07,t:.1,c:HR});
    if(y>.1){let H=smax(sup(x,y-.42,z+.02,.99,.68,.98,2.4),.38-y,.05);const rg=clamp((.1-ab(x))*14,0,1)*.055+clamp((.07-ab(ax-.36))*14,0,1)*.04;H-=rg*clamp((y-.52)*6,0,1);let q=O(H,YL);const f=clamp(z*1.4,0,1),bY=y-.43-.06*x*x+.05*f;q=U(q,O(smax(hy(x,z<0?z:z*.86)-1.11,ab(bY)-.048,.05),YL),.05);if(z>0)q=U(q,O(lay(H,e2(x,y-.7,.17,.14),.07,.03),BK),.006),q=PT(q,Mx(poly(x/.09,(y-.7)/.09,STARR)*.09,-z),YL,.01);h=U(h,q,.01)}
    // ear protection
    {let c=O(sup(ax-1.04,y+.06,z+.02,.17,.31,.28,2.7),OR);c=U(c,O(sup(ax-.93,y+.06,z+.02,.1,.33,.3,2.7),BK),.006);c=PT(c,Mx(ab(ax-1.13)-.0+.0-.02,hy(y+.06,z+.02)-.0)-9*0,OR,.01);const q=hy(x,(y+.02)*.93)-1.13;c=U(c,O(smax(smax(ab(q)-.035,ab(z+.02)-.09,.03),-.02-y,.03),BK),.02);h=U(h,c,.008)}
    // lunch: a sandwich
    if(y>.95){const X=x+.05,Z=z-.0,[u,v]=R2(X,Z,.5),Y=y-1.13,m=poly(u,v,TR);let s=O(smax(ab(Y-.05)-.05,m,.035),BR);s=PT(s,-(m+.02)-0,BR,.01);const wv=.03*sin(at(u,v)*11);s=U(s,O(smax(ab(Y-.125-wv*.6)-.028,m-.06-wv,.02),LT),.006);s=U(s,O(smax(ab(Y-.17)-.022,m-.035,.02),HM),.004);s=U(s,O(smax(ab(Y-.205+.3*Mx(0,m))-.018,m-.05,.015),CH),.004);s=U(s,O(smax(ab(Y-.275)-.055,m,.035),BR),.006);s=PT(s,Mx(-(m+.018),ab(ab(Y-.165)-.112)-.04),BR2,.02);s=U(s,O(cap(X,Y,Z,0,.3,0,0,.5,0,.018,.018),BR2),.004);s=U(s,O(sph(X,Y-.46,Z,.075),OL),.004);s=PT(s,len3(X-.03,Y-.47,Z-.07)-.03,OR,.008);h=U(h,s,.008)}
    return h}})(),(()=>{
  const SH=FELT('#2f7de0'),VS=VIN('#ff5f14',.4),YS=FX(C('#e2ff1f',0,.5),0,.12),SV=C('#e3ebf5',.35,.6),BE=VIN('#7a4420',.45),JN=FELT('#2f4a86'),GL=VIN('#ffc414',.42),GL2=VIN('#7a4420',.42),BT=VIN('#c9802e',.45),SK=VIN('#f2a873',.42),BK=VIN('#2b2a3f',.55);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.49,h:.55}),ax=ab(x);let d=O(b,JN);d=PT(d,.02-y,SH,.01);d=coat(d,b,x,y,z,{c:VS,in:BK,g:.13,gv:.1,gl:.0,h:-.03,f:.02});const on=-(b-.03);let m=Mx(on,ab(y-.13)-.06);if(z>0||1)m=mn(m,Mx(on,ab(ax-.3)-.055,.13-y));d=PT(d,m,YS,.01);d=PT(d,Mx(on,mn(ab(y-.13)-.024,Mx(ab(ax-.3)-.02,.13-y))),SV,.01);
      d=tbelt(d,b,x,y,z,{y:-.08,h:.065,c:BE,bk:TSILV,bw:.11,bh:.095});if(z>0){let q=O(rbox(x-.36,y+.12,z-.47,.1,.095,.075,.04),GL);q=PT(q,Mx(hy(x-.36,y+.12)-.055,.5-z),BK,.01);d=U(d,q,.008);let p=O(smax(rbox(x+.34,y+.17,z-.43,.13,.13,.09,.04),0*x-9,.01),BE);p=U(p,O(cap(x,y,z,-.37,-.05,.45,-.39,.12,.47,.03,.03),TSILV),.004);d=U(d,p,.008)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.165,.15),SK);d=U(d,O(smax(cap(x,y,z,0,0,0,.06,-.16,.02,.195,.2),-.13-y,.03),SH),.008);d=tcuff(d,x,y,z,GL2,{r:.15,h:.045,y:.28});return U(d,O(mitt(x,y,z,1.08),GL),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.2),JN),x,y,z,{c:BT,cf:BT,so:BK})}})());

MK('magic','Magician',(()=>{
  const SK=VIN('#ffcfa8',.42),BL=VIN('#ff8a8a',.42),HR=VIN('#3a1f2e',.5),HT=VIN('#33235c',.6),BD=VIN('#ff2f62',.6),WH=VIN('#ffffff',.42),PK=VIN('#ff9fba',.42),CR=VIN('#fffdf6',.7),RD=VIN('#ff2338',.7),IN=C('#160c2a',0,.3);
  const MU=tube([[0,-.3,.97,.05],[.18,-.37,.96,.066],[.38,-.33,.9,.05],[.5,-.18,.86,.036],[.44,-.08,.89,.03],[.36,-.12,.92,.026]],30),E1=tube([[-.11,1.36,.22,.075],[-.18,1.6,.2,.095],[-.21,1.84,.18,.05]],10,1.6),E2=tube([[.11,1.36,.22,.075],[.22,1.6,.22,.095],[.4,1.68,.26,.09],[.52,1.55,.32,.05]],14,1.6);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=U(h,O(smax(b-.055,hairm(x,y,z,{y:.5,c:.2,z:.12,b:-.38}),.05),HR),.012);h=blush(h,x,y,z,BL);h=toy(h,x,y,z,{y:-.02});h=U(h,O(ell(x,y+.18,z-.95,.09,.075,.075),SK),.03);
    h=U(h,O(MU(ax,y,z)[0],HR),.01);h=U(h,O(cap(x,y,z,0,-.56,.86,.0,-.84,.95,.1,.025),HR),.02);h=grin(h,x,y,z,{y:-.47,w:.1,c:1.2});h=brw(h,x,y,z,{x:.38,y:.34,w:.14,r:.045,t:.32,c:HR});
    // top hat with somebody inside
    if(y>.2){const [X,Y0]=R2(x,y-.42,.06),Y=Y0,r=hy(X,z*1.02),bY=Y-.05-.17*X*X+.05*z*z*0;let q=O(smax(r-1.14,ab(bY)-.045,.045),HT);q=U(q,O(hy(r-1.13,bY)-.055,BD),.006);const w=.83+.07*sq(clamp((Y-.1)/.6,0,1.2));let c=smax(r-w,Mx(-Y,Y-.62),.05);c=smax(c,-smax(r-w+.09,.38-Y,.03),.03);let C1=O(c,HT);C1=PT(C1,Mx(r-w+.045,-(Y-.45)),IN,.012);C1=PT(C1,Mx(ab(Y-.17)-.085,-(r-.5)),BD,.012);C1=U(C1,O(hy(r-w+.02,Y-.62)-.05,HT),.01);q=U(q,C1,.04);
      {const [u,v]=R2(x-.6,y-.88,-.28),[p,w2]=R2(u,z-.74,.62);let k=O(smax(rr2(p,v,.13,.2,.035),ab(w2)-.022,.015),CR);k=PT(k,Mx(poly((p)/.075,(v)/.075,HEART)*.075,-w2),RD,.008);q=U(q,k,.004)}h=U(h,q,.01)}
    // the rabbit
    if(y>.85){const Y=y-1.17,Z=z-.3;let r=sup(x,Y,Z,.34,.28,.29,2.2);r=smin(r,E1(x,y,z)[0],.03);r=smin(r,E2(x,y,z)[0],.03);r=smin(r,ell(ab(x)-.07,Y+.09,Z-.24,.09,.07,.07),.02);let K=O(r,WH);for(const E of[E1,E2]){const t=E(x,y,z);K=PT(K,Mx(t[0]+.028,.03-Z+0*t[1]),PK,.02)}for(const s of[-1,1])K=bead(K,x-.145*s,Y-.03,Z-.26,.06);K=U(K,O(ell(x,Y+.035,Z-.325,.035,.027,.025),PK),.006);K=PT(K,Mx(e2(ab(x)-.2,Y+.07,.05,.035),-Z),PK,.03);K=U(K,O(ell(ab(x)-.3,y-1.06,z-.82,.09,.08,.09),WH),.004);h=U(h,K,.004)}
    return h}})(),(()=>{
  const SU=VIN('#33235c',.45),SU2=VIN('#20143f',.45),BD=VIN('#ff2f62',.55),WT=FELT('#ffffff'),WT2=FELT('#d8d2ea'),GV=VIN('#ffffff',.45),SH=VIN('#1d1430',.85);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,SU2);d=PT(d,Mx(-y+.05,.0-z),WT,.012);d=PT(d,Mx(ab(y-.02)-.075,-z),BD,.012);d=coat(d,b,x,y,z,{c:SU,in:SU2,g:.12,gv:.42,gl:.5,h:-.2,f:.16,t:BD,tr:.022});if(z>0)for(const v of[.18,.3])d=btn(d,x,y,z,0,v,.47-.08*(v-.18),.035,BD);
      if(z>0){const [u,v]=[ab(x),y-.5];d=U(d,O(smin(ell(u-.13,v,z-.47,.12,.095,.06),sph(u,v,z-.49,.06),.015),BD),.008)}return cape(d,x,y,z,{c:SU,i:BD,h:-.33,t:null})},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.17,.165),SU);d=tcuff(d,x,y,z,WT,{r:.145,h:.045,y:.28});d=U(d,O(mitt(x,y,z),GV),.01);return btn(d,x,y,z,.23,-.27,.05,.0,TGOLD)},
    leg:s=>(x,y,z)=>{let d=shoe(O(stub(x,y,z,.185),SU2),x,y,z,{c:SH,so:BD,tp:GV});return d}}})());

MK('dj','DJ',(()=>{
  const SK=VIN('#9a5c3a',.42),BL=VIN('#ff5f78',.42),HP=VIN('#2c2550',.75),CY=FX(C('#12d8ff',0,.9),0,.42),PI=FX(C('#ff1f9a',0,.7),0,.16),PU=FX(C('#6a2bff',0,.7),0,.14),HR=VIN('#2a1630',.45),CU=VIN('#ff2f8f',.5);
  const SP=[];for(let i=0;i<7;i++){const t=.62-.36*i;SP.push([Math.sin(t)*.72,Math.cos(t)*.72,Math.sin(t)*(1.3-.02*i),Math.cos(t)*(1.38+.1*Math.sin(i*.9)-.05*i),.25])}
  const SDE=[];for(let i=0;i<6;i++){const t=.42-.4*i;SDE.push([Math.sin(t)*.8,Math.cos(t)*.74,Math.sin(t)*1.16,Math.cos(t)*1.1])}
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=PT(h,hairm(x,y,z,{y:.52,c:.12,z:.12,b:-.3}),HR,.03);
    {let q=1e9;for(const s of SP)q=smin(q,cap(x*.9,y,z,0,s[1],s[0],0,s[3],s[2]-.06,s[4],.05),.05);for(const s of SDE)q=smin(q,cap(ax,y,z,.2,s[1],s[0],.36,s[3],s[2]-.06,.19,.04),.05);if(q<.5)h=U(h,O(q,mx(PI,PU,(hy(y,z)-.86)*2.1)),.012)}
    h=blush(h,x,y,z,BL,{x:.6});h=toy(h,x,y,z,{y:-.03});h=U(h,O(ell(x,y+.2,z-.95,.095,.075,.075),SK),.03);h=grin(h,x,y,z,{k:'open',y:-.37,w:.27,h:.17,c:.35,tt:.055});h=brw(h,x,y,z,{y:.31,w:.13,r:.05,t:.05,c:HR,up:.06});
    // headphones
    {const r=hy(x,(y+.02)*.94);let q=O(smax(smax(ab(r-1.11)-.055,ab(z+.02)-.13,.05),-.02-y,.03),HP);q=PT(q,Mx(ab(z+.02)-.035,1.12-r),CY,.008);let c=O(cylX(ax-1.05,y+.06,z+.02,.36,.13,.08),HP);c=U(c,O(cylX(ax-.92,y+.06,z+.02,.34,.09,.08),CU),.008);const R=hy(y+.06,z+.02);c=U(c,O(hy(R-.25,ax-1.18)-.04,CY),.005);c=U(c,O(smax(poly((z+.02)/.13,(y+.06)/.13,STARR)*.13,ab(ax-1.18)-.035,.02),CU),.005);q=U(q,c,.02);h=U(h,q,.008)}
    return h}})(),(()=>{
  const HD=FELT('#2c2550'),HD2=FELT('#1d1838'),SK=VIN('#9a5c3a',.42),CY=FX(C('#12d8ff',0,.9),0,.42),G1=FX(C('#1fff6a',0,.7),0,.3),G2=FX(C('#ffe21f',0,.7),0,.3),G3=FX(C('#ff1f9a',0,.7),0,.3),PN=FELT('#5a35c9'),SH=VIN('#ffffff',.6),VY=C('#17131f',.1,.9),CU=VIN('#ff2f8f',.5),HP2=C('#3a3250',.2,.9);
  const HB=[3,5,2,6,4,7,3,5,2,4,6,3];
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.5,h:.55}),a=at(x,z);let d=O(b,PN);let j=O(jak(b,x,y,z,-.17,.1),HD);j=PT(j,y+.09,HD2,.012);
      {const u=a*12/PI*1.0+6,i=((Math.floor(u)%12)+12)%12,v=(y+.03)/.062,k=Math.floor(v);if(k>=0&&k<HB[i]&&ab(a)<1.55){const m=Mx((ab(fr(u)-.5)-.34)*.13,(ab(fr(v)-.5)-.33)*.062);j=PT(j,m,k<3?G1:k<5?G2:G3,.006)}}d=U(d,j,.008);
      d=U(d,O(smin(tor(x,y-.56,z*1.04+.02,.37,.1),ell(x,y-.44,z+.44,.3,.2,.14),.1),HD2),.012);
      if(z>0){for(const s of[-1,1])d=U(d,O(cap(x,y,z,.12*s,.5,.42,.13*s,.36,.52,.02,.028),CY),.004);const r=hy(x,(y-.3)*1.0);let q=O(smax(r-.15,ab(z-.6)-.03,.02),VY);q=PT(q,ab(fr(r*22)-.5)*.045-.006,HP2,.004);q=PT(q,r-.062,CU,.006);q=PT(q,r-.018,SH,.005);d=U(d,q,.004);d=U(d,O(hy(r-.15,z-.6)-.024,TGOLD),.004)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.18,.175),HD);d=PT(d,Mx(ab(z-.02+.05*y)-.035,.05-x),CY,.008);d=tcuff(d,x,y,z,HD2,{r:.15,h:.05,y:.28});return U(d,O(mitt(x,y,z),SK),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.205),PN);d=PT(d,Mx(ab(z-.0)-.03,.05-x),CY,.008);d=shoe(d,x,y,z,{c:SH,cf:CU,so:CY});return d}}})());

MK('scien','Scientist',(()=>{
  const SK=VIN('#ffd0a8',.42),BL=VIN('#ff8a72',.42),HR=VIN('#f6f8ff',.4),HR2=VIN('#b4c2ea',.4),GF=VIN('#4a3f78',.65),GG=FX(C('#4dff1a',0,1),0,.22),GL=FX(C('#d8f4ff',0,1),0,.06),SO=VIN('#a88878',.3),CK=VIN('#c98a4a',.3);
  const TF=[[.92,.42,-.02,.3],[1.0,.1,-.06,.32],[.93,-.24,-.08,.28],[.76,.72,-.1,.3],[.46,.92,-.16,.27],[.12,1.0,-.12,.24],[.75,.35,-.62,.34],[.78,-.05,-.62,.34],[.6,-.35,-.62,.28],[.3,.7,-.72,.34],[.3,.25,-.92,.34],[.28,-.2,-.9,.32]];
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{w:.98,h:.92});let h=O(b,SK);{let q=smax(b-.04,hairm(x,y,z,{y:.86,c:.5,z:-.05,b:-.32}),.05);for(let i=0;i<TF.length;i++){const t=TF[i],l=Math.hypot(t[0],t[1],t[2]),k=1.24/l*(1+.07*sin(i*2.3+(x>0?1:0)));q=smin(q,cap(ax,y,z,t[0]*.78,t[1]*.78,t[2]*.78,t[0]*k,t[1]*k+.12,t[2]*k,t[3]*1.05,.13),.04)}const r=len3(x,y,z);h=U(h,O(q,mx(HR2,HR,(r-.85)*2.6)),.012)}
    h=PT(h,Mx(e2(ax-.37,y+.05,.31,.4),-z),SO,.09);h=blush(h,x,y,z,BL,{x:.66,y:.34});h=toy(h,x,y,z,{y:-.07});h=U(h,O(ell(x,y+.26,z-.95,.12,.1,.1),BL),.02);h=grin(h,x,y,z,{k:'open',y:-.44,w:.25,h:.14,c:.5,tt:.045});h=brw(h,x,y,z,{x:.38,y:.3,w:.15,r:.085,t:-.16,c:HR,h:.08});
    // goggles
    if(y>0){let q=O(smax(b-.1,ab(y-.6)-.07,.04),GF);const Y=y-.62,Z=z-.82,[v,w]=R2(Y,Z,-.42),X=ax-.3;if(ab(X)<.6&&ab(v)<.6&&z>0){let g=O(smax(hy(X,v)-.29,ab(w)-.12,.06),GF);g=U(g,O(cap(x,v,w,-.1,0,0,.1,0,0,.06,.06),GF),.02);g=S(g,O(smax(hy(X,v)-.215,.04-w,.02),GF),.02);g=U(g,O(ell(X,v,w-.05,.22,.22,.1),GG),.006);g=PT(g,Mx(e2(...R2(X+.07*(x>0?1:-1),v-.08,-.4),.045,.075),-w),WHT,.01,.5);q=U(q,g,.02)}h=U(h,q,.008)}
    // a test tube stuck in the hair
    {const A=[.62,.98,-.05],B=[.92,1.5,-.02],t=clamp(((x-A[0])*(B[0]-A[0])+(y-A[1])*(B[1]-A[1])+(z-A[2])*(B[2]-A[2]))/.3608,0,1.1);let q=O(cap(x,y,z,A[0],A[1],A[2],B[0],B[1],B[2],.12,.12),GL);q=PT(q,t-.62+.04*sin(x*22),GG,.02);const dx=x-B[0],dy=y-B[1],[u,v]=R2(dx,dy,-.523),r=hy(u,z-B[2]);q=U(q,O(hy(r-.12,v-.1)-.04,GL),.01);h=U(h,q,.008);h=U(h,O(mn(sph(x-1.04,y-1.68,z-.02,.075),sph(x-.92,y-1.84,z,.05),sph(x-1.12,y-1.88,z,.035)),GG))}
    return h}})(),(()=>{
  const WT=FELT('#fdfbff'),WT2=FELT('#cfc8e6'),VS=FELT('#8a4fe0'),SH=FELT('#fff2c9'),TI=VIN('#2fd04a',.5),GV=VIN('#ff9a1f',.55),GV2=VIN('#e0720a',.55),TR=FELT('#4a3f78'),GG=FX(C('#4dff1a',0,1),0,.25),CY=FX(C('#19c8ff',0,1),0,.3),PK=FX(C('#ff3fa8',0,1),0,.3),GL=FX(C('#e4f8ff',0,1),0,.06);
  return {torso:(x,y,z)=>{const b=bean(x,y,z);let d=O(b,TR);d=PT(d,-y-.02,VS,.01);d=PT(d,Mx(ab(x)-.42*(y-.24),-z),SH,.012);d=coat(d,b,x,y,z,{c:WT,in:WT2,g:.17,gv:.34,gl:.16,h:-.25,f:.3});d=collar(d,x,y,z,{c:WT,h:.68,g:.16});
      if(z>0){d=U(d,O(smin(ell(ab(x)-.12,y-.49,z-.47,.11,.085,.055),sph(x,y-.49,z-.49,.055),.015),TI),.008);const u=x-.33,v=y-.08;for(const [q,c,H]of[[-.06,CY,.17],[.06,PK,.13]]){let t=O(cap(x,y,z,.33+q,.05,.49,.33+q*1.3,.08+H,.5,.045,.045),GL);t=PT(t,y-.04-H*.72,c,.008);d=U(d,t,.004)}d=U(d,O(lay(b,rr2(u,v,.12,.085,.03),.115,.025),WT2),.005);
        d=PT(d,Mx(smin(e2(x+.36,y+.06,.09,.07),e2(x+.28,y+.14,.05,.04),.05),-z),GG,.012)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.175,.17),WT);d=tcuff(d,x,y,z,GV2,{r:.16,h:.05,y:.27});return U(d,O(mitt(x,y,z,1.08),GV),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.19),TR),x,y,z,{c:GV,cf:GV2,so:GV2})}})());

MK('pilot','Pilot',(()=>{
  const SK=VIN('#ffcaa0',.42),BL=VIN('#ff8468',.42),LE=VIN('#8f4c22',.6),LE2=VIN('#5c2f16',.5),FL=FELT('#f7e6c4'),GG=C('#39c4ff',.15,1),FR=VIN('#e08a5a',.4),RD=VIN('#ff3a30',.6),YE=VIN('#ffd02a',.6);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);
    {const m=smin(.5-y,smax(smin((.78-ax)*.9,z-.05,.1),-.42-y,.12),.14);h=U(h,O(smax(b-.085,m,.05),LE),.01);h=U(h,O(hy(m,b-.075)-.06,FL),.012);h=PT(h,Mx(ab(ax-.36)-.01,.62-y,.1-b),LE2,.01)}
    if(z>0)for(const f of[[.56,-.2],[.66,-.13],[.68,-.27]])h=PT(h,Mx(e2(ax-f[0],y-f[1],.024,.024),.4-z),FR,.008);
    h=blush(h,x,y,z,BL,{x:.6,y:.27,a:.12});h=toy(h,x,y,z,{y:-.05});h=U(h,O(ell(x,y+.24,z-.95,.09,.075,.075),BL),.02);h=grin(h,x,y,z,{k:'open',y:-.4,w:.24,h:.13,c:.5,tt:.05});h=brw(h,x,y,z,{y:.29,w:.12,r:.05,t:.08,c:LE2});
    // goggles on the forehead
    if(y>0){let q=O(smax(b-.13,ab(y-.66)-.06,.04),LE2);const Y=y-.67,Z=z-.8,[v,w]=R2(Y,Z,-.45),X=ax-.29;if(ab(X)<.6&&ab(v)<.6&&z>0){let g=O(smax(e2(X,v,.29,.25),ab(w-.03)-.11,.06),TGOLD);g=U(g,O(cap(x,v,w,-.1,0,.03,.1,0,.03,.055,.055),TGOLD),.02);g=S(g,O(smax(e2(X,v,.21,.17),.07-w,.02),TGOLD),.02);g=U(g,O(ell(X,v,w-.07,.215,.175,.09),GG),.006);g=PT(g,Mx(rr2(...R2(X+.05,v,-.5),.03,.13,.02),-w),WHT,.01,.3);q=U(q,g,.02)}h=U(h,q,.008)}
    // a little propeller on top
    if(y>.8){let q=O(cylY(x,y-.98,z,.13,.07,.04),RD);q=U(q,O(cylY(x,y-1.1,z,.045,.12,.02),TSILV),.01);const [u,w]=R2(x,z,.45),tw=w*(u>0?1:-1),bl=ell(ab(u)-.36,y-1.21-.3*tw,w,.33,.045,.12);let B=O(bl,RD);B=PT(B,.5-ab(u),YE,.012);q=U(q,B,.02);q=U(q,O(sph(x,y-1.24,z,.085),YE),.01);h=U(h,q,.01)}
    return h}})(),(()=>{
  const LE=VIN('#8f4c22',.6),LE2=VIN('#5c2f16',.5),FL=FELT('#f7e6c4'),KH=FELT('#c9a66a'),RD=FELT('#ff3a30'),RD2=FELT('#c91f24'),WT=FELT('#fff8ea'),BT=VIN('#5c2f16',.7);
  const TL=tube([[.1,.56,-.36,.1],[.46,.5,-.56,.13],[.82,.62,-.64,.14],[1.16,.5,-.6,.12]],22,1.9);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.49,h:.55}),a=at(x,z);let d=O(b,KH);let j=O(jak(b,x,y,z,-.1,.05),LE);if(z>0){j=PT(j,ab(x)-.012,TGOLD,.008);for(const s of[-1,1]){const [u,v]=R2(x-.27*s,y-.0,.5*s);j=PT(j,rr2(u,v,.1,.014,.01),LE2,.008)}}d=U(d,j,.008);d=U(d,O(smax(smin(b-.06,9,.01),ab(y+.1)-.055,.04),LE2),.008);
      // wings badge
      if(z>0){const u=x-.27,v=y-.22,F=D(d);let w=smin(e2(u,v,.055,.055),mn(e2(...R2(ab(u)-.14,v-.03,-.16),.13,.034),e2(...R2(ab(u)-.11,v+.025,-.32),.095,.03)),.015);d=U(d,O(lay(F,w,.03,.015),TGOLD),.004)}
      d=U(d,O(tor(x,y-.5,z*1.03,.4,.115)-.014*sin(a*13)*cos(y*30),FL),.012);d=U(d,O(tor(x,y-.62,z*1.03,.35,.1),RD),.01);const t=TL(x,y,z);if(t[0]<.2){let c=O(t[0]-.01*sin(t[1]*30),RD);c=PT(c,Mx((ab(fr(t[1]*4+.1)-.5)-.17)*.2,.55-t[1]),WT,.012);d=U(d,c,.02)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.18,.175),LE);d=tcuff(d,x,y,z,FL,{r:.155,h:.055,y:.27});return U(d,O(mitt(x,y,z,1.05),LE2),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.2),KH),x,y,z,{c:BT,cf:FL,so:LE})}})());

MK('clown','Clown',(()=>{
  const SK=VIN('#ffd8ba',.42),PK=VIN('#ff7a9a',.42),RN=VIN('#ff1f36',.98),H1=VIN('#ff3b2f',.4),H2=VIN('#ffc814',.4),H3=VIN('#1f8fff',.4),H4=VIN('#2fcf5a',.4),W=VIN('#ffffff',.42),HT=VIN('#8a35ff',.45),YE=VIN('#ffe23a',.45);
  const HB=[[.92,.5,-.06,.33,H1],[1.12,.16,-.1,.33,H2],[1.0,-.22,-.12,.3,H3],[.66,.78,-.2,.3,H4],[.86,.3,-.5,.36,H3],[.8,-.1,-.6,.34,H1],[.5,.62,-.62,.36,H2],[.3,.15,-.86,.36,H4],[.42,-.3,-.76,.3,H2]];
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{h:.92});let h=O(b,SK);for(const q of HB){const r=len3(ax-q[0],y-q[1],z-q[2]);if(r<q[3]+.4)h=U(h,O(r-q[3]-.012*sin(ax*22)*sin(y*22)*sin(z*22),q[4]),.03)}
    if(z>0){h=PT(h,e2(x,y+.42,.45,.23),W,.025);h=PT(h,Mx(poly((x-.62)/.13,(y+.2)/.13,STARR)*.13,-z),HT,.012)}h=PT(h,Mx(e2(x+.64,y+.22,.12,.085),-z),PK,.08);
    h=toy(h,x,y,z,{y:.02,x:.36});h=U(h,O(sph(x,y+.18,z-1.0,.17),RN),.015);h=grin(h,x,y,z,{k:'open',y:-.38,w:.3,h:.2,c:.55,tt:.05});h=brw(h,x,y,z,{y:.42,w:.11,r:.04,t:0,c:H3,cv:.8,up:.05});
    // tiny hat
    {const [X,Y]=R2(x-.3,y-.86,-.3),Z=z-.22;if(len3(X,Y-.3,Z)<1){const r=hy(X,Z),a=at(X,Z);let q=O(smax((r-.33*(1-Y/.72))*.88,-Y,.03),HT);q=PT(q,ab(fr((Y*4.4+a/(2*PI)))-.5)*.2-.05,YE,.01);q=U(q,O(smax(ab(Y+.0-.04*sin(a*8))-.035,r-.42,.03),W),.01);q=U(q,O(sph(X,Y-.74,Z,.12),RN),.01);h=U(h,q,.01)}}
    return h}})(),(()=>{
  const A=VIN('#ffcf1f',.4),B=VIN('#1f8fff',.4),W=VIN('#ffffff',.42),RD=VIN('#ff2b3f',.45),RS=VIN('#ff2b3f',.85),YE=VIN('#ffe23a',.6);
  const dt=(d,u,v,c,k)=>{const i=Math.round(v),q=u-(i&1?.5:0),p=q-Math.round(q);return PT(d,(hy(p,v-i)-.23)*k,c,.012)};
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.52,h:.58}),a=at(x,z);let d=O(b,A);d=dt(d,a*2.2+.25,y*4.2,RD,.23);d=PT(d,x,B,.008);if(x<0)d=dt(d,a*2.2+.25,y*4.2,W,.23);if(z>0)for(const v of[.24,.0]){const F=b;d=U(d,O(sph(x,y-v,z-.52-(v<.1?.04:0),.095)-.008*sin(x*60)*sin(y*60),RD),.008)}
      const r=hy(x,z);for(const [Y,R,c]of[[.5,.62,W],[.6,.52,RD]]){const wv=.055*sin(a*11+(R>.6?0:1.5))*clamp((r-.25)*3,0,1);let q=O(smax(ab(y-Y-wv)-.035,r-R,.035),c);if(R>.6)q=PT(q,R-.06-r,RD,.012);d=U(d,q,.012)}return d},
    arm:s=>(x,y,z)=>{const c=s>0?B:A,c2=s>0?W:RD;let d=O(nub(x,y,z,.2,.2),c);d=dt(d,at(x-.04,z)*.96,y*4.6+.3,c2,.22);{const a=at(x-.09,z-.03),r=hy(x-.09,z-.03);d=U(d,O(smax(ab(y+.29-.03*sin(a*9))-.035,r-.25,.03),s>0?RD:W),.01)}return U(d,O(mitt(x,y,z,1.05),W),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.215),s>0?A:B);let f=O(smin(sup(x-.01,y+.28,z-.16,.24,.16,.38,2.4),cylY(x-.01,y+.16,z,.19,.09,.06),.08),RS);f=PT(f,.33-z,YE,.012);d=U(d,f,.006);return U(d,O(smax(sup(x-.01,y+.35,z-.16,.265,.16,.41,2.4),ab(y+.385)-.04,.025),W),.005)}}})());

RARE('firin','Inferno Firefighter','fire',{'#ffc299':C('#3a1512',0,.7),'#ff7d62':FX(C('#ff3a0a',0,.8),0,.3),'#e81f1f':C('#241016',.35,.92),'#a90f18':FX(C('#ff5a05',0,.8),0,.28),'#5a2f1a':FX(C('#ff7a05',0,.7),0,.26),'#8a6a62':FX(C('#ff5a05',0,.7),0,.22),'#ff5a14':FX(C('#ff3a05',0,.8),0,.34),'#ff9d3c':C('#2e1218',.1,.7),'#d96a14':FX(C('#ff6a05',0,.8),0,.3),'#fff2dc':FX(C('#ffb01a',0,.8),0,.24),'#2c3557':FX(C('#5a2018',0,.5),-1),'#1f2644':C('#1a0a10',.1,.6),'#e2ff1f':FX(C('#ff5a05',0,.5),0,.26),'#e3ebf5':FX(C('#ffd21f',0,.5),0,.32),'#ffb319':C('#2a1016',.2,.85),'#ffcf1a':FX(C('#ff6a05',0,.7),0,.3)},{rep:[["FX(C('#e2ff1f',0,.4),0,.12)","C('#e2ff1f',0,.4)"],["h=toy(h,x,y,z,{y:-.06})","h=toy(h,x,y,z,{y:-.06,c:NE,em:.55,nh:1})"],["const SK=VIN('#ffc299',.42),BL=","const NE=FX(C('#ffb01a',0,.6),0,.6),SK=VIN('#ffc299',.42),BL="]]});

RARE('magga','Galaxy Magician','magic',{'#33235c':FX(C('#ffffff',0,1),1),'#20143f':C('#130a2e',.1,.8),'#ff2f62':FX(C('#ffc21f',.5,.9),0,.12),'#3a1f2e':FX(C('#8fe9ff',0,.8),0,.18),'#ffcfa8':C('#c9b4ff',0,.6),'#ff8a8a':FX(C('#ff5fd8',0,.8),0,.25),'#ffffff':FX(C('#ffffff',.2,.92),0,0,1),'#fffdf6':FX(C('#bff6ff',0,.9),0,.2),'#ff2338':FX(C('#ff2fb0',0,.9),0,.3),'#d8d2ea':C('#4a2f9a',.1,.8),'#1d1430':C('#ffc21f',.7,.85)},{rep:[["h=toy(h,x,y,z,{y:-.02})","h=toy(h,x,y,z,{y:-.02,st:1})"]],ex:ORBS([[-1.28,.95,.25,.16],[1.25,1.2,.2,.1],[-1.0,1.5,.1,.08],[1.42,.1,.45,.085]],{p:C('#ff9a3c',0,.8),p2:C('#ffe0a0',0,.8),p3:C('#e0552a',0,.8),r:FX(C('#35e6ff',0,.9),0,.38),s:FX(C('#ffe23a',0,.9),0,.45)})});

RARE('scitox','Toxic Scientist','scien',{'#ffd0a8':C('#9be82a',0,.75),'#ff8a72':FX(C('#ff3fb0',0,.8),0,.2),'#f6f8ff':FX(C('#6aff14',0,.7),0,.22),'#b4c2ea':C('#1f7a2a',0,.6),'#4a3f78':C('#191428',.3,.88),'#a88878':C('#4a9a1a',0,.5),'#fdfbff':C('#2b2347',0,.55),'#cfc8e6':FX(C('#7dff1a',0,.6),0,.16),'#8a4fe0':C('#ff2f9a',0,.6),'#fff2c9':C('#191428',0,.5),'#2fd04a':FX(C('#ff3fb0',0,.7),0,.25),'#ff9a1f':FX(C('#a8ff1a',0,.95),0,.12),'#e0720a':C('#191428',.2,.85)},{rep:[["GG=FX(C('#4dff1a',0,1),0,.22)","GG=FX(C('#ff2fa8',0,1),0,.3)"],["h=toy(h,x,y,z,{y:-.07})","h=toy(h,x,y,z,{y:-.07,rg:RG,rw:.035})"],["const SK=VIN('#ffd0a8',.42),BL=","const RG=FX(C('#ff2fa8',0,1),0,.4),SK=VIN('#ffd0a8',.42),BL="]]});

RARE('djchr','Chrome DJ','dj',{'#9a5c3a':FX(C('#f2f5ff',.9,.96),0,0,.4),'#ff5f78':FX(C('#ff4fd0',0,.9),0,.22),'#2c2550':FX(C('#ffffff',.55,.96),0,0,1),'#1d1838':C('#2a1a6a',.4,.9),'#ff1f9a':C('#ff1f9a',0,.7),'#6a2bff':C('#6a2bff',0,.7),'#2a1630':C('#8fa0c9',.86,.85),'#ff2f8f':C('#1a1240',.5,.92),'#5a35c9':C('#1a1240',.3,.85)},{rep:[["PI=FX(C('#ff1f9a',0,.7),0,.16),PU=FX(C('#6a2bff',0,.7),0,.14)","PI=FX(C('#0ad0ff',0,.8),0,.32),PU=FX(C('#1f5aff',0,.8),0,.3)"],["h=toy(h,x,y,z,{y:-.03})","h=toy(h,x,y,z,{y:-.03,st:1})"]]});
