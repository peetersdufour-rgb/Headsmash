"""the other small toys"""
from kit import *;import kit
W,CR,RED,YEL,BLU,PUR,TEA,MIN,NAV,PNK,ORA,GRY='#fffaef','#fff1cf','#ff5147','#ffc117','#1966da','#8361e7','#0bbfa7','#78ece1','#292747','#ffabbc','#fc7220','#b9c4d6'
TAN,BRN,GRN,LIM,LIL,SKY,MAG,AMB,PEA,STR,STE,DBR,CRI='#dd9255','#bc4827','#47b96b','#9cdc47','#b693ff','#3bbde1','#ef437d','#f6ad39','#ffc381','#ffde96','#8ea5c3','#6e3930','#c91b54'
UP=rot(rx=pi/2)   # turns a turned shape to face the front
def bl(p,r,c,n=18,m=10,R=None,**k):return ball(r,c,n,m,**k).at(p,R)
def eye(x,y,z,r,R=None):return put([bl((0,0,0),(r*.82,r,r*.5),NAV,12,7,ro=.1),bl((r*.28,r*.4,r*.36),r*.3,W,6,4)],(x,y,z),R)
def eyes(x,y,z,r,a=.3):return eye(x,y,z,r,rot(ry=a))+eye(-x,y,z,r,rot(ry=-a))
def googly(x,y,z,r,a=0,look=(0,0)):return put([bl((0,0,0),r,W,16,10),bl((look[0]*r,look[1]*r,r*.62),(r*.52,r*.52,r*.45),NAV,12,7),bl((look[0]*r+r*.18,look[1]*r+r*.22,r*1.0),r*.13,W,6,4)],(x,y,z),rot(ry=a))
def smile(x,y,z,w,d,c=NAV,r=.03):return tube([(x+w*math.sin(a),y-d*math.cos(a)+d,z-abs(math.sin(a))**2*w*.25) for a in np.linspace(-1.3,1.3,7)],r,c,5)
def rnd(S,r,hol=0):
    s=S if hasattr(S,'exterior') else Polygon(S);k=nq(3,1);s=s.buffer(-r).buffer(r,k);return s.buffer(hol,k).buffer(-hol,k) if hol else s
def star(R,r,n=5,a0=pi/2):return [((R if i%2==0 else r)*math.cos(a0+i*pi/n),(R if i%2==0 else r)*math.sin(a0+i*pi/n)) for i in range(2*n)]
def heart(s=1,n=26):return [(s*16*math.sin(t)**3/17,s*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/17) for t in np.arange(n)/n*tau]
def slab(S,d,c,b=.05,q=2,**k):
    from shapely.affinity import scale;S=S if hasattr(S,'exterior') else Polygon(S);return [plate(S,d/2,c,b,q,False,**k),plate(scale(S,-1,1,origin=(0,0)),d/2,c,b,q,False,**k).at(R=rot(ry=pi))]
def cap(r,a,c,n=18,m=5,a0=0,**k):return turn([(r*math.sin(t),r*math.cos(t)) for t in np.linspace(a,a0,nq(m,3)+1)],c,n,180,**k)
def rod(a,b,r,c,n=10,r2=None):
    a,b=np.array(a,float),np.array(b,float);return tube([a,b],[r,r if r2 is None else r2],c,n)
def MB(L,lo,hi,t,c,k=.1,n=60,cut=None,**o):
    """balls melted together: L of (centre, radii[, turn])"""
    def f(p):
        d=None
        for e in L:q=ell(p,*e);d=q if d is None else smin(d,q,k)
        return d if cut is None else np.maximum(d,-cut(p))
    return model(f,lo,hi,t,c,n,**o)
def fbox(W_,H,D,r,c,**k):return rbox(W_,H,D,r,c,3,**k)
def btn(x,y,z,r,c,h=.06,R=UP):return put(turn([(r,0),(r,h*.6),(r*.8,h),(0,h*1.15)],c,16,60),(x,y,z),R)
def flat(S,c,**k):
    """just a flat spot, for the things there are thousands of"""
    S=[(*p,0.) for p in S];return Part([q for i in range(1,len(S)-1) for q in(S[0],S[i],S[i+1])],[(0,0,1.)]*(3*len(S)-6),c,**k)
# ------------------------------------------------ the smallest
def t_star():
    S=rnd(star(1,.52),.12,.08);s=slab(S,.5,YEL,.2,3);return put(s+eyes(.24,.02,.26,.11,0)+[smile(0,-.24,.265,.16,.1,r=.028),bl((.44,-.14,.24),(.09,.06,.03),RED,10,5),bl((-.44,-.14,.24),(.09,.06,.03),RED,10,5)],(0,.86,0),rot(rx=-.08))
def hull(P,c):
    """the folded faces round some points, each of them flat"""
    from scipy.spatial import ConvexHull
    P=np.array(P,float);h=ConvexHull(P);m=P.mean(0);V,N=[],[]
    for t,e in zip(h.simplices,h.equations):V+=[*P[t]];N+=[e[:3]]*3
    return Part(V,N,c,.6)
def t_frog():   # folded paper: flat faces on purpose
    o=[hull([(0,.95,.95),(-.62,.72,.3),(.62,.72,.3),(0,1.12,.15),(0,.42,.55),(-.5,.45,-.1),(.5,.45,-.1)],LIM),hull([(-.5,.72,.25),(.5,.72,.25),(0,1.0,.1),(-.42,.25,-.75),(.42,.25,-.75),(0,.5,-.95),(0,.15,-.2)],GRN)]
    for s_ in(-1,1):
        o+=[hull([(s_*.35,.5,.35),(s_*.6,.55,.1),(s_*.85,.02,.75),(s_*.5,.02,.95),(s_*.62,.1,.5)],LIM),hull([(s_*.3,.42,-.35),(s_*.5,.5,-.6),(s_*1.0,.3,-.15),(s_*.85,.12,-.3)],LIM),hull([(s_*1.0,.3,-.15),(s_*.85,.1,-.3),(s_*.95,.02,-1.0),(s_*.6,.02,-.95),(s_*.8,.2,-.6)],GRN)]
        o+=googly(s_*.34,1.0,.42,.2,s_*.3)
    return o+[hull([(0,.9,.97),(-.5,.68,.38),(.5,.68,.38),(0,.5,.60)],CR)]
def t_sticker():
    o=slab(rnd(rrect(1.9,1.6,.2),.01),.12,W,.05);z=.055
    for S,x,y,c in((rnd(star(.36,.19),.05),-.5,.34,RED),(heart(.34),.45,.38,MAG),(disc(.3,18),-.52,-.38,YEL)):o.append(plate(S,.07,c,.03,2,False).at((x,y,z)))
    o+=eyes(.1,0,0,.05,0) and [x.at((-.52,-.34,z+.075)) for x in eyes(.1,0,0,.05,0)]+[smile(-.52,-.48,z+.08,.1,.06,r=.02)]
    for r,c in((.40,RED),(.30,YEL),(.20,SKY)):o.append(tube([(.42+r*math.cos(a),-.56+r*math.sin(a),z+.03) for a in np.linspace(0,pi,9)],.055,c,6))
    return put(o,(0,.82,0),rot(rx=-.12))
def t_coin():
    o=turn([(0,-.13),(.84,-.13),(.92,-.07),(.92,.07),(.84,.13),(.74,.13),(.70,.07),(0,.07)],YEL,26,30,{3:AMB,4:AMB,0:AMB});o+=[x.at((0,.06,0),rot(rx=-pi/2)) for x in[plate(rnd(star(.52,.25),.05),.09,AMB,.03,2,False)]];return put(o,(0,.92,0),UP)
def t_magnet():
    P=[(-.55,1.15,0),(-.55,.75,0)]+[(.55*math.cos(a),.62+.55*math.sin(a),0) for a in np.linspace(pi,tau,13)]+[(.55,.75,0),(.55,1.15,0)]
    o=[tube(P,.25,RED,12,flat=(.8,1,(0,0,1)),caps=False)]
    for s in(-1,1):o.append(fbox(.56,.44,.62,.06,GRY).at((s*.55,1.28,0)))
    return o
def t_domino():
    o=[rbox(.72,1.3,.34,.06,NAV,1),flat(rrect(.56,.045,.01,1),W).at((0,0,.173))]
    for x,y in((-.18,.18),(.18,.18),(0,.33),(-.18,.48),(.18,.48),(-.15,-.2),(.15,-.46),(0,-.33)):o.append(flat(disc(.07,10),W).at((x,y,.173)))
    return o
def t_donut():
    o=[ring(.56,.30,PEA,22,12)];fr=[];n=26
    top=turn([(.56+.325*math.cos(a),.325*math.sin(a)) for a in np.linspace(.15,pi-.15,8)],'#fe8792',22,180);o+=put(top,(0,0,0),UP)
    for i in range(16):
        a=i*2.4;q=.95+.55*math.sin(i*1.9);R=.56+.33*math.cos(q+.3);z=.335*math.sin(q+.3);t=i*1.7;d=np.array((math.cos(t),math.sin(t),0))*.055;c=np.array((R*math.cos(a),R*math.sin(a),z));o.append(tube([c-d,c+d],.026,(W,YEL,SKY,LIM,PUR)[i%5],4))
    return put(o,(0,.88,0),rot(rx=-.1))
def t_marble():
    o=turn([(.7*math.cos(a) if abs(a)<1.57 else 0,.7*math.sin(a)) for a in np.linspace(-pi/2,pi/2,13)],SKY,22,180,{0:BLU,1:BLU,3:W,5:BLU,6:BLU,8:W,10:YEL,11:YEL},ro=.05);return put(o,(0,.7,0),rot(rz=.55,rx=.5))
def t_ring():
    o=[ring(.58,.115,YEL,26,10)];g=turn([(0,-.34),(.34,.02),(.34,.08),(.22,.22),(0,.22)],MIN,8,5,{3:W},ro=.05);return put(o,(0,.68,0))+put(g,(0,1.52,0))+put(turn([(.12,0),(.2,.1),(.28,.25),(.24,.25),(0,.12)],YEL,10),(0,1.2,0))+[tube([(.33*math.cos(a),1.42,.33*math.sin(a)),(.30*math.cos(a),1.62,.30*math.sin(a))],.035,YEL,5) for a in np.arange(4)*pi/2+pi/4]
def t_jack():
    o=[];C=[RED,YEL,SKY]
    for a in range(3):
        for s in(-1,1):d=np.zeros(3);d[a]=s;o+=[rod((0,0,0),d*.72,.085,C[a],8),bl(d*.82,.19,C[a],14,9)]
    R=rot(rz=.62)@rot(rx=.78);o=put(o,(0,0,0),R);y=min(p.V[:,1].min() for p in o);return put(o,(0,-y,0))
PIP={1:[(0,0)],2:[(-1,-1),(1,1)],3:[(-1,-1),(0,0),(1,1)],4:[(-1,-1),(1,1),(-1,1),(1,-1)],5:[(-1,-1),(1,1),(-1,1),(1,-1),(0,0)],6:[(-1,-1),(-1,0),(-1,1),(1,-1),(1,0),(1,1)]}
def t_die():
    o=[fbox(1.3,1.3,1.3,.22,RED)]
    for n,R in((5,rot()),(2,rot(ry=pi)),(3,rot(ry=pi/2)),(4,rot(ry=-pi/2)),(6,rot(rx=-pi/2))):o+=[plate(disc(.125,12),.02,W,.008,1,False).at(np.array(R@np.array((x*.3,y*.3,.642))),R) for x,y in PIP[n]]
    return put(o,(0,.65,0),rot(ry=.3))
def t_checker():
    o=[]
    for y,c in((0,RED),(.36,NAV),(.72,RED)):o+=put(turn([(0,0),(.74,0),(.80,.05),(.80,.28),(.74,.34),(.62,.34),(.56,.27),(.42,.27),(.36,.34),(0,.34)],c,24,35),(.03*(y>0),y,-.02*(y>.5)))
    return o+[plate(rnd([(-.26,-.12),(.26,-.12),(.3,.16),(.13,.04),(0,.22),(-.13,.04),(-.3,.16)],.02),.05,YEL,.02,1,False).at((.03,1.06,0),rot(rx=-pi/2))]
def t_pack():
    o=[plate(rrect(1.3,1.9,.1),.13,BLU,.1,3,False),plate(rrect(1.3,1.9,.1),.13,BLU,.1,3,False).at(R=rot(ry=pi))]
    for s in(-1,1):
        n=13;S=[(-.66,0)]+[(-.66+1.32*i/n,.2+(.05 if i%2 else 0)) for i in range(n+1)]+[(.66,0)];o+=put(slab(Polygon(S),.07,YEL,.015,1),(0,s*.86,0),rot(rz=0 if s>0 else pi))
    o+=[plate(rnd(star(.46,.23),.06),.06,YEL,.025,2,False).at((0,.1,.12)),plate(rrect(.95,.24,.08),.05,RED,.02,1,False).at((0,-.52,.115)),plate(disc(.15,14),.05,W,.02,1,False).at((0,.08,.165))]
    return put(o,(0,1.1,0),rot(rx=-.1))
def t_plane():
    o=[]
    def two(V,c):
        V=np.array(V,float);n=np.cross(V[1]-V[0],V[2]-V[0]);n=n/np.linalg.norm(n)*(1 if n[1]>=0 else -1)
        for s,q in((1,c),(-1,STE if c==W else BLU)):o.append(Part(V+n*.012*s,[n*s]*3,q,.6))
    N=(0,.55,1.35)
    for s in(-1,1):two([N,(s*1.0,.74,-.95),(s*.09,.62,-.95)],W);two([N,(s*.09,.62,-.95),(0,.12,-.85)],SKY);two([N,(s*1.0,.745,-.95),(s*.72,.72,-.95)],RED)
    return o
# ------------------------------------------------ small ones
def t_stress():return [bl((0,.95,0),(.98,.95,.95),LIM,24,14)]+put(googly(.36,1.32,.72,.27,.25,(.1,-.1))+googly(-.36,1.32,.72,.27,-.25,(.1,-.1)))+[smile(0,.55,.93,.36,.25,r=.05),bl((.66,.78,.66),(.13,.08,.05),GRN,10,6,rot(ry=.7)),bl((-.66,.78,.66),(.13,.08,.05),GRN,10,6,rot(ry=-.7))]
def t_bouncy():
    o=[bl((0,.9,0),.9,ORA,26,15,ro=.1)];G=(1+5**.5)/2;V=[np.array(v,float) for v in((0,1,G),(0,-1,G),(0,1,-G),(0,-1,-G),(1,G,0),(-1,G,0),(1,-G,0),(-1,-G,0),(G,0,1),(-G,0,1),(G,0,-1),(-G,0,-1))]
    for i,v in enumerate(V):v/=np.linalg.norm(v);R=basis(v);o+=put(cap(.915,(.3,.2)[i%2],(YEL,MAG,MIN,W)[i%4],14,3),(0,.9,0),R)
    return o
def basis(d):
    """a turn that brings the y axis to d"""
    d=np.array(d,float);d/=np.linalg.norm(d);a=np.cross(d,(1,0,0) if abs(d[0])<.8 else (0,0,1));a/=np.linalg.norm(a);return np.stack([a,d,np.cross(a,d)],1)
def t_pig():
    P,D='#ffabbc','#fe8792';o=[MB([((0,.78,-.18),(.66,.62,.82)),((0,1.05,.52),(.56,.52,.48))],(-.8,0,-1.2),(.8,1.8,1.2),420,P,.2)]+[bl((s*.32,.2,z),(.17,.24,.17),P,10,7) for s in(-1,1) for z in(.28,-.6)]
    o+=[bl((0,.98,.98),(.25,.19,.12),D,16,8)]+[bl((s*.09,.98,1.085),(.04,.065,.03),'#c91b54',8,5) for s in(-1,1)]+eyes(.27,1.2,.88,.085)
    for s in(-1,1):o+=[bl((s*.36,1.50,.44),(.16,.22,.07),P,10,7,rot(rz=-s*.5,rx=.35)),bl((s*.36,1.49,.50),(.1,.15,.05),D,8,6,rot(rz=-s*.5,rx=.35))]
    return o+[tube([(.10*math.cos(t),.95+.10*math.sin(t),-.95-.04*t) for t in np.linspace(0,8,12)],.04,D,5)]
def t_block():
    o=[fbox(1.5,1.5,1.5,.14,CR)]
    for R,c,L in((rot(),RED,'A'),(rot(ry=pi/2),BLU,'B'),(rot(ry=pi),TEA,'A'),(rot(ry=-pi/2),PUR,'B'),(rot(rx=-pi/2),YEL,'*')):
        fr=Polygon(rrect(1.28,1.28,.14)).difference(Polygon(rrect(1.04,1.04,.08)));q=[plate(fr,.05,c,.02,1,False).at((0,0,.735))]
        if L=='A':q+=[tube([(-.3,-.36,.76),(0,.38,.76),(.3,-.36,.76)],.085,c,7,flat=(1,.5,(0,.01,1))),tube([(-.19,-.1,.76),(.19,-.1,.76)],.07,c,7,flat=(1,.5,(0,1,.01)))]
        elif L=='B':q+=[tube([(-.22,-.36,.76),(-.22,.36,.76)],.08,c,7)]+[tube([(-.22,y+.18,.76),(.06,y+.18,.76),(.23,y+.06,.76),(.23,y-.06,.76),(.06,y-.18,.76),(-.22,y-.18,.76)],.075,c,7) for y in(.18,-.18)]
        else:q+=[plate(rnd(star(.42,.21),.05),.07,c,.03,2,False).at((0,0,.735))]
        o+=put(q,(0,0,0),R)
    return put(o,(0,.75,0),rot(ry=-.1))
def t_fcube():
    o=[fbox(1.4,1.4,1.4,.2,NAV)];f=[btn(x*.3,y*.3,.69,.15,c,.12) for x,y,c in((-1,1,RED),(1,1,YEL),(-1,-1,SKY),(1,-1,LIM))];o+=sum(f,[])
    o+=put(turn([(.42,0),(.42,.05),(.36,.08),(.2,.08),(.17,.1),(.14,.3),(.18,.4),(.12,.5),(0,.53)],RED,18,40,{0:GRY,1:GRY,2:GRY}),(0,.69,0))
    o+=put([ring(.34,.09,TEA,20,8),bl((0,0,.02),.2,MIN,14,8)],(.7,0,0),rot(ry=pi/2))+put([rbox(.5,.86,.06,.03,GRY,1),rbox(.34,.4,.16,.05,ORA,2).at((0,.16,.04),rot(rx=.25))],(-.7,0,0),rot(ry=-pi/2));return put(o,(0,.7,0),rot(ry=-.12))
def t_horn():
    L=[(.12,0),(.14,.06),(.14,.3),(.2,.36),(.26,.5),(.34,.8),(.46,1.15),(.62,1.5),(.82,1.8),(.86,1.84),(.84,1.9),(.76,1.86),(.5,1.4),(0,1.2)];o=turn(L,YEL,22,40,{0:NAV,1:NAV,2:NAV,3:W,4:RED,5:YEL,6:SKY,7:MAG,8:W,9:W,10:W,11:CRI,12:CRI})
    for i in range(7):a=i*tau/7;o.append(tube(spline([(.3*math.cos(a),1.7,.3*math.sin(a)),(.5*math.cos(a+.2),2.1,.5*math.sin(a+.2)),(.75*math.cos(a+.1),2.05,.75*math.sin(a+.1))],6),.045,(RED,YEL,SKY,LIM,MAG,PUR,ORA)[i],5,flat=(1.4,.4,(0,1,0))))
    return o
def t_top():
    o=turn([(0,0),(.05,.04),(.10,.16),(.5,.62),(.78,.92),(.84,1.02),(.80,1.12),(.5,1.22),(.16,1.3),(.11,1.36),(.10,1.72),(.17,1.78),(.19,1.86),(.14,1.94),(0,1.97)],RED,26,42,{0:GRY,1:GRY,2:YEL,3:ORA,4:RED,5:W,6:SKY,7:PUR,8:YEL,9:YEL,10:YEL,11:RED,12:RED,13:RED})
    for i in range(6):a=i*tau/6;o.append(plate(rnd(star(.1,.05),.01),.03,W,.01,1,False).at((.63*math.cos(a),1.145,.63*math.sin(a)),rot(ry=-a)@rot(rz=-.32)@rot(rx=-pi/2)))
    for p in o:p.spin=(1,(0.,0.,0.),9.)
    return o+turn([(0,0),(.36,0),(.36,.03),(.3,.07),(.06,.05)],SKY,18,40)
def t_capsule():
    o=put(turn([(0,0),(.35,.03),(.68,.24),(.86,.56),(.90,.72),(.95,.74),(.95,.82),(.86,.82),(.7,.5),(0,.35)],TEA,24,40))+put(cap(.9,1.5,YEL,24,8),(0,.95,-.62),rot(rx=-1.0))
    o+=[MB([((0,1.0,0),(.42,.44,.38)),((0,1.5,.06),(.42,.38,.36))],(-.6,.4,-.6),(.6,2.05,.6),220,W,.06,40)]
    for s in(-1,1):o+=[bl((s*.32,1.80,.02),(.15,.15,.09),W,12,7),bl((s*.32,1.80,.07),(.09,.09,.06),PNK,8,6),bl((s*.36,1.12,.28),(.12,.2,.12),W,9,6,rot(rz=s*.6))]
    return o+[bl((0,1.40,.38),(.17,.13,.1),CR,12,7),bl((0,1.45,.47),(.06,.045,.04),NAV,8,5)]+eyes(.17,1.57,.36,.06)+[bl((0,1.16,.38),(.1,.07,.06),RED,8,5)]
def t_wand():
    o=turn([(0,0),(.46,0),(.5,.04),(.5,1.02),(.44,1.1),(.38,1.14),(.38,1.2),(.44,1.22),(.44,1.38),(.38,1.42),(0,1.42)],TEA,22,40,{6:YEL,7:YEL,8:YEL,9:YEL});o+=turn([(.508,.34),(.508,.84)],W,22)+[bl((math.sin(a)*.52,y,math.cos(a)*.52),(r,r,.04),c,10,6,rot(ry=a)) for a,y,r,c in((0,.6,.16,SKY),(.5,.72,.09,PNK),(-.48,.5,.1,LIL))]
    w=[ring(.36,.06,MAG,22,8).at((0,1.5,0)),tube([(0,1.14,0),(0,.1,0)],.06,MAG,8)]+[bl((.36*math.cos(a)*1.0,1.5+.36*math.sin(a),0),.085,MAG,8,6) for a in np.arange(10)/10*tau]+[tube([(-.1,.3,0),(.1,.3,0)],.045,MAG,6)]
    return put(o,(-.42,0,0))+put(w,(.55,0,.02),rot(rz=-.16))+[bl((.25,1.75,.2),.13,SKY,12,8,ro=.05),bl((.0,1.62,-.1),.09,MIN,10,6,ro=.05)]
def t_ice():
    o=turn([(0,0),(.08,.05),(.5,1.0),(.56,1.06),(.56,1.16),(.5,1.18)],TAN,22,40,{3:PEA,4:PEA})
    for k in(-1,1):
        for i in range(6):a0=i*tau/6;o.append(tube([((.08+.42*t)*1.015*math.cos(a0+k*t*1.5),.05+.95*t,(.08+.42*t)*1.015*math.sin(a0+k*t*1.5)) for t in np.linspace(.12,1,6)],.018,BRN,3,caps=False))
    o+=[MB([((0,1.42,0),(.60,.5,.60))]+[((.5*math.cos(a),1.17,.5*math.sin(a)),(.2,.14+.04*math.sin(a*3),.2)) for a in np.arange(8)/8*tau],(-.8,.9,-.8),(.8,2,.8),420,'#fe8792',.1,50),MB([((0,1.95,0),(.44,.36,.44))]+[((.34*math.cos(a),1.76,.34*math.sin(a)),(.16,.12,.16)) for a in np.arange(7)/7*tau],(-.6,1.5,-.6),(.6,2.4,.6),280,CR,.08,44),bl((0,2.38,0),.15,RED,12,8),tube(spline([(0,2.5,0),(.05,2.66,0),(.16,2.76,0)],4),.02,GRN,4)]
    for i in range(12):a=i*2.4;h=.1+.28*((i*5)%7)/7;r=.6*math.sqrt(1-min(.95,(h/.5))**2);c=np.array((r*math.cos(a),1.42+h,r*math.sin(a)));d=np.array((math.sin(i*1.3),math.cos(i*2.1),math.cos(i)))*.05;o.append(tube([c-d,c+d],.028,(SKY,YEL,W,LIM)[i%4],4))
    return o
def t_cat():   # a squishy, sleepy cat bun
    o=[MB([((0,.56,0),(.84,.58,.72))]+[((s*.5,1.02,0),(.16,.26,.12),rot(rz=-s*.35)) for s in(-1,1)],(-1,0,-.9),(1,1.45,.9),560,PNK,.14)]
    for s in(-1,1):o+=[bl((s*.5,1.03,.09),(.09,.16,.05),MAG,8,6,rot(rz=-s*.35)),tube([(s*.3+.13*math.sin(a),.66-.07*math.cos(a)+.03,.69-abs(s*.3+.13*math.sin(a))*.16) for a in np.linspace(-1.3,1.3,6)],.028,NAV,5),bl((s*.5,.47,.58),(.11,.07,.05),MAG,9,5,rot(ry=s*.6)),bl((s*.26,.08,.58),(.17,.11,.15),W,10,6)]+[tube([(s*.52,.56+.05*k,.6),(s*.86,.6+.11*k,.56)],.014,W,4) for k in(-1,1)]
    return o+[bl((0,.53,.73),(.055,.04,.04),'#c91b54',8,5)]+[tube([(s*.02,.47,.735),(s*.07,.42,.735),(s*.13,.45,.725)],.02,NAV,4) for s in(-1,1)]+[tube(spline([(.6,.25,-.5),(.95,.2,-.3),(.95,.25,.1),(.8,.2,.35)],8),.13,PNK,8)]
def t_glasses():
    o=[]
    for s in(-1,1):o+=[ring(.40,.075,NAV,22,8).at((s*.48,1.2,0)),plate(disc(.36,18),.03,MIN,.01,1,True,ro=.05).at((s*.48,1.2,-.02)),tube([(s*.85,1.25,0),(s*.92,1.25,-.1),(s*.92,1.25,-.75),(s*.92,1.05,-.95)],.05,NAV,6),tube(spline([(s*.8,1.68,.05),(s*.45,1.86,.1),(s*.14,1.68,.08)],7),[.05,.09,.11,.12,.11,.1,.08],DBR,7)]
    o+=[MB([((0,1.05,.1),(.14,.3,.2)),((0,.84,.2),(.21,.18,.22)),((-.16,.82,.12),(.12,.11,.12)),((.16,.82,.12),(.12,.11,.12))],(-.4,.6,-.2),(.4,1.45,.6),240,PEA,.06,40)]
    return put(o+[MB([((s*.24,.56,.14),(.27,.15,.13),rot(rz=s*.25)) for s in(-1,1)]+[((s*.56,.52,.1),(.16,.09,.08),rot(rz=-s*.6)) for s in(-1,1)],(-.9,.3,-.1),(.9,.85,.45),300,DBR,.05,50)],(0,-.36,0))
def t_kazoo():
    o=turn([(.0,0),(.17,0),(.2,.05),(.2,.2),(.27,.5),(.33,.8),(.33,1.5),(.26,1.95),(.2,2.1),(.16,2.1),(.0,2.0)],YEL,20,35,{0:NAV,1:RED,2:RED,8:RED,9:NAV});o=put(o,(-1.05,.34,0),rot(rz=-pi/2))
    return o+put(turn([(.24,0),(.24,.1),(.3,.14),(.3,.3),(.25,.34),(.2,.3),(0,.26)],RED,18,35,{5:W,6:W}),(0,.58,0))+[ring(.335,.03,ORA,20,5).at((x,.34,0),rot(ry=pi/2)) for x in(-.25,.45)]+[bl((.1+.0*i,.34,.34),.0001,W,4,4) for i in()]+eyes(.12,0,0,.07,0)[:0]
def t_teeth():
    o=[]
    for s in(-1,1):   # two jaws, open at the front
        S=[(.78*math.cos(a),.72*math.sin(a)) for a in np.linspace(-.15,pi+.15,12)]+[(.42*math.cos(a),.38*math.sin(a)) for a in np.linspace(pi+.1,-.1,9)];j=[plate(rnd(S,.08),.34,'#fe8792',.12,3,True).at((0,0,0),rot(rx=-pi/2)@rot(rz=pi))]
        for i in range(8):a=.12+i*(pi-.24)/7;x,z=.60*math.cos(a),.55*math.sin(a);j.append(rbox(.24,.3,.17,.06,W,2).at((x,.42,z),rot(ry=-a+pi/2)))
        o+=put(j,(0,0,0)) if s<0 else put(j,(0,1.34,-.0),rot(rx=.25)@np.diag([1,-1,1.]))
    o+=[fbox(1.1,1.0,.34,.14,'#c91b54').at((0,.6,-.52))]+[bl((s*.28,.06,.1),(.24,.1,.42),RED,12,6) for s in(-1,1)]
    return put(o,(0,.1,0))+put([rod((.5,.7,-.5),(.85,.7,-.5),.05,YEL,8)]+[ring(.14,.05,YEL,12,6).at((.92,.7+s*.16,-.5),rot(ry=pi/2)) for s in(-1,1)])+googly(.27,1.72,.15,.2)+googly(-.27,1.72,.15,.2)
def t_puppet():
    o=turn([(0,0),(.55,0),(.6,.05),(.58,.14),(.42,.2),(.38,.3),(.34,.8),(.26,1.0),(0,1.05)],RED,20,40,{0:W,1:W,2:W,3:W});o+=[MB([((0,1.36,0),(.5,.46,.44)),((.34,1.72,0),(.17,.17,.11)),((-.34,1.72,0),(.17,.17,.11))],(-.7,.8,-.6),(.7,2,.6),380,TAN,.06,50),bl((0,1.24,.37),(.22,.17,.14),CR,14,8),bl((0,1.32,.5),(.08,.055,.05),NAV,8,5)]+eyes(.2,1.46,.39,.07)+[bl((s*.34,1.72,.07),(.1,.1,.06),CR,8,6) for s in(-1,1)]
    for s in(-1,1):o+=[tube([(s*.3,.78,.05),(s*.55,.7,.15),(s*.66,.82,.25)],[.13,.13,.1],RED,8),bl((s*.69,.87,.27),.12,TAN,9,6),bl((s*.12,.97,.33),(.13,.09,.06),YEL,9,5,rot(rz=s*.3))]
    return o+[bl((0,.97,.35),.055,ORA,7,5),btn(0,.66,.36,.05,YEL,.03)[0]]
def t_boat():
    o=[model(lambda p:np.maximum(np.maximum(ell(p,(0,.62,0),(1.15,.66,.5)),p[...,1]-.56),-np.maximum(ell(p,(0,.66,0),(.98,.34,.38)),p[...,0]*0-1)),(-1.3,-.1,-.6),(1.3,.7,.6),420,RED,60)]
    o+=[tube([(1.14*math.cos(a),.56,.50*math.sin(a)) for a in np.arange(22)/22*tau],.055,W,6,True),rod((0,.3,0),(0,2.3,0),.055,TAN,8),bl((0,2.33,0),.08,YEL,8,6)]
    def sail(P,c,b):
        N=5;G=np.array([[np.array(P[0])*(1-u)+(np.array(P[1])*(1-v)+np.array(P[2])*v)*u+np.array((0,0,b*math.sin(pi*u*.9)*math.sin(pi*v))) for v in np.linspace(0,1,N)] for u in np.linspace(0,1,N)]);M=np.broadcast_to((0,0,1.),G.shape);v,n=grid(G,M)
        t=v.reshape(-1,3,3);f=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);f*=np.sign(f[:,2:3]+1e-12);ok=np.linalg.norm(f,axis=1)>1e-9;t,f=t[ok],f[ok]/np.linalg.norm(f[ok],axis=1,keepdims=True);f=f*.5+(0,0,.5);n=np.repeat(f,3,0);return [Part(t.reshape(-1,3)+(0,0,.012),n,c),Part(t.reshape(-1,3)-(0,0,.012),-n,c)]
    o+=sail([(.08,2.2,0),(.08,.78,0),(1.0,.78,0)],YEL,.2)+sail([(-.08,2.0,0),(-.08,.78,0),(-.85,.78,0)],SKY,.16)+[plate(rnd(star(.17,.08),.02),.02,RED,.006,1,True).at((.36,1.22,.12)),tube([(.02,.74,0),(1.05,.74,0)],.035,TAN,6)]
    return o+[x.at((0,2.3,0)) for x in slab([(0,0),(0,.3),(-.42,.15)],.03,MAG,.01,1)]
def t_spinner():
    c=np.array((0,0,0.));H=[((.62*math.cos(a),.62*math.sin(a))) for a in(pi/2,pi/2+tau/3,pi/2+2*tau/3)];S=Point(0,0).buffer(.34,nq(6,2))
    for x,y in H:S=S.union(Point(x,y).buffer(.36,nq(6,2)))
    S=S.buffer(.12,nq(3,1)).buffer(-.12,nq(3,1))
    o=slab(S,.26,BLU,.07)
    for (x,y),k in zip(H,(YEL,RED,LIM)):o+=[ring(.22,.045,GRY,18,6).at((x,y,z)) for z in(.13,-.13)]+put(turn([(0,-.19),(.14,-.18),(.2,-.13),(.2,.13),(.14,.18),(0,.19)],k,14,50),(x,y,0),UP)
    o+=put(turn([(.24,-.16),(.28,-.1),(.28,.1),(.24,.16)],GRY,18,50),c,UP)
    for p in o:p.spin=(2,(0.,0.,0.),7.)
    return put(o,(0,1.0,0))and [q for q in _mv(o,(0,1.05,0))]+put(turn([(0,-.2),(.2,-.2),(.24,-.14),(.24,.14),(.2,.2),(0,.2)],W,18,50,{1:GRY,3:GRY}),(0,1.05,0),UP)+[fbox(.7,.16,.5,.07,NAV).at((0,.08,-.1)),tube([(0,.1,-.25),(0,.9,-.25),(0,1.05,-.2),(0,1.05,-.1)],.08,NAV,8)]
def _mv(L,v):
    o=[]
    for p in L:q=p.at(v);q.spin=(p.spin[0],tuple(np.array(p.spin[1])+np.array(v)),p.spin[2]) if p.spin else None;o.append(q)
    return o
def t_tangle():
    o=[];C=(RED,YEL,BLU,LIM,MAG,TEA);P=[((.62+.2*math.cos(3*t))*math.cos(2*t),(.62+.2*math.cos(3*t))*math.sin(2*t),.3*math.sin(3*t)) for t in np.linspace(0,tau,61)]   # a twisting chain of many colours
    for i in range(12):o+=[tube(P[i*5:i*5+6],.125,C[i%6],9,caps=False),bl(P[i*5],.155,W,10,6)]
    return put(o,(0,.97,0),rot(rx=-.1))
def wheel(x,y,z,r,w,c=YEL,t=NAV):return put(turn([(0,-w/2),(r*.5,-w/2),(r*.62,-w*.42),(r*.86,-w/2),(r,-w*.28),(r,w*.28),(r*.86,w/2),(r*.62,w*.42),(r*.5,w/2),(0,w*.55)],t,18,35,{0:c,1:c,7:c,8:c}),(x,y,z),rot(rz=pi/2))
def t_racer():
    o=[MB([((0,.42,0),(.52,.24,1.12)),((0,.42,-.55),(.56,.26,.5))],(-.8,.1,-1.3),(.8,.85,1.3),420,BLU,.12),MB([((0,.70,-.12),(.38,.30,.52))],(-.6,.4,-.8),(.6,1.1,.6),160,MIN,.05,34,ro=.05),tube([(0,1.0,-.45),(0,1.02,-.1),(0,.9,.25)],.09,W,7,flat=(1,.3,(0,1,0)))]
    for s in(-1,1):o+=wheel(s*.58,.27,.66,.27,.24)+wheel(s*.60,.3,-.62,.30,.28)+[bl((s*.3,.46,1.0),(.11,.1,.08),YEL,10,6),tube([(s*.4,.55,-.95),(s*.42,.85,-1.05)],.05,NAV,6)]
    return o+[rbox(1.15,.07,.34,.03,RED,2).at((0,.9,-1.08),rot(rx=.15)),tube([(0,.66,.5),(0,.6,.85),(0,.5,1.08)],.13,W,7,flat=(1,.25,(0,1,0))),plate(disc(.17,14),.02,W,.008,1,False).at((.0,.66,.62),rot(rx=-1.25)),tube([(-.4,.25,1.05),(0,.24,1.18),(.4,.25,1.05)],.06,GRY,6)]
def t_popper():
    o=slab(rnd(rrect(1.7,1.7,.34),.01),.2,PUR,.07);C=(RED,ORA,YEL,LIM,SKY)
    for r in range(4):
        for c in range(4):x,y=-.57+c*.38,.57-r*.38;o.append(ring(.155,.025,LIL,14,4).at((x,y,.095)));o+=put(cap(.155,1.5,C[(r+c)%5] if (r*4+c)%5 else C[(r+c)%5],14,4),(x,y,.08),UP)
    return put(o,(0,.84,0),rot(rx=-.22))
def t_harmonica():
    o=[fbox(2.1,.34,.72,.05,RED).at((0,.52,0))]
    for s in(-1,1):o.append(MB([((0,0,0),(1.06,.24,.40))],(-1.3,-.3,-.6),(1.3,.3,.6),100,GRY,.05,20) if 0 else rbox(2.2,.2,.74,.095,GRY,3).at((0,.52+s*.25,-.01)))
    for i in range(9):o.append(rbox(.14,.2,.03,.012,NAV,1).at((-.84+i*.21,.52,.365)))
    o+=[plate(rrect(1.1,.3,.1),.03,YEL,.012,1,False).at((0,.866,0),rot(rx=-pi/2)),plate(rnd(star(.12,.06),.01),.03,RED,.01,1,False).at((0,.89,0),rot(rx=-pi/2))]
    for s in(-1,1):o+=[bl((s*.88,.87,0),.055,STE,8,5),rbox(.1,.5,.5,.045,STE,2).at((s*1.07,.52,0))]
    return put(o,(0,.38,0),rot(rx=.55))
def t_magnifier():
    o=[ring(.62,.1,BLU,26,10)]+put(turn([(0,-.05),(.5,-.03),(.58,0),(.5,.03),(0,.06)],MIN,22,60,ro=.05),(0,0,0),UP)+[tube([(-.34,.12,.06),(-.22,.3,.06),(-.06,.38,.06)],.035,W,5)]
    h=turn([(.07,0),(.08,.12),(.13,.16),(.13,.24),(.11,.28),(.15,.6),(.16,.9),(.12,1.02),(0,1.06)],RED,14,40,{0:GRY,1:YEL,2:YEL,3:YEL});return put(o+put(h,(0,-.66,0),rot(rz=pi)),(.25,1.32,0),rot(rz=.5)@rot(rx=-.1))
def t_yoyo():
    o=[]
    for s in(-1,1):o+=put(turn([(.2,.05),(.74,.10),(.84,.2),(.82,.34),(.66,.46),(.5,.47),(.46,.42),(0,.42)],RED,28,40,{5:YEL,6:YEL,4:YEL}),(0,0,0),rot(rx=s*pi/2))+[plate(rnd(star(.33,.16),.03),.06,W,.02,1,False).at((0,0,s*.41),rot(ry=0 if s>0 else pi))]
    o+=put(turn([(.2,-.1),(.2,.1)],W,14),(0,0,0),UP)+[ring(.3,.045,CR,18,6)];o.append(tube(spline([(.3,.0,0),(.5,.55,.0),(.2,1.0,0),(.0,1.3,.0)],12),.03,CR,6));o.append(ring(.14,.03,CR,14,6).at((-.02,1.43,0)));return put(o,(0,.84,0))
def t_pip():
    o=[MB([((0,.92,0),(.66,.68,.58)),((.34,.14,.12),(.24,.16,.34)),((-.34,.14,.12),(.24,.16,.34)),((.66,.8,.1),(.14,.26,.14),rot(rz=.5)),((-.66,.8,.1),(.14,.26,.14),rot(rz=-.5))],(-1,-.1,-.8),(1,1.8,.8),640,PUR,.1),bl((0,.72,.46),(.36,.34,.18),LIL,14,8)]
    for s in(-1,1):o+=[tube(spline([(s*.3,1.45,0),(s*.48,1.68,0),(s*.44,1.95,.04)],6),[.15,.14,.12,.09,.06,.03],YEL,8),bl((s*.6,.95,.34),(.07,.05,.03),MAG,7,5)]
    return o+googly(.24,1.2,.44,.2,.1,(-.05,.05))+googly(-.24,1.2,.44,.2,-.1,(.05,.05))+[smile(0,.78,.60,.2,.13,r=.035),rbox(.1,.1,.05,.02,W,1).at((.07,.79,.61))]
def t_whistle():
    S=Point(-.25,0).buffer(.62,nq(7,3)).union(Polygon([(-.25,.62),(1.15,.62),(1.15,.22),(.3,.1),(-.25,-.3)]));o=slab(rnd(S,.05),.56,TEA,.1,3);o+=[rbox(.28,.09,.4,.03,NAV,1).at((.28,.6,0)),rbox(.16,.44,.6,.05,NAV,2).at((1.14,.42,0))]
    o+=put(turn([(.34,0),(.34,.05),(.28,.08),(0,.08)],YEL,20,40),(-.25,0,.27),UP)+[plate(rnd(star(.2,.1),.02),.03,W,.01,1,False).at((-.25,0,.345)),ring(.16,.045,GRY,14,6).at((-.92,.28,0)),tube(spline([(-1.02,.3,0),(-1.3,0,.1),(-1.1,-.5,.15),(-.4,-.72,.2),(.4,-.66,.25)],14),.04,RED,6)]
    return put(o,(0,.78,0),rot(ry=.7))
def t_slime():
    o=turn([(0,0),(.52,0),(.58,.05),(.72,.85),(.8,.87),(.8,1.0),(.72,1.02)],PUR,24,40,{3:LIL,4:LIL,5:LIL});o.append(MB([((0,1.0,0),(.74,.16,.74)),((.1,1.16,0),(.5,.26,.5)),((-.1,1.38,.05),(.27,.26,.27)),((0,1.62,.05),(.13,.16,.13))]+[((.76*math.sin(a),1.0-h,.76*math.cos(a)),(.12,h,.09)) for a,h in((.72,.42),(-.68,.3),(1.5,.25),(3,.4),(-2,.3),(0,.12))],(-1,.4,-1),(1,1.9,1),800,LIM,.1,64,ro=.1))
    return o+googly(.2,.66,.72,.14,.15)+googly(-.2,.66,.72,.14,-.15)+[smile(0,.34,.69,.13,.09,r=.03)]
def t_puzzle():
    def pc(c,tx,ty):
        S=Polygon([(-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5)])
        for (x,y),t in tx:k=Point(x*.62,y*.62).buffer(.19,nq(5,2)) if t>0 else Point(x*.38,y*.38).buffer(.2,nq(5,2));S=S.union(k) if t>0 else S.difference(k)
        return slab(rnd(S,.05),.3,c,.06)
    o=put(pc(YEL,[((1,0),1),((0,1),1),((-1,0),-1),((0,-1),-1)],0),(-.42,.52,.25),rot(ry=.2))+put(pc(RED,[((1,0),-1),((0,1),1),((-1,0),1),((0,-1),-1)],0),(.66,.54,.02),rot(ry=-.25,rz=.06))+put(pc(SKY,[((1,0),1),((0,1),-1),((-1,0),1),((0,-1),-1)],0),(.1,.16,.95),rot(rx=-pi/2)@rot(rz=.3))
    return o+[x.at((-.42,.5,.25),rot(ry=.2)) for x in eyes(.14,.08,.16,.06,0)+[smile(0,-.1,.165,.1,.07,r=.02)]]
def t_pawn():return turn([(0,0),(.6,0),(.66,.05),(.66,.2),(.56,.28),(.42,.34),(.3,.6),(.22,.98),(.24,1.06),(.38,1.1),(.38,1.18),(.24,1.23),(.22,1.26)],RED,26,40,{9:YEL,10:YEL,8:YEL})+[bl((0,1.56,0),.4,RED,22,13)]
def t_trophy():
    o=[fbox(.84,.34,.84,.06,NAV).at((0,.17,0)),plate(rrect(.5,.2,.03),.03,YEL,.01,1,False).at((0,.17,.41))]+turn([(.28,.34),(.26,.42),(.1,.5),(.08,.66),(.12,.76),(.2,.8),(.42,.95),(.56,1.2),(.62,1.55),(.66,1.6),(.64,1.66),(.58,1.64),(.5,1.25),(0,.95)],YEL,24,40,{11:AMB,12:AMB})
    for s in(-1,1):o.append(tube(spline([(s*.58,1.5,0),(s*.88,1.5,0),(s*.92,1.2,0),(s*.7,1.0,0),(s*.48,1.02,0)],11),.06,YEL,8))
    return o+[plate(rnd(star(.24,.12),.03),.06,W,.02,2,False).at((0,1.3,.54),rot(rx=.18))]
def t_king():return turn([(0,0),(.62,0),(.68,.05),(.68,.18),(.58,.24),(.5,.34),(.34,.5),(.25,.8),(.21,1.12),(.36,1.17),(.36,1.25),(.25,1.29),(.24,1.32),(.38,1.62),(.36,1.68),(.2,1.74),(0,1.78)],STR,26,40,{9:BRN,8:BRN,3:BRN})+[rbox(.1,.4,.1,.03,STR,2).at((0,1.95,0)),rbox(.3,.1,.1,.03,STR,2).at((0,1.98,0))]
def t_beads():
    o=[];C=(RED,YEL,SKY,LIL,LIM,MAG);n=15
    for i in range(n):
        a=i/n*tau+pi/2;p=(.66*math.cos(a),.8+.70*math.sin(a),.06*math.sin(3*a))
        if i==0:o+=put(slab(rnd(heart(.26),.05,.02),.2,MAG,.05),p)
        elif i%5==0:o+=put([fbox(.25,.25,.25,.05,W)]+[plate(rnd(star(.085,.04),.01),.02,BLU,.006,1,False).at((0,0,.12))],p,rot(rz=a))
        else:o.append(bl(p,.145,C[i%6],14,9))
    return o+[ring(.67,.03,CR,20,4).at((0,.8,0))]
def t_chain():
    o=[ring(.36,.055,YEL,24,8).at((.1,1.62,0))]+[tube([(.1+.09*math.cos(a),1.16-k*.17+.13*math.sin(a),0) for a in np.arange(10)/10*tau],.03,GRY,5,True).at(R=None) if k%2 else tube([(.1,1.16-k*.17+.13*math.sin(a),.09*math.cos(a)) for a in np.arange(10)/10*tau],.03,GRY,5,True) for k in range(2)]
    return o+put(slab(rnd(heart(.58),.10,.04),.34,MAG,.10,3)+[bl((-.2,.16,.165),(.1,.06,.02),W,9,5,rot(rz=.6))]+eyes(.15,-.0,.17,.055,0)+[smile(0,-.17,.17,.08,.06,r=.02)],(.1,.50,0),rot(rz=-.08))
def t_rope():
    P=spline([(-.52,1.12,.22),(-.62,1.6,.1),(-.3,1.75,-.1),(.1,1.3,-.2),(-.5,.5,-.1),(-.55,.09,.1),(0,.07,.3),(.62,.08,.1),(.45,.5,-.15),(-.0,1.15,-.25),(.3,1.75,-.1),(.64,1.6,.1),(.54,1.12,.22)],46);n=len(P);o=[tube(P[i*5:i*5+6],.055,(W,MAG)[i%2],7,caps=False) for i in range(9)]
    for s in(-1,1):o+=put(turn([(0,0),(.1,.0),(.13,.06),(.115,.2),(.13,.4),(.12,.62),(.07,.7),(0,.72)],TEA,14,45,{5:YEL,6:YEL,1:YEL,0:YEL}),(s*.56,.42,.28),rot(rz=s*.05))
    return o
def t_minidino():
    o=[MB([((0,.58,-.1),(.46,.5,.58)),((0,1.12,.28),(.42,.38,.46)),((0,.3,-.72),(.2,.18,.4),rot(rx=.3))],(-.7,0,-1.3),(.7,1.7,1),520,GRN,.18),bl((0,.55,.28),(.3,.38,.24),STR,14,8),bl((0,1.0,.60),(.28,.19,.2),LIM,14,8)]+eyes(.26,1.24,.62,.085)+[bl((s*.09,1.07,.79),.025,NAV,6,4) for s in(-1,1)]+[smile(0,.93,.80,.13,.06,r=.022)]
    for s in(-1,1):o+=[bl((s*.3,.13,.1),(.18,.15,.27),GRN,10,6),tube([(s*.36,.68,.22),(s*.42,.55,.45)],[.1,.07],GRN,7)]
    for y,z,r in((1.52,.18,.14),(1.38,-.14,.17),(1.05,-.42,.18),(.76,-.68,.15),(.5,-.95,.11)):o.append(bl((0,y,z),(.07,r,r*.85),ORA,8,6,rot(rx=-.6)))
    return o
def t_mouse():
    o=[MB([((0,.48,-.12),(.52,.48,.72)),((0,.42,.5),(.26,.26,.38))],(-.7,0,-1),(.7,1.1,1.1),420,STE,.2),bl((0,.44,.90),.09,MAG,10,7)]+eyes(.2,.62,.6,.075,.4)
    for s in(-1,1):o+=[bl((s*.38,.96,.12),(.24,.24,.08),STE,14,8,rot(ry=s*.3)),bl((s*.38,.96,.18),(.16,.16,.05),PNK,12,6,rot(ry=s*.3))]+[tube([(s*.1,.42+.03*k,.84),(s*.42,.44+.1*k,.8)],.012,W,3,caps=False) for k in(-1,1)]+wheel(s*.5,.14,-.3,.15,.12)
    o+=[tube(spline([(0,.35,-.78),(.1,.3,-1.05),(-.1,.5,-1.25),(.05,.7,-1.35)],9),.045,PNK,6),rod((0,.85,-.25),(0,1.2,-.25),.045,YEL,7)]
    return o+[ring(.14,.05,YEL,14,6).at((s*.18,1.34,-.25)) for s in(-1,1)]
def t_duck():
    o=[model(lambda p:smin(smin(ell(p,(0,.48,-.1),(.62,.48,.78)),ell(p,(0,.72,-.82),(.2,.14,.26),rot(rx=.7)),.2),ell(p,(0,1.16,.34),(.44,.42,.42)),.1),(-.8,-.05,-1.2),(.8,1.7,1),620,YEL,62)]
    for s in(-1,1):o.append(bl((s*.56,.58,-.15),(.13,.26,.42),AMB,12,7,rot(rx=.35)))
    return o+[bl((0,1.08,.78),(.25,.075,.2),ORA,14,6),bl((0,1.0,.74),(.2,.05,.16),BRN,12,5),tube(spline([(0,1.55,.3),(.0,1.72,.22),(.0,1.74,.05)],4),[.06,.06,.05,.02],YEL,6)]+eyes(.2,1.26,.68,.085)
TOYS=dict(bead_01=t_star,bead_02=t_frog,button_01=t_sticker,button_02=t_coin,chalk_01=t_magnet,chalk_02=t_domino,marble_01=t_donut,marble_02=t_marble,peg_01=t_ring,peg_02=t_jack,pip_01=t_die,pip_02=t_checker,snap_01=t_pack,snap_02=t_plane,bell_01=t_stress,bell_02=t_bouncy,bell_03=t_pig,block_01=t_block,bobbin_01=t_fcube,bobbin_02=t_horn,bobbin_03=t_top,bud_01=t_capsule,bud_02=t_wand,bud_03=t_ice,cap_01=t_cat,cap_02=t_glasses,cap_03=t_kazoo,cray_01=t_teeth,cray_02=t_puppet,cray_03=t_boat,fan_01=t_spinner,fan_02=t_tangle,fan_03=t_racer,fir_01=t_popper,fir_02=t_harmonica,fir_03=t_magnifier,gem_01=t_yoyo,gem_02=t_pip,paint_01=t_whistle,paint_02=t_slime,paint_03=t_puzzle,pawn_01=t_pawn,pawn_02=t_trophy,pawn_03=t_king,sprout_01=t_beads,sprout_02=t_chain,sprout_03=t_rope,star_01=t_minidino,star_02=t_mouse,star_03=t_duck)
TOYS={'tt_'+k:v for k,v in TOYS.items()}
