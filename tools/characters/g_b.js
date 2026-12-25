const ROB=P=>[(()=>{
  const {WH,TL,OR,DK,SC,EY,HL,CK,GD}=P;const KEY=round([[-.06,-.06],[-.2,-.2],[-.42,-.2],[-.5,0],[-.42,.2],[-.2,.2],[-.06,.06],[.06,.06],[.2,.2],[.42,.2],[.5,0],[.42,-.2],[.2,-.2],[.06,-.06]],3);
  return (x,y,z)=>{const ax=ab(x),b=pop(x,y,z,{w:1.0,h:.88,d:.94,p:2.4,ck:.05});let h=O(b,WH);
    // cap with a seam and a soft edge
    const cy=.42-.1*z-.05*clamp(.5-z*2.5,0,1),cp=cy-y;h=U(h,O(smax(b-.055,cp,.06),TL),.006);if(z<.86||y>.6)h=SG(h,smax(ab(x)-.012,smax(cp-.0,-(b-.02),.01),.01),.025);
    // the screen
    const sl=rr2(x,y+.03,.72,.45,.3);if(z>0){h=U(h,O(smax(b-.075,sl-.075,.06),OR),.006);let s=O(smax(b-.1,sl,.055),SC);
      if(P.grin){}   // the start picture's giant: tools/studio/cover.js draws his mean grin on the empty screen, sharper than points of a mesh could be
      else{for(const g of[-1,1]){const m=e2(x-.3*g,y-.07,.145,.235);s=PT(s,m-.03,HL,.13,.35);s=PT(s,m,EY,.012,.85);s=PT(s,e2(x-.56*g,y+.21,.085,.05),CK,.03,.55)}
      {const u=x-.02,v=y+.235-1.35*u*u;s=PT(s,smax(ab(v)/hy(1,2.7*u)-.03,ab(u)-.155,.02),EY,.012,.85)}}h=U(h,s,.004)}
    // ears, antenna
    h=U(h,O(cylX(ax-1.02,y-.0,z+.04,.27,.1,.075),OR),.01);h=U(h,O(cylX(ax-1.1,y-.0,z+.04,.165,.07,.05),WH),.006);h=U(h,O(cylX(ax-1.16,y-.0,z+.04,.075,.05,.035),DK),.004);
    h=U(h,O(cylY(x,y-.92,z,.2,.07,.05),TL),.015);const an=P.grin?.27:0;h=U(h,O(cap(x,y,z,0,.9,0,0,1.3-an,0,.055,.05),DK),.02);h=U(h,O(sph(x,y-1.42+an,z,.165-an*.12),P.AN||OR,P.ae==null?.12:P.ae),.006);h=PT(h,len3(x+.06,y-1.5+an,z-.12)-.045,WHT,.02,.3);
    // a key to wind it up
    if(z<-.7){h=U(h,O(cylZ(x,y-.08,z+1.0,.15,.06,.04),DK),.01);h=U(h,O(cylZ(x,y-.08,z+1.16,.055,.16,.02),GD),.01);const [u,v]=R2(x,y-.08,.5);let k=smax(poly(u,v,KEY)-.05,ab(z+1.33)-.055,.05);k=smax(k,-(hy(ab(u)-.31,v)-.085),.03);h=U(h,O(k,GD),.02)}
    // two rivets in the shell
    h=U(h,O(ell(ax-.62,y+.6,z-.46,.06,.06,.06),OR),.006);return P.ex?P.ex(h,x,y,z):h}})(),(()=>{
  const {WH,TL,OR,DK,EY,HL,GD}=P;
  return {torso:(x,y,z)=>{const b=bean(x,y,z,{c:.47,h:.5});let d=O(b,TL);if(z>0){const m=rr2(x,y-.24,.32,.36,.2);d=U(d,O(lay(b,m,.04,.05),WH),.006);d=U(d,O(lay(b,hy(x,y-.27)-.185,.1,.045),OR),.006);d=U(d,O(lay(b,hy(x,y-.27)-.11,.125,.05),EY,.6),.006);d=PT(d,ab(hy(x,y-.27)-.115)-.018,HL,.02);d=PT(d,Mx(hy(x+.04,y-.32)-.03,-z),WHT,.01,.5);for(const s of[-1,1])d=U(d,O(lay(b,hy(x-.2*s,y+.03)-.045,.07,.03),s<0?OR:GD),.005)}
      d=U(d,O(hy(hy(x,z)-.4,y-.56)-.085,DK),.012);return U(d,O(hy(hy(x,z*1.04)-.5,y+.12)-.05,OR),.01)},
    arm:s=>(x,y,z)=>{let d=O(nub(x,y,z,.155,.14),DK);d=U(d,O(sph(x-.0,y-.0,z,.21),TL),.01);d=U(d,O(hy(hy(x-.05,z-.015)-.13,y+.165)-.055,WH),.01);d=tcuff(d,x,y,z,OR,{r:.145,h:.065,y:.285});return U(d,O(mitt(x,y,z),DK),.01)},
    leg:s=>(x,y,z)=>{let d=O(stub(x,y,z,.165),DK);d=U(d,O(hy(hy(x,z)-.13,y+.06)-.06,WH),.01);return shoe(d,x,y,z,{c:TL,tp:WH,cf:OR,so:DK})}}})()];
{const V={WH:VIN('#fbf4e6',.55),TL:VIN('#139aa4',.55),OR:VIN('#ff6f12',.55),DK:VIN('#38404f',.5),SC:C('#0d0f1a',0,1),EY:C('#eafff9',0,.6),HL:C('#0fb7c4',0,.9),CK:C('#ff5f8d',0,.8),GD:TGOLD};
const WHG=C('#ffffff',0,.95),CY=FX(C('#35e6ff',0,.9),0,.4),GA={WH:FX(WHG,1),TL:FX(C('#8f6bff',0,.95),1),OR:FX(C('#ff4fd0',0,.9),0,.35),DK:C('#1d1450',0,.8),SC:C('#090618',0,1),EY:C('#eafff9',0,.6),HL:C('#8a4bff',0,.9),CK:C('#ff5fd0',0,.8),GD:TGOLD,AN:C('#7ff3ff'),ae:.9};
MK('robonew','Robo-Bonk',...ROB(V));
MK('robogrin','Robo-Bonk, the giant of the start picture',...ROB(Object.assign({grin:1},V)));
MK('roboga','Galaxy Bonk',...ROB(GA));
}
