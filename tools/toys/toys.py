"""the toys: each function gives its parts, standing on y=0, the front to +z"""
from kit import *;import kit
W,CR,RED,YEL,BLU,PUR,TEA,MIN,NAV,PNK,ORA,GRY='#fffaef','#fff1cf','#ff5147','#ffc117','#1966da','#8361e7','#0bbfa7','#78ece1','#292747','#fc93aa','#fc7220','#b9c4d6'
def baseball(r=.5,n=22):
    o=[ball(r,W,n/max(.3,kit.Q)*.9,13/max(.3,kit.Q)*.9,ro=.55)];C=[]
    for t in np.arange(72)/72*tau:a=.44;x=math.cos(t)*(1-a)+a*math.cos(3*t)*.999;y=math.sin(t)*(1-a)-a*math.sin(3*t);z=2*math.sqrt(a*(1-a))*math.sin(2*t);v=np.array((x,y,z));C.append(v/np.linalg.norm(v)*r*1.002)
    C=np.array(C);o.append(tube(C[::2] if kit.Q>.9 else C.repeat(2,0)[::4],r*.03,'#c93326',3,True,ro=.6));
    for i in range(0,72,3):
        t=C[(i+1)%72]-C[i-1];t/=np.linalg.norm(t);u=C[i]/r;s=np.cross(t,u)
        for k in(-1,1):o.append(tube([C[i]*1.006,(C[i]+s*k*r*.085+t*r*.045)*1.008],r*.03,RED,3,caps=False,ro=.5))
    return o
def glove():
    """a leather mitt standing up: fat fingers side by side, a deep pocket with the ball in it, a laced web to the thumb"""
    L,D,T,I='#96561f','#5e3212','#ffde96','#c98a45';bc=np.array((.02,1.10,.46));br=.52
    fing=[((-.66,1.10,-.02),(-.93,1.72,.12),(-.98,2.06,.42),.29),((-.25,1.35,-.08),(-.37,2.08,.05),(-.39,2.42,.38),.295),((.17,1.35,-.08),(.22,2.12,.05),(.23,2.46,.38),.295),((.56,1.2,-.04),(.78,1.90,.10),(.83,2.24,.42),.29)];th=((.78,.72,.06),(1.34,1.06,.22),(1.56,1.50,.52),.26)
    cup=lambda p:ell(p,bc+np.array((0,.05,.14)),(.74,.80,.60))
    def palm(p):
        d=smin(ell(p,(-.02,.94,-.06),(.98,.86,.40)),ell(p,(0,.38,-.02),(.66,.40,.32)),.2);d=smin(d,ell(p,(.72,.66,.12),(.42,.52,.33),rot(rz=-.6)),.16);d=smin(d,ell(p,(-.70,.78,.10),(.32,.56,.30),rot(rz=.15)),.16);return np.maximum(d,-cup(p))
    o=[model(palm,(-1.3,-.06,-.6),(1.4,1.95,.7),900,L,80,ro=.55)]
    for a,b,c,r in fing+[th]:
        f=lambda p,a=a,b=b,c=c,r=r:np.maximum(smin(caps(p,a,b,r,r,.86),caps(p,b,c,r,r*.9,.9),.09),-cup(p)-.02);P=np.array((a,b,c));o.append(model(f,P.min(0)-.35,P.max(0)+.35,240,L,44,ro=.55))
        s=spline([a,b,c],9);u=np.gradient(s,axis=0);u/=np.linalg.norm(u,axis=1,keepdims=True);back=np.cross(u,(1,0,0));back*=-np.sign(back[:,2:3]+1e-9);o.append(tube(s[1:]+back[1:]*r*.9,.035,D,4,ro=.6))   # the seam on the back
    tip=[np.array(c)+np.array((0,-.02,r*.62)) for a,b,c,r in fing];e=np.array
    W_=[];
    for k in range(4):
        W_.append(tip[k]+e((0,0,.06)))
        if k<3:W_.append((tip[k]+tip[k+1])/2+e((0,-.0,-.12)))
    o.append(tube(spline([tip[0]+e((-.30,-.10,-.16))]+W_+[tip[3]+e((.30,-.10,-.16))],24),.045,T,6,ro=.6))
    A=[e((.80,1.35,.22))*(1-t)+e((1.00,2.14,.50))*t for t in(.0,.33,.66,1.)];B=[e((1.16,1.10,.30))*(1-t)+e((1.44,1.56,.58))*t for t in(.0,.33,.66,1.)]   # the web: woven straps
    for a,b in zip(A,B):o.append(tube([a,(a+b)/2+(0,-.02,-.05),b],.085,I,8,flat=(1,.4,(0,1,.1)),ro=.55))
    for t in(.25,.70):o.append(tube([a*(1-t)+b*t+(0,0,.02) for a,b in zip(A,B)],.075,D,8,flat=(1,.42,(0,0,1)),ro=.55))
    o.append(tube(spline([fing[3][2]+e((.1,.12,.0)),(A[3]+B[3])/2+(.08,.14,.0),th[2]+e((-.05,.14,0))],7),.07,I,7,ro=.55))
    R=[(.80*math.cos(a),1.13+.82*math.sin(a)) for a in np.linspace(-2.7,-.45,13)];zz=lambda x:.27+.12*abs(x)**1.5;o.append(tube([(x,y,zz(x)) for x,y in R],.065,I,7,ro=.55))
    for a in np.linspace(-2.45,-.7,7):x,y=.80*math.cos(a),1.13+.82*math.sin(a);u=e((math.cos(a),math.sin(a),0))*.10;c=e((x,y,zz(x)));o.append(tube([c-u+(0,0,.01),c+(0,0,.085),c+u+(0,0,.01)],.03,T,5,caps=False,ro=.6))
    o.append(tube([(.70*math.cos(a),.24,-.02+.37*math.sin(a)) for a in np.arange(20)/20*tau],.15,I,8,True,flat=(.34,1,(0,1,0)),ro=.55));o+=put(turn([(0,0),(.12,0),(.12,.04),(.08,.065),(0,.07)],YEL,14,ro=.3),(0,.24,.39),rot(rx=pi/2))
    o+=put(baseball(br),bc+(0,.02,.06),rot(rx=.25,ry=.5,rz=.3));return o
def football():
    """lying on its side, laces up; the white stripes are bands of their own"""
    R,H=.72,1.25;rc=(H*H+R*R)/2/R;f=lambda x:max(0,math.sqrt(rc*rc-x*x)-(rc-R));X=[-1.25,-1.21,-1.1,-.97,-.84,-.70,-.5,-.25,0,.25,.5,.70,.84,.97,1.1,1.21,1.25]
    P=[(max(f(x),0) if abs(x)<1.24 else 0,x) for x in X];P[1]=(.075,P[1][1]);P[-2]=(.075,P[-2][1]);o=turn(P,'#8f3f1c',26,80,{4:W,11:W},ro=.5)
    for a in(pi/4,3*pi/4,5*pi/4,7*pi/4):o.append(tube([((f(x)+.002)*math.cos(a),x,(f(x)+.002)*math.sin(a)) for x in np.linspace(-1.15,1.15,13)],.018,'#4f200e',4,ro=.6))
    # the laces, on the side that will be on top (+x here)
    g=lambda y,z,u=0:(math.sqrt(max(0,(f(y)+u)**2-z*z)),y,z)
    o.append(tube([g(y,0,.02) for y in np.linspace(-.46,.46,9)],.045,W,8,flat=(1,.6,(1,0,0)),ro=.5))
    for y in np.linspace(-.38,.38,7):o.append(tube([g(y,z,.03) for z in(-.20,-.1,0,.1,.20)],.036,W,7,ro=.5))
    return put(o,(0,.72,0),rot(ry=.35)@rot(rx=.42)@rot(rz=pi/2))
def bowling():
    pin=[(0,0),(.17,0),(.2,.03),(.265,.25),(.315,.5),(.325,.66),(.30,.86),(.235,1.07),(.165,1.25),(.133,1.38),(.131,1.45),(.14,1.53),(.165,1.66),(.186,1.79),(.18,1.92),(.145,2.02),(.08,2.08),(0,2.095)];o=[]
    for x,z,t in((-.52,-.1,0),(.38,-.38,.0),(-.02,-.78,0)):o+=put(turn(pin,W,20,60,{8:RED,10:RED},ro=.22),(x,0,z))
    b=[ball(.5,PUR,26,15,ro=.15)];
    for a,c,r in((.0,.30,.062),(.34,.30,.062),(.17,-.02,.072)):
        d=np.array((math.sin(a-.17)*math.cos(c+.3),math.sin(c+.3),math.cos(a-.17)*math.cos(c+.3)));R=rot(ry=math.atan2(d[0],d[2]))@rot(rx=-math.asin(d[1]));b.append(plate(disc(r*1.25,16),.012,'#b9a2f5',.008,1,False,ro=.2).at(d*.492,R));b.append(plate(disc(r,16),.006,NAV,.002,1,False,ro=.7).at(d*.5025,R))
    return o+put(b,(.52,.5,.52),rot(rz=-.2))
def screen(w,h,d=.03,r=.06,c=MIN):return plate(rrect(w,h,r),d,c,.012,1,False,ro=.12,gl=.35)
def console():
    """a hand-held game: a little landscape on its screen"""
    o=[plate(rrect(1.9,3.0,.26,6),.30,PUR,.13,4,True,ro=.25).at((0,0,.12)),plate(rrect(1.9,3.0,.26,6),.30,'#6d4bd0',.13,4,True,ro=.25).at((0,0,.14),rot(ry=pi))]
    o+=[plate(rrect(1.62,1.36,.13,5),.05,NAV,.03,2,False,ro=.2).at((0,.62,.41)),screen(1.3,1.02,c='#8fe9f2').at((0,.64,.455))];z=.49
    o+=[plate([(-.64,-.5),(.64,-.5),(.64,-.16),(.44,-.05),(.2,-.18),(-.06,-.1),(-.3,.06),(-.5,-.02),(-.64,-.12)],.012,'#4fc46a',.004,1,False,ro=.3,gl=.25).at((0,.64,z-.008)),plate(rrect(1.27,.13,.03,2),.014,'#a8703a',.004,1,False,ro=.3,gl=.2).at((0,.2,z-.004)),plate(disc(.11,14),.012,YEL,.004,1,False,ro=.3,gl=.5).at((.42,.98,z-.008)),
        plate(rrect(.3,.09,.045,3),.012,W,.004,1,False,ro=.3,gl=.3).at((-.36,1.0,z-.008)),plate(rrect(.18,.09,.045,3),.014,W,.004,1,False,ro=.3,gl=.3).at((-.29,1.05,z-.008)),plate(rrect(.15,.2,.05,3),.03,RED,.01,1,False,ro=.3,gl=.3).at((-.12,.37,z-.004)),plate(rrect(.17,.1,.05,3),.034,'#ffd9b0',.01,1,False,ro=.3,gl=.3).at((-.12,.5,z-.004))]
    for x in(.16,.28,.40):o+=put(turn([(0,0),(.045,0),(.045,.014),(0,.018)],YEL,12,ro=.2,gl=.4),(x,.56,z),rot(rx=pi/2))
    c=Polygon(rrect(.56,.19,.05,3)).union(Polygon(rrect(.19,.56,.05,3)));o+=[plate(disc(.37,22),.02,'#6d4bd0',.015,1,False,ro=.35).at((-.48,-.62,.415)),plate(c,.11,NAV,.035,2,False,ro=.3).at((-.48,-.62,.425))]
    for x,y,q in((.30,-.74,RED),(.66,-.52,YEL)):o+=[plate(disc(.205,20),.02,'#6d4bd0',.015,1,False,ro=.35).at((x,y,.415))]+put(turn([(.16,0),(.16,.07),(.145,.1),(.1,.118),(0,.125)],q,18,60,ro=.18),(x,y,.425),rot(rx=pi/2))
    for x in(-.16,.14):o.append(plate(rrect(.24,.085,.042,3),.05,GRY,.02,1,False,ro=.35).at((x-.02,-1.08,.415),rot(rz=.45)))
    for i in range(4):o.append(plate(rrect(.045,.30,.022,2),.012,NAV,.004,1,False,ro=.6).at((.42+i*.105,-1.14,.417),rot(rz=-.45)))
    o+=put(turn([(.035,0),(.035,.02),(0,.03)],RED,10,ro=.2,gl=.8),(-.72,.98,.455),rot(rx=pi/2))
    for s in(-1,1):o.append(rbox(.5,.16,.3,.06,GRY,2,ro=.3).at((s*.56,1.49,.06)))
    o+=[rbox(.8,.1,.36,.045,NAV,2,ro=.3).at((0,-1.47,.12))];return put(o,(0,1.55,0),rot(rx=-.10))
def walkie():
    o=[plate(rrect(1.5,2.1,.24,6),.34,YEL,.12,4,True,ro=.28),plate(rrect(1.5,2.1,.24,6),.34,'#ef9f0c',.12,4,True,ro=.28).at((0,0,.01),rot(ry=pi))]
    o+=[rbox(.12,1.3,.42,.05,NAV,2,ro=.4).at((s*.75,-.1,0)) for s in(-1,1)]
    o+=[plate(rrect(1.16,.74,.12,5),.05,NAV,.03,2,False,ro=.2).at((0,.52,.33)),screen(.98,.56).at((0,.52,.372))]
    for i in range(4):o.append(plate(rrect(.11,.1+.1*i,.03,2),.014,BLU,.004,1,False,ro=.3,gl=.2).at((-.38+i*.145,.34+.05*i,.40)))
    for i,r in enumerate((.06,.13,.20)):o.append(tube([(.34+r*math.cos(a),.40+r*math.sin(a),.405) for a in np.linspace(.95,2.2,5)],.02,BLU,4,ro=.3,gl=.2))
    o+=[plate(disc(.44,28),.035,'#ef9f0c',.025,2,False,ro=.35).at((0,-.38,.325)),plate(disc(.37,26),.02,NAV,.01,1,False,ro=.5).at((0,-.38,.35))]
    for y in(-.24,-.12,0,.12,.24):o.append(rbox(2*math.sqrt(.35**2-y*y)-.03,.05,.05,.02,YEL,1,ro=.35).at((0,-.38+y,.372)))
    for x,c in((-.5,RED),(.5,TEA)):o+=put(turn([(.1,0),(.1,.05),(.085,.075),(0,.085)],c,14,60,ro=.2),(x,-.86,.325),rot(rx=pi/2))
    # aerial, turning knob with its ridges, button to talk
    o+=put(turn([(0,0),(.16,0),(.16,.14),(.115,.2),(.10,.24),(.075,1.05),(.07,1.1),(.1,1.14),(.115,1.2),(.1,1.27),(0,1.31)],NAV,14,40,{6:RED,7:RED,8:RED,9:RED},ro=.35),(-.46,1.02,0))
    k=[(.2+(.022 if i%2 else 0),i/20*tau) for i in range(20)];o+=[plate([(r*math.cos(a),r*math.sin(a)) for r,a in k],.24,ORA,.04,2,False,ro=.3).at((.36,1.02,0),rot(rx=-pi/2)),rbox(.04,.02,.16,.009,W,1,ro=.3).at((.36,1.262,-.1))]
    o+=[rbox(.1,.5,.22,.045,RED,2,ro=.25).at((-.82,.35,.02))];return put(o,(0,1.06,0),rot(rx=-.07))
def drone():
    """a friendly one with a face"""
    o=[model(lambda p:smin(ell(p,(0,1.16,0),(.80,.40,1.0)),ell(p,(0,1.10,.62),(.52,.34,.44)),.2),(-.9,.6,-1.1),(.9,1.65,1.15),620,YEL,54,ro=.22),model(lambda p:smin(ell(p,(0,1.0,0),(.72,.36,.9)),ell(p,(0,.98,.58),(.5,.34,.5)),.2),(-.85,.55,-1.),(.85,1.45,1.2),420,NAV,46,ro=.35)]
    o+=[tube([(-.0,1.50,-.62),(0,1.575,-.2),(0,1.56,.3),(0,1.40,.74)],.10,W,8,flat=(1,.35,(0,1,0)),ro=.25)]
    for s in(-1,1):   # eyes, and the lamps at the back
        e=np.array((s*.25,1.02,1.03));R=rot(ry=s*.28);o+=put([ball((.15,.17,.07),W,16,8,ro=.15),ball((.095,.11,.05),MIN,14,7,ro=.15,gl=.5).at((0,0,.045)),ball((.05,.06,.03),NAV,12,6,ro=.1).at((0,0,.085)),ball((.024,.024,.015),W,8,5,ro=.1,gl=.6).at((.03,.045,.11))],e,R)
        o.append(ball((.07,.05,.04),RED,10,6,ro=.2,gl=.6).at((s*.3,1.1,-.93)))
    o.append(tube([(-.10,.845,1.07),(0,.80,1.09),(.10,.845,1.07)],.022,W,5,ro=.3))
    for sx in(-1,1):
        for sz in(-1,1):
            c=np.array((sx*1.28,1.36,sz*1.02));o.append(tube(spline([(sx*.5,1.12,sz*.42),(sx*.9,1.17,sz*.74),c-(0,.12,0)],7),[.15,.14,.125,.115,.11,.105,.1],NAV,8,ro=.35));o+=put(turn([(0,-.26),(.1,-.25),(.17,-.16),(.19,-.02),(.19,.1),(.155,.16),(0,.17)],RED,16,45,ro=.22),c)
            n0=len(o);o+=put(turn([(.05,.15),(.05,.24),(.1,.25),(.1,.3),(.04,.34),(0,.345)],W,12,45,ro=.2),c)
            for a in(0,pi):o.append(tube([(.05,0,0),(.16,0,0),(.32,0,0),(.44,0,0),(.52,0,0)],[.05,.085,.095,.08,.05],GRY,6,flat=(1,.2,(.0,1,.35)),ro=.25).at(c+(0,.275,0),rot(ry=a+.7*sx+.3*sz)))
            for x in o[n0:]:x.spin=(1,(float(c[0]),float(c[1]),float(c[2])),6.4*sx*sz)
            o.append(ring(.60,.035,TEA,24,5,ro=.25).at(c+(0,.27,0),rot(rx=pi/2)));o+=[tube([c+(0,.02,0),c+np.array((math.cos(a)*.6,.27,math.sin(a)*.6))],.022,TEA,4,caps=False,ro=.3) for a in(.5,.5+tau/3,.5+2*tau/3)]
        o.append(tube(spline([(sx*.72,.10,-.72),(sx*.74,.05,-.5),(sx*.74,.05,.5),(sx*.72,.12,.76)],9),.05,NAV,7,ro=.4));o+=[tube([(sx*.42,.86,z),(sx*.72,.08,z*1.1)],.045,GRY,6,caps=False,ro=.3) for z in(-.36,.36)]
    return o
OWN={'#96561f','#c98a45','#5e3212','#8f3f1c'}   # colours that must be exactly these
TOYS=dict(tt_duck_03=glove,tt_duck_02=football,tt_cups_01=bowling,tt_steps_01=console,tt_buttons_03=walkie,tt_piano_02=drone)
import toys2;TOYS.update(toys2.TOYS)
import toys3;TOYS.update(toys3.TOYS)
