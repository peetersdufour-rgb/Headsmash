"""Dino Island: rocks, mountains, water falling, small volcanoes, the camp people left behind, and the old temple. Boxes, wheels and beams are made straight from triangles (cheap), stone and earth from fields."""
import numpy as np,sculpt
from sculpt import *
from wild import tubemesh,rock
from plants import tb,TA,cloud,hang
from beasts import slab
FARM=getattr(sculpt,'FARM',False)
def jo(L):
    """one piece per surface kind out of many (f: what they shade)"""
    o=[];k={}
    for p in L:
        if isinstance(p,P):k.setdefault(p.kind,[]).append(p)
        else:o.append(p)
    for kd,q in k.items():
        r=P(np.vstack([x.V for x in q]),np.vstack([x.N for x in q]),np.vstack([x.C for x in q]),kd);F=[x.f for x in q if hasattr(x,'f')]
        if F and len(F)<60:r.f=(lambda F:lambda p:np.minimum.reduce([f(p) for f in F]))(F)
        o.append(r)
    return o
def bx(c,h,col,kind='horn',R=None,b=.04,top=None,ty=(1,1),low=None):
    """a box with its edges cut; ty: how much smaller its top is (x, z); low: colour at the bottom"""
    c,h=np.array(c,float),np.array(h,float);R=np.eye(3) if R is None else R;b=0 if FARM else min(b,h.min()*.6);V=[];N=[];C=[];c1=lin(col);c2=lin(top) if top else c1;c0=lin(low) if low else c1*.72
    def pt(s,ax):q=h*s;m=np.where(np.arange(3)==ax,0,b);q=q-np.sign(s)*m;k=(q[1]/h[1]+1)/2;q=q*np.array((1+(ty[0]-1)*k,1,1+(ty[1]-1)*k));return c+R@q
    def add(T,n):
        for t in T:
            m=np.cross(t[1]-t[0],t[2]-t[0]);l=np.linalg.norm(m)
            if l<1e-10:continue
            if m@(R@n)<0:t=t[::-1];m=-m
            V.extend(t);N.extend([m/l]*3)
            for q in t:y=cl(((R.T@(q-c))[1]/h[1]+1)/2);C.append(c2 if n[1]>.9 else c0+(c1-c0)*y)
    S_=[np.array((x,y,z),float) for x in(-1,1) for y in(-1,1) for z in(-1,1)]
    for ax in range(3):
        for s in(-1,1):
            if ax==1 and s<0:continue
            u,v=[a for a in range(3) if a!=ax];n=np.zeros(3);n[ax]=s;q=[]
            for a,d in((-1,-1),(1,-1),(1,1),(-1,1)):e=np.zeros(3);e[ax]=s;e[u]=a;e[v]=d;q.append(pt(e,ax))
            add([[q[0],q[1],q[2]],[q[0],q[2],q[3]]],n)
    if b>0:
        for i in range(3):   # the cut edges and corners
            u,v=[a for a in range(3) if a!=i]
            for su in(-1,1):
                for sv in(-1,1):
                    if (u==1 and su<0) or (v==1 and sv<0):continue
                    q=[]
                    for a,ax in((-1,u),(1,u),(1,v),(-1,v)):e=np.zeros(3);e[i]=a;e[u]=su;e[v]=sv;q.append(pt(e,ax))
                    n=np.zeros(3);n[u]=su;n[v]=sv;add([[q[0],q[1],q[2]],[q[0],q[2],q[3]]],n)
        for s in S_:
            if s[1]>0:add([[pt(s,0),pt(s,1),pt(s,2)]],s)
    p=P(V,N,C,kind);p.f=lambda q:box(q,c,h,0,R);return p
def cy(a,b,r1,r2,col,kind='horn',seg=12,cap=None,top=None):
    """a drum from a to b"""
    if FARM:seg=max(5,seg//2)
    a,b=np.array(a,float),np.array(b,float);d=(b-a)/np.linalg.norm(b-a);B=basis(d,(1,0,0) if abs(d[1])>.9 else (0,1,0));t=np.arange(seg)*TA/seg;n=np.cos(t)[:,None]*B[:,0]+np.sin(t)[:,None]*B[:,1];V=[];N=[];C=[];c=lin(col);cc=lin(cap or col)
    for j in range(seg):
        i=(j+1)%seg;V+=[a+n[j]*r1,a+n[i]*r1,b+n[i]*r2,a+n[j]*r1,b+n[i]*r2,b+n[j]*r2];N+=[n[j],n[i],n[i],n[j],n[i],n[j]];C+=[c]*6;V+=[b,b+n[j]*r2,b+n[i]*r2,a,a+n[i]*r1,a+n[j]*r1];N+=[d]*3+[-d]*3;C+=[lin(top) if top else cc]*3+[cc]*3
    p=P(V,N,C,kind);p.f=lambda q:rc(q,a,b,r1*.99,r2*.98);return p
def ln(L,col,r=.03,seg=4,kind='horn'):return [tb([tuple(a)+(r,),tuple(b)+(r,)],col,3 if FARM else seg,kind) for a,b in L]
def ring(c,R0,r,col,ax=1,n=14,kind='horn',seg=5):
    q=[]
    for t in np.linspace(0,TA,(7 if FARM else n)+1):u,v=np.cos(t)*R0,np.sin(t)*R0;q.append(((c[0]+u,c[1],c[2]+v) if ax==1 else (c[0],c[1]+u,c[2]+v) if ax==0 else (c[0]+u,c[1]+v,c[2]))+(r,))
    return tb(q,col,3 if FARM else seg,kind)
def wheel(c,r,w,s=1,hub='#8a8478',mud='#4a3a28'):
    c=np.array(c,float);x=np.array((1.,0,0));o=[cy(c-x*w/2,c+x*w/2,r,r,'#1c1a19','rock',16,cap='#262220'),cy(c+x*s*w*.5,c+x*s*(w*.5+.03),r*.58,r*.5,hub,'horn',10)]
    if not FARM:
        for i in range(12):a=i*TA/12;o.append(bx(c+np.array((0,np.cos(a)*r,np.sin(a)*r)),(w*.5,.035,.07),mud,'rock',rot(rx=a),0))
        for i in range(5):a=i*TA/5;o.append(cy(c+np.array((s*(w*.5+.02),np.cos(a)*r*.3,np.sin(a)*r*.3)),c+np.array((s*(w*.5+.06),np.cos(a)*r*.3,np.sin(a)*r*.3)),.03,.03,'#2a2826','horn',5))
    return o
def tufts(R,n,rad,L=.5,cols=('#1c3010','#5d7a24'),at=None):
    FE=[]
    for i in range(n):
        if at:x,y,z=at(R)
        else:a=R.uniform(0,TA);r=rad*np.sqrt(R.uniform(.5,1));x,y,z=np.cos(a)*r,0,np.sin(a)*r
        a=R.uniform(0,TA);FE.append(blade((x,y,z),(np.cos(a)*.6,1,np.sin(a)*.6),(np.sin(a),.2,np.cos(a)),L*R.uniform(.6,1.2),.05,(lin(cols[0]),lin(cols[1])),.45,2,.2))
    return leaves(FE)
def creep(R,pts,L=.35):
    """vines over a thing"""
    o=[];FE=[]
    for q in pts:
        S_=spline(q,4);o.append(tb([tuple(a)+(.035,) for a in S_],'#2c3a18',4,'bark'))
        for a in S_:
            for k in range(2):b=R.uniform(0,TA);FE.append(blade(a,(np.cos(b),R.uniform(.1,.8),np.sin(b)),(0,1,0),L*R.uniform(.7,1.3),.13,(lin('#24401a'),lin('#54782a')),.35,2,.3))
    return o+[leaves(FE)]
# ---------------------------------------------------------------- the camp
def jeep(col='#5c6238',top='#6e7446',st='#c8c0a0',wild_=0,roof=0):
    def g_():
        o=[];D='#1f1d1a';ST='#4a4844'
        for s in(-1,1):
            for z in(1.45,-1.35):o+=wheel((s*.98,.52,z),.52,.36,s)
            for z in(1.45,-1.35):o+=[bx((s*.98,1.13,z),(.26,.05,.62),col,'horn',None,.03,top),bx((s*.98,.98,z+.66),(.26,.17,.05),col,'horn',rot(rx=.4),.02),bx((s*.98,.98,z-.66),(.26,.17,.05),col,'horn',rot(rx=-.4),.02)]
            o+=[bx((s*.86,.93,.05),(.05,.36,.78),col,'horn',None,.03,top),bx((s*1.02,.5,.05),(.13,.05,.72),ST),bx((s*.93,1.0,.0),(.03,.08,.55),st,'horn',None,0)]
            o+=[cy((s*.55,1.0,2.33),(s*.55,1.0,2.46),.17,.17,D,'horn',12,top='#e8d9a0'),cy((s*.8,1.02,-2.28),(s*.8,1.02,-2.34),.07,.07,'#7a1a14','wet',8)]
            o+=[bx((s*.42,1.22,-.35),(.3,.09,.32),'#3a2a1e','skin',None,.06),bx((s*.42,1.62,-.68),(.3,.38,.08),'#3a2a1e','skin',rot(rx=-.15),.06),bx((s*1.12,1.52,.78),(.13,.09,.02),D),*ln([((s*.9,1.4,.78),(s*1.12,1.5,.78))],D,.02)]
        o+=[bx((0,.62,0),(.72,.12,2.1),D,'horn',None,0),bx((0,1.03,1.5),(.7,.27,.8),col,'horn',None,.07,top,(.94,1)),bx((0,1.33,1.45),(.5,.04,.6),col,'horn',None,.03,top),bx((0,.92,-1.35),(.84,.34,.78),col,'horn',None,.04,top),bx((0,1.29,-1.35),(.74,.03,.66),'#2c2a24','rock',None,0),bx((0,1.3,.72),(.82,.12,.14),col,'horn',None,.04,top)]
        o+=[bx((0,.98,2.31),(.34,.2,.03),D,'horn',None,0),*[bx((x,.98,2.35),(.025,.18,.02),st,'horn',None,0) for x in(-.24,-.12,0,.12,.24)],bx((0,.66,2.52),(.86,.1,.08),ST,'horn',None,.03),bx((0,.66,-2.28),(.86,.1,.07),ST,'horn',None,.03),cy((0,.72,2.62),(0,.72,2.74),.09,.09,'#8a8478','horn',8)]
        o+=[bx((0,1.72,.76),(.78,.03,.03),D,'horn',None,0),bx((0,2.08,.68),(.78,.03,.03),D,'horn',None,0),*[bx((s*.78,1.75,.74),(.03,.36,.03),D,'horn',rot(rx=-.1),0) for s in(-1,1)],bx((0,1.74,.74),(.74,.3,.012),'#6a8488','wet',rot(rx=-.1),0,'#a8c0c0')]
        o+=[ring((-.42,1.52,.36),.2,.025,D,2,10),tb([(-.42,1.35,.62,.03),(-.42,1.52,.36,.03)],D,4),*[tb([(s*.76,1.2,-.85,.05),(s*.76,2.1,-.85,.05),(s*.6,2.25,-.85,.05),(0,2.27,-.85,.05)],D,5,'horn') for s in(-1,1)],*ln([((s*.76,2.05,-.85),(s*.76,1.25,-1.9)) for s in(-1,1)],D,.045)]
        o+=wheel((0,1.1,-2.42),.44,.26) and [cy((0,1.1,-2.28),(0,1.1,-2.52),.45,.45,'#1c1a19','rock',14,cap='#262220'),cy((0,1.1,-2.52),(0,1.1,-2.56),.24,.2,'#8a8478','horn',8)]
        o+=[bx((.42,1.5,-1.55),(.22,.2,.3),'#8a2a1c','horn',None,.05,'#a83a26'),bx((-.3,1.45,-1.5),(.34,.15,.34),'#7a5e3c','bark',None,.02,'#9a7a50')]
        if roof:o+=[bx((0,2.33,-.6),(.86,.05,1.1),'#8a7a54','rock',None,.03,'#a8966a'),*ln([((s*.8,2.3,.45),(s*.76,2.1,.66)) for s in(-1,1)],D,.03),bx((.1,2.5,-.8),(.5,.14,.5),'#54603a','rock',None,.05),*[cy((x,2.45,.42),(x,2.45,.52),.1,.1,D,'horn',9,top='#e8d9a0') for x in(-.5,-.17,.17,.5)]]
        if wild_:R=np.random.RandomState(3);o+=creep(R,[[(-.9,0,1.9),(-.7,1.1,1.6),(.1,1.42,1.3),(.7,1.2,1.7),(1.1,.1,2.0)],[(1.1,0,-.6),(.9,1.3,-.8),(.2,1.5,-1.2),(-.7,1.35,-1.6),(-1.1,.1,-1.7)],[(-.8,1.3,.6),(-.5,2.1,.6),(.4,2.12,.6),(.8,1.3,.5)]],.42)+[tufts(R,46,1.7,.8)]
        return jo(o)
    return g_
def truck():
    o=[];c='#7a6a44';t='#94825a';D='#1f1d1a'
    for s in(-1,1):
        for z in(2.5,-1.1,-2.4):o+=wheel((s*1.12,.62,z),.62,.44,s)
        o+=[bx((s*1.12,1.34,2.5),(.3,.06,.78),c,'horn',None,.03,t),bx((s*1.22,1.9,1.35),(.03,.36,.48),'#5a7478','wet',None,0,'#98b0b0'),bx((s*1.2,1.35,1.35),(.05,.2,.6),c,'horn',None,.03),cy((s*.75,1.2,3.42),(s*.75,1.2,3.52),.19,.19,D,'horn',11,top='#e8d9a0'),bx((s*1.42,2.0,1.95),(.05,.24,.14),D)]
    o+=[bx((0,.85,.1),(.85,.14,3.2),D,'horn',None,0),bx((0,1.35,2.7),(.86,.4,.72),c,'horn',None,.08,t,(.95,.98)),bx((0,1.8,1.35),(1.2,.66,.72),c,'horn',None,.08,t,(.94,.9)),bx((0,2.05,2.02),(1.02,.3,.05),'#5a7478','wet',rot(rx=-.1),0,'#98b0b0'),bx((0,.8,3.5),(1.15,.14,.1),'#4a4844'),*[bx((x,1.32,3.43),(.04,.26,.02),D,'horn',None,0) for x in np.linspace(-.5,.5,6)]]
    o+=[bx((0,1.32,-1.75),(1.3,.1,1.95),'#5a4630','bark',None,.02,'#7a6242'),*[bx((s*1.27,1.7,-1.75),(.05,.3,1.95),'#5a4630','bark',None,.02) for s in(-1,1)]]
    n=5 if FARM else 9;a=np.linspace(0,np.pi,n);V=[];N=[];C=[]
    for z0,z1 in((-3.7,-1.75),(-1.75,.2)):
        for i in range(n-1):
            p=[np.array((np.cos(u)*1.32,2.0+np.sin(u)*1.25,z)) for u,z in((a[i],z0),(a[i+1],z0),(a[i+1],z1),(a[i],z1))];m=np.array((np.cos((a[i]+a[i+1])/2),np.sin((a[i]+a[i+1])/2),0));V+=[p[0],p[2],p[1],p[0],p[3],p[2]];N+=[m]*6;C+=[lin('#6a6844')*(1-.25*(z0<-2))]*6
    for z,s in((-3.7,-1),(.2,1)):
        for i in range(n-1):V+=[(0,2.0,z),(np.cos(a[i+(s<0)])*1.32,2+np.sin(a[i+(s<0)])*1.25,z),(np.cos(a[i+(s>0)])*1.32,2+np.sin(a[i+(s>0)])*1.25,z)];N+=[(0,0,s)]*3;C+=[lin('#23211a' if s<0 else '#5a583a')]*3
    q=P(V,N,C,'rock');q.f=lambda p:box(p,(0,2.3,-1.75),(1.3,.9,1.95),.3);o.append(q);o+=[tb([(np.cos(u)*1.34,2+np.sin(u)*1.28,z,.04) for u in np.linspace(0,np.pi,7)],'#4a4830',4,'rock') for z in(-3.7,-2.4,-1.1,.2)]
    return jo(o)
def quad():
    o=[];c='#a03a1c'
    for s in(-1,1):
        for z in(.68,-.68):o+=wheel((s*.56,.36,z),.36,.32,s);o+=[bx((s*.5,.8,z),(.24,.04,.36),c,'horn',rot(rz=-s*.15),.02,'#c05030')]
    o+=[bx((0,.62,0),(.24,.16,.85),'#262422'),bx((0,.74,.62),(.3,.16,.3),c,'horn',None,.06,'#c05030'),*[bx((s*.4,.42,z),(.16,.05,.06),'#262422') for s in(-1,1) for z in(-.68,.68)],bx((0,.92,-.25),(.2,.1,.5),'#1c1a18','skin',None,.05),bx((0,.94,.45),(.24,.14,.26),c,'horn',rot(rx=.25),.05,'#c05030'),tb([(-.42,1.3,.2,.03),(0,1.18,.36,.035),(.42,1.3,.2,.03)],'#262422',4),tb([(0,.9,.5,.04),(0,1.18,.36,.035)],'#262422',4),*[cy((s*.2,.9,.72),(s*.2,.9,.8),.08,.08,'#262422','horn',8,top='#e8d9a0') for s in(-1,1)]]
    return jo(o+ln([((x,1.0,-.95),(x,1.0,-.5)) for x in(-.3,-.1,.1,.3)]+[((-.32,1.0,-.95),(.32,1.0,-.95))],'#262422',.02))
def tent(c='#b09c68',c2='#7c6e44',big=0):
    def g_():
        L,w,h=(3.4,2.3,3.0) if big else (1.7,1.35,1.9);o=[];V=[];N=[];C=[]
        def qd(a,b,c_,d,k,n):V.extend([a,b,c_,a,c_,d]);N.extend([n]*6);C.extend([lin(c2)*k]*2+[lin(c)*k]+[lin(c2)*k]+[lin(c)*k]*2)
        wl=h*.42 if big else .0
        for s in(-1,1):
            m=np.array((s*(h-wl),w,0));m/=np.linalg.norm(m);k=4
            for i in range(k):z0,z1=-L+2*L*i/k,-L+2*L*(i+1)/k;sg=.06*(1 if i%2 else -1);qd((s*w,wl,z0),(s*w,wl,z1),(s*.02,h-.05*(i in(1,2)),z1),(s*.02,h-.05*(i in(1,2)),z0),.92+sg,m);
            if big:
                for i in range(k):z0,z1=-L+2*L*i/k,-L+2*L*(i+1)/k;qd((s*w,0,z0),(s*w,0,z1),(s*w,wl,z1),(s*w,wl,z0),.8+.06*(i%2),(s,0,0))
        for z,k in((-L,1),(L*.98,0)):
            for s in(-1,1):
                a=(s*w,0,z);b=(s*w,wl,z);t=(0,h,z);g=(0,0,z) if k else (s*w*.42,0,z+.25);V+=[a,g,t,a,t,b];N+=[(0,0,-1 if k else 1)]*6;C+=[lin(c2)*.8,lin(c2)*.8,lin(c)*.8]*2
        V+=[(-w*.6,0,L*.9),(w*.6,0,L*.9),(0,h*.97,L*.9)];N+=[(0,0,1)]*3;C+=[lin('#0e0d0a')]*3
        q=P(V,N,C,'rock');q.f=lambda p:np.maximum(np.maximum(np.abs(p[0])-w*np.clip((h-p[1])/(h-wl),0,1),np.abs(p[2])-L),p[1]-h);o.append(q);o+=ln([((0,0,L+.02),(0,h+.12,L+.02)),((0,0,-L-.02),(0,h+.12,-L-.02)),((0,h,-L),(0,h,L))],'#6a5030',.05,5,'bark')+ln([((s*w,wl,z),(s*(w+.7),0,z*1.12)) for s in(-1,1) for z in(-L,0,L)]+[((0,h,L),(0,0,L+1.3)),((0,h,-L),(0,0,-L-1.3))],'#b8a888',.015,3)
        if big:o+=[bx((s*w*.5,.35,-L*.3),(.3,.35,.8),'#6a5030','bark') for s in(-1,1)]
        return jo(o)
    return g_
def crate(c='#7a5c38',mark='#c8a040'):
    def g_():
        o=[bx((0,.6,0),(.56,.56,.56),c,'bark',None,0)];q='#9a7a4e'
        for s in(-1,1):
            for t in(-1,1):o+=[bx((s*.56,.6,t*.56),(.07,.6,.07),q,'bark',None,.015),bx((s*.56,.6+t*.54,0),(.07,.07,.5),q,'bark',None,.015),bx((0,.6+t*.54,s*.56),(.5,.07,.07),q,'bark',None,.015)]
            o+=[bx((s*.58,.6,0),(.035,.66,.06),q,'bark',rot(rx=.78),.01),bx((0,.6,s*.58),(.66,.06,.035),q,'bark',rot(rz=.78),.01)]
        return jo(o+[bx((.0,.82,.585),(.2,.1,.01),mark,'horn',None,0)])
    return g_
def crates():
    o=[]
    for (x,y,z,k,a,c) in((0,0,0,1,.1,'#7a5c38'),(1.25,0,.2,.95,-.2,'#5e6a44'),(.55,1.18,.1,.9,.4,'#7a5c38'),(-.3,0,1.2,.8,.7,'#8a4a2a')):
        for p in crate(c)():p.V=p.V@rot(ry=a).T*k+np.array((x,y,z));p.N=p.N@rot(ry=a).T;delattr(p,'f') if hasattr(p,'f') else 0;o.append(p)
    r=jo(o);b=[box for box in()];r[0].f=lambda p:np.minimum.reduce([box(p,(0,.6,0),(.6,.6,.6),0),box(p,(1.25,.57,.2),(.57,.57,.57),0),box(p,(.55,1.72,.1),(.54,.54,.54),0),box(p,(-.3,.48,1.2),(.48,.48,.48),0)]);return r
def barrel(c='#9a3a1c',b='#c8c0a8'):return lambda:jo([cy((0,0,0),(0,1.2,0),.42,.42,c,'horn',14,cap='#3a3632',top=c),cy((0,.48,0),(0,.72,0),.425,.425,b,'horn',14)]+[ring((0,y,0),.42,.035,c,1,14) for y in(.03,.4,.8,1.18)]+[cy((.2,1.2,.1),(.2,1.25,.1),.06,.06,'#3a3632','horn',6)])
def barrels():
    o=[]
    for x,z,c in((0,0,'#9a3a1c'),(.95,.1,'#3a5a6a'),(.45,.85,'#9a3a1c')):
        for p in barrel(c)():q=P(p.V+np.array((x,0,z)),p.N,p.C,p.kind);q.f=lambda p,x=x,z=z:rc(p,(x,.4,z),(x,.8,z),.42,.42);o.append(q)
    for p in barrel('#6a6a3a')():q=P(p.V@rot(rz=1.57).T+np.array((1.9,.42,1.1)),p.N@rot(rz=1.57).T,p.C,p.kind);o.append(q)
    return jo(o)
def tower():
    o=[];w='#6e5436';w2='#8e7048'
    for x in(-1,1):
        for z in(-1,1):o.append(cy((x*1.75,0,z*1.75),(x*1.25,6.6,z*1.25),.16,.13,w,'bark',7))
    for y,k in((1.6,1.63),(3.6,1.48),(5.4,1.35)):
        for s in(-1,1):o+=[bx((0,y,s*k),(k,.08,.06),w2,'bark',None,.0),bx((s*k,y,0),(.06,.08,k),w2,'bark',None,.0)]
    for s in(-1,1):
        for y0,y1,k in((1.6,3.6,1.55),(3.6,5.4,1.42)):o+=ln([((-k,y0,s*k),(k,y1,s*k)),((s*k,y0,k),(s*k,y1,-k))],w,.06,4,'bark')
    o+=[bx((0,6.1,0),(1.8,.1,1.8),w,'bark',None,.02,w2)];o+=[bx((s*1.72,6.95,0),(.05,.08,1.72),w2,'bark',None,0) for s in(-1,1)]+[bx((0,6.95,s*1.72),(1.72,.08,.05),w2,'bark',None,0) for s in(-1,1)]+[bx((s*1.74,6.5,0),(.03,.3,1.7),'#5a4630','bark',None,0) for s in(-1,1)]+[bx((0,6.5,-1.74),(1.7,.3,.03),'#5a4630','bark',None,0)]
    o+=[cy((x*1.6,6.1,z*1.6),(x*1.6,8.4,z*1.6),.09,.09,w,'bark',6) for x in(-1,1) for z in(-1,1)]+[bx((0,8.75,0),(2.15,.5,2.15),'#7a6a3a','feather',None,0,'#a08c4c',(.12,.12),'#4a4022')]
    o+=ln([((s*.3,0,2.3),(s*.3,6.2,1.55)) for s in(-1,1)],w2,.05,4,'bark')+ln([((-.3,y,2.3-.12*y),(.3,y,2.3-.12*y)) for y in np.arange(.4,6.2,.5)],w2,.035,4,'bark')+[cy((1.5,7.15,1.6),(1.5,7.15,2.0),.24,.3,'#2a2826','horn',10,top='#f0e0a8')]
    return jo(o)
def fence(broken=0):
    def g_():
        o=[]
        for x in(-2,0,2):o+=[cy((x,0,0),(x+(.5 if broken and x==0 else 0),2.9-(.5 if broken and x==0 else 0),0),.1,.09,'#4a4a46','horn',7),bx((x+(.5 if broken and x==0 else 0),2.95-(.5 if broken and x==0 else 0),0),(.12,.08,.12),'#c8a02c','horn',None,.02)]
        for y in np.arange(.4,2.8,.4):o.append(tb([(-2,y,0,.025),(-1,y-(.5 if broken else .04),.3*broken,.025),(.5*broken*(y/2.5),y-.35*broken*(y/2.5),0,.025),(1,y-.04,0,.025),(2,y,0,.025)],'#8a8a84',3))
        return jo(o+[bx((1,1.7,.05),(.42,.3,.02),'#c8a02c','horn',rot(rz=.1),0),bx((1,1.7,.075),(.06,.18,.01),'#1c1a18','horn',rot(rz=.1),0)])
    return g_
def gate():
    o=[]
    for s in(-1,1):o+=[bx((s*3.6,2.9,0),(.62,2.9,.62),'#7a6a54','rock',None,.1,'#94846a',(.86,.86)),bx((s*3.6,6.1,0),(.72,.26,.72),'#54483a','rock',None,.06),bx((s*1.6,2.1,.1),(1.35,1.9,.09),'#5a4024','bark',rot(ry=-s*.18),.02,'#7a5a34'),*[bx((s*1.6,y,.22),(1.35,.12,.05),'#2c2a28','horn',rot(ry=-s*.18),0) for y in(.8,2.1,3.4)],cy((s*3.6,6.35,0),(s*3.6,6.85,0),.3,.45,'#3a322a','rock',8),cones([((s*3.6+np.cos(a)*.2,6.8,np.sin(a)*.2),(s*3.6+np.cos(a)*.08,7.6+.3*np.sin(a*3),np.sin(a)*.08),.2,(.1,0,0)) for a in(0,1.6,3.1,4.7)],'lava','#ff5a10','#ffd050',5,2)]
    o+=[bx((0,5.7,0),(3.1,.34,.3),'#5a4024','bark',None,.05,'#7a5a34'),*[bx((x,6.35,0),(.12,.5,.1),'#d8c8a0','horn',rot(rz=x*.06),.03,None,(.1,.6)) for x in(-2.2,-1.1,0,1.1,2.2)]]
    return jo(o)
def genr():return jo([bx((0,.55,0),(.8,.4,.5),'#b0801c','horn',None,.06,'#d09a2c'),bx((0,.1,0),(.9,.08,.55),'#262422'),bx((.3,.6,.52),(.36,.24,.02),'#262422','horn',None,0),*[bx((.3,.6+y,.545),(.32,.02,.01),'#5a5650','horn',None,0) for y in(-.14,-.05,.04,.13)],cy((-.5,.95,0),(-.5,1.35,0),.07,.07,'#4a4844','horn',7),bx((.2,1.02,0),(.35,.08,.3),'#4a4844'),cy((-.35,.65,.5),(-.35,.65,.56),.1,.1,'#a02a1c','horn',8)])
def flood():return jo([tb([(0,2.6,0,.07),(np.cos(a)*.8,0,np.sin(a)*.8,.05)],'#4a4a46',5,'horn') for a in(0,2.1,4.2)]+[tb([(0,2.5,0,.06),(0,4.0,0,.05)],'#8a8a84',5,'horn')]+[bx((s*.42,4.1,.05),(.34,.26,.12),'#c8a02c','horn',rot(rx=.25),.04) for s in(-1,1)]+[bx((s*.42,4.07,.19),(.28,.2,.02),'#f4e6b0','lava',rot(rx=.25),0) for s in(-1,1)])
def fire():
    R=np.random.RandomState(1);return jo([ball((np.cos(a)*.75,.12,np.sin(a)*.75),(.2,.16,.18),rot(ry=a),'#54504a','rock',5,7) for a in np.linspace(0,TA,11,endpoint=False)]+[tb([(np.cos(a)*.62,.1,np.sin(a)*.62,.09),(np.cos(a)*-.08,.62,np.sin(a)*-.08,.07)],'#2c1e14',5) for a in np.linspace(0,TA,6,endpoint=False)]+[cones([((np.cos(a)*.18,.15,np.sin(a)*.18),(np.cos(a)*.12+.1,h,np.sin(a)*.1),.17,(.12*np.sin(a*2),0,.1)) for a,h in((0,1.1),(1.3,.8),(2.5,1.25),(3.8,.85),(5,1.05))]+[((0,.15,0),(.03,1.5,0),.2,(.15,0,0))],'lava','#ff5208','#ffd860',6,3)])
def table():return jo([bx((0,.95,0),(1.1,.05,.6),'#7a5e3c','bark',None,.02,'#9a7a50')]+ln([((s*.95,0,t*.5),(s*.95,.95,t*.5)) for s in(-1,1) for t in(-1,1)],'#4a4844',.04,5)+[bx((-.15,1.015,0),(.62,.008,.4),'#d8c89a','rock',rot(ry=.15),0,'#d8c89a'),bx((.65,1.12,-.1),(.2,.12,.14),'#3a4a3a','horn',None,.03),tb([(.8,1.2,-.1,.012),(.8,1.75,-.1,.008)],'#8a8a84',3),cy((-.8,1.0,.3),(-.8,1.2,.3),.08,.08,'#a03a1c','horn',8),bx((-.3,1.035,.05),(.2,.004,.12),'#6a8a4a','rock',rot(ry=.5),0,'#6a8a4a'),cy((.35,1.0,.3),(.35,1.38,.3),.1,.08,'#4a4844','horn',8,top='#f0d890')])
def chair(c='#3a5a4a'):return lambda:jo([bx((0,.5,0),(.34,.03,.32),c,'rock',None,.01),bx((0,.95,-.36),(.34,.3,.03),c,'rock',rot(rx=-.15),.01)]+ln([((s*.34,0,.32),(s*.34,.75,-.3)) for s in(-1,1)]+[((s*.34,0,-.32),(s*.34,.72,.34)) for s in(-1,1)]+[((s*.34,.45,-.3),(s*.34,1.3,-.42)) for s in(-1,1)],'#8a8a84',.025,4)+[bx((s*.36,.74,.0),(.05,.02,.32),'#3a2a1e','bark',None,0) for s in(-1,1)])
def lantern():return jo([cy((0,0,0),(0,.14,0),.2,.17,'#2c4a3c','horn',10),cy((0,.14,0),(0,.5,0),.13,.13,'#ffd070','lava',8),cy((0,.5,0),(0,.62,0),.17,.06,'#2c4a3c','horn',10),*ln([((np.cos(a)*.16,.12,np.sin(a)*.16),(np.cos(a)*.16,.52,np.sin(a)*.16)) for a in(0,1.57,3.14,4.71)],'#2c4a3c',.014,3),tb([(-.17,.5,0,.012),(-.12,.85,0,.012),(.12,.85,0,.012),(.17,.5,0,.012)],'#2c4a3c',3)])
def mast():
    o=[];h=13.
    for i in range(3):a=i*TA/3;o.append(tb([(np.cos(a)*.95,0,np.sin(a)*.95,.09),(np.cos(a)*.18,h,np.sin(a)*.18,.05)],'#a83a22',5,'horn'))
    for k in range(10):
        y,y2=h*k/10,h*(k+1)/10;r,r2=.95-.77*k/10,.95-.77*(k+1)/10
        for i in range(3):a,b=i*TA/3,(i+1)*TA/3;o+=ln([((np.cos(a)*r,y,np.sin(a)*r),(np.cos(b)*r2,y2,np.sin(b)*r2)),((np.cos(a)*r2,y2,np.sin(a)*r2),(np.cos(b)*r2,y2,np.sin(b)*r2))],'#d8d0c0' if k%2 else '#a83a22',.035,3)
    dish=lambda c,r,R_:slab([(np.cos(t)*r,np.sin(t)*r) for t in np.linspace(0,TA,12,endpoint=False)],c,R_,.12,'#7a7a74','#d8d4c8','horn')
    return jo(o+[dish((.5,9.2,.5),.75,rot(ry=.7,rx=-.3)),dish((-.5,7.4,.2),.55,rot(ry=-1.2)),tb([(0,h,0,.04),(0,h+1.8,0,.02)],'#d8d0c0',4),ball((0,h+1.8,0),.12,None,'#ff4020','lava',5,7)])
def sign(c='#c8a02c',dino=1):
    def g_():
        o=[cy((s*.6,0,-.05),(s*.6,1.9,-.05),.07,.06,'#5a4630','bark',6) for s in(-1,1)]+[bx((0,1.5,.03),(.95,.55,.04),c,'horn',rot(rz=.04),.01),bx((0,1.5,.075),(.87,.47,.005),'#e0b840' if dino else '#d8d0b8','horn',rot(rz=.04),0)]
        if dino:o.append(slab([(-.62,.05),(-.3,.12),(-.05,.28),(.15,.42),(.28,.4),(.52,.34),(.5,.22),(.3,.2),(.22,.02),(.08,-.1),(.12,-.36),(-.02,-.36),(-.06,-.14),(-.16,-.14),(-.2,-.36),(-.32,-.36),(-.22,0)],(0,1.5,.09),None,.01,'#1c1a18','#1c1a18','horn',mid=(-.05,.08)))
        else:o+=[bx((0,1.5+y,.085),(.6-.2*(y<0),.05,.004),'#3a2a1e','horn',rot(rz=.04),0) for y in(.2,0,-.2)]
        return jo(o)
    return g_
def cooler():return jo([bx((0,.35,0),(.55,.33,.36),'#2c6a8a','horn',None,.05),bx((0,.75,0),(.58,.09,.39),'#d8d8cc','horn',None,.04),tb([(-.5,.62,.4,.025),(-.45,.95,.0,.025),(.45,.95,.0,.025),(.5,.62,.4,.025)],'#d8d8cc',4)])
def pack():return jo([K_(lambda p:U(.08,box(p,(0,.55,0),(.34,.5,.2),.14),box(p,(0,.38,.24),(.24,.22,.12),.08)),'#a8501c','rock',260,((-.5,0,-.4),(.5,1.2,.5)),[(lambda p,n:sm(.8,1.0,p[1])*.7,'#5a2a14')],n=1.2e5),cy((-.38,1.1,0),(.38,1.1,0),.13,.13,'#3a5a4a','rock',9),*[bx((s*.18,.55,.2),(.03,.45,.03),'#2a2018','horn',None,0) for s in(-1,1)],cy((.42,.3,0),(.42,.62,0),.08,.08,'#8aa8b0','wet',7)])
def cage():
    o=[bx((0,.15,0),(1.9,.15,1.4),'#3a3834','horn',None,.03,'#5a4630'),bx((0,2.75,0),(1.9,.1,1.4),'#3a3834','horn',None,.03)]+[bx((x*1.82,1.45,z*1.32),(.08,1.3,.08),'#4a4844','horn',None,.02) for x in(-1,1) for z in(-1,1)]
    o+=ln([((x,.3,z),(x,2.7,z)) for x in np.linspace(-1.5,1.5,7) for z in(-1.32,1.32)]+[((x,.3,z),(x+(.35 if x>0 and abs(z)<.5 else 0),2.7,z)) for x in(-1.82,1.82) for z in np.linspace(-1,1,5)],'#7a7a74',.04,4);return jo(o+[bx((0,1.0,1.4),(.35,.25,.02),'#c8a02c','horn',None,0)])
def boat():
    n=6 if FARM else 10;t=np.linspace(-1,1,n);V=[];N=[];C=[];w=lambda u:1.05*(1-max(0,u)**2.6)**.6*(1-.12*max(0,-u));sec=lambda u:[np.array((s*w(u)*k,y+.35*max(0,u)**2,u*2.6)) for s,k,y in((-1,1,.95),(-1,.72,.3),(0,0,.1),(1,.72,.3),(1,1,.95))]
    for a,b in zip(t[:-1],t[1:]):
        A,B_=sec(a),sec(b)
        for j in range(4):
            for f in(1,-1):
                q=[A[j],B_[j],B_[j+1],A[j],B_[j+1],A[j+1]];m=np.cross(q[1]-q[0],q[2]-q[0]);m/=max(np.linalg.norm(m),1e-9);m=m*(1 if m[1]<0 else -1)*f;V+=[v+(np.array((0,.03,0)) if f<0 else 0) for v in q];N+=[m]*6;C+=[lin(('#a8482a' if j in(0,3) else '#d8d0b8') if f>0 else '#6a5030')]*6
    o=[P(V,N,C,'bark'),bx((0,.55,-2.56),(.9,.4,.05),'#7a5e3c','bark'),*[bx((0,.72,z),(.95,.05,.22),'#8a6a44','bark',None,.02) for z in(-1.3,.1,1.2)],bx((0,.95,-2.75),(.2,.32,.2),'#262422','horn',None,.05),bx((0,.3,-2.85),(.05,.5,.06),'#4a4844')]
    return jo(o+[tb([(s*w(u)*1.02,.97+.35*max(0,u)**2,u*2.6,.05) for u in t],'#8a6a44',4,'bark') for s in(-1,1)]+ln([((.5,.8,-1.6),(.75,.85,1.8))],'#9a7a50',.05,4,'bark')+[bx((.78,.87,2.0),(.14,.03,.35),'#9a7a50','bark')])
def dock():
    o=[bx((x*.05,.85+.02*np.sin(i*7),-2.7+i*.42),(1.25,.05,.18),'#6e5840' if i%3 else '#5a4630','bark',rot(ry=.03*np.sin(i*5)),.01,'#94805c' if i%3 else '#7a6648') for i,x in enumerate([1,-1]*7)]+[cy((s*1.15,-.3,z),(s*1.15,1.5 if z>2 or z<-2 else 1.0,z),.13,.12,'#4a3a28','bark',7) for s in(-1,1) for z in(-2.5,0,2.5)]
    return jo(o+[ring((1.15,1.15,2.5),.17,.04,'#c8b888',1,8),tb([(1.15,1.2,2.5,.03),(1.18,.9,1.2,.03),(1.15,1.2,0-.0,.03)],'#c8b888',3)])
def balloon():
    n=8 if FARM else 16;V=[];N=[];C=[];pr=[(0,.62),(1.5,1.6),(3.4,2.95),(5.4,3.55),(7.2,3.2),(8.6,2.0),(9.2,.0)];cc=[lin('#a83018'),lin('#d8b070'),lin('#c87a20'),lin('#d8b070')]
    for (y0,r0),(y1,r1) in zip(pr[:-1],pr[1:]):
        for j in range(n):
            a,b=j*TA/n,(j+1)*TA/n;q=[np.array((np.cos(t)*r,3.2+y,np.sin(t)*r)) for t,y,r in((a,y0,r0),(b,y0,r0),(b,y1,r1),(a,y1,r1))];s=(r0-r1)/(y1-y0);n_=[np.array((np.cos(t),s,np.sin(t))) for t in(a,b,b,a)]
            for i in(0,2,1,0,3,2):V.append(q[i]);N.append(n_[i]/np.linalg.norm(n_[i]));C.append(cc[j//(1 if FARM else 1)%4])
    b=P(V,N,C,'rock');b.f=lambda p:ell(p,(0,8,0),(3.4,4.4,3.4))
    o=[b,bx((0,.55,0),(.8,.5,.8),'#7a5a34','bark',None,.06,'#3a2a1a',(1.08,1.08)),*[ring((0,1.08,0),1.1,.07,'#4a3420',1,12)],*ln([((x*.78,1.05,z*.78),(x*.45,3.3,z*.45)) for x in(-1,1) for z in(-1,1)],'#c8b888',.03,3),bx((0,2.3,0),(.2,.12,.2),'#4a4844'),cones([((0,2.4,0),(0,3.4,0),.16,(0,0,0))],'lava','#ff7a18','#ffe080',6,2),*[ball((x*.95,.7,z*.95),(.16,.22,.16),None,'#a89468','rock',5,7) for x in(-1,1) for z in(-1,1)]]
    return jo(o)
def plane():
    """an old cargo plane that came down long ago"""
    g='#8a8c84';o=[K_(lambda p:np.maximum(U(.3,tube(p,[(0,1.7,5.0,.5),(0,1.9,4.0,1.15),(0,2.0,2.0,1.4),(0,2.0,-2.0,1.35),(0,2.4,-5.0,.7),(0,2.8,-6.6,.25)],4)),-ell(p,(1.3,2.5,-1.5),(.7,.9,1.1)))+.02*noise(p,2.5,2),g,'horn',2400,((-1.7,.2,-7),(1.7,3.6,5.7)),[(lambda p,n:sm(.2,.8,noise(p,1.2,4))*.6,'#7a4a2a'),(lambda p,n:sm(.4,-.4,n[:,1])*.5,'#3a3a34'),(lambda p,n:sm(.12,.05,np.abs(p[1]-2.25))*.9,'#a83a22'),(lambda p,n:sm(.2,.6,n[:,1]+.4*noise(p,2,5)-.4)*.8,'#3a4c20')],n=2e6)]
    W=lambda s,z,x0,x1,c,t,y0,y1:slab([(x0,-c),(x1,-c*.55),(x1,c*.45),(x0,c)],(0,0,0),np.stack([(s,(y1-y0)/(x1-x0),0),(0,0,1.),(0,1.,0)],1).astype(float),t,'#94968c','#6a6c64','horn')
    for s,t in((1,.05),(-1,-.12)):
        w=W(s,0,1.1,6.4,1.25,.16,0,0);w.V=w.V@rot(rz=t*s).T+np.array((0,1.5,1.0));o.append(w);o+=[cy((s*3.1,1.35+3*t,.9),(s*3.1,1.35+3*t,2.9),.5,.42,'#6a6c64','horn',11),ball((s*3.1,1.35+3*t,2.95),(.2,.2,.3),None,'#a83a22','horn',6,8)]
        o+=[slab([(0,-.09),(1.2,-.05),(1.2,.05),(0,.09)],(s*3.1,1.35+3*t,3.05),rot(rz=a),.03,'#2a2826','#4a4844','horn') for a in((.4,2.5,4.6) if s>0 else (1.2,3.3))]
        w=slab([(.1,-.7),(2.3,-.45),(2.3,.25),(.1,.6)],(0,0,0),np.stack([(s,.05,0),(0,0,1.),(0,1.,0)],1).astype(float),.09,'#94968c','#6a6c64','horn');w.V=w.V+np.array((0,2.9,-6.0));o.append(w)
    o+=[slab([(-.7,0),(-1.0,2.0),(-.2,2.1),(.8,.1)],(0,3.0,-6.0),np.array([[0,0,1.],[0,1,0],[1,0,0]]),.1,'#94968c','#a83a22','horn'),bx((0,2.75,4.15),(.75,.3,.35),'#22302f','wet',rot(rx=.5),.05,'#6a8488')]
    R=np.random.RandomState(4);o+=creep(R,[[(-1.6,0,2.4),(-1.3,2.6,2.2),(0,3.5,1.8),(1.3,2.6,1.3),(1.7,0,1.2)],[(-1.4,.2,-3),(-1.0,2.8,-3),(0,3.4,-3.2),(1.1,2.6,-3.4)],[(2,1.7,1.4),(4,1.9,1.0),(6,2.0,.8)]],.6)+[tufts(R,90,0,1.1,at=lambda R:(R.uniform(-2,2)*(1 if R.rand()<.5 else 1.2),0,R.uniform(-6,5)))]
    return jo(o)
def cabin():
    o=[bx((0,1.75,0),(2.6,1.35,1.5),'#7a7458','horn',None,.06,'#94906c'),bx((0,.32,0),(2.6,.08,1.5),'#262422'),*[bx((x,1.75,1.52),(.02,1.3,.02),'#5e5a44','horn',None,0) for x in np.linspace(-2.5,2.5,14)],bx((-1.2,1.6,1.54),(.5,1.0,.03),'#4a5a4a','horn',None,.02),bx((.9,2.0,1.54),(.8,.42,.02),'#5a7478','wet',None,0,'#98b0b0'),bx((.9,2.0,1.56),(.03,.42,.02),'#3a3834','horn',None,0),bx((-1.2,.2,1.95),(.6,.12,.4),'#5a4630','bark'),bx((1.6,3.25,-.3),(.6,.2,.5),'#8a8a84'),*[bx((x,.16,z),(.18,.16,.18),'#54504a','rock',None,0) for x in(-2.2,0,2.2) for z in(-1.2,1.2)],bx((.4,2.75,1.95),(1.6,.03,.5),'#8a4a2a','rock',rot(rx=.25),0),*ln([((x,.0,2.4),(x,2.65,2.4)) for x in(-1.1,1.9)],'#4a4844',.04,4)]
    return jo(o+[slab([(np.cos(t)*.6,np.sin(t)*.6) for t in np.linspace(0,TA,12,endpoint=False)],(-1.6,3.6,0),rot(rx=-.7,ry=.6),.1,'#7a7a74','#d8d4c8','horn'),tb([(-1.6,3.1,0,.05),(-1.6,3.6,0,.05)],'#8a8a84',4)])
def digger():
    c='#c08a1c';t='#dca83a';D='#262422';o=[]
    for s in(-1,1):o+=[bx((s*1.05,.45,0),(.3,.42,1.55),D,'rock',None,.18),*[cy((s*1.3,.42,z),(s*1.38,.42,z),.26,.26,'#6a6458','horn',9) for z in(-1.1,-.35,.4,1.1)]]
    o+=[bx((0,.95,0),(.7,.16,.7),D),bx((.35,1.6,.55),(.3,.4,.45),D),bx((0,1.55,-.45),(1.15,.45,1.15),c,'horn',None,.08,t),bx((-.6,2.35,.35),(.5,.75,.6),c,'horn',None,.06,t),bx((-.6,2.45,.96),(.42,.55,.02),'#5a7478','wet',None,0,'#98b0b0'),bx((-1.11,2.45,.4),(.02,.5,.42),'#5a7478','wet',None,0,'#98b0b0')]
    for a,b,w,h in(((.35,1.7,.5),(.35,4.6,2.9),.17,.24),((.35,4.6,2.9),(.35,2.4,4.7),.14,.2)):
        a,b=np.array(a),np.array(b);R=basis(b-a);o.append(bx((a+b)/2,(w,h,np.linalg.norm(b-a)/2),c,'horn',R,.05,t))
    o+=ln([((.35,2.2,1.6),(.35,3.8,2.5)),((.35,4.9,2.6),(.35,3.4,4.1))],'#c8c4b8',.07,6)+[bx((.35,1.95,4.75),(.5,.4,.42),'#4a4844','horn',rot(rx=.5),.05,None,(1,.7)),cones([((.35+x,1.65,5.0),(.35+x,1.3,5.2),.08,(0,0,0)) for x in(-.36,-.12,.12,.36)],'horn','#8a8478',None,4,1)];return jo(o)
def ladder():return jo([bx((0,.06,0),(1.9,.06,1.9),'#4a3a28','rock',None,0,'#3a2c1e')]+[cy((x*1.9,0,z*1.9),(x*1.9,.9,z*1.9),.05,.05,'#8a6a44','bark',5) for x in(-1,1) for z in(-1,1)]+ln([((-1.9,.8,z),(1.9,.8,z)) for z in(-1.9,1.9)]+[((x,.8,-1.9),(x,.8,1.9)) for x in(-1.9,1.9)],'#e8e0c8',.018,3)+[tb([(-1.2+.4*i,.12,-.2,.05),(-1.15+.4*i,.42-.03*i,.35,.05),(-1.2+.4*i,.12,.85,.04)],'#d8ccaa',4) for i in range(6)]+[tb([(-1.5,.2,.35,.09),(0,.3,.35,.1),(1.5,.15,.35,.05)],'#d8ccaa',5),ball((-1.35,.3,-1.0),(.4,.28,.5),rot(ry=.7),'#d8ccaa','horn',6,9),cy((1.2,.12,-1.2),(1.2,.42,-1.2),.2,.24,'#8a8a84','horn',9),tb([(.6,.12,-1.4,.03),(1.0,.9,-1.6,.03)],'#8a6a44',4,'bark')])
def wreck():return jeep('#6a4a34','#7a5a40','#6a5a4a',1)()
# ---------------------------------------------------------------- the temple
ST_,ST2,MO='#6a6656','#8a8470','#46582a'
def stone(L,moss=.5,cr=None,seed=1,k=1.):
    """blocks (centre, half size, turn) as one old wall: worn, mossy"""
    f=lambda p:np.minimum.reduce([box(p,c,h,.06*k,R) for c,h,R in L])+.035*k*noise(p,2.2/k,seed)+.02*k*np.abs(noise(p,5/k,seed+3))
    return f,[(lambda p,n:sm(.3,.9,-noise(p,1.6/k,seed+5))*.6,'#3a382e'),(lambda p,n:sm(.25,.8,n[:,1]*.8+.5*noise(p,1.1/k,seed+7)-.25+moss*.3)*.9,MO),(lambda p,n:sm(.8*k,0,p[1])*.5,'#2a2a1e')]
def pyramid():
    T=6;o=[];L=[];hh=2.1
    for i in range(T):L.append(((0,hh*(i+.5),0),(10.5-1.55*i,hh/2,10.5-1.55*i),np.eye(3)))
    f,t=stone(L,.5,k=2.2);o.append(K_(f,ST_,'rock',2600,((-11,-.1,-11),(11,T*hh+.3,11)),t,n=2.2e6))
    y=T*hh
    for s in(0,1,2,3):
        R=rot(ry=s*np.pi/2)
        for i in range(1 if FARM else 1):
            for x in(-1.5,1.5):o.append(bx(R@np.array((x,y/2,6.65)),(.3,.42,math_h:=float(np.hypot(y,8.0)/2)),ST2,'rock',R@rot(rx=np.arctan2(y,8.0)),.05))
        n=6 if FARM else 16
        for i in range(n):o.append(bx(R@np.array((0,y*(i+.5)/n,10.6-8.0*(i+.5)/n+.0)),(1.25,y/n/2,8.0/n*.9),ST_,'rock',R,0,ST2))
    o+=[bx((x*1.9,y+1.2,z*1.9),(.42,1.2,.42),ST_,'rock',None,.06,ST2) for x in(-1,1) for z in(-1,1)]+[bx((0,y+2.7,0),(2.7,.32,2.7),ST2,'rock',None,.08),bx((0,y+3.35,0),(2.1,.36,2.1),ST_,'rock',None,.08,ST2),bx((0,y+4.0,0),(1.3,.36,1.3),ST_,'rock',None,.08,ST2),bx((0,y+.55,0),(.8,.55,.8),ST2,'rock',None,.06),ball((0,y+1.55,0),(.42,.5,.42),None,'#ffb838','lava',7,10)]
    R=np.random.RandomState(2);o+=creep(R,[[(-8,0,10.6),(-7.5,2.2,10),(-6.5,4.2,8.5),(-5.8,6.4,7)],[(10.6,.1,3),(9.8,2.3,3.6),(8.4,4.4,3),(7,6.4,3.8)],[(5,0,10.7),(5.6,2.3,9.8),(4.6,4.3,8.3)],[(-10.7,0,-4),(-9.8,2.2,-4),(-8.3,4.4,-3)]],1.3);return jo(o)
def pillar(br=0):
    def g_():
        h=2.6 if br else 5.6;f=lambda p:smax(U(.0,box(p,(0,.25,0),(.85,.25,.85),.06),smax(np.hypot(p[0],p[2])-.55-.03*np.cos(np.arctan2(p[2],p[0])*9)+.05*(np.abs((p[1]%1.1)-.55)>.5),np.abs(p[1]-h/2)-h/2,.02),*([] if br else [box(p,(0,h,0),(.85,.28,.85),.07)])),(p[1]-h+.6-.6*np.sin(p[0]*3+1)-.4*np.sin(p[2]*4)) if br else -9.,.04)+.03*noise(p,3,2)
        o=[K_(f,ST2,'rock',700,((-1,-.05,-1),(1,h+.5,1)),stone([((0,0,0),(1,1,1),None)],.4)[1],n=5e5)]
        if br:o+=[cy((1.6,.45,.3),(3.4,.45,-.5),.52,.52,ST2,'rock',12),bx((-1.1,.2,1.0),(.3,.2,.35),ST_,'rock',rot(ry=.6),.05)]
        return jo(o+[tufts(np.random.RandomState(1),24,1.1,.5)]+creep(np.random.RandomState(2),[[(.6,0,.6),(.6,1.2,.35),(.2,2.2,.65),(-.5,2.9 if not br else 2.4,.45)]],.3))
    return g_
def head():
    def f(p):
        q=mir(p);d=box(p,(0,2.3,0),(1.35,2.3,1.15),.5);d=smin(d,box(p,(0,2.35,1.2),(.28,.75,.35),.14),.15);d=smin(d,box(p,(0,3.25,1.1),(1.2,.2,.28),.12),.12);d=smax(d,-ell(q,(.58,2.85,1.25),(.32,.2,.22)),.08);d=smin(d,box(p,(0,1.35,1.12),(.62,.12,.2),.08),.06);d=smin(d,box(p,(0,1.08,1.1),(.55,.1,.18),.08),.06);d=smin(d,box(q,(1.4,2.5,-.1),(.14,.75,.28),.1),.1);d=smin(d,box(p,(0,.5,.95),(.6,.35,.35),.2),.2);return d+.04*noise(p,2.4,2)
    return [K_(f,ST_,'rock',2000,((-1.8,-.1,-1.4),(1.8,4.9,1.8)),stone([((0,0,0),(1,1,1),None)],.45)[1],n=1.2e6),tufts(np.random.RandomState(1),40,1.7,.7)]+creep(np.random.RandomState(4),[[(1.3,0,.9),(1.35,1.6,1.0),(1.0,3.2,1.2),(.3,4.6,.8),(-.6,4.65,.2)]],.45)
def idol():
    """a stone dinosaur on a block"""
    from wild import runner
    o=[]
    s=[x for x in runner() if isinstance(x,K_)][0];g=s.f;f=lambda p:np.minimum(g([p[0],p[1]-1.55,p[2]])*.9,np.minimum(box(p,(0,.8,-.3),(1.1,.8,2.6),.08),box(p,(0,1.5,-.3),(.9,.12,2.4),.05)))+.02*noise(p,4,2)
    return [K_(f,ST2,'rock',2600,((-1.3,-.05,-3.9),(1.3,4.9,2.7)),stone([((0,0,0),(1,1,1),None)],.35)[1],n=2e6)]+[ball((s*.17,4.47,1.88),.08,None,'#ff9a20','lava',5,7) for s in(-1,1)]+creep(np.random.RandomState(4),[[(1.1,0,1.5),(1.15,1.0,1.0),(.8,1.7,.2),(-.5,1.75,-.6),(-1.1,.6,-1.2)]],.35)
def arch():
    L=[((s*2.2,1.0+1.35*i,0),(.75,.66,.8),rot(ry=.05*np.sin(i*3+s))) for s in(-1,1) for i in range(3)]+[((0,4.6,0),(3.4,.5,.9),rot(rz=.02)),((.15,5.5,0),(2.4,.42,.8),np.eye(3)),((-.1,6.25,0),(1.2,.35,.7),np.eye(3)),((-2.2,.2,0),(1,.2,1),np.eye(3)),((2.2,.2,0),(1,.2,1),np.eye(3))]
    f,t=stone(L,.5,k=1.2);return [K_(f,ST_,'rock',1500,((-3.6,-.1,-1.2),(3.6,6.9,1.2)),t,n=1.4e6),ball((0,5.5,.85),(.35,.35,.12),None,'#c89a3a','horn',6,9)]+creep(np.random.RandomState(4),[[(-3.0,4.9,.9),(-1.4,4.2,.95),(0,4.05,.95),(1.4,4.2,.95),(3.0,4.9,.9)],[(2.2,5,1),(2.4,3,.95),(2.0,1.2,.95),(2.4,0,1)]],.45)
def torch():return jo([bx((0,.2,0),(.5,.2,.5),ST_,'rock',None,.05,ST2),bx((0,1.2,0),(.26,.9,.26),ST2,'rock',None,.05,None,(.8,.8)),cy((0,2.05,0),(0,2.45,0),.25,.5,'#4a4030','rock',9,top='#1c1410'),cones([((np.cos(a)*.2,2.4,np.sin(a)*.2),(np.cos(a)*.1,h,np.sin(a)*.1),.2,(.1,0,.05)) for a,h in((0,3.3),(1.6,3.0),(3.1,3.45),(4.6,3.1))]+[((0,2.4,0),(0,3.7,0),.22,(.15,0,0))],'lava','#ff5208','#ffd860',6,3)])
def wall(seed=1,low=0):
    def g_():
        R=np.random.RandomState(seed);L=[]
        for r in range(2 if low else 4):
            x=-3.+(.5 if r%2 else 0)
            while x<2.9:
                w=R.uniform(.45,.8)
                if not(r>1 and R.rand()<.3+.12*r):L.append(((x+w,.42+.8*r,R.uniform(-.06,.06)),(w-.03,.38,.55),rot(ry=R.uniform(-.05,.05))))
                x+=2*w
        L.append(((R.uniform(-2,2),.3,1.2),(.5,.3,.4),rot(ry=R.uniform(0,3))));f,t=stone(L,.45);return [K_(f,ST_,'rock',1100,((-3.4,-.05,-.9),(3.7,3.6,1.9)),t,n=8e5),tufts(R,40,0,.6,at=lambda R:(R.uniform(-3,3),0,R.uniform(.5,1.2)*R.choice([-1,1])))]
    return g_
def altar():f,t=stone([((0,.25,0),(1.9,.25,1.3),None),((0,.85,0),(1.35,.4,.8),None),((0,1.4,0),(1.75,.18,1.1),None)],.3);return [K_(f,ST2,'rock',700,((-2.1,-.05,-1.5),(2.1,1.8,1.5)),t,n=6e5),ball((0,1.95,0),(.42,.5,.42),None,lambda u:lin('#c8902c')+(lin('#6a4410')-lin('#c8902c'))*sm(.2,-.8,u[:,1:2]),'wet',10,14)]+[cones([((s*1.3,1.55,0),(s*1.3,2.2,0),.14,(.05,0,0)) for s in(-1,1)],'lava','#ff5208','#ffd860',5,2)]
def obelisk():
    f=lambda p:np.minimum(box(p,(0,.35,0),(1.2,.35,1.2),.08),smax(np.maximum(np.abs(p[0]),np.abs(p[2]))-(.72-.045*p[1]),np.abs(p[0])+np.abs(p[2])+p[1]*.9-8.2,.05)+.05*(np.abs((p[1]%.9)-.45)<.12)*(np.abs(p[0])<.35))+.02*noise(p,3,2)
    return [K_(f,ST2,'rock',650,((-1.4,-.05,-1.4),(1.4,9.3,1.4)),stone([((0,0,0),(1,1,1),None)],.3)[1],[(lambda p:np.minimum(.11-np.abs((p[1]%1.8)-.9),np.minimum(.26-np.minimum(np.abs(p[0]),np.abs(p[2])),p[1]-1)),'#38c8b0',.09,'lava')],n=8e5)]
def disc():return jo([cy((0,0,0),(0,.35,0),2.4,2.25,ST_,'rock',20,top=ST2),cy((0,.35,0),(0,.5,0),1.75,1.7,ST2,'rock',18,top=ST_),cy((0,.5,0),(0,.62,0),.8,.75,ST_,'rock',12,top='#c89a3a')]+[bx((np.cos(a)*2,.45,np.sin(a)*2),(.16,.1,.09),ST2,'rock',rot(ry=-a),.03) for a in np.linspace(0,TA,12,endpoint=False)]+[tufts(np.random.RandomState(3),30,2.5,.5)])
def bridge():
    n=17;o=[];y=lambda t:1.6-1.1*(1-(2*t-1)**2)
    for i in range(n):t=(i+.5)/n;o.append(bx((0,y(t),-5.5+11*t),(1.0,.05,.24),'#6e5840' if i%4 else '#54402c','bark',rot(rx=np.arctan(-(y(t+.01)-y(t-.01))/.22),rz=.03*np.sin(i*5)),0,'#94805c'))
    T=np.linspace(0,1,7);o+=[tb([(s*1.05,y(t)+h,-5.5+11*t,.05) for t in T],'#b8a478',4,'bark') for s in(-1,1) for h in(.0,1.1)]+ln([((s*1.05,y(t),-5.5+11*t),(s*1.05,y(t)+1.1,-5.5+11*t)) for s in(-1,1) for t in np.linspace(.08,.92,8)],'#b8a478',.02,3,'bark')+[cy((s*1.1,-.2,z),(s*1.1,3.0,z),.17,.15,'#5a4630','bark',7) for s in(-1,1) for z in(-5.6,5.6)];return jo(o)
def spear():return jo([cy((0,0,0),(0,3.4,0),.14,.11,'#6a5030','bark',6),ball((0,3.55,.05),(.42,.5,.4),None,'#d8ccaa','horn',8,11),bx((0,3.2,.35),(.2,.16,.22),'#d8ccaa','horn',None,.05),*[ball((s*.16,3.6,.38),(.11,.12,.08),None,'#1c1610','horn',5,7) for s in(-1,1)],bx((0,2.6,0),(.7,.07,.07),'#6a5030','bark'),leaves([blade((x,2.6,0),(x*.3,-1,.1),(0,0,1),.6,.08,(lin('#7a2a18'),lin('#c86a28') if i%2 else lin('#2c6a6a')),.05,2,.1) for i,x in enumerate(np.linspace(-.6,.6,9))],'feather')])
# ---------------------------------------------------------------- rocks, mountains, fire and water
def boulder(seed,c='#4b4a47',top='#36491d',low='#1c1b18',flat=1.,cuts=16,ta=.9,cr=0,tris=1300,crc='#ff5a12',size=(1.5,1.15,1.25),two=1):
    def g_():
        R=np.random.RandomState(seed);C=[]
        for i in range(cuts):v=R.normal(size=3);v[1]=abs(v[1])*.8;v/=np.linalg.norm(v);C.append((v,R.uniform(.74,1.12)))
        b=(R.uniform(.9,1.4),.35,R.uniform(-.8,.8))
        def f(p):
            d=ell(p,(0,.65*flat,0),(size[0],size[1]*flat,size[2]))
            if two:d=np.minimum(d,ell(p,b,(.8,.6*flat,.7)))
            for v,k in C:d=smax(d,p[0]*v[0]+(p[1]-.5*flat)*v[1]+p[2]*v[2]-k*(size[0]*abs(v[0])+size[1]*flat*abs(v[1])+size[2]*abs(v[2]))/1.25,.05)
            return d+.05*noise(p,5,4)+.05*np.abs(noise(p,2,3))
        return [K_(f,c,'rock',tris,((-2,-.1,-1.8),(2.4,2.2*max(1,flat),1.8)),[(lambda p,n:sm(.3,-.6,n[:,1]+.4*noise(p,2,4))*.6,low),(lambda p,n:sm(.35,.85,n[:,1]+.35*noise(p,2,6))*ta,top)],[(lambda p:.055-np.abs(noise(p,1.7,12+seed,2)),crc,.08,'lava')] if cr else [],n=6e5)]
    return g_
def basalt():
    o=[];R=np.random.RandomState(3)
    for i in range(23):
        a=i*2.4;r=.42*np.sqrt(i);x,z=np.cos(a)*r,np.sin(a)*r;h=max(.6,4.6-1.3*r+R.uniform(-.7,.7));o.append(cy((x,-.05,z),(x,h,z),.4,.39,'#38383c','rock',6,top='#54564c' if i%3 else '#46582a'))
        if FARM:o[-1]=bx((x,h/2,z),(.35,h/2,.35),'#38383c','rock',rot(ry=i),0,'#54564c' if i%3 else '#46582a')
    return jo(o)
def spire(seed=1,c='#6a5a4c',t='#46582a',h=9.):
    def g_():
        R=np.random.RandomState(seed);W=[(R.uniform(0,TA),R.uniform(.2,.5)) for _ in range(4)]
        def f(p):a=np.arctan2(p[2],p[0]);r=np.hypot(p[0],p[2]);y=p[1];q=1.0+1.7*np.exp(-y/1.7)+.35*np.sin(y*1.5+seed)-.9*np.clip(y/h,0,1)**2;w=sum(k*np.abs(np.sin(a*(2+i)+u+y*.15)) for i,(u,k) in enumerate(W));return smax((r-q-w*.8)*.7,y-h+.5*np.sin(p[0]*3),.2)+.12*noise(p,1.5,seed+2,3)+.08*np.abs(np.sin(y*3.2+noise(p,1,3)))
        return [K_(f,c,'rock',1900,((-3.9,-.1,-3.9),(3.9,h+.6,3.9)),[(lambda p,n:sm(.2,.8,np.sin(p[1]*3.2)+.5*noise(p,1.5,4))*.5,'#3a3028'),(lambda p,n:sm(.4,.85,n[:,1]+.3*noise(p,1.2,6))*.9,t),(lambda p,n:sm(1.4,0,p[1])*.5,'#22201a')],n=1.2e6)]
    return g_
def rarch():
    def f(p):return U(.6,tube(p,[(-3.4,0,0,1.5),(-3.0,2.4,.2,1.05),(-1.6,4.4,.1,.85),(.4,4.9,0,.8),(2.3,4.0,-.1,.9),(3.4,1.9,0,1.15),(3.7,0,0,1.6)],4,.3),ell(p,(-3.6,.4,.9),(1.4,.9,1.2)))+.16*noise(p,1.3,3,3)+.06*np.abs(noise(p,3,4))
    return [K_(f,'#6a5e50','rock',2200,((-5.6,-.1,-2.2),(5.8,6.2,2.6)),[(lambda p,n:sm(.2,-.6,n[:,1])*.7,'#2c2620'),(lambda p,n:sm(.3,.8,n[:,1]+.35*noise(p,1.2,6))*.9,'#40542a')],n=1.6e6)]+hang([(0,4.6,0,2.2,1.)],9,1,3)(np.random.RandomState(1))
def mount(seed,c,mid,top,snow=.6,h=14.,cr=0,cap=None):
    """a mountain, 14 high and about 24 wide"""
    def g_():
        R=np.random.RandomState(seed);K=[(0,0,h,11.)]+[(np.cos(a)*r,np.sin(a)*r,h*q,w) for a,r,q,w in zip(R.uniform(0,TA,5),R.uniform(3.5,6.2,5),R.uniform(.42,.75,5),R.uniform(5.5,8,5))]
        def hh(x,z):
            q=[x,0*x,z];o=0*x-3
            for i,(cx,cz,H,w) in enumerate(K):
                a=np.arctan2(z-cz,x-cx);r=np.hypot(x-cx,z-cz);rid=np.abs(np.sin(a*2.5+i+seed+.25*np.sin(r)))+.5*np.abs(np.sin(a*5.5+i*2));t=np.clip(1-r/(w*(.72+.24*rid)),-.3,1);o=np.maximum(o,H*(np.sign(t)*np.abs(t)**1.25))
            return o+.55*noise(q,.75,seed,3)
        f=lambda p:np.maximum((p[1]-hh(p[0],p[2]))*.5,-p[1]-.1)
        T=[(lambda p,n:sm(.1,.7,noise(p,.6,seed+4)+.4*np.sin(p[1]*2.2))*.6,mid),(lambda p,n:sm(.62,.82,n[:,1]+.2*noise(p,1,5))*sm(h*.55,h*.3,p[1])*.9,'#3a4c22')]
        if snow:T.append((lambda p,n:sm(h*(1-snow)-1,h*(1-snow)+1.5,p[1]+1.2*noise(p,.8,7))*sm(.25,.55,n[:,1]+.1)*.97,top))
        return [K_(f,c,'rock',3600,((-12.6,-.05,-12.6),(12.6,h+1.2,12.6)),T,[(lambda p:.085-np.abs(noise(p,.55,11,2)),'#ff4a0c',.2,'lava')] if cr else [],n=2.6e6)]
    return g_
def smallvol(seed=2,smoke=1):
    def g_():
        def f(p):a=np.arctan2(p[2],p[0]);r=np.hypot(p[0],p[2]);y=p[1];k=np.clip(1-y/7,0,1);d=(r-(1.2+5.4*k**1.7+.7*np.abs(np.sin(a*3.5+seed+.2*y))*k**.5+.3*np.abs(np.sin(a*8+y*.5))))*.55;d=smax(d,y-6.6-.4*np.sin(a*3+seed),.25);return smax(d,-ell(p,(0,7.0,0),(1.15,1.7,1.15)),.2)+.12*noise(p,1.4,seed+2,3)
        def lava(p):
            a=np.arctan2(p[2],p[0]);r=np.hypot(p[0],p[2]);o=[]
            for a0,lo,w in((1.5+seed*.1,.3,.34),(3.4,2.6,.22),(5.2,1.4,.28)):c=a0+.2*np.sin(p[1]*1.2+a0);o.append(np.minimum(w*(.8+.35*np.sin(p[1]*2.3+a0))-np.abs((a-c+np.pi)%TA-np.pi)*r,(p[1]-lo)))
            return np.maximum(np.maximum.reduce(o),.95-r-np.maximum(0,5.3-p[1]))
        o=[K_(f,'#42383a','rock',2600,((-8,-.05,-8),(8,7.6,8)),[(lambda p,n:sm(.4,.9,n[:,1]+.25*noise(p,1,3))*.5,'#6a5a56'),(lambda p,n:sm(4.6,6.2,p[1])*.8,'#120e10'),(lambda p,n:sm(1.6,.5,p[1])*sm(.1,.5,n[:,1])*.85,'#2f3d1a')],[(lava,'#ff3c06',.2,'lava'),(lambda p:lava(p)-.12,'#ffa224',.18,'lava')],n=2.4e6),ball((0,5.75,0),(1.05,.12,1.05),None,'#ff9a28','lava',4,14)]
        if smoke:R=np.random.RandomState(seed);C=[(R.normal(0,.25)+1.1*(i/9)**2,7+4*i/9,R.normal(0,.3),.45+1.0*(i/9)**.8) for i in range(10)];o.append(K_(lambda p:np.minimum.reduce([ell(p,c[:3],(c[3],c[3]*.85,c[3])) for c in C])+.08*noise(p,2.4,3),'#3d3a3f','smoke',900,((-2.6,6,-2.4),(3.6,12.6,2.4)),[(lambda p,n:sm(8.8,6.8,p[1]-n[:,1]*.6)*.95,'#e0561a'),(lambda p,n:sm(-.2,.8,n[:,1])*.4,'#77706e')],n=5e5))
        return o
    return g_
def geyser():
    f=lambda p:smax(U(.3,np.hypot(p[0],p[2])-.55-1.6*np.exp(-p[1]*1.8)-.12*np.sin(np.arctan2(p[2],p[0])*5),(p[1]-.18)*.8+np.maximum(0,np.hypot(p[0],p[2])-2.2)),p[1]-1.15,.1)
    g=lambda p:np.maximum(f(p),-(np.hypot(p[0],p[2])-.34))+.03*noise(p,4,2)
    W=[ball((np.cos(a)*r,y,np.sin(a)*r),k,None,'#c8dcdc','smoke',6,8) for a,r,y,k in((0,.05,1.4,.3),(1,.12,2.0,.36),(2.5,.15,2.7,.42),(4,.2,3.4,.5),(5.2,.35,4.1,.62),(2,.5,4.4,.6),(3.4,.3,4.8,.55))];return [K_(g,'#a08a64','rock',800,((-2.6,-.1,-2.6),(2.6,1.5,2.6)),[(lambda p,n:sm(1.2,1.9,np.hypot(p[0],p[2]))*.8,'#3a7a7a'),(lambda p,n:sm(.9,.4,np.hypot(p[0],p[2]))*.7,'#d8cca8')],n=5e5)]+W
def pool(c,c2,rim,kind='wet',bub=8,rk='#2a2624',stick=1):
    def g_():
        R=np.random.RandomState(5);n=12 if FARM else 26;V=[];N=[];C=[];rr=lambda a:2.3+.35*np.sin(3*a+1)+.2*np.sin(5*a)
        for j in range(n):
            a,b=j*TA/n,(j+1)*TA/n
            for t,cc in((((0,.1,0),(np.cos(b)*rr(b)*.6,.1,np.sin(b)*rr(b)*.6),(np.cos(a)*rr(a)*.6,.1,np.sin(a)*rr(a)*.6)),(c,c,c)),(((np.cos(a)*rr(a)*.6,.1,np.sin(a)*rr(a)*.6),(np.cos(b)*rr(b)*.6,.1,np.sin(b)*rr(b)*.6),(np.cos(b)*rr(b),.08,np.sin(b)*rr(b))),(c,c,c2)),(((np.cos(a)*rr(a)*.6,.1,np.sin(a)*rr(a)*.6),(np.cos(b)*rr(b),.08,np.sin(b)*rr(b)),(np.cos(a)*rr(a),.08,np.sin(a)*rr(a))),(c,c2,c2))):V+=t;N+=[(0,1,0)]*3;C+=[lin(x) for x in cc]
        o=[P(V,N,C,kind)]+[ball((np.cos(a)*rr(a)*R.uniform(.98,1.12),.1,np.sin(a)*rr(a)*R.uniform(.98,1.12)),(R.uniform(.25,.5),R.uniform(.18,.42),R.uniform(.25,.45)),rot(ry=a),rk if i%3 else rim,'rock',5,7) for i,a in enumerate(np.linspace(0,TA,20,endpoint=False))]+[ball((np.cos(i*2.4)*.45*np.sqrt(i),.1,np.sin(i*2.4)*.45*np.sqrt(i)),(k:=R.uniform(.1,.28),k*.7,k),None,c,kind,5,8) for i in range(bub)]
        if stick:o+=[tb([(.4,0,-.4,.09),(.7,.9,-.6,.07),(.6,1.5,-.9,.04)],'#3a2c20',5),*[tb([(-.7+.2*i,.0,.3,.05),(-.75+.2*i,.55,.45,.05),(-.65+.2*i,.8,.8,.02)],'#c8b890',4,'horn') for i in range(4)]]
        return jo(o)
    return g_
def fall():
    """a cliff with water coming down"""
    def f(p):
        q=np.sin(p[0]*.8+1)*.5+np.abs(np.sin(p[0]*1.7))*.5;d=box(p,(0,5.2,-2.6),(7.2,5.2,3.0),.5)-.0-q*.7*sm(11,6,p[1]);d=smin(d,box(p,(-5.6,2.6,-.6),(2.2,2.6,2.2),.5),.8);d=smin(d,box(p,(5.4,3.6,-.9),(2.1,3.6,2.0),.5),.8);d=smax(d,-box(p,(0,10.3,-1.5),(1.7,1.0,4),.3),.3);return d+.4*noise(p,.8,3,3)+.16*np.abs(noise(p,2.2,5))
    n=5 if FARM else 9;V=[];N=[];C=[];Y=[(10.0,-1.2),(9.9,.75),(9.2,1.35),(7.0,1.6),(4.0,1.75),(1.2,1.95),(.25,2.3)];c=[lin(x) for x in('#4a8a8c','#8ab8b8','#cfe4e0','#a8d0cc','#7ab0b0','#a8d0cc','#e8f4f0')]
    for (i,(y0,z0)),(y1,z1) in zip(enumerate(Y[:-1]),Y[1:]):
        for j in range(n):
            x0,x1=-1.6+3.2*j/n,-1.6+3.2*(j+1)/n;w=lambda x,y:(x*(1+.03*(10-y)),y,0);z=lambda x,zz:zz-.12*x*x+.1*np.sin(x*9);A=[(x0,y0,z(x0,z0)),(x1,y0,z(x1,z0)),(x1,y1,z(x1,z1)),(x0,y1,z(x0,z1))];m=np.array((0,z1-z0+.15,y0-y1+.001));m/=np.linalg.norm(m);k0,k1=(1.15 if j%2 else .8),(.8 if j%2 else 1.15)
            for t in((0,3,2),(0,2,1)):V+=[A[g] for g in t];N+=[m]*3;C+=[cl(c[i+(g>1)]*(k0 if g in(0,3) else k1)) for g in t]
    a=np.linspace(0,TA,17)
    for q0,q1 in zip(a[:-1],a[1:]):
        for r0,r1,c0,c1 in((0,1.7,c[6],c[3]),(1.7,3.4,c[3],lin('#1f5a60'))):
            P_=lambda r,t:(np.cos(t)*r*1.25,.1,3.0+np.sin(t)*r);V+=[P_(r0,q0),P_(r1,q1),P_(r1,q0),P_(r0,q0),P_(r0,q1),P_(r1,q1)];N+=[(0,1,0)]*6;C+=[c0,c1,c1,c0,c0,c1]
    R=np.random.RandomState(3);o=[K_(f,'#5a544a','rock',3600,((-9,-.1,-6.4),(9,11.6,2.6)),[(lambda p,n:sm(.2,.8,np.sin(p[1]*2.1+noise(p,.7,3)))*.5,'#383028'),(lambda p,n:sm(.4,.85,n[:,1]+.3*noise(p,.8,6))*.95,'#3c5422'),(lambda p,n:sm(3.2,1.7,np.abs(p[0]))*sm(-1,.6,p[2])*.7,'#22282a')],n=2.6e6),P(V,N,C,'wet')]+[ball((np.cos(i*2.4)*1.6,.35+.3*np.sin(i*3)**2,2.6+np.sin(i*2.4)*.7),(.5,.4,.5),None,'#dcecea','smoke',5,8) for i in range(9)]+[ball((np.cos(t)*4.4,.1,3.2+np.sin(t)*3.5),(.7,.5,.6),rot(ry=t),'#4a463e','rock',5,7) for t in np.linspace(-.4,3.5,10)]
    return jo(o+[tufts(R,150,0,1.3,('#1c3010','#54782a'),lambda R:(R.uniform(-7,7),R.uniform(10.2,10.9),R.uniform(-5,-.5)))]+hang([(-4.5,10.2,.2,2.4,1),(4.5,10.2,.2,2.4,1)],14,1.5,6,step=.6)(R))
def crys(c0,c1,seed=5,n=9,lean=.5,fat=1.,kind='wet'):
    def g_():
        V=[];N=[];C=[];R=np.random.RandomState(seed);a0,a1=lin(c0),lin(c1)
        for i in range(n):
            a=i*2.4;r=.12+.42*(i/n);L=R.uniform(.8,1.9)*(1-.35*i/n)+.25;w=(.12+.13*L*.5)*fat;d=np.array((np.sin(a)*lean*r*2,1,np.cos(a)*lean*r*2));d/=np.linalg.norm(d);B=basis(d,(1,0,0));b=np.array((np.sin(a)*r,-.05,np.cos(a)*r));Q=[b+(np.cos(k*1.0472)*B[:,0]+np.sin(k*1.0472)*B[:,1])*w for k in range(6)];U_=[q+d*L*.78 for q in Q];T=b+d*L
            for k in range(6):
                j=(k+1)%6
                for t,cc in(((Q[k],Q[j],U_[j]),(a0,a0,a1)),((Q[k],U_[j],U_[k]),(a0,a1,a1)),((U_[k],U_[j],T),(a1,a1,cl(a1*1.5)))):
                    m=np.cross(t[1]-t[0],t[2]-t[0]);m/=np.linalg.norm(m);u=t[0]-b-d*((t[0]-b)@d);m=m*np.sign(m@u) if abs(m@u)>1e-6 else m;V+=list(t);N+=[m]*3;C+=list(cc)
        return [P(V,N,C,kind)]
    return g_
def amber():return [K_(lambda p:smax(ell(p,(0,.75,0),(.7,.85,.55))+.05*noise(p,3,2),-p[1]-.02,.02),'#b8640c','wet',420,((-.9,-.1,-.8),(.9,1.8,.8)),[(lambda p,n:sm(.2,.9,n[:,1])*.7,'#e8a02c'),(lambda p,n:sm(.32,.18,np.hypot(np.hypot(p[0]-.05,(p[1]-.85)*.6),0*p[0]))*(n[:,2]>.3)*.9,'#3a1804')],n=3e5)]+[ball((np.cos(a)*.7,.1,np.sin(a)*.6),(.25,.2,.22),None,'#4b4a47','rock',5,7) for a in np.linspace(0,5.4,7)]
def skull(k=0):
    def g_():
        c='#b8aa86'
        def f(p):
            q=mir(p)
            if k==0:d=U(.2,box(p,(0,1.35,-.3),(.85,.75,.8),.35),tapbox(p,(0,1.25,.2),(0,1.05,2.7),(.72,.62),(.42,.36),.18));d=smin(d,tube(q,[(.55,2.0,-.3,.18),(.6,1.95,.6,.16),(.35,1.65,1.7,.12)],3),.12);d=smax(d,-ell(q,(.85,1.5,.25),(.35,.32,.36)),.08);d=smax(d,-ell(q,(.72,1.35,1.15),(.28,.26,.4)),.08);d=smax(d,-ell(q,(.35,1.35,2.5),(.16,.13,.22)),.05);j=U(.12,tapbox(p,(0,.38,-.5),(0,.2,2.3),(.7,.24),(.34,.14),.1),ell(q,(.68,.6,-.5),(.15,.5,.3)));return np.minimum(d,smax(j,-tapbox(p,(0,.5,-.3),(0,.45,2.1),(.48,.3),(.2,.2),.06),.05))+.025*noise(p,4,2)
            H=rot(rx=-.6);d=U(.2,tapbox(p,(0,1.0,-.2),(0,.6,2.2),(.62,.6),(.24,.3),.18),ell(q,(.55,.7,.4),(.25,.4,.4)));r=loc(p,(0,1.5,-.6),H);rr=np.hypot(r[0],r[1]*1.05);fr=np.maximum(rr-1.6-.08*np.cos(np.arctan2(r[0],r[1])*11),np.abs(r[2]+.12*rr*rr*.5)-.12);fr=np.maximum(fr,-ell([np.abs(r[0]),r[1],r[2]],(.8,.55,-.1),(.35,.45,.6)));d=smin(d,fr,.15);d=smax(d,-ell(q,(.6,1.2,.7),(.25,.24,.3)),.07);return smax(d,-p[1],.02)+.025*noise(p,4,2)
        o=[K_(f,c,'horn',2000,((-1.8,-.05,-2.0),(1.8,3.3,3.1)),[(lambda p,n:sm(.7,.0,p[1])*.6,'#4a3d2a'),(lambda p,n:sm(.2,.7,noise(p,2,4)+.4*n[:,1]-.2)*.55,'#4a5a28')],n=1.2e6)]
        if k==0:o.append(cones([((s*(.62-.3*t),.92-.02*i,.3+t*2.2),(s*(.6-.3*t),.62-.12*np.sin(i*2),.3+t*2.2),.085,(0,0,.05)) for s in(-1,1) for i,t in enumerate(np.linspace(0,1,10))]+[((s*(.55-.24*t),.45,.1+t*2.1),(s*(.55-.24*t),.68,.1+t*2.1),.07,(0,0,.04)) for s in(-1,1) for t in np.linspace(0,1,8)],'horn','#d8c9a0','#efe6cb',5,2))
        else:o.append(cones([((s*.42,1.35,.75),(s*.85,2.3,2.6),.2,(0,-.4,.2)) for s in(-1,1)]+[((0,1.0,1.7),(0,1.5,2.1),.16,(0,0,.05))],'horn','#a8976c','#d8c9a0',7,4))
        return o+[tufts(np.random.RandomState(2),30,1.5,.5)]
    return g_
def ribs():
    o=[];c='#b8aa86'
    for i in range(9):
        z=-3.6+i*.9;h=3.6*np.sin(.45+i*.3)+.4
        for s in(-1,1):o.append(tb(spline([(0,h*.98,z,.16),(s*h*.5,h*.97,z+.05,.17),(s*h*.72,h*.5,z+.2,.14),(s*h*.55,-.05,z+.45,.07)],3),c,6,'horn'))
    o.append(tb([(0,.3,-7.5,.08),(0,1.4,-5.8,.18),(0,3.0,-3.6,.3),(0,4.0,-.2,.34),(0,3.6,2.8,.3),(0,2.4,4.8,.22),(0,1.4,6.0,.16)],'#c8ba94',7,'horn'));o+=[ball((0,np.interp(z,(-7,-3.6,-.2,2.8,5.5),(.5,3.05,4.05,3.65,1.8)),z),(.24,.34,.24),None,'#a89a76','horn',5,7) for z in np.linspace(-6,5,15)]
    s=skull(0)();[setattr(x,'V',x.V*.8+np.array((0,.2,6.0))) for x in s if isinstance(x,P)];return jo(o)+[tufts(np.random.RandomState(2),70,0,.9,at=lambda R:(R.uniform(-2.6,2.6),0,R.uniform(-5,5)))]
def eggs(c,sp,n=1,br=0):
    def g_():
        o=[]
        for i,(x,z,k,t) in enumerate(((0,0,1,0),(.85,.3,.9,.3),(-.2,.9,.85,-.35),(.7,-.65,.8,.5))[:n]):
            R=rot(rz=t,rx=t*.6);c0=np.array((x,.6*k,z));f=lambda p,R=R,c0=c0,k=k:(lambda q:ell([q[0],np.where(q[1]>0,q[1]*.78,q[1]),q[2]],(0,0,0),(.52*k,.6*k,.52*k)))(loc(p,c0,R))
            if br:f0=f;f=lambda p,f0=f0:np.maximum(np.abs(f0(p)+.03)-.03,p[1]-(.62+.16*np.abs(((np.arctan2(p[0],p[2])*7/TA)%1)-.5)*2))
            o.append(K_(f,c,'horn',360,(tuple(c0-.95),tuple(c0+1.05)),[(lambda p,n_,i=i:sm(.15,.4,noise(p,7,3+i))*.85,sp),(lambda p,n_:sm(.4,.05,p[1])*.6,'#3a3020')],n=1.6e5))
        return o+([K_(lambda p:np.maximum(np.abs(ell(p,(.95,.12,.3),(.5,.42,.5))+.03)-.03,p[1]-.24),c,'horn',200,((.3,-.1,-.4),(1.6,.5,1)),[],n=8e4)] if br else [tufts(np.random.RandomState(1),22,.8,.4,('#4a4020','#8a7440'))])
    return g_
def clam():
    f=lambda s:(lambda p:(lambda q:smax(np.abs(ell(q,(0,0,.35),(1.05,.5+.05*np.cos(np.arctan2(p[0],p[2]+.6)*11),1.0)))-.05,-q[1]*1.,.03))((lambda r:[r[0],r[1]*s,r[2]])(loc(p,(0,.42,-.5),rot(rx=-.42 if s>0 else .0)))))
    return [K_(f(1),'#c8b8a0','horn',600,((-1.2,.2,-1.3),(1.2,1.9,1.3)),[(lambda p,n:sm(.2,.8,np.sin(np.arctan2(p[0],p[2]+.6)*11))*.6,'#7a4a5a')],n=4e5),K_(f(-1),'#c8b8a0','horn',600,((-1.2,-.2,-1.3),(1.2,.7,1.4)),[(lambda p,n:sm(.2,.8,np.sin(np.arctan2(p[0],p[2]+.6)*11))*.6,'#7a4a5a')],n=4e5),ball((0,.42,.15),.24,None,'#f0e8e4','eye',8,11),ball((0,.3,.0),(.8,.12,.75),None,'#b86a78','wet',5,10)]
def conch():
    """a big sea shell lying on its side: whorls getting smaller to the tip, knobs around them, pink inside"""
    W=[(.18,.62),(-.32,.5),(-.72,.37),(-1.03,.26),(-1.27,.17),(-1.45,.09)];f=lambda p:np.minimum(U(.06,*[ell(p,(0,.55,z),(r,r,r*.62)) for z,r in W]),U(.1,ell(p,(.12,.45,.55),(.42,.42,.75)),ell(p,(.3,.3,.35),(.5,.3,.5))))
    return [K_(lambda p:smax(f(p),-ell(p,(.42,.38,.55),(.26,.2,.5)),.05)+.02*noise(p,6,2),'#c08a5c','horn',900,((-.9,-.12,-1.7),(1.1,1.4,1.5)),[(lambda p,n:sm(.2,.7,np.sin(p[2]*13+1.2*p[1]))*.6,'#e6cfa6'),(lambda p,n:sm(.05,-.06,ell(p,(.42,.38,.55),(.36,.3,.6)))*.95,'#d0705e')],n=6e5),cones([((np.cos(a)*.56,.55+np.sin(a)*.56,.12),(np.cos(a)*.78,.55+np.sin(a)*.78,.02),.1,(0,0,0)) for a in np.linspace(.2,3.0,6)],'horn','#c08a5c','#f0e0c0',5,1)]
def star(c='#b85a2c'):return lambda:[K_(lambda p:(lambda a,r:smax(r-(.32+.5*np.abs(np.cos(a*2.5))**3),np.abs(p[1]-.1)-.13*np.clip(1.15-r,0,1),.06))(np.arctan2(p[2],p[0]),np.hypot(p[0],p[2]))+.015*noise(p,9,2),c,'horn',340,((-1,-.1,-1),(1,.4,1)),[(lambda p,n:sm(.3,.6,noise(p,12,3))*.7,'#e8c090')],n=2e5)]
def drift():
    f=lambda p:U(.12,tube(p,[(-2.0,.22,0,.13),(-.8,.35,.15,.24),(.6,.3,-.1,.26),(1.8,.55,.1,.14),(2.4,1.0,.2,.05)],4),tube(p,[(-.4,.3,.1,.16),(-.7,.9,.3,.1),(-1.1,1.4,.2,.04)],3),tube(p,[(.9,.35,0,.14),(1.2,.3,-.6,.1),(1.6,.5,-1.1,.04)],3))+.03*noise(p,5,2);return [K_(f,'#a09078','bark',700,((-2.3,-.05,-1.3),(2.6,1.6,.7)),[(lambda p,n:sm(.2,.9,-noise(p,4,4))*.6,'#5a4c3c')],n=5e5)]
def termite():return [K_(lambda p:U(.25,rc(p,(0,0,0),(.1,3.2,0),.85,.16),rc(p,(.6,0,.3),(.75,1.9,.35),.5,.12),rc(p,(-.6,0,-.1),(-.8,2.3,-.2),.55,.12),rc(p,(0,0,-.6),(0,1.6,-.7),.5,.1))+.09*noise(p,3,3)+.05*np.abs(noise(p,7,2)),'#8a5a3a','rock',900,((-1.7,-.05,-1.5),(1.6,3.7,1.4)),[(lambda p,n:sm(.2,.8,noise(p,5,4))*.6,'#4a2c1a')],n=6e5)]
def spring():return pool('#3a9a9a','#c8a040','#c8742c','wet',4,'#8a7a5c',0)()
def meteor():return [K_(lambda p:smax(np.hypot(p[0],p[2])*.35+p[1]-.95+.35*np.exp(-((np.hypot(p[0],p[2])-2.0)/.6)**2)*-1,-ell(p,(0,1.0,0),(1.7,.9,1.7)),.2)*.7+.05*noise(p,3,2),'#3a322c','rock',700,((-3.2,-.05,-3.2),(3.2,1.4,3.2)),[(lambda p,n:sm(1.6,.6,np.hypot(p[0],p[2]))*.8,'#120e10')],n=4e5)]+boulder(9,'#2a2630','#4a3a5a','#0e0c10',1.,18,.5,1,700,'#50c8ff',(.75,.7,.7),0)()
def ice(seed=3):return lambda:[K_(lambda p:smax(np.minimum.reduce([smax(np.abs(p[0]-x)*.85+np.abs(p[2]-z)*.6+(p[1]-h)*.32,(np.abs(p[0]-x)*.4+np.abs(p[2]-z)*.95+(p[1]-h)*.32),.05) for x,z,h in((0,0,3.4),(.9,.3,2.2),(-.8,.4,2.6),(.2,-.9,1.9),(-.5,-.7,1.6))])*.8,-p[1],.02)+.03*noise(p,3,seed),'#8ab4c8','wet',420,((-2.3,-.05,-2.3),(2.4,3.6,2.3)),[(lambda p,n:sm(1.2,.0,p[1])*.7,'#3a5c7a'),(lambda p,n:sm(.3,.7,n[:,1])*.9,'#e4eef4')],n=4e5)]
def snowman():
    """someone was here before you: a little dinosaur made of snow"""
    f=lambda p:U(.12,ell(p,(0,.75,0),(.8,.75,.85)),ell(p,(0,1.75,.25),(.48,.45,.5)),tapbox(p,(0,1.72,.4),(0,1.62,1.05),(.32,.24),(.2,.14),.12),tube(p,[(0,.5,-.6,.4),(0,.3,-1.3,.2),(0,.4,-1.8,.05)],3))+.03*noise(p,3,2)
    return [K_(f,'#ccd6e0','horn',800,((-1,-.05,-1.95),(1,2.4,1.3)),[(lambda p,n:sm(.1,-.6,n[:,1])*.5,'#8496ac')],n=5e5)]+[ball((s*.24,1.9,.62),.07,None,'#15100c','eye',6,8) for s in(-1,1)]+[tb([(s*.6,1.05,.3,.05),(s*1.1,1.3,.5,.035),(s*1.35,1.55,.5,.02)],'#4a3826',4) for s in(-1,1)]+[cones([((0,1.55-.4*i,-.2-.35*i),(0,1.95-.42*i,-.45-.35*i),.13,(0,0,0)) for i in range(4)],'horn','#8a5a30','#c89a5a',5,1),ring((0,1.35,.12),.5,.1,'#a83a22',1,12,'rock')]
def skelet():return ribs()
M_=lambda n,f:(n,f,1)
MODELS=dict(jeep=M_('Jeep',jeep()),jeep2=M_('Safari Jeep',jeep('#8a7a50','#a8966a','#3a3a30',0,1)),jeep3=M_('Red Jeep',jeep('#7a2a1a','#943a26','#c8b890',0,1)),wreck=M_('Overgrown Jeep',wreck),truck=M_('Camp Truck',truck),quad=M_('Quad',quad),tent=M_('Tent',tent()),tent2=M_('Blue Tent',tent('#3a5a6a','#243c4a')),bigtent=M_('Camp Tent',tent('#8a8462','#5a5640',1)),
 crate=M_('Crate',crate()),crate2=M_('Green Crate',crate('#4e5a38','#d8d0b8')),crates=M_('Supply Crates',crates),barrel=M_('Barrel',barrel()),barrel2=M_('Blue Barrel',barrel('#2c5068')),barrels=M_('Barrels',barrels),tower=M_('Watchtower',tower),fence=M_('Tall Fence',fence()),fence2=M_('Broken Fence',fence(1)),gate=M_('Island Gate',gate),genr=M_('Generator',genr),flood=M_('Floodlight',flood),fire=M_('Campfire',fire),table=M_('Map Table',table),
 chair=M_('Camp Chair',chair()),lantern=M_('Lantern',lantern),mast=M_('Radio Mast',mast),sign=M_('Dino Sign',sign()),sign2=M_('Camp Sign',sign('#7a5e3c',0)),cooler=M_('Cooler',cooler),pack=M_('Backpack',pack),cage=M_('Empty Cage',cage),boat=M_('Motor Boat',boat),dock=M_('Old Dock',dock),balloon=M_('Hot Air Balloon',balloon),plane=M_('Lost Plane',plane),cabin=M_('Research Cabin',cabin),digger=M_('Digger',digger),dig=M_('Dig Site',ladder),
 pyramid=M_('Lost Temple',pyramid),pillar=M_('Stone Pillar',pillar()),pillar2=M_('Fallen Pillar',pillar(1)),head=M_('Stone Head',head),idol=M_('Raptor Idol',idol),arch=M_('Temple Gate',arch),torch=M_('Temple Torch',torch),wall=M_('Old Wall',wall()),wall2=M_('Low Ruin',wall(4,1)),altar=M_('Golden Egg Altar',altar),obelisk=M_('Glowing Obelisk',obelisk),disc=M_('Sun Disc',disc),bridge=M_('Rope Bridge',bridge),totem=M_('Skull Totem',spear),
 rock2=M_('Mossy Rock',boulder(5)),rock3=M_('Flat Rock',boulder(8,flat=.6)),rock4=M_('Tall Rock',boulder(11,flat=1.9,two=0,size=(1.1,1.1,1.0))),sandrock=M_('Sandstone',boulder(6,'#8a6a48','#b08c60','#4a3420',.85)),lavarock=M_('Lava Rock',boulder(7,'#262226','#3a3234','#0e0c0e',1.,18,.6,1)),lavarock2=M_('Hot Spike',boulder(12,'#262226','#3a3234','#0e0c0e',2.,18,.6,1,1300,'#ff5a12',(1.,1.1,1.),0)),snowrock=M_('Snowy Rock',boulder(9,'#5a6068','#dce4ec','#2a2e36',1.,14,.97)),
 basalt=M_('Basalt Columns',basalt),spire=M_('Rock Spire',spire(1)),spire2=M_('Red Spire',spire(4,'#7a4c34','#a07048',8.)),rarch=M_('Rock Arch',rarch),mount=M_('Green Mountain',mount(3,'#544c42','#38322c','#40542a',0,14)),mount2=M_('Snow Mountain',mount(6,'#4e525c','#30343e','#dfe7ef',.55,15)),mount3=M_('Burnt Mountain',mount(9,'#2c2628','#161214','#4a3c3a',0,13,1)),mount4=M_('Red Mountain',mount(12,'#6e4632','#4a2c20','#8a6a48',.3,13)),
 smallvol=M_('Small Volcano',smallvol()),smallvol2=M_('Sleeping Volcano',smallvol(5,0)),geyser=M_('Geyser',geyser),tar=M_('Tar Pit',pool('#0c0a0c','#1c1618','#3a322c')),lavapool=M_('Lava Pool',pool('#ffb030','#ff3c06','#3a2c2a','lava',6,'#1c1618',0)),spring=M_('Hot Spring',spring),fall=M_('Waterfall',fall),
 crys_b=M_('Blue Crystals',crys('#0c2440','#3a9ad8',7)),crys_g=M_('Green Crystals',crys('#0c3420','#4ac878',9,7,.7)),crys_o=M_('Sun Crystals',crys('#4a1c06','#e88a1c',11,8,.4,1.3)),amber=M_('Amber',amber),skull=M_('T. Rex Skull',skull(0)),skull2=M_('Horned Skull',skull(1)),ribs=M_('Giant Ribs',ribs),
 egg_b=M_('Blue Egg',eggs('#4a7a8a','#1c3440')),egg_r=M_('Red Egg',eggs('#a04a34','#4a1810')),egg_s=M_('Raptor Eggs',eggs('#8a9a78','#3a4a2c',4)),egg_g=M_('Golden Egg',eggs('#c8902c','#7a4c10')),egg_x=M_('Hatched Egg',eggs('#c8bc98','#5a4a34',1,1)),clam=M_('Pearl Clam',clam),conch=M_('Sea Shell',conch),star=M_('Starfish',star()),star2=M_('Violet Starfish',star('#7a3a7a')),drift=M_('Driftwood',drift),termite=M_('Termite Hill',termite),meteor=M_('Meteor',meteor),ice=M_('Ice Spikes',ice()),snowdino=M_('Snow Dino',snowman))
