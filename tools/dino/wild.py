"""Dino Island, the darker and wilder look. MODELS = {id: (name, function, metres high in the game)}"""
import numpy as np
from sculpt import *
def leg(s,H,K,A,F,r,toes=3,spread=.36,tl=.95,cl_=.3,k=.16):
    """a dinosaur's hind leg: hip, knee, ankle, foot; side s"""
    X=lambda v:(v[0]*s,v[1],v[2])
    def f(p):
        th=U(.35,tube(p,[X(H)+(r*1.0,),tuple((np.array(X(H))*.45+np.array(X(K))*.55))+(r*.82,),X(K)+(r*.5,)],4,.1),ell(p,tuple(np.array(X(H))*.6+np.array(X(K))*.4+np.array((0,0,-r*.12))),(r*.72,r*1.05,r*.95)))
        sh=U(.2,tube(p,[X(K)+(r*.48,),tuple(np.array(X(K))*.6+np.array(X(A))*.4+np.array((0,0,-r*.16)))+(r*.43,),X(A)+(r*.25,)],3,.06))
        mt=tube(p,[X(A)+(r*.25,),X(F)+(r*.27,)],3,.04);d=U(k,th,sh,mt)
        for i in range(toes):a=i-(toes-1)/2;d=smin(d,tube(p,[(F[0]*s,F[1],F[2],r*.24),(F[0]*s+a*spread*.7,r*.24,F[2]+tl*.5,r*.2),(F[0]*s+a*spread*1.15,r*.15,F[2]+tl-abs(a)*.12,r*.13)],3,.04),.1)
        return d
    C=[((F[0]*s+(i-(toes-1)/2)*spread*1.13,r*.2,F[2]+tl-.06-abs(i-(toes-1)/2)*.12),(F[0]*s+(i-(toes-1)/2)*spread*1.28,.02,F[2]+tl+cl_-abs(i-(toes-1)/2)*.12),r*.13,(0,.14*cl_*2,0)) for i in range(toes)]
    return f,C
HORN,DARKH='#b9a67c','#2a2119'

def trex():
    lf,lc=leg(1,(.72,3.3,-.15),(1.05,2.25,.75),(1.12,1.2,-.05),(1.08,.34,.45),.9);rf,rc_=leg(-1,(.72,3.3,-.15),(1.02,2.1,.25),(1.06,1.25,-.95),(1.04,.34,-.75),.9)
    J=rot(rx=.30)
    def f(p):
        q=mir(p);w=[p[0]*1.32,p[1],p[2]]
        body=tube(w,[(0,3.45,-1.5,.92),(0,3.55,-.3,1.16),(0,3.38,.9,1.22),(0,3.62,1.95,.98),(0,4.3,2.75,.72),(0,4.95,3.2,.66),(0,5.25,3.7,.6)],5,.25)/1.05
        tail=tube(w,[(0,3.45,-1.3,.95),(0,3.42,-2.7,.62),(0,3.5,-4.2,.36),(0,3.85,-5.7,.17),(0,4.35,-6.8,.05)],5,.12)/1.05
        sk=U(.22,box(p,(0,5.42,4.0),(.62,.5,.62),.3),tapbox(p,(0,5.42,4.1),(0,5.27,6.15),(.52,.5),(.34,.36),.16),ell(p,(0,5.3,6.08),(.33,.34,.3)))
        sk=U(.12,sk,tube(q,[(.42,5.8,4.0,.15),(.5,5.86,4.42,.15),(.36,5.72,4.95,.1),(.2,5.62,5.7,.09)],3,.05),ell(q,(.52,5.05,4.05),(.24,.45,.42)))
        sk=smax(sk,-ell(q,(.66,5.5,4.62),(.24,.2,.3)),.12);sk=smax(sk,-ell(q,(.62,5.3,5.05),(.16,.13,.26)),.12)
        jw=U(.18,tapbox(p,(0,4.72,3.85),(0,4.12,5.62),(.5,.3),(.26,.15),.13),ell(q,(.45,4.78,3.95),(.2,.4,.42)))
        d=U(.34,body,tail);d=smin(d,smin(sk,jw,.07),.24);d=smin(d,smin(lf(p),rf(p),0),.26)
        arm=U(.07,tube(q,[(.82,3.35,1.95,.27),(1.05,2.92,1.95,.18),(1.02,2.82,2.42,.12)],3,.05),*[tube(q,[(1.02,2.82,2.4,.09),(1.02+a,2.68,2.66,.055)],1) for a in(-.09,.09)])
        d=smin(d,arm,.12);d=np.minimum(d,lids(q,(.52,5.5,4.6),.165,(.8,.12,.6),(.28,.5),.42))
        rib=.035*np.sin(p[2]*7+p[1]*1.5)*sm(.2,.9,np.abs(p[0]))*sm(2.2,1.2,np.abs(p[2]-.5))*sm(4.4,3.6,p[1])
        fold=.03*np.sin((p[2]*.7+p[1])*9)*sm(2.3,2.9,p[2])*sm(3.9,3.3,p[2])+.02*np.sin(p[2]*8)*sm(-1.2,-2.4,p[2]);return d+rib+fold+.018*noise(p,4,2)
    M=lambda p:-tapbox(p,(0,4.98,3.9),(0,4.72,6.2),(.43,.4),(.24,.42),.1)
    top=lambda p:p[1]-(3.5+np.clip(p[2]-1.3,0,2.3)*.86+np.clip(-p[2]-3,0,5)*.2)
    st=lambda p,n:sm(.1,.75,np.sin(p[2]*3.3+np.sin(p[1]*2.2)*.9+np.abs(p[0])*1.1)+.35*noise(p,1.8,5))*sm(-.55,.35,top(p))*.85*sm(4.6,3.6,p[2])
    L=[K_(f,'#56603a','skin',13000,((-1.8,-.03,-7),(1.8,6.3,6.4)),[(lambda p,n:sm(.0,.95,top(p)+n[:,1]*.25)*.85,'#262c1d'),(lambda p,n:sm(-.35,-1.0,top(p)+n[:,1]*.45)*sm(1.35,.7,np.abs(p[0]))*sm(1.5,2.2,p[1])*.9,'#a2946a'),(st,'#14160f'),
        (lambda p,n:sm(5.05,4.4,p[1])*sm(3.6,4.4,p[2])*.75,'#a2946a'),(lambda p,n:sm(.45,.05,np.abs(np.abs(p[0])-.45)+np.abs(p[1]-5.78)*.8)*sm(3.6,4.1,p[2])*.8,'#5e2410'),(lambda p,n:sm(1.4,.2,p[1])*.55,'#23251a')],[(M,'#4a1218',.07,'wet')],n=3.4e6)]
    R=np.random.RandomState(2);T=[]
    for s in(-1,1):
        for i in range(12):
            t=i/11;z=4.45+t*1.78;x=.47-.18*t;h=(.13+.15*np.sin(t*2.6+.35))*R.uniform(.75,1.2);T.append(((s*x,5.05-.07*t,z),(s*x*.97,5.05-h-.07*t,z-.05),.058,(0,0,.05)))
        for i in range(10):
            t=i/9;z=4.35+t*1.2;y=4.78-.36*t;x=.41-.17*t;h=(.12+.1*np.sin(t*3))*R.uniform(.75,1.2);T.append(((s*x,y,z),(s*x,y+h,z-.04),.048,(0,0,.04)))
    for x in(-.17,-.06,.06,.17):T.append(((x,4.98,6.26),(x*.95,4.82,6.24),.05,(0,0,.03)));T.append(((x,4.38,5.6),(x,4.52,5.62),.042,(0,0,.03)))
    L.append(cones(T,'horn','#d8c9a0','#efe6cb',6,2));L.append(cones(lc+rc_,'horn','#3a2e22','#15100b',7,3))
    L.append(cones([((s*(1.02+a),2.68,2.66),(s*(1.02+a),2.5,2.76),.05,(0,0,.04)) for s in(-1,1) for a in(-.09,.09)],'horn','#2a2119'))
    sp=spline([(0,5.88,3.75,.12),(0,5.55,3.15,.17),(0,4.95,2.5,.2),(0,4.55,1.7,.22),(0,4.6,.7,.24),(0,4.68,-.4,.25),(0,4.32,-1.6,.23),(0,4.02,-2.8,.2),(0,3.85,-4.1,.15),(0,4.0,-5.5,.1),(0,4.35,-6.5,.06)],4)
    L.append(cones([((0,a[1]-.1,a[2]),(0,a[1]+a[3]*1.15,a[2]-a[3]*.75),a[3]*.55,(0,.03,-.02)) for a in sp],'horn','#2b2a1d','#6b5c3d',6,2))
    tong=K_(lambda p:U(.1,tube(p,[(0,4.62,4.2,.24),(0,4.55,4.9,.21),(0,4.42,5.4,.12)],3)),'#7d2a30','wet',240,((-.4,4.2,3.9),(.4,5,5.7)),n=3e5)
    nos=[ball((s*.2,5.42,6.22),(.05,.045,.08),None,'#0d0c08','skin',5,8) for s in(-1,1)]
    return L+[tong]+nos+eye((.52,5.5,4.6),.15,(.8,.12,.6))

def longneck():
    def f(p):
        q=mir(p);w=[p[0]*1.08,p[1],p[2]]
        body=U(.7,ell(p,(0,4.0,.9),(1.4,1.45,1.35)),ell(p,(0,3.5,-.7),(1.45,1.35,1.6)))
        neck=tube(w,[(0,4.3,1.3,1.12),(0,5.7,2.5,.78),(0,7.7,3.35,.54),(0,9.6,3.85,.4),(0,10.65,4.15,.36)],6,.15);tail=tube(p,[(0,3.6,-1.7,1.05),(0,2.9,-3.3,.66),(0,2.35,-5.1,.36),(0,2.3,-6.9,.17),(0,2.7,-8.4,.05)],6,.12)
        hd=U(.14,box(p,(0,10.85,4.45),(.36,.3,.42),.2),tapbox(p,(0,10.72,4.5),(0,10.5,5.42),(.33,.27),(.28,.17),.12),ell(p,(0,11.1,4.62),(.19,.17,.36)),ell(q,(.27,11.02,4.55),(.1,.07,.24)));hd=smax(hd,-ell(q,(.37,10.92,4.72),(.12,.1,.14)),.07)
        lg=lambda s,x,z,y,dz:U(.2,tube(p,[(s*x*.85,y,z,.86),(s*x,y*.6,z+dz*.3,.56),(s*x*1.02,y*.28,z+dz*.7,.42),(s*x*1.02,.35,z+dz,.47)],4,.08),ell(p,(s*x*1.02,.18,z+dz+.12),(.55,.24,.58)))
        L=np.minimum.reduce([lg(1,1.05,1.35,3.6,.5),lg(-1,1.05,1.35,3.6,-.25),lg(1,1.05,-1.25,3.1,-.45),lg(-1,1.05,-1.25,3.1,.35)]);d=U(.4,smin(body,neck,.6),tail,L);d=smin(d,hd,.14);d=smax(d,-p[1],.02)
        d=np.minimum(d,lids(q,(.33,10.9,4.7),.085,(.9,.05,.35),(.35,.6),.2))
        return d+.03*np.sin(p[1]*9+np.sin(p[0]*3+p[2]*2))*sm(2.6,1.6,p[1])+.022*np.sin((p[1]*.8+p[2]*.6)*8)*sm(4.6,5.6,p[1])*sm(10.4,9.6,p[1])+.025*noise(p,3,3)
    def top(p):return p[1]-np.where(p[2]>1.2,4.15+(p[2]-1.2)*2.15,3.55+np.clip(-p[2]-1.4,0,9)*-.24)
    band=lambda p,n:sm(.2,.8,np.sin(p[1]*2.7+np.sin(p[0]*2)*.6)+.3*noise(p,2,4))*sm(4.9,6.2,p[1])*.75
    mouth=lambda p:.028-np.abs(p[1]-(10.53+.02*p[2]-.1))-np.maximum(0,4.75-p[2])*2
    L=[K_(f,'#5a6568','skin',12000,((-2,0,-8.6),(2,11.5,5.6)),[(lambda p,n:sm(-.2,.9,top(p)+n[:,1]*.5)*.85,'#262e33'),(lambda p,n:sm(.0,-1.2,top(p)-n[:,2]*.3*(p[1]>4)+n[:,1]*.6)*sm(1.4,.6,np.abs(p[0]))*sm(1.7,2.5,p[1])*.8,'#9b8d72'),(band,'#20272b'),(lambda p,n:sm(.3,.8,noise(p,1.4,9))*sm(2.2,3.2,p[1])*sm(6,5,p[1])*.55,'#3a3a34'),(lambda p,n:sm(10.95,11.2,p[1])*.8,'#4f2413'),(lambda p,n:sm(1.2,.1,p[1])*.55,'#2d2a23')],[(mouth,'#15100e',.05)],n=6e6)]
    sp=spline([(0,11.05,4.2,.05),(0,10.0,3.65,.1),(0,8.0,2.95,.14),(0,6.3,2.15,.19),(0,5.55,1.2,.22),(0,5.2,.2,.22),(0,4.8,-1.0,.21),(0,4.2,-2.4,.18),(0,3.35,-4.0,.14),(0,2.72,-5.6,.1),(0,2.6,-7.4,.05)],5)
    L.append(cones([((0,a[1]-.12,a[2]),(0,a[1]+a[3]*1.3,a[2]-a[3]*.9),a[3]*.5,(0,.03,0)) for a in sp],'horn','#23282a','#7c6a4a',5,2))
    nl=[];
    for s,z in((1,1.85),(-1,1.1),(1,-1.7),(-1,-.9)):nl+=[ball((s*1.07+a*.27,.14,z+.62-abs(a)*.16),(.13,.15,.13),None,'#a2937a','horn',6,8) for a in(-1,0,1)]
    return L+nl+eye((.33,10.9,4.7),.078,(.9,.05,.35),'#b8792a','#4a1c0a')+[ball((s*.13,11.05,4.98),(.05,.04,.06),None,'#0c0b0a','skin',5,8) for s in(-1,1)]

def trike():
    H=rot(rx=-.55);FC=np.array((0,3.25,1.25))
    def fr(p):
        q=loc(p,FC,H);a=np.arctan2(q[0],q[1]);r=np.hypot(q[0],q[1]*1.05);R=1.75*(1+.045*np.cos(a*11)*(np.cos(a)>-.4));return q,a,r,R
    def frill(p):
        q,a,r,R=fr(p);d=r-R;w=np.abs(q[2]+.14*r*r*.55)-(.14-.035*r)-.03*np.cos(a*11)*cl(r/1.7);return np.sqrt(np.maximum(d+.07,0)**2+np.maximum(w+.0,0)**2)+np.minimum(np.maximum(d+.07,w),0)-.07
    def f(p):
        q=mir(p);body=U(.55,ell(p,(0,2.35,-1.0),(1.3,1.35,1.75)),ell(p,(0,2.15,.5),(1.08,1.12,1.15)));tail=tube(p,[(0,2.3,-2.3,.85),(0,1.75,-3.5,.48),(0,1.3,-4.6,.24),(0,1.2,-5.5,.07)],4,.15)
        hd=U(.2,tapbox(p,(0,2.45,1.5),(0,1.98,3.3),(.72,.7),(.3,.42),.2),ell(q,(.72,1.85,2.0),(.3,.36,.42)),tube(q,[(.42,2.95,2.0,.26),(.45,3.1,2.35,.27)],2));hd=smax(hd,-ell(q,(.64,2.5,2.72),(.17,.17,.22)),.08)
        lg=lambda s,x,z,y,dz:U(.18,tube(p,[(s*x*.8,y,z,.72),(s*x*1.05,y*.55,z+dz*.2+.12,.5),(s*x,y*.25,z+dz*.8,.34),(s*x,.3,z+dz,.38)],4,.08),ell(p,(s*x,.16,z+dz+.12),(.45,.2,.5)))
        L=np.minimum.reduce([lg(1,.95,.7,1.9,.35),lg(-1,.95,.7,1.9,-.2),lg(1,.98,-1.6,2.2,-.35),lg(-1,.98,-1.6,2.2,.3)]);d=U(.32,body,tail,L);d=smin(d,smin(hd,frill(p),.16),.22);d=smax(d,-p[1],.02)
        d=np.minimum(d,lids(q,(.57,2.52,2.7),.1,(.92,.08,.36),(.25,.5),.35));return d+.03*np.sin(p[2]*7+p[1]*2)*sm(.3,1,np.abs(p[0]))*sm(.6,-.2,p[2])*sm(1.2,2,p[1])+.03*noise(p,4,3)+.02*np.sin(p[1]*13)*sm(1.4,.8,p[1])
    fz=lambda p:(lambda q,a,r,R:(q[2]+.16*r*r*.55)>-.02)(*fr(p))
    def ray(p,n):q,a,r,R=fr(p);return fz(p)*sm(.55,.9,r)*sm(1.68,1.45,r)*sm(.1,.7,np.cos(a*5.5+3.1416)+.25*noise(p,5,3))*.95
    def ring(p,n):q,a,r,R=fr(p);return fz(p)*sm(.6,1.1,r)*sm(1.85,1.6,r)*.8*(p[1]>2.3)
    def eyes_(p,n):q,a,r,R=fr(p);return fz(p)*np.maximum(sm(.36,.24,np.hypot(np.abs(q[0])-.78,q[1]-.72)),0)
    top=lambda p:p[1]-(2.55+np.clip(-p[2]-2,0,9)*-.45)
    L=[K_(f,'#6f5640','skin',13000,((-2.1,0,-5.7),(2.1,5.2,3.6)),[(lambda p,n:sm(-.1,1.0,top(p)+n[:,1]*.35)*.85*(~fz(p)),'#2a211b'),(lambda p,n:sm(-.2,-1.1,top(p)+n[:,1]*.5)*sm(1.3,.7,np.abs(p[0]))*.75,'#a58d68'),(lambda p,n:sm(.2,.7,np.sin(p[2]*3.6+np.abs(p[0]))+.4*noise(p,2,8))*sm(.1,.8,top(p))*sm(.4,-.2,p[2])*.8,'#17120f'),(ring,'#84480f'),(ray,'#4b120f'),(eyes_,'#120b0a'),(lambda p,n:sm(1,.1,p[1])*.5,'#2c241d')],n=4e6)]
    bk=K_(lambda p:U(.12,tapbox(p,(0,2.08,2.95),(0,1.86,3.75),(.3,.4),(.09,.2),.08),tube(p,[(0,2.05,3.55,.16),(0,1.7,3.84,.07)],2))+.012*noise(p,9,2),'#3a3027','horn',700,((-.5,1.4,2.7),(.5,2.7,4)),[(lambda p,n:sm(3.3,3.9,p[2])*.8,'#8b7a5c')],n=6e5)
    hn=[((s*.45,3.0,2.25),(s*.92,3.95,4.35),.25,(s*.1,-.75,.25)) for s in(-1,1)]+[((0,2.35,3.1),(0,2.95,3.62),.2,(0,-.05,.1))]
    ep=[]
    for i in range(-5,6):
        a=i*.44;c=H@np.array([np.sin(a)*1.72,np.cos(a)*1.62,-.27])+FC;e=H@np.array([np.sin(a)*2.02,np.cos(a)*1.92,-.36])+FC
        if c[1]>1.9:ep.append((c,e,.15,(0,0,0)))
    R=np.random.RandomState(4);os=[]
    for i in range(34):
        z=R.uniform(-2.6,.3);x=R.uniform(-.85,.85);y=2.35+1.36*np.sqrt(max(0,1-(x/1.32)**2-((z+1)/1.8)**2)) if abs(z+1)<1.7 else 0
        if y>2.9:os.append(((x,y-.07,z),(x*1.05,y+R.uniform(.1,.2),z-.08),R.uniform(.07,.13),(0,0,0)))
    nl=[]
    for s,z,x in((1,1.05,.95),(-1,.5,.95),(1,-1.95,.98),(-1,-1.3,.98)):nl+=[ball((s*x+a*.22,.12,z+.55-abs(a)*.13),(.11,.13,.11),None,'#8f8068','horn',6,8) for a in(-1,0,1)]
    return L+[bk,cones(hn,'horn','#6a5a45','#e2d3ac',10,8),cones(ep,'horn','#5a4a38','#b7a37c',6,2),cones(os,'horn','#30271f','#57483a',6,2)]+nl+eye((.57,2.52,2.7),.095,(.92,.08,.36),'#c47a1e','#4b1a08')

def runner():
    """the pack hunter: small, quick, feathers"""
    lf,lc=leg(1,(.3,1.72,-.1),(.42,1.2,.5),(.44,.72,-.05),(.44,.2,.42),.4,3,.17,.42,.17,.08);rf,rc_=leg(-1,(.3,1.72,-.1),(.42,1.25,.12),(.44,.95,-.62),(.44,.42,-.95),.4,3,.17,.36,.17,.08)
    def f(p):
        q=mir(p);w=[p[0]*1.2,p[1],p[2]];body=tube(w,[(0,1.82,-.75,.33),(0,1.86,-.1,.46),(0,1.84,.5,.46),(0,2.05,1.0,.3),(0,2.45,1.32,.21),(0,2.78,1.5,.2)],5,.1)/1.05;tail=tube(w,[(0,1.82,-.7,.34),(0,1.86,-1.6,.17),(0,1.98,-2.7,.09),(0,2.15,-3.6,.04)],4,.05)/1.05
        hd=U(.08,box(p,(0,2.88,1.62),(.2,.18,.25),.12),tapbox(p,(0,2.86,1.7),(0,2.76,2.48),(.17,.15),(.085,.09),.06),tube(q,[(.13,3.03,1.6,.05),(.15,3.03,1.82,.05),(.09,2.95,2.1,.03)],2));hd=smax(hd,-ell(q,(.2,2.92,1.86),(.07,.07,.1)),.04)
        jw=tapbox(p,(0,2.68,1.6),(0,2.5,2.34),(.15,.1),(.07,.05),.045);d=U(.18,body,tail);d=smin(d,smin(hd,jw,.03),.1);d=smin(d,np.minimum(lf(p),rf(p)),.12)
        arm=U(.04,tube(q,[(.32,1.85,.85,.12),(.52,1.55,.75,.085),(.55,1.6,1.15,.06)],3,.02),*[tube(q,[(.55,1.6,1.12,.045),(.55+a,1.56,1.34,.028)],1) for a in(-.06,0,.06)]);d=smin(d,arm,.06);d=np.minimum(d,lids(q,(.165,2.92,1.86),.062,(.85,.08,.5),(.25,.5),.42));return d+.008*noise(p,9,2)
    M=lambda p:-tapbox(p,(0,2.73,1.66),(0,2.63,2.55),(.13,.09),(.06,.12),.03)
    st=lambda p,n:sm(.2,.8,np.sin(p[2]*7+np.abs(p[0])*3)+.3*noise(p,4,3))*sm(1.75,2.05,p[1])*sm(.9,.5,p[2])*.9
    L=[K_(f,'#3d4744','skin',7000,((-.8,-.02,-3.7),(.8,3.2,2.6)),[(lambda p,n:sm(1.7,2.15,p[1]+n[:,1]*.15)*sm(1.6,1,p[2])*.85,'#1c2526'),(lambda p,n:sm(1.8,1.4,p[1]-np.clip(p[2]-.6,0,2)*.75+n[:,1]*.25)*sm(-1.5,0,p[2])*sm(1.1,1.4,p[1])*.8,'#b08a55'),(st,'#0d1213'),(lambda p,n:sm(2.9,3.02,p[1])*.9,'#5c130d'),(lambda p,n:sm(1.0,.3,p[1])*.7,'#22241f')],[(M,'#5a171c',.035,'wet')],n=2.6e6)]
    T=[]
    for s in(-1,1):
        T+=[((s*(.155-.07*i/9),2.745-.01*i/9,1.84+i*.064),(s*(.15-.07*i/9),2.745-.075-.02*np.sin(i),1.825+i*.064),.021,(0,0,.02)) for i in range(10)];T+=[((s*(.13-.06*i/8),2.62-.012*i,1.84+i*.058),(s*(.13-.06*i/8),2.685-.012*i,1.83+i*.058),.017,(0,0,.01)) for i in range(9)]
    L+=[cones(T,'horn','#ddd0ac','#f0e8d0',5,2),cones([(a,b,r,c) for a,b,r,c in lc+rc_]+[((s*.36,.3+(.22 if s<0 else 0),(.55 if s>0 else -.8)),(s*.34,.33+(.22 if s<0 else 0),(.82 if s>0 else -.53)),.06,(0,.3,0)) for s in(-1,1)]+[((s*(.55+a),1.56,1.34),(s*(.55+a),1.45,1.45),.03,(0,0,.05)) for s in(-1,1) for a in(-.06,0,.06)],'horn','#1c1814','#4a4034',6,3)]
    FE=[];d1,d2,rd=lin('#0f1b1d'),lin('#1f4a4c'),lin('#7c1810');R=np.random.RandomState(6)
    for i in range(13):t=i/12;FE.append(blade((0,3.02-.42*t,1.5-.42*t),(R.uniform(-.25,.25),.75-.5*t,-.8),(0,1,.3),.52-.12*t,.05,(rd*.6,rd),.25,3,.2))
    for s in(-1,1):
        for i in range(12):t=i/11;b=(s*(.55-.02*t),1.6-.03*(1-t),1.12-.42*t);FE.append(blade(b,(s*(.55+.2*t),-.35+.12*t,-.85),(s*.6,.8,0),.62+.18*np.sin(t*3),.075,(d1,d2 if i%3 else rd),.12,3,.15))
        for i in range(10):t=i/9;b=(s*(.38+.14*t),1.92-.2*t,.8-.03*t);FE.append(blade(b,(s*.7,-.25,-.8),(s*.7,.7,0),.36,.075,(d2*.6,d2),.2,2,.2))
        for i in range(11):t=i/10;b=(0,1.93+.2*t,-2.35-1.25*t);FE.append(blade(b,(s*(.75-.55*t),.12,-.75),(0,1,0),.5+.2*np.sin(t*3),.07,(d1,rd if i%3==1 else d2),.1,3,.12))
    for i in range(210):
        t=i/209;z=1.25-2.7*t;g=R.uniform(-1.25,1.25);cy=np.interp(z,(-1.5,-.7,0,.5,1.0,1.3),(1.85,1.83,1.86,1.85,2.06,2.42));cr=np.interp(z,(-1.5,-.7,0,.5,1.0,1.3),(.23,.39,.53,.52,.34,.24));u=np.array((np.sin(g)/1.2,np.cos(g),0));FE.append(blade((u[0]*cr,cy+u[1]*cr*.97,z),(u[0]*.35,.12+u[1]*.12+(.5 if z>.9 else 0),-1),u,.3,.07,(d1*.8,(d1 if R.rand()<.6 else d2)*R.uniform(.7,1.2)),.1,2,.12))
    return L+[leaves(FE,'feather')]+eye((.165,2.92,1.86),.055,(.85,.08,.5),'#e2b21c','#6a2a06')

def turtle():
    """an old armoured giant with a garden on its back"""
    SE=[];ro=[(0,z,.0) for z in(1.75,.6,-.65,-1.85)]
    for z in(1.75,.6,-.65,-1.85):SE.append((0,z))
    for z in(2.0,1.15,0,-1.25,-2.3):SE+=[(1.35,z),(-1.35,z)]
    for z in(1.6,.55,-.6,-1.75):SE+=[(2.35,z),(-2.35,z)]
    SE+=[(.7,2.7),(-.7,2.7),(.7,-2.95),(-.7,-2.95)]
    def cel(p):
        d=np.sort(np.stack([np.hypot(p[0]-x,p[2]-z) for x,z in SE]),0);return d[0],d[1]-d[0]
    def shell(p):
        a,b=cel(p);d=ell(p,(0,1.35,-.15),(2.45,1.75,2.85));d=smax(d,1.15-p[1],.15);k=np.clip((p[1]-1.15)*2,0,1);return d-k*(.30*np.clip(1-a/.8,0,1)**.9+.09*np.clip(b*7,0,1)+.022*np.sin(a*22)*np.clip(b*5,0,1))+.045*noise(p,3.2,3,3)
    def skin(p):
        q=mir(p);neck=tube(p,[(0,1.35,1.7,.72),(0,1.55,2.7,.56),(0,1.95,3.3,.52)],4,.15);hd=U(.16,box(p,(0,2.15,3.55),(.52,.42,.55),.26),tapbox(p,(0,2.12,3.7),(0,1.98,4.55),(.45,.36),(.2,.26),.12),tube(q,[(.36,2.5,3.45,.14),(.42,2.5,3.95,.11)],2));hd=smax(hd,-ell(q,(.46,2.3,3.98),(.14,.13,.18)),.07)
        lg=U(.1,tube(q,[(1.4,1.2,1.35,.62),(2.05,.85,1.75,.5),(2.25,.35,1.95,.46)],3,.08),tube(q,[(1.3,1.2,-1.8,.62),(1.9,.8,-2.25,.48),(2.05,.35,-2.4,.46)],3,.08));d=U(.2,neck,hd,lg,ell(p,(0,1.1,-.1),(2.2,.5,2.55)),rc(p,(0,1.05,-2.7),(0,.6,-3.7),.34,.08));d=np.minimum(d,lids(q,(.4,2.3,3.98),.09,(.9,.1,.4),(.25,.45),.3));return smax(d,-p[1],.02)+.03*np.sin((p[1]+p[2]*.5)*10)*sm(1.5,2,p[2])*sm(3.3,2.9,p[2])+.03*noise(p,5,3)
    mouth=lambda p:.025-np.abs(p[1]-(1.95-.05*np.sin(p[2]*5)))-np.maximum(0,3.75-p[2])*2
    ms=lambda p,n:sm(-.1,.35,noise(p,1.5,4,3)+.6*n[:,1]-.38)*sm(1.5,2.1,p[1])*.95
    L=[K_(shell,'#463a2a','shell',11000,((-2.8,1,-3.2),(2.8,3.9,2.9)),[(lambda p,n:sm(.13,.0,cel(p)[1])*.95,'#100d09'),(lambda p,n:sm(.42,.05,cel(p)[0])*.65,'#8a7048'),(lambda p,n:sm(.2,.9,np.sin(cel(p)[0]*22))*.45,'#241c13'),(ms,'#3d5220'),(lambda p,n:sm(1.7,1.1,p[1])*.5,'#1f1811')],n=3e6),K_(skin,'#5d6047','skin',7000,((-2.9,0,-3.9),(2.9,3,4.9)),[(lambda p,n:sm(.1,.8,n[:,1]+.4*noise(p,3,3))*.6,'#2d3122'),(lambda p,n:sm(-.2,-.9,n[:,1])*.6,'#9a8c66'),(lambda p,n:sm(.7,.1,p[1])*.5,'#28261c')],[(mouth,'#100c0a',.04)],n=3.4e6)]
    sk=[]
    for i in range(22):
        a=i*2*np.pi/22+.07;x,z=np.sin(a)*2.42,np.cos(a)*2.82-.15
        if abs(x)<.75 and z>0:continue
        sk.append(((x*.97,1.32,z*.97),(x*1.17,1.3,z*1.15),.2,(0,.1,0)))
    for z in(1.75,.6,-.65,-1.85):sk.append(((0,2.85+.1*(abs(z)<1)-.28*(abs(z)>1.5),z),(0,3.6-.3*(abs(z)>1.5),z-.25),.2,(0,0,-.1)))
    for s in(-1,1):sk+=[((s*.42,2.45,3.3),(s*.95,2.85,2.95),.16,(0,.12,0)),((s*.5,2.15,3.2),(s*.92,2.2,2.95),.11,(0,0,0))]
    R=np.random.RandomState(3)
    cw=[((s*x+a*.24,.18,z+.32),(s*x+a*.28,.02,z+.68),.1,(0,.1,0)) for s in(-1,1) for x,z in((2.25,2.0),(2.05,-2.25)) for a in(-1,0,1)]
    FE=[];g1,g2=lin('#1c3010'),lin('#5d7a24')
    for i in range(330):
        x,z=R.normal(0,1.0),R.normal(-.3,1.2);e=1-(x/2.45)**2-((z+.15)/2.85)**2
        if e<.25:continue
        y=1.35+1.75*np.sqrt(e)+.1;a=R.uniform(0,6.28);FE.append(blade((x,y,z),(np.cos(a)*.6,1,np.sin(a)*.6),(np.sin(a),.2,np.cos(a)),R.uniform(.25,.6),.035,(g1,g2),.35,2,.2))
    return L+[cones(sk,'horn','#3b2f21','#c0a878',7,3),cones(cw,'horn','#2a221a','#6a5a45'),leaves(FE)]+eye((.4,2.3,3.98),.082,(.9,.1,.4),'#b98a22','#3b2106')

def frond(R,base,yaw,L,up,dr,n,W,c1,c2,FE,stem):
    """a feather leaf: a bent rib with single leaflets on both sides"""
    d=np.array((np.sin(yaw),0,np.cos(yaw)));sd=np.array((np.cos(yaw),0,-np.sin(yaw)));at=lambda t:np.array(base)+d*L*t*(1-.12*t)+np.array((0,1.,0))*(up*L*t-dr*L*t*t)
    stem.append([tuple(at(t))+(.055*L/3.5*(1-t)+.012,) for t in np.linspace(0,1,6)])
    for i in range(n):
        t=.1+.9*(i+.5)/n;a=at(t);T=at(min(1,t+.02))-at(t-.02);T/=np.linalg.norm(T);l=W*(np.sin(np.pi*(t*.86+.1))**.7)*R.uniform(.88,1.1);q=R.uniform(.8,1.12)
        for s in(-1,1):FE.append(blade(a,sd*s+T*(.45+.5*t)+np.array((0,.12,0)),(0,1,0),l,l*.085+.02,(c1*q,c2*q),R.uniform(.45,.75),2,.3))
def palm():
    R=np.random.RandomState(1);FE=[];st=[];c1,c2=lin('#16290f'),lin('#4b6a24');dd=lin('#5e4a26')
    def trunk(p):
        d=tube(p,[(0,0,0,.52),(.2,1.5,.05,.34),(.65,3.6,.1,.27),(.95,5.6,.05,.24),(1.0,7.2,0,.27)],8,.02);y=p[1]*3.1+.12*np.arctan2(p[2],p[0]-.7);return U(.18,d-.055*(y%1)**2,ell(p,(0,.05,0),(.75,.3,.75)))*.85+.015*noise(p,7,2)
    for k in range(3):
        for i in range(8-k):a=k*.4+i*2*np.pi/(8-k)+R.uniform(-.13,.13);frond(R,(1.0,7.3+.08*k,0),a,R.uniform(3.2,3.9)-.35*k,.38+.42*k,1.05+.05*k,17,.95,c1,c2,FE,st)
    for i in range(6):frond(R,(1.0,7.1,0),i*1.05+.3,1.9,-.55,.75,9,.5,dd*.5,dd,FE,st)
    rib=[P(*tubemesh(s,'#5d6a2c'),'leaf') for s in st]
    nuts=[ball((1+np.cos(a)*.36,6.95-.1*(i%2),np.sin(a)*.36),(.21,.25,.21),None,'#4a2f1a','bark',8,10) for i,a in enumerate((.4,1.7,2.9,4.1,5.3))]
    return [K_(trunk,'#6a5540','bark',3000,((-.9,0,-.9),(1.5,7.5,.9)),[(lambda p,n:sm(.45,.95,(p[1]*3.1+.12*np.arctan2(p[2],p[0]-.7))%1)*.8,'#2a2018'),(lambda p,n:sm(1.6,.2,p[1]+.5*noise(p,2,3))*.8,'#33401c')],n=2e6),leaves(FE)]+rib+nuts
def tubemesh(S_,col,seg=5):
    V=[];N=[];C=[];pr=None;S_=np.array(S_,float);c=lin(col)
    for k,a in enumerate(S_):
        T=S_[min(k+1,len(S_)-1),:3]-S_[max(k-1,0),:3];B=basis(T,(1,0,0) if abs(T[1])>.95*np.linalg.norm(T) else (0,1,0));g=np.arange(seg)*2*np.pi/seg;n=np.cos(g)[:,None]*B[:,0]+np.sin(g)[:,None]*B[:,1];cur=(a[:3]+n*a[3],n)
        if pr:
            for j in range(seg):
                i=(j+1)%seg
                for G,x in((pr,j),(pr,i),(cur,i),(pr,j),(cur,i),(cur,j)):V.append(G[0][x]);N.append(G[1][x]);C.append(c)
        pr=cur
    return V,N,C
def fern():
    R=np.random.RandomState(9);FE=[];st=[];c1,c2=lin('#1a3310'),lin('#55752a')
    for i in range(13):frond(R,(0,.1,0),i*.483*5+R.uniform(-.2,.2),R.uniform(1.7,2.5),R.uniform(1.0,1.5),R.uniform(.8,1.1),13,.55,c1,c2,FE,st)
    return [leaves(FE)]+[P(*tubemesh(s,'#4a4a20',4),'leaf') for s in st]
def rock():
    def f(p):
        d=np.minimum(ell(p,(0,.7,0),(1.5,1.05,1.2)),ell(p,(1.3,.35,.6),(.8,.6,.7)));
        R=np.random.RandomState(3)
        for i in range(16):v=R.normal(size=3);v[1]=abs(v[1])*.8;v/=np.linalg.norm(v);d=smax(d,(p[0]-.35)*v[0]+(p[1]-.5)*v[1]+p[2]*v[2]-R.uniform(.72,1.15),.05)
        return d+.05*noise(p,5,4)+.05*np.abs(noise(p,2,3))
    return [K_(f,'#4b4a47','rock',1400,((-2,-.1,-1.7),(2.4,2.1,1.7)),[(lambda p,n:sm(.35,.85,n[:,1]+.35*noise(p,2,6))*.9,'#36491d'),(lambda p,n:sm(.4,0,p[1])*.6,'#1c1b18')],n=6e5)]

def jungle():
    R=np.random.RandomState(5);B=[(0,11.2,0,2.7,1.5),(3.0,9.3,.8,2.1,1.1),(-3.1,9.7,.4,2.3,1.15),(.6,8.9,3.0,2.0,1.0),(-.5,9.6,-3.0,2.3,1.15)]
    def wood(p):
        core=tube(p,[(0,0,0,1.0),(.2,3,.05,.72),(-.05,6,0,.62),(0,9.8,0,.42)],4,.15);d=core
        for i in range(7):t=.2+i*.9+.2*np.sin(i*3);w=.3+.08*np.sin(i*5);d=smin(d,tube(p,[(np.cos(t)*.35,3.6+np.sin(i*2),np.sin(t)*.35,w*.7),(np.cos(t)*.95,1.6,np.sin(t)*.95,w*.72),(np.cos(t+.12)*1.9,.42,np.sin(t+.12)*1.9,w*.6),(np.cos(t+.3)*3.2,-.05,np.sin(t+.3)*3.2,w*.35)],4,.05),.28)
        for i in range(4):  # strangler roots winding up
            t0=i*1.57;d=smin(d,tube(p,[(np.cos(t0+y*.35)*(.95-.045*y)+.05,y,np.sin(t0+y*.35)*(.95-.045*y),.13) for y in(0,1.5,3,4.5,6,7.5)],3,.02),.08)
        for b in B[1:]:d=smin(d,tube(p,[(0,5.8,0,.4),(b[0]*.5,7.5,b[2]*.5,.28),(b[0],b[1]-.2,b[2],.17)],4,.05),.25)
        return d+.035*np.sin(np.arctan2(p[2],p[0])*13+np.sin(p[1]*1.3)*2)*sm(9,5,p[1])+.03*noise(p,4,2)
    dens=lambda p:np.minimum.reduce([ell(p,b[:3],(b[3]*.86,b[4]*.8,b[3]*.86)) for b in B])+.28*noise(p,2.2,6)
    FE=[];NN=[];g=[lin(x) for x in('#122409','#24401a','#3f5f1e','#6b7d2a')]
    for b in B:
        n=430 if b is B[0] else 300
        for i in range(n):
            y=1-1.5*(i+.5)/n;a=i*2.39996;t=np.sqrt(max(0,1-y*y));u=np.array((np.cos(a)*t,y,np.sin(a)*t));k=.86+.22*R.rand();c=np.array(b[:3])+u*np.array((b[3],b[4],b[3]))*k;d=u+R.normal(0,.5,3);d[1]-=.15;h=cl(.5+.5*y+R.uniform(-.25,.25));j=h*2.99;q=g[int(j)]*(1-j%1)+g[min(3,int(j)+1)]*(j%1);L=R.uniform(.5,.85);v,nn,cc=blade(c,d,(0,1,.01),L,L*.24,(q*.75,q),.4,2,.25);m=u*np.array((1/b[3],1/b[4],1/b[3]));m/=np.linalg.norm(m);FE.append((v,[m*.8+x*.35 for x in nn],cc))
    V=[]
    for i in range(16):b=B[i%5];a=R.uniform(0,6.28);r=b[3]*R.uniform(.55,.95);x,z=b[0]+np.cos(a)*r,b[2]+np.sin(a)*r;y=b[1]-b[4]*.25;e=y-R.uniform(2.2,6.2);w=R.uniform(-.25,.25);V.append(P(*tubemesh([(x,y,z,.045),(x+w,(y*2+e)/3,z,.05),(x+w*.6,(y+2*e)/3,z+w,.045),(x,e,z,.03)],'#2c3516',4),'bark'));FE+=[blade((x+w*.6,y-(y-e)*t,z+w*.5),(np.cos(t*40),-.4,np.sin(t*40)),(0,1,0),.32,.08,(g[1],g[2]),.3,2,.2) for t in np.arange(.25,1,.4/(y-e))]
    for i in range(70):a=R.uniform(0,6.28);r=R.uniform(.9,2.1);FE.append(blade((np.cos(a)*r,.55/r,np.sin(a)*r),(np.cos(a)*.6,1,np.sin(a)*.6),(np.sin(a),.1,np.cos(a)),R.uniform(.3,.7),.05,(g[1],g[3]),.5,2,.2))
    return [K_(wood,'#584636','bark',8000,((-3.5,0,-3.5),(3.6,11,3.5)),[(lambda p,n:sm(-.1,.5,noise(p,1.4,2)+n[:,1]*.5-.02*p[1])*sm(7,1,p[1])*.85,'#33451a'),(lambda p,n:sm(.2,.9,-noise(p,2.6,7))*.6,'#251c15'),(lambda p,n:sm(7,9,p[1])*.6,'#1f1a12')],n=5e6),K_(dens,'#0e1a08','leaf',1500,((-5.6,7.6,-5.6),(5.4,13,5.3)),[(lambda p,n:sm(.2,1,n[:,1])*.7,'#22380f')],n=9e5),leaves(FE)]+V

def flower():
    """the plant that bites: traps full of teeth"""
    HE=[((.1,3.3,.35),.0,.5,1.15),((-1.45,2.15,.5),-.75,.35,.72),((1.4,1.75,.35),.8,.45,.62)];o=[];T=[];FE=[];R=np.random.RandomState(2)
    for c,yaw,op,k in HE:
        c=np.array(c);B=rot(rx=-.35,ry=yaw)
        for s in(-1,1):
            Q=B@rot(rx=-s*op)
            def lobe(p,Q=Q,s=s,c=c,k=k):
                q=loc(p,c,Q);z=q[2]/k-.05;x=q[0]/k;y=q[1]/k*s;r2=(x/.92)**2+((z-.85)/.98)**2;h=.36*np.sqrt(np.maximum(0,1-r2))+.02;d=np.maximum(np.abs(y-h)-.05,(np.sqrt(r2)-1)*.8);return (d*.8+.012*np.sin(x*22)*(r2<1))*k
            ins=lambda p,n,Q=Q,s=s:sm(.05,.4,-(n@Q[:,1])*s)
            o.append(K_(lobe,'#3c5a1e','leaf',1300,(tuple(c-2.1*k),tuple(c+2.1*k)),[(ins,'#7a1420'),(lambda p,n,Q=Q,c=c,k=k,ins=ins:ins(p,n)*sm(.5,.15,np.hypot(loc(p,c,Q)[0],loc(p,c,Q)[2]-.75*k)/k)*.8,'#2a060c'),(lambda p,n,ins=ins:(1-ins(p,n))*sm(.1,.7,noise(p,5,3))*.7,'#5a1a18')],n=1.4e6))
            for i in range(15):
                a=-2.05+4.1*i/14;e=np.array((np.sin(a)*.92,.04*s,.9+np.cos(a)*.98))*k;d=np.array((np.sin(a)*.35,-.42*s,.18+np.cos(a)*.3))*k*(1 if i%2 else .72);T.append((c+Q@e,c+Q@(e+d),.055*k,Q@np.array((0,.1*s*k,0))))
        ba=c+B@np.array((0,0,-.05));f0=(c[0]*.12,.1,c[2]*.1);o.append(P(*tubemesh(spline([f0+(.2*k+.06,),(c[0]*.75,c[1]*.4,c[2]*.2-.25,.15*k+.04),(ba[0]*1.02,ba[1]-.35,ba[2]-.35,.13*k+.03),tuple(ba)+(.17*k,)],4),'#3a5222',8),'leaf'))
    c1,c2=lin('#16260c'),lin('#48651f')
    for i in range(11):a=i*2.4;FE.append(blade((np.sin(a)*.15,.12,np.cos(a)*.15),(np.sin(a),.55+.4*(i%3)/2,np.cos(a)),(0,1,0),R.uniform(1.7,2.6),.36,(c1,c2 if i%3 else lin('#5a3a1c')),.75,6,.35))
    for i in range(40):a=R.uniform(0,6.28);r=R.uniform(.1,.8);FE.append(blade((np.sin(a)*r,0,np.cos(a)*r),(np.sin(a)*.6,1,np.cos(a)*.6),(np.sin(a),.2,np.cos(a)),R.uniform(.4,.9),.04,(c1,c2),.5,3,.2))
    return o+[cones(T,'horn','#8a9a4a','#e6d7b2',5,3),leaves(FE)]

def nest():
    R=np.random.RandomState(8);T=[];o=[]
    for i in range(120):
        a=R.uniform(0,6.283);l_=R.rand();r=2.35-.45*l_+R.uniform(-.18,.18);y=.1+.75*l_;l=R.uniform(.5,1.05);t=np.array([-np.sin(a),R.uniform(-.25,.3),np.cos(a)])+np.array([np.cos(a),0,np.sin(a)])*R.uniform(-.4,.4);c=np.array([np.cos(a)*r,y,np.sin(a)*r]);w=R.uniform(.04,.1);m=R.normal(0,.08,3);T.append(P(*tubemesh([tuple(c-t*l)+(w,),tuple(c+m)+(w*.95,),tuple(c+t*l)+(w*.45,)],['#5a4630','#3f3022','#6e5a40','#2e251b'][i%4],5),'bark'))
    bed=K_(lambda p:smax(U(.3,ell(p,(0,.0,0),(2.45,.8,2.45))),-ell(p,(0,1.5,0),(1.75,1.15,1.75)),.25)+.06*noise(p,3,3),'#4a3a28','rock',1800,((-2.7,-.1,-2.7),(2.7,1,2.7)),[(lambda p,n:sm(.1,.6,noise(p,2,4)+.3)*.7,'#241b12')],n=9e5)
    FE=[];g=[lin(x) for x in('#6b5a2c','#4a4a20','#2d3a16','#8a7440')]
    for i in range(260):a=R.uniform(0,6.28);r=np.sqrt(R.rand())*2.0;y=.42+.42*(r/2)**3;FE.append(blade((np.cos(a)*r,y,np.sin(a)*r),(R.normal(),R.uniform(.05,.5),R.normal()),(0,1,0),R.uniform(.35,.8),.03,(g[i%4]*.6,g[i%4]),.4,2,.2))
    E=[((-.85,.98,.25),rot(rx=.35,rz=.5)),((.9,.95,.35),rot(rx=.2,rz=-.6)),((.05,.9,1.05),rot(rx=.95,rz=.1)),((-.55,.88,-1.0),rot(rx=-.6,rz=.3))]
    for i,(c,Q) in enumerate(E):
        def eg(p,c=c,Q=Q):q=loc(p,c,Q);return ell([q[0],np.where(q[1]>0,q[1]*.76,q[1]*.95),q[2]],(0,0,0),(.6,.68,.6))+.006*noise(p,9,i)
        o.append(K_(eg,'#a89a78','horn',900,(tuple(np.array(c)-1.05),tuple(np.array(c)+1.1)),[(lambda p,n,i=i:sm(.2,.42,noise(p,8,i+3))*.85,'#4c3b26'),(lambda p,n,i=i:sm(.45,.6,noise(p,15,i+9))*.8,'#241a11'),(lambda p,n:sm(.9,.35,p[1])*.6,'#3a2e20')],n=4e5))
    c0=(.25,1.0,-.45);zz=lambda p,k:np.abs(((np.arctan2(p[0]-.25,p[2]+.45)*k/6.2832)%1)-.5)*2
    o.append(K_(lambda p:np.maximum(np.abs(ell(p,c0,(.72,.85,.72))+.03)-.03,p[1]-(1.15+.3*zz(p,8)+.05*noise(p,8,2))),'#a89a78','horn',1500,((-.7,0,-1.4),(1.2,1.9,.5)),[(lambda p,n:sm(.2,.42,noise(p,8,7))*.85,'#4c3b26')],n=1.2e6))
    def baby(p):
        q=[np.abs(p[0]-.25),p[1],p[2]];w=[p[0]-.25,p[1],p[2]];d=U(.12,tube(w,[(0,1.0,-.5,.42),(0,1.5,-.45,.24),(0,1.85,-.28,.19)],3,.05),box(w,(0,2.0,-.1),(.24,.2,.26),.13),tapbox(w,(0,1.97,0),(0,1.87,.52),(.2,.15),(.12,.09),.07));d=smin(d,tapbox(w,(0,1.8,-.08),(0,1.62,.42),(.17,.07),(.09,.045),.04),.04);d=smax(d,-ell(q,(.23,2.06,.12),(.09,.08,.11)),.04);d=U(.05,d,tube(q,[(.3,1.45,-.3,.07),(.42,1.35,0,.045),(.38,1.42,.18,.035)],2));return np.minimum(d,lids([q[0],q[1],q[2]],(.2,2.06,.13),.09,(.85,.1,.5),(.5,.7),.15))+.008*noise(p,9,2)
    o.append(K_(baby,'#6a6a40','skin',2600,((-.5,.4,-1.1),(1,2.4,.65)),[(lambda p,n:sm(.1,.8,n[:,1]+.4*np.sin(p[2]*14))*.8,'#2a2f1a'),(lambda p,n:sm(-.1,-.7,n[:,1])*.8,'#b09b6c')],[(lambda p:-tapbox([p[0]-.25,p[1],p[2]],(0,1.85,-.02),(0,1.76,.6),(.15,.05),(.08,.07),.03),'#5e1a20',.04,'wet')],n=1.1e6))
    ey=eye((.2,2.06,.13),.08,(.85,.1,.5),'#d8a024','#5e2408')
    for e in ey:e.V=e.V+np.array((.25,0,0))
    bn=[P(*tubemesh([(2.6,.12,1.2,.12),(2.75,.12,1.5,.07),(3.0,.12,2.0,.07),(3.1,.12,2.25,.13)],'#b3a582',6),'horn'),ball((2.55,.14,1.12),.13,None,'#b3a582','horn',6,8),ball((3.2,.14,2.28),.13,None,'#b3a582','horn',6,8)]
    return [bed]+T+o+bn+ey+[leaves(FE)]

def volcano():
    def f(p):
        a=np.arctan2(p[2],p[0]);r=np.hypot(p[0],p[2]);y=p[1];w=a+.22*np.sin(y*.5+1)+.09*np.sin(y*1.4+a*2);k=np.clip(1-y/11.5,0,1)
        g=lambda x:1-np.abs(np.sin(x));rid=1.25*g(w*4.5+.6)**1.6+.7*g(w*9.5+1+y*.25)**1.5+.35*g(w*19+y*.4)**1.3;R=1.75+9.4*k**2.05+rid*(.25+1.75*k)*np.clip(y/1.5+.25,0,1)
        n=.42*noise(p,.9,3,3)+.16*np.abs(noise(p,2.6,5));d=(r-R)*(.5+.32*(1-k))+n*(.35+.5*k);d=smax(d,y-11.2-.55*np.sin(a*3+1)-.35*np.sin(a*7),.35);d=smax(d,-ell(p,(0,11.9,0),(1.7,2.4,1.7)),.3);return smax(d,-y,.0)
    def lava(p):
        a=np.arctan2(p[2],p[0]);r=np.hypot(p[0],p[2]);y=p[1];o=[]
        for a0,lo,w,s in((1.45,.5,.62,1),(1.95,4.8,.26,6),(2.6,2.6,.4,2),(.55,3.2,.42,3),(4.4,1.6,.5,4),(5.4,4.2,.36,5)):
            c=a0+.2*np.sin(y*.75+s)+.09*np.sin(y*1.9+s*2)+.03*np.sin(y*5+s);d=np.abs((a-c+np.pi)%(2*np.pi)-np.pi)*r;o.append(np.minimum(w*(.75+.35*np.sin(y*1.6+s)+.2*np.sin(y*4.1+s))-d,(y-lo)*.8))
        return np.maximum(np.maximum.reduce(o),1.42-r-np.maximum(0,9.3-y))
    hot=lambda p:lava(p)-.2
    crack=lambda p:np.minimum(.055-np.abs(noise(p,1.05,12,2))*.8,np.minimum(noise(p,.5,13)-.15,p[1]-1.2))
    pool=ball((0,9.95,0),(1.5,.12,1.5),None,lambda u:lin('#ffb638')+(lin('#ff5a10')-lin('#ffb638'))*sm(.3,1,np.hypot(u[:,0],u[:,2]))[:,None],'lava',4,20)
    R=np.random.RandomState(4);C=[]
    for i in range(30):t=i/29;r=.55+2.3*t**.8;C.append((R.normal(0,.5)*(.4+1.5*t)+1.9*t*t,11.3+7.2*t,R.normal(0,.5)*(.4+1.3*t),r*R.uniform(.55,.85)))
    puff=lambda p:np.minimum.reduce([ell(p,c[:3],(c[3],c[3]*.85,c[3])) for c in C])+.12*noise(p,1.7,3,3)
    hl=lambda p,n:sm(1.6,.15,np.abs(lava(p)))*.5
    L=[K_(f,'#40363a','rock',22000,((-13.4,-.02,-13.4),(13.4,12.4,13.4)),[(lambda p,n:sm(.45,.9,n[:,1]+.25*noise(p,1,3))*.55,'#6a5a56'),(lambda p,n:sm(.2,-.6,n[:,1]+.4*noise(p,1.5,4))*.7,'#171316'),(lambda p,n:sm(8,10.5,p[1]+.8*noise(p,1,6))*.85,'#120e10'),(lambda p,n:sm(2.6,.9,p[1]+1.1*noise(p,.6,3))*sm(.1,.5,n[:,1])*.9,'#2f3d1a'),(hl,'#8a2a0c')],[(crack,'#ff4a0c',.3,'lava'),(lava,'#ff3c06',.24,'lava'),(hot,'#ffa224',.2,'lava')],n=7e6),pool,
       K_(puff,'#3d3a3f','smoke',5000,((-5,10,-4.5),(6.2,21.5,4.5)),[(lambda p,n:sm(-.2,.8,n[:,1])*.5,'#77706e'),(lambda p,n:sm(14.8,11,p[1]-n[:,1]*1.2)*.95,'#e0561a'),(lambda p,n:sm(.1,-.7,n[:,1])*sm(18,13,p[1])*.6,'#8a3416')],n=1.6e6)]
    return L
def grass():
    R=np.random.RandomState(12);FE=[];g=[lin(x) for x in('#1b2c10','#3f5a1f','#6b7030')]
    for i in range(46):a=R.uniform(0,6.28);r=np.sqrt(R.rand())*.75;FE.append(blade((np.cos(a)*r,-.03,np.sin(a)*r),(np.cos(a)*.5+R.normal(0,.2),1,np.sin(a)*.5+R.normal(0,.2)),(np.sin(a),.2,np.cos(a)),R.uniform(.35,1.0),.035,(g[0],g[1+(i%5==0)]),.45,3,.2))
    return [leaves(FE)]
def shroom():
    o=[];R=np.random.RandomState(3)
    for x,z,k in((0,0,1.),(.62,.3,.62),(-.5,.42,.5),(.2,-.55,.42)):
        a=R.uniform(-.12,.12);t=(x+a*k,1.05*k,z);o.append(P(*tubemesh([(x,0,z,.17*k),(x+a*.4*k,.5*k,z,.12*k),t+(.1*k,)],'#a99c80',7),'horn'))
        cap=lambda p,t=t,k=k:smax(ell(p,(t[0],t[1]-.08*k,t[2]),(.62*k,.5*k,.62*k)),t[1]-.02*k-p[1],.08*k)
        o.append(K_(cap,'#3a5f6b','horn',520,((t[0]-.8*k,t[1]-.3*k,t[2]-.8*k),(t[0]+.8*k,t[1]+.7*k,t[2]+.8*k)),[(lambda p,n,t=t,k=k:sm(.35,.0,np.hypot(p[0]-t[0],p[2]-t[2])/k)*.7,'#16242e'),(lambda p,n:sm(-.1,-.7,n[:,1]),'#6fd0b4'),(lambda p,n:sm(.45,.7,noise(p,6,4))*.9,'#8fd8c0')],n=2e5))
    return o
def crystal():
    V=[];N=[];C=[];R=np.random.RandomState(5);c0,c1=lin('#2a0f2c'),lin('#b04a9c')
    for i in range(9):
        a=i*2.4;r=.16+.38*(i/9);L=R.uniform(.8,1.9)*(1-.35*i/9)+.25;w=.12+.13*L*.5;d=np.array((np.sin(a)*.5*r*2,1,np.cos(a)*.5*r*2));d/=np.linalg.norm(d);B=basis(d,(1,0,0));b=np.array((np.sin(a)*r,-.05,np.cos(a)*r));Q=[b+(np.cos(k*1.0472)*B[:,0]+np.sin(k*1.0472)*B[:,1])*w for k in range(6)];U_=[q+d*L*.78 for q in Q];T=b+d*L
        for k in range(6):
            j=(k+1)%6
            for t,c in(((Q[k],Q[j],U_[j]),(c0,c0,c1)),((Q[k],U_[j],U_[k]),(c0,c1,c1)),((U_[k],U_[j],T),(c1,c1,c1*1.5))):
                n=np.cross(t[1]-t[0],t[2]-t[0]);n/=np.linalg.norm(n);n=n*np.sign(n@(t[0]-b-d*((t[0]-b)@d))) if abs(n@(t[0]-b-d*((t[0]-b)@d)))>1e-6 else n
                V+=list(t);N+=[n]*3;C+=list(c)
    return [P(V,N,C,'wet')]
def bones():
    o=[];
    for i in range(7):
        z=-1.5+i*.5;h=1.35*np.sin(.5+i*.36)+.35
        for s in(-1,1):o.append(P(*tubemesh(spline([(0,h*.92,z,.07),(s*h*.55,h*.98,z+.05,.075),(s*h*.78,h*.45,z+.14,.06),(s*h*.5,.02,z+.3,.03)],3),'#a89a78',5),'horn'))
    o.append(P(*tubemesh([(0,.35,-3.1,.05),(0,.85,-2.2,.1),(0,1.35,-1.1,.15),(0,1.6,0,.16),(0,1.35,1.2,.14),(0,.8,2.0,.12)],'#b8aa86',6),'horn'))
    sk=K_(lambda p:(lambda q:smax(smax(U(.1,box(p,(0,.55,2.45),(.42,.36,.42),.2),tapbox(p,(0,.5,2.6),(0,.32,3.7),(.36,.3),(.2,.14),.1)),-ell(q,(.36,.68,2.62),(.2,.17,.2)),.05),-ell(q,(.12,.5,3.5),(.08,.08,.12)),.03))(mir(p)),'#b8aa86','horn',900,((-.6,0,1.9),(.6,1.1,3.9)),[(lambda p,n:sm(.35,.1,p[1])*.6,'#4a3d2a')],n=5e5)
    return o+[sk,cones([((s*(.3-.12*i/6),.36-.02*i,2.8+i*.13),(s*(.29-.12*i/6),.12,2.8+i*.13),.045,(0,0,0)) for s in(-1,1) for i in range(7)],'horn','#cdbf9b')]
def log():
    f=lambda p:smax(rc(p,(-1.9,.42,0),(1.9,.38,.1),.46,.38)+.05*noise(p,3,2),-rc(p,(-2.6,.46,0),(-1.3,.44,0),.3,.2),.05)
    R=np.random.RandomState(2);g=[lin('#22330f'),lin('#4e6a22')]
    FE=[blade((x,.78,R.uniform(-.2,.2)),(R.normal(0,.6),1,R.normal(0,.6)),(R.normal(),.1,R.normal()),R.uniform(.25,.5),.06,(g[0],g[1]),.5,3,.2) for x in R.uniform(-1.5,1.6,26)]
    return [K_(f,'#4b3a2a','bark',1500,((-2.5,-.2,-.7),(2.5,1.1,.7)),[(lambda p,n:sm(.2,.8,n[:,1]+.3*noise(p,2,4))*.85,'#3d5220'),(lambda p,n:sm(-1.9,-2.2,p[0])*.7,'#8a6d48')],n=6e5),P(*tubemesh([(.6,.6,0,.16),(.9,1.2,.1,.09),(.85,1.55,.12,.05)],'#4b3a2a',6),'bark'),leaves(FE)]
def egg():
    f=lambda p:ell([p[0],np.where(p[1]>.62,(p[1]-.62)*.78,p[1]-.62),p[2]],(0,0,0),(.55,.62,.55))
    return [K_(f,'#9c9276','horn',500,((-.8,-.1,-.8),(.8,1.7,.8)),[(lambda p,n:sm(.15,.4,noise(p,7,3))*.85,'#46402a'),(lambda p,n:sm(.5,.1,p[1])*.6,'#3a3020')],n=2e5)]
MODELS=dict(trex=('T. Rex',trex,15),longneck=('Long-Neck',longneck,28),trike=('Triceratops',trike,10),runner=('Raptor',runner,3.4),turtle=('Armored Tortoise',turtle,7),palm=('Palm Tree',palm,10),jungle=('Jungle Giant',jungle,26),flower=('Biting Plant',flower,5),nest=('Nest',nest,3),volcano=('Volcano',volcano,130),fern=('Fern',fern,1.8),rock=('Rock',rock,2.4),grass=('Grass',grass,.7),shroom=('Glow Shrooms',shroom,1.3),crystal=('Crystals',crystal,2.2),bones=('Old Bones',bones,2.4),log=('Fallen Log',log,1.7),egg=('Dino Egg',egg,1.1))
