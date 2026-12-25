
MK('toilet','Toilet',(()=>{
  const CE=VIN('#fbfcff',.92),CE2=VIN('#cfdcf2',.9),SE=VIN('#2fa8ff',.75),SE2=VIN('#1678cc',.7),WA=FX(C('#3fd6ff',0,1),0,.1),PK=VIN('#ff9ab8',.42),TP=FELT('#fffdf8'),CD=VIN('#c99a62',.2),FI=VIN('#ff7a1f',.7),FI2=VIN('#ffd86a',.6);
  return (x,y,z)=>{const ax=ab(x),r=hy(x,z*.98);let b=smax(ell(x,y-.24,z,1.0,1.14,.98),y-.42,.07);let h=O(b,CE);h=S(h,O(ell(x,y-.46,z,.72,.5,.7),CE2),.05);h=U(h,O(smax(r-.7,ab(y-.3-.012*sin(r*30))-.05,.01),WA),.01);
    h=blush(h,x,y,z,PK,{x:.6,y:.3});h=toy(h,x,y,z,{y:-.02});h=grin(h,x,y,z,{k:'open',y:-.37,w:.24,h:.18,c:.55,tg:1});
    if(y>.2){h=U(h,O(smax(smax(r-1.06,.68-r,.05),ab(y-.47)-.075,.05),SE),.01);let l=smax(el2(x,y-1.12,.92,.8),ab(z+.74+.08*(y-1.1))-.075,.06);l=Mx(l,.5-y);let K=O(l,SE);K=PT(K,Mx(ab(el2(x,y-1.12,.92,.8)+.16)-.03,-(z+.7)),SE2,.012);h=U(h,K,.01);h=U(h,O(rbox(ax-.34,y-.5,z+.78,.1,.07,.1,.04),TSILV),.008)}
    // the tank behind
    if(z<-.6){h=U(h,O(smax(rr2(x,y-.62,.78,.66,.16),ab(z+1.04)-.21,.07),CE),.01);h=U(h,O(rbox(x,y-1.3,z+1.04,.84,.075,.27,.05),CE),.01);h=U(h,O(cylY(x,y-1.4,z+1.04,.13,.05,.03),TSILV),.006)}
    // somebody lives in there
    {const X=x+.12,Y=y-.74,Z=z-.2;if(len3(X,Y,Z)<.8){let f=O(smin(ell(X,Y,Z,.25,.22,.28),cap(X,Y,Z,0,.0,-.2,.05,.2,-.42,.06,.05),.06),FI);f=U(f,O(smax(ell(...R2(X-.0,Y-.24,0),Z+.04,.035,.13,.16),-9,.01),FI2),.02);f=PT(f,Mx(ab(fr(Z*4.5)-.5)*.2-.05,Z),FI2,.03);for(const s of[-1,1]){f=bead(f,X-.12*s,Y+.05,Z-.215,.06);f=PT(f,Mx(e2(X-.19*s,Y-.03,.04,.028),-Z),PK,.02)}f=U(f,O(smax(ell(X,Y+.06,Z-.27,.07,.045,.05),-9,.01),FI2),.012);h=U(h,f,.01)}}
    // paper roll at the side
    if(x>.7){const X=x-1.13,Y=y+.02,q=hy(X,Y),Z=z-.02;let t=O(smax(smax(q-.26,ab(Z)-.2,.03),.08-q,.02)+.004*sin(q*110),TP);t=PT(t,Mx(q-.105,-9),CD,.008);t=U(t,O(smax(smax(ab(X-.23)-.03,ab(Z)-.19,.02),Mx(Y-.05,-.46-.03*sin(z*26)-Y),.02),TP),.01);h=U(h,t,.008);h=U(h,O(cap(x,y,z,.84,-.02,.02,1.13,-.02,.02,.05,.05),TSILV),.008)}
    return h}})(),(()=>{
  const CE=VIN('#fbfcff',.92),SE=VIN('#2fa8ff',.75),LB=VIN('#a8dcff',.9),TP=FELT('#fffdf8'),YE=VIN('#ffd21f',.7),GRT=VIN('#c3d3ea',.4);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z),u=a*10/(2*PI),v=y*4.8,g=mn(.5-ab(fr(u)-.5),.5-ab(fr(v)-.5)),ch=(Math.floor(u)+Math.floor(v))&1;let d=O(b+.012*clamp(1-g*12,0,1),ch?LB:CE);d=PT(d,(g-.05)*.2,GRT,.008);const w=x*.66-(y-.14)*.75,s=ab(w)-.1;d=U(d,O(smax(smax(b-.06,-(b+.02),.015),s+.01*sin((x+y)*30),.02),TP),.008);d=PT(d,Mx(ab(fr((x*.75+y*.66)*2.6)-.5)*.38-.006,s+.01,.03-b),GRT,.005);return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.16,.15),CE);d=U(d,O(smax(cap(x,y,z,.04,-.14,.01,.1,-.4,.04,.165,.17),y+.2,.03),YE),.01);d=U(d,O(hy(hy(x-.055,z-.018)-.168,y+.2)-.03,YE),.01);return U(d,O(mitt(x,y,z,1.08),YE),.02)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.18),SE);d=shoe(d,x,y,z,{c:YE,so:YE,cf:YE});return d}}})());

MK('cactus','Cactus',(()=>{
  const GR=VIN('#46bf62',.4),GR2=VIN('#1f8a45',.4),SPN=VIN('#fff6d8',.5),PK=VIN('#ff8fb0',.42),FL=VIN('#ff3f9b',.5),FL2=VIN('#ff9fd4',.5),YE=VIN('#ffd52a',.5);
  const NR=14,rib=(b,a,y,r,k)=>{const i=Math.round(a*NR/(2*PI)),u=(a-i*2*PI/NR)*r,v=(fr(y*2.7+(i&1)*.5)-.5)/2.7;if(b>.3||k<.6)return 1;return cap(u,v,b,0,0,-.04,0,.01,.1,.036,.016)};
  const A1=tube([[.72,-.08,0,.17],[1.12,-.02,0,.18],[1.24,.3,0,.17],[1.22,.6,0,.13]],14),A2=tube([[-.72,.16,0,.15],[-1.06,.2,0,.16],[-1.16,.46,0,.15],[-1.14,.68,0,.12]],14);
  return (x,y,z)=>{const a=at(x,z),r=hy(x,z),k=clamp((ab(a)-.78)*4,0,1)+clamp((y-.62)*4,0,1),kk=mn(1,k)*clamp((1.06-y)*6,0,1),rb=cos(a*NR),b=pop(x,y-.08,z,{w:.93,h:.98,d:.9})-.04*(rb-.4)*kk;let h=O(b,mx(GR,GR2,(.15-rb)*1.1*kk));h=U(h,O(rib(b,a,y,r,kk),SPN),.004);
    for(const [T,c] of[[A1,1],[A2,-1]]){if(x*c<.4)continue;const t=T(x,y,z),q=t[0];let m=O(q,mx(GR,GR2,.25+.5*sin(at(z,x-c*1.1)*7)));const i=Math.round(y*5.2),v=y-i/5.2,g=Math.round(at(z,x-c*1.16)*5/(2*PI))*2*PI/5,uu=at(z,x-c*1.16)-g;if(q<.25&&y>.14&&y<(c>0?.5:.56))m=U(m,O(cap(uu*.17,v,q,0,0,-.04,0,.01,.09,.034,.016),SPN),.004);h=U(h,m,.05)}
    h=blush(h,x,y,z,PK,{x:.6,y:.22});h=toy(h,x,y,z,{x:.35,y:.02});h=grin(h,x,y,z,{k:'open',y:-.3,w:.22,h:.16,c:.6});h=brw(h,x,y,z,{x:.35,y:.38,w:.09,r:.04,t:-.12,c:GR2,cv:.5});
    if(y>.7){let f=O(petals(x,z,y-1.0-.3*hy(x,z),9,.3,.115,.24,0,.065,0,.03),FL);f=U(f,O(petals(x,z,y-1.08-.32*hy(x,z),6,.17,.1,.16,0,.06,.3,.03),FL2),.01);const s=sin(x*50)*sin(z*48)*sin(y*46);f=U(f,O(ell(x,y-1.12,z,.13,.11,.13)-.014*s,YE),.01);h=U(h,f,.015)}
    return h}})(),(()=>{
  const GR=VIN('#46bf62',.4),GR2=VIN('#1f8a45',.4),SPN=VIN('#fff6d8',.5),TC=VIN('#e0703a',.3),TC2=VIN('#c2562a',.3),TQ=VIN('#1fc4bf',.4),WH=VIN('#fff6e4',.4),WD=VIN('#e2b070',.3),WD2=VIN('#b8803f',.3),HE=VIN('#ff3f7f',.6),BT=VIN('#8a5a34',.4),RP=VIN('#c89a5a',.2);
  return {torso:(x,y,z)=>{const r=hy(x,z*1.05),a=at(x,z),R=.4+.2*clamp((y+.33)/.8,0,1),b=smax((r-R)*.95,Mx(-.3-y,y-.5),.05);let d=O(b,TC);const zz=.075*(tri(a*8/(2*PI))*2-1);d=PT(d,ab(y-.02-zz)-.035,WH,.01);d=PT(d,ab(y+.09-zz)-.022,TQ,.01);d=PT(d,ab(y+.23)-.02,TQ,.01);d=U(d,O(smax(r-.68,ab(y-.5)-.095,.05),TC),.015);d=PT(d,Mx(ab(y-.5)-.03,-(r-.6)),TC2,.01);
      if(z>0){const [u,v]=R2(x-.02,y-.06,-.07);let g=O(rbox(u,v,z-.64,.27,.2,.04,.035)-.004*sin(v*50+2*sin(u*7)),WD);g=PT(g,Mx(ab(rr2(u,v,.225,.155,.03))-.01,-(z-.65)),WD2,.006);g=PT(g,Mx(poly(u/.12,v/.12,HEART)*.12,-(z-.65)),HE,.008);d=U(d,g,.006);d=U(d,O(cap(ab(u),y,z,.2,.24,.64,.3,.62,.42,.024,.024),RP),.004)}return d},
    arm:s=>(x,y,z)=>{const q=smin(nub(x,y,z,.165,.16),mitt(x,y,z,1.08),.04);let d=O(q,mx(GR,GR2,.2+.5*sin(at(x-.05,z)*7)));for(const p of[[.24,-.2,.06],[.28,-.4,.0],[.16,-.12,.16],[.02,-.36,.22]]){const l=hy(p[0]-.06,p[2])||1,n=[(p[0]-.06)/l,p[2]/l];d=U(d,O(cap(x,y,z,p[0]-n[0]*.05,p[1],p[2]-n[1]*.05,p[0]+n[0]*.07,p[1]+.02,p[2]+n[1]*.07,.034,.016),SPN),.004)}return d},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.18),GR),x,y,z,{c:BT,cf:WH,so:TC2})}})());

MK('shroom','Mushroom',(()=>{
  const ST=VIN('#fff1d6',.42),CP=VIN('#12b0a6',.6),CP2=VIN('#0a7684',.55),SP=FX(C('#ffe64a',0,.6),0,.4),GI=VIN('#ffdba6',.4),GI2=VIN('#d89a5a',.4),PK=VIN('#ff8f8a',.42),SN=VIN('#ffc27a',.45),SH=VIN('#ff5f8a',.65),SH2=VIN('#ffd6a0',.5);
  const DT=fib(30,p=>p[1]>.0).map((p,i)=>[...p,.13+.09*((i*7)%5)/4]);
  return (x,y,z)=>{const b=pop(x,y+.12,z,{w:.86,h:.8,d:.82});let h=O(b,ST);h=blush(h,x,y,z,PK,{x:.56,y:.36});h=toy(h,x,y,z,{x:.33,y:-.1,b:.26});h=grin(h,x,y,z,{k:'open',y:-.44,w:.2,h:.15,c:.6});
    if(y>-.1){const r=hy(x,z*1.04),a=at(x,z),X=x/1.32,Y=(y-.26)/1.06,Z=(z+.02)/1.26,l=len3(X,Y,Z)||1e-6;let c=O(smax((l-1)*1.06,.2+.05*sin(a*5)-y,.13),mx(CP2,CP,(y-.15)*1.6));
      let m=1e9;for(const p of DT)m=mn(m,(len3(X/l-p[0],Y/l-p[1],Z/l-p[2])-p[3])*1.2);if(y>.3)c=U(c,O(smax((l-1)*1.06-.035,m,.04),SP),.008);
      const un=smax(ell(x,y-.02,z,1.12,.44,1.06),y-.4,.04);c=S(c,O(un+.022*sin(a*44),mx(GI,GI2,.5+.5*sin(a*44))),.03);h=U(h,c,.02);
      // a snail on its way over the cap
      {const [X1,Y1]=R2(x-.5,y-1.14,-.42),Z1=z-.42;if(len3(X1,Y1,Z1)<.8){let s=O(smin(smax(ell(X1,Y1,Z1,.3,.085,.13),-(Y1+.06),.03),cap(X1,Y1,Z1,-.2,.0,0,-.27,.17,.03,.09,.075),.06),SN);const sr=hy(X1-.07,Y1-.19),sw=at(Y1-.19,X1-.07);let q=O(smax(sr-.21,ab(Z1)-.13+.35*sr*sr*2,.07),SH);q=PT(q,Mx(ab(fr(sr*9.5-sw/(2*PI))-.5)*.105-.02,sr-.19),SH2,.01);s=U(s,q,.012);for(const k of[-1,1]){s=U(s,O(cap(X1,Y1,Z1,-.28,.22,.03+.04*k,-.33,.36,.04+.08*k,.022,.02),SN),.01);s=bead(s,X1+.335,Y1-.385,Z1-.04-.085*k,.05)}h=U(h,s,.012)}}}
    return h}})(),(()=>{
  const ST=VIN('#fff1d6',.42),ST2=VIN('#f0cf9a',.42),LF=VIN('#7ed23f',.42),LF2=VIN('#3f9a2a',.42),CP=VIN('#12b0a6',.6),SP=FX(C('#ffe64a',0,.6),0,.4),SO=VIN('#8a5a34',.35);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.5,h:.52}),a=at(x,z),r=hy(x,z*1.04);let d=O(b,ST);
      // leaves around the hips
      {const n=9,s=2*PI/n;let q=1e9,w=0;for(const o of[0,.5]){const i=Math.round(a/s-o),t=a-(i+o)*s,L=e2(t*.56,y+.05+.05*o*2,.155,.24),k=smax(smax(b-.07-.03*(o?0:1)-.12*Mx(0,-y),-(b+.02),.02),L,.03);if(k<q){q=k;w=ab(t*.56)}}d=U(d,O(q,mx(LF2,LF,w*14)),.01)}
      d=U(d,O(smax(ab(y-.45+.55*Mx(0,r-.36))-.04,r-.62-.02*sin(a*12),.035),ST2),.02);
      if(z>0){d=U(d,O(smax(ell(x-.0,y-.24,z-.53,.09,.09,.05),-9,.01),SP),.01)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.155,.15),ST);d=U(d,O(mitt(x,y,z,1.06),ST),.03);if(s>0){const Y=y-.12;d=U(d,O(cap(x,y,z,.04,.05,0,.08,.2,0,.05,.045),ST2),.02);d=U(d,O(smax(ell(x-.08,y-.21,z,.15,.13,.15),.18-y,.03),CP),.01);d=PT(d,Mx(len3(x-.14,y-.32,z-.07)-.045),SP,.01)}return d},
    leg:s=>(x,y,z)=>shoe(O(stub(x,y,z,.18),ST2),x,y,z,{c:LF2,cf:LF,so:SO})}})());

MK('sock','Sock Puppet',(()=>{
  const A=FELT('#8a4dff'),B=FELT('#b9f53a'),T=FELT('#ff8a1f'),RD=FELT('#d81f3c'),PK=FELT('#ff8fc0'),YR=FELT('#ff5fb0'),YR2=FELT('#e0308a'),WD=VIN('#e6b06c',.35),NO=FELT('#ff3b4a'),BL=FELT('#ff6fae');
  const HR=fib(44,p=>p[1]>-.4).map((p,i)=>[p[0]*.56,.98+p[1]*.32,p[2]*.5,.16+.03*(i%3)]);
  return (x,y,z)=>{const kn=.007*sin(y*62+2*cos(x*31))*sin(x*58+z*50)*(z>0?clamp(e2(ab(x)-.34,y-.22,.19,.28)*9,0,1):1),b=sup(x,y-.02,z-.03,.92,.88,.99,2.35)-kn;let h=O(b,A);h=PT(h,ab(fr((y-.3*z)*1.75+.1)-.5)*.57-.1,B,.012);h=PT(h,len3(x,(y+.3)*1.0,z-1.1)-.66,T,.012);h=PT(h,len3(x,y+.1,z+1.1)-.55,T,.012);
    h=blush(h,x,y,z,BL,{x:.68,y:.02,a:.13,b:.09});
    // the mouth is the fold of the sock
    if(z>-.1){const m=smax(ell(x,y+.42+.12*x*x,z-.72,.8,.17,.8),-(z-.1),.05);h=S(h,O(m,RD),.05);h=U(h,O(smax(ell(x,y+.5-.02*sin(z*9),z-.74,.26,.055,.42),-9,.01),PK),.02);h=PT(h,Mx(ab(x)-.012,ab(y+.45)-.08,.3-z),NO,.008)}
    h=toy(h,x,y,z,{x:.34,y:.22,a:.165,b:.255});{const n=sin(x*40)*sin(y*42)*sin(z*41);h=U(h,O(sph(x,y+.05,z-1.0,.15)-.016*n,NO),.01)}
    // woolly hair
    if(y>.3){const d=puffs(x,y,z,HR,.01)-.013*sin((x*1.3+y+z*.7)*44);h=U(h,O(d,mx(YR2,YR,.5+n3(x*5,y*5,z*5)*2)),.012);
      // fresh from the line: a peg is still on it
      {const [u,v]=R2(x-.44,y-1.28,-.42),Z=z-.32;if(len3(u,v,Z)<.8){let p=1e9;for(const s of[-1,1]){const [m,n]=R2(u-.07*s,v,.1*s);p=mn(p,rbox(m,n,Z,.05,.34,.075,.025))}let P=O(p,WD);P=U(P,O(mn(hy(hy(u,v-.02)-.1,ab(Z)-.03)-.026,smax(hy(u,v-.02)-.05,ab(Z)-.09,.01)),TSILV),.004);h=U(h,P,.008)}}}
    return h}})(),(()=>{
  const A=FELT('#8a4dff'),B=FELT('#b9f53a'),T=FELT('#ff8a1f'),WH=FELT('#fff8ec'),TH=FELT('#fff8ec'),PC=FELT('#2fc4ff');
  return {torso:(x,y,z)=>{const a=at(x,z),b=bean(x,y,z)-.013*cos(a*30)*clamp(1-Mx(0,ab(y-.1)-.3)*4,0,1);let d=O(b,A);d=PT(d,ab(y-.3)-.07,B,.012);d=PT(d,ab(y+.02)-.07,B,.012);d=U(d,O(hy(hy(x,z*1.04)-.4,(y-.5)*.8)-.1-.012*cos(a*26),T),.02);if(z>0){const [u,v]=R2(x-.2,y-.12,.2),q=rr2(u,v,.13,.12,.02);let k=O(lay(b,q,.05,.02),PC);k=PT(k,Mx(ab(q+.03)-.009,(ab(fr((u+v)*13)-.5)-.25)*.07),TH,.005);d=U(d,k,.005)}return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.165,.155)-.006*cos(at(x,z)*18),A);d=PT(d,ab(y+.14)-.045,B,.01);d=tcuff(d,x,y,z,B,{r:.15,h:.055,y:.28});return U(d,O(mitt(x,y,z,1.08),T),.01)},
    leg:s=>(x,y,z)=>{const c1=s>0?A:PC,c2=s>0?B:WH;let d=O(smax(smin(stub(x,y,z,.19),ell(x-.01,y+.31,z-.1,.21,.14,.31),.06),-(y+.425),.03),c1);d=s>0?PT(d,(ab(fr(y*5.5+z*1.2)-.5)-.25)*.17,c2,.01):PT(d,hy(fr(x*6.5)-.5,fr((y+z)*6.5)-.5)*.15-.035,c2,.01);return PT(d,.24-z,T,.012)}}})());

MK('disco','Disco Ball',(()=>{
  const R=.97,NR=typeof process!=='undefined'&&process.env.LOWTILES?8:13,S1=FX(C('#f4f7ff',.7,.95),0,.05),S2=FX(C('#ff8fe0',.4,.95),0,.12),S3=FX(C('#6fd6ff',.4,.95),0,.12),S4=FX(C('#ab85ff',.4,.95),0,.12),S5=FX(C('#ffe27a',.4,.95),0,.1),GV=C('#3d4270',.5,.6),GLW=FX(C('#ffffff',0,1),0,.6),FR=C('#ff2f9c',.1,.92),PK=FX(C('#ff5fb8',0,.6),0,.08);
  const TL=[S1,S2,S1,S3,S1,S4,S1,S5,S1],G4=star(4,1,.26);
  const ball=(x,y,z)=>{const l=len3(x,y,z)||1e-6,la=Math.asin(clamp(y/l,-1,1)),v=clamp((la/PI+.5)*NR,0,NR-1e-4),j=Math.floor(v),lc=((j+.5)/NR-.5)*PI,cl=cos(lc),n=Mx(4,Math.round(cl*NR*2)),u=(at(x,z)/(2*PI)+.5)*n,i=Math.floor(u)%n,oc=((i+.5)/n-.5)*2*PI;let nx=sin(oc)*cl+(hs(i,j)-.5)*.12,ny=sin(lc)+(hs(j,i+7)-.5)*.12,nz=cos(oc)*cl+(hs(i+3,j)-.5)*.12;const m=len3(nx,ny,nz),eu=(.5-ab(fr(u)-.5))*2*PI*cl/n*l,ev=(.5-ab(fr(v)-.5))*PI/NR*l;return [smax((x*nx+y*ny+z*nz)/m-R,.013-mn(eu,ev),.012),l-R+.035,TL[(hs(i,j+3)*TL.length)|0],hs(i+1,j)]};
  return (x,y,z)=>{const q=ball(x,y,z);let h=O(q[1],GV);h=U(h,O(q[0],q[3]>.95?GLW:q[2]),.004);h=blush(h,x,y,z,PK,{x:.64,y:.26});h=toy(h,x,y,z,{x:.36,y:.02,rg:FR,rw:.075});if(z>.5)h=U(h,O(cap(ab(x),y,z,0,.06,1.02,.14,.05,1.0,.04,.04),FR),.01);h=grin(h,x,y,z,{k:'open',y:-.4,w:.24,h:.17,c:.6});
    if(z>.2)for(const g of[[-.4,.56,.17],[.62,.4,.12],[.2,.74,.1]])h=U(h,O(lay(len3(x,y,z)-R,poly((x-g[0])/g[2],(y-g[1])/g[2],G4)*g[2]-.008,.06,.03),GLW),.004);
    if(y>.7){h=U(h,O(smax(hy(x,z)-.27+.25*(y-.95),Mx(.9-y,y-1.1),.03),TGOLD),.01);h=U(h,O(hy(hy(x,y-1.22)-.13,z)-.042,TGOLD),.02)}
    return h}})(),(()=>{
  const WH=VIN('#fdfbff',.6),PU=VIN('#ff2f9c',.6),IN=VIN('#3a1a7a',.5),S1=C('#e8ecfa',.85,.93),SQ=C('#ffe27a',.7,.95),SO=VIN('#ff2f9c',.7);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z);let d=O(b,WH);if(z>0){d=PT(d,Mx(ab(x)-.2*clamp((y-.08)/.4,0,1.2),.08-y),IN,.012);for(const s of[-1,1]){const [u,v]=R2(x*s-.24,y-.44,.55);d=U(d,O(smax(lay(b,rr2(u,v,.085,.2,.03),.06,.025),-9,.01),PU),.008)}d=U(d,O(hy(hy(x,(y-.6)*.95)-.32,z-.34-.42*(.6-y))-.026,TGOLD),.005);d=U(d,O(smax(poly(x/.11,(y-.24)/.11,STARR)*.11-.012,ab(z-.56)-.035,.03),TGOLD),.006)}
      d=tbelt(d,b,x,y,z,{y:-.02,h:.075,c:PU,bk:TGOLD,bw:.13,bh:.11,rd:1,fl:1});for(let i=-4;i<5;i++)if(i)d=U(d,O(sph(x-sin(i*.42)*.57,y+.02,z-cos(i*.42)*.53,.035),SQ),.004);return d},
    arm:s=>(x,y,z)=>{let d=O(smax(cap(x,y,z,0,-.02,0,.09,-.3,.03,.16,.235),-(y+.36)*1,.04),WH);d=PT(d,ab(y+.31)-.03,PU,.01);return U(d,O(mitt(x,y,z,1.02),S1),.01)},
    leg:s=>(x,y,z)=>{const r=hy(x-.005,(z-.03)*.95);let d=O(smax(r-.17-.17*clamp((-.08-y)*3.6,0,1),Mx(-.31-y,y-.05),.03),WH);d=PT(d,Mx(ab(x-.12)-.03,.1-ab(z)+0),PU,.01);d=PT(d,ab(y+.28)-.022,PU,.01);return U(d,O(smax(rbox(x-.01,y+.36,z-.07,.2,.09,.28,.07),-(y+.425),.01),SO),.01)}}})());

MK('lavam','Lava Monster',(()=>{
  const RL=FX(C('#4a262c',0,.55),-1),RK2=VIN('#6a4048',.3),L1=FX(C('#ff4a05',0,.8),0,.26),L2=FX(C('#ffc21a',0,.8),0,.42),SM=VIN('#7a6580',.3),SM2=VIN('#c4b4c8',.3),NE=FX(C('#ffd83a',0,.7),0,.5);
  const FLO=[[.12,.13,.62],[-.62,.11,.42],[.95,.13,.3],[1.9,.12,.46],[2.8,.14,.2],[-1.5,.12,.3],[-2.3,.12,.5]];
  return (x,y,z)=>{const a=at(x,z),r=hy(x,z*1.04);let b=sup(x,y,z,1.0,.84,.9,2.8);{let v=smax(r-.38-.62*Math.pow(Mx(0,1.34-y),1.2),y-1.34-.04*sin(a*5+1),.08)+.028*(.5+.5*sin(a*9+2*sin(y*5)))*clamp((y-.7)*3,0,1);b=smin(b,smax(v,.4-y,.05),.12)}b-=.02*n3(x*5,y*5+1,z*5);let h=O(b,RL);
    if(y>0){h=S(h,O(ell(x,y-1.4,z,.29,.2,.29),L2),.04);h=U(h,O(hy(r-.33,y-1.32-.04*sin(a*5+1))-.07,L2),.03);for(const f of FLO){let da=a-f[0];da-=2*PI*Math.round(da/(2*PI));const m=seg2(da*Mx(r,.3),y,0,1.4,0,f[2])-f[1]-.035*sin(y*9+f[0]*5);if(m<.3)h=U(h,O(smax(smax(b-.06,-(b+.04),.02),m,.06),mx(L2,L1,(1.3-y)*1.25)),.012)}
      if(y>1.2)h=U(h,O(puffs(x,y,z,[[.03,1.56,0,.17],[.2,1.74,.03,.2],[-.08,1.86,-.02,.18],[.1,2.02,.0,.13]],.05),mx(SM,SM2,(y-1.5)*2)),.02)}
    h=toy(h,x,y,z,{y:-.03,c:NE,em:.5,nh:1});h=brw(h,x,y,z,{x:.38,y:.28,w:.19,r:.085,t:.3,c:RK2});h=grin(h,x,y,z,{k:'open',y:-.44,w:.34,h:.17,c:.4,fg:[[.2,.12,.055],[-.2,.12,.055]]});
    return h}})(),(()=>{
  const RL=FX(C('#4a262c',0,.55),-1),RK=VIN('#4a2c35',.35),RK2=VIN('#6a4048',.3),TE=FELT('#19b8c4'),WH=FELT('#fff8ec'),YE=FELT('#ffd21f'),L2=FX(C('#ffc21a',0,.8),0,.42);
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.55,h:.5})-.012*n3(x*6,y*6,z*6),a=at(x,z);let d=O(b,RL);const t=smax(smax(b-.04,-(b+.03),.02),y-.03,.03);let T=O(t,TE);const u=a*5/(2*PI)*1.0,v=(y+.14)*2.6,i=Math.round(u),X=(u-i)*2*PI/5*.55,Y=y+.14-.05*((i&1)?1:-1);T=PT(T,petals(X,Y,0,5,.05,.034,.045,0,.2,i,.01),WH,.01);T=PT(T,hy(X,Y)-.026,YE,.008);d=U(d,T,.01);d=U(d,O(smax(smax(b-.06,-(b+.02),.02),ab(y-.01)-.035,.03),WH),.006);if(z>0)for(const s of[-1,1])d=U(d,O(cap(x,y,z,.02*s,-.0,.58,.07*s,-.14,.6,.02,.02),WH),.004);return d},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.18,.18)-.012*n3(x*8,y*8,z*8),RL);const f=smax(sup(x-.11,y+.45,z-.04,.23,.22,.22,3.4)-.012*n3(x*7+2,y*7,z*7),-9,.01);d=U(d,O(f,RK),.03);if(z>0)for(const q of[-.07,.04])d=S(d,O(Mx(seg2(x-.11,y+.45,q,.12,q+.02,-.02)-.016,-f-.04),L2),.006);return d},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.2),RL);d=U(d,O(smax(smax(cap(x,y,z,0,-.04,0,.0,-.2,0,.2,.23),-.2-y,.03),-9,.01),TE),.01);return U(d,O(smax(sup(x-.01,y+.33,z-.08,.23,.13,.29,3)-.01*n3(x*8,y*8,z*8),-(y+.425),.02),RK),.02)}}})());

MK('iceg','Ice Giant',(()=>{
  const I1=FX(C('#a6e2ff',0,1),0,.04,-1),I2=FX(C('#3f9cff',0,1),0,.06,-1),I3=FX(C('#e0f8ff',0,1),0,.08,-1),SN=VIN('#fbfdff',.4),SN2=VIN('#bcd6f7',.4),PK=FX(C('#ff8ac8',0,.5),0,.04),PB=VIN('#28324f',.5),BK=VIN('#ffa51f',.6),RD=FELT('#ff3a44');
  const GH=gem(46,1.0,.88,.92,3).filter(p=>!(p[2]>.5&&ab(p[0])<.8)).concat([[0,0,1,.87],[0,.5,.866,.95],[0,-.45,.893,.92],[.6,0,.8,1.12],[-.6,0,.8,1.12]]),IS=[[0,.52,.13],[.2,.44,.12],[-.2,.46,.12],[.4,.36,.11],[-.4,.34,.11],[.58,.24,.1],[-.58,.26,.1],[.1,.3,.1],[-.1,.28,.1],[.3,.24,.09],[-.3,.26,.09]];
  return (x,y,z)=>{const ax=ab(x),a=at(x,z),b=facet(x,y,z,GH);let h=O(b,mx(I2,I1,.55+y*.9+.3*n3(x*2.3,y*2.1,z*2.2)));h=blush(h,x,y,z,PK,{x:.64,y:.2,a:.12,b:.08});h=toy(h,x,y,z,{y:.04});h=grin(h,x,y,z,{y:-.3,w:.2,c:-.35,ln:.03});h=brw(h,x,y,z,{x:.38,y:.42,w:.19,r:.08,t:.2,c:SN,h:.1});
    // beard of icicles
    if(y<-.2&&z>-.1){let d=1e9;for(const s of IS){const zz=.8-.35*s[0]*s[0]*2.2;d=mn(d,cap(x,y,z,s[0],-.52,zz,s[0]*.92,-.6-s[1],zz+.08,s[2],.018))}h=U(h,O(d,mx(I3,I1,(-.6-y)*2.2)),.03)}h=U(h,O(smin(ell(...R2(ax-.17,y+.4,-.3),z-.9,.2,.075,.09),1e3,.01),SN),.02);
    // snow cap with a penguin on top
    if(y>.2){h=U(h,O(smax(b-.075-.02*sin(x*7)*sin(z*8),.6+.09*sin(a*4+1)+.05*sin(a*9)-y,.07),mx(SN2,SN,(y-.45)*3)),.015);const X=x-.08,Y=y-1.26,Z=z-.06;if(Y>-.5){let p=O(smin(ell(X,Y,Z,.23,.31,.21),ell(X,Y-.2,Z,.2,.19,.19),.05),PB);p=PT(p,Mx(mn(e2(X,Y+.06,.15,.2),e2(ab(X)-.065,Y-.19,.085,.1)),-Z),SN,.015);p=U(p,O(ell(...R2(ab(X)-.24,Y+.02,.3),Z,.05,.15,.1),PB),.02);p=U(p,O(cap(X,Y,Z,0,.15,.18,0,.13,.29,.045,.015),BK),.005);for(const s of[-1,1]){p=bead(p,X-.075*s,Y-.22,Z-.17,.045);p=U(p,O(smax(ell(X-.09*s,Y+.31,Z-.12,.075,.035,.1),-9,.01),BK),.008)}p=U(p,O(tor(X,Y-.05,Z,.185,.045),RD),.008);p=U(p,O(rbox(X-.12,Y+.07,Z-.2,.04,.1,.025,.02),RD),.01);h=U(h,p,.012)}}
    return h}})(),(()=>{
  const I1=FX(C('#a6e2ff',0,1),0,.04,-1),I2=FX(C('#3f9cff',0,1),0,.06,-1),I3=FX(C('#e0f8ff',0,1),0,.08,-1),SN=VIN('#fbfdff',.35),SN2=VIN('#bcd6f7',.35),BT=VIN('#2a4fa8',.5),GL=FX(C('#dffaff',0,1),0,.4);
  const GT=gem(30,.6,.52,.5,5),GF=gem(22,.24,.25,.24,7),GL2=gem(20,.24,.2,.27,9);
  return {torso:(x,y,z)=>{const b=facet(x,y-.16,z,GT),a=at(x,z);let d=O(b,mx(I2,I1,.5+y));if(z>0){let m=1e9;for(let i=0;i<3;i++){const [u,v]=R2(x,y-.26,i*PI/3);m=mn(m,seg2(u,v,-.15,0,.15,0)-.018,seg2(ab(u),ab(v),.08,0,.12,.045)-.013)}d=PT(d,Mx(m,-z+.1),GL,.01)}
      const w=bean(x,y,z,{c:.55,h:.5});let f=smax(smax(w-.09-.02*sin(a*13+y*14)*sin(y*22-a*5),-(w+.04),.03),Mx(y-.02,-.24-.05*sin(a*7)-y),.05);d=U(d,O(f,mx(SN2,SN,.7+sin(a*13+y*14)*.4)),.015);return tbelt(d,w+-.07,x,y,z,{y:.02,h:.05,c:BT,bk:TSILV,bw:.12,bh:.1})},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.17,.16),I2);d=U(d,O(facet(x,y+.02,z,GF)+.02,I1),.01);d=U(d,O(facet(x-.12,y+.45,z-.04,GF),mx(I2,I1,.9+(y+.45)*2)),.015);const a=at(x-.09,z-.03);return U(d,O(hy(hy(x-.08,z-.03)-.17,y+.27)-.06-.014*sin(a*9),SN),.012)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.17),I2);return U(d,O(smax(facet(x-.01,y+.28,z-.06,GL2),-(y+.425),.01),mx(I2,I1,.9+(y+.3)*2.5)),.012)}}})());

MK('king','Golden King',(()=>{
  const GS=C('#ffc94f',.68,.8),GS2=C('#ffae2a',.7,.82),BD=C('#fff3cf',.42,.85),BD2=C('#e6b95a',.55,.8),RV=FELT('#e01a40'),RV2=FELT('#a30f2c'),WH=FELT('#fffdf6'),BKK=FELT('#221a2a'),RB=FX(C('#ff1f4f',0,.96),0,.12),SB=FX(C('#1f7bff',0,.96),0,.14),EB=FX(C('#12d070',0,.96),0,.12),PK=VIN('#ff7a4a',.5),MO=VIN('#a9a4b8',.35),MO2=VIN('#ffb0c4',.4);
  const BE=[[0,-.68,.7,.26],[.27,-.62,.66,.24],[.5,-.48,.55,.22],[.7,-.26,.42,.2],[0,-.95,.64,.2],[.2,-.88,.62,.18]];
  return (x,y,z)=>{const ax=ab(x),r=hy(x,z*1.03),a=at(x,z),b=pop(x,y,z);let h=O(b,GS);h=blush(h,x,y,z,PK,{x:.6,y:.16});h=toy(h,x,y,z,{x:.36,y:.02});
    {const g=puffs(ax,y,z,BE,.035)-.014*sin(x*24+6*sin(y*5))*sin(y*20+z*9);h=U(h,O(g,mx(BD2,BD,.62+.5*sin(x*24+6*sin(y*5))*sin(y*20+z*9))),.02)}
    h=grin(h,x,y,z,{k:'open',y:-.45,w:.13,h:.1,c:.5});h=U(h,O(mn(smin(ell(...R2(ax-.17,y+.29,-.3),z-.96,.22,.09,.11),cap(ax,y,z,.32,-.33,.88,.5,-.2,.84,.06,.035),.05),sph(ax-.5,y+.15,z-.84,.055)),BD),.012);h=U(h,O(ell(x,y+.16,z-1.0,.14,.12,.13),GS2),.02);h=brw(h,x,y,z,{x:.36,y:.34,w:.11,r:.055,t:-.05,c:BD,cv:.6});
    // the crown, a mouse lives in it
    if(y>.2){let k=O(smax(ell(x,y-.72,z,.8,.42,.78),.5-y,.04)-.0,RV);k=DG(k,.03*ab(sin(a*4)));const n=7,i=Math.round(a*n/(2*PI)),da=(a-i*2*PI/n),tp=1.16-1.05*ab(da),sh=smax(smax(ab(r-.8-.17*(y-.5))-.04,y-tp,.035),.46-y,.02);k=U(k,O(sh,TGOLD),.01);k=U(k,O(len3(da*.93,y-1.2,r-.93)-.08,(i&1)?RB:TGOLD),.02);const F=r-.8-.17*(y-.5)-.04;k=U(k,O(smax(poly(da*.9/.1,(y-.79)/.13,DIA)*.1,ab(F)-.045,.03),[RB,SB,EB][(i+21)%3]),.006);
      let e=O(hy(r-.83,(y-.49)*.95)-.115-.012*sin(a*31+y*20)*sin(y*30),WH);e=PT(e,e2(fr(a*9/(2*PI))-.5,(y-.5)*2.2,.11,.13)*.3,BKK,.01);k=U(k,e,.012);
      const X=x-.08,Y=y-1.28,Z=z-.16;if(len3(X,Y,Z)<.7){let m=O(smin(sph(X,Y,Z,.2),cap(X,Y,Z,0,-.03,.12,0,-.05,.27,.12,.05),.04),MO);m=U(m,O(smax(hy(ab(X)-.18,Y-.16)-.12,ab(Z+.02)-.035,.03),MO),.02);m=PT(m,Mx(hy(ab(X)-.18,Y-.16)-.08,-Z),MO2,.01);m=U(m,O(sph(X,Y+.03,Z-.3,.038),MO2),.005);for(const s of[-1,1])m=bead(m,X-.08*s,Y-.04,Z-.17,.042);const cr=hy(X,Z);m=U(m,O(smax(smax(ab(cr-.09)-.022,Y-.26-.05*tri(at(X,Z)*5/(2*PI)),.012),.17-Y,.01),TGOLD),.006);k=U(k,m,.012)}h=U(h,k,.012)}
    return h}})(),(()=>{
  const GS=C('#ffc94f',.68,.8),RV=FELT('#e01a40'),RV2=FELT('#a30f2c'),WH=FELT('#fffdf6'),BKK=FELT('#221a2a'),RB=FX(C('#ff1f4f',0,.96),0,.12),SB=FX(C('#1f7bff',0,.96),0,.14),TI=VIN('#fffdf6',.45);
  const er=(d,a,y0,y,k)=>PT(d,e2(fr(a*k/(2*PI))-.5,(y-y0)*2.4,.12,.15)*.3,BKK,.01);
  return {torso:(x,y,z)=>{const b=bean(x,y,z),a=at(x,z);let d=O(b,GS);d=PT(d,(ab(fr((x+y)*5)-.5)-.44)*-.2*0+Mx((.045-ab(fr((x+y)*4.6)-.5))*.2,-9)+1,GS);d=coat(d,b,x,y,z,{c:RV,in:RV2,t:WH,tr:.05,g:.2,gv:.12,gl:.08,h:-.25,f:.14});let e=O(tor(x,y-.55,z*1.03,.42,.14)-.012*sin(a*27+y*18)*sin(y*30),WH);e=er(e,a,.56,y,8);d=U(d,e,.015);d=tbelt(d,b,x,y,z,{y:.04,h:.055,c:RV2,bk:TGOLD,bw:.12,bh:.1});if(z>0){d=U(d,O(hy(hy(x,(y-.6)*1.05)-.33,z-.44-.32*(.6-y))-.032,TGOLD),.006);d=U(d,O(smax(hy(x,y-.24)-.125,ab(z-.57)-.04,.03),TGOLD),.008);d=U(d,O(ell(x,y-.24,z-.6,.07,.07,.045),SB),.006)}return d},
    arm:s=>(x,y,z)=>{const a=at(x-.075,z-.025);let d=O(cap(x,y,z,0,-.01,0,.08,-.26,.03,.175,.2),RV);let c=O(hy(hy(x-.08,z-.028)-.15,y+.29)-.085-.01*sin(a*17),WH);c=PT(c,e2(fr(a*5/(2*PI))-.5,(y+.29)*2.4,.14,.15)*.2,BKK,.01);d=U(d,c,.012);return U(d,O(mitt(x,y,z,1.04),GS),.01)},
    leg:s=>(x,y,z)=>{let d=shoe(O(stub(x,y,z,.17),TI),x,y,z,{c:TGOLD,so:RV2,tp:TGOLD});return U(d,O(sph(x-.01,y+.28,z-.3,.055),RB),.006)}}})());

RARE('toigo','Golden Toilet','toilet',{'#fbfcff':FX(C('#ffc93a',.5,.86),0,.1),'#cfdcf2':C('#d98a08',.8,.82),'#2fa8ff':C('#7a1fe0',.12,.93),'#1678cc':C('#4a0fa0',.12,.9),'#3fd6ff':C('#5ff5ff',0,1),'#ff9ab8':C('#ff7a3a',.3,.8),'#fffdf8':C('#8fdc8a',0,.3),'#c99a62':C('#2f7a3a',0,.4),'#ff7a1f':C('#ff2f6a',.1,.92),'#ffd86a':C('#ffe9a0',.5,.9),'#a8dcff':C('#7a1fe0',.12,.93),'#ffd21f':C('#ffffff',.1,.9),'#c3d3ea':C('#3f7a3f',0,.4)},{rep:[["h=toy(h,x,y,z,{y:-.02})","h=toy(h,x,y,z,{y:-.02,st:1})"]]});

RARE('cacne','Neon Cactus','cactus',{'#46bf62':C('#181238',.12,.88),'#1f8a45':FX(C('#14ff7a',0,.9),0,.3),'#fff6d8':FX(C('#ff3fe0',0,.9),0,.34),'#ff8fb0':FX(C('#ff2fd0',0,.8),0,.22),'#ff3f9b':FX(C('#ff1fc0',0,.9),0,.26),'#ff9fd4':FX(C('#ff8af0',0,.9),0,.34),'#ffd52a':FX(C('#ffe23a',0,.9),0,.42),'#e0703a':C('#241a52',.15,.88),'#c2562a':C('#120d2a',.15,.88),'#1fc4bf':FX(C('#12e0ff',0,.9),0,.4),'#fff6e4':FX(C('#ff3fe0',0,.9),0,.36),'#e2b070':C('#181238',.12,.85),'#b8803f':FX(C('#12e0ff',0,.9),0,.36),'#ff3f7f':FX(C('#ff1f6a',0,.9),0,.4),'#8a5a34':C('#181238',.12,.9),'#c89a5a':FX(C('#12e0ff',0,.9),0,.3)},{rep:[["h=toy(h,x,y,z,{x:.35,y:.02})","h=toy(h,x,y,z,{x:.35,y:.02,c:NE,em:.7,nh:1})"],["const GR=VIN('#46bf62',.4),GR2=VIN('#1f8a45',.4),SPN=VIN('#fff6d8',.5),PK=","const NE=FX(C('#5fffb0',0,.6),0,.7),GR=VIN('#46bf62',.4),GR2=VIN('#1f8a45',.4),SPN=VIN('#fff6d8',.5),PK="]]});

RARE('shrga','Galaxy Mushroom','shroom',{'#fff1d6':C('#ead8ff',0,.75),'#12b0a6':FX(C('#ffffff',0,.94),1),'#0a7684':FX(C('#ffffff',0,.94),1),'#ffe64a':C('#2ff0ff',0,.95),'#ffdba6':FX(C('#8a4dff',0,.8),0,.18),'#d89a5a':C('#2a1470',0,.7),'#ff8f8a':FX(C('#ff5fd8',0,.8),0,.18),'#ffc27a':C('#ffd0f4',0,.7),'#ff5f8a':FX(C('#ffc81f',0,.92),0,.2),'#ffd6a0':C('#ff5a1f',0,.85),'#f0cf9a':C('#b490ff',0,.75),'#7ed23f':FX(C('#a04dff',0,.85),0,.14),'#3f9a2a':C('#2f1a8a',.1,.85),'#8a5a34':C('#140c36',.1,.88)},{rep:[["h=toy(h,x,y,z,{x:.33,y:-.1,b:.26})","h=toy(h,x,y,z,{x:.33,y:-.1,b:.26,st:1})"]],ex:ORBS([[-1.32,.95,.5,.15],[-1.0,1.42,.3,.085],[1.42,1.02,.3,.1],[-1.3,-.1,.45,.07],[1.12,-.12,.6,.065]],{p:C('#ff9a3c',0,.8),p2:C('#ffe0a0',0,.8),p3:C('#e0552a',0,.8),r:FX(C('#35e6ff',0,.9),0,.38),s:FX(C('#ffe23a',0,.9),0,.45)})});

RARE('kindi','Diamond King','king',{'#ffc94f':FX(C('#d6efff',.22,1),0,.05,.6),'#ffae2a':FX(C('#7ac8ff',.1,1),0,.1),'#fff3cf':FX(C('#ffffff',.12,.96),0,.04,1),'#e6b95a':FX(C('#a8dcff',.1,.96),0,.06),'#e01a40':C('#3420c8',.1,.62),'#a30f2c':C('#1a0f7a',.1,.62),'#fffdf6':C('#ffffff',0,.35),'#221a2a':C('#2a6fff',0,.5),'#ff1f4f':C('#12e8ff',0,.98),'#1f7bff':C('#ff3fc8',0,.98),'#12d070':C('#a04dff',0,.98),'#ff7a4a':FX(C('#ff7ad8',0,.8),0,.12),TGOLD:C('#eef5ff',.82,.95)},{rep:[["h=toy(h,x,y,z,{x:.36,y:.02})","h=toy(h,x,y,z,{x:.36,y:.02,st:1})"]]});
