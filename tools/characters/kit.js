// ---- kit 2: the parts every new character is put together from. A colour carries its material: [r,g,b,metal,gloss] ----
const HY=1.02,ab=Math.abs,hy=Math.hypot,at=Math.atan2,sin=Math.sin,cos=Math.cos,sq=Math.sqrt,mn=Math.min,Mx=Math.max,D=v=>PM?v[0]:v;
let SWAP=null;const C=(k,m,g)=>{if(SWAP&&SWAP[k])return SWAP[k];const c=hex(k).slice(0,3);c.push(m||0,g==null?.5:g);return SWAP&&SWAP['*']?SWAP['*'](c,k):c};
const SKN=k=>C(k,0,.3),CLO=k=>C(k,0,.08),LEA=k=>C(k,0,.42),HAR=k=>C(k,0,.36),MET=(k,g)=>C(k,1,g||.8),GLS=k=>C(k,0,1);
const dk=(c,k)=>[c[0]*k,c[1]*k,c[2]*k,c[3],c[4],c[5]||0,c[6]||0,c[7]||0],mx=(a,b,t)=>{t=clamp(t,0,1);const r=[];for(let i=0;i<8;i++)r.push(mix(a[i]||0,b[i]||0,t));return r};
// a colour with a moving effect (fx 1 galaxy, -1 lava; fy 1 rainbow shine, -1 ice; both 1 = hologram) or with light of its own (em)
const FX=(c,fx,em,fy)=>[c[0],c[1],c[2],c[3],c[4],fx||0,em||0,fy||0];
const GOLD=MET('#ffbe45'),SILV=MET('#e2e8f2'),STEEL=MET('#b4c0d6'),IRON=MET('#6d7689',.62),WHT=C('#ffffff'),INK=C('#08060b',0,.8),TOOTH=C('#fff4dc',0,.8),MOU=C('#350613',0,.6),TNG=C('#e23f62',0,.85),BLK=LEA('#17151d');
// geometry without a change of colour: carve, add, displace
const SG=(a,b,k)=>{if(!PM)return k?smax(a,-b,k):Mx(a,-b);const r=a.slice();r[0]=k?smax(a[0],-b,k):Mx(a[0],-b);return r},UG=(a,b,k)=>{if(!PM)return smin(a,b,k||1e-4);const r=a.slice();r[0]=smin(a[0],b,k||1e-4);return r},DG=(a,v)=>{if(!PM)return a+v;const r=a.slice();r[0]+=v;return r},MG=(a,b,k)=>{if(!PM)return k?smax(a,b,k):Mx(a,b);const r=a.slice();r[0]=k?smax(a[0],b,k):Mx(a[0],b);return r};
const R2=(x,y,a)=>{const c=cos(a),s=sin(a);return [x*c+y*s,-x*s+y*c]};
const el2=(x,y,a,b)=>(hy(x/a,y/b)-1)*mn(a,b),fr=v=>v-Math.floor(v),tri=v=>1-ab(2*fr(v)-1);
const poly=(x,y,P)=>{let d=1e9,s=1;for(let i=0,j=P.length-1;i<P.length;j=i++){const ex=P[j][0]-P[i][0],ey=P[j][1]-P[i][1],wx=x-P[i][0],wy=y-P[i][1],t=clamp((wx*ex+wy*ey)/(ex*ex+ey*ey),0,1),bx=wx-ex*t,by=wy-ey*t;d=mn(d,bx*bx+by*by);const a=y>=P[i][1],b=y<P[j][1],c=ex*wy>ey*wx;if((a&&b&&c)||(!a&&!b&&!c))s=-s}return s*sq(d)};
const rev=(x,y,z,P)=>poly(hy(x,z),y,P);
const ext=(d,z,h,r)=>{const b=ab(z)-h+r,a=d+r;return mn(Mx(a,b),0)+hy(Mx(a,0),Mx(b,0))-r};
const cone=(x,y,z,y0,y1,r0,r1,rr)=>{const t=clamp((y-y0)/(y1-y0),0,1),q=(hy(x,z)-mix(r0,r1,t))/hy(1,(r1-r0)/(y1-y0));return smax(q,Mx(y0-y,y-y1),rr||.02)};
const star=(n,a,b)=>{const P=[];for(let i=0;i<n*2;i++){const t=i*PI/n+PI/2,r=i%2?b:a;P.push([cos(t)*r,sin(t)*r])}return P},STAR5=star(5,1,.46);
const puffs=(x,y,z,L,k)=>{let d=1e9;for(const w of L){const q=len3(x-w[0],y-w[1],z-w[2])-w[3];if(q<d+k*2)d=d>1e8?q:smin(d,q,k)}return d};
const n3=(x,y,z)=>sin(x*1.7+sin(y*2.3)*1.1)*sin(y*1.9+sin(z*2.1)*1.2)*sin(z*1.7+sin(x*2.7)*1.1);
const gro=(v,a,p)=>a*Math.pow(1-ab(sin(PI*v)),p||3);          // narrow grooves, one per unit of v
const fib=(n,f)=>{const L=[];for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=sq(1-y*y),a=i*2.39996,p=[cos(a)*r,y,sin(a)*r];if(!f||f(p))L.push(p)}return L};
// a curved tube through points [x,y,z,r]; gives [distance, 0..1 along it]. fz flattens it in z (feathers, leaves, ears)
const tube=(P,n,fz)=>{n=n||Mx(10,P.length*6);fz=fz||1;const Q=[],m=P.length-1;for(let i=0;i<=n;i++){const u=i/n*m,k=mn(m-1,u|0),t=u-k,a=P[Mx(0,k-1)],b=P[k],c=P[k+1],d=P[mn(m,k+2)],q=[];for(let j=0;j<4;j++)q.push(j===3?mix(b[3],c[3],t):.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t));q[2]*=fz;Q.push(q)}
  const c=[0,0,0];for(const q of Q)for(let j=0;j<3;j++)c[j]+=q[j]/Q.length;let R=0;for(const q of Q)R=Mx(R,len3(q[0]-c[0],q[1]-c[1],q[2]-c[2])+q[3]);
  return (x,y,z)=>{z*=fz;const o=len3(x-c[0],y-c[1],z-c[2])-R;if(o>.12*fz)return [o/fz,.5];let d=1e9,T=0;for(let i=0;i<n;i++){const a=Q[i],b=Q[i+1],ex=b[0]-a[0],ey=b[1]-a[1],ez=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],h=clamp((px*ex+py*ey+pz*ez)/(ex*ex+ey*ey+ez*ez+1e-9),0,1),q=len3(px-ex*h,py-ey*h,pz-ez*h)-mix(a[3],b[3],h);if(q<d){d=q;T=(i+h)/n}}return [d/fz,T]}};
// an outline with its length: [distance, length along it]
const polyS=(x,y,P)=>{let d=1e9,s=1,L=0,l=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],ex=b[0]-a[0],ey=b[1]-a[1],wx=x-a[0],wy=y-a[1],n=hy(ex,ey),t=clamp((wx*ex+wy*ey)/(n*n),0,1),q=hy(wx-ex*t,wy-ey*t);if(q<d){d=q;l=L+t*n}L+=n;const A=y>=a[1],B=y<b[1],c=ex*wy>ey*wx;if((A&&B&&c)||(!A&&!B&&!c))s=-s}return [s*d,l]};
// rounder outline through the points
const round=(P,n)=>{const R=[];for(let i=0;i<P.length;i++){const a=P[(i+P.length-1)%P.length],b=P[i],c=P[(i+1)%P.length],d=P[(i+2)%P.length];for(let k=0;k<n;k++){const t=k/n;R.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}return R};
const e2=(x,y,a,b)=>{const k=hy(x/a,y/b),g=hy(x/(a*a),y/(b*b));return g<1e-9?-mn(a,b):k*(k-1)/g};
// a feather or leaf: root, turn in the picture plane, lean, length, width, bend; gives [distance, 0..1 along it]
const feather=(R,al,le,L,W,bn,nt)=>(x,y,z)=>{const [u,v0]=R2(x-R[0],y-R[1],al);let [u2,w]=R2(u,z-R[2],le);const t=u2/L;if(t<-.3||t>1.3||ab(v0)>W+ab(bn)*L+.3||ab(w)>.4)return [.15,.5];const v=v0-bn*u2*u2/L,T=clamp(t,0,1),wd=W*Math.pow(sin(PI*Math.pow(T,.62)),.75)*(1-.3*Math.pow(Mx(0,sin(T*(nt||9)+ (v>0?1.3:0))),14)),b=ab(v)/Mx(wd,.02);let d=smax(smax((ab(v)-wd)*.75,Mx(-u2,u2-L)*.9,.03),ab(w+.1*v*v/W)-.03+.012*mn(1,b)+gro(u2*11-ab(v)*9,.011,2),.015);d=smin(d,hy(v,w,Mx(0,-u2-.12,u2-L*.92))-mix(.034,.012,T),.015);return [d,T]};
// fish or dragon scales: height 0..1
const scal=(u,v)=>{let h=0;for(const k of[0,1]){const r=Math.floor(v)+k,q=u+(r&1?.5:0),a=fr(q)-.5,b=v-r;const e=1-hy(a*1.25,(b+.0)*.95);if(e>0){h=Mx(h,k?0:0,.35+.65*mn(1,e*2.2)*(1-.45*Mx(0,b)))}}return h};
// flat coordinates on a surface that looks towards n: [right, up, depth] (stickers, badges)
const dec=(nx,ny,nz,a)=>{const l=len3(nx,ny,nz);nx/=l;ny/=l;nz/=l;const q=hy(nx,nz)||1,c=cos(a||0),s=sin(a||0);return (x,y,z)=>{const d=x*nx+y*ny+z*nz;if(d<0)return [9,9,9];const u=(x*nz-z*nx)/q,v=(-x*nx*ny-z*nz*ny)/q+y*q;return [u*c+v*s,-u*s+v*c,d]}};
const ring=(q,R,y,r)=>hy(q-R,y)-r;
// a repeated print: [x, y in the cell from -.5 to .5, cell numbers], every other row shifted
const tile=(u,v)=>{const j=Math.floor(v),U1=u+(j&1?.5:0),i=Math.floor(U1);return [U1-i-.5,v-j-.5,i,j]};
const flower=(p,q,r,n)=>hy(p,q)-r*(.72+.28*cos(at(q,p)*(n||5)));
// knitted surface: ribs and rows
const knit=(a,y,n,m)=>.012*sin(a*n)*(.6+.4*sin(y*m))+.006*sin(y*m);
// many tubes as one: distance, place along, which one
const tubes=(L,k,fz)=>{const T=L.map(p=>tube(p,0,fz));return (x,y,z)=>{let d=1e9,t=0,w=0,b=1e9;for(let i=0;i<T.length;i++){const q=T[i](x,y,z);if(q[0]<b){b=q[0];t=q[1];w=i}d=d>1e8?q[0]:smin(d,q[0],k||.02)}return [d,t,w]}};
const flip=tube([[-.02,0,0,.13],[.16,-.07,0,.16],[.34,-.25,-.02,.13],[.44,-.5,-.04,.03]],16,2);
// a plait hanging down from x,y,z: length l, width r, n links; a bead near the end
const braid=(X,Y,Z,l,r,n,dx,dz)=>{const L=[];for(let i=0;i<n;i++){const t=i/n;L.push([X+(dx||0)*t+(i%2?1:-1)*r*.36,Y-l*t,Z+(dz||0)*t,r*(1-.34*t),(i%2?1:-1)*.62])}return (x,y,z)=>{if(ab(x-X)>.5+ab(dx||0)||y>Y+.4||y<Y-l-.4)return .3;let d=1e9;for(const q of L){const [a,b]=R2(x-q[0],y-q[1],q[4]);d=smin(d,ell(a,b,z-q[2],q[3]*.78,q[3]*1.12,q[3]*.86),.012)}return d}};
// ---- faces ----
const MOOD={cool:{u:.34,t:.28,l:.8,a:.22,b1:.0,bm:.07,b2:.06},mad:{u:.32,t:.62,l:.8,a:0,b1:-.09,bm:.05,b2:.1},happy:{u:9,t:0,l:9,a:0,b1:.07,bm:.13,b2:.06},open:{u:.78,t:.05,l:9,a:.12,b1:.05,bm:.12,b2:.03},sad:{u:.45,t:-.5,l:.9,a:0,b1:.17,bm:.12,b2:-.04},sleepy:{u:.04,t:-.1,l:.8,a:.14,b1:.1,bm:.12,b2:.03},sly:{u:.2,t:.42,l:.55,a:.3,b1:-.04,bm:.08,b2:.12}};
// x,y,z place, r size, ry taller, ir iris, lid colour, ll lash line colour, lo lower lid too, br brow colour, m mood, p pupil, sl slit, wc white, gl glow, only -1/1, lk look
function eyes(f,x,y,z,o){if(z<(o.z0||0))return f;const M=MOOD[o.m||'cool'],X=o.x||.31,r=o.r||.27,ry=o.ry||1,cy=o.y==null?.12:o.y,cz=o.z||.66,k=r/.27,p=o.p||1;if(o.ir&&!o.i3){o.i2=o.i2||dk(o.ir,.22);o.i3=mx(o.ir,WHT,.35);o.i2[4]=o.i3[4]=1}
  for(const s of[-1,1]){if((o.only&&o.only!==s)||(x*s<-.14&&!o.only))continue;const ax=x*s,cx=X*s,B=q=>ry===1?sph(x-cx,y-cy,z-cz,q):ell(x-cx,y-cy,z-cz,q,q*ry,q),b0=B(r);if(b0>.75)continue;
    if(o.so!==0)f=SG(f,B(r+.012),.05);
    let e=O(b0,o.wc||EYW,o.we);const px=cx-(o.cr==null?.03:o.cr)*s+(o.lk?o.lk[0]:.03),py=cy+(o.lk?o.lk[1]:-.02),pz=cz+r*.95,dd=len3(x-px,(y-py)/ry,z-pz);
    if(o.ir){e=PT(e,dd-r*.62*p,o.i2,.012);e=PT(e,dd-r*.54*p,o.ir,.02,o.gl);e=PT(e,Mx(dd-r*.5*p,len3(x-px,y-py-r*.3,z-pz)-r*.02<0?1:-(len3(x-px,(y-py)/ry-r*.42,z-pz)-r*.56*p)),o.i3,.05,o.gl)}
    if(o.pc!==0)e=PT(e,o.sl?el2(x-px,y-py,r*.13,r*.5):dd-r*.33*p,o.pc||INK,.012);
    if(!o.nh){e=PT(e,len3(x-px+.06*k,y-py-.085*k,z-pz)-.052*k,WHT,.01,.5);e=PT(e,len3(x-px-.055*k,y-py+.07*k,z-pz)-.024*k,WHT,.01,.3)}
    f=U(f,e,.006);
    if(o.lid&&M.u<5){const up=(M.u+(s<0?M.a:0))*r*ry,pl=-(y-cy-up-M.t*(ax-X));let L=O(smax(B(r+.05),pl,.02),o.lid);L=PT(L,-pl-.034,o.ll||dk(o.lid,.42),.012);f=U(f,L,.02);if(o.lo)f=U(f,O(smax(B(r+.035),y-cy+M.l*r*ry-.1*(ax-X),.02),o.lid),.02)}
    if(o.br){const by=cy+r*ry+(o.by==null?.06:o.by)+(s<0?M.a*.2:0),t=o.bt||.085,bl=o.bl||1,bz=cz+r*.62+(o.bz||0),a=[(X-.23*bl)*s,by+M.b1,bz+.07],m=[(X+.03*bl)*s,by+M.bm,bz+.03],c=[(X+.31*bl)*s,by+M.b2,bz-.14];let q=smin(cap(x,y,z,a[0],a[1],a[2],m[0],m[1],m[2],t,t*1.02),cap(x,y,z,m[0],m[1],m[2],c[0],c[1],c[2],t*1.02,t*.42),.04);q+=gro((y-cy-(ax-X)*.32)*17,.011,3);f=U(f,O(q,o.br),.012)}}return f}
const EYW=C('#fffdf8',0,.95);
// mouth: y top line, w half width, h height, c curve, k slant; t/b upper and lower teeth, n tooth width, g gold tooth, zz pointed, f fangs [x,length,width,fromBelow], lp lip colour
function mouth(f,x,y,z,o){if(z<(o.z0==null?.2:o.z0))return f;const X=x-(o.x||0),w=o.w,u=X/w;if(ab(u)>1.7||y>o.y+.9||y<o.y-o.h-.6)return f;const bd=D(f);if(bd>.4||bd<-.6)return f;const top=o.y+(o.c||0)*X*X+(o.k||0)*X,h=o.h*Math.pow(Mx(0,1-u*u),o.e||.5),m=smax(smax(y-top,top-h-y,.03),ab(X)-w,.04)*.85,dp=o.d||.22;
  if(o.lp)f=U(f,O(smax(ab(m-.01)-.034,ab(bd)-.024,.03),o.lp),.03);
  f=S(f,O(smax(m,-(bd+dp),.02),o.mc||MOU,o.me),.018);if(o.tg!==0){let t=ell(X-(o.tx||0),y-(o.y+(o.c||0)*.0-o.h*.97),z-(o.tz==null?.62:o.tz),w*.6,o.h*.5,.3);t+=gro((X-(o.tx||0))*.8+.0,.0,2)+.02*Math.exp(-X*X*900);f=U(f,O(Mx(t,m+.004,bd+.05),o.tc2||TNG),.008)}
  const n=o.n||.13,row=(sg,len,off,r0)=>{const g=X/n+off,i=Math.round(g),q=(g-i)*n;if(sg>0&&i===o.ms)return O(9,TOOTH);const L=len*(1+(o.zz?0:.1*sin(i*2.7+(off?1:0)))),y0=sg>0?top:top-h,v=(y0-y)*sg;let d2;if(o.zz){d2=smax((ab(q)-n*.5*(1-clamp(v/L,-.3,1)))*.86,v-L,.01);d2=smax(d2,-v-.06,.01)}else d2=rr2(q,v-(L-.06)/2,n*.475,(L+.06)/2,mn(.05,n*.34));const t=smax(smax(d2,ab(bd+(r0||.05))-.045,.02),m-.004,.004);return O(t,o.g!=null&&sg>0&&i===o.g?GOLD:o.tc||TOOTH)};
  if(o.gm)for(const q of[1,-1]){if(!(q>0?o.t:o.b))continue;const v=((q>0?top:top-h)-y)*q;f=U(f,O(smax(smax(v-.05-.012*sin(X/n*PI*2),-v-.08,.02),smax(ab(bd+.085)-.05,m-.004,.004),.02),o.gm),.004)}
  if(o.t)f=U(f,row(1,o.t,o.to||0));if(o.b)f=U(f,row(-1,o.b,.5,.065));
  if(o.f)for(const q of o.f){const s=q[3]?-1:1,y0=q[3]?top-h:top,v=(y0-y)*s;f=U(f,O(smax(smax(hy(ab(X)-q[0],bd+.01)-q[2]*(1-clamp(v/q[1],0,1)),-v-.04,.01)*.9,v-q[1],.01),o.tc||TOOTH))}return f}
const line=(f,x,y,z,o)=>{if(z<.1)return f;const X=x-(o.x||0);return PT(f,Mx(ab(y-(o.y+(o.c||0)*X*X+(o.k||0)*X))-(o.l||.022),ab(X)-o.w),o.cl||INK,.012)};
// a person's head: skull, cheeks, jaw and chin
const skull=(x,y,z,o)=>{const ax=ab(x);let d=ell(x,y-.1,z,o.w||.86,.82,.83);d=smin(d,rbox(x,y+.36,z-.14,o.jw||.56,o.jh||.32,o.jd||.54,.25),.2);d=smin(d,ell(ax-.4,y+.14,z-.54,.27,.19,.24),.12);if(o.ch)d=smin(d,ell(x,y+(o.cy||.62),z-.6,o.ch,.13,.17),.1);return d};
const nose=(f,x,y,z,o)=>{if(z<.3)return f;const s=o.s||1,Y=y-(o.y==null?-.12:o.y),Z=z-(o.z||.9),ax=ab(x);let d=ell(x,Y,Z,.15*s,.125*s,.15*s);d=smin(d,ell(ax-.125*s,Y+.03*s,Z+.05,.08*s,.07*s,.1*s),.05);d=smin(d,cap(x,Y,Z,0,.24*s,-.12,0,.02,.0,.055*s,.085*s),.08);f=UB(f,O(d,o.c),.05,.09);return SG(f,ell(ax-.075*s,Y+.105*s,Z-.05*s,.034*s,.04*s,.06),.02)};
const ear=(f,x,y,z,c,c2,X)=>{const ax=ab(x)-(X||.9);if(ax<-.4||ax>.5)return f;let e=ell(ax,y+.02,z+.02,.12,.23,.17);e=smax(e,-ell(ax-.09,y-.0,z-.07,.07,.16,.11),.03);f=U(f,O(e,c),.05);f=PT(f,ell(ax-.09,y-.0,z-.07,.075,.165,.115),c2,.03);return U(f,O(cap(ax,y,z,.04,.05,.0,.06,-.1,.03,.028,.035),c),.03)};
// soft change of colour where two shapes meet (U keeps colours crisp)
let SP=0;   // 1: colours change at once instead of over a hair's breadth (used to find the exact colour lines)
function UB(a,b,k,w){if(!PM)return smin(a,b,k);const h=clamp(.5+.5*(b[0]-a[0])/k,0,1),t=SP&&w<=.035?(a[0]<b[0]?1:0):clamp(.5+.5*(b[0]-a[0])/w,0,1),r=[mix(b[0],a[0],h)-k*h*(1-h)];for(let i=1;i<9;i++)r.push(mix(b[i],a[i],t));return r}
// ---- bodies: clothes are shells around the body they sit on ----
const PIV={legL:[-.23,.42,0],legR:[.23,.42,0],torso:[0,.38,0],armL:[-.52,.72,0],armR:[.52,.72,0],headP:[0,.74,0]};
const trunk=(x,y,z,o)=>{o=o||{};const c=o.cw||.44,h=o.hw||.44,b=o.bl||0;return smin(ell(x,y-.36,z,c,.29,c*.86),ell(x,y-.1-b*.25,z-b*.1,h+b*.25,.27+b*.2,(h+b*.25)*.88),.14)};
const wear=(d,b,off,mask,c,r,k)=>U(d,O(smax(b-off,mask,r||.02),c),k||.005);
const belt=(d,b,x,y,z,o)=>{const Y=y-(o.y==null?.1:o.y),h=o.h||.055;d=U(d,O(smax(smax(b-.045,-(b+.03),.01),ab(Y)-h,.018),o.c),.004);d=PT(d,Mx(ab(ab(Y)-h*.68)-.006,-(b-.0)),dk(o.c,1.8),.008);if(o.bk&&z>0){const w=o.bw||.13,H=o.bh||.1,Z=z-(o.bz||.43);let k=O(smax(rr2(x,Y,w,H,.035),ab(Z)-.05,.02),o.bk);k=SG(k,Mx(rr2(x,Y,w-.045,H-.042,.018),.012-Z),.01);d=U(d,k,.003);d=U(d,O(cap(x,Y,Z,-w*.75,0,.035,w*.55,0,.045,.018,.016),o.bk),.003)}return d};
const btn=(d,x,y,z,X,Y,Z,r,c)=>{const q=len3(x-X,y-Y,(z-Z)*1.7)-r;return q>.1?d:PT(U(d,O(q*.7,c),.002),Mx(hy(ab(x-X)-r*.32,y-Y)-r*.13,-(z-Z)),dk(c,.25),.006)};
const stit=(m,v,p)=>Mx(ab(m)-.0075,(ab(fr(v/p)-.5)-.3)*p);
// coat, open in front: g gap, h hem, f flare, t trim colour
const coat=(d,b,x,y,z,o)=>{const hm=o.h==null?-.2:o.h,g=(o.g==null?.15:o.g)+(o.gv||.28)*Mx(0,y-.3)+(o.gl==null?.12:o.gl)*Mx(0,.12-y),a=at(x,z),fl=(o.f==null?.26:o.f)*clamp(.16-y,0,.8),q=hy(x,z*1.08)-(.505*(o.w||1)+fl)-.014*sin(a*9)*clamp(.1-y,0,.4)*4,B=smin(b-.075,Mx(q,y-.2),.05);let v=smax(smax(B,-(B+.062),.02),Mx(hm-y,y-.6),.03);const op=z>0?g-ab(x):-.4;v=smax(v,op,.025);let V=O(v,o.c);if(o.in&&PM&&B<-.03)V=PT(V,-1,o.in);d=U(d,V,.004);
  if(o.t){const e=mn(z>0?hy(ab(x)-g-.012,B+.02,Mx(0,hm-y,y-.6)):9,hy(Mx(0,op),y-hm-.012,B+.03));d=U(d,O(e-(o.tr||.026),o.t),.004)}if(o.p)d=o.p(d,B,a,g);return d};
const collar=(d,x,y,z,o)=>{const q=hy(x,z*1.05)-(.3+.55*(y-.5)*(o.o||1)),g=(o.g==null?.12:o.g)+.35*Mx(0,y-.48);let v=smax(smax(ab(q)-.03,Mx(.44-y,y-(o.h||.66)-(z<0?(o.b||0):0)),.03),z>0?g-ab(x):-1,.03);return U(d,O(v,o.c),.012)};
const cape=(d,x,y,z,o)=>{const a=at(x,-z),fl=.5+.34*clamp(.55-y,0,1.2),q=hy(x,z+.0)-fl*(o.w||1)-.03*sin(a*(o.n||8))*clamp(.5-y,0,.8);let v=smax(ab(q)-.028,Mx((o.h==null?-.34:o.h)+.02*sin(a*8)-y,y-.56),.02);v=smax(v,z+.04-.05*sin(y*7),.03);let V=O(v,o.c);if(o.i&&PM&&q<0)V=PT(V,-1,o.i);if(o.t)V=PT(V,y-(o.h==null?-.34:o.h)-.08,o.t,.01);return U(d,V,.01)};
// ---- arms and hands (x is outwards) ----
const fist=(x,y,z)=>{const X=x-.105,Y=y+.45,Z=z-.045;if(len3(X,Y,Z)>.55)return len3(X,Y,Z)-.25;let d=rbox(X,Y-.01,Z,.118,.115,.13,.08);for(const q of[.1,.034,-.032,-.096])d=smin(d,smin(cap(X,Y,Z,.085,-.045,q,.04,-.125,q,.054,.054),cap(X,Y,Z,.04,-.125,q,-.075,-.115,q,.054,.048),.01),.014);return smin(d,cap(X,Y,Z,.05,.02,.135,-.055,-.06,.165,.054,.048),.014)};
const paw=(x,y,z)=>{const X=x-.105,Y=y+.44,Z=z-.05;let d=ell(X,Y,Z,.17,.15,.175);for(const q of[-.11,0,.11])d=smin(d,ell(X-q,Y+.09-ab(q)*.12,Z-.1,.07,.08,.075),.03);return smin(d,ell(X+.14,Y-.02,Z-.06,.06,.08,.06),.03)};
const claws=(d,x,y,z,c)=>{for(const q of[-.11,0,.11])d=U(d,O(cap(x-.105,y+.44,z-.05,q,-.12+ab(q)*.12,.13,q*1.1,-.2+ab(q)*.12,.17,.034,.006),c));return d};
const sleeve=(x,y,z,r,r2)=>cap(x,y,z,.02,-.02,0,.085,-.29,.02,r||.15,r2||.135)+.007*sin(y*34+x*9)*clamp(-y*5,0,1);
const cuff=(d,x,y,z,o)=>{const X=x-.075,Z=z-.02,Y=y+(o.y==null?.28:o.y),h=o.h||.065,q=hy(X,Z)-(o.r||.165)-(o.f||.25)*(Y+h)*(o.dn?-1:1);d=U(d,O(smax(ab(q)-.03,ab(Y)-h,.022),o.c),.004);if(o.t)d=U(d,O(hy(q-.03,Y-h*(o.dn?-1:1)*.9)-.02,o.t),.003);return d};
const pad=(d,x,y,z,o)=>{let p=O(smax(ell(x+.0,y-.03,z,o.r||.235,.15,o.r||.235),-.03-y,.03),o.c);if(o.t)p=U(p,O(smax(ell(x+.0,y-.03,z,(o.r||.235)+.02,.17,(o.r||.235)+.02),ab(y+.015)-.03,.015),o.t),.004);d=U(d,p,.006);if(o.fr){const a=at(x,z),q=hy(x,z)-(o.r||.235)+.012;d=U(d,O(smax(ab(q)-.026+gro(a*4.2,.018,2),Mx(-.13-y,y+.02),.015),o.t),.004)}return d};
// ---- legs and shoes ----
const pant=(x,y,z,r)=>cap(x,y,z,0,.03,0,.01,-.14,.01,r||.17,r?r*1.02:.175);
const boot=(d,x,y,z,o)=>{const X=x-.01,sh=smin(cylY(X,y+.2,z+.02,.19,.17,.05),ell(X,y+.33,z-.13,.2,.145,.27),.08);let b=O(smax(sh,-(y+.395),.02),o.c);if(o.tp)b=PT(b,.24-z-.35*(y+.3)*-1,o.tp,.012);b=PT(b,stit(z-.2+(y+.3)*.9,x,.05),dk(o.c,2.2),.006);
  if(o.st){const Y=y+.25+.35*(z-.05);b=U(b,O(smax(sh-.03,ab(Y)-.034,.012),o.st),.003);b=U(b,O(smax(rr2(z-.06,Y,.05,.05,.015),ab(ab(X)-.21)-.03,.01),GOLD),.003)}
  d=U(d,b,.005);const so=smax(ell(X,y+.33,z-.09,.24,.4,.335),ab(y+.4)-.03,.012);d=U(d,O(smax(so,-(hy(y+.46,z-.02)-.065),.01),o.so||BLK),.003);if(o.cf){const q=hy(X,z+.02)-.215-.32*(y+.12);d=U(d,O(smax(ab(q)-.032,ab(y+.08)-.072,.025),o.cf),.004)}return d};
const sneak=(d,x,y,z,o)=>{const X=x-.01;let b=O(smin(ell(X,y+.27,z-.065,.215,.17,.285),cylY(X,y+.17,z,.185,.06,.05),.05),o.c);b=PT(b,sph(X,y+.33,z-.33,.15),o.tp||WHT,.012);const so=smax(ell(X,y+.28,z-.07,.258,.3,.33),ab(y+.385)-.045,.02);b=U(b,O(so,o.so||WHT),.004);b=PT(b,Mx(ab(y+.378)-.008,-(so+.02)),o.c,.006);for(const [q,zz] of[[.19,.185],[.232,.232],[.268,.272]])b=U(b,O(cap(x,y,z,-.075,-q,zz,.095,-q,zz,.02,.02),o.lc||WHT),.003);if(z<.12&&o.sw)b=PT(b,ab(y+.27-.35*(z+.02))-.022,o.sw,.008);b=U(b,O(tor(X,y+.115,z,.168,.034),o.cf||o.so||WHT),.006);return U(d,b,.006)};
const foot=(d,x,y,z,c,cl)=>{let b=ell(x-.01,y+.33,z-.07,.215,.16,.26);for(const q of[-.135,0,.135])b=smin(b,ell(x-q-.01,y+.345,z-.29+ab(q)*.4,.082,.085,.1),.025);d=U(d,O(smax(b,-(y+.42),.015),c),.04);if(cl)for(const q of[-.135,0,.135])d=U(d,O(cap(x,y,z,q+.01,-.36,.35-ab(q)*.4,q*1.08+.01,-.405,.45-ab(q)*.4,.036,.008),cl));return d};
// ---- the toy look: soft chunky shapes, one family of big shiny eyes, small simple mouths, mitten hands ----
const VIN=(k,g)=>C(k,0,g==null?.5:g),FELT=k=>C(k,0,.16),TGOLD=C('#ffb929',.82,.78),TSILV=C('#d4deee',.72,.74),EYK=C('#140b1c',0,1),MTH=C('#5a0f22',0,.5),TNG2=C('#ff6f86',0,.6),TTH=C('#fffaf0',0,.75),SOLE=C('#fff3df',0,.3);
// ball with flat sides (p 2 = ball, bigger = boxier)
const sup=(x,y,z,a,b,c,p)=>{const X=ab(x)/a,Y=ab(y)/b,Z=ab(z)/c,m=Mx(X,Y,Z,1e-6);return (m*Math.pow(Math.pow(X/m,p)+Math.pow(Y/m,p)+Math.pow(Z/m,p),1/p)-1)*mn(a,b,c)};
// the head: a soft gumdrop with chubby cheeks
const pop=(x,y,z,o)=>{o=o||{};const k=1-(o.ck==null?.1:o.ck)*clamp(y,-1,1);return sup(x/k,y,z/(1-.05*y),o.w||.99,o.h||.88,o.d||.92,o.p||2.5)*.95};
// something lying on the surface F: outline m, thickness h, roundness r
const lay=(F,m,h,r)=>smax(F-h,m,r||.03);
// big shiny eyes: x,y place, a,b half width and height, t tilt, g glow low in the eye, lid [colour,height,slope], rg ring, c colour, st stars
function toy(f,x,y,z,o){if(z<(o.z0||0))return f;const F=D(f);if(F>.3||F<-.4)return f;const X=o.x||.37,Y=o.y==null?-.05:o.y,A=o.a||.172,B=o.b||.27;
  for(const s of[-1,1]){if((o.only&&o.only!==s)||(!o.mid&&x*s<-.12))continue;const [u,v]=R2(x-X*s,y-Y,(o.t||0)*s),m=e2(u,v,A,B);if(m>.2)continue;const dm=.06*sq(Mx(0,1-u*u/(A*A)-v*v/(B*B))),K=B/.25;
    if(o.rg)f=U(f,O(lay(F,m-(o.rw||.04),.012,.02),o.rg),.004);
    let e=O(smax(F-.014-dm,m,.02)*.92,o.c||EYK,o.em);
    if(o.g)e=PT(e,Mx(e2(u,v,A*.76,B*.8),v+B*.12),o.g,.17*K,o.ge);
    if(o.iris){e=O(D(e),TTH);const q=e2(u+(o.lk?-o.lk[0]:.0)+.03*s,v-(o.lk?o.lk[1]:-.01),A*.62,B*.66);e=PT(e,q,EYK,.012)}
    if(!o.nh){const [p,q]=R2(u+.05*K+(o.iris?.0:0),v-.095*K,-.35);e=PT(e,o.st?poly((u+.04*K)/(.088*K),(v-.085*K)/(.088*K),STAR5)*.088*K:e2(p,q,.05*K,.07*K),WHT,.012,.55);e=PT(e,hy(u-.055*K,v+.1*K)-.026*K,WHT,.012,.35)}
    f=U(f,e,.006);
    if(o.lid){const L=o.lid,q=-(v-B*L[1]-L[2]*u*s);f=U(f,O(smax(F-.035-dm,smax(m-.035,q,.03),.03),L[0]),.006)}}return f}
// chunky eyebrows: x,y middle, w half length, r thickness, t slope, c colour, cv bend
function brw(f,x,y,z,o){if(z<0)return f;const F=D(f);if(F>.4||F<-.4)return f;for(const s of[-1,1]){if(o.only&&o.only!==s)continue;const [u,v]=R2(x-(o.x||.37)*s,y-o.y-(s<0?(o.up||0):0),(o.t||0)*s),d=seg2(u,v+(o.cv||0)*u*u*4,-o.w,0,o.w,0)-(o.r||.06);if(d<.3)f=U(f,O(lay(F,d,o.h||.055,.05),o.c),.008)}return f}
// small simple mouths. k 'smile' line, 'open' half round; w,h size, c curve, g one gold tooth, tt tooth strip, tg tongue, fg fangs [x,length,half width,up]
function grin(f,x,y,z,o){if(z<(o.z0||0))return f;const F=D(f);if(F>.3||F<-.5)return f;const u=x-(o.x||0),c=o.c==null?.6:o.c,v=y-o.y-c*u*u+(o.k2||0)*u,w=o.w,ln=o.ln||.024;if(ab(u)>w+.4||ab(v)>1)return f;
  if(o.k==='open'){const dp=o.d||.16,m=smax(e2(u,v,w,o.h),v,.05);f=S(f,O(smax(m,-(F+dp),.03),o.mc||MTH,o.me),.03);if(o.tg!==0)f=U(f,O(smax(smax(e2(u-(o.tx||0),v+o.h*1.02,w*.66,o.h*.62),m+.014,.02),F+.07-.05*Mx(0,1-ab(u)/w),.03),o.tc||TNG2),.008);
    if(o.tt)f=U(f,O(smax(smax(-(v+o.tt),m+.004,.025),F+.03,.02),TTH),.004);if(o.g!=null)f=U(f,O(smax(rr2(u-o.g,v+.05,.062,.085,.035),F+.012,.02),TGOLD),.003);
    if(o.zz){const n=o.zz,q=(fr(u/n+(o.zo||.5))-.5)*n,L=o.zl||.16;f=U(f,O(smax(smax(smax((ab(q)+(v+L)*-.0-n*.5*(1-Math.pow(clamp(-v/L,0,1),1.5)))*.8,-(v+L),.03),m-.0,.01),F+.02,.03),TTH),.004)}}
  else{const g=ab(v)/hy(1,2*c*u)-ln;f=S(f,O(smax(smax(g,ab(u)-w,.03),-(F+.05),.02),o.lc||MTH),.02)}
  if(o.fg)for(const q of o.fg){const s=q[3]?-1:1,p=ab(u)-q[0],t=-v*s/q[1];f=U(f,O(smax(smax(ab(p)-q[2]*(1-.75*clamp(t,0,1)*clamp(t,0,1)),Mx(-t-.15,t-1)*q[1],.04),F-.035,.03),TTH),.006)}return f}
const blush=(f,x,y,z,c,o)=>{o=o||{};return PT(f,Mx(e2(ab(x)-(o.x||.66),y+(o.y||.3),o.a||.13,o.b||.085),-z),c,.13)};
// ---- toy bodies ----
const bean=(x,y,z,o)=>{o=o||{};const c=o.c||.46,h=o.h||.51;return smin(ell(x,y-.3,z,c,.34,c*.9),ell(x,y-.02,z,h,.29,h*.92),.2)};
const nub=(x,y,z,r,r2)=>cap(x,y,z,0,-.03,0,.085,-.28,.03,r||.165,r2||.155);
const mitt=(x,y,z,k)=>{k=k||1;return smin(ell(x-.105,y+.43,z-.045,.175*k,.17*k,.18*k),ell(x-.0,y+.385,z-.17*k,.065*k,.085*k,.07*k),.05)};
const tcuff=(d,x,y,z,c,o)=>{o=o||{};const Y=y+(o.y||.285);return U(d,O(smax(ab(hy(x-.08,z-.025)-(o.r||.15))-.05,ab(Y)-(o.h||.055),.05),c),.006)};
const stub=(x,y,z,r)=>cap(x,y,z,0,.04,0,0,-.22,0,r||.185,r||.185);
const shoe=(d,x,y,z,o)=>{const X=x-.01;let b=O(smin(sup(X,y+.29,z-.075,.215,.15,.285,2.4),cylY(X,y+.18,z,.19,.09,.06),.08),o.c);if(o.tp)b=PT(b,.2-z-.3*(y+.3),o.tp,.012);d=U(d,b,.006);d=U(d,O(smax(sup(X,y+.35,z-.075,.24,.16,.312,2.4),ab(y+.385)-.04,.025),o.so||SOLE),.005);if(o.cf)d=U(d,O(tor(X,y+.1,z,.175,.055),o.cf),.006);return d};
// belt with a big simple buckle
const tbelt=(d,b,x,y,z,o)=>{const Y=y-(o.y==null?.08:o.y),h=o.h||.075;d=U(d,O(smax(smax(b-.05,-(b+.04),.02),ab(Y)-h,.04),o.c),.006);if(o.bk&&z>0){const q=o.rd?e2(x,Y,o.bw||.17,o.bh||.13):rr2(x,Y,o.bw||.15,o.bh||.12,.05);let k=O(lay(b,q,.1,.04),o.bk);if(!o.fl)k=S(k,O(smax(rr2(x,Y,(o.bw||.15)-.06,(o.bh||.12)-.055,.02),.055-b,.02),o.c),.02);d=U(d,k,.004)}return d};
const tstar=(d,F,u,v,r,c,h)=>U(d,O(lay(F,poly(u/r,v/r,STARR)*r-.012,h||.035,.022),c),.004);
const STARR=round(star(5,1,.56),3);
// little helper animals share the eyes
const bead=(d,x,y,z,r)=>{const q=len3(x,y,z)-r;if(q>.15)return d;d=U(d,O(q,EYK),.003);return PT(d,len3(x+r*.35,y-r*.42,z-r*.8)-r*.32,WHT,.006,.5)};
function bnd(p,k){const hd=k==='headP',g=hd?.14:.1,X=hd?2.4:k==='torso'?2:1.3,y0=hd?-.9:-.9,y1=hd?3.6:k[0]==='a'?2.1:1.3,Z=hd?2:1.6,a=[9,9,9],b=[-9,-9,-9];for(let x=-X;x<=X;x+=g)for(let y=y0;y<=y1;y+=g)for(let z=-Z;z<=Z;z+=g)if(p.ev(x,y,z)<g*.95){if(x<a[0])a[0]=x;if(y<a[1])a[1]=y;if(z<a[2])a[2]=z;if(x>b[0])b[0]=x;if(y>b[1])b[1]=y;if(z>b[2])b[2]=z}p.min=a.map(v=>v-g*.7);p.max=b.map(v=>v+g*.7)}
// ---- one part of a figure: mesh, crisp colour edges, baked shade in the creases and light on the edges, material per point ----
let NANS=0,NANP='';
// one part: the surface, its colours and shades. cut: the mesh is also cut exactly along every colour line (each side keeps its own points there)
function part2(def,all,off,ref,cut){NANS=0;NANP='';PM=0;SP=0;const ev=def.ev,f=(x,y,z)=>ev(x,y,z);const M0=mesh(f,def.min,def.max,def.cs),P=M0.P;let I=M0.I;const N=[],Cc=[],E=[],K=[],Mt=[],Xf=[],Q=[],Oc=[];
  const paint=(x,y,z)=>{PM=1;SP=cut?1:0;const r=ev(x,y,z);PM=0;SP=0;return r};
  const vg=(x,y,z,it)=>{for(let k=0;k<it;k++){const g=grad(f,x,y,z,.002),l=hy(g[0],g[1],g[2])||1,d=clamp(f(x,y,z)*mn(1.6,.008/l),-.02,.02);x-=g[0]/l*d;y-=g[1]/l*d;z-=g[2]/l*d}
    const g=grad(f,x,y,z,.005),l=hy(g[0],g[1],g[2])||1,nx=g[0]/l,ny=g[1]/l,nz=g[2]/l,wx=x+off[0],wy=y+off[1],wz=z+off[2];let occ=0,wgt=1;for(const h of[.04,.1,.2,.34]){occ+=wgt*Mx(0,h-all(wx+nx*h,wy+ny*h,wz+nz*h,h));wgt*=.6}
    const h=.026;return [x,y,z,nx,ny,nz,clamp(1-occ*2.1,0,1),wy,clamp((h+f(x-nx*h,y-ny*h,z-nz*h))/h,0,1)]};
  const vs=(G,pc)=>{const [x,y,z,nx,ny,nz,a0,wy,e0]=G;let ao=.44+.56*a0*a0;ao*=.82+.18*clamp((wy+.05)/.5,0,1);const em=pc[4]||0,gl=pc[6];if(em>0)ao=mix(ao,1,clamp(em*2,0,1));if(gl>.9)ao=mix(ao,1,.35);
    const ed=e0*(gl>.9||em>0?0:1),mxc=Mx(pc[1],pc[2],pc[3],1e-4),sh=(1-ao)*.75,li=1+.32*ed*ed,o=[];for(let i=1;i<4;i++)o.push(pc[i]*ao*(1-sh*(1-pc[i]/mxc))*li+.012*ed*ed);if(!(o[0]+o[1]+o[2]+nx+ny+nz+gl===o[0]+o[1]+o[2]+nx+ny+nz+gl)){NANS++;if(!NANP)NANP=[x,y,z].map(v=>+v.toFixed(2)).join(' ')}
    return [x,y,z,nx,ny,nz,o[0],o[1],o[2],em,sq(pc[1]),sq(pc[2]),sq(pc[3]),pc[5],gl,pc[7]||0,pc[8]||0]};
  const put=(G,pc,v)=>{const a=vs(G,pc);for(let i=0;i<3;i++){P[v*3+i]=a[i];N[v*3+i]=a[3+i];Cc[v*3+i]=a[6+i];K[v*4+i]=a[10+i]}E[v]=a[9];K[v*4+3]=a[9]*.5+a[13]*.3;Mt[v*2]=a[13];Mt[v*2+1]=a[14];Xf[v*2]=a[15];Xf[v*2+1]=a[16];if(cut){Q[v]=pc;Oc[v]=G[6]}},vx=(x,y,z,it,v)=>{const G=vg(x,y,z,it);put(G,paint(G[0],G[1],G[2]),v)};
  const n0=P.length/3;for(let v=0;v<n0;v++)vx(P[v*3],P[v*3+1],P[v*3+2],1,v);
  const dif=(a,b)=>{for(let i=0;i<4;i++)if(ab(K[a*4+i]-K[b*4+i])>.11)return true;return N[a*3]*N[b*3]+N[a*3+1]*N[b*3+1]+N[a*3+2]*N[b*3+2]<.84},key=(a,b)=>a<b?a*4194304+b:b*4194304+a;
  for(let L=0;L<ref;L++){const nT=I.length/3,em=new Map(),mid=(a,b)=>{const k=key(a,b);if(em.has(k))return;const v=P.length/3;vx((P[a*3]+P[b*3])/2,(P[a*3+1]+P[b*3+1])/2,(P[a*3+2]+P[b*3+2])/2,2,v);em.set(k,v)};
    for(let t=0;t<nT;t++){const a=I[t*3],b=I[t*3+1],c=I[t*3+2];if(dif(a,b)||dif(b,c)||dif(c,a)){mid(a,b);mid(b,c);mid(c,a)}}if(!em.size)break;const NI=[];
    for(let t=0;t<nT;t++){const a=I[t*3],b=I[t*3+1],c=I[t*3+2],A=em.get(key(a,b)),B=em.get(key(b,c)),G=em.get(key(c,a));
      switch((A!==undefined?1:0)|(B!==undefined?2:0)|(G!==undefined?4:0)){case 0:NI.push(a,b,c);break;case 7:NI.push(a,A,G,A,b,B,G,B,c,A,B,G);break;case 1:NI.push(a,A,c,A,b,c);break;case 2:NI.push(a,b,B,a,B,c);break;case 4:NI.push(a,b,G,G,b,c);break;case 3:NI.push(A,b,B,a,A,B,a,B,c);break;case 5:NI.push(a,A,G,A,b,c,A,c,G);break;case 6:NI.push(G,B,c,a,b,B,a,B,G)}}I=NI}
  for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2],ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],wx=P[c*3]-P[a*3],wy=P[c*3+1]-P[a*3+1],wz=P[c*3+2]-P[a*3+2];if((uy*wz-uz*wy)*N[a*3]+(uz*wx-ux*wz)*N[a*3+1]+(ux*wy-uy*wx)*N[a*3+2]<0){I[t+1]=c;I[t+2]=b}}
  let W=null;if(cut){
    // how different two paints are (1: clearly another material), and the place on an edge where one changes into the other
    const far=(p,q)=>Mx(ab(sq(Mx(0,p[1]))-sq(Mx(0,q[1]))),ab(sq(Mx(0,p[2]))-sq(Mx(0,q[2]))),ab(sq(Mx(0,p[3]))-sq(Mx(0,q[3]))))/.09+ab((p[4]||0)-(q[4]||0))/.08+ab(p[5]-q[5])/.2+ab(p[6]-q[6])/.25+(ab((p[7]||0)-(q[7]||0))+ab((p[8]||0)-(q[8]||0)))/.15;
    W=[];for(let i=0;i<P.length/3;i++)W[i]=i;const CE2=new Map(),NI=[];
    const cutE=(a,b)=>{const k=key(a,b);if(CE2.has(k))return CE2.get(k);let r=null;const A=a<b?a:b,B=a<b?b:a;if(far(Q[A],Q[B])>1){let t0=0,t1=1,p0=Q[A],p1=Q[B];const at3=t=>[P[A*3]+(P[B*3]-P[A*3])*t,P[A*3+1]+(P[B*3+1]-P[A*3+1])*t,P[A*3+2]+(P[B*3+2]-P[A*3+2])*t];
        for(let i=0;i<6;i++){const t=(t0+t1)/2,q=at3(t),p=paint(q[0],q[1],q[2]);if(far(p,p0)<=far(p,p1)){t0=t;p0=p}else{t1=t;p1=p}}
        if(far(p0,p1)>.8){const t=clamp((t0+t1)/2,.04,.96),q=at3(t),G=vg(q[0],q[1],q[2],1),v=P.length/3;put(G,p0,v);put(G,p1,v+1);W[v]=W[v+1]=v;r=[A,v,v+1]}}CE2.set(k,r);return r};
    const sd=(e,a)=>e[0]===a?e[1]:e[2];   // the copy on a's side
    for(let t=0;t<I.length;t+=3){let a=I[t],b=I[t+1],c=I[t+2],X=cutE(a,b),Y=cutE(b,c),Z=cutE(c,a);const n=(X?1:0)+(Y?1:0)+(Z?1:0);if(!n){NI.push(a,b,c);continue}
      if(n===1){while(!X){const q=a;a=b;b=c;c=q;X=cutE(a,b)}NI.push(a,sd(X,a),c,sd(X,b),b,c);continue}
      if(n===2){while(cutE(b,c)){const q=a;a=b;b=c;c=q}X=cutE(a,b);Z=cutE(c,a);NI.push(a,sd(X,a),sd(Z,a),sd(X,b),b,c,sd(X,b),c,sd(Z,c));continue}
      const G=vg((P[X[1]*3]+P[Y[1]*3]+P[Z[1]*3])/3,(P[X[1]*3+1]+P[Y[1]*3+1]+P[Z[1]*3+1])/3,(P[X[1]*3+2]+P[Y[1]*3+2]+P[Z[1]*3+2])/3,1),g=P.length/3;[a,b,c].forEach((v,i)=>{put(G,Q[v],g+i);W[g+i]=g});
      NI.push(a,sd(X,a),g,a,g,sd(Z,a),b,sd(Y,b),g+1,b,g+1,sd(X,b),c,sd(Z,c),g+2,c,g+2,sd(Y,c))}
    I=NI}
  return {P:new Float32Array(P),N:new Float32Array(N),C:new Float32Array(Cc),E:new Float32Array(E),M:new Float32Array(Mt),X:new Float32Array(Xf),I:new Uint32Array(I),W:W&&new Uint32Array(W),A:W&&new Float32Array(Oc),bad:NANS?NANS+' at '+NANP:''}}
// a ring of petals around the face (manes, collars): n petals, ring radius R, half width r, half length l, middle zc and half depth zr, turn ph
const petals=(x,y,z,n,R,r,l,zc,zr,ph,k)=>{const s=2*PI/n,i0=Math.round((at(x,y)+(ph||0))/s);let d=1e9;for(let j=-1;j<=1;j++){const t=(i0+j)*s-(ph||0),c=cos(t),n1=sin(t),q=ell(x*n1+y*c-R,x*c-y*n1,z-zc,l,r,zr);d=d>1e8?q:smin(d,q,k||.03)}return d};
// closed jacket around the body b, hem at h; and the usual hair region (m<0 = hair): front height y, curve c, back edge z, bottom b
const jak=(b,x,y,z,h,o)=>smax(smin(b-.045,smax(hy(x,z*1.06)-(.5+(o||.2)*Mx(0,.15-y)),y-.2,.12),.06),h-y,.04);
const hairm=(x,y,z,o)=>smin(o.y-(o.c||0)*x*x-y,smax(z-(o.z==null?.25:o.z)-.25*y,(o.b==null?-.45:o.b)-y,.08),o.k||.12);
const HEART=round([[0,-.95],[.8,-.1],[1,.45],[.6,.85],[.2,.75],[0,.42],[-.2,.75],[-.6,.85],[-1,.45],[-.8,-.1]],3);
// a small pennant; and a steady random number for a cell
const FLG=round([[-.17,.13],[.2,.0],[-.17,-.13]],1);
const hs=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)};
const DIA=[[0,1],[.8,0],[0,-1],[-.8,0]];
// a line through points (cracks), and a tile line pattern for feathers
const crk=(u,v,L)=>{let d=1e9;for(let i=0;i+1<L.length;i++)d=mn(d,seg2(u,v,L[i][0],L[i][1],L[i+1][0],L[i+1][1]));return d};
const fea=(u,v)=>{const t=tile(u,v);return Mx(ab(hy(t[0],t[1]-.22)-.5)-.07,t[1]-.2)};
// a cut stone: planes [nx,ny,nz,distance]; gem(n,a,b,c,seed) makes them from a stretched ball
const facet=(x,y,z,L)=>{let d=-9;for(const p of L){const q=x*p[0]+y*p[1]+z*p[2]-p[3];if(q>d)d=q}return d};
const gem=(n,a,b,c,s)=>fib(n).map((p,i)=>{const l=hy(p[0]*a,p[1]*b,p[2]*c);return [p[0],p[1],p[2],l*(.93+.09*hs(i,s||1))]});
// a crystal: six-sided stick from o along d, length l, half width r, pointed
const shd=(x,y,z,o,d,l,r)=>{const L=hy(d[0],d[1],d[2]),a=d[0]/L,b=d[1]/L,c=d[2]/L,X=x-o[0],Y=y-o[1],Z=z-o[2],t=X*a+Y*b+Z*c;let ux,uy,uz;if(ab(b)<.9){const q=hy(a,c)||1;ux=c/q;uy=0;uz=-a/q}else{const q=hy(b,c)||1;ux=0;uy=c/q;uz=-b/q}const wx=b*uz-c*uy,wy=c*ux-a*uz,wz=a*uy-b*ux,u=X*ux+Y*uy+Z*uz,v=X*wx+Y*wy+Z*wz,h=Mx(ab(u),ab(u*.5+v*.866),ab(v*.866-u*.5));return Mx(h-r,h*.78+(t-l)*.62,-t-.1)};
const BOLT=[[.12,1],[-.58,-.08],[-.1,-.08],[-.3,-1],[.58,.22],[.1,.22],[.44,1]];
// ---- hair from thick clumps, leaves, bent arms, bare feet in sandals (the Giggler Games crew, g_m.js) ----
// LOCK: clumps that lie on the head
const HDS=(p,o)=>{let a=.2,b=2.4;const l=len3(p[0],p[1],p[2]);for(let i=0;i<24;i++){const m=(a+b)/2;if(pop(p[0]/l*m,p[1]/l*m,p[2]/l*m)<(o||0))a=m;else b=m}return [p[0]/l*a,p[1]/l*a,p[2]/l*a]};
const LOCK=(L,k)=>tubes(L.map(P=>P.map(q=>[...HDS(q,q[3]),q[4]])),k||.012);
// many clumps at once: n directions, f(p) says where hair grows, o(p,i): l length, r width, up how far the tip stands off, tw turn, cv bend, tip its thickness
const SHAG=(n,f,o)=>fib(n,f).map((p,i)=>{const q=o(p,i),t=[-p[0]*-p[1],-(1-p[1]*p[1]),-p[2]*-p[1]],l=len3(...t)||1;t[0]/=l;t[1]/=l;t[2]/=l;const s=[p[1]*t[2]-p[2]*t[1],p[2]*t[0]-p[0]*t[2],p[0]*t[1]-p[1]*t[0]],P=[];let c=p.slice();for(let j=0;j<4;j++){const u=j/3;P.push([c[0],c[1],c[2],.02+q.up*u*u,[q.r*.8,q.r,q.r*.82,q.tip==null?.03:q.tip][j]]);const a=q.tw+(q.cv||0)*u;for(let m=0;m<3;m++)c[m]+=(t[m]*cos(a)+s[m]*sin(a))*q.l/3}return P});
// one leaf: middle c, along d, facing n, half length l, half width w
const LEAF=(c,d,n,l,w,th)=>{const N=v=>{const q=len3(...v);return v.map(a=>a/q)};d=N(d);let e=N([n[1]*d[2]-n[2]*d[1],n[2]*d[0]-n[0]*d[2],n[0]*d[1]-n[1]*d[0]]);const m=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]];return (x,y,z)=>{const X=x-c[0],Y=y-c[1],Z=z-c[2],r=len3(X,Y,Z);if(r>l*2.2)return [r-l*1.1,1];const u=X*d[0]+Y*d[1]+Z*d[2],v=X*e[0]+Y*e[1]+Z*e[2],h=X*m[0]+Y*m[1]+Z*m[2],t=clamp(u/l,-1,1);return [ell(u,v*(1+.42*t),h+.5*v*v,l,w,th||.045)*.8,ab(v)-.012]}};
const LEAVES=(d,x,y,z,L,c,c2)=>{for(const f of L){const q=f(x,y,z);if(q[0]<.12)d=U(d,PT(O(q[0],c),Mx(q[1],q[0]-.02),c2,.012),.004);else d=U(d,O(q[0],c))}return d};
// arm that bends: shoulder, elbow E, wrist H; and a hand there
const bend=(x,y,z,E,H,r,r2)=>smin(cap(x,y,z,0,-.03,0,E[0],E[1],E[2],r,r*.98),cap(x,y,z,E[0],E[1],E[2],H[0],H[1],H[2],r*.98,r2||r*.9),.05);
const ball=(x,y,z,H,k)=>{k=k||1;return ell(x-H[0],y-H[1],z-H[2],.175*k,.165*k,.175*k)};
// bare foot in a sandal
const sandal=(x,y,z,sk,c,so)=>{const X=x-.01;let f=smin(cap(x,y,z,0,.04,0,.005,-.26,0,.165,.15),ell(X,y+.31,z-.075,.17,.115,.25),.08);for(const q of[[-.105,.27,.062],[-.02,.295,.066],[.075,.27,.062]])f=smin(f,sph(X-q[0],y+.345,z-q[1],q[2]),.018);let d=O(smax(f,-(y+.37),.02),sk);
  d=U(d,O(smax(smin(f-.035,9,.01),Mx(ab(z-.1-.25*(y+.3))-.05,-(y+.38)),.02),c),.004);d=U(d,O(smax(f-.032,Mx(ab(y+.14+.18*z)-.042,-(y+.3)),.02),c),.004);d=U(d,O(cap(X,y,z,0,-.2,.07,0,-.29,.32,.045,.03),c),.006);return U(d,O(smax(sup(X,y+.385,z-.075,.225,.2,.315,2.5),ab(y+.39)-.032,.02),so||c),.005)};
// greek key along u (one key per unit), v from -.5 to .5
const KEY=(u,v)=>{const a=fr(u)*6,b=(v+.5)*5;let d=1e9;for(const s of[[0,.5,6,.5],[1,.5,1,4.4],[1,4.4,5,4.4],[5,4.4,5,2],[5,2,3,2],[3,2,3,3]])d=mn(d,seg2(a,b,s[0],s[1],s[2],s[3]));return d-.36};
const NAMES={};
// a character: head (own coordinates, centre 0, about .9 in radius, face towards +z), torso, arm(s), leg(s)
function MK(id,name,head,b,cs){NAMES[id]=name;F[id]=()=>{const parts={headP:{ev:(x,y,z)=>head(x,y-HY,z),cs:cs||.024},torso:{ev:b.torso,cs:.019}};for(const s of[-1,1]){const A=b.arm(s),L=b.leg(s);parts[s<0?'armL':'armR']={ev:(x,y,z)=>A(x*s,y,z),cs:.015};parts[s<0?'legL':'legR']={ev:(x,y,z)=>L(x*s,y,z),cs:.016}}for(const k in parts)bnd(parts[k],k);return {piv:PIV,parts}}}
// a rare version: the same sculpture in other materials. map: colour as written in the source (or TGOLD, TSILV …) to the new one, '*' for all others; rep: changes in the source; ex: extra things around the head
function RARE(id,name,base,map,o){o=o||{};const a=SRCS.indexOf("\nMK('"+base+"'"),b=SRCS.indexOf('\n\n',a+5);if(a<0)throw new Error('no '+base);let s=SRCS.slice(a+1,b).replace(/^MK\('\w+','[^']*'/,"MK('"+id+"','"+name+"'");for(const r of o.rep||[]){if(!s.includes(r[0]))throw new Error(id+': '+r[0]);s=s.split(r[0]).join(r[1])}
  SWAP=map;try{eval('{const {'+['TGOLD','TSILV','EYK','GOLD','SILV','WHT','INK','MTH','TNG2','TTH','SOLE'].filter(k=>map[k]).join(',')+'}=SWAP;'+s+'}')}finally{SWAP=null}
  if(o.all){const f=F[id];F[id]=()=>{const r=f();for(const n in r.parts){const p=r.parts[n],e=p.ev;p.ev=(x,y,z)=>o.all(e(x,y,z),x,y,z,n);bnd(p,n)}return r}}
  if(o.ex){const f=F[id];F[id]=()=>{const r=f(),e=r.parts.headP.ev;r.parts.headP.ev=(x,y,z)=>o.ex(e(x,y,z),x,y-HY,z);bnd(r.parts.headP,'headP');return r}}}
// small stars and a planet that travel with a galaxy character: [x,y,z,r], the first one is the planet
const ORBS=(L,c)=>(h,x,y,z)=>{const q=L[0],X=x-q[0],Y=y-q[1],Z=z-q[2];if(len3(X,Y,Z)<q[3]*3.6){let p=O(sph(X,Y,Z,q[3]),c.p);p=PT(p,ab(Y-.03-.2*X)-.028,c.p2,.02);p=PT(p,ab(Y+.085-.2*X)-.02,c.p3,.02);const [u,v]=R2(X,Y,.38);const [v2,w]=R2(v,Z,.32),r=hy(u,w);p=U(p,O(smax(ab(v2)-.03,ab(r-q[3]*1.82)-q[3]*.35,.03),c.r),.002);h=U(h,p)}
  for(let i=1;i<L.length;i++){const q=L[i],X=x-q[0],Y=y-q[1],Z=z-q[2];if(len3(X,Y,Z)<q[3]*4){const [u,v]=R2(X,Y,.3*i);h=U(h,O(smax(poly(u/q[3],v/q[3],STARR)*q[3]-.02,ab(Z)-.035,.03),c.s))}}return h};
