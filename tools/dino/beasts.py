"""Dino Island: the rest of the dinosaurs and the other animals, from a few body plans (thero: on two legs, saur: long necks, beast: on four legs) with everything that makes a kind a kind added on top"""
import numpy as np
from sculpt import *
from wild import leg,tubemesh,frond
def slab(O,c,R,th,c1,c2,kind='skin',mid=None):
    """a flat part (plate, sail, ear, wing) from an outline (u, v): thick in the middle, thin at its edge, c1 inside, c2 at the edge"""
    O=np.array(O,float);m=np.array(mid) if mid is not None else O.mean(0);R=np.eye(3) if R is None else R;V=[];N=[];C=[];a1,a2=lin(c1),lin(c2);c=np.array(c,float);X=lambda p,w:c+R@np.array((p[0],p[1],w));k=len(O)
    ar=sum(O[i][0]*O[(i+1)%k][1]-O[(i+1)%k][0]*O[i][1] for i in range(k))
    if ar<0:O=O[::-1]
    for s in(1,-1):
        for i in range(k):
            a,b=O[i],O[(i+1)%k];im=m+(a-m)*.55;jm=m+(b-m)*.55
            for t,w,cc in(((m,im,jm),(th,th*.75,th*.75),(a1,a1,a1)),((im,a,b),(th*.75,.0,.0),(a1,a2,a2)),((im,b,jm),(th*.75,.0,th*.75),(a1,a2,a1))):
                q=[X(p,z*s) for p,z in zip(t,w)];o=(0,1,2) if s>0 else (0,2,1);n=np.cross(q[o[1]]-q[o[0]],q[o[2]]-q[o[0]]);l=np.linalg.norm(n)
                if l<1e-9:continue
                n=n/l*.6+R[:,2]*s*.4;n/=np.linalg.norm(n);V+=[q[j] for j in o];N+=[n]*3;C+=[cc[j] for j in o]
    return P(V,N,C,kind)
def coat(back,belly,pat=None,pc='#15120e',f=2.4,top=None,low='#26231b',amt=.85):
    """dark on top, light below, stripes, bands or spots"""
    o=[(lambda p,n:sm(-.15,.85,n[:,1]+.25*noise(p,1.6,3))*.85,back),(lambda p,n:sm(-.15,-.85,n[:,1])*.85,belly)];g=lambda n:sm(-.75,.15,n[:,1])
    if pat=='stripe':o.append((lambda p,n:sm(.15,.75,np.sin(p[2]*f+np.sin(p[1]*f*.7)*.9+np.abs(p[0])*f*.4)+.35*noise(p,f*.6,5))*g(n)*amt,pc))
    if pat=='spot':o.append((lambda p,n:sm(.3,.5,noise(p,f,7,3))*g(n)*amt,pc))
    if pat=='band':o.append((lambda p,n:sm(.55,.8,np.sin(p[2]*f*.8+p[1]*.3))*amt,pc))
    if pat=='net':o.append((lambda p,n:sm(.16,.05,np.abs(noise(p,f,9)))*g(n)*amt,pc))
    return o+[(lambda p,n:sm(top or 1.1,.1,p[1])*.5,low)]
X_=lambda s,p:(p[0]*s,)+tuple(p[1:])
def thero(col,tones,H=3.3,hs=1.,sl=2.1,sh=.42,sw=.42,nk=1.5,nf=1.5,bw=1.,tl=5.4,lr=.85,arm=.6,claw=.25,teeth=11,jo=.55,iris='#e8a11c',n=2.6e6,tris=9500,beak=None,up=0.,mouth='#4a1218',lx=1.,spikes='#2b2a1d',sh2=None,spk=1.,extra=()):
    """a dinosaur on two legs. H hip height, hs head, sl snout length, sh its height, nk neck up, nf neck forward, up: the whole body raised to the front"""
    sh2=sh*.62 if sh2 is None else sh2;Z=np.array((0,H+.15+nk+up,1.9+nf));hy,hz=Z[1]+.12*hs,Z[2]+.35*hs
    lf,lc=leg(1,(.7*lx,H-.15,-.15),(1.0*lx,H*.66,.72),(1.08*lx,H*.35,-.1),(1.05*lx,.3,.45),lr,3,.36,.85,.28);rf,rc_=leg(-1,(.7*lx,H-.15,-.15),(.98*lx,H*.62,.3),(1.04*lx,H*.37,-.85),(1.02*lx,.3,-.7),lr,3,.36,.85,.28)
    nm=lambda t:(0,H+.15+up*(.4+.6*t)+nk*t**1.15,1.9+nf*(t**.85))
    BT=[(0,H,-1.5,.82*bw),(0,H+.12,-.3,1.08*bw),(0,H+up*.35,.9,1.12*bw),(0,H+.17+up*.75,1.9,.85*bw),nm(.5)+(.26*bw+.36*hs,),nm(1.)+(.16*bw+.38*hs,)];TT=[(0,H,-1.3,.86*bw),(0,H-.05,-1.4-tl*.24,.56*bw),(0,H,-1.4-tl*.52,.32*bw),(0,H+.25,-1.4-tl*.8,.15*bw),(0,H+.6,-1.4-tl,.05)]
    A=(0,hy,hz);BH=(0,hy-.1*hs,hz+sl*hs);J0=(0,hy-.62*sh*2.2*hs,hz-.15*hs);J1=(0,J0[1]-jo*hs*.8,hz+sl*hs*.8);hw=sw*hs*1.2
    def f(p):
        q=mir(p);w=[p[0]*1.22,p[1],p[2]];body=tube(w,BT,4,.2)/1.03;tail=tube(w,TT,4,.1)/1.03
        sk=U(.18*hs,box(p,(0,hy+.03,hz-.12*hs),(hw,sh*1.12*hs,.55*hs),.24*hs),tapbox(p,A,BH,(hw*.86,sh*hs),(hw*.52,sh2*hs),.13*hs),tube(q,[(hw*.75,hy+sh*.8*hs,hz-.15*hs,.13*hs),(hw*.95,hy+sh*.95*hs,hz+.32*hs,.13*hs),(hw*.6,hy+sh*.65*hs,hz+.9*hs,.07*hs)],2));sk=smax(sk,-ell(q,(hw*1.15,hy+sh*.35*hs,hz+.52*hs),(.2*hs,.18*hs,.26*hs)),.09*hs)
        jw=U(.12*hs,tapbox(p,J0,J1,(hw*.85,.24*hs),(hw*.42,.12*hs),.1*hs),ell(q,(hw*.75,J0[1]+.08*hs,hz-.1*hs),(.16*hs,.32*hs,.34*hs)));d=U(.3,body,tail);d=smin(d,smin(sk,jw,.05),.2);d=smin(d,np.minimum(lf(p),rf(p)),.24)
        if arm>0:
            a=arm;s0=(.72*bw,H-.05+up*.7,1.85);e=(.95*bw,s0[1]-.62*a,1.75-.1*a);h=(.92*bw,s0[1]-.72*a,1.8+.72*a);d=smin(d,U(.06,tube(q,[s0+(.25*a+.08,),e+(.17*a+.03,),h+(.11*a+.02,)],3,.05),*[tube(q,[h+(.075*a+.01,),(h[0]+b*a,h[1]-.12*a,h[2]+.32*a,.045*a+.01)],1) for b in(-.16,0,.16)]),.1)
        d=np.minimum(d,lids(q,(hw*.96,hy+sh*.38*hs,hz+.5*hs),.16*hs,(.8,.12,.6),(.28,.5),.4))
        return d+.022*np.sin(p[2]*6.5+p[1]*1.4)*sm(H*1.3,H,p[1])*sm(H*.5,H*.8,p[1])+.016*noise(p,4,2)
    M=lambda p:-tapbox(p,(0,(hy-sh*.9*hs+J0[1])/2,hz-.05*hs),(0,(BH[1]-sh2*hs+J1[1])/2,hz+sl*hs*1.03),(hw*.72,abs(hy-sh*hs-J0[1])*.4+.17*hs),(hw*.42,abs(BH[1]-J1[1])*.36),.07*hs)
    r=1.4*bw+.5;L=[K_(f,col,'skin',tris,((-r*lx-.3,-.03,-1.6-tl),(r*lx+.3,max(hy+sh*2.2*hs,H+1.6)+.3,hz+sl*hs+.7*hs)),tones,[] if beak else [(M,mouth,.07*hs,'wet')],n=n)];T=[];nl=lambda t:hw*(.86-.36*t)*.9
    if not beak:
        for s in(-1,1):
            for i in range(teeth):
                t=(i+.6)/teeth;z=hz+.3*hs+t*(sl-.36)*hs;y=hy-(.1*t)*hs-(sh+(sh2-sh)*t)*hs+.05*hs;l=(.16+.12*np.sin(t*2.6+.35))*hs*(1.15 if i%3 else .75);T.append(((s*nl(t),y,z),(s*nl(t)*.97,y-l,z-.05),.05*hs,(0,0,.05)))
                if i<teeth-1:y=J0[1]+(J1[1]-J0[1])*t+.2*hs-.08*t*hs;T.append(((s*nl(t)*.88,y,z-.1*hs),(s*nl(t)*.88,y+l*.75,z-.12*hs),.042*hs,(0,0,.04)))
        L.append(cones(T,'horn','#d8c9a0','#efe6cb',6,2));tg=K_(lambda p:tube(p,[(0,J0[1]+.17*hs,hz+.1*hs,.18*hs),(0,(J0[1]+J1[1])/2+.2*hs,hz+sl*.45*hs,.15*hs),(0,J1[1]+.16*hs,hz+sl*.7*hs,.07*hs)],2),'#7d2a30','wet',200,((-.4*hs,J1[1]-.2*hs,hz-.2*hs),(.4*hs,hy,hz+sl*hs)),n=1.6e5);L.append(tg)
    else:
        bk=lambda p:U(.05*hs,tapbox(p,(0,hy-.05*hs,hz+sl*hs*.55),(0,BH[1]-.12*hs,BH[2]+.12*hs),(hw*.66,sh*.85*hs),(hw*.3,sh2*.6*hs),.05*hs),tapbox(p,(J0[0],(J0[1]+J1[1])/2,hz+sl*hs*.5),J1,(hw*.55,.17*hs),(hw*.3,.08*hs),.04*hs));L.append(K_(bk,beak,'horn',500,((-hw*1.2,J1[1]-.3*hs,hz+sl*hs*.2),(hw*1.2,hy+sh*hs*1.3,hz+sl*hs+.5*hs)),[(lambda p,n:sm(.2,-.6,n[:,1])*.5,'#2a2016')],n=3e5))
    L.append(cones(lc+rc_,'horn','#3a2e22','#15100b',7,3))
    if arm>0:h=(.92*bw,H-.05+up*.7-.72*arm,1.8+.72*arm);L.append(cones([((s*(h[0]+b*arm),h[1]-.12*arm,h[2]+.32*arm),(s*(h[0]+b*arm),h[1]-.12*arm-claw*.7,h[2]+.32*arm+claw*.55),.045*arm+.02,(0,claw*.25,.05)) for s in(-1,1) for b in(-.16,0,.16)],'horn','#2a2119','#6b5c44'))
    L+=eye((hw*.96,hy+sh*.38*hs,hz+.5*hs),.145*hs,(.8,.12,.6),iris)+[ball((s*hw*.42,BH[1]+sh2*.55*hs,BH[2]-.04*hs),(.05*hs,.045*hs,.07*hs),None,'#0d0c08','skin',5,8) for s in(-1,1)]
    if spikes:
        Q=[(0,H+.17+up*.75+.84*bw*.9,1.7),(0,H+1.05*bw,.3),(0,H+.95*bw,-1.0),(0,H+.55*bw,-1.4-tl*.24),(0,H+.3*bw+.02,-1.4-tl*.5),(0,H+.38,-1.4-tl*.78)];S_=spline([nm(.95)[:1]+(nm(.95)[1]+.36*hs+.1,nm(.95)[2]-.25,.1),nm(.5)[:1]+(nm(.5)[1]+.36*hs+.2*bw,nm(.5)[2]-.3,.14)]+[a+(.17*(1-.09*i),) for i,a in enumerate(Q)],3);L.append(cones([((0,a[1]-.12,a[2]),(0,a[1]+a[3]*1.2*spk,a[2]-a[3]*.8*spk),a[3]*.55,(0,.03,-.02)) for a in S_],'horn',spikes,'#6b5c3d',5,2))
    inf=dict(hy=hy,hz=hz,hw=hw,hs=hs,H=H,BH=BH,up=up,bw=bw,sh=sh,tl=tl)
    for e in extra:L+=e(inf)
    return L
def sail(pts,c1,c2,rays=None,th=.09):
    """a fin along the back: pts (z, y foot, y top)"""
    return slab([(z,b) for z,b,t in pts]+[(z,t) for z,b,t in pts[::-1]],(0,0,0),np.array([[0,0,1.],[0,1,0],[1,0,0]]),th,c1,c2,mid=(np.mean([p[0] for p in pts]),np.mean([(p[1]*.6+p[2]*.4) for p in pts])))
def sailz(z0,z1,y,h,c1,c2,k=9,pw=.8,th=.09,rag=.05):
    """the same, a bow from z0 to z1 in strips, so its colour can run and its edge can be ragged"""
    o=[];t=np.linspace(0,1,k+1);H_=lambda u:h*np.sin(np.pi*np.clip(u,0.03,.97))**pw;R=np.array([[0,0,1.],[0,1,0],[1,0,0]])
    for i in range(k):
        a,b=z0+(z1-z0)*t[i],z0+(z1-z0)*t[i+1];m=(a+b)/2;ym=(t[i]+t[i+1])/2;ya,yb=[y(v) if callable(y) else y for v in(a,b)];o.append(slab([(a,ya),(b,yb),(b,yb+H_(t[i+1])),(m,(ya+yb)/2+H_(ym)*(1+rag)),(a,ya+H_(t[i]))],(0,0,0),R,th,c1 if i%2 else c2,c2 if i%2 else c1))
        o.append(P(*tubemesh([(0,ya,a,.06),(0,ya+H_(t[i])*.98,a,.03)],'#241c14',4),'skin'))
    return o
def horn2(L,c='#5a4a38',t='#cbbb94',seg=8):return [cones([((a[0]*s,a[1],a[2]),(b[0]*s,b[1],b[2]),r,(d[0]*s,d[1],d[2])) for s in(-1,1) for a,b,r,d in L],'horn',c,t,seg,5)]
def allo():return thero('#7a5a34',coat('#33230f','#b09a6a','stripe','#1f150c',3.),H=2.9,hs=.86,nk=1.5,nf=1.35,bw=.86,arm=.95,extra=[lambda i:horn2([((i['hw']*.8,i['hy']+.42,i['hz']+.55),(i['hw']*.9,i['hy']+.86,i['hz']+.42),.13,(0,0,0))],'#6a2415','#a8583a')])
def carno():return thero('#6e2f22',coat('#2a1210','#a5785a','spot','#1c0d0c',2.6),H=3.,hs=.92,sl=1.45,sh=.5,nk=1.35,nf=1.2,bw=.92,arm=.28,claw=.1,teeth=9,extra=[lambda i:horn2([((i['hw']*.75,i['hy']+.5,i['hz']+.3),(i['hw']*2.3,i['hy']+1.15,i['hz']+.35),.22,(0,-.1,.1))],'#2a201a','#8a7452')])
def spino():return thero('#5b5a44',coat('#2a2c22','#a89a72','band','#22201a',2.),H=2.75,hs=.86,sl=3.0,sh=.36,sw=.36,nk=1.35,nf=1.9,bw=1.02,tl=6.2,arm=1.15,claw=.42,teeth=16,jo=.5,spikes=None,extra=[lambda i:sailz(-3.0,2.2,lambda z:i['H']+.72*i['bw']-.12*max(0,-z-1),3.1,'#7a2f16','#c2742a',11,.75,.1)])
def dilo():return thero('#4c5a3a',coat('#1e2618','#a99b62','stripe','#12150e',4.),H=2.6,hs=.68,sl=1.9,sh=.36,nk=1.6,nf=1.15,bw=.66,lr=.66,arm=.85,lx=.8,extra=[lambda i:[slab([(0,0),(.25,.62),(.75,.78),(1.25,.5),(1.35,.05)],(s*i['hw']*.45,i['hy']+.22,i['hz']-.1),np.array([[0,s*.3,1.],[0,1.,0],[1,0,0]]),.07,'#b23a14','#e0a030') for s in(-1,1)]])
def cerato():return thero('#6a6250',coat('#2b2823','#b3a27a','net','#191511',2.2),H=2.7,hs=.84,sl=1.8,nk=1.2,nf=1.3,bw=.8,arm=.55,spk=1.7,extra=[lambda i:[cones([((0,i['BH'][1]+.18,i['BH'][2]-.35),(0,i['BH'][1]+1.0,i['BH'][2]-.42),.2,(0,0,.1))],'horn','#6a4a2c','#d8c298',8,4)]])
def bary():return thero('#3f5358',coat('#1a2428','#9fa08a','stripe','#111a1c',2.6),H=2.6,hs=.74,sl=2.9,sh=.32,sw=.34,nk=1.5,nf=1.7,bw=.8,tl=5.8,arm=1.15,claw=.55,teeth=17,iris='#d8d020')
def alberto():return thero('#8d8878',coat('#4a4640','#cfc6ae','spot','#2c2926',2.),H=3.4,hs=1.05,nk=1.4,nf=1.35,bw=1.05,arm=.4,claw=.14,iris='#58b8d8',extra=[lambda i:[leaves([blade((np.sin(g)*.45,i['H']+i['up']*.7+1.0+(1.3-z)*-.0+.25*max(0,z-1.4)*2.2,z),(np.sin(g)*.4,.5,-1),(np.sin(g),.8,0),.75,.09,(lin('#8f8a80'),lin('#e8e4da')),.3,2,.2) for z in np.linspace(-.6,2.6,26) for g in(-.7,-.25,.25,.7)],'feather')]])
def compy():return thero('#5d7030',coat('#26331a','#c9b878','stripe','#141a0d',5.),H=2.5,hs=.62,sl=1.7,sh=.34,nk=1.5,nf=.95,bw=.52,lr=.52,arm=.7,lx=.62,tl=5.2,tris=5000,spikes=None,teeth=8,n=1.6e6)
def galli():return thero('#a07f4e',coat('#4a3722','#ddcfa6','band','#3a2a1a',2.2),H=3.4,hs=.52,sl=1.6,sh=.36,sh2=.16,nk=2.9,nf=1.0,bw=.72,lr=.62,arm=.95,lx=.72,tl=4.4,beak='#4a4038',jo=.12,spikes=None,tris=7000,extra=[lambda i:[leaves([blade((s*(.5+.1*t),i['H']+.3-.1*t,1.6-1.7*t),(s*.6,-.1,-.9),(s*.7,.7,0),.8,.12,(lin('#5a4226'),lin('#c9a468')),.2,2,.2) for s in(-1,1) for t in np.linspace(0,1,14)],'feather')]])
def ovi():
    F=lambda i:[slab([(-.3,0),(-.35,.7),(.1,1.1),(.55,.75),(.75,.0)],(0,i['hy']+.12,i['hz']+.15),np.array([[0,0,1.],[0,1,0],[1,0,0]]),.09,'#c23a1a','#e89a2c'),leaves([blade((s*.05,i['H']+.05+.6*t,-1.5-i['tl']*(.5+.45*t)),(s*(.9-.4*t),.25,-.6),(0,1,0),1.1,.16,(lin('#143a3e'),lin('#38a09a') if k%2 else lin('#d06a20')),.15,3,.15) for s in(-1,1) for k,t in enumerate(np.linspace(0,1,9))]+[blade((s*(.85-.1*t),i['H']-.2,1.9-.5*t),(s*.6,-.5,-.6),(s*.7,.5,0),1.15,.14,(lin('#143a3e'),lin('#2c7a78') if k%3 else lin('#d06a20')),.2,3,.15) for s in(-1,1) for k,t in enumerate(np.linspace(0,1,10))],'feather')]
    return thero('#33605a',coat('#142e2e','#d8b070','stripe','#0c2022',3.4),H=2.6,hs=.62,sl=1.15,sh=.44,sh2=.2,nk=2.0,nf=.8,bw=.66,lr=.58,lx=.72,arm=.85,tl=3.6,beak='#b88a3a',jo=.2,spikes=None,tris=7000,extra=[F])
def theri():
    def F(i):
        h=(.92*i['bw'],i['H']-.05+i['up']*.7-.72*1.35,1.8+.72*1.35);return [cones([((s*(h[0]+b*1.35),h[1]-.15,h[2]+.42),(s*(h[0]+b*1.9),h[1]-1.3,h[2]+1.7),.11,(0,.55,.25)) for s in(-1,1) for b in(-.16,0,.16)],'horn','#2c241c','#a08c68',6,5),leaves([blade((np.sin(g)*.82*i['bw'],i['H']+i['up']*.35*(z>0)+np.cos(g)*.98*i['bw'],z),(np.sin(g)*.6,-.1,-1),(np.sin(g),np.cos(g),0),.95,.13,(lin('#3a2c1c'),lin('#8a6a3c' if k%3 else '#5c4426')),.35,2,.2) for k,z in enumerate(np.linspace(-1.6,1.8,20)) for g in(-1.5,-.9,-.35,.35,.9,1.5)],'feather')]
    return thero('#6b5233',coat('#33261a','#b59a6a','stripe','#241a12',2.),H=3.2,hs=.5,sl=1.4,sh=.4,sh2=.2,nk=3.0,nf=.9,up=.7,bw=1.05,arm=1.35,claw=.1,tl=3.2,beak='#3c3024',jo=.12,spikes=None,extra=[F])
def pachy():
    def F(i):
        R=np.random.RandomState(1);c=(0,i['hy']+.28,i['hz']-.05);return [K_(lambda p:ell(p,c,(.44,.46,.5))+.02*noise(p,7,2),'#8a4a2a','horn',420,((-.6,c[1]-.6,c[2]-.7),(.6,c[1]+.6,c[2]+.7)),[(lambda p,n:sm(.3,.9,n[:,1])*.7,'#d08a4a')],n=2e5),cones([((np.sin(a)*.42,c[1]-.12,c[2]-np.cos(a)*.42),(np.sin(a)*.66,c[1]-.06,c[2]-np.cos(a)*.7),.08,(0,0,0)) for a in np.linspace(-1.5,1.5,9)]+[((s*.12,i['BH'][1]+.18,i['BH'][2]-.2),(s*.14,i['BH'][1]+.38,i['BH'][2]-.24),.06,(0,0,0)) for s in(-1,1)],'horn','#5a4a38','#c9b78f',5,2)]
    return thero('#5c5140',coat('#292319','#a8946a','spot','#1b1610',3.),H=2.6,hs=.78,sl=1.1,sh=.4,sh2=.26,nk=1.4,nf=.9,bw=.78,lr=.68,lx=.8,arm=.7,tl=4.,beak='#6a5a42',jo=.15,extra=[F])
def ornitho(head,col,back,belly,pat,pc,**k):return thero(col,coat(back,belly,pat,pc,k.pop('f',2.2)),**dict(dict(H=3.0,hs=.92,sl=1.75,sh=.4,sh2=.3,sw=.36,nk=1.5,nf=1.3,bw=1.08,arm=1.0,claw=.08,tl=4.8,beak='#4a4034',jo=.12,spk=.6),**k,extra=[head]))
def para():return ornitho(lambda i:[K_(lambda p:tube(p,[(0,i['hy']+.2,i['hz']+.9,.13),(0,i['hy']+.62,i['hz']+.2,.24),(0,i['hy']+1.35,i['hz']-1.0,.25),(0,i['hy']+1.7,i['hz']-2.0,.17)],4,.05),'#8a2f1a','skin',900,((-.5,i['hy']-.2,i['hz']-2.4),(.5,i['hy']+2.1,i['hz']+1.2)),[(lambda p,n:sm(.3,.7,np.sin(p[2]*5))*.9,'#d89a3a')],n=4e5)],'#4e6a5a','#203430','#b8ad80','stripe','#14201d')
def cory():return ornitho(lambda i:[slab([(-.75,-.1),(-.72,.6),(-.2,1.15),(.45,1.0),(1.0,.35),(1.1,-.05)],(0,i['hy']+.22,i['hz']+.05),np.array([[0,0,1.],[0,1,0],[1,0,0]]),.2,'#b5521e','#e6b04a')],'#5a5152','#282428','#b9a88a','band','#1c1826')
def igua():return ornitho(lambda i:[cones([((s*1.0,i['H']-.55,2.55),(s*1.05,i['H']-.1,2.75),.1,(0,0,.1)) for s in(-1,1)],'horn','#4a3c2c','#cbbb94',6,3)],'#7a7440','#38361c','#bdaf7c','net','#201d10',nk=1.2,nf=1.5,bw=1.2)
def psitta():return ornitho(lambda i:[cones([((0,i['H']+.45,-1.6-t*3),(0+.15*np.sin(t*20),i['H']+1.55,-2.1-t*3.2),.03,(0,.2,-.2)) for t in np.linspace(0,1,14)],'horn','#1c1814','#6a5a3a',4,3),cones([((s*.3,i['hy']-.1,i['hz']+.1),(s*.75,i['hy']-.2,i['hz']-.05),.16,(0,0,0)) for s in(-1,1)],'horn','#4a3c2c','#a8946a',6,2)],'#8a6a4a','#3c2a1c','#d0b890','spot','#2a1d14',hs=.95,sl=.95,sh=.5,nk=.8,nf=.7,bw=.82,lx=.82,lr=.62,tl=3.4,H=2.3,spk=.01,tris=6000)
# ---------------------------------------------------------------- on four legs
def beast(col,tones,by=2.2,bl=1.6,fr=(1.05,1.1),rr=(1.15,1.2),lx=.85,lz=(1.0,-1.35),ll=.5,lr2=.34,foot=.4,neck=((2.5,1.7,.7),),head=(2.5,2.6),hw=.42,hh=.42,sl=.9,sw=.28,sh=.26,tail=((1.9,-2.6,.4),(1.2,-3.8,.12)),iris='#b8792a',er=.09,n=2.4e6,tris=8500,back=0.,drop=0.,sag=0,extra=(),nails='#8f8068',belly=0.,mouth='#1a100e',kind='skin',ez=.35,ey=.35,rough=.022):
    """a body on four legs. by: height of the back's middle, bl: half its length, neck (y, z, r) up to the head (y, z)"""
    zf,zb=lz;yf,yb=by+back,by-back;T=[(0,by-.05,-bl*.9,rr[0]*.72)]+[(0,y,z,r) for y,z,r in tail]
    def f(p):
        q=mir(p);body=U(.6,ell(p,(0,yf,zf*.72),(fr[0],fr[1],bl*.85)),ell(p,(0,yb,zb*.6),(rr[0],rr[1],bl*.95)));tl=tube(p,T,4,.1);nk=tube(p,[(0,yf,zf*.8,fr[0]*.78)]+[(0,y,z,r) for y,z,r in neck]+[(0,head[0],head[1]-.1,hh*.95)],4,.1)
        lg=lambda s,x,z,y,dz:U(.14,tube(p,[(s*x*.8,y,z,ll),(s*x*1.03,y*.55,z+dz*.2+(.1 if z>0 else -.12),ll*.68),(s*x,y*.24,z+dz*.8,lr2),(s*x,foot*.5,z+dz,lr2*1.05)],4,.05),ell(p,(s*x,foot*.35,z+dz+foot*.25),(foot,foot*.45,foot*1.15)))
        L=np.minimum.reduce([lg(1,lx,zf,yf*.86,.3*by*.16),lg(-1,lx,zf,yf*.86,-.25*by*.16),lg(1,lx*1.03,zb,yb*.9,-.3*by*.16),lg(-1,lx*1.03,zb,yb*.9,.28*by*.16)])
        hd=U(.12,ell(p,(0,head[0],head[1]),(hw,hh,hw*1.15)),tapbox(p,(0,head[0]-.02,head[1]),(0,head[0]-drop,head[1]+hw+sl),(hw*.82,hh*.8),(sw,sh),min(sw,sh)*.6));hd=smax(hd,-ell(q,(hw*.98,head[0]+hh*ey,head[1]+hw*ez),(er*1.4,er*1.4,er*1.8)),er*.6)
        d=U(.28,body,nk,tl);d=smin(d,L,.22);d=smin(d,hd,.14);d=smax(d,-p[1],.02);d=np.minimum(d,lids(q,(hw*.88,head[0]+hh*ey,head[1]+hw*ez),er*1.05,(.92,.08,.36),(.3,.5),.25));return d+rough*noise(p,3.6,3)
    mo=lambda p:er*.2-np.abs(p[1]-(head[0]-drop*np.clip((p[2]-head[1])/(hw+sl),0,1)-sh*.45))-np.maximum(0,head[1]+hw*.5-p[2])*2
    lo=(-max(fr[0],rr[0],lx+foot)-.15,-.02,min(z for y,z,r in tail)-.3);hi=(-lo[0],max(yf+fr[1],yb+rr[1],head[0]+hh)+.25,head[1]+hw+sl+.3)
    L=[K_(f,col,kind,tris,(lo,hi),tones,[(mo,mouth,.05)] if mouth else [],n=n)]
    if nails:
        for s,z,x,dz in((1,zf,lx,.3),(-1,zf,lx,-.25),(1,zb,lx*1.03,-.3),(-1,zb,lx*1.03,.28)):L+=[ball((s*x+a*foot*.55,foot*.28,z+dz*by*.16+foot*(1.3-abs(a)*.3)),(foot*.26,foot*.3,foot*.26),None,nails,'horn',6,8) for a in(-1,0,1)]
    L+=eye((hw*.88,head[0]+hh*ey,head[1]+hw*ez),er,(.92,.08,.36),iris)+[ball((s*sw*.45,head[0]-drop+sh*.45,head[1]+hw+sl-.03),(er*.4,er*.35,er*.5),None,'#0c0a09','skin',5,8) for s in(-1,1)]
    for e in extra:L+=e
    return L
FL=np.array([[0,0,1.],[0,1,0],[1,0,0]])
def stego():
    pl=[]
    for i,(z,y,k) in enumerate(((2.1,2.75,.45),(1.55,3.1,.65),(.95,3.45,.95),(.3,3.72,1.2),(-.4,3.85,1.4),(-1.1,3.75,1.35),(-1.8,3.4,1.1),(-2.45,2.95,.8),(-3.1,2.5,.55))):
        for s in(-1,1):pl.append(slab([(-.35,-.1),(-.5,.35),(-.12,1.05),(.02,1.12),(.45,.4),(.35,-.1)],(s*.24,y-.2,z+.16*s),np.array([[0,s*.18,1.],[0,1,0],[1,0,0]])*k,.09,'#9a4a1c','#d9a04a'))
    return beast('#5e6238',coat('#2c3019','#a89b66','spot','#1b1d0f',2.),by=2.35,bl=1.75,back=-.28,fr=(.95,1.0),rr=(1.15,1.35),lz=(1.15,-1.3),neck=((1.75,2.2,.5),(1.5,2.8,.38)),head=(1.4,3.25),hw=.3,hh=.28,sl=.62,sw=.18,sh=.17,er=.07,tail=((2.35,-2.8,.62),(2.1,-4.0,.34),(2.1,-5.1,.16),(2.2,-5.7,.08)),extra=[pl,[cones([((s*.1,2.15,z),(s*.95,2.75,z-.55),.13,(0,.1,0)) for s in(-1,1) for z in(-4.85,-5.45)],'horn','#5a4a38','#d8c8a0',7,3)]])
def kentro():
    sp=[((s*.22,y,z),(s*(.35+.1*i),y+h,z-.45*h),.13,(0,.05,0)) for s in(-1,1) for i,(z,y,h) in enumerate(((1.6,2.7,.7),(.9,3.0,.95),(.1,3.15,1.2),(-.7,3.2,1.45),(-1.5,2.95,1.45),(-2.3,2.5,1.25),(-3.1,2.1,1.05),(-3.9,1.9,.85)))]+[((s*.85,2.4,1.3),(s*2.0,2.55,.7),.17,(0,.1,0)) for s in(-1,1)]
    return beast('#6b4a34',coat('#301f16','#b5956a','stripe','#1c120d',2.4),by=2.1,bl=1.6,back=-.18,fr=(.85,.9),rr=(1.,1.15),lz=(1.05,-1.2),neck=((1.7,2.0,.44),),head=(1.55,2.75),hw=.28,hh=.27,sl=.55,sw=.17,sh=.16,er=.065,tail=((2.0,-2.7,.5),(1.8,-3.9,.26),(1.85,-4.9,.08)),extra=[[cones(sp,'horn','#4a3826','#d2bd8c',7,3)]])
def ankylo():
    R=np.random.RandomState(5);sc=[]
    for z in np.linspace(1.7,-2.2,10):
        for g in np.linspace(-1.45,1.45,7):
            w=1.62*np.sqrt(max(.1,1-((z+.2)/2.7)**2));sc.append(((np.sin(g)*w,1.35+np.cos(g)*1.12*w/1.62,z),(np.sin(g)*w*1.22+0,1.35+np.cos(g)*1.42*w/1.62,z-.12),.2 if abs(g)<1.3 else .24,(0,0,0)))
    for s in(-1,1):sc+=[((s*1.45,1.25,z),(s*2.15,1.2,z-.25),.24,(0,.08,0)) for z in(1.3,.5,-.3,-1.1,-1.8)]+[((s*.42,1.85,2.65),(s*.95,2.15,2.35),.18,(0,0,0)),((s*.5,1.45,2.65),(s*1.0,1.3,2.4),.16,(0,0,0))]
    club=K_(lambda p:U(.2,ell([abs(p[0]),p[1],p[2]],(.42,1.15,-5.2),(.48,.36,.55)),ell(p,(0,1.15,-5.35),(.45,.38,.6)))+.04*noise(p,4,3),'#4a3c2c','rock',420,((-1.1,.6,-6.2),(1.1,1.7,-4.5)),[(lambda p,n:sm(.2,.9,n[:,1])*.6,'#8a744e')],n=2e5)
    return beast('#6a5a3e',coat('#352c1e','#a8926a','net','#1d1812',2.4),by=1.4,bl=1.95,fr=(1.45,.95),rr=(1.6,1.05),lx=1.15,lz=(1.25,-1.5),ll=.45,lr2=.32,foot=.36,neck=((1.45,2.2,.55),),head=(1.55,2.8),hw=.5,hh=.38,sl=.45,sw=.34,sh=.24,er=.075,tail=((1.35,-2.7,.45),(1.2,-3.8,.22),(1.15,-4.9,.2)),extra=[[cones(sc,'horn','#3c3022','#b09a6c',5,2),club]])
def ceratop(col,back,belly,pat,pc,fc1,fc2,frill,horns,**k):
    H=rot(rx=-.5);hd=k.pop('head',(2.15,2.15));c=np.array((0,hd[0]+.55,hd[1]-.35));m=len(frill);O=[(np.sin(a)*r*1.0,np.cos(a)*r) for a,r in frill];ex=[slab(O,tuple(c),H,.16,fc1,fc2,mid=(0,.35))]
    ex.append(cones([(c+H@np.array((np.sin(a)*r*.93,np.cos(a)*r*.93,0)),c+H@np.array((np.sin(a)*r*(1+l),np.cos(a)*r*(1+l),-.12)),.07+.12*l,(0,0,0)) for a,r,l in k.pop('ep')],'horn','#4a3a2a','#d2bd8c',6,3));ex+=horn2([h for h in horns if h[0][0]>0]) if horns[0][0][0]>0 else []
    if any(h[0][0]==0 for h in horns):ex.append(cones([h for h in horns if h[0][0]==0],'horn','#5a4a38','#d8c8a0',9,5))
    return beast(col,coat(back,belly,pat,pc,2.4),**dict(dict(by=2.0,bl=1.55,fr=(1.0,1.05),rr=(1.1,1.2),lx=.85,lz=(.85,-1.25),neck=((2.1,1.5,.75),),head=hd,hw=.5,hh=.5,sl=1.0,sw=.16,sh=.24,drop=.35,er=.085,tail=((1.7,-2.4,.55),(1.15,-3.6,.25),(1.05,-4.4,.07)),mouth='#241610',extra=[ex]),**k))
fan=lambda r,a=2.0,k=13,w=.06:[(x,r*(1+w*np.cos(i*np.pi))) for i,x in enumerate(np.linspace(-a,a,k))]
def styra():return ceratop('#5a5e4c','#272b20','#ab9f78','stripe','#15170f','#5e1a12','#a8662a',fan(1.25),[((0,2.05,3.2),(0,3.35,3.45),.24,(0,0,.12))],ep=[(a,1.25,l) for a,l in((-1.3,.55),(-.9,.85),(-.45,1.05),(.45,1.05),(.9,.85),(1.3,.55),(-1.7,.25),(1.7,.25))])
def chasmo():return ceratop('#7a4c34','#381f16','#c2a07a','spot','#24140e','#7c3416','#2c1614',[(-1.9,1.1),(-1.2,1.35),(-.6,1.95),(-.25,1.8),(.25,1.8),(.6,1.95),(1.2,1.35),(1.9,1.1)],[((.35,2.6,2.5),(.65,3.3,3.1),.16,(0,-.1,.1)),((0,2.05,3.25),(0,2.55,3.45),.17,(0,0,.05))],ep=[(a,r,.14) for a,r in((-1.6,1.2),(-1.1,1.45),(-.62,1.95),(.62,1.95),(1.1,1.45),(1.6,1.2))])
def proto():return ceratop('#a3814e','#54391f','#dcc695','band','#3a2614','#86602f','#43260f',fan(1.0,1.9,9,.03),[((0,2.1,2.9),(0,2.3,3.05),.12,(0,0,0))],ep=[(a,1.0,.08) for a in np.linspace(-1.6,1.6,7)],sl=.8,tris=6000)
# ---------------------------------------------------------------- long necks
def saur(col,tones,neck,tail,hd=1.,by=3.8,fr=(1.35,1.45),rr=(1.45,1.35),back=.25,lx=1.02,ll=.84,lr2=.46,lz=(1.3,-1.3),spikes=None,extra=(),iris='#b8792a',n=5e6,tris=10000):
    e=np.array(neck[-1][:2]);d=e-np.array(neck[-2][:2]);d/=np.linalg.norm(d);hy,hz=e[0]+.12*hd,e[1]+.28*hd
    return beast(col,tones,by=by,bl=1.75,back=back,fr=fr,rr=rr,lx=lx,lz=lz,ll=ll,lr2=lr2,foot=.52,neck=neck,head=(hy,hz),hw=.33*hd,hh=.32*hd,sl=.62*hd,sw=.27*hd,sh=.17*hd,drop=.28*hd,er=.08*hd,tail=tail,iris=iris,n=n,tris=tris,extra=extra,ez=.5)
def brach():return saur('#6b6f52',coat('#33372a','#a89d78','net','#20231a',1.6),((5.6,2.1,.95),(7.6,2.75,.62),(9.8,3.2,.45),(11.4,3.5,.36)),((3.0,-3.2,.55),(2.2,-4.6,.26),(1.9,-5.8,.07)),1.12,by=4.3,back=.55,lz=(1.4,-1.3))
def diplo():return saur('#7d6a4a',coat('#3c3020','#b7a47c','stripe','#241c12',1.8),((3.7,3.0,.72),(4.4,4.6,.5),(5.3,6.2,.37),(6.2,7.4,.3)),((3.2,-3.2,.7),(2.9,-5.4,.36),(2.9,-7.6,.17),(3.3,-9.8,.07),(3.9,-11.4,.03)),.95,by=3.5,back=-.05,extra=[[cones([((0,y,z),(0,y+.42,z-.25),.12,(0,0,0)) for z,y in((4.4,4.85),(3.4,4.5),(2.4,4.6),(1.4,4.9),(.4,5.0),(-.7,4.85),(-1.8,4.4),(-3.0,3.85),(-4.2,3.45),(-5.4,3.2),(-6.6,3.1))],'horn','#5a3a20','#c08a4a',5,2)]])
def amarg():
    N=((4.4,2.3,.72),(5.6,3.3,.5),(6.7,4.0,.38),(7.5,4.5,.3));S_=spline([(0,a[0]+a[2]*.8,a[1]-a[2]*.4,0) for a in N],5);ex=[cones([((s*.14,a[1]-.1,a[2]),(s*.4,a[1]+1.35*np.sin(.5+2.1*i/len(S_)),a[2]-.95),.075,(0,.12,0)) for s in(-1,1) for i,a in enumerate(S_)],'horn','#3a2a1c','#d8b878',5,3)]+[slab([(0,0),(.25,1.2),(1.05,1.25),(.85,-.1)],(0,a[1]-.15,a[2]-.95+0),FL,.05,'#b8481c','#e8a43c') for a in S_[1::3]]
    return saur('#525a58',coat('#212b34','#a7a084','spot','#151c22',2.),N,((3.0,-3.1,.6),(2.4,-4.8,.27),(2.4,-6.3,.07)),.95,by=3.4,extra=[ex])
def plateo():return saur('#8a5638',coat('#432818','#cfae84','band','#2c1a10',1.8),((3.9,2.2,.6),(5.0,3.0,.42),(6.0,3.5,.32)),((2.9,-3.0,.55),(2.4,-4.8,.24),(2.5,-6.2,.06)),.95,by=3.0,fr=(1.,1.05),rr=(1.2,1.2),ll=.62,lr2=.34,tris=7500,n=3e6)
# ---------------------------------------------------------------- others with a long past
def dimet():return beast('#6e4630',coat('#331c14','#c09a6c','stripe','#1f110c',3.),by=1.05,bl=1.5,fr=(.72,.6),rr=(.75,.62),lx=1.0,lz=(1.0,-1.2),ll=.3,lr2=.2,foot=.3,neck=((1.2,1.8,.45),),head=(1.35,2.35),hw=.36,hh=.36,sl=.85,sw=.2,sh=.2,er=.07,tail=((.95,-2.2,.4),(.6,-3.6,.2),(.45,-4.8,.05)),extra=[sailz(-1.9,1.8,1.5,2.5,'#a8341a','#e0903a',11,.7,.07),[cones([((s*(.24-.06*t),1.13,2.75+t*.75),(s*(.24-.06*t),.95,2.75+t*.75),.045,(0,0,0)) for s in(-1,1) for t in np.linspace(0,1,7)],'horn','#e6d9b4')]])
def croc(col='#4a5236',back='#20261a'):
    R=np.random.RandomState(2);sc=[((s*x,y,z),(s*x*1.1,y+.26,z-.1),.13,(0,0,0)) for z in np.linspace(1.8,-4.6,24) for s in(-1,1) for x,y in(((.18,1.12-max(0,-z-1.6)*.13),(.5,1.06-max(0,-z-1.6)*.12)) if z>-2.6 else ((.14,1.02-(-z-1.6)*.13),))]
    te=[((s*(.36-.13*t),.62-.04*np.sin(t*9),2.6+2.4*t),(s*(.38-.13*t),.44,2.6+2.4*t),.055,(0,0,0)) for s in(-1,1) for t in np.linspace(0,1,14)]
    return beast(col,coat(back,'#b3a878','band','#15190f',2.6),by=.72,bl=1.9,fr=(.95,.5),rr=(1.0,.55),lx=1.25,lz=(1.3,-1.5),ll=.3,lr2=.22,foot=.36,neck=((.75,2.1,.5),),head=(.78,2.65),hw=.48,hh=.34,sl=2.1,sw=.24,sh=.16,ey=.95,ez=.1,er=.1,iris='#d8c020',tail=((.66,-2.8,.48),(.5,-4.4,.27),(.42,-6.2,.07)),extra=[[cones(sc,'horn','#23291b','#5a6240',4,1),cones(te,'horn','#e6d9b4')]])
def ptera(col='#8a5a3c',w1='#6a2c1c',w2='#c8843c',crest='#b8401c',k=1.):
    """a flyer with its wings spread, standing"""
    def f(p):
        q=mir(p);d=tube(p,[(0,1.5,-1.0,.16),(0,1.75,-.4,.42),(0,2.05,.25,.45),(0,2.45,.75,.24),(0,2.85,1.05,.22)],4,.06);d=U(.1,d,ell(p,(0,3.0,1.25),(.27,.27,.36)),tapbox(p,(0,2.98,1.3),(0,2.72,3.1),(.2,.2),(.03,.03),.03));d=smin(d,tube(q,[(.35,2.1,.25,.17),(1.35,2.75,.45,.13),(2.4,2.35,.7,.1),(3.0,2.5,.6,.08)],4,.03),.1);d=smin(d,U(.05,tube(q,[(.24,1.55,-.55,.18),(.42,.9,-.35,.12),(.42,.15,-.5,.09)],3),*[rc(q,(.42,.1,-.5),(.42+a,.05,-.05),.08,.04) for a in(-.16,0,.16)]),.08);return d+.012*noise(p,6,2)
    W=[]
    for s in(-1,1):
        F0=[(.35,2.1,.2),(1.35,2.75,.42),(2.4,2.35,.68),(3.0,2.5,.6),(4.6,2.9,-.35),(5.6,2.75,-1.5)];B0=[(.25,1.6,-.95),(1.2,1.85,-1.25),(2.2,1.75,-1.2),(3.1,1.95,-1.35),(4.3,2.4,-1.45),(5.55,2.74,-1.55)];V=[];N=[];C=[];a1,a2=lin(w1),lin(w2);mid=[tuple((np.array(a)+np.array(b))/2-np.array((0,.18,0))) for a,b in zip(F0,B0)]
        for i in range(5):
            for A,B_,ca,cb in((F0,mid,a1,(a1+a2)/2),(mid,B0,(a1+a2)/2,a2)):
                a,b,c,d=[np.array((x[0]*s,x[1],x[2])) for x in(A[i],A[i+1],B_[i+1],B_[i])];n=np.cross(b-a,d-a);n=n/np.linalg.norm(n)*(1 if n[1]>0 else -1)
                V+=[a,b,c,a,c,d];N+=[n]*6;C+=[ca,ca,cb,ca,cb,cb]
        W.append(P(V,N,C,'skin'));W.append(P(*tubemesh([(3.0*s,2.5,.6,.08),(4.6*s,2.9,-.35,.055),(5.6*s,2.75,-1.5,.02)],'#4a3020',5),'skin'));W.append(cones([((3.0*s,2.5,.62),(s*(3.0+a),2.35,1.0),.05,(0,.1,0)) for a in(-.15,.05,.22)],'horn','#2a2119'))
    return [K_(f,col,'skin',5200,((-3.3,-.05,-1.5),(3.3,3.5,3.3)),coat('#3a2216','#d8bf94','stripe','#28170f',4.),n=2.6e6),slab([(-1.55,.75),(-.8,.6),(.15,.32),(.5,.08),(-.2,-.05),(-.75,.28)],(0,3.05,1.15),FL,.08,crest,'#e8b04a'),cones([((0,2.98,2.0),(0,2.7,3.35),.13,(0,.02,0))],'horn','#c88a3a','#e6c07a',6,2)]+W+eye((.23,3.08,1.38),.065,(.9,.1,.4),'#e8d21c')
def quetz():return ptera('#c9bfa8','#5a5a62','#d8cba8','#c83c1e')
# ---------------------------------------------------------------- mammals, birds, small things
def fur(L,cols,l,w=.05,kind='feather'):
    R=np.random.RandomState(4);return leaves([blade(a,d,u,l*R.uniform(.7,1.2),w,(lin(cols[0]),lin(cols[1+i%(len(cols)-1)])),.35,2,.2) for i,(a,d,u) in enumerate(L)],kind)
def coatpts(by,bl,r,n,seed=1,lo=-1.7,hi=1.7,down=.5):
    R=np.random.RandomState(seed);o=[]
    for i in range(n):g=R.uniform(lo,hi);z=R.uniform(-bl,bl);k=np.sqrt(max(.15,1-(z/(bl*1.25))**2));u=np.array((np.sin(g),np.cos(g),0));o.append(((u[0]*r[0]*k,by+u[1]*r[1]*k,z),(u[0]*.3,-down*(1-.6*u[1]),-.7),u))
    return o
def mammoth():
    def tr(p):return tube(p,[(0,2.95,2.75,.4),(0,2.0,3.2,.28),(0,1.15,3.25,.2),(0,.75,3.6,.15),(0,.95,3.95,.11)],4,.05)+.025*np.sin(p[1]*16)
    ex=[K_(tr,'#5a4030','skin',700,((-.6,.4,2.3),(.6,3.5,4.2)),[(lambda p,n:sm(-.2,.8,n[:,2])*.5,'#2e2018')],n=4e5),*[P(*tubemesh(spline([(s*.36,2.5,3.0,.17),(s*.62,1.75,3.6,.16),(s*.85,1.5,4.3,.13),(s*.72,1.85,4.95,.09),(s*.45,2.4,5.15,.03)],2),'#cbb98f',6),'horn') for s in(-1,1)],*[slab([(0,.35),(.5,.4),(.75,-.1),(.45,-.75),(.05,-.45)],(s*.62,3.35,2.2),np.array([[s*.75,0,.6],[0,1,0],[-.66,0,s*.75]]).T,.07,'#4a3426','#6a4c38') for s in(-1,1)],fur([((np.sin(a)*.45,3.95-.1*abs(a),2.35+np.cos(a)*.3),(np.sin(a)*.4,-.3,.5),(0,1,0)) for a in np.linspace(-2,2,24)]+[((s*.9,1.7,z),(s*.12,-1,0),(s,0,0)) for s in(-1,1) for z in np.linspace(-1.9,1.6,20)]+[((s*1.12,2.35,z),(s*.1,-1,-.1),(s,0,0)) for s in(-1,1) for z in np.linspace(-1.8,1.5,16)],('#2a1a10','#5a3820','#7a5030'),.85,.11)]
    return beast('#4e3422',coat('#2a1b11','#6a4a30',None),by=2.75,bl=1.8,back=.3,fr=(1.15,1.3),rr=(1.15,1.2),lx=.78,lz=(1.1,-1.3),ll=.55,lr2=.42,foot=.5,neck=((3.2,1.9,.8),),head=(3.35,2.5),hw=.6,hh=.75,sl=.2,sw=.4,sh=.4,er=.075,ey=0,ez=.75,tail=((2.5,-2.2,.14),(1.6,-2.5,.07)),mouth=None,nails='#8a7a62',extra=[ex],kind='skin')
def rhino():return beast('#5c4a38',coat('#352a20','#8a745a','net','#241a12',5.),by=2.05,bl=1.75,back=.12,fr=(1.1,1.1),rr=(1.1,1.05),lx=.75,lz=(1.15,-1.3),ll=.5,lr2=.33,foot=.4,neck=((2.1,2.0,.7),),head=(1.75,2.75),hw=.45,hh=.45,sl=.95,sw=.3,sh=.28,drop=.45,er=.06,tail=((1.7,-2.2,.1),(1.1,-2.4,.05)),extra=[[cones([((0,1.55,4.0),(0,3.05,4.35),.27,(0,-.1,-.45)),((0,1.85,3.35),(0,2.55,3.4),.2,(0,0,-.1))],'horn','#3a3028','#a8957a',9,5),*[slab([(-.14,0),(-.18,.35),(0,.55),(.18,.35),(.14,0)],(s*.34,2.1,2.55),rot(ry=s*.5,rz=-s*.35),.05,'#4a3a2c','#2a2018') for s in(-1,1)]]])
def cat_(col='#a8783e',back='#5a3a1a',fang=.62,pat='spot'):
    ex=[*[slab([(-.13,0),(-.12,.2),(0,.3),(.12,.2),(.13,0)],(s*.27,2.33,1.98),rot(ry=s*.4),.04,'#7a4a2a','#2a1a10') for s in(-1,1)]]
    if fang:ex.append(cones([((s*.15,1.72,2.72),(s*.15,1.72-fang,2.66),.065,(0,0,-.06)) for s in(-1,1)],'horn','#e6dcc0','#fff6dc',7,4))
    return beast(col,coat(back,'#e0cda0',pat,'#3a2410',4.),by=1.6,bl=1.35,back=.08,fr=(.55,.62),rr=(.52,.58),lx=.4,lz=(.95,-1.1),ll=.3,lr2=.17,foot=.22,neck=((1.85,1.45,.42),),head=(2.05,2.0),hw=.34,hh=.33,sl=.38,sw=.18,sh=.17,drop=.16,er=.055,iris='#c8c020',tail=((1.6,-1.9,.1),(1.25,-2.7,.08),(1.45,-3.3,.07)),nails='#2a2018',tris=7000,n=1.8e6,extra=[ex])
def panther():return cat_('#22222a','#0e0e14',0,None)
def boar():return beast('#4a3426',coat('#1f1510','#7a5a40',None),by=1.35,bl=1.2,back=.1,fr=(.62,.7),rr=(.55,.6),lx=.4,lz=(.8,-.9),ll=.26,lr2=.13,foot=.17,neck=((1.4,1.2,.52),),head=(1.25,1.7),hw=.33,hh=.36,sl=.75,sw=.14,sh=.14,drop=.3,er=.04,tail=((1.4,-1.5,.05),(1.2,-1.9,.03)),nails='#1a1410',tris=5500,n=1.5e6,extra=[[cones([((s*.14,.95,2.55),(s*.32,1.42,2.62),.05,(s*.1,0,.08)) for s in(-1,1)],'horn','#e6dcc0'),fur([((R_*.1,2.0-.13*abs(z-.5),z),(0,.8,-.6),(1,0,0)) for z in np.linspace(-1,1.5,26) for R_ in(-1,1)],('#120c08','#3a281a'),.42,.06),*[slab([(-.1,0),(0,.36),(.12,0)],(s*.27,1.52,1.55),rot(ry=s*.5,rz=-s*.3),.03,'#3a281c','#1a120c') for s in(-1,1)]]])
def elk():
    an=[]
    for s in(-1,1):
        an.append(P(*tubemesh([(s*.14,3.35,2.0,.08),(s*.6,3.75,1.85,.085),(s*1.3,4.0,1.7,.08)],'#8a6c48',6),'horn'));an.append(slab([(0,-.2),(.6,-.35),(1.3,.05),(1.5,.7),(1.05,.55),(.95,1.15),(.6,.75),(.35,1.3),(.1,.7),(-.2,.9),(-.15,.2)],(s*1.25,4.0,1.7),np.array([[s,0,.0],[0,.9,-.3],[0,.3,.9*s]]).T,.07,'#6e5534','#a88c5c','horn'))
    return beast('#7a4e2e',coat('#4a2c18','#d8bd90',None),by=2.2,bl=1.3,back=.06,fr=(.55,.68),rr=(.52,.6),lx=.34,lz=(.95,-1.05),ll=.27,lr2=.12,foot=.15,neck=((2.6,1.5,.36),(3.0,1.75,.27)),head=(3.2,1.98),hw=.22,hh=.23,sl=.62,sw=.11,sh=.11,drop=.25,er=.045,tail=((2.3,-1.6,.08),(2.1,-1.8,.04)),nails='#1c1612',tris=6000,n=2e6,extra=[an+[slab([(-.07,0),(-.12,.25),(0,.45),(.12,.25),(.07,0)],(s*.2,3.3,1.85),rot(rz=-s*1.1),.03,'#6a4428','#3a2416') for s in(-1,1)]])
def sloth():return beast('#6a5038',coat('#3a2a1c','#a08a68','net','#241a12',5.),by=2.7,bl=1.4,back=.7,fr=(.85,1.0),rr=(1.15,1.35),lx=.8,lz=(1.05,-.9),ll=.5,lr2=.32,foot=.42,neck=((3.9,1.5,.5),),head=(4.3,1.95),hw=.34,hh=.34,sl=.5,sw=.2,sh=.19,er=.05,tail=((1.6,-2.0,.45),(.7,-3.0,.2)),nails=None,extra=[[cones([((s*(.82+a),.2,1.4),(s*(.85+a),.05,2.1),.075,(0,.3,0)) for s in(-1,1) for a in(-.2,0,.2)],'horn','#2a2018','#a08c68',6,4)]])
def capy():return beast('#7a5534',coat('#54381f','#b08c5c',None),by=1.0,bl=.9,fr=(.5,.5),rr=(.55,.55),lx=.36,lz=(.6,-.65),ll=.2,lr2=.12,foot=.17,neck=((1.15,.95,.38),),head=(1.3,1.3),hw=.27,hh=.27,sl=.42,sw=.18,sh=.19,drop=.06,er=.04,ey=.6,tail=((.95,-1.0,.05),(.9,-1.1,.03)),tris=3600,n=1e6,iris='#3a2412',extra=[[ball((s*.2,1.56,1.15),(.07,.08,.04),None,'#4a301a','skin',5,8) for s in(-1,1)]])
def bird(col,back,belly,H=1.6,legs=.8,neck=.5,bl=.5,beak=('#e08a1a',.6,.14),crest=None,tail='#222',legc='#c87a2a',sz=1.,wing=None,hook=0,n=9e5):
    """birds: body, neck, beak, legs, wings laid on"""
    r=.42*sz;y=legs+r*.9;hx=y+neck+.25;hz=.35+neck*.25;hr=.2*sz+.03
    f=lambda p:U(.08,ell(p,(0,y,0),(r*.85,r,bl),rot(rx=-.3)),tube(p,[(0,y+.12,.2,r*.62),(0,y+.12+neck*.5,.42+neck*.2,.13*sz+.02),(0,hx-.05,hz,.12*sz+.02)],4,.04),ell(p,(0,hx,hz+.03),(hr,hr,hr*1.15)))+.008*noise(p,7,1)
    L=[K_(f,col,'skin',1900,((-.8*sz,0,-bl-.3),(.8*sz,hx+.5,hz+.6)),coat(back,belly,None),n=n)];L.append(cones([((0,hx+.03,hz+hr*.8),(0,hx-.02-hook,hz+hr*.8+beak[1]),beak[2],(0,.1*hook+.03,0)),((0,hx-.05,hz+hr*.7),(0,hx-.08-hook*.5,hz+hr*.7+beak[1]*.8),beak[2]*.7,(0,0,0))],'horn',beak[0],'#2a1a10',7,4))
    for s in(-1,1):
        z=.12*s;L.append(P(*tubemesh([(s*.17*sz,y-r*.5,-.02,.07*sz),(s*.19*sz,legs*.5,.08+z,.045*sz),(s*.19*sz,.05,-.02+z,.045*sz)],legc,6),'horn'));L.append(cones([((s*.19*sz,.05,z),(s*.19*sz+a,.02,.3*sz+z),.045*sz,(0,.05,0)) for a in(-.14*sz,0,.14*sz)],'horn',legc,'#1a120c',5,2))
        L.append(leaves([blade((s*r*.78,y+.2-.22*t,.25-.5*t),(s*.12,-.25-.2*t,-1),(s,.3,0),(.75+.4*t)*sz*bl*2,.1*sz,(lin(back),lin((wing or [col,back])[i%len(wing or [1,2])])),.1,3,.12) for i,t in enumerate(np.linspace(0,1,9))],'feather'))
    L.append(leaves([blade((0,y+.08,-bl*.75),(a,.15,-1),(0,1,0),.75*sz,.09*sz,(lin(tail),lin(tail)*1.6),.15,3,.1) for a in np.linspace(-.35,.35,7)],'feather'))
    if crest:L.append(leaves([blade((0,hx+hr*.8,hz-.02-.05*i),(0,1.1-.22*i,-.6),(1,0,0),.42*sz+.1,.06,(lin(crest),lin(crest)*1.4),.2,3,.2) for i in range(6)],'feather'))
    return L+eye((hr*.82,hx+.05,hz+.12*sz),.05*sz+.012,(.9,.1,.3),'#e8c01c')
def terror():return bird('#5a4632','#2e2116','#c9b48a',legs=1.25,neck=.9,bl=.75,sz=1.5,beak=('#d8a84a',.95,.3),hook=.3,crest='#a8301a',tail='#241a12')
def flam():return bird('#e07a86','#c2485c','#f2b8b4',legs=1.35,neck=1.15,bl=.5,beak=('#2a2024',.36,.1),hook=.22,tail='#a83248',legc='#d8687a',wing=['#e88a94','#b83a50','#201418'])
def toucan():return bird('#16181c','#0c0d10','#e8b82a',legs=.32,neck=.08,bl=.42,sz=.8,beak=('#e8781a',.85,.19),hook=.12,tail='#101114',legc='#3a5a78',wing=['#1c1f26','#0e1014'])
def parrot(a='#c4281c',b='#1f5fb0',c='#e8b021'):return bird(a,a,a,legs=.28,neck=.1,bl=.42,sz=.78,beak=('#e0d4b8',.26,.13),hook=.2,tail=b,legc='#3a3430',wing=[a,c,b])
def parrot2():return parrot('#2c8a34','#c43a1c','#e0c020')
def dodo():return bird('#8a8f96','#565b64','#d0cdc2',legs=.45,neck=.35,bl=.6,sz=1.15,beak=('#c9b46a',.6,.2),hook=.22,tail='#e8e4d8',legc='#d8a83a',wing=['#a8adb4','#6a6f78'])
def frog(a='#2f7a2a',b='#0f2a10',c='#e0d060'):
    f=lambda p:(lambda q:U(.08,ell(p,(0,.55,-.05),(.55,.42,.72),rot(rx=-.35)),ell(p,(0,.78,.5),(.45,.28,.36)),ell(q,(.27,1.02,.5),.17),tube(q,[(.42,.45,-.4,.24),(.85,.5,.12,.17),(.72,.12,-.42,.1),(.85,.06,.1,.08)],3),tube(q,[(.36,.5,.4,.14),(.55,.3,.62,.1),(.5,.06,.75,.07)],3)))(mir(p))+.012*noise(p,9,2)
    return [K_(f,a,'wet',1700,((-1.2,0,-1.0),(1.2,1.35,1.1)),coat(a,c,'stripe',b,5.),[(lambda p:.018-np.abs(p[1]-.72)-np.maximum(0,.3-p[2])*2,'#0c0a08',.04)],n=8e5)]+eye((.33,1.08,.58),.12,(.85,.25,.45),'#e8901a')+[ball((s*(.85+a),.05,.2),(.06,.04,.08),None,c,'wet',5,6) for s in(-1,1) for a in(-.13,0,.13)]
def frog2():return frog('#1f58b8','#0a1020','#e0a020')
def frog3():return frog('#d8481c','#141014','#f0c030')
def crab(a='#b8401f'):
    f=lambda p:(lambda q:U(.05,ell(p,(0,.55,0),(.85,.34,.6)),tube(q,[(.7,.55,.35,.14),(1.15,.6,.7,.13),(1.1,.7,1.05,.2)],3)))(mir(p))+.02*noise(p,8,2)
    ex=[P(*tubemesh([(s*.65,.5,z,.09),(s*(1.25-.1*abs(z)),.82,z*1.5-.1,.075),(s*(1.7-.15*abs(z)),.02,z*2.0-.15,.03)],a,5),'horn') for s in(-1,1) for z in(.15,-.12,-.38,-.55)];cl_=[((s*1.1,.75,1.1),(s*(1.1-d*.28),.8,1.75),.16,(s*.12*d,.05,0)) for s in(-1,1) for d in(1,-.5)]
    return [K_(f,a,'horn',1100,((-1.5,.1,-.8),(1.5,1.2,1.4)),[(lambda p,n:sm(.1,.8,n[:,1])*.7,'#5a1810'),(lambda p,n:sm(-.1,-.7,n[:,1])*.8,'#e6c090')],n=6e5),cones(cl_,'horn',a,'#2a0e08',7,4)]+ex+[ball((s*.25,1.0,.5),.09,None,'#0a0808','eye',7,9) for s in(-1,1)]+[P(*tubemesh([(s*.22,.75,.45,.045),(s*.25,.97,.5,.035)],a,5),'horn') for s in(-1,1)]
def crab2():return crab('#2f6a8a')
def beetle(a='#1c6a4a',b='#0c2a22'):
    f=lambda p:U(.04,ell(p,(0,.55,-.35),(.62,.48,.85)),ell(p,(0,.5,.55),(.48,.36,.35)),ell(p,(0,.45,.95),(.28,.22,.24)))+.02*(np.abs(p[0])<.03)*(p[2]<.25)
    return [K_(f,a,'wet',1200,((-.9,0,-1.4),(.9,1.3,1.4)),[(lambda p,n:sm(.5,.2,n[:,1])*.8,b),(lambda p,n:sm(.3,.6,np.sin(np.abs(p[0])*22))*(p[2]<.2)*.5,b)],n=5e5),cones([((0,.62,1.05),(0,1.35,1.75),.13,(0,-.25,.2)),((0,.75,.65),(0,1.3,1.2),.1,(0,.15,-.1))],'wet',b,a,7,5)]+[P(*tubemesh([(s*.4,.4,z,.07),(s*.95,.55,z*1.35,.05),(s*1.25,.02,z*1.7,.025)],b,5),'horn') for s in(-1,1) for z in(.55,-.1,-.65)]
def snail():
    sh=lambda p:np.minimum.reduce([torus(p,(0,1.0,-.35),.72-.5*t,.34-.2*t,rot(rz=1.57)) if 0 else rc(p,(.0,1.0+np.cos(a)*r,-.35+np.sin(a)*r),(.0,1.0+np.cos(a+.45)*(r-.045),-.35+np.sin(a+.45)*(r-.045)),.42-.021*k,.4-.021*k) for k,(a,r) in enumerate([(2.2+i*.5,.5-.034*i) for i in range(14)])])+.015*noise(p,8,2)
    bd=lambda p:U(.1,smax(tube(p,[(0,.12,-1.4,.08),(0,.2,-.6,.3),(0,.22,.5,.32),(0,.5,1.05,.26),(0,.85,1.2,.2)],4),-p[1],.02),*[rc([abs(p[0]),p[1],p[2]],(.1,.95,1.25),(.24,1.4,1.45),.06,.04)])+.02*noise(p,9,2)
    return [K_(sh,'#8a5a30','shell',1300,((-.6,-.1,-1.6),(.6,2.2,.8)),[(lambda p,n:sm(.2,.7,np.sin(np.hypot(p[1]-1,p[2]+.35)*18))*.8,'#3a2010'),(lambda p,n:sm(.3,.8,noise(p,3,4))*.5,'#d8a860')],n=6e5),K_(bd,'#8f8a5a','wet',900,((-.6,0,-1.6),(.6,1.6,1.7)),coat('#5a5632','#c9c08e',None),n=5e5)]+[ball((s*.24,1.42,1.46),.07,None,'#100c08','eye',6,8) for s in(-1,1)]
def seaturt():
    f=lambda p:smax(ell(p,(0,.45,0),(.95,.5,1.2)),.28-p[1],.08)-.03*np.maximum(0,np.sin(p[0]*6)*np.sin(p[2]*5))
    g=lambda p:(lambda q:U(.08,ell(p,(0,.35,0),(.8,.2,1.05)),tube(p,[(0,.4,1.0,.2),(0,.55,1.45,.22),(0,.52,1.65,.16)],3),tube(q,[(.7,.32,.75,.2),(1.4,.25,.75,.16),(2.0,.1,.1,.06)],3),tube(q,[(.55,.3,-.95,.16),(.95,.15,-1.45,.08)],2)))(mir(p))
    return [K_(f,'#4a5a30','shell',900,((-1.1,.1,-1.4),(1.1,1.1,1.4)),[(lambda p,n:sm(.1,.0,np.abs(np.sin(p[0]*3)*np.sin(p[2]*2.6)))*.8,'#1c2412'),(lambda p,n:sm(.3,.8,noise(p,3,3))*.5,'#a88a48')],n=5e5),K_(g,'#5a7a6a','skin',1100,((-2.2,0,-1.7),(2.2,.9,1.95)),coat('#26443c','#d8cfa0','net','#16282a',4.),n=6e5)]+eye((.17,.62,1.58),.05,(.9,.1,.4),'#2a2010')
def snake():
    S_=[(np.cos(t)*(1.15-.07*t)*(1 if t<11 else 1),.22+.17*t*.55*(t>2),np.sin(t)*(1.15-.07*t),.2 if t>1 else .06+.14*t) for t in np.linspace(0,11,40)]+[(0,2.1,.3,.17),(0,2.45,.65,.19),(0,2.42,.95,.15)]
    f=lambda p:U(.05,*[rc(p,a[:3],b[:3],a[3],b[3]) for a,b in zip(S_[:-1],S_[1:])],ell(p,(0,2.45,.85),(.24,.14,.34)))
    an=lambda p:np.arctan2(p[2],p[0])
    return [K_(f,'#7a7a2c','wet',2600,((-1.5,0,-1.5),(1.5,2.9,1.5)),[(lambda p,n:sm(.1,.6,np.sin(an(p)*9+p[1]*2))*sm(-.5,.3,n[:,1])*.9,'#3a2412'),(lambda p,n:sm(-.2,-.8,n[:,1])*.7,'#d8cc80')],n=1.4e6),cones([((s*.02,2.38,1.18),(s*.08,2.36,1.5),.018,(0,0,0)) for s in(-1,1)],'wet','#8a1420')]+eye((.17,2.52,.98),.05,(.85,.2,.4),'#e8d01c')
def drag(a='#1f7a8a'):
    b=P(*tubemesh([(0,1.0,.55,.13),(0,1.02,.25,.2),(0,1.0,-.1,.15),(0,.98,-.6,.08),(0,1.05,-1.7,.06),(0,1.1,-2.1,.03)],a,7),'wet');W=[]
    for s in(-1,1):
        for z,l,dz in((.3,1.9,.25),(.02,1.7,-.45)):
            d=np.array((s,.08,dz));d/=np.linalg.norm(d);W.append(slab([(0,-.05),(.6,-.17),(1.5,-.2),(l,-.03),(1.6,.2),(.6,.16)],(0,1.12,z),np.array([d,np.cross((0,1,0),d),(0,1,0)]).T,.012,'#a8c8c8','#5a7a80','wet'))
    return [b,ball((0,1.02,.72),(.17,.15,.13),None,a,'wet',8,10)]+[ball((s*.15,1.05,.74),.12,None,'#3a0c10','eye',8,10) for s in(-1,1)]+W+[P(*tubemesh([(s*.1,.95,z,.03),(s*.4,.55,z+.15,.025),(s*.35,.02,z+.25,.015)],'#14201f',4),'horn') for s in(-1,1) for z in(.35,.15,-.05)]
def scorp():
    f=lambda p:(lambda q:U(.04,ell(p,(0,.4,.35),(.48,.26,.5)),ell(p,(0,.38,-.4),(.42,.24,.6)),tube(p,[(0,.4,-.95,.2),(0,.7,-1.6,.17),(0,1.4,-1.75,.15),(0,1.95,-1.3,.14)],4)+.03*np.sin(p[1]*14+p[2]*9),tube(q,[(.4,.4,.7,.12),(.95,.45,.95,.1),(.85,.5,1.4,.2)],3)))(mir(p))
    return [K_(f,'#2c1c1a','horn',1500,((-1.3,0,-2.1),(1.3,2.3,1.8)),[(lambda p,n:sm(.2,.8,n[:,1])*.6,'#6a3a2a')],n=8e5),cones([((0,2.0,-1.25),(0,1.75,-.7),.13,(0,.35,.1))]+[((s*.85,.5,1.45),(s*(.85-d*.2),.5,2.05),.13,(s*.1*d,0,0)) for s in(-1,1) for d in(1,-.6)],'horn','#3a1c18','#0c0808',6,4)]+[P(*tubemesh([(s*.35,.35,z,.06),(s*.95,.65,z*1.3,.045),(s*1.3,.02,z*1.7,.02)],'#3a2420',5),'horn') for s in(-1,1) for z in(.4,.1,-.2,-.5)]
def gecko(a='#3aa04a',b='#c8401c'):return beast(a,coat('#1f6a30','#e0e0a0','spot',b,6.),by=.42,bl=.75,fr=(.34,.24),rr=(.34,.24),lx=.62,lz=(.55,-.6),ll=.13,lr2=.09,foot=.18,neck=((.45,.9,.22),),head=(.5,1.15),hw=.27,hh=.18,sl=.32,sw=.13,sh=.09,ey=.75,ez=.2,er=.085,tail=((.36,-1.1,.17),(.25,-1.7,.11),(.2,-2.4,.03)),tris=2600,n=8e5,iris='#e8b01c',nails=None)
def iguana():return beast('#6a7a4a',coat('#38482a','#b8b888','band','#22301c',4.),by=.75,bl=1.0,fr=(.42,.4),rr=(.46,.4),lx=.7,lz=(.7,-.8),ll=.2,lr2=.13,foot=.22,neck=((.95,1.2,.3),),head=(1.1,1.55),hw=.26,hh=.24,sl=.42,sw=.15,sh=.13,er=.055,tail=((.65,-1.5,.25),(.4,-2.8,.13),(.3,-4.2,.03)),tris=3800,n=1.2e6,extra=[[cones([((0,y,z),(0,y+.42*k,z-.18),.07,(0,0,0)) for z,y,k in zip(np.linspace(1.4,-2.6,20),np.interp(np.linspace(1.4,-2.6,20),(-2.6,-1.4,-.6,.7,1.4),(.52,.85,1.1,1.12,1.3)),np.linspace(1,.4,20))],'horn','#3a4a24','#c8a048',4,2)]])
MODELS=dict(allo=('Allosaurus',allo,1),carno=('Carnotaurus',carno,1),spino=('Spinosaurus',spino,1),dilo=('Dilophosaurus',dilo,1),cerato=('Ceratosaurus',cerato,1),bary=('Baryonyx',bary,1),alberto=('Snow Tyrant',alberto,1),compy=('Compy',compy,1),galli=('Gallimimus',galli,1),ovi=('Oviraptor',ovi,1),theri=('Therizinosaurus',theri,1),pachy=('Pachycephalosaurus',pachy,1),
 para=('Parasaurolophus',para,1),cory=('Corythosaurus',cory,1),igua=('Iguanodon',igua,1),psitta=('Psittacosaurus',psitta,1),stego=('Stegosaurus',stego,1),kentro=('Kentrosaurus',kentro,1),ankylo=('Ankylosaurus',ankylo,1),styra=('Styracosaurus',styra,1),chasmo=('Chasmosaurus',chasmo,1),proto=('Protoceratops',proto,1),
 brach=('Brachiosaurus',brach,1),diplo=('Diplodocus',diplo,1),amarg=('Amargasaurus',amarg,1),plateo=('Plateosaurus',plateo,1),dimet=('Dimetrodon',dimet,1),croc=('Giant Crocodile',croc,1),ptera=('Pteranodon',ptera,1),quetz=('Quetzalcoatlus',quetz,1),
 mammoth=('Mammoth',mammoth,1),rhino=('Woolly Rhino',rhino,1),sabre=('Sabertooth',cat_,1),panther=('Black Panther',panther,1),boar=('Wild Boar',boar,1),elk=('Giant Elk',elk,1),sloth=('Giant Sloth',sloth,1),capy=('Capybara',capy,1),terror=('Terror Bird',terror,1),flam=('Flamingo',flam,1),toucan=('Toucan',toucan,1),parrot=('Red Parrot',parrot,1),parrot2=('Green Parrot',parrot2,1),dodo=('Dodo',dodo,1),
 frog=('Tree Frog',frog,1),frog2=('Blue Frog',frog2,1),frog3=('Fire Frog',frog3,1),crab=('Red Crab',crab,1),crab2=('Blue Crab',crab2,1),beetle=('Horned Beetle',beetle,1),snail=('Giant Snail',snail,1),seaturt=('Sea Turtle',seaturt,1),snake=('Python',snake,1),drag=('Giant Dragonfly',drag,1),scorp=('Scorpion',scorp,1),gecko=('Gecko',gecko,1),iguana=('Iguana',iguana,1))
