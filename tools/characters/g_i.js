
MK('avo','Avocado',(()=>{
  const SK=VIN('#3d8a2e',.55),SK2=VIN('#1f5a26',.5),FL=VIN('#eef79a',.42),FL2=VIN('#a8dc3f',.42),PI=VIN('#9a5226',.85),PI2=VIN('#6d3414',.8),PK=VIN('#ffa24a',.42),LF=VIN('#56c43a',.5),ST=VIN('#7a4a22',.4),WB=FELT('#fff8ec'),RB=FELT('#ff4a3a');
  return (x,y,z)=>{const p=smin(ell(x,y+.16,z,1.0,.94,.86),ell(x,y-.68,z+.02,.58,.6,.54),.35);let h=O(smax(p-.008*sin(x*17)*sin(y*19)*sin(z*18)*(z<.35?1:0),z-.47,.12),SK);h=PT(h,sin(x*9+z*4)*sin(y*8)-.55,SK2,.2);
    h=PT(h,Mx(p+.055,.33-z),FL2,.012);h=PT(h,Mx(p+.17,.33-z),FL,.07);
    h=blush(h,x,y,z,PK,{x:.55,y:-.06,a:.11,b:.075});h=toy(h,x,y,z,{x:.29,y:.3,a:.155,b:.245});h=grin(h,x,y,z,{k:'open',y:.03,w:.17,h:.13,c:.6});
    h=U(h,O(smax(D(h)-.05,ab(y-.83-.05*x)-.085,.04),WB),.008);h=PT(h,Mx(ab(y-.83-.05*x)-.028,-(D(h)-.0)-.02),RB,.008);
    // the stone is a little friend
    {const X=x,Y=y+.52,Z=z-.44;if(len3(X,Y,Z)<.8){h=S(h,O(sph(X,Y,Z,.375),FL2),.03);let k=O(ell(X,Y,Z,.335,.34,.33),PI);k=PT(k,sin(X*6+Y*9)*sin(Y*5+2)-.6,PI2,.2);for(const s of[-1,1]){k=bead(k,X-.12*s,Y-.03,Z-.3,.058);k=PT(k,Mx(e2(X-.2*s,Y+.07,.045,.03),-Z),PK,.03)}k=PT(k,Mx(ab(Y+.09-3.5*X*X)-.013,ab(X)-.055,-Z),MTH,.008);h=U(h,k,.006)}}
    // stem and leaf
    h=U(h,O(cap(x,y,z,0,1.2,.0,.03,1.42,-.02,.075,.06),ST),.03);{const [u,v]=R2(x-.28,y-1.45,-.35);let l=O(smax(Mx(e2(u,v,.27,.14),hy(u,v+.1)-.26),ab(z+.02-.5*v*v)-.035,.03),LF);l=PT(l,Mx(ab(v)-.012,ab(u)-.2),SK,.012);h=U(h,l,.02)}
    return h}})(),(()=>{
  const SK=VIN('#3d8a2e',.55),SK2=VIN('#1f5a26',.5),FL=VIN('#eef79a',.42),FL2=VIN('#a8dc3f',.42),RD=FELT('#ff4a3a'),WH=FELT('#fff8ec'),SH=VIN('#ff4a3a',.6),SO=VIN('#fff8ec',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.48,h:.55});let d=O(b,SK);if(z>0){const m=e2(x,y-.12,.36,.42);d=PT(d,m,FL2,.02);d=PT(d,m+.06,FL,.04)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.165,.15),SK);d=tcuff(d,x,y,z,WH,{r:.14,h:.055,y:.26});d=PT(d,Mx(ab(y+.26)-.018,.12-hy(x-.08,z-.025)),RD,.008);return U(d,O(mitt(x,y,z,1.04),SK),.01)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.19),SK),x,y,z,{c:SH,cf:WH,so:SO,tp:SO})}})());

MK('icecream','Ice Cream',(()=>{
  const ST=VIN('#ff93c4',.55),VA=VIN('#fff0d2',.5),VA2=VIN('#ffd9a0',.5),SA=VIN('#63301c',.92),CH=VIN('#f0142f',.96),SM=VIN('#3f8a2a',.4),WF=VIN('#eaa94c',.35),WF2=VIN('#b06a26',.35),PK=VIN('#ff4f86',.45),SP=['#ffe23a','#33c8ff','#7b3dff','#4fe06a'].map(c=>VIN(c,.6));
  const SD=[[-.36,.8,.42,.4],[.42,.84,.4,1.2],[.04,.8,.6,2.4],[-.24,1.13,.3,.9],[.2,1.16,.3,.3],[.0,1.48,.2,1.4],[.62,.86,.2,.5]];
  return (x,y,z)=>{const ax=ab(x),a=at(x,z),b=pop(x,y+.04,z,{w:.98,h:.8,d:.93});let h=O(b,ST);const rm=hy(hy(x,z*1.04)-.84,y+.52)-.17-.035*sin(a*13);h=U(h,O(rm,ST),.07);
    h=blush(h,x,y,z,PK,{x:.64,y:.24});
    // swirl
    if(y>.2){let q=1e9;for(let k=-1;k<4;k++){const s=k+a/(2*PI)+.5;if(s<0||s>3.05)continue;const R=.56-.185*s,rr=.29-.045*s;q=smin(q,hy(hy(x,z)-R,y-(.62+.34*s))-rr,.03)}q=smin(q,cap(x,y,z,0,.55,0,0,1.45,0,.5,.1),.04);h=U(h,O(q,mx(VA2,VA,.65+.35*sin(y*18))),.02);for(let i=0;i<SD.length;i++){const s=SD[i],[u,v]=R2(x-s[0],y-s[1],s[3]);if(z>0)h=U(h,O(Mx(lay(q,seg2(u,v,-.045,0,.045,0)-.036,.04,.03),s[2]-.45-z),SP[i%4]),.004)}
      // sauce
      const e=.5+.09*sin(a*5+.9)+.06*sin(a*8+2);h=U(h,O(smax(smin(b-.05,q-.02,.06),smax(e-y,y-.72-.05*sin(a*4),.05),.05),SA),.012)}
    h=toy(h,x,y,z,{y:-.06,b:.26});h=grin(h,x,y,z,{k:'open',y:-.35,w:.22,h:.16,c:.55});
    if(y>1.2){h=U(h,O(sph(x-.02,y-1.72,z,.2)+.02*Math.exp(-((x-.02)*(x-.02)+z*z)*60)*(y>1.8?1:0),CH),.015);h=U(h,O(cap(x,y,z,.02,1.88,0,.2,2.12,-.05,.025,.03),SM),.01)}
    // rolled wafer
    {const A=[.42,.72,-.32],B=[.98,1.42,-.5],L=[.56,.7,-.18],t=((x-A[0])*L[0]+(y-A[1])*L[1]+(z-A[2])*L[2])/.836,px=x-A[0]-L[0]*t,py=y-A[1]-L[1]*t,pz=z-A[2]-L[2]*t,r=hy(px,py,pz);let w=O(smax(r-.145,Mx(-t,t-1)*.91,.03),WF);w=PT(w,(ab(fr(t*3.4+at(px,pz)/(2*PI))-.5)-.17)*.2,SA,.015);w=S(w,O(Mx(r-.075,.93-t),SA),.01);h=U(h,w,.01)}
    return h}})(),(()=>{
  const WF=VIN('#eaa94c',.35),WF2=VIN('#b06a26',.35),ST=VIN('#ff93c4',.55),VA=VIN('#fff0d2',.5),SA=VIN('#63301c',.8);
  return {torso:(x,y,z)=>{const r=hy(x,z*1.05),a=at(x,z),R=.36+.27*clamp((y+.3)/.8,0,1.1),u=a*7/(2*PI),v=y*2.6,g=mn(ab(fr(u+v)-.5),ab(fr(u-v)-.5));let d=smax((r-R)*.95,Mx(-.24-y,y-.56),.08);let c=O(d+.03*(1-clamp(g*7,0,1)),WF);c=PT(c,(g-.06)*.3,WF2,.02);c=U(c,O(hy(r-.62,y-.5)-.085,WF),.03);return U(c,O(smax(r-.58,ab(y-.58)-.06,.05),ST),.01)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.16,.145),ST);return U(d,O(mitt(x,y,z,1.06),VA),.012)},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.18),WF),x,y,z,{c:SA,so:VA,cf:ST})}})());

MK('wizard','Wizard',(()=>{
  const SK=VIN('#ffcfa8',.42),BL=VIN('#ff8468',.42),WH=VIN('#fbfaff',.4),WH2=VIN('#c3c8ea',.4),HT=VIN('#3a3fd8',.5),HT2=VIN('#262a9e',.5),ST=C('#ffd23a',.5,.8),OW=VIN('#a8693a',.4),OW2=VIN('#f3dcb4',.4),BK=VIN('#ff9a1f',.6);
  const CR=tube([[0,.42,0,.88],[-.02,.78,-.02,.62],[.04,1.14,-.05,.42],[.24,1.48,-.08,.26],[.58,1.66,-.08,.15],[.84,1.58,-.04,.07]],30);
  const SR=[[-.3,.76,.12,.2],[.3,.92,.1,.5],[-.08,1.12,.075,-.3],[.12,.66,.07,.1],[.26,1.34,.07,.3]];
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);h=U(h,O(smax(smax(b-.07,hairm(x,y,z,{y:.62,c:.2,z:-.02,b:-.5}),.06)-.02*sin(at(x,z)*9),y-.45,.03),WH),.012);h=blush(h,x,y,z,BL,{x:.6,y:.22});h=toy(h,x,y,z,{x:.35,y:.0,b:.25,rg:TGOLD,rw:.045});if(z>.5)h=U(h,O(cap(ax,y,z,0,.03,.98,.16,.03,.95,.025,.025),TGOLD),.004);
    // beard and moustache
    {const hr=at(x,y+.0)*0+x*(1+.25*y);let q=smin(ell(x,y+.52,z-.5,.74,.42,.5),ell(x,y+.98,z-.62,.44,.5,.32),.16);q=smin(q,cap(x,y,z,0,-1.1,.68,.1,-1.62,.8,.24,.03),.1);q=smin(q,ell(ax-.82,y+.22,z-.1,.16,.42,.3),.14);q=smax(q,y+.1+.35*Mx(0,.6-ax)*(z>.2?1:0),.08);q-=.026*sin(x*19+4*sin(y*3))*clamp(-y*3-.6,0,1);h=U(h,O(q,mx(WH2,WH,.6+.5*sin(x*19+4*sin(y*3)))),.02);h=U(h,O(smin(ell(...R2(ax-.2,y+.3,-.35),z-.98,.27,.105,.13),cap(ax,y,z,.4,-.36,.9,.56,-.24,.85,.07,.02),.05),WH),.01);h=grin(h,x,y,z,{k:'open',y:-.44,w:.11,h:.09,c:.4,z0:.3})}
    h=U(h,O(ell(x,y+.17,z-1.0,.15,.13,.13),BL),.02);h=brw(h,x,y,z,{x:.38,y:.33,w:.16,r:.085,t:-.1,c:WH,h:.1});
    // hat
    if(y>.1){const r=hy(x,z),a=at(x,z),bY=y-.47-.06*sin(a*2+.5)-.05*Mx(0,r-.8);let q=O(smax(r-1.32,ab(bY)-.045,.045),HT);q=U(q,O(hy(r-1.3,bY)-.055,TGOLD),.006);const c=CR(x,y,z);let C1=O(smax(c[0],.46-y,.04),HT);C1=PT(C1,Mx(ab(y-.6-.03*x)-.075,-(c[0]+.1)),TGOLD,.012);if(z>0)for(const s of SR){const [u,v]=R2(x-s[0],y-s[1],s[3]);C1=PT(C1,poly(u/s[2],v/s[2],STARR)*s[2],ST,.01)}if(z>0){const m=Mx(hy(x-.42,y-.72)-.11,.1-hy(x-.47,y-.75));C1=PT(C1,m,ST,.01)}q=U(q,C1,.05);
      if(z>0)q=U(q,O(smax(ab(rr2(x,y-.6,.12,.1,.03))-.028,ab(c[0]-.03)-.05,.02),TGOLD),.005);{const [u,v]=R2(x-.9,y-1.4,.2);q=U(q,O(smax(poly(u/.17,v/.17,STARR)*.17-.02,ab(z+.02)-.045,.03),FX(ST,0,.35)),.004);q=U(q,O(cap(x,y,z,.85,1.6,-.04,.88,1.5,-.03,.018,.018),TGOLD),.004)}h=U(h,q,.01)}
    // an owl on the brim
    {const X=x+.88,Y=y-.86,Z=z-.52;if(len3(X,Y,Z)<.7){let o=O(smin(ell(X,Y,Z,.22,.27,.2),cap(ab(X),Y,Z,.11,.18,0,.17,.32,.0,.07,.015),.04),OW);o=PT(o,Mx(e2(X,Y+.1,.14,.16),-Z),OW2,.02);o=PT(o,Mx(e2(ab(X)-.085,Y-.07,.1,.1),-Z),OW2,.02);for(const s of[-1,1])o=bead(o,X-.085*s,Y-.07,Z-.165,.062);o=U(o,O(cap(X,Y,Z,0,.01,.2,0,-.04,.24,.03,.01),BK),.004);o=U(o,O(ell(ab(X)-.21,Y+.05,Z,.05,.16,.12),OW),.015);h=U(h,o,.01)}}
    return h}})(),(()=>{
  const RB=FELT('#3a3fd8'),RB2=FELT('#262a9e'),PU=FELT('#8a3dff'),ST=C('#ffd23a',.5,.8),SK=VIN('#ffcfa8',.42),SH=VIN('#6a3a1f',.5);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z),r=hy(x,z*1.04),fl=.44+.24*clamp((.5-y)/.9,0,1);let q=smax(smin(b-.04,smax((r-fl-.02*sin(a*8)*clamp((.2-y)*3,0,1))*.93,y-.4,.1),.06),-.33-y,.04);let d=O(q,RB);d=PT(d,ab(y+.25)-.05,TGOLD,.012);d=PT(d,Mx(ab(x)-.15,-z),PU,.012);d=PT(d,Mx(ab(ab(x)-.15)-.02,-z),TGOLD,.01);{const u=a*7/(2*PI),i=Math.round(u),v=y-.12+.14*((i&1)?1:-1),p=(u-i)*2*PI/7*.55;if(ab(i)>0)d=PT(d,poly(p/.075,v/.075,STARR)*.075,ST,.01)}
      return tbelt(d,b,x,y,z,{y:.06,h:.05,c:TGOLD,bk:TGOLD,bw:.1,bh:.09,rd:1,fl:1})},
    arm:s=>(x,y,z)=>{let d=O(cap(x,y,z,0,-.02,0,.09,-.27,.03,.165,.225),RB);d=PT(d,ab(y+.3)-.04,TGOLD,.01);d=S(d,O(cap(x,y,z,.09,-.32,.03,.12,-.6,.04,.17,.18),RB2),.02);return U(d,O(smin(mitt(x,y,z,1.02),cap(x,y,z,.05,-.15,.02,.1,-.4,.04,.1,.12),.04),SK),.01)},
    leg:s=>(x,y,z)=>{let d=shoe(O(stub(x,y,z,.18),RB2),x,y,z,{c:SH,so:TGOLD});return U(d,O(cap(x,y,z,.01,-.32,.28,.01,-.16,.5,.12,.045),SH),.04)}}})());

MK('goblin','Goblin',(()=>{
  const SK=VIN('#a3cc2f',.42),SK2=VIN('#7aa31c',.42),IN=VIN('#ff9f7a',.42),PK=VIN('#ff8a4a',.42),HR=VIN('#4a1f3f',.45),HR2=VIN('#7a2f63',.45);
  const EA=tube([[.78,-.02,-.02,.3],[1.2,.1,-.1,.27],[1.6,.3,-.2,.17],[1.92,.52,-.28,.04]],18,1.0),NS=tube([[0,-.02,.82,.13],[0,-.1,1.1,.15],[0,-.24,1.34,.1]],10),CHN=tube([[.62,-.22,.8,.022],[.84,-.36,.58,.022],[1.02,-.24,.3,.022],[1.06,-.06,.06,.022]],20);
  return (x,y,z)=>{const ax=ab(x),b=sup(x,y,z,1.02,.8,.86,2.25);let q=b;{const t=EA(ax,y,z+.0),f=smax(t[0],ab(z+.02+.2*(ax-.8)+.04)-.075-.0*ax,.06);q=smin(q,f,.08)}let h=O(q,SK);if(ax>.9){const t=EA(ax,y,z);h=PT(h,Mx(t[0]+.09,-(z+.06+.2*(ax-.8))),IN,.025)}
    // a bite missing in one ear and gold rings in it
    if(x>1){h=S(h,O(sph(x-1.42,y-.0,z+.15,.12),IN),.03);for(const p of[[1.62,.18],[1.74,.27]])h=U(h,O(hy(hy(x-p[0],y-p[1]+.08)-.085,z+.24)-.028,TGOLD),.004)}
    h=PT(h,.2-(y-.52+.0*x)-.0,SK,.1);for(const s of[[.7,.45,.4,.08],[-.55,.55,.35,.1],[.5,.62,-.3,.12],[-.75,.2,-.4,.11],[.2,.5,-.75,.12]])h=PT(h,len3(x-s[0],y-s[1],z-s[2])-s[3],SK2,.025);
    h=blush(h,x,y,z,PK,{x:.66,y:.2});h=toy(h,x,y,z,{only:-1,x:.38,y:.06,b:.25});h=toy(h,x,y,z,{only:1,x:.38,y:.06,b:.25,rg:TGOLD,rw:.075});h=U(h,O(CHN(x,y,z)[0]+.008*sin((x+y+z)*70),TGOLD),.004);
    h=U(h,O(NS(x,y,z)[0],SK),.06);h=PT(h,len3(x,y+.22,z-1.36)-.12,PK,.08);h=grin(h,x,y,z,{k:'open',y:-.36,w:.4,h:.2,c:.5,fg:[[.25,.13,.055]]});h=brw(h,x,y,z,{x:.38,y:.41,w:.14,r:.06,t:.32,c:HR});
    {let q2=1e9;for(const s of[[0,1.42,.0,.2],[.17,1.26,.1,.17],[-.18,1.3,.05,.17],[.06,1.2,-.3,.18],[-.1,1.12,.28,.14]])q2=smin(q2,cap(x,y,z,s[0]*.5,.66,s[2]*.6,s[0]*1.5,s[1],s[2],s[3],.03),.05);h=U(h,O(q2,mx(HR,HR2,(y-.8)*1.8)),.015)}
    return h}})(),(()=>{
  const SK=VIN('#a3cc2f',.42),VS=VIN('#7a4422',.45),VS2=VIN('#54290f',.45),SH=FELT('#ffe9c2'),SA=FELT('#c99a5a'),SA2=FELT('#9a6a30'),PN=FELT('#5a3a7a'),PA=FELT('#ff6a3a');
  const CN=[[.3,.62,-.42],[.02,.68,-.55],[-.28,.6,-.45],[.18,.5,-.86],[-.18,.52,-.88],[.42,.5,-.6],[-.42,.48,-.62]];
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.46,h:.52}),a=at(x,z);let d=O(b,SH);d=PT(d,y+.02,PN,.01);d=coat(d,b,x,y,z,{c:VS,in:VS2,g:.13,gv:.2,gl:.1,h:-.08,f:.05});if(z>0){d=U(d,O(lay(b,rr2(...R2(x-.32,y-.2,.2),.085,.08,.02),.1,.02),PA),.004);d=PT(d,Mx(ab(rr2(...R2(x-.32,y-.2,.2),.065,.06,.02))-.008,(ab(fr((x+y)*14)-.5)-.25)*.06,-(b-.06)),SH,.006)}
      d=tbelt(d,b,x,y,z,{y:-.02,h:.06,c:VS2,bk:TGOLD,bw:.12,bh:.1});
      // the big sack of gold on the back
      if(z<.1){let q=smin(ell(x,y-.0,z+.76,.56,.46,.42),smax(hy(x,z+.66)-.3-.12*Mx(0,y-.4)*3,ab(y-.46)-.1,.05),.08)+.015*sin(a*0+x*14)*sin(y*9);let S1=O(q,SA);S1=U(S1,O(hy(hy(x,z+.66)-.29,y-.4)-.045,VS2),.01);for(const c of CN){const [u,v]=R2(x-c[0],y-c[1],c[0]*1.7);const [v2,w]=R2(v,z-c[2],.5+c[0]);S1=U(S1,O(smax(hy(u,v2)-.13,ab(w)-.032,.02),TGOLD),.004)}S1=U(S1,O(sph(x,y-.44,z+.66,.26),TGOLD),.01);d=U(d,S1,.02)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.155,.14),SK);d=U(d,O(smax(cap(x,y,z,0,0,0,.06,-.16,.02,.19,.195),-.12-.03*tri(at(x,z)*1.6)-y,.03),SH),.008);d=U(d,O(hy(hy(x-.075,z-.025)-.15,y+.27)-.035,TGOLD),.006);return U(d,O(mitt(x,y,z,1.04),SK),.03)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.18),PN);d=shoe(d,x,y,z,{c:VS,cf:VS2,so:VS2});return U(d,O(cap(x,y,z,.01,-.32,.28,.01,-.2,.46,.12,.04),VS),.04)}}})());

MK('genie','Genie',(()=>{
  const SK=VIN('#12c4ae',.5),SK2=VIN('#0b8f86',.45),BL=VIN('#ff7fb0',.42),HR=VIN('#1f1638',.6),GD2=C('#d98a12',.8,.72),RB=FX(C('#ff1f5a',0,.95),0,.12),SM1=FX(C('#b65cff',0,.5),0,.16),SM2=FX(C('#ff7ae0',0,.5),0,.22);
  const SP=tube([[-.42,.9,.12,.2],[-.85,.94,.2,.13],[-1.12,1.12,.24,.1],[-1.24,1.34,.26,.12]],18),MU=tube([[.02,-.3,.95,.05],[.18,-.35,.94,.06],[.36,-.28,.9,.045],[.44,-.14,.88,.03]],18),GT=tube([[0,-.55,.86,.1],[0,-.78,.94,.085],[.06,-.96,.9,.055],[.0,-1.02,.78,.03]],18);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);let h=O(b,SK);{const e=ell(...R2(ax-1.0,y-.02,-.25),z+.02,.2,.13,.08);h=U(h,O(smin(e,cap(ax,y,z,1.0,.02,-.02,1.28,.2,-.06,.1,.03),.05),SK),.05);h=U(h,O(hy(hy(ax-1.02,y+.24)-.11,z+.0)-.035,TGOLD),.006)}
    h=blush(h,x,y,z,BL);h=toy(h,x,y,z,{y:.0});h=U(h,O(ell(x,y+.19,z-.95,.1,.085,.09),SK),.03);h=grin(h,x,y,z,{k:'open',y:-.38,w:.22,h:.14,c:.55,tt:.05});h=U(h,O(mn(MU(ax,y,z)[0],GT(x,y,z)[0]),HR),.012);h=brw(h,x,y,z,{x:.38,y:.36,w:.16,r:.06,t:.22,c:HR,up:.06});
    // it wears its lamp as a hat
    if(y>.2){const X=x,Y=y-.86,r=hy(X,z*1.05);let l=smin(ell(X,Y,z,.74,.34,.68),smax(r-.62-.5*sq(Mx(0,.0001+.2-(y-.46)))*0-.25*Mx(0,.62-y),ab(y-.52)-.06,.04),.1);let L1=O(l,TGOLD);{const a=at(X,z);L1=PT(L1,Mx(ab(y-.86-.05*sin(a*8))-.035,-1),GD2,.012);L1=PT(L1,ab(y-.52)-.02,GD2,.012);if(z>0)L1=U(L1,O(smax(poly(x/.13,(y-.86)/.17,DIA)*.13,l-.07,.03),RB),.006)}
      L1=U(L1,O(SP(x,y,z)[0],TGOLD),.05);{const [u,v]=[x+1.24,y-1.4];L1=U(L1,O(hy(hy(u,z-.26)-.11,v)-.04,TGOLD),.02)}
      L1=U(L1,O(hy(hy(x-.86,(y-.98)*1.0)-.24,z+.02)-.065,TGOLD),.04);L1=U(L1,O(smin(ell(x,y-1.17,z,.34,.14,.32),ell(x,y-1.38,z,.09,.12,.09),.06),TGOLD),.02);L1=U(L1,O(sph(x,y-1.53,z,.085),RB),.01);
      let s=1e9;for(const q of[[-1.24,1.56,.26,.17],[-1.42,1.72,.22,.14],[-1.14,1.78,.28,.15],[-1.3,1.93,.24,.12]])s=smin(s,sph(x-q[0],y-q[1],z-q[2],q[3]),.05);L1=U(L1,O(s,mx(SM1,SM2,(y-1.5)*2.2)),.01);h=U(h,L1,.01)}
    return h}})(),(()=>{
  const SK=VIN('#12c4ae',.5),VS=FELT('#ff2f6a'),VS2=FELT('#b81448'),SA=FELT('#ffc21a'),SM1=FX(C('#b65cff',0,.5),0,.1),SM2=VIN('#12c4ae',.5),SM3=FX(C('#ff7ae0',0,.5),0,.16),RB=FX(C('#ff1f5a',0,.95),0,.12);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.5,h:.5}),a=at(x,z);let d=O(b,SK);d=coat(d,b,x,y,z,{c:VS,in:VS2,g:.2,gv:.12,gl:.12,h:.04,f:.0,t:TGOLD,tr:.03});let s=O(smax(smax(b-.085,-(b+.05),.02),ab(y+.03)-.085,.05)+.012*sin(y*60+x*4),SA);d=U(d,s,.012);if(z>0){d=U(d,O(ell(...R2(x-.2,y+.18,.25),z-.53,.075,.17,.045),SA),.02);d=U(d,O(lay(b,e2(x,y+.03,.09,.075),.13,.04),RB),.006);d=U(d,O(hy(hy(x,(y-.6)*1.2)-.34,z-.36-.4*(.6-y))-.03,TGOLD),.006);d=U(d,O(sph(x,y-.3,z-.5,.065),RB),.008)}
      // the smoke it stands on
      let q=smin(ell(x,y+.3,z,.5,.16,.44),ell(x+.3,y+.38,z-.16,.24,.14,.22),.08);q=smin(q,ell(x-.34,y+.4,z+.1,.24,.14,.24),.08);return U(d,O(q,mx(SM3,SM1,(y+.5)*2.6)),.06)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.175,.15),SK);d=tcuff(d,x,y,z,TGOLD,{r:.15,h:.075,y:.24});d=U(d,O(sph(x-.23,y+.24,z-.03,.045),RB),.004);return U(d,O(mitt(x,y,z,1.08),SK),.02)},
    leg:s=>(x,y,z)=>{let q=smax(puffs(x,y,z,[[.0,-.26,.02,.23],[.06,-.34,.2,.17],[-.1,-.36,.14,.14],[.12,-.36,-.08,.17],[-.06,-.34,-.16,.16]],.06),-(y+.42),.03);return O(q,mx(SM3,SM1,(y+.45)*3))}}})());

MK('troll','Troll',(()=>{
  const SK=VIN('#7fa394',.42),SK2=VIN('#5c8074',.42),NO=VIN('#ff9a86',.45),PK=VIN('#ff8f86',.42),HR=VIN('#4d7a2a',.4),HR2=VIN('#2c4d1c',.4),HR3=VIN('#8fbf3f',.4),NE=VIN('#9a6a3a',.3),NE2=VIN('#6a4220',.3),BI=VIN('#2f9bff',.5),BI2=VIN('#fff3dc',.45),BK=VIN('#ffa51f',.6),MS=VIN('#ff3a2f',.7),MW=VIN('#fff6e6',.5);
  const ST=[];for(let i=0;i<15;i++){const a=-2.5+i*5/14,l=.12*Math.sin(i*2.1);ST.push([Math.sin(a),Math.cos(a),l])}
  const EA=tube([[.86,.02,-.02,.2],[1.18,-.02,-.08,.17],[1.42,-.18,-.12,.05]],12);
  return (x,y,z)=>{const ax=ab(x),b=sup(x,y,z,.98,.86,.88,2.5);let q=smin(b,smax(EA(ax,y,z)[0],ab(z+.06)-.08,.05),.08);q=smin(q,ell(x,y+.55,z-.3,.72,.3,.55),.15);let h=O(q,SK);h=PT(h,Mx(EA(ax,y,z)[0]+.07,-(z+.0)),PK,.03);for(const s of[[-.7,-.3,.45,.08],[.72,-.42,.35,.1],[.62,-.6,.3,.06]])h=PT(h,len3(x-s[0],y-s[1],z-s[2])-s[3],SK2,.025);
    h=blush(h,x,y,z,PK,{x:.68,y:.24});h=toy(h,x,y,z,{x:.42,y:.09,a:.165,b:.25});h=U(h,O(smin(ell(x,y+.24,z-.95,.25,.19,.25),ell(ax-.17,y+.3,z-.93,.11,.09,.13),.06),NO),.04);
    h=grin(h,x,y,z,{y:-.56,w:.42,c:-.25,ln:.03});if(z>.3)for(const s of[-1,1]){const u=ab(x-.27*s),v=y+.5;h=U(h,O(smax(cap(x,y,z,.27*s,-.62,.84,.31*s,-.36,.93,.085,.03),-9+0*v*u,.01),TTH),.01)}
    // shaggy hair
    {let l=1e9,k=0;for(let i=0;i<ST.length;i++){const s=ST[i];l=smin(l,cap(x,y,z,s[0]*.35,.72,s[1]*.33-.06,s[0]*(1.02+.06*sin(i)),(s[1]>.45?.5:-.2)+s[2]*(s[1]>.45?.6:1),s[1]*(s[1]>0?1.0:.98)-.03,.25,.07),.05)}l=smin(l,ell(x,y-.62,z+.04,.78,.38,.76),.08);h=U(h,O(l+.018*sin(at(x,z)*17),mx(HR2,HR,.35+y*.75)),.015)}
    // a nest with a bird
    if(y>.6){const Y=y-1.0,r=hy(x,z),a=at(x,z);let n=O(hy(r-.34,Y*1.15)-.15-.03*sin(a*9+Y*20)-.02*sin(a*14-Y*30),NE);n=PT(n,sin(a*11+Y*22)-.35,NE2,.2);n=U(n,O(ell(x,Y+.03,z,.3,.1,.3),NE2),.02);
      let bd=O(ell(x-.02,Y-.22,z,.25,.23,.25),BI);bd=PT(bd,Mx(e2(x-.02,Y-.13,.15,.13),-z),BI2,.02);bd=U(bd,O(ell(ab(x-.02)-.24,Y-.2,z+.03,.05,.13,.14),BI),.02);for(const s of[-1,1])bd=bead(bd,x-.02-.1*s,Y-.29,z-.21,.05);bd=U(bd,O(cap(x-.02,Y,z,0,.22,.23,0,.19,.33,.04,.012),BK),.004);bd=U(bd,O(cap(x,Y,z,0,.42,-.02,.06,.55,-.06,.05,.015),BI),.02);n=U(n,bd,.01);h=U(h,n,.02)}
    // a toadstool grows there too
    {const X=x-.72,Y=y-.86,Z=z-.18,[u,v]=R2(X,Y,.35);let m=O(cap(u,v,Z,0,-.12,0,0,.1,0,.075,.06),MW);let c=O(smax(ell(u,v-.1,Z,.2,.17,.2),.08-v,.03),MS);for(const p of[[.0,.24,.1],[.1,.17,.12],[-.11,.18,.1],[.05,.2,-.12]])c=PT(c,len3(u-p[0],v-p[1],Z-p[2])-.05,MW,.012);h=U(h,U(m,c,.01),.02)}
    return h}})(),(()=>{
  const SK=VIN('#7fa394',.42),SK2=VIN('#a9c7ba',.42),FU=FELT('#8a5a32'),FU2=FELT('#5f3a1c'),BO=VIN('#fff0d0',.5),RO=VIN('#d9a860',.35),HR=VIN('#4d7a2a',.4),NA=VIN('#4a5a50',.5);
  const TA=tube([[0,-.1,-.36,.1],[.2,-.22,-.66,.08],[.52,-.1,-.8,.065],[.76,.16,-.74,.06]],18);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.52,h:.6}),a=at(x,z);let d=O(b,SK);if(z>0)d=PT(d,e2(x,y-.08,.36,.36),SK2,.04);const hem=-.12+.07*tri(a*1.75)+.02*sin(a*11),l=.32+.8*x;let s=O(smax(smax(b-.055,y-Mx(l,.02)-.06,.04),hem-y,.03)-.01*sin(a*23+y*20),FU);s=PT(s,sin(a*9+y*14)*sin(y*22-a*5)-.5,FU2,.2);d=U(d,s,.01);d=U(d,O(smax(smax(b-.09,-(b+.03),.02),ab(y+.03)-.05,.03)+.01*sin(a*34+y*40),RO),.01);if(z>0)d=U(d,O(smin(cap(x-.05,y+.03,z-.62,-.13,0,0,.13,0,0,.035,.035),mn(sph(ab(x-.05)-.15,y+.0,z-.62,.05),sph(ab(x-.05)-.15,y+.06,z-.62,.05)),.02),BO),.008);
      const t=TA(x,y,z);d=U(d,O(t[0],SK),.03);{let q=1e9;for(const p of[[.78,.3,-.72,.14],[.7,.42,-.74,.1],[.88,.4,-.7,.1]])q=smin(q,sph(x-p[0],y-p[1],z-p[2],p[3]),.05);d=U(d,O(q,HR),.02)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.175,.18),SK);d=U(d,O(mitt(x,y+.02,z,1.24),SK),.05);for(const q of[-.1,.0,.1])d=U(d,O(smax(ell(x-.11-q,y+.62,z-.1,.04,.05,.04),-9,.01),NA),.01);return d},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.21),SK);d=U(d,O(smax(ell(x-.01,y+.32,z-.1,.26,.17,.32),-(y+.425),.03),SK),.05);for(const q of[-.14,0,.14]){d=U(d,O(smax(sph(x-.01-q,y+.34,z-.36+ab(q)*.35,.09),-(y+.425),.02),SK),.03);d=U(d,O(ell(x-.01-q,y+.32,z-.43+ab(q)*.35,.05,.045,.03),NA),.006)}return d}}})());

MK('elf','Elf',(()=>{
  const SK=VIN('#ffd2ac',.42),BL=VIN('#ff8a86',.42),HR=VIN('#ffc93a',.45),HR2=VIN('#d9921a',.42),HT=FELT('#2fae4a'),HT2=FELT('#1c7a34'),LF=VIN('#a8e04a',.45),RD=FELT('#ff3b3b'),FR=VIN('#e8945f',.4),LB=VIN('#ff2f2a',.9),BK=VIN('#1c1526',.8);
  const EA=tube([[.84,-.02,.02,.17],[1.16,.1,-.04,.13],[1.5,.32,-.12,.03]],14),CR=tube([[0,.5,-.02,.84],[-.04,.86,-.08,.56],[.06,1.2,-.16,.35],[.34,1.42,-.24,.2],[.66,1.36,-.26,.11],[.84,1.16,-.24,.05]],28);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z);const t=EA(ax,y,z);let h=O(smin(b,smax(t[0],ab(z-.0+.1*(ax-.8))-.075,.05),.07),SK);if(ax>.85)h=PT(h,Mx(t[0]+.055,-(z-.0+.1*(ax-.8))),BL,.025);
    // blond hair with a fringe and side locks
    {const m=hairm(x,y,z,{y:.4+.0*x,c:-.35,z:.0,b:-.4});let q=smax(b-.07,m,.06);q=smin(q,cap(ax,y,z,.82,.3,.38,.92,-.42,.36,.13,.05),.08);const g=sin((x+.25)*13+y*2);h=U(h,O(q-.016*g*clamp((y+.6)*3,0,1),mx(HR2,HR,.62+.38*g)),.012)}
    if(z>0)for(const f of[[.5,-.2],[.6,-.13],[.62,-.26]])h=PT(h,e2(ax-f[0],y-f[1],.024,.024),FR,.008);h=blush(h,x,y,z,BL,{x:.58,y:.24,a:.12});h=toy(h,x,y,z,{x:.36,y:-.04});h=U(h,O(ell(x,y+.23,z-.94,.08,.07,.07),BL),.02);h=grin(h,x,y,z,{k:'open',y:-.38,w:.2,h:.14,c:.6});h=brw(h,x,y,z,{x:.36,y:.3,w:.1,r:.04,t:-.05,c:HR2,cv:.4});
    if(y>.15){const c=CR(x,y,z),a=at(x,z);let q=O(smax(c[0],.5-y,.04),HT);q=PT(q,Mx(sin(c[1]*22)*-.05+.03,.3-c[1]),HT2,.03);const zg=.05*(tri(a*12/(2*PI))*2-1);let rm=O(smax(ab(hy(x,(z+.02)*1.03)-.87)-.085,ab(y-.53-zg*.4)-.11-zg*.0,.06),RD);q=U(q,rm,.01);if(z>0){for(const s of[-1,1]){const [u,v]=R2(x-.36-.0*s,y-.72,-.6*s+.2);q=U(q,O(smax(Mx(e2(u-.02,v-.13,.09,.19),hy(u+.05,v-.12)-.17),ab(z-.8+.25*(y-.6))-.05,.03),LF),.01)}}
      // bell
      {const X=x-.88,Y=y-.99,Z=z+.24;let k=O(sph(X,Y,Z,.15),TGOLD);k=U(k,O(tor(X,Y,Z,.15,.022),TGOLD),.01);k=PT(k,Mx(ab(X)-.022,Y+.03,-Z),BK,.01);q=U(q,k,.02)}
      // a ladybird
      {const X=x+.42,Y=y-.84,Z=z-.62;if(len3(X,Y,Z)<.6){const [v,w]=R2(Y,Z,-.75);let l=O(smax(ell(X,v,w,.18,.2,.15),-w-.02,.02),LB);l=PT(l,ab(X)-.012,BK,.01);for(const p of[[.09,.05],[.1,-.09]])l=PT(l,Mx(e2(ab(X)-p[0],v-p[1],.036,.036),-w),BK,.01);let k2=O(ell(X,v-.2,w-.02,.11,.09,.1),BK);for(const s of[-1,1]){k2=U(k2,O(sph(X-.055*s,v-.23,w-.1,.034),WHT),.003);k2=U(k2,O(cap(X,v,w,.04*s,.26,.02,.1*s,.36,.05,.014,.022),BK),.004)}q=U(q,U(l,k2,.01),.01)}}h=U(h,q,.01)}
    return h}})(),(()=>{
  const GR=FELT('#2fae4a'),GR2=FELT('#1c7a34'),LF=FELT('#a8e04a'),RD=FELT('#ff3b3b'),WH=FELT('#fff8ec'),BR=VIN('#7a4420',.45),SK=VIN('#ffd2ac',.42),SO=VIN('#5a2f14',.4);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z);let d=O(b,RD);const zz=.09*(tri(a*9/(2*PI))*2-1);let q=O(smax(jak(b,x,y,z,-9,.2),-.12-zz-y,.03),GR);q=PT(q,ab(y+.12+zz)-.0-.028,LF,.012);d=U(d,q,.008);const r=hy(x,z*1.04),c=smax(ab(y-.53+.42*Mx(0,r-.34))-.035,r-.6+.1*(tri(a*8/(2*PI))*2-1),.03);d=U(d,O(c,LF),.012);d=tbelt(d,b,x,y,z,{y:.05,h:.06,c:BR,bk:TGOLD,bw:.12,bh:.1});if(z>0)d=btn(d,x,y,z,0,.27,.5,.05,TGOLD);return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.165,.155),RD);d=PT(d,(ab(fr(y*7.5)-.5)-.25)*.13,WH,.01);d=U(d,O(smax(cap(x,y,z,0,0,0,.05,-.12,.02,.2,.21),-.1-.05*(tri(at(x,z)*1.1)*2-1)-y,.03),GR),.008);d=tcuff(d,x,y,z,LF,{r:.145,h:.045,y:.28});return U(d,O(mitt(x,y,z),SK),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.18),RD);d=PT(d,(ab(fr(y*7.5+.2)-.5)-.25)*.13,WH,.01);d=shoe(d,x,y,z,{c:GR,so:SO,cf:LF});d=U(d,O(mn(cap(x,y,z,.01,-.31,.3,.01,-.24,.46,.12,.07),cap(x,y,z,.01,-.24,.46,.01,-.1,.47,.07,.04)),GR),.03);return U(d,O(sph(x-.01,y+.05,z-.45,.065),TGOLD),.008)}}})());

MK('mino','Minotaur',(()=>{
  const FU=VIN('#9a4f28',.4),FU2=VIN('#6a2f16',.4),MZ=VIN('#f2c39a',.42),MZ2=VIN('#b8694a',.42),HR=VIN('#4a2016',.42),HR2=VIN('#7a3a20',.42),HN=VIN('#fff0cc',.5),HN2=VIN('#5a3a2a',.45),IN=VIN('#ff9f86',.42),PK=VIN('#ff7a5a',.42),BF=FX(C('#1f9bff',0,.7),0,.12),BF2=FX(C('#8ff0ff',0,.7),0,.2),BK=VIN('#1c1526',.7);
  const HO=tube([[.52,.5,-.02,.25],[1.0,.6,.04,.21],[1.3,.92,.1,.13],[1.26,1.32,.16,.035]],22);
  const WG=round([[.02,.05],[.16,.3],[.36,.32],[.38,.14],[.2,.0],[.3,-.12],[.22,-.26],[.08,-.18],[.02,-.04]],3);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{w:.94,h:.88,d:.9});let h=O(b,FU);{const e=ell(...R2(ax-1.02,y-.14,.35),z+.02,.3,.14,.11);h=U(h,O(e,FU),.05);h=PT(h,Mx(ell(...R2(ax-1.05,y-.13,.35),z-.07,.2,.085,.08),-z),IN,.02)}
    const o=HO(ax,y,z);h=U(h,O(o[0]+gro(o[1]*4.5,.018,2)*(1-o[1]),mx(HN,HN2,(o[1]-.62)*3.4)),.03);
    h=U(h,O(smin(ell(x,y+.36,z-.66,.58,.36,.42),ell(ax-.26,y+.22,z-.94,.2,.17,.16),.08),MZ),.05);if(z>.8)h=S(h,O(ell(...R2(ax-.24,y+.2,.5),z-1.13,.1,.06,.09),HN2),.03);
    h=U(h,O(hy(hy(x,y+.4)-.17,z-1.1)-.042,TGOLD),.006);h=blush(h,x,y,z,PK,{x:.72,y:.12,a:.1,b:.07});h=toy(h,x,y,z,{x:.38,y:.18,a:.155,b:.235});h=grin(h,x,y,z,{y:-.56,w:.24,c:.6,ln:.026});h=brw(h,x,y,z,{x:.38,y:.47,w:.15,r:.07,t:.3,c:HR});
    {let q=1e9;for(const s of[[0,.86,.42,.24],[-.24,.92,.3,.2],[.25,.9,.32,.21],[.08,1.06,.1,.24],[-.18,1.04,.02,.22],[.24,.98,-.1,.22],[0,.62,.68,.15],[-.05,.9,-.3,.26],[0,.6,-.66,.26],[0,.24,-.84,.24]])q=smin(q,sph(x-s[0],y-s[1],z-s[2],s[3]),.04);h=U(h,O(q-.012*sin(x*24+y*9)*sin(y*21+z*13),mx(HR,HR2,(y-.7)*1.6)),.015)}
    // a butterfly on the horn
    {const X=x-1.26,Y=y-1.44,Z=z-.18;if(len3(X,Y,Z)<.8){const [u,v]=R2(X,Y,.2),w=Z-.12*ab(u)-.0;let q=O(smax(poly(ab(u),v,WG),ab(w)-.03,.025),BF);q=PT(q,Mx(poly(ab(u)*1.45-.06,v*1.45-.01,WG)),BF2,.015);q=U(q,O(cap(u,v,Z,0,-.14,0,0,.14,0,.035,.045),BK),.008);for(const s of[-1,1])q=U(q,O(cap(u,v,Z,0,.13,0,.09*s,.29,.02,.022,.034),BK),.004);h=U(h,q,.01)}}
    return h}})(),(()=>{
  const FU=VIN('#9a4f28',.4),CH=VIN('#c97a48',.42),LE=VIN('#4a2418',.5),RD=FELT('#e0282f'),RD2=FELT('#a3151f'),HV=VIN('#2f2028',.7),HR=VIN('#4a2016',.42);
  const TA=tube([[0,-.02,-.4,.07],[.22,-.16,-.68,.055],[.52,-.02,-.82,.05],[.72,.26,-.78,.05]],16);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.55,h:.5}),a=at(x,z);let d=O(b,FU);if(z>0){d=PT(d,Mx(e2(ab(x)-.19,y-.32,.22,.17)),CH,.03);d=PT(d,e2(x,y-.02,.3,.2),CH,.04)}
      const st=mn(ab(x*.8-(y-.28)*.9)-.055,ab(x*.8+(y-.28)*.9)-.055);d=U(d,O(smax(b-.035,Mx(st,-.0-y),.025),LE),.006);if(z>0){d=U(d,O(smax(hy(x,y-.28)-.14,b-.09,.04),TGOLD),.008);d=PT(d,Mx(hy(x,y-.28)-.075,-(b-.05)),RD,.01)}
      let k=smax(smin(b-.05,smax(hy(x,z*1.05)-(.5+.3*Mx(0,.02-y))+.02*ab(sin(a*7)),y-.02,.05),.04),Mx(y-.06,-.27-y),.03);let K=O(k,RD);K=PT(K,-.21-y+0,RD,.01);K=PT(K,ab(y+.23)-.025,TGOLD,.01);K=PT(K,ab(sin(a*7))-.1,RD2,.08);d=U(d,K,.01);d=tbelt(d,b,x,y,z,{y:.04,h:.065,c:LE,bk:TGOLD,bw:.14,bh:.11,rd:1,fl:1});
      const t=TA(x,y,z);d=U(d,O(t[0],FU),.03);let q=1e9;for(const p of[[.74,.4,-.76,.12],[.68,.52,-.78,.08],[.82,.5,-.74,.08]])q=smin(q,sph(x-p[0],y-p[1],z-p[2],p[3]),.05);return U(d,O(q,HR),.02)},
    arm:s=>(x,y,z)=>{let d=O(smin(nub(x,y,z,.19,.17),ell(x-.03,y+.06,z,.2,.18,.19),.05),FU);d=tcuff(d,x,y,z,LE,{r:.155,h:.075,y:.25});d=U(d,O(mn(hy(hy(x-.075,z-.025)-.19,y+.18)-.022,hy(hy(x-.08,z-.025)-.19,y+.32)-.022),TGOLD),.005);return U(d,O(mitt(x,y,z,1.12),FU),.02)},
    leg:s=>(x,y,z)=>{const a=at(x,z);let d=O(smin(stub(x,y,z,.19),cylY(x,y+.12,z,.2,.07,.06)-.03*ab(sin(a*5)),.05),FU);let f=smax(sup(x-.01,y+.33,z-.07,.215,.13,.26,2.5),-(ab(x-.01)-.022+.3*Mx(0,.18-z)),.03);f=smax(f,-(y+.425),.02);return U(d,O(f,HV),.01)}}})());

RARE('wizsh','Shadow Wizard','wizard',{'#ffcfa8':C('#1b1230',0,.6),'#ff8468':FX(C('#b43dff',0,.8),0,.3),'#fbfaff':FX(C('#b14dff',0,.6),0,.2),'#c3c8ea':C('#4a1f9a',0,.5),'#3a3fd8':C('#1c1430',.1,.6),'#262a9e':C('#0f0a1e',.1,.6),'#ffd23a':FX(C('#c45cff',0,.8),0,.42),'#a8693a':C('#2a1c44',.1,.7),'#f3dcb4':FX(C('#a04dff',0,.8),0,.24),'#ff9a1f':FX(C('#ffffff',0,.8),0,.5),'#8a3dff':FX(C('#8a2bff',0,.7),0,.24),'#6a3a1f':C('#0f0a1e',.2,.85),TGOLD:C('#8d86b8',.85,.86)},{rep:[["{x:.35,y:.0,b:.25,rg:TGOLD,rw:.045}","{x:.35,y:.0,b:.25,rg:TGOLD,rw:.045,c:NE,em:.75,nh:1}"],["const SK=VIN('#ffcfa8',.42),BL=","const NE=FX(C('#e0a0ff',0,.6),0,.8),SK=VIN('#ffcfa8',.42),BL="]]});

RARE('gobgol','Golden Goblin','goblin',{'#a3cc2f':C('#ffb929',.86,.84),'#7aa31c':C('#d98a08',.86,.8),'#ff9f7a':C('#ffd36a',.8,.8),'#ff8a4a':C('#ff9a2f',.6,.85),'#4a1f3f':C('#8a2bff',0,.8),'#7a2f63':FX(C('#c45cff',0,.8),0,.2),'#7a4422':C('#3a1a7a',.15,.85),'#54290f':C('#241050',.2,.85),'#ffe9c2':C('#fff4e0',.1,.8),'#c99a5a':C('#5a2fb8',.1,.75),'#5a3a7a':C('#241050',.1,.8),'#ff6a3a':FX(C('#19e8ff',0,.9),0,.3),TGOLD:C('#fff0c0',.72,.9)},{rep:[["h=toy(h,x,y,z,{only:-1,x:.38,y:.06,b:.25})","h=toy(h,x,y,z,{only:-1,x:.38,y:.06,b:.25,st:1})"],["b:.25,rg:TGOLD,rw:.075}","b:.25,rg:TGOLD,rw:.075,st:1}"]]});

RARE('minice','Frost Minotaur','mino',{'#9a4f28':C('#cfe6ff',.05,.6),'#6a2f16':C('#8fb8f0',0,.6),'#f2c39a':C('#5a8fe8',.05,.7),'#b8694a':C('#2a5ac0',0,.6),'#4a2016':FX(C('#3a9aff',0,.9),0,.06,-1),'#7a3a20':FX(C('#c8f4ff',0,1),0,.14,-1),'#fff0cc':FX(C('#a8ecff',0,1),0,.14,-1),'#5a3a2a':FX(C('#2f8fff',0,1),0,.18,-1),'#ff9f86':C('#7aa8f0',0,.6),'#ff7a5a':FX(C('#ff6ad8',0,.8),0,.2),'#1f9bff':FX(C('#ff4fd0',0,.8),0,.28),'#8ff0ff':FX(C('#ffd0f8',0,.8),0,.4),'#c97a48':C('#f4faff',.05,.6),'#4a2418':C('#1a2a6a',.3,.85),'#e0282f':C('#1f4fd0',.05,.6),'#a3151f':C('#12308a',.05,.6),'#2f2028':C('#14204a',.4,.92),TGOLD:C('#e4eefc',.8,.9)},{rep:[["h=toy(h,x,y,z,{x:.38,y:.18,a:.155,b:.235})","h=toy(h,x,y,z,{x:.38,y:.18,a:.155,b:.235,c:NE,em:.75,nh:1})"],["const FU=VIN('#9a4f28',.4),FU2=","const NE=FX(C('#00c8ff',0,.6),0,.62),FU=VIN('#9a4f28',.4),FU2="]]});

RARE('icera','Rainbow Ice Cream','icecream',{'#ff93c4':FX(C('#ffffff',.18,.95),0,0,1),'#fff0d2':C('#ffffff',.05,.8),'#ffd9a0':C('#ffd0f4',.05,.8),'#63301c':FX(C('#ff2fa8',0,.95),0,.14),'#f0142f':FX(C('#ffd21f',.3,.96),0,.16),'#3f8a2a':FX(C('#5fffc0',0,.8),0,.3),'#eaa94c':C('#ffb929',.8,.8),'#b06a26':C('#c9780f',.8,.76),'#ff4f86':FX(C('#ff4fd0',0,.9),0,.25)},{rep:[["O(q,mx(VA2,VA,.65+.35*sin(y*18)))","O(q,RBW(y))"],["const ST=VIN('#ff93c4',.55),VA=","const RB6=['#ff3b5c','#ff9a1f','#ffe23a','#3fe06a','#2fa8ff','#a84dff'].map(c=>FX(C(c,0,.85),0,.06)),RBW=y=>{const t=(y-.5)*3.6,i=Math.max(0,Math.min(4,Math.floor(t)));return mx(RB6[i],RB6[i+1],clamp(t-i,0,1))};const ST=VIN('#ff93c4',.55),VA="],["h=toy(h,x,y,z,{y:-.06,b:.26})","h=toy(h,x,y,z,{y:-.06,b:.26,st:1})"]]});
