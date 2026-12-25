MK('pirate','Pirate',(()=>{
  const SK=SKN('#d0733d'),SK2=SKN('#b04a2b'),HR=HAR('#26120b'),HR2=HAR('#3d1f12'),NV=CLO('#1a2150'),NV2=CLO('#10163a'),BN=CLO('#cf1629'),BONE=C('#fff1d6',0,.35),LT=LEA('#17131a'),TEAL=C('#0fb5a8',0,.3),CRB=C('#f0421c',0,.6),CRB2=C('#b3240f',0,.6);
  const A=[[-1.46,.5],[-1.22,.76],[-.86,1.06],[-.46,1.27],[0,1.36],[.46,1.27],[.86,1.06],[1.22,.76],[1.46,.5],[1.08,.4],[.55,.35],[0,.38],[-.55,.35],[-1.08,.4]],AR=round(A,4);
  const FE=feather([.78,.72,.5],.98,.18,1.55,.27,-.42,11),MU=tube([[-.02,-.29,.98,.09],[.2,-.35,.98,.135],[.44,-.39,.86,.105],[.66,-.3,.77,.062],[.74,-.1,.8,.03]],16),
    BR=[braid(0,-1.0,.6,.56,.15,5,0,.02),braid(.36,-.88,.5,.42,.125,4,.05,.0)],LK=tubes([[[.8,.02,-.12,.17],[.93,-.42,-.12,.18],[.98,-.85,-.05,.12],[1.1,-1.08,.08,.03]],[[.62,.1,-.5,.24],[.78,-.45,-.52,.24],[.8,-.95,-.45,.15],[.92,-1.2,-.38,.03]],[[.2,.1,-.72,.3],[.24,-.5,-.78,.28],[.25,-1.0,-.7,.18],[.3,-1.28,-.62,.04]]],.06);
  const E={x:.31,y:.09,z:.62,r:.265,ir:C('#12a0ff',0,1),lid:SKN('#bb5f30'),br:HR,bt:.085,m:'mad',only:1,by:.0};
  const crab=(h,X,Y,z)=>{const x=X+.5,y=Y-1.4,ax=ab(x);z-=.74;if(len3(x,y,z)>.62)return h;let c=ell(x,y,z,.23,.14,.17);for(const q of[-.09,.02,.12])c=smin(c,smin(cap(ax,y,z,.18,-.02,q,.3,.02,q*1.6,.035,.03),cap(ax,y,z,.3,.02,q*1.6,.36,-.12,q*1.9,.03,.012),.01),.02);c=smin(c,cap(ax,y,z,.17,.05,.08,.3,.2,.12,.04,.045),.02);let k=O(c,CRB);
    const cl=smax(ell(ax-.33,y-.29,z-.13,.1,.13,.075),-Mx(ab(ax-.33-.0)-.045+.25*(y-.32),.28-y),.015);k=U(k,O(cl,CRB),.02);k=PT(k,-(y+.03),CRB,.01);k=PT(k,y+.05,CRB2,.05);for(const s of[-1,1]){k=U(k,O(cap(x,y,z,.08*s,.1,.08,.09*s,.23,.1,.022,.022),CRB),.01);k=U(k,O(sph(x-.09*s,y-.25,z-.11,.06),EYW),.002);k=PT(k,len3(x-.09*s+.01,y-.25,z-.17)-.03,INK,.008)}return U(h,k,.004)};
  return (x,y,z)=>{const ax=ab(x),b=skull(x,y,z,{jw:.6,jd:.56,ch:.24});let h=O(b,SK);
    h=UB(h,O(ell(ax-.5,y+.17,z-.62,.2,.14,.16),SK2),.1,.22);h=ear(h,x,y,z,SK,SK2);h=nose(h,x,y,z,{c:SK2,s:1.25,y:-.14,z:.88});
    // bandana with dots under the hat, knotted at the side
    if(y>.05){let bn=O(smax(b-.045,.4+.05*sin(x*3)-y,.02),BN);bn=PT(bn,(hy(fr(at(x,z)*3.4)-.5,fr(y*7)-.5)-.24)*.12,BONE,.012);h=U(h,bn,.004)}
    // hair
    if(z<.35){const l=LK(ax,y,z);let k=smin(smax(ell(x,y+.0,z+.16,.94,.9,.84),y-.5,.05),l[0],.08)+gro((at(x,z)*5+y*.5),.022,2);h=U(h,O(k,mx(HR,HR2,l[1]*.9)),.012)}
    // one eye, one patch
    h=eyes(h,x,y,z,E);if(z>-.5){const p=smin(ell(x+.31,y-.09,z-.74,.285,.27,.18),b-.02+ab(ab(z)<9?0:0)+Mx(0,ab((y-.12)-(x>-.31?.42:-.12)*(x+.31))-.028),.012);let q=O(p,LT);q=PT(q,stit(hy((x+.31)/1.05,y-.09)-.215,at(x+.31,y-.09)*.21,.06),C('#8c8395'),.006);if(y<.5)h=U(h,q,.004)}
    if(z>.3)h=U(h,O(cap(x,y,z,-.55,.43,.66,-.12,.36,.87,.05,.085)+gro((y+x*.2)*16,.01),HR),.012);
    // beard with three plaits
    if(y<.2){const f=at(x,.35-y);let q=smin(ell(x,y+.6,z-.3,.7,.46,.5),smin(cap(ax,y,z,.82,.08,.1,.74,-.42,.22,.1,.2),ell(x,y+.86,z-.5,.42,.2,.26),.12),.14)+gro(f*7.5,.026*clamp(-.15-y,0,.3)/.3,2);for(let i=0;i<2;i++){const c=BR[i];q=smin(q,c(i?ax:x,y,z),.03)}h=U(h,O(q,mx(HR,HR2,.5+.5*sin(f*23))),.012);
      for(const [X,Y,Z,r] of[[0,-1.47,.61,.115],[.4,-1.24,.5,.1]]){const u=(X?ax:x)-X;h=U(h,O(smax(hy(u,z-Z)-r,ab(y-Y)-.05,.02),GOLD),.003);h=PT(h,Mx(ab(y-Y)-.012,hy(u,z-Z)-r-.03),dk(GOLD,.35),.008);h=U(h,O(cap(u,y,z,0,Y-.06,Z,0,Y-.17,Z+.02,r*.8,.015)+gro(at(u,z-Z)*2,.012),HR2),.004)}}
    h=mouth(h,x,y,z,{y:-.45,x:.02,w:.33,h:.29,c:.35,k:.12,t:.11,b:.08,g:1,n:.125,lp:SK2,tz:.66});
    {const m=MU(ax,y,z);h=U(h,O(m[0]+gro((y*.8-ax*.35)*17,.013,2),mx(HR,HR2,m[1])),.012)}
    // the hat: two high flaps, rope along the edge, skull, feather and a crab that moved in
    let [X,Y]=R2(x,y-.45,-.06);Y+=.34;if(y>.05){const zE=.87+.16*(Y-.4),q=e2(X,z,1.5,zE),[p,pl]=ab(q)<.3?polyS(X,Y,AR):[-.2,0];let t=O(smax(p-.035,ab(q)-.045,.035),NV);t=PT(t,q,NV2,.02);t=U(t,O(smax(ell(X,Y-.42,z,1.0,.62,.8),.36-Y,.03),NV2),.02);
      const bt=smax(ab(hy(X/1.02,z/.84)-1)*.8-.05,ab(Y-.42)-.055,.02);t=U(t,O(bt,NV),.01);
      const rp=hy(p+.01,q),an=at(q,p+.01);t=U(t,O(rp-.058+.012*sin(an*2+pl*46),GOLD),.004);
      if(z>0){const zs=zE*sq(Mx(0,1-X*X/2.25))+.045,u=X+.0,v=Y-.86,w=z-zs,au=ab(u);let s=O(smin(ell(u,v-.05,w,.215,.18,.085),rbox(u,v+.125,w,.125,.1,.065,.05),.05),BONE);s=S(s,O(ell(au-.082,v-.02,w-.06,.058,.066,.07),NV2),.015);s=S(s,O(ell(u,v+.065,w-.08,.022,.034,.05),NV2),.01);s=PT(s,Mx(ab(au-.035)-.006,v+.12,-(v+.24)),NV2,.006);
        let bo=1e9;for(const k of[-1,1]){bo=mn(bo,cap(u*k,v,w,-.34,-.17,-.02,.34,.2,-.02,.036,.036));for(const e of[-1,1])bo=mn(bo,sph(u*k-.35*e+.03*e*0,v-(e>0?.2:-.17)-.035,w+.02,.052),sph(u*k-.385*e,v-(e>0?.2:-.17)+.025,w+.02,.052))}t=U(t,O(bo,BONE),.004);t=U(t,s,.004)}
      const fe=FE(X,Y,z);t=U(t,O(fe[0],mx(BONE,TEAL,(fe[1]-.4)*5)),.004);
      h=U(h,t,.006);h=crab(h,X,Y,z)}
    // earring
    return U(h,O(tor(x-.99,z+.02,y+.33,.12,.03),GOLD),.003)}})(),(()=>{
  const SK=SKN('#d0733d'),CR=CLO('#ad1127'),CR2=CLO('#6b0a1e'),CRM=CLO('#fff0d6'),NV=CLO('#232a5c'),LT=LEA('#5b2f18'),LT2=LEA('#9a5c2c'),SH=CLO('#e0a020'),WD=C('#a8682f',0,.3);
  return {torso:(x,y,z)=>{const b=trunk(x,y,z,{cw:.45,hw:.45,bl:.06}),a=at(x,z);let d=O(b,CRM);if(z>0)for(let i=0;i<4;i++)d=U(d,O(ell(x,y-.52+.09*i,z-.41-.012*i,.15,.055,.07)+.014*sin(x*48+i*2),CRM),.006);
      d=PT(d,y-.08,NV,.008);d=PT(d,Mx(y-.08,(ab(fr(a*3.4)-.5)-.2)*.3),CRM,.01);d=U(d,O(smax(b-.05-.014*sin(y*70+a*3),ab(y-.13)-.095,.03),SH),.004);d=belt(d,b-.03,x,y,z,{y:.14,h:.05,c:LT,bk:GOLD,bw:.155,bh:.12,bz:.49});
      d=coat(d,b,x,y,z,{c:CR,in:CR2,t:GOLD,g:.2,h:-.3,f:.36});if(z>0)for(const q of[.44,.32,.2,.05,-.08]){const X=.31+(q<.1?.03:0),R=.52+.36*Mx(0,.16-q)+(q>.4?-.03:0);d=btn(d,ab(x),y,z,X,q,sq(R*R-X*X)/1.08+.01,.036,GOLD);if(q>.1)d=PT(d,Mx(ab(y-q)-.012,ab(ab(x)-.36)-.07),GOLD,.006)}
      return collar(d,x,y,z,{c:CR2,h:.68,g:.16})},
    arm:s=>(x,y,z)=>{let d=O(sleeve(x,y,z,.155,.15),CR);d=cuff(d,x,y,z,{c:CRM,y:.37,h:.04,r:.15,f:.4,dn:1});d=cuff(d,x,y,z,{c:CR2,t:GOLD,r:.165,f:.2,h:.07,y:.27});for(const q of[.05,-.05])d=btn(d,x,y,z,.075+.185,-.27,.02+q,.026,GOLD);d=U(d,O(fist(x,y,z),SK),.01);return pad(d,x,y,z,{c:GOLD,fr:1,t:GOLD,r:.2})},
    leg:s=>(x,y,z)=>{if(s<0){let d=O(cap(x,y,z,0,.03,0,0,-.1,0,.17,.15),NV);d=U(d,O(cone(x,y,z,-.2,-.05,.13,.17,.03),LT),.005);d=U(d,O(cylY(x,y+.09,z,.178,.022,.012),GOLD),.003);d=U(d,O(cone(x,y,z,-.42,-.16,.07,.105,.02)+gro(at(x,z)*1.6,.008),WD),.004);return U(d,O(cylY(x,y+.39,z,.085,.03,.012),IRON),.003)}
      let d=O(pant(x,y,z),NV);d=PT(d,(ab(fr(at(x,z)*1.6)-.5)-.2)*.25,CRM,.01);return boot(d,x,y,z,{c:LT,cf:LT2,st:LT2,so:BLK})}}})());
