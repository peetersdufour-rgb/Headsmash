F.ram=()=>{const WO=hex('#e6d3b6'),FA=hex('#3d2b45'),FA2=hex('#2c1e33'),MZ=hex('#e6b896'),NO=hex('#2a1b2c'),HO=hex('#eda22e'),HO2=hex('#7a3f10'),HO3=hex('#c47420'),HT=hex('#ffe2a0'),PK=hex('#ff2a7f'),PK2=hex('#c80f5a'),PK3=hex('#ff86b8'),WH=hex('#ffffff'),IR=hex('#14d8bf'),PU=hex('#08070b'),
    GO=hex('#ffc63d'),TH=hex('#fffaf0'),MO=hex('#4b0f1f'),TG=hex('#ff6f8e'),DN=hex('#2d6be0'),DN2=hex('#1a4299'),BKL=hex('#1c1a22'),SI=hex('#e4e9f1'),HF=hex('#241a29'),JE=hex('#2c2f4d'),EA=hex('#ff9ab0');
  const piv={legL:[-.23,.42,0],legR:[.23,.42,0],torso:[0,.38,0],armL:[-.52,.72,0],armR:[.52,.72,0],headP:[0,.74,0]},HY=1.02;
  const poly=(x,y,P)=>{let d=1e9,s=1;for(let i=0,j=P.length-1;i<P.length;j=i++){const ex=P[j][0]-P[i][0],ey=P[j][1]-P[i][1],wx=x-P[i][0],wy=y-P[i][1],t=clamp((wx*ex+wy*ey)/(ex*ex+ey*ey),0,1),bx=wx-ex*t,by=wy-ey*t;d=Math.min(d,bx*bx+by*by);const a=y>=P[i][1],b=y<P[j][1],c=ex*wy>ey*wx;if((a&&b&&c)||(!a&&!b&&!c))s=-s}return s*Math.sqrt(d)};
  // wool: puffs spread evenly over the head, none over the face
  const W=[];for(let i=0,N=84;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>.05&&Math.pow(x/.74,2)+Math.pow((y+.1)/.72,2)<1)continue;W.push([x*.9,y*.84+.02,z*.88-.06,.235+.045*Math.sin(i*7.3)])}
  for(const s of[-1,1])for(const [a,b,c,r] of[[.3,.8,.42,.2],[.52,.93,.16,.21],[.44,.62,.62,.17],[.68,.5,.52,.17],[.84,.32,.4,.17]])W.push([a*s,b,c,r]);
  const wool=(x,y,z)=>{const b=ell(x,y-.02,z+.06,.98,.92,.95);if(b>.5)return b-.2;if(b<-.25)return b;let d=b;for(const w of W){const p=x-w[0],q=y-w[1],r=z-w[2],m=d+w[3]+.05;if(m>0&&p*p+q*q+r*r<m*m)d=smin(d,len3(p,q,r)-w[3],.05)}return d};
  // the horns: a tube along a spiral that opens to the front and the side; fine rings all along it
  const HN=[],HS=64,HG=[],HL=[0];{const al=.8,cx=.95,cy=.22,cz=.02;for(let i=0;i<=HS;i++){const t=i/HS,ps=(166-420*t)*PI/180,R=.6*Math.pow(1-t,.8)+.145,u=Math.cos(ps)*R;HN.push([cx+u*Math.cos(al)+.2*t*Math.sin(al)+.07*t,cy+Math.sin(ps)*R-.05*t,cz-u*Math.sin(al)+.46*t*Math.cos(al),(.268*Math.pow(1-t,.66)+.03)*(.72+.28*clamp(t/.08,0,1))])}
    for(let i=1;i<=HS;i++){const a=HN[i-1],b=HN[i];HL.push(HL[i-1]+len3(a[0]-b[0],a[1]-b[1],a[2]-b[2]))}
    for(let g=0;g<HS;g+=8){let c=[0,0,0],r=0;for(let i=g;i<=g+8;i++)for(let k=0;k<3;k++)c[k]+=HN[i][k]/9;for(let i=g;i<=g+8;i++)r=Math.max(r,len3(HN[i][0]-c[0],HN[i][1]-c[1],HN[i][2]-c[2])+HN[i][3]);HG.push([c[0],c[1],c[2],r])}}
  // returns the distance, how far along the horn (0 to 1), how high on a ring (0 to 1), the smooth distance and the way along it
  const horn=(x,y,z)=>{const b=sph(x-1.02,y-.2,z-.05,1.05);if(b>.35)return [b,0,1,b,0];let d=1e9,T=0,L=0;for(let g=0;g<HG.length;g++){const G=HG[g];if(len3(x-G[0],y-G[1],z-G[2])-G[3]>d)continue;for(let i=g*8;i<g*8+8;i++){const a=HN[i],c=HN[i+1],ex=c[0]-a[0],ey=c[1]-a[1],ez=c[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],h=clamp((px*ex+py*ey+pz*ez)/(ex*ex+ey*ey+ez*ez),0,1),q=len3(px-ex*h,py-ey*h,pz-ez*h)-mix(a[3],c[3],h);if(q<d){d=q;T=(i+h)/HS;L=mix(HL[i],HL[i+1],h)}}}
    const v=Math.abs(Math.sin(PI*27*Math.pow(T,.64))),k=clamp(v/.62,0,1),kk=k*k*(3-2*k);return [d+.024*(1-kk)*Math.pow(1-T,.4),T,kk,d,L]};
  // mouth: a lopsided grin
  const mT=x=>-.47+.5*(x-.03)*(x-.03)+.2*x,mR=(x,y)=>{const u=clamp((x-.05)/.36,-1,1),h=.2*Math.pow(1-u*u,.6);return smax(smax(y-mT(x),mT(x)-h-y,.02),Math.abs(x-.05)-.35,.03)};
  const M=[[63,.5,.18,-20,-.1],[73,.66,.19,2,.15],[83,.78,.195,8,-.08],[94,.76,.195,12,-.24],[104,.8,.195,12,.17],[116,.7,.19,15,-.11],[127,.68,.185,16,.15],[139,.58,.18,18,-.1],[151,.54,.175,18,.07],[164,.44,.17,18,-.05],[178,.38,.16,18,.04],[192,.3,.15,16,-.02]];
  // the ridge they stand on
  const ridge=(x,yy,zz)=>{const rr=Math.hypot(yy,zz),g=Math.atan2(yy,zz)*180/PI,a=g<-90?g+360:g,o=Math.max(0,66-a,a-196)*.016;return Math.hypot(x*.95,(rr-.93)*.8,o)-.165+.05*clamp((a-120)/76,0,1)};
  const head=(x,y,z)=>{y-=HY;const ax=Math.abs(x);let h=O(wool(x,y,z),WO);
    // face, muzzle
    let f=O(ell(x,y+.08,z-.2,.83,.84,.86),FA);if(z>.22){f=U(f,O(ell(x,y+.44,z-.78,.55,.37,.45),MZ),.05);
    const mz=ell(x,y+.44,z-.78,.55,.37,.45),m=mR(x,y);f=S(f,O(Math.max(m*.8,.7-z,-(mz+.15)),MO),.02);
    let te=O(Math.max(m*.8-.012,mz+.03,mT(x)-.105-y,.7-z),TH);const tx=(x-.05)/.115;te=PT(te,(.5-Math.abs(tx-Math.floor(tx)-.5))*.115-.007,hex('#b99c86'),.01);te=PT(te,Math.abs(x-.05-.1725)-.05,GO,.01);f=U(f,te,.0);
    f=U(f,O(ell(x-.1,y+.655,z-.93,.17,.08,.14),TG),.01);
    // nose with a gold ring
    f=U(f,O(ell(x,y+.235,z-1.17,.175,.105,.1),NO),.03);for(const s of[-1,1])f=PT(f,ell(x-.075*s,y+.245,z-1.27,.03,.022,.06),hex('#0d070e'),.01);
    f=U(f,O(tor(x,z-1.235,y+.335,.092,.024),GO),.004);
    // eyes: half closed and sure of himself, one brow up
    for(const s of[-1,1]){const cx=.31*s,cy=.13,cz=.86,r=.275;let e=O(sph(x-cx,y-cy,z-cz,r),WH);const px=cx-.022*s+.035,py=cy-.02,pz=cz+r*.95;e=PT(e,Math.hypot(x-px,y-py,z-pz)-r*.6,hex('#0a7d72'),.012);e=PT(e,Math.hypot(x-px,y-py,z-pz)-r*.53,IR,.02);e=PT(e,Math.hypot(x-px,y-py,z-pz)-r*.33,PU,.012);e=PT(e,Math.hypot(x-px+.055,y-py-.075,z-pz-.0)-.042,WH,.01,.5);e=PT(e,Math.hypot(x-px-.05,y-py+.06,z-pz)-.02,WH,.01,.3);f=U(f,e,.02);
      const up=s<0?.115:.05,lid=Math.max(sph(x-cx,y-cy,z-cz,r+.04),-(y-cy-up-.3*(ax-.31)));f=U(f,O(lid,FA2),.02);const lo=Math.max(sph(x-cx,y-cy,z-cz,r+.03),y-cy+.17-.12*(ax-.31));f=U(f,O(lo,FA2),.02);
      const by=s<0?.115:.0;f=U(f,O(smin(cap(x,y,z,.12*s,.33+by*.8,1.05-by*.12,.36*s,.45+by,1.0-by*.2,.088,.082),cap(x,y,z,.36*s,.45+by,1.0-by*.2,.6*s,.47+by,.86-by*.2,.082,.035),.03),PK),.02)}}
    h=U(h,f,.03);
    // ears under the horns
    {const ex=ax-1.08,ey=y+.47,ez=z-.2,c=Math.cos(.5),q=Math.sin(.5),rx=ex*c-ey*q,ry=ex*q+ey*c;let e=O(ell(rx,ry,ez,.44,.18,.1),FA);e=S(e,O(ell(rx-.05,ry,ez-.11,.32,.115,.08),EA),.02);h=U(h,e,.04)}
    // horns, darker at the root and pale at the tip
    {const q=horn(ax,y,z),T=q[1],k=q[2],u=clamp(T/.42,0,1),w=clamp((T-.45)/.5,0,1),c0=[0,1,2].map(i=>mix(HO2[i],mix(mix(HO3[i],HO[i],u),HT[i],.85*w*w*(3-2*w)),.12+.88*k));let hn=O(q[0],c0);
      // one horn has met a wall too many: a bandage around it
      if(x>0){const l=q[4]-HL[HS]*.6,m=Math.abs(l),w1=l+.05*Math.sin(Math.atan2(y-.2,x-1)*3);let b=O(smax(q[3]-.034+.008*Math.pow(Math.abs(Math.cos(PI*w1/.085)),10),m-.13,.02),hex('#fff3e2'));b=PT(b,.018-Math.abs(((w1/.085+.5)%1+1)%1-.5)*.085-.012+.0,hex('#fff3e2'),.01);b=PT(b,Math.abs(((w1/.085+.5)%1+1)%1-.5)*.085-.005,hex('#d8b9a0'),.008);hn=U(hn,b,.006)}h=U(h,hn,.03)}
    // mohawk: one crest of spikes from the forehead to the neck
    {let p=1e9;const zz=z+.05,yy=y-.03,rr=Math.hypot(yy,zz);if(ax<.85&&rr>.5){p=ridge(x,yy,zz);for(const [a,l,r,b,q] of M){const g=a*PI/180,g2=(a+b)*PI/180,bz=.8*Math.cos(g),by=.8*Math.sin(g),mz=bz+l*.6*Math.cos(g+b*.006),my=by+l*.6*Math.sin(g+b*.006),tz=mz+l*.62*Math.cos(g2),ty=my+l*.62*Math.sin(g2),x0=q*.25,x1=q*.75,x2=q*1.5;
        p=smin(p,smin(cap(x,yy,zz,x0,by,bz,x1,my,mz,r,r*.74),cap(x,yy,zz,x1,my,mz,x2,ty,tz,r*.74,.03),.04),.06)}
      const c1=clamp((rr-1.0)/.32,0,1),c2=clamp((rr-1.34)/.3,0,1);h=U(h,O(p,[0,1,2].map(i=>mix(mix(PK2[i],PK[i],c1),PK3[i],c2*.8))),.03)}}
    return h};
  const TW=[];for(let i=0,N=46;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996,x=Math.cos(a)*r,z=Math.sin(a)*r;if(y<-.62)continue;TW.push([x*.37,y*.3+.29,z*.33,.115])}
  const BOLT=[[.02,.12],[-.075,-.02],[-.012,-.012],[-.045,-.13],[.075,.03],[.012,.022],[.06,.12]],STAR=[];for(let i=0;i<20;i++){const a=i*PI/10,r=i%2?.115:.215+.03*Math.sin(i*5);STAR.push([Math.cos(a)*r,Math.sin(a)*r*.86])}
  const torso=(x,y,z)=>{let d=O(ell(x,y-.27,z,.42,.35,.37),WO);if(ell(x,y-.27,z,.5,.42,.45)<.3)for(const w of TW)d=U(d,O(sph(x-w[0],y-w[1],z-w[2],w[3]),WO),.035);
    d=U(d,O(ell(x,y-.0,z,.44,.2,.38),JE),.02);d=U(d,O(cylY(x,y-.115,z*1.12,.455,.045,.02),BKL),.01);d=U(d,O(rbox(x,y-.115,z-.42,.095,.07,.035,.025),GO),.006);d=PT(d,Math.max(rr2(x,y-.115,.055,.032,.012),.4-z),BKL,.008);
    for(const a of[-1.15,-.75,.75,1.15,1.6,-1.6])d=U(d,O(sph(x-Math.sin(a)*.462,y-.115,z-Math.cos(a)*.415,.024),SI),.003);
    // denim vest, open in front, with a raised collar
    const o=ell(x,y-.28,z,.545,.42,.485),w=.15+.3*Math.max(0,y-.3)+.05*Math.max(0,.3-y);let v=smax(smax(o,-(o+.075),.02),.15-y,.03);v=smax(v,Math.min(w-Math.abs(x),z),.02);v=smax(v,y-.6,.03);
    let V=O(v,DN);const cl=Math.max(tor(x,y-.545,z*1.05,.31,.082),-0);let cv=smax(cl,Math.min(w+.0-Math.abs(x),z),.03);V=U(V,O(cv,DN2),.02);
    V=PT(V,Math.abs(Math.abs(x)-w-.035)-.006,hex('#ffd27a'),.008);V=PT(V,Math.abs(y-.19)-.006,hex('#ffd27a'),.008);
    if(z>0)V=PT(V,poly(x+.33,(y-.33)*1.0,BOLT),GO,.008);else{V=PT(V,poly(x,y-.37,STAR)-.022,PK,.008);V=PT(V,poly(x,y-.37,STAR),GO,.008)}
    d=U(d,V,.008);for(const s of[-1,1])for(const [a,b,c] of[[.33,.605,.12],[.39,.58,0],[.33,.605,-.13]])d=U(d,O(sph(x-a*s,y-b,z-c,.036),SI),.004);
    // tail
    for(const [a,b,c,r] of[[0,.13,-.5,.13],[.07,.18,-.55,.09],[-.07,.17,-.55,.09],[0,.1,-.6,.09]])d=U(d,O(sph(x-a,y-b,z-c,r),WO),.03);
    return d};
  const SP=[[0,.02,0,.165],[.1,-.03,.05,.12],[.1,-.03,-.07,.12],[.02,-.08,.11,.11],[.02,-.08,-.11,.11],[.14,-.1,0,.1],[.05,.1,.06,.1],[.05,.1,-.06,.1]];
  const arm=s=>(x,y,z)=>{x*=s;let d=O(cap(x,y,z,.03,-.08,0,.08,-.24,.02,.125,.12),FA);for(const [a,b,c,r] of SP)d=U(d,O(sph(x-a,y-b,z-c,r),WO),.03);
    d=U(d,O(smax(tor(x-.08,y+.25,z-.02,.125,.055),Math.abs(y+.25)-.048,.02),BKL),.008);for(let k=0;k<7;k++){const a=k*PI*2/7;d=U(d,O(sph(x-.08-Math.sin(a)*.178,y+.25,z-.02-Math.cos(a)*.178,.026),SI),.003)}
    let h=O(smin(cap(x,y,z,.035,-.36,.05,.015,-.47,.1,.11,.085),cap(x,y,z,.155,-.36,.03,.175,-.47,.07,.11,.085),.02),HF);return U(d,h,.03)};
  const leg=s=>(x,y,z)=>{x*=s;let d=O(cap(x,y,z,0,.02,0,.01,-.13,.01,.165,.172),JE);d=PT(d,Math.max(rr2(x-.01,y+.045,.075,.05,.03),-z),WO,.008);d=PT(d,Math.max(Math.abs(Math.abs(y+.045)-.018)-.006,Math.abs(x-.01)-.075,-z),hex('#8b90b5'),.006);
    const up=ell(x-.01,y+.27,z-.065,.215,.17,.285);let b=O(smin(up,cylY(x-.01,y+.17,z-.0,.185,.06,.05),.05),PK);b=PT(b,sph(x-.01,y+.33,z-.33,.14),TH,.012);
    const so=smax(ell(x-.01,y+.28,z-.07,.255,.3,.325),Math.abs(y+.385)-.045,.02);b=U(b,O(so,TH),.006);b=PT(b,Math.max(Math.abs(y+.378)-.008,-(so+.02)),PK2,.006);
    for(const [q,zz] of[[.2,.19],[.245,.245]])b=U(b,O(cap(x,y,z,-.07,-q,zz,.09,-q,zz,.02,.02),TH),.004);b=U(b,O(tor(x-.01,y+.12,z-.0,.165,.03),TH),.008);
    return U(d,b,.01)};
  const parts={headP:{ev:head,min:[-1.8,HY-1.12,-1.62],max:[1.8,HY+1.92,1.42],cs:.025},torso:{ev:torso,min:[-.62,-.24,-.74],max:[.62,.72,.56],cs:.02},
    armL:{ev:arm(-1),min:[-.44,-.6,-.28],max:[.32,.26,.32],cs:.016},armR:{ev:arm(1),min:[-.32,-.6,-.28],max:[.44,.26,.32],cs:.016},
    legL:{ev:leg(1),min:[-.3,-.5,-.32],max:[.32,.24,.44],cs:.018},legR:{ev:leg(-1),min:[-.32,-.5,-.32],max:[.3,.24,.44],cs:.018}};
  return {piv,parts}};
