"""Dino Island: the first ten models. Every model: function -> list of solids (see sculpt.py). MODELS = {id: (name, function, metres high in the game)}"""
import numpy as np
from sculpt import *
def eyes(x,y,z,r,out=.55,hi=1):
    """big shiny toy eyes, with their light"""
    f=lambda p:ell(mir(p),(x,y,z),(r*.8,r,r*.9))
    L=[S(f,'eye',420,((-x-r,y-r*1.2,z-r*1.2),(x+r,y+r*1.2,z+r*1.2)),n=5e5)]
    if hi:
        def g(p):return np.minimum(*[ell(p,(s*(x+r*.5*out)+r*.12,y+r*.45,z+r*.62),r*.27) for s in(-1,1)])
        L.append(S(g,'white',160,((-x-r*1.4,y,z),(x+r*1.4,y+r,z+r*1.2)),n=5e5))
    return L
def spots(p,C):
    return np.maximum.reduce([c[3]-np.sqrt((p[0]-c[0])**2+(p[1]-c[1])**2+(p[2]-c[2])**2) for c in C])
def many(L):return lambda p:np.minimum.reduce([f(p) for f in L])

def trex():
    def f(p):
        q=mir(p)
        body=tube(p,[(0,2.75,-.5,1.02),(0,3.0,.45,1.18),(0,3.75,1.15,.88),(0,4.65,1.6,.75)],4,.3)
        tail=tube(p,[(0,2.75,-.6,.95),(0,2.35,-1.9,.68),(0,2.2,-3.1,.42),(0,2.6,-4.2,.2),(0,3.15,-4.8,.07)],4,.15)
        head=U(.45,ell(p,(0,5.15,1.85),(.98,.88,.95)),box(p,(0,5.0,2.85),(.74,.44,.95),.4),ell(p,(0,5.3,3.45),(.55,.3,.35)))
        head=smin(head,ell(q,(.55,5.72,2.05),(.34,.2,.5)),.2)
        jaw=box(p,(0,4.17,2.55),(.6,.24,.95),.22,rot(rx=.2));jaw=U(.3,jaw,ell(p,(0,4.45,1.75),(.74,.5,.6)))
        head=smin(head,jaw,.12)
        leg=U(.3,ell(q,(.88,2.2,-.25),(.62,1.05,.9),rot(rx=-.25)),tube(q,[(.95,1.55,.15,.46),(1.0,.95,-.3,.33),(1.0,.35,.0,.34)],4,.1))
        foot=U(.18,leg,*[tube(q,[(1.0,.3,.05,.3),(1.0+a*.36,.22,.8-abs(a)*.12,.21)],2) for a in(-1,0,1)])
        arm=U(.12,tube(q,[(.86,3.55,1.35,.27),(1.12,3.1,1.65,.19),(1.0,3.05,2.0,.16)],3,.05),tube(q,[(1.0,3.05,1.98,.12),(.86,2.98,2.2,.08)],1),tube(q,[(1.0,3.05,1.98,.12),(1.1,2.96,2.2,.08)],1))
        bumps=np.minimum.reduce([ell(p,(0,y,z),(r*.55,r,r)) for y,z,r in[(5.0,.95,.2),(4.55,.55,.24),(4.15,.05,.27),(3.8,-.55,.27),(3.4,-1.2,.24),(3.02,-1.85,.2),(2.78,-2.5,.17)]])
        d=U(.32,body,tail,head);d=U(.14,d,foot,arm);return smin(d,bumps,.12)
    belly=lambda p:np.maximum(-tube(p,[(0,1.75,-1.7,.55),(0,1.85,-.4,.95),(0,2.4,1.1,1.0),(0,3.5,1.95,.68),(0,4.1,2.35,.6)],4),-ell(p,(0,3.86,2.75),(1.5,.4,1.5)))
    mouth=lambda p:-box(p,(0,4.5,2.9),(.5,.27,1.0),.12,rot(rx=.1))
    stripes=lambda p:np.minimum(np.sin(p[2]*4.6+.55*np.abs(p[0])*2.4+p[1]*.9)*.2-.05,(p[1]-(2.75+np.clip(p[2],-6,.9)*.2+np.clip(p[2]-.9,0,9)*1.2))*.5);st0=stripes;stripes=lambda p:np.minimum(st0(p),1.0-p[2])
    L=[S(f,'green',5200,((-1.8,-.05,-5),(1.8,6.1,4.1)),[(stripes,'green2',.12),(belly,'cream',.14),(mouth,'pink',.1)])]
    T=[]
    for s in(-1,1):
        for z,h in[(3.62,.23),(3.3,.17),(2.98,.21),(2.66,.15)]:T.append((( s*.53 if z<3.6 else s*.42),4.66,z,h))
    def teeth(p):
        up=[rc(p,(x,y,z),(x*.97,y-h,z),.115,.035) for x,y,z,h in T]
        lo=[rc(p,(s*.44,4.3+(z-2.5)*-.18,z),(s*.44,4.47+(z-2.5)*-.18,z),.095,.03) for s in(-1,1) for z in(3.2,2.85,2.5)]
        return np.minimum.reduce(up+lo)
    claws=lambda p:np.minimum.reduce([rc(mir(p),(1.0+a*.4,.2,.9-abs(a)*.12),(1.0+a*.46,.1,1.13-abs(a)*.14),.13,.035) for a in(-1,0,1)]+[rc(mir(p),(.85,2.97,2.2),(.8,2.86,2.33),.07,.02),rc(mir(p),(1.11,2.95,2.2),(1.12,2.84,2.33),.07,.02)])
    nose=lambda p:ell(mir(p),(.2,5.44,3.7),(.07,.06,.09))
    L+=[S(teeth,'white',700,((-.75,4.1,2.2),(.75,4.85,3.9))),S(claws,'white',620,((-1.7,0,.6),(1.7,3.2,2.5))),S(nose,'dark',80,((-.35,5.3,3.5),(.35,5.6,3.9)),n=2e5)]
    return L+eyes(.8,5.32,2.35,.33)

def longneck():
    def f(p):
        q=mir(p)
        body=ell(p,(0,3.45,-.1),(1.55,1.45,2.25))
        neck=tube(p,[(0,3.9,1.2,1.15),(0,5.2,2.3,.82),(0,7.0,2.85,.6),(0,8.8,2.95,.52),(0,9.7,3.2,.55)],5,.2)
        tail=tube(p,[(0,3.5,-1.6,1.1),(0,2.7,-3.3,.68),(0,1.75,-4.9,.4),(0,1.5,-6.3,.2),(0,1.95,-7.3,.08)],5,.2)
        head=U(.35,ell(p,(0,9.95,3.4),(.72,.66,.8)),ell(p,(0,9.72,4.15),(.6,.42,.6)),ell(p,(0,10.55,3.35),(.28,.24,.4)))
        legs=U(.1,tube(q,[(1.0,3.0,1.2,.78),(1.12,1.6,1.35,.56),(1.12,.42,1.35,.6)],3,.1),tube(q,[(1.0,3.0,-1.4,.88),(1.14,1.6,-1.35,.58),(1.14,.42,-1.35,.62)],3,.1))
        legs=np.maximum(legs,-p[1]-.0)
        return U(.35,smin(body,neck,.7),tail,head,legs)
    belly=lambda p:-tube(p,[(0,1.2,-3.6,.4),(0,1.55,-1.6,1.05),(0,2.1,.6,1.35),(0,3.4,2.6,.9),(0,5.2,3.2,.55),(0,7.0,3.45,.42),(0,8.8,3.5,.36),(0,9.35,3.95,.34)],4)
    C=[(0.0,4.95,-.2,.52),(.95,4.6,.55,.42),(-.95,4.6,-.6,.46),(.9,4.45,-1.1,.36),(-1.0,4.55,.75,.36),(.0,4.75,1.05,.36),(0,4.4,-1.75,.45),(.55,3.9,-2.4,.26),(-.5,3.6,-2.8,.26),(0,3.2,-3.5,.3),(.4,5.9,1.75,.3),(-.45,6.6,2.35,.26),(.35,7.4,2.42,.24),(-.3,8.2,2.45,.21),(1.5,3.9,-.3,.3),(-1.52,3.9,.1,.32),(1.35,4.0,1.4,.22),(-1.3,3.85,-1.4,.28)]
    mouth=lambda p:.035-np.abs(p[1]-(9.66+.10*np.abs(p[0])*2-.12*(p[2]-4.2)))-np.maximum(0,4.05-p[2])*2
    nails=lambda p:np.minimum.reduce([ell(mir(p),(1.12+a*.33,.18,z0+.52-abs(a)*.16),(.15,.17,.12)) for a in(-1,0,1) for z0 in(1.37,-1.31)])
    nose=lambda p:ell(mir(p),(.2,10.0,4.6),(.06,.06,.06))
    return [S(f,'blue',4600,((-2.1,0,-7.6),(2.1,11,4.9)),[(lambda p:spots(p,C),'blue2',.13),(belly,'cream',.16),(mouth,'dark',.05)],n=3e6),S(nails,'cream2',500,((-1.8,0,-1.2),(1.8,.5,2.1))),S(nose,'dark',60,((-.3,9.9,4.4),(.3,10.1,4.8)),n=2e5)]+eyes(.6,10.05,3.75,.3)

def trike():
    H=rot(rx=-.42)
    def frillf(p):
        q=loc(p,(0,3.1,1.45),H);a=np.arctan2(q[0],q[1]);R=1.62*(1+.05*np.cos(a*9));d=np.hypot(q[0],q[1]*1.08)-R;w=np.abs(q[2]+.12*(q[0]**2+q[1]**2)*.6)-.17+.1
        return np.sqrt(np.maximum(d+.1,0)**2+np.maximum(w,0)**2)+np.minimum(np.maximum(d+.1,w),0)-.1
    def f(p):
        q=mir(p)
        body=U(.5,ell(p,(0,2.15,-.7),(1.42,1.32,1.95)),ell(p,(0,2.1,.7),(1.05,1.05,1.0)))
        tail=tube(p,[(0,2.2,-2.0,.9),(0,1.7,-3.1,.5),(0,1.35,-3.95,.22),(0,1.45,-4.4,.08)],4,.2)
        head=U(.4,ell(p,(0,2.3,2.0),(1.0,.92,1.05)),ell(p,(0,1.95,2.95),(.62,.6,.62)))
        cheek=ell(q,(.95,1.95,1.85),(.28,.34,.36))
        legs=U(.1,tube(q,[(.85,1.8,.55,.6),(.98,1.0,.7,.45),(.98,.38,.75,.5)],3,.1),tube(q,[(.85,1.9,-1.6,.75),(1.0,1.0,-1.65,.48),(1.0,.38,-1.6,.53)],3,.1))
        d=U(.3,body,tail,legs);d=smin(d,head,.35);d=smin(d,cheek,.2);return smin(d,frillf(p),.16)
    def disc(p):
        q=loc(p,(0,3.1,1.45),H);return np.minimum(1.2-np.hypot(q[0],q[1]*1.05),q[2]+.02)
    def rays(p):
        q=loc(p,(0,3.1,1.45),H);a=np.arctan2(q[0],q[1]);r=np.hypot(q[0],q[1]);return np.minimum(np.minimum((np.cos(a*6)-.45)*r*.17,1.08-r),np.minimum(q[2]+.02,r-.3))
    belly=lambda p:-tube(p,[(0,.95,-2.7,.5),(0,1.05,-.8,1.0),(0,1.15,1.0,.8),(0,1.35,2.6,.62)],4)
    back=lambda p:np.minimum(np.sin(p[2]*4.2+np.abs(p[0])*1.2)*.2-.06,np.minimum((p[1]-2.75-np.minimum(p[2]+1.8,0)*.75)*.5,.95-p[2]))
    def knobs(p):
        o=[]
        for i in range(-5,6):
            a=i*.42;q=np.array([np.sin(a)*1.66,np.cos(a)*1.54,-.2]);c=H@q+np.array([0,3.1,1.45])
            if c[1]>2.0:o.append(rc(p,c,c+H@np.array([np.sin(a)*.2,np.cos(a)*.2,-.02]),.2,.07))
        return np.minimum.reduce(o)
    horns=lambda p:np.minimum(tube(mir(p),[(.5,2.95,2.35,.25),(.66,3.5,2.75,.2),(.72,3.95,3.35,.12),(.7,4.2,4.0,.04)],3),tube(p,[(0,2.4,3.25,.22),(0,2.75,3.5,.14),(0,3.0,3.62,.05)],2))
    beak=lambda p:np.maximum(U(.2,ell(p,(0,1.93,3.25),(.47,.44,.42)),rc(p,(0,1.85,3.4),(0,1.55,3.62),.25,.1)),0*p[0]-9)
    nails=lambda p:np.minimum.reduce([ell(mir(p),(x+a*.27,.16,z0+.42-abs(a)*.13),(.13,.15,.11)) for a in(-1,0,1) for x,z0 in((.98,.78),(1.0,-1.57))])
    return [S(f,'orange',5000,((-2.1,0,-4.6),(2.1,5.1,3.8)),[(disc,'yellow',.12),(rays,'red',.1),(back,'orange2',.13),(belly,'cream',.14)]),S(horns,'white',700,((-1.1,2.0,2.0),(1.1,4.5,4.2)),n=9e5),S(knobs,'white',620,((-2.2,1.7,-.4),(2.2,5.4,2.2)),n=9e5),S(beak,'cream2',380,((-.6,1.3,2.7),(.6,2.5,3.9)),n=6e5),S(nails,'cream2',420,((-1.6,0,-1.4),(1.6,.4,1.5)))]+eyes(.8,2.5,2.6,.29)

def runner():
    """the small one that runs away"""
    def f(p):
        q=mir(p)
        body=tube(p,[(0,1.5,-.45,.5),(0,1.6,.1,.56),(0,1.95,.42,.38),(0,2.4,.6,.33)],4,.15)
        tail=tube(p,[(0,1.5,-.6,.42),(0,1.55,-1.3,.25),(0,1.75,-2.0,.13),(0,2.1,-2.5,.05)],4,.08)
        head=U(.25,ell(p,(0,2.72,.72),(.58,.52,.58)),box(p,(0,2.55,1.25),(.32,.22,.42),.2))
        def leg(x,a,b,c,d):return U(.12,ell(p,(x,1.3,-.2),(.27,.45,.36)),tube(p,[a,b,c],3,.05),tube(p,[c,d],1),rc(p,(d[0],d[1],d[2]),(d[0]+.14,d[1]-.02,d[2]+.2),.11,.07),rc(p,(d[0],d[1],d[2]),(d[0]-.14,d[1]-.02,d[2]+.2),.11,.07))
        L=leg(.38,(.38,1.1,-.05,.2),(.42,.75,.45,.13),(.42,.3,.35,.11),(.42,.13,.62,.12));R=leg(-.38,(-.38,1.1,-.3,.2),(-.42,.85,-.75,.13),(-.42,.62,-1.05,.11),(-.42,.4,-1.0,.12))
        arm=tube(q,[(.42,1.95,.55,.13),(.62,1.75,.8,.09),(.55,1.85,1.02,.08)],3,.03)
        return U(.1,U(.2,body,tail,head),L,R,arm)
    belly=lambda p:-tube(p,[(0,1.0,-.6,.3),(0,1.12,.2,.42),(0,1.65,.85,.33),(0,2.2,1.05,.26),(0,2.36,1.5,.24)],4)
    stripes=lambda p:np.minimum(np.sin(p[2]*8.5+np.abs(p[0])*2.5)*.09-.02,np.minimum((p[1]-1.72)*.5,.25-p[2]))
    mask=lambda p:-ell(mir(p),(.52,2.8,1.0),(.3,.3,.36))
    mouth=lambda p:.022-np.abs(p[1]-(2.47+np.abs(p[0])*.12))-np.maximum(0,1.12-p[2])*2
    def feather(p,a,b,w):
        a,b=A(*a),A(*b);c=(a+b)/2;d=b-a;l=np.linalg.norm(d);d=d/l;side=np.cross(d,(1,0,0));side/=np.linalg.norm(side);R=np.stack([np.cross(d,side),d,side],1);q=loc(p,c,R)
        w=w*(1+.55*np.clip(q[1]/l,-.6,.5));return ell([q[0],q[1],q[2]/w*.2],(0,0,0),(.075,l*.55,.2))*.6
    crest=lambda p:np.minimum.reduce([feather(p,(x*.35,3.05,z+.1),(x,y,z-.5),.2) for x,y,z in((0,3.85,.75),(.13,3.75,.35),(-.13,3.65,.1),(0,3.4,-.12))])
    tuft=lambda p:np.minimum.reduce([feather(p,(0,2.0,-2.35),(x,y,-3.0),.15) for x,y in((0,2.75),(.16,2.45),(-.16,2.2))])
    return [S(f,'purple',2300,((-.9,0,-2.7),(.9,3.4,1.8)),[(stripes,'purple2',.08),(mask,'yellow',.06),(belly,'cream',.08),(mouth,'dark',.03)],n=1.6e6),S(crest,'red',420,((-.5,2.8,-1.2),(.5,4.2,1.1)),n=6e5),S(tuft,'red',300,((-.5,1.7,-3.4),(.5,3.1,-2.1)),n=5e5)]+eyes(.44,2.82,1.04,.24)

def turtle():
    rng=np.random.RandomState(3);n=26;G=(1+5**.5)/2;SE=[]
    for i in range(n):
        y=1-(i+.5)/n*1.05;a=2*np.pi*i/G;r=np.sqrt(max(0,1-y*y));SE.append((np.cos(a)*r,y,np.sin(a)*r))
    def cells(p):
        q=np.stack([p[0]/2.35,(p[1]-1.35)/1.75,(p[2]+.2)/2.7]);q=q/np.maximum(np.sqrt((q**2).sum(0)),1e-6);d=np.sort(np.stack([sum((q[i]-s[i])**2 for i in range(3))**.5 for s in SE]),0);return d[1]-d[0]
    def shell(p):
        d=ell(p,(0,1.35,-.2),(2.35,1.75,2.7));d=smax(d,1.12-p[1],.2);return d-.16*np.clip(cells(p)*4.2,0,1)*np.clip((p[1]-1.3)*2,0,1)
    rim=lambda p:np.sqrt((np.hypot(p[0]/2.45,(p[2]+.2)/2.8)-1)**2*6.2+((p[1]-1.25)*1.0)**2)-.27
    def skin(p):
        q=mir(p)
        neck=tube(p,[(0,1.25,1.7,.75),(0,1.5,2.7,.6),(0,2.0,3.35,.6)],3,.2);head=U(.3,ell(p,(0,2.3,3.6),(.82,.75,.85)),ell(p,(0,2.05,4.2),(.6,.45,.5)))
        legs=U(.1,tube(q,[(1.5,1.1,1.35,.6),(2.15,.6,1.75,.5),(2.35,.32,1.95,.5)],3,.1),tube(q,[(1.4,1.1,-1.8,.6),(1.95,.6,-2.25,.48),(2.1,.32,-2.4,.48)],3,.1))
        under=ell(p,(0,1.05,-.2),(2.15,.55,2.45));tail=rc(p,(0,1.0,-2.6),(0,.7,-3.4),.35,.1);return np.maximum(U(.25,neck,head,legs,under,tail),-p[1])
    groove=lambda p:np.minimum(.16-cells(p),(p[1]-1.45))*.5
    moss=lambda p:np.maximum(.75+.22*noise(p,3,4)-np.sqrt((p[0]-.5)**2+(p[2]+.4)**2),.4+.15*noise(p,3,5)-np.sqrt((p[0]+1.0)**2+(p[2]-.9)**2+(p[1]-2.55)**2*.4))*.6
    C=[(.6,2.75,3.3,.16),(-.62,2.7,3.35,.14),(0,2.98,3.35,.18),(.25,1.85,2.6,.0),(2.3,.95,1.8,.2),(-2.25,.95,1.75,.17),(2.5,.6,2.2,.14),(-2.5,.6,2.15,.14),(1.95,.9,-2.3,.2),(-1.95,.9,-2.25,.2)]
    mouth=lambda p:.03-np.abs(p[1]-(1.98+.16*np.abs(p[0])))-np.maximum(0,4.05-p[2])*2
    cap=lambda p:np.minimum.reduce([np.maximum(ell(p,c,(r,r*.75,r)),c[1]-p[1]-r*.05) for c,r in(((.55,3.72,-.45),.42),((1.02,3.3,-.1),.27),((.25,3.42,-1.0),.24))])
    stem=lambda p:np.minimum.reduce([rc(p,(c[0],c[1]-.75,c[2]),c,r*.42,r*.32) for c,r in(((.55,3.75,-.45),.42),((1.02,3.32,-.1),.27),((.25,3.44,-1.0),.24))])
    dots=lambda p:spots(p,[(.55,4.05,-.45,.12),(.8,3.92,-.25,.09),(.32,3.92,-.2,.09),(.72,3.9,-.72,.09),(.28,3.88,-.65,.08),(1.02,3.52,-.1,.08),(1.2,3.42,0,.05),(.25,3.62,-1.0,.07),(.1,3.52,-.9,.05)])
    nails=lambda p:np.minimum.reduce([ell(mir(p),(x+a*.26,.16,z+(.42-abs(a)*.1)*s),(.13,.14,.12)) for a in(-1,0,1) for x,z,s in((2.42,1.98,1),(2.15,-2.36,-1))])
    return [S(shell,'teal',2600,((-2.6,1,-3.1),(2.6,3.4,2.7)),[(groove,'teal2',.08),(moss,'moss',.1)]),S(rim,'sand',900,((-2.95,.9,-3.4),(2.95,1.6,3.0))),S(skin,'lime',2300,((-3,0,-3.6),(3,3.2,4.8)),[(lambda p:spots(p,C),'moss',.07),(mouth,'dark',.03)]),S(stem,'cream',220,((-.1,2.5,-1.3),(1.4,4,.2)),n=5e5),S(cap,'red',520,((-.1,3.0,-1.4),(1.5,4.3,.2)),[(dots,'white',.05)],n=6e5),S(nails,'cream2',420,((-2.9,0,-3),(2.9,.4,2.6)))]+eyes(.68,2.42,3.98,.26)

def leaf(p,base,yaw,L,W,up,droop,th,notch=0,fold=.35,curl=0):
    """one arched leaf: along s, across w; notch: how many cuts at the edges"""
    c,s=np.cos(yaw),np.sin(yaw);x,y,z=p[0]-base[0],p[1]-base[1],p[2]-base[2];u=x*s+z*c;w=x*c-z*s;t=np.clip(u/L,-.1,1.15)
    prof=np.sqrt(np.clip(t*(1-t)*4,0,1))*(1-.35*t);a=np.abs(w)
    if notch:
        k=(t-a/L*1.1)*notch;tri=np.abs((k%1)-.5)*2;prof=prof*(1-.4*tri*np.clip(a/(W*.25),0,1))
    d=a-W*prof;h=y-(up*u-droop*u*u/L)+fold*a
    e=np.abs(h)/np.sqrt(1+(up-2*droop*t)**2+fold*fold)-th*(1-.55*t);o=np.maximum(-u,u-L)
    return np.maximum(np.maximum(d*.75,e),o)
def palm():
    def trunk(p):
        P=spline([(0,0,0,.62),(.25,1.6,0,.44),(.75,3.6,0,.36),(1.0,5.6,0,.33),(.95,7.2,0,.36)],8);d=None;b=np.zeros(p[1].shape)
        for a,c in zip(P[:-1],P[1:]):
            r=rc(p,a[:3],c[:3],a[3],c[3]);d=r if d is None else np.minimum(d,r)
        return U(.2,d-.07*((p[1]*1.35)%1),ell(p,(0,.05,0),(.95,.35,.95)))*.9
    rings=lambda p:.16-np.abs(((p[1]*1.35+.04)%1)-.02)*.74
    def top(k0,n,up,droop,L,seed):
        R=np.random.RandomState(seed);A=[(k0+i*2*np.pi/n+R.uniform(-.12,.12),L*R.uniform(.92,1.08),up*R.uniform(.85,1.15),droop*R.uniform(.9,1.1)) for i in range(n)]
        return lambda p:np.minimum.reduce([leaf(p,(.95,7.35,0),a,l,.78,u,d,.085,7,.42) for a,l,u,d in A])
    rib=lambda p:0*p[0]-1
    nuts=lambda p:np.minimum.reduce([ell(p,(.95+np.cos(a)*.42,7.0,np.sin(a)*.42),(.33,.36,.33)) for a in(.4,2.3,4.3)])
    core=lambda p:ell(p,(.95,7.35,0),(.34,.3,.34))
    return [S(trunk,'bark',1300,((-1.1,0,-1.1),(1.7,7.5,1.1)),[(rings,'bark2',.09)]),S(top(0,7,.55,1.25,3.7,1),'leaf',3000,((-3.6,4,-4.3),(5.3,8.6,4.3)),n=4e6),S(top(.45,5,1.05,1.15,3.0,2),'leaf2',2000,((-3,5.4,-3.6),(4.7,9,3.6)),n=4e6),S(nuts,'nut',420,((.0,6.5,-.9),(1.9,7.5,.9)),n=5e5),S(core,'leaf2',120,((.4,6.9,-.5),(1.5,7.8,.5)),n=2e5)]

def jungle():
    """a giant of the jungle: roots like walls, five crowns, hanging vines"""
    B=[(0,10.6,0,2.9,1.9),(2.7,8.9,.7,2.1,1.35),(-2.8,9.2,.3,2.2,1.4),(.5,8.5,2.6,1.9,1.2),(-.4,9.1,-2.6,2.2,1.4)];R=np.random.RandomState(5)
    def wood(p):
        a=np.arctan2(p[2],p[0]);r=np.hypot(p[0],p[2]);y=p[1]
        core=tube(p,[(0,0,0,1.15),(.15,3,.05,.86),(-.05,6,0,.78),(0,9,0,.7)],3,.2)
        roots=np.minimum.reduce([tube(p,[(np.cos(t)*.5,2.9,np.sin(t)*.5,.3),(np.cos(t)*1.15,1.2,np.sin(t)*1.15,.34),(np.cos(t+.15)*2.3,.22,np.sin(t+.15)*2.3,.3),(np.cos(t+.3)*3.0,.0,np.sin(t+.3)*3.0,.14)],3,.1) for t in(.2,1.35,2.6,3.9,5.1)])
        arms=np.minimum.reduce([tube(p,[(0,5.4,0,.55),(b[0]*.55,6.9,b[2]*.55,.4),(b[0],b[1]-.4,b[2],.34)],3,.1) for b in B[1:]])
        return smin(smin(core,roots,.5),arms,.35)+.05*np.sin(a*9+y*.7)*np.clip(r-.3,0,1)
    TU=[]
    for b in B:
        n=13 if b is B[0] else 9
        for i in range(n):
            y=1-1.35*(i+.5)/n;a=i*2.39996+b[0];t=np.sqrt(1-y*y);TU.append((b[0]+np.cos(a)*t*b[3]*.8,b[1]+y*b[4]*.8,b[2]+np.sin(a)*t*b[3]*.8,b[3]*R.uniform(.36,.46)))
    def crown(p):
        d=np.minimum.reduce([ell(p,b[:3],(b[3],b[4],b[3])) for b in B[:1]]);
        for b in B[1:]:d=smin(d,ell(p,b[:3],(b[3],b[4],b[3])),.25)
        return smin(d+.25,np.minimum.reduce([ell(p,c[:3],(c[3],c[3]*.8,c[3])) for c in TU]),.16)
    light=lambda p:np.maximum.reduce([np.where(ell(p,c[:3],(c[3]+.1,c[3]*.8+.1,c[3]+.1))<0,p[1]-c[1]-c[3]*(.2 if c[1]>9.6 else .46)-.1*np.sin(np.arctan2(p[2]-c[2],p[0]-c[0])*6+c[0]),-1) for c in TU])
    dark=lambda p:np.maximum.reduce([np.where(ell(p,c[:3],(c[3]+.1,c[3]*.8+.1,c[3]+.1))<0,c[1]-c[3]*.2-p[1]+.09*np.sin(np.arctan2(p[2]-c[2],p[0]-c[0])*6+c[2]),-1) for c in TU if c[1]<8.9])
    V=[(3.6,8.2,1.4,4.0),(-3.7,8.3,.9,4.6),(1.6,7.7,3.4,4.2),(-1.5,8.0,-3.6,4.8),(-2.3,8.0,1.4,5.9),(3.2,8.1,-.5,5.6)]
    vines=lambda p:np.minimum.reduce([tube(p,[(x,y,z,.09),(x+.12,(y+e)/2,z,.08),(x-.05,e,z+.05,.07)],3) for x,y,z,e in V]+[ell(p,(x+(.17 if k%2 else -.1),e+.0+k*.62,z),(.2,.11,.15)) for x,y,z,e in V for k in range(int((y-e)/.62))])
    F=[(3.9,9.8,2.0),(-3.9,9.9,1.5),(1.2,9.2,4.2),(-1.5,11.6,1.9),(1.8,11.8,1.2),(.4,9.0,4.35),(-3.2,10.4,1.6),(3.3,9.9,2.1)]
    return [S(wood,'wood',2400,((-3.4,0,-3.4),(3.4,9.6,3.4)),[(lambda p:(.35+.5*noise(p,1.6,2)-p[1]*.35-.1)*.5,'moss',.14)],n=3e6),S(crown,'leaf',4200,((-5.4,6.8,-5.2),(5.2,13,4.9)),[(light,'leaf2',.2),(dark,'leaf3',.2)],n=3e6),S(vines,'moss',1500,((-4.1,3.8,-4),(4,8.6,3.8)),n=4e6)]

def flower():
    """a giant flower that looks a bit hungry"""
    def petals(n,k0,L,W,up,dr):return lambda p:np.minimum.reduce([leaf(p,(np.sin(k0+i*6.2832/n)*.45,3.05,np.cos(k0+i*6.2832/n)*.45),k0+i*6.2832/n,L,W,up,dr,.13,0,-.12) for i in range(n)])
    def sp(n,k0):
        C=[]
        for i in range(n):
            a=k0+i*6.2832/n
            for r,o,s in((1.15,0,.17),(1.6,.17,.13),(1.62,-.2,.12),(2.05,.02,.11)):C.append((np.sin(a+o)*r,np.cos(a+o)*r,s))
        return lambda p:np.maximum.reduce([s-np.hypot(p[0]-x,p[2]-z) for x,z,s in C])
    stem=lambda p:U(.2,tube(p,[(0,0,0,.42),(.18,1.0,.05,.3),(0,2.2,0,.34),(0,3.0,0,.5)],4,.1),ell(p,(0,.05,0),(.8,.3,.8)))
    def cup(p):
        d=ell(p,(0,3.4,0),(.95,.8,.95));return smax(d,-ell(p,(0,3.95,0),(.62,.72,.62)),.16)
    inn=lambda p:-ell(p,(0,3.95,0),(.7,.8,.7))
    st=lambda p:np.minimum.reduce([tube(p,[(np.sin(a)*.12,3.3,np.cos(a)*.12,.07),(np.sin(a)*.25,4.1,np.cos(a)*.25,.06),(np.sin(a)*.5,4.6-.1*(i%2),np.cos(a)*.5,.05)],3) for i,a in enumerate(np.arange(5)*1.2566)])
    kn=lambda p:np.minimum.reduce([ell(p,(np.sin(a)*.52,4.63-.1*(i%2),np.cos(a)*.52),.17) for i,a in enumerate(np.arange(5)*1.2566)])
    leaves=lambda p:np.minimum.reduce([leaf(p,(0,.25,0),a,l,.62,u,d,.09,0,.35) for a,l,u,d in((.3,2.7,.9,1.0),(1.7,2.4,1.1,1.15),(2.9,2.7,.85,.95),(4.2,2.5,1.0,1.1),(5.3,2.3,1.2,1.2))])
    vein=lambda p:np.maximum.reduce([.05-np.abs(p[0]*np.cos(a)-p[2]*np.sin(a))-np.maximum(0,-(p[0]*np.sin(a)+p[2]*np.cos(a)))*3 for a in(.3,1.7,2.9,4.2,5.3)])
    return [S(petals(5,0,2.55,1.0,.42,.75),'magenta',1500,((-3.2,1.3,-3.2),(3.2,4.0,3.2)),[(sp(5,0),'yellow',.06)],n=3e6),S(petals(5,.628,2.2,.85,.85,.75),'pink2',1300,((-2.9,1.9,-2.9),(2.9,4.5,2.9)),n=3e6),S(cup,'yellow',700,((-1.1,2.5,-1.1),(1.1,4.2,1.1)),[(inn,'purple2',.08)],n=9e5),S(st,'cream',420,((-.7,3.2,-.7),(.7,4.8,.7)),n=8e5),S(kn,'teal',420,((-.8,4.3,-.8),(.8,4.9,.8)),n=6e5),S(stem,'leaf',420,((-.9,0,-.9),(.9,3.2,.9)),n=9e5),S(leaves,'leaf',1300,((-3,-.2,-3),(3,1.8,3)),[(vein,'leaf2',.05)],n=3e6)]

def nest():
    R=np.random.RandomState(8);T=[]
    for i in range(46):
        a=R.uniform(0,6.283);lay=i%3;r=1.95+.16*lay+R.uniform(-.14,.14);y=.18+.24*lay+R.uniform(-.05,.08);l=R.uniform(.75,1.15);t=np.array([-np.sin(a),R.uniform(-.22,.22),np.cos(a)]);t=t+np.array([np.cos(a),0,np.sin(a)])*R.uniform(-.28,.28);c=np.array([np.cos(a)*r,y,np.sin(a)*r]);T.append((c-t*l,c+t*l,R.uniform(.1,.16),i%2))
    sticks=lambda k:(lambda p:np.minimum.reduce([rc(p,a,b,r,r*.7) for a,b,r,m in T if m==k]))
    bed=lambda p:smax(ell(p,(0,.0,0),(2.1,.62,2.1)),-ell(p,(0,1.3,0),(1.6,1.0,1.6)),.2)+.03*noise(p,5,3)
    E=[((-.95,.95,.35),rot(rx=.25,rz=.35),'eggb'),((.95,.92,.3),rot(rx=.1,rz=-.35),'eggp'),((.1,.9,1.0),rot(rx=.55,rz=.05),'egg')]
    L=[S(sticks(0),'bark',1900,((-3.3,0,-3.3),(3.3,1.4,3.3)),n=3.4e6),S(sticks(1),'bark2',1900,((-3.3,0,-3.3),(3.3,1.4,3.3)),n=3.4e6),S(bed,'straw',500,((-2.2,-.1,-2.2),(2.2,.8,2.2)),n=9e5)]
    egg=lambda c,Q:(lambda p:(lambda q:ell([q[0],np.where(q[1]>0,q[1]*.82,q[1]),q[2]],(0,0,0),(.62,.68,.62)))(loc(p,c,Q)))
    for i,(c,Q,m) in enumerate(E):
        sp=[(np.cos(k*2.4+i)*np.sqrt(1-u*u)*.62,u*.72,np.sin(k*2.4+i)*np.sqrt(1-u*u)*.62,.13+.055*(k%3)) for k in range(14) for u in(1-2*(k+.5)/14,)]
        L.append(S(egg(c,Q),m,560,((c[0]-1,c[1]-1,c[2]-1),(c[0]+1,c[1]+1.1,c[2]+1)),[((lambda c,Q:lambda p:spots(loc(p,c,Q),sp))(c,Q),{'eggb':'blue2','eggp':'orange2','egg':'green2'}[m],.06)],n=5e5))
    c0=np.array((0,.95,-.55))
    def hatch(p):
        a=np.arctan2(p[0],p[2]+.55);z=np.abs(((a*7/6.2832)%1)-.5)*2;d=ell(p,c0,(.8,.88,.8));return np.maximum(np.abs(d+.04)-.05,p[1]-(1.05+.26*z))
    def baby(p):
        q=mir(p);return U(.2,ell(p,(0,1.1,-.55),(.55,.6,.55)),U(.2,ell(p,(0,1.85,-.45),(.58,.52,.54)),box(p,(0,1.7,.02),(.3,.2,.3),.19)),tube(q,[(.45,1.3,-.25,.12),(.62,1.42,.08,.1)],2))
    cap=lambda p:np.maximum(np.abs(ell(p,(.04,2.05,-.52),(.52,.5,.52))+.03)-.05,(2.25+.14*np.abs(((np.arctan2(p[0],p[2]+.52)*6/6.2832)%1)-.5)*2)-p[1])
    L+=[S(hatch,'egg',900,((-.95,0,-1.5),(.95,1.5,.4)),[(lambda p:spots(p,[(.5,.95,.05,.2),(-.55,1.1,-.05,.15),(-.2,.7,.2,.17),(.75,1.15,-.6,.16),(-.75,.8,-.7,.2)]),'green2',.06)],n=9e5),S(baby,'green',1000,((-.8,.4,-1.2),(.8,2.5,.5)),[(lambda p:-ell(p,(0,1.0,.05),(.4,.62,.4)),'cream',.07),(lambda p:.02-np.abs(p[1]-(1.62+np.abs(p[0])*.14))-np.maximum(0,-.02-p[2])*2,'dark',.03)],n=9e5),S(cap,'egg',420,((-.6,2.1,-1.15),(.7,2.7,.1)),n=6e5)]
    return L+eyes(.4,1.92,-.12,.2)

def volcano():
    def f(p):
        a=np.arctan2(p[2],p[0]);r=np.hypot(p[0],p[2]);y=p[1];w=a+.18*np.sin(y*.55)+.1*np.sin(y*1.3+a*2)
        rid=(np.abs(np.sin(w*4.5+.6))**.7)*.9+.45*np.abs(np.sin(w*9.5+1+y*.3));k=np.clip(1-y/11,0,1)
        R=1.95+9.2*k**1.75+rid*(.35+1.5*k)*np.clip(y/1.2+.35,0,1)
        st=.16*np.sin(y*2.6+np.sin(a*3)*1.2)*np.clip(k*3,0,1);d=(r-R-st)*(.55+.3*(1-k))
        d=smax(d,y-10.6-.25*np.sin(a*5),.7);d=smax(d,-ell(p,(0,11.4,0),(1.75,2.2,1.75)),.4);return smax(d,-y,.0)
    def lava(p):
        a=np.arctan2(p[2],p[0]);r=np.hypot(p[0],p[2]);y=p[1];o=[]
        for a0,lo,w,s in((1.45,.7,1.0,1),(2.6,3.0,.62,2),(.35,3.8,.62,3),(4.4,2.0,.8,4),(5.4,4.8,.55,5)):
            c=a0+.2*np.sin(y*.75+s)+.08*np.sin(y*1.9+s*2);d=np.abs((a-c+np.pi)%(2*np.pi)-np.pi)*r;o.append(np.minimum(w*(.85+.25*np.sin(y*1.6+s))+np.clip(3-(y-lo),0,2)*.1-d,(y-lo)*.8))
        return np.maximum(np.maximum.reduce(o),1.55-r-np.maximum(0,9-y))
    hot=lambda p:lava(p)-.34
    green=lambda p:(1.7+1.0*noise(p,.55,3)-p[1])*.6
    ash=lambda p:(p[1]-8.6-.5*noise(p,.9,6))*.7
    pool=lambda p:np.maximum(np.hypot(p[0],p[2])-1.75,np.abs(p[1]-9.75)-.25)
    def puff(C):return lambda p:U(.3,*[ell(p,c[:3],(c[3],c[3]*.85,c[3])) for c in C])
    P=[(0,11.9,0,.95),(.8,12.9,.1,1.2),(-.5,13.2,.2,1.1),(.2,14.4,0,1.55),(1.6,14.3,.2,1.1),(-1.2,14.7,.1,1.15),(.4,15.6,0,1.15)]
    R=np.random.RandomState(4);K=[]
    for i in range(13):a=i*.4833+R.uniform(-.15,.15);r=R.uniform(10.6,12.4);K.append((np.cos(a)*r,.2,np.sin(a)*r,R.uniform(.45,1.05),R.uniform(0,3)))
    rocks=lambda p:np.minimum.reduce([ell(p,k[:3],(k[3],k[3]*.8,k[3]*.85),rot(ry=k[4],rx=.3))+.12*k[3]*np.sin(p[0]*3/k[3])*np.sin(p[2]*3/k[3]) for k in K])
    return [S(f,'rock',8200,((-13.2,-.02,-13.2),(13.2,11.6,13.2)),[(ash,'rock2',.5),(green,'moss',.45),(lava,'lava',.22),(hot,'lava2',.2)],n=4.5e6),S(pool,'lava2',90,((-1.9,9.4,-1.9),(1.9,10.1,1.9)),n=2e5),S(puff(P),'smoke',1500,((-2.8,10.8,-1.9),(3,17,2)),n=1.2e6),S(rocks,'rock2',1000,((-13.6,0,-13.6),(13.6,1.2,13.6)),n=3e6)]
MODELS=dict(trex=('T. Rex',trex,15),longneck=('Long-Neck',longneck,26),trike=('Triceratops',trike,9),runner=('Little Runner',runner,2.2),turtle=('Giant Turtle',turtle,6),palm=('Palm Tree',palm,8),jungle=('Jungle Giant',jungle,24),flower=('Hungry Flower',flower,4),nest=('Nest',nest,2.6),volcano=('Volcano',volcano,95))
