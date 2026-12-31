"""Dino Island: trees and plants from a few growing rules (crown: a wooden frame with clouds of leaves, whorl: leaves around a middle, fronds, stalks)"""
import numpy as np,sculpt
from sculpt import *
from wild import tubemesh,frond
TA=6.28318;FARM=getattr(sculpt,'FARM',False)
def tb(pts,col,seg=6,kind='bark'):return P(*tubemesh([tuple(p) for p in pts],col,seg),kind)
def cloud(b,n,R,g,L,wd=.24,FE=None,droop=.4,low=-.5):
    """leaves all around a ball (x, y, z, wide, high)"""
    FE=[] if FE is None else FE
    for i in range(n):
        y=1-(1-low)*(i+.5)/n;a=i*2.39996;t=np.sqrt(max(0,1-y*y));u=np.array((np.cos(a)*t,y,np.sin(a)*t));k=.86+.22*R.rand();c=np.array(b[:3])+u*np.array((b[3],b[4],b[3]))*k;d=u+R.normal(0,.5,3);d[1]-=.15;h=cl(.5+.5*y+R.uniform(-.25,.25));j=h*(len(g)-1.01);q=g[int(j)]*(1-j%1)+g[int(j)+1]*(j%1);l=L*R.uniform(.75,1.25);v,nn,cc=blade(c,d,(0,1,.01),l,l*wd,(q*.75,q),droop,2,.25);m=u*np.array((1/b[3],1/b[4],1/b[3]));m/=np.linalg.norm(m);FE.append((v,[m*.8+x*.35 for x in nn],cc))
    return FE
def crown(trunk,blobs,cols,wood=('#584636','#251c15','#33451a'),L=.7,n=240,wd=.24,tr=4200,inner='#0e1a08',top='#22380f',roots=0,branch=.24,rough=.035,extra=(),seed=5,droop=.4,low=-.5,knots=0,bs=0.):
    """trunk: points (x, y, z, r); blobs: (x, y, z, wide, high)"""
    R=np.random.RandomState(seed);trunk=[tuple(p) for p in trunk];T=np.array(trunk);tp=T[-1];mr=max(max(abs(b[0]),abs(b[2]))+b[3] for b in blobs);yh=max(b[1]+b[4] for b in blobs);yl=min(b[1]-b[4] for b in blobs);w0=T[0,3]
    br=[]
    for b in blobs:
        k=int(np.argmin(np.abs(T[:,1]-min(b[1]*.72,tp[1]))));a=T[k];br.append([(a[0],a[1],a[2],a[3]*.72),((a[0]+b[0])/2,(a[1]*.45+b[1]*.55)-b[4]*.3-bs,(a[2]+b[2])/2,branch),(b[0],b[1]-.1*b[4],b[2],branch*.6)])
    rt=[(i*TA/max(1,roots)+.4*np.sin(i*3),w0*(.45+.15*np.sin(i*5))) for i in range(roots)]
    def f(p):
        d=tube(p,trunk,4,.12)
        for a,w in rt:d=smin(d,tube(p,[(np.cos(a)*w0*.4,w0*2.4,np.sin(a)*w0*.4,w*.8),(np.cos(a)*w0*1.3,w0*.9,np.sin(a)*w0*1.3,w*.75),(np.cos(a+.2)*w0*2.6,-.05,np.sin(a+.2)*w0*2.6,w*.4)],3,.05),w0*.35)
        for b in br:d=smin(d,tube(p,b,3,.04),.2)
        return d+rough*np.sin(np.arctan2(p[2],p[0])*11+np.sin(p[1]*1.3)*2)+rough*noise(p,4,2)
    e=max(w0*2.9 if roots else w0*1.6,mr*.75);dens=lambda p:np.minimum.reduce([ell(p,b[:3],(b[3]*.84,b[4]*.78,b[3]*.84)) for b in blobs])+.1*L*4*noise(p,2.2/max(L,.4),6)*.7
    FE=[];g=[lin(x) for x in cols]
    for b in blobs:cloud(b,n if n>0 else 60,R,g,L,wd,FE,droop,low)
    o=[K_(f,wood[0],'bark',tr,((-e,-.1,-e),(e,yh-.1,e)),[(lambda p,n_:sm(.2,.9,-noise(p,2.6,7))*.6,wood[1]),(lambda p,n_:sm(-.1,.5,noise(p,1.4,2)+n_[:,1]*.5)*sm(yl*.7,yl*.1,p[1])*.8,wood[2])],n=3e6)]
    if inner:o.append(K_(dens,inner,'leaf',1300,((-mr-.3,yl-.4,-mr-.3),(mr+.3,yh+.3,mr+.3)),[(lambda p,n_:sm(.2,1,n_[:,1])*.7,top)],n=8e5))
    o.append(leaves(FE))
    for x in extra:o+=x(R)
    return o
G=('#122409','#24401a','#3f5f1e','#6b7d2a')
def hang(blobs,n,lo,hi,col='#2c3516',g=('#24401a','#3f5f1e'),step=.4):
    def x(R):
        o=[];FE=[]
        for i in range(n):
            b=blobs[i%len(blobs)];a=R.uniform(0,TA);r=b[3]*R.uniform(.55,.95);x,z=b[0]+np.cos(a)*r,b[2]+np.sin(a)*r;y=b[1]-b[4]*.25;e=max(.3,y-R.uniform(lo,hi));w=R.uniform(-.2,.2);o.append(tb([(x,y,z,.045),(x+w,(y+e)/2,z+w*.5,.05),(x,e,z,.03)],col,4));FE+=[blade((x+w*.6,y-(y-e)*t,z+w*.5),(np.cos(t*40),-.4,np.sin(t*40)),(0,1,0),.34,.09,(lin(g[0]),lin(g[1])),.3,2,.2) for t in np.arange(.2,1,step/(y-e))]
        return o+[leaves(FE)]
    return x
def acacia():B=[(0,7.0,0,2.7,.55),(2.6,6.4,.9,2.0,.45),(-2.7,6.6,-.3,2.1,.48),(.3,6.2,-2.6,1.9,.42),(-.4,6.1,2.7,1.9,.42)];return crown([(0,0,0,.5),(.25,1.8,.1,.33),(-.1,3.4,0,.28),(0,4.8,0,.22)],B,('#28300f','#4c5a1c','#7d7a2c'),('#6a5440','#2a1f16','#43401c'),L=.42,n=150,branch=.16,low=-.2)
def baobab():B=[(0,7.7,0,1.5,.8),(1.9,7.2,.6,1.3,.65),(-1.8,7.4,.5,1.3,.7),(.5,7.1,-1.8,1.3,.65),(-.6,7.0,1.9,1.2,.6),(2.0,6.5,-1.3,1.0,.5),(-2.1,6.4,-1.1,1.0,.5)];return crown([(0,0,0,1.9),(0,1.5,0,1.65),(0,3.6,0,1.6),(0,5.2,0,1.15),(0,6.0,0,.6)],B,('#26340f','#4c5f1c','#76802f'),('#7a6450','#3a2c20','#5c4a38'),L=.45,n=90,roots=0,branch=.42,rough=.05)
def redtree():B=[(0,7.2,0,2.3,1.5),(1.9,5.7,.6,1.6,1.1),(-1.9,6.0,-.3,1.7,1.1),(.2,5.5,-1.9,1.5,1.),(-.2,5.4,1.9,1.5,1.)];return crown([(0,0,0,.62),(.2,1.8,.1,.42),(0,3.8,0,.36),(0,5.8,0,.24)],B,('#4a1208','#8a2a10','#b8501a','#c8842c'),('#4a3a30','#1f1712','#4a3a1a'),L=.6,n=190,roots=5,inner='#2c0c06',top='#5c1c0c')
def pinktree():B=[(0,5.6,0,2.2,1.2),(2.1,4.6,.5,1.6,.9),(-2.0,4.9,.3,1.6,.95),(.3,4.5,-2.0,1.5,.85)];return crown([(0,0,0,.5),(-.35,1.4,.1,.36),(.25,2.8,0,.32),(0,4.2,0,.22)],B,('#5a1c38','#a04468','#cf7c98','#e0aab4'),('#40322c','#1a1310','#3a3a20'),L=.42,n=230,wd=.34,roots=4,inner='#3a1024',top='#6e2a48',extra=[lambda R:[leaves([blade((np.cos(a)*r,.02,np.sin(a)*r),(np.cos(a*3),.1,np.sin(a*3)),(0,1,0),.3,.09,(lin('#a04468'),lin('#cf7c98')),.1,2,.2) for a,r in zip(R.uniform(0,TA,60),R.uniform(.6,3,60))])]])
def ginkgo():B=[(0,8.6,0,1.5,1.3),(.9,7.0,.3,1.6,1.1),(-1.0,6.6,-.3,1.7,1.1),(.2,5.2,-1.2,1.6,.9),(-.1,5.0,1.3,1.6,.9)];return crown([(0,0,0,.45),(0,3,0,.34),(0,6,0,.24),(0,8,0,.14)],B,('#6a4a0c','#a87c14','#cfa42a','#dcc05a'),('#5a4c3c','#2a2018','#4a4420'),L=.5,n=170,wd=.36,inner='#3c2a08',top='#7a5a10',roots=4,branch=.15)
def fig():
    B=[(0,7.6,0,2.6,1.3),(2.9,6.6,.8,2.2,1.),(-2.9,6.8,.3,2.2,1.05),(.5,6.4,-2.9,2.1,1.),(-.5,6.3,2.9,2.1,1.)];return crown([(0,0,0,1.0),(0,2,0,.85),(0,4.4,0,.7),(0,6.2,0,.4)],B,G,('#5c5044','#241d18','#33401c'),L=.7,n=200,roots=7,extra=[hang(B,12,2,5),lambda R:[tb([(np.cos(a)*r,6.0,np.sin(a)*r,.09),(np.cos(a)*r*1.02,3,np.sin(a)*r*.98,.1),(np.cos(a)*r,0,np.sin(a)*r,.17)],'#5c5044',5) for a,r in zip(np.linspace(0,5.6,9),(2.6,1.9,3.1,2.2,2.9,1.8,3.2,2.4,2.8))]])
def mangrove():
    B=[(0,5.4,0,1.9,1.0),(1.6,4.7,.5,1.4,.8),(-1.5,4.8,-.4,1.5,.8)];return crown([(0,1.7,0,.3),(.1,2.8,0,.27),(0,4.2,0,.2)],B,('#142a16','#2a4a26','#4a6a34','#7a8a44'),('#5a4a3c','#1e1814','#22301a'),L=.55,n=200,branch=.13,wd=.3,extra=[lambda R:[tb(spline([(0,2.2+.3*np.sin(i*2),0,.13),(np.cos(a)*r*.6,1.7,np.sin(a)*r*.6,.12),(np.cos(a)*r,.8,np.sin(a)*r,.1),(np.cos(a)*r*1.12,-.1,np.sin(a)*r*1.12,.08)],2),'#4a3c30',5) for i,(a,r) in enumerate(zip(np.linspace(0,5.8,13),R.uniform(1.0,2.2,13)))]])
def swampcyp():
    B=[(0,10.3,0,1.6,1.),(1.6,8.7,.4,1.5,.7),(-1.6,8.9,-.2,1.5,.7),(.2,7.8,-1.6,1.4,.6),(0,7.6,1.6,1.4,.6)];return crown([(0,0,0,1.35),(0,.9,0,.85),(0,2.6,0,.55),(0,6,0,.42),(0,9.5,0,.22)],B,('#1c2c18','#34482a','#56643a'),('#5c4c40','#2a211a','#2c3a1c'),L=.55,n=140,roots=9,branch=.15,wd=.16,extra=[lambda R:[leaves([blade((b[0]+np.cos(a)*b[3]*.8,b[1]-.2,b[2]+np.sin(a)*b[3]*.8),(.05,-1,.05),(np.cos(a),.1,np.sin(a)),R.uniform(1.,2.4),.1,(lin('#5a5e48'),lin('#8a8c70')),.02,3,.1) for b in B for a in R.uniform(0,TA,11)])]])
def willow():
    B=[(0,6.2,0,2.2,1.),(1.6,5.6,.6,1.5,.8),(-1.6,5.7,-.4,1.5,.8)];return crown([(0,0,0,.62),(.15,1.6,0,.48),(-.1,3.4,0,.4),(0,5.2,0,.25)],B,('#2a3a12','#4a5e20','#77863a'),('#54463a','#221a14','#3a421c'),L=.55,n=140,wd=.16,roots=5,extra=[lambda R:[leaves([blade((np.cos(a)*r,5.7-r*.25-.75*j,np.sin(a)*r),(np.cos(a)*.18,-1,np.sin(a)*.18),(np.cos(a),.2,np.sin(a)),1.15,.13,(lin('#3a4c18'),lin('#7a8a3c')),.05,2,.15) for a,r in zip(np.linspace(0,TA*3,54),R.uniform(1.9,3.,54)) for j in range(R.randint(3,6))])]])
def conifer(cols,snow=0,tiers=11,h=11.,w=3.1,wood='#4a382c',dr=.35):
    def g_():
        R=np.random.RandomState(4);FE=[];g=[lin(x) for x in cols]
        for i in range(tiers):
            t=i/(tiers-1);y=h*(.16+.76*t);r=w*(1-t)**.85+.35;m=max(8,int(26*(1-t)+9))
            for k in range(m):
                a=k*TA/m+i*.7+R.uniform(-.1,.1);q=g[k%2]*R.uniform(.85,1.15);FE.append(blade((np.cos(a)*.1,y+.2,np.sin(a)*.1),(np.cos(a),.12,np.sin(a)),(0,1,0),r*R.uniform(.88,1.08),r*.2+.06,(q*.6,q),dr,3,.35))
                if snow and k%5!=4:FE.append(blade((np.cos(a)*r*.18,y+.3,np.sin(a)*r*.18),(np.cos(a),.12,np.sin(a)),(0,1,0),r*.76,r*.14+.04,(lin('#aab4c4'),lin('#e2e8f0')),dr,3,.3))
        FE+=[blade((0,h*.93,0),(np.cos(a)*.3,1,np.sin(a)*.3),(np.cos(a),0,np.sin(a)),h*.1,.12,(g[0],g[-1] if not snow else lin('#dfe6ee')),.1,2,.2) for a in np.linspace(0,5,5)]
        return [tb([(0,h*(.13+.76*t),0,(w*(1-t)**.85+.3)*.62),(0,h*(.13+.76*t)+h*.13,0,.04)],cols[0],8,'leaf') for t in np.linspace(0,.9,7)]+[tb([(0,-.05,0,.36),(0,.5,0,.24),(0,h*.5,0,.16),(0,h*.98,0,.03)],wood,7),leaves(FE)]
    return g_
def araucaria():
    R=np.random.RandomState(4);FE=[];o=[];g=[lin('#1a3012'),lin('#48602a')]
    for i in range(16):
        a=i*2.4;y=8.2+i*.16;L=2.9-.09*i;pts=spline([(0,y,0,.12),(np.cos(a)*L*.5,y+.05,np.sin(a)*L*.5,.09),(np.cos(a)*L,y+.9,np.sin(a)*L,.05)],3);o.append(tb(pts,'#3a3a22',5))
        for q in pts[1:]:
            for b in range(5):c=b*TA/5;FE.append(blade(q[:3],(np.cos(a)*.7+np.cos(c)*.5,.45,np.sin(a)*.7+np.sin(c)*.5),(0,1,0),.62,.1,(g[0],g[1]),-.2,2,.2))
    return [K_(lambda p:tube(p,[(0,0,0,.62),(0,1,0,.42),(0,5,0,.34),(0,10.6,0,.2)],4)+.03*np.sin(p[1]*9),'#6a5646','bark',900,((-.8,-.1,-.8),(.8,10.9,.8)),[(lambda p,n:sm(.2,.8,np.sin(p[1]*9))*.6,'#2c2118')],n=6e5)]+o+[leaves(FE)]
def redwood():
    B=[(0,24,0,2.6,3.0),(1.6,20,.8,2.3,1.6),(-1.8,18.5,-.4,2.3,1.5),(.4,16.5,-2,2.2,1.3),(-.3,15.2,2.1,2.2,1.3)];return crown([(0,0,0,2.5),(0,2.5,0,1.8),(0,9,0,1.45),(0,17,0,1.0),(0,24,0,.4)],B,('#16240f','#2a3e1a','#45592a'),('#6e3e26','#2e160c','#3f4a20'),L=1.1,n=220,wd=.2,roots=9,branch=.3,rough=.09,tr=6000,extra=[lambda R:[ball((np.cos(a)*1.75,y,np.sin(a)*1.75),(.55,.12,.55),None,'#a8763c','horn',5,9) for a,y in((.6,2.6),(1.0,3.6),(.3,4.4),(3.4,3.0),(3.9,4.1))]])
def dead(c='#3c342e',ember=0):
    def g_():
        R=np.random.RandomState(7);BR=[[(0,2.2+i*.55,0,.2-.012*i),(np.cos(i*2.1)*.9,3.3+i*.62,np.sin(i*2.1)*.9,.11),(np.cos(i*2.1+.3)*1.9,3.9+i*.7+.4*np.sin(i),np.sin(i*2.1+.3)*1.9,.035)] for i in range(7)]
        o=[K_(lambda p:U(.12,tube(p,[(0,0,0,.6),(.15,1.2,0,.4),(-.1,3.2,.1,.3),(.2,5.4,0,.18),(.1,7.0,.1,.05)],4),*[tube(p,[(np.cos(a)*.2,.8,np.sin(a)*.2,.22),(np.cos(a)*1.3,-.05,np.sin(a)*1.3,.1)],1) for a in(0,1.3,2.6,3.9,5.1)],*[tube(p,b,3) for b in BR])+.03*noise(p,5,2),c,'bark',2400,((-2.3,-.1,-2.3),(2.3,8.6,2.3)),[(lambda p,n:sm(.1,.8,noise(p,2,3))*.7,'#16120f')],[(lambda p:.17-np.abs(noise(p,1.6,12,2))-np.maximum(0,p[1]-3)*.06,'#ff5a12',.12,'lava')] if ember else [],n=1.6e6)]
        for b in BR[::2]:o.append(tb([b[1][:3]+(.06,),(b[1][0]*1.5+.2,b[1][1]+.9,b[1][2]*1.5-.2,.015)],c,4))
        return o
    return g_
def stump():
    R=np.random.RandomState(3);return [K_(lambda p:smax(U(.2,tube(p,[(0,0,0,.95),(0,.5,0,.72),(0,1.5,0,.68)],3),*[tube(p,[(np.cos(a)*.4,.5,np.sin(a)*.4,.28),(np.cos(a)*1.5,-.05,np.sin(a)*1.5,.12)],1) for a in(0,1.1,2.4,3.6,4.9)])+.05*noise(p,4,2),p[1]-1.15-.12*np.sin(p[0]*5+p[2]*3),.04),'#54402e','bark',900,((-1.7,-.1,-1.7),(1.7,1.6,1.7)),[(lambda p,n:sm(.7,.95,n[:,1])*sm(.9,1.1,p[1])*.95,'#a07c50'),(lambda p,n:sm(.6,1,np.sin(np.hypot(p[0],p[2])*26))*sm(.8,.95,n[:,1])*(p[1]>1)*.6,'#5e4226'),(lambda p,n:sm(-.1,.5,noise(p,2,4))*sm(.9,.3,p[1])*.8,'#3a4c1c')],n=5e5)]+[ball((np.cos(a)*.78,y,np.sin(a)*.78),(.25,.06,.25),None,'#c08a48','horn',5,8) for a,y in((.6,.5),(.9,.75),(4.0,.6))]
def fronds(n,L,up,dr,m,W,c1,c2,stem='#4a4a20',base=(0,.1,0),seed=9,rn=.2):
    R=np.random.RandomState(seed);FE=[];st=[]
    for i in range(n):frond(R,base,i*2.4+R.uniform(-.2,.2),R.uniform(L*.78,L*1.1),R.uniform(up*.85,up*1.15),R.uniform(dr*.9,dr*1.15),m,W,lin(c1),lin(c2),FE,st)
    return [leaves(FE)]+[tb(s,stem,4,'leaf') for s in st]
def treefern():
    T=[(0,0,0,.42),(.1,1.4,0,.24),(-.05,3.2,.05,.22),(0,4.9,0,.2)];return [K_(lambda p:tube(p,T,4)+.035*np.sin(p[1]*15+np.arctan2(p[2],p[0])*3),'#33281e','bark',700,((-.6,-.1,-.6),(.6,5.2,.6)),[(lambda p,n:sm(.3,.9,np.sin(p[1]*15+np.arctan2(p[2],p[0])*3))*.6,'#6a5238')],n=5e5)]+fronds(13,3.1,.75,.95,14,.8,'#1c3a14','#5a7c2c',base=(0,4.9,0))+fronds(6,1.7,-.5,.6,7,.4,'#3a2a16','#6a4e28',base=(0,4.8,0),seed=3)+[tb([(np.cos(a)*.1,4.9,np.sin(a)*.1,.05),(np.cos(a)*.3,5.7,np.sin(a)*.3,.045),(np.cos(a)*.5,5.85,np.sin(a)*.5,.06)],'#6a5a2c',4,'leaf') for a in(0,2,4)]
def fan(R,b,d,L,n,c1,c2,FE,sp=1.25,w=.09):
    """a palm fan: single leaves from one point"""
    B=basis(d)
    for i in range(n):a=-sp+2*sp*i/(n-1);FE.append(blade(b,B[:,2]*np.cos(a)+B[:,0]*np.sin(a)+B[:,1]*.12*np.sin(i*9),B[:,1],L*(.75+.25*np.cos(a)),L*w,(c1,c2),.3,2,.3))
def fanpalm():
    R=np.random.RandomState(2);FE=[];o=[K_(lambda p:tube(p,[(0,0,0,.45),(.1,2,0,.3),(-.1,4.5,0,.28),(0,6.3,0,.33)],4)+.04*np.sin(p[1]*11),'#7a6650','bark',700,((-.6,-.1,-.6),(.6,6.7,.6)),[(lambda p,n:sm(.2,.9,np.sin(p[1]*11))*.6,'#3a2c1e')],n=5e5)]
    for i in range(17):
        a=i*2.4;e=.95-.11*i;d=np.array((np.cos(a),e,np.sin(a)));d/=np.linalg.norm(d);q=np.array((0,6.4,0))+d*1.35;o.append(tb([(0,6.4,0,.05),tuple(q)+(.035,)],'#5a6428',4,'leaf'));fan(R,q,d+np.array((0,-.1,0)),1.5,11,lin('#203a16'),lin('#5e7c30') if e>-.5 else lin('#8a7440'),FE)
    return o+[leaves(FE)]
def banana():
    R=np.random.RandomState(3);FE=[];c1,c2=lin('#2a4c16'),lin('#6c8a30')
    for i in range(10):a=i*2.4;FE.append(blade((0,2.6,0),(np.cos(a)*.75,1.0-.06*i,np.sin(a)*.75),(-np.cos(a),.8,-np.sin(a)),R.uniform(2.4,3.2),.42,(c1,c2 if i!=7 else lin('#8a7030')),.55,6,.3))
    b=[ball((.62+.1*np.cos(a)*1.2,2.05-.17*j,.1+np.sin(a)*.16),(.05,.17,.05),rot(rz=.4*np.cos(a),rx=-.4*np.sin(a)),'#c8a22c','horn',5,6) for j in range(4) for a in np.linspace(0,5.2,6)]
    return [tb([(0,0,0,.3),(0,1.2,0,.24),(0,2.7,0,.17)],'#6e7434',9,'leaf'),tb([(0,2.6,0,.07),(.45,2.75,.05,.06),(.64,2.2,.1,.05),(.62,1.1,.1,.03)],'#5a6428',5,'leaf'),ball((.62,1.0,.1),(.14,.26,.14),None,'#5a1c30','leaf',7,8),leaves(FE)]+b
def cycad():return [K_(lambda p:ell(p,(0,.45,0),(.55,.62,.55))+.05*np.sin(p[1]*16)*np.sin(np.arctan2(p[2],p[0])*8),'#4a3a28','bark',400,((-.8,-.1,-.8),(.8,1.2,.8)),[(lambda p,n:sm(.2,.7,noise(p,5,2))*.5,'#8a6c48')],n=2e5),ball((0,1.3,0),(.24,.42,.24),None,'#b8782c','horn',7,9)]+fronds(16,2.5,.85,.9,15,.5,'#16341c','#48703c',base=(0,.95,0),seed=2)
def dragontree():
    R=np.random.RandomState(6);FE=[];T=[];tips=[]
    for i in range(6):a=i*TA/6;r=1.25;T.append([(0,2.5,0,.4),(np.cos(a)*r*.6,3.6,np.sin(a)*r*.6,.26),(np.cos(a)*r*1.35,4.7,np.sin(a)*r*1.35,.17)]);tips.append(T[-1][-1])
    for i in range(6):a=i*TA/6+.5;tips.append((np.cos(a)*2.4,4.9,np.sin(a)*2.4,.12));T.append([T[i][1][:3]+(.2,),tips[-1]])
    tips.append((0,5.1,0,.2));T.append([(0,2.5,0,.42),(0,5.1,0,.18)])
    for t in tips:
        for k in range(20):a=k*2.4;e=1.1-1.0*k/20;FE.append(blade(t[:3],(np.cos(a)*(1-e*.55),e,np.sin(a)*(1-e*.55)),(0,1,0),R.uniform(.85,1.15),.075,(lin('#24401c'),lin('#6a8440')),.3,2,.25))
    return [K_(lambda p:U(.16,tube(p,[(0,0,0,.75),(0,1.2,0,.5),(0,2.7,0,.46)],3),*[tube(p,b,3) for b in T])+.02*noise(p,6,2),'#7a6a58','bark',2300,((-2.8,-.1,-2.8),(2.8,5.4,2.8)),[(lambda p,n:sm(.3,.9,-noise(p,3,3))*.6,'#3c2e24')],n=1.3e6),leaves(FE)]
def bamboo():
    R=np.random.RandomState(5);o=[];FE=[]
    for i in range(13):
        a=i*2.4;r=.12+.75*np.sqrt(i/13);x,z=np.cos(a)*r,np.sin(a)*r;h=R.uniform(4.8,7.4);l=.13*h*r;tx,tz=np.cos(a)*l,np.sin(a)*l;c='#6e7a30' if i%3 else '#8c8638';o.append(tb([(x,-.05,z,.1),(x+tx*.2,h*.4,z+tz*.2,.095),(x+tx*.6,h*.75,z+tz*.6,.07),(x+tx,h,z+tz,.02)],c,6,'horn'))
        for t in np.linspace(.12,.8,6):o.append(tb([(x+tx*t*t,h*t-.03,z+tz*t*t,.115),(x+tx*t*t,h*t+.03,z+tz*t*t,.115)],'#3e4418',6,'horn')) if not FARM and i%2 else 0
        for t in np.linspace(.42,1,8):
            for k in range(3):b=R.uniform(0,TA);FE.append(blade((x+tx*t*t,h*t,z+tz*t*t),(np.cos(b),.25,np.sin(b)),(0,1,0),R.uniform(.5,.85),.075,(lin('#2c4214'),lin('#74883a')),.55,2,.2))
    return [x for x in o if x]+[leaves(FE)]
def horsetail():
    R=np.random.RandomState(2);o=[];FE=[]
    for i,(x,z,h) in enumerate(((0,0,3.6),(.42,.25,2.7),(-.38,.3,3.0),(.1,-.45,2.4),(-.35,-.3,1.8))):
        o.append(tb([(x,0,z,.09),(x,h*.6,z,.07),(x,h,z,.02)],'#5e7038',6,'leaf'))
        for t in np.linspace(.12,.95,11):
            for k in range(9):a=k*TA/9+t*9;FE.append(blade((x,h*t,z),(np.cos(a),.55,np.sin(a)),(0,1,0),.62*(1-t*.72),.022,(lin('#2a4818'),lin('#7a9444')),.2,2,.2))
    return o+[leaves(FE)]
def whorl(n,L,W,c1,c2,up=(.35,1.),droop=.5,seg=4,base=.1,wide=.42,fold=.3,seed=3,r=.08,edge=None,kind='leaf',extra=()):
    """leaves around a middle"""
    R=np.random.RandomState(seed);FE=[]
    for i in range(n):a=i*2.39996;t=i/max(1,n-1);e=up[1]+(up[0]-up[1])*(1-t);q=R.uniform(.85,1.12);FE.append(blade((np.cos(a)*r,base,np.sin(a)*r),(np.cos(a),e,np.sin(a)),(0,1,0),L*R.uniform(.85,1.1)*(1-.25*t),W,(lin(c1)*q,lin(edge if edge and i%2 else c2)*q),droop,seg,fold,wide))
    return [leaves(FE,kind)]+[y for x in extra for y in x(R)]
def agave():return whorl(26,1.5,.16,'#3a5648','#8aa080',(.25,2.2),.1,4,.1,fold=.45,extra=[lambda R:[ball((0,.12,0),(.3,.2,.3),None,'#4a5c48','leaf',5,8)]])
def bromel():return whorl(24,1.05,.12,'#5a1410','#c8481c',(.3,1.9),.35,4,.1,fold=.4,edge='#5a7a28',extra=[lambda R:[cones([((0,.4,0),(np.cos(a)*.12,1.25,np.sin(a)*.12),.12,(0,0,0)) for a in(0,2,4)],'leaf','#c8481c','#e8c02c',6,2)]])
def taro():
    R=np.random.RandomState(4);FE=[];o=[]
    for i in range(9):
        a=i*2.4;h=R.uniform(1.3,2.3);r=.35+.07*i;t=(np.cos(a)*r*1.2,h,np.sin(a)*r*1.2);o.append(tb([(0,0,0,.05),(np.cos(a)*r*.6,h*.6,np.sin(a)*r*.6,.045),t+(.03,)],'#5a6a30',5,'leaf'));k=R.uniform(.85,1.15)
        O=[(0,.18),(.3,.42),(.62,.3),(.72,-.1),(.5,-.6),(0,-1.25),(-.5,-.6),(-.72,-.1),(-.62,.3),(-.3,.42)];D=basis((-np.cos(a)*.25,.0,-np.sin(a)*.25),(0,1,0));e=np.array((np.cos(a)*.45,1,np.sin(a)*.45));e/=np.linalg.norm(e);x=np.array((-np.sin(a),0,np.cos(a)));y=np.cross(e,x)
        if y@np.array((np.cos(a),0,np.sin(a)))>0:y=-y
        from beasts import slab
        o.append(slab([(u*k,v*k) for u,v in O],t,np.stack([x,y,np.cross(x,y)],1),.03,'#5e7a34' if i%4 else '#7a3a40','#234018','leaf',mid=(0,-.1)))
    return o
def monstera():
    R=np.random.RandomState(8);FE=[];o=[];g1,g2=lin('#16300f'),lin('#3e6424')
    for i in range(12):
        a=i*2.4;h=R.uniform(.7,1.7);r=.3+.05*i;t=np.array((np.cos(a)*r,h,np.sin(a)*r));o.append(tb([(0,0,0,.045),tuple(t)+(.03,)],'#4a5a28',4,'leaf'));d=np.array((np.cos(a),-.25,np.sin(a)));sd=np.array((-np.sin(a),0,np.cos(a)))
        for k in range(7):
            u=k/6
            for s in(-1,1):FE.append(blade(t+d*u*.95,sd*s+d*(.25+.8*u),(0,1,0),.72*np.sin(np.pi*(.25+.65*u)),.13,(g1,g2),.35,2,.2))
    return o+[leaves(FE)]
def flowers(c,cc,n=9,h=1.,pet=6,L=.26,leafc=('#1c3410','#4a6a26'),w=.1,seed=2,open_=.5):
    def g_():
        R=np.random.RandomState(seed);o=[];FE=[]
        for i in range(n):
            a=i*2.4;r=.62*np.sqrt(i/n);x,z=np.cos(a)*r,np.sin(a)*r;y=h*R.uniform(.65,1.1);t=(x*1.25,y,z*1.25);o.append(tb([(x,0,z,.028),t+(.022,)],'#4a5e28',4,'leaf'));q=lin(c if isinstance(c,str) else c[i%len(c)])
            for k in range(pet):b=k*TA/pet;FE.append(blade(t,(np.cos(b),open_,np.sin(b)),(0,1,0),L,w,(q*.55,q),.35,3,.2))
            o.append(ball((t[0],y+.04,t[2]),(.06,.05,.06),None,cc,'horn',4,6))
        for i in range(16):a=R.uniform(0,TA);r=R.uniform(.1,.7);FE.append(blade((np.cos(a)*r,0,np.sin(a)*r),(np.cos(a)*.7,1,np.sin(a)*.7),(0,1,0),R.uniform(.45,.8)*h,.07,(lin(leafc[0]),lin(leafc[1])),.4,2,.25))
        return o+[leaves(FE)]
    return g_
def paradise():
    R=np.random.RandomState(4);FE=[];o=[]
    for i in range(9):a=i*2.4;FE.append(blade((np.cos(a)*.1,0,np.sin(a)*.1),(np.cos(a)*.4,1,np.sin(a)*.4),(np.cos(a),.3,np.sin(a)),R.uniform(1.6,2.1),.24,(lin('#24422c'),lin('#5a7e50')),.2,5,.3))
    for i in range(5):
        a=i*1.4;t=np.array((np.cos(a)*.6,R.uniform(1.7,2.4),np.sin(a)*.6));o.append(tb([(0,0,0,.05),tuple(t)+(.04,)],'#4a6034',5,'leaf'));o.append(cones([(t,t+np.array((np.cos(a)*.62,.1,np.sin(a)*.62)),.08,(0,.03,0))],'leaf','#7a2a2c','#3a5a34',5,2))
        for k in range(4):FE.append(blade(t+np.array((np.cos(a),0,np.sin(a)))*.1*k,(np.cos(a)*.35,1,np.sin(a)*.35),(-np.cos(a),0,-np.sin(a)),.5,.07,(lin('#c85a10'),lin('#f0901c') if k<3 else lin('#2c40a0')),-.1,3,.2))
    return o+[leaves(FE)]
def heliconia():
    R=np.random.RandomState(4);FE=[];o=[]
    for i in range(10):a=i*2.4;FE.append(blade((np.cos(a)*.1,0,np.sin(a)*.1),(np.cos(a)*.32,1,np.sin(a)*.32),(np.cos(a),.3,np.sin(a)),R.uniform(1.9,2.6),.3,(lin('#1c3c12'),lin('#5a7c2a')),.25,5,.3))
    for i in range(4):
        a=i*1.7+.4;x,z=np.cos(a)*.5,np.sin(a)*.5;h=2.3-.2*i;o.append(tb([(x*.3,0,z*.3,.045),(x,h*.7,z,.04),(x*1.4,h*.75,z*1.4,.035),(x*1.5,h*.3,z*1.5,.02)],'#8a2418',4,'leaf'));o.append(cones([((x*1.45,h*(.72-.07*k),z*1.45),(x*1.45+np.cos(a+1.57*(1 if k%2 else -1))*.33,h*(.72-.07*k)+.04,z*1.45+np.sin(a+1.57*(1 if k%2 else -1))*.33),.07,(0,-.04,0)) for k in range(6)],'leaf','#b8281a','#e0b030',5,2))
    return o+[leaves(FE)]
def rafflesia():
    f=lambda p:(lambda a,r:smax(np.abs(p[1]-(.22+.18*np.sin(np.clip(r,0,1.6)*2.0)))-.09,r-(1.35+.28*np.cos(5*a)),.06))(np.arctan2(p[2],p[0]),np.hypot(p[0],p[2]))
    return [K_(f,'#8a2a1a','leaf',1300,((-1.8,-.1,-1.8),(1.8,.8,1.8)),[(lambda p,n:sm(.35,.6,noise(p,5,4))*.85,'#d8a088'),(lambda p,n:sm(.1,-.5,n[:,1])*.7,'#3a100c')],n=7e5),K_(lambda p:torus(p,(0,.48,0),.52,.17)+.02*noise(p,6,1),'#6a1a12','wet',500,((-.8,.2,-.8),(.8,.8,.8)),[(lambda p,n:sm(.4,.6,noise(p,8,4))*.8,'#d09a80')],n=2e5),ball((0,.3,0),(.45,.12,.45),None,'#1c0806','wet',4,10),cones([((np.cos(a)*r,.34,np.sin(a)*r),(np.cos(a)*r,.58,np.sin(a)*r),.04,(0,0,0)) for a,r in zip(np.arange(12)*2.4,np.linspace(.05,.34,12))],'horn','#a85028','#e0b088',4,1)]
def pitcher():
    R=np.random.RandomState(5);o=[]
    for i in range(6):
        a=i*2.4;r=.15+.12*i;c=(np.cos(a)*r,0,np.sin(a)*r);k=R.uniform(.8,1.25)
        f=lambda p,c=c,k=k:smax(np.abs(tube([p[0]-c[0],p[1],p[2]-c[2]],[(0,0,0,.06*k),(0,.45*k,0,.2*k),(0,.9*k,.0,.17*k),(0,1.35*k,.05*k,.24*k)],3))-.02,p[1]-1.33*k-.25*(p[2]-c[2]),.02)
        o.append(K_(f,'#5c7a2c','leaf',420,((c[0]-.4*k,-.05,c[2]-.4*k),(c[0]+.4*k,1.6*k,c[2]+.45*k)),[(lambda p,n:sm(.2,.5,noise(p,7,4))*.85,'#7a1c1a'),(lambda p,n,k=k:sm(1.15*k,1.35*k,p[1])*.9,'#a02a20')],n=2.6e5));o.append(leaves([blade((c[0],1.35*k,c[2]-.2*k),(0,.7,.7),(0,1,-1),.55*k,.2*k,(lin('#7a1c1a'),lin('#5c7a2c')),.2,3,.3)]))
    return o+whorl(10,.8,.08,'#24401a','#5a7a2c',(.2,.9),.5,3)
def cattail():
    R=np.random.RandomState(3);o=[];FE=[]
    for i in range(9):a=i*2.4;r=.1+.06*i;x,z=np.cos(a)*r,np.sin(a)*r;h=R.uniform(1.7,2.5);o+=[tb([(x,0,z,.025),(x*1.3,h,z*1.3,.018)],'#7a7a3c',4,'leaf'),tb([(x*1.2,h*.76,z*1.2,.03),(x*1.21,h*.78,z*1.21,.075),(x*1.28,h*.94,z*1.28,.075),(x*1.3,h*.97,z*1.3,.02)],'#4a2814',6,'bark')]
    for i in range(34):a=R.uniform(0,TA);r=np.sqrt(R.rand())*.7;FE.append(blade((np.cos(a)*r,0,np.sin(a)*r),(np.cos(a)*.25,1,np.sin(a)*.25),(np.cos(a),.1,np.sin(a)),R.uniform(1.3,2.2),.045,(lin('#2a3c16'),lin('#74823a')),.35,3,.2))
    return o+[leaves(FE)]
def papyrus():
    R=np.random.RandomState(3);o=[];FE=[]
    for i in range(11):
        a=i*2.4;r=.08+.05*i;x,z=np.cos(a)*r,np.sin(a)*r;h=R.uniform(1.9,3.);t=(x*2,h,z*2);o.append(tb([(x,0,z,.035),t+(.025,)],'#4c6a2c',4,'leaf'))
        for k in range(16):b=k*2.4;FE.append(blade(t,(np.cos(b),.7-.05*k,np.sin(b)),(0,1,0),.62,.02,(lin('#4c6a2c'),lin('#a0a850')),.45,2,.1))
    return o+[leaves(FE)]
def lily():
    from beasts import slab
    o=[]
    for i,(x,z,r) in enumerate(((0,0,.95),(1.35,.5,.62),(-.9,1.1,.55),(-1.1,-.7,.7),(.75,-1.05,.5))):
        n=11;O=[(np.cos(a)*r,np.sin(a)*r) for a in np.linspace(.18,TA-.18,n)]+[(0,0)];o.append(slab(O,(x,.12+.015*i,z),np.array([[1,0,0],[0,0,1],[0,1,0]]).T@rot() if 0 else np.stack([(1,0,0),(0,0,1),(0,1,0)],1).astype(float),.035,'#4a7030','#7a4434','leaf',mid=(r*.05,0)));o.append(tb([(x,-.02,z,r*.4),(x,.1,z,r*.5)],'#2a4018',7,'leaf'))
    FE=[blade((.1,.2,.05),(np.cos(a)*k,1.1-k*.6,np.sin(a)*k),(0,1,0),.5,.11,(lin('#a83c68'),lin('#e8b0c4')),.1,3,.35) for k,m in((1.2,9),(.7,7)) for a in np.linspace(0,TA,m,endpoint=False)];return o+[leaves(FE),ball((.1,.3,.05),(.1,.1,.1),None,'#e0a828','horn',5,7)]
def berry(c='#a81c1c',lf=('#16280e','#3c5a20')):
    def g_():
        R=np.random.RandomState(6);b=(0,.75,0,.9,.72);FE=cloud(b,190,R,[lin(lf[0]),lin(lf[1])],.36,.3);o=[tb([(0,0,0,.12),(x,.7,z,.04)],'#4a3826',4) for x,z in((.3,.1),(-.3,.2),(0,-.3))]
        for i in range(26):a=i*2.4;y=R.uniform(-.2,.9);r=np.sqrt(1-min(.95,y*y));o.append(ball((np.cos(a)*r*.93,.75+y*.74,np.sin(a)*r*.93),.085,None,c,'wet',4,6))
        return o+[leaves(FE)]+[ball(b[:3],(.7,.55,.7),None,lf[0],'leaf',7,10)]
    return g_
def bush(cols=G[:3],L=.42,seed=1,flat=1.,w=.3):
    def g_():R=np.random.RandomState(seed);B=[(0,.72*flat,0,.85,.7*flat),(.65,.5*flat,.3,.6,.5*flat),(-.6,.52*flat,-.2,.62,.52*flat)];FE=[];g=[lin(x) for x in cols];[cloud(b,120,R,g,L,w,FE) for b in B];return [leaves(FE)]+[ball(b[:3],(b[3]*.75,b[4]*.75,b[3]*.75),None,cols[0],'leaf',6,9) for b in B]
    return g_
def fiddle():
    o=[]
    for i,(x,z,h) in enumerate(((0,0,2.),(.35,.2,1.5),(-.3,.25,1.7),(.05,-.38,1.2),(-.35,-.2,1.0))):
        a=i*2.1;d=np.array((np.cos(a),0,np.sin(a)));q=[(x,0,z,.09),(x,h*.5,z,.085),(x,h*.85,z,.08)]+[tuple(np.array((x,h,z))+d*(h*.2)*(1-np.cos(t))*(1-t*.07)+np.array((0,1,0))*h*.2*np.sin(t)*(1-t*.07))+(.075-.006*t,) for t in np.linspace(.3,8.5,14)];o.append(tb(q,'#6a7a2c' if i%2 else '#54702c',5,'leaf'))
    return o+whorl(12,.7,.07,'#24401a','#5a7a2c',(.2,.7),.5,3)
def cactus():
    f=lambda p:(lambda d:d+.03*np.cos(np.arctan2(p[2],p[0])*12))(U(.1,tube(p,[(0,0,0,.34),(0,1.5,0,.4),(0,3.1,0,.3)],3),tube(p,[(.2,1.3,0,.2),(.95,1.45,0,.22),(1.0,2.5,0,.18)],4),tube(p,[(-.2,1.8,0,.18),(-.8,1.95,.1,.2),(-.85,2.7,.1,.15)],4)));return [K_(f,'#46602c','leaf',1200,((-1.2,-.05,-.6),(1.35,3.6,.6)),[(lambda p,n:sm(-.3,-1,np.cos(np.arctan2(p[2],p[0])*12))*.6,'#1e3014')],n=7e5)]+[ball(c,(.13,.11,.13),None,'#c83a5c','leaf',5,7) for c in((0,3.45,0),(1.0,2.72,0),(-.85,2.9,.1),(.12,3.4,.12))]+[cones([((np.cos(a)*.37,y,np.sin(a)*.37),(np.cos(a)*.52,y+.04,np.sin(a)*.52),.014,(0,0,0)) for y in np.linspace(.3,2.9,7) for a in np.linspace(0,5.5,7)],'horn','#d8cc98',None,3,1)]
def bigshroom(c='#7a2418',c2='#d8b48c',g='#d8c49a',spots=1):
    def g_():
        cap=lambda p:smax(ell(p,(0,3.0,0),(1.9,1.35,1.9)),2.95-p[1]-.12*np.hypot(p[0],p[2]),.12)+.02*noise(p,3,3);R=np.random.RandomState(3)
        o=[K_(cap,c,'horn',900,((-2.1,2.4,-2.1),(2.1,4.6,2.1)),[(lambda p,n:sm(-.1,-.7,n[:,1])*.95,g),(lambda p,n:sm(3.7,4.3,p[1])*.5,c2)],n=5e5),K_(lambda p:tube(p,[(0,0,0,.62),(.1,1.2,0,.38),(0,3.1,0,.42)],3)+.02*noise(p,4,2),g,'horn',420,((-.8,-.05,-.8),(.8,3.4,.8)),[(lambda p,n:sm(1.2,.0,p[1])*.7,'#5a4a34')],n=2.5e5),K_(lambda p:np.abs(tube(p,[(0,2.1,0,.6),(0,2.25,0,.44)],1))-.04,g,'horn',200,((-.8,1.6,-.8),(.8,2.7,.8)),[],n=1e5)]
        if spots:o+=[ball((np.cos(a)*np.sin(t)*1.88,3.0+np.cos(t)*1.35,np.sin(a)*np.sin(t)*1.88),(.2,.1,.2),basis((-np.sin(a),.01,np.cos(a)),(np.cos(a)*np.sin(t),np.cos(t),np.sin(a)*np.sin(t))),c2,'horn',4,7) for a,t in zip(np.arange(16)*2.4,np.linspace(.15,1.25,16))]
        for x,z,k in((.95,.5,.3),(-.8,.7,.24)):o+=[tb([(x,0,z,.35*k),(x,3*k,z,.25*k)],g,6,'horn'),ball((x,3.1*k,z),(1.5*k,1.*k,1.5*k),None,lambda u,k=k:lin(g)+(lin(c)-lin(g))*sm(-.1,.1,u[:,1:2]),'horn',7,10)]
        return o
    return g_
def seagrass():
    R=np.random.RandomState(12);FE=[]
    for i in range(38):a=R.uniform(0,TA);r=np.sqrt(R.rand())*.6;FE.append(blade((np.cos(a)*r,-.03,np.sin(a)*r),(np.cos(a)*.7,1,np.sin(a)*.7),(np.cos(a),.2,np.sin(a)),R.uniform(.6,1.2),.03,(lin('#6a6430'),lin('#b8a868')),.6,3,.2))
    return [leaves(FE)]
def ashgrass():
    R=np.random.RandomState(12);FE=[]
    for i in range(38):a=R.uniform(0,TA);r=np.sqrt(R.rand())*.6;FE.append(blade((np.cos(a)*r,-.03,np.sin(a)*r),(np.cos(a)*.5,1,np.sin(a)*.5),(np.cos(a),.2,np.sin(a)),R.uniform(.4,1.),.04,(lin('#1c1716'),lin('#8a3a18' if i%3==0 else '#4a3c38')),.4,3,.2))
    return [leaves(FE)]
def clover():
    R=np.random.RandomState(2);FE=[]
    for i in range(24):
        a=i*2.4;r=.7*np.sqrt(i/24);h=R.uniform(.2,.42);t=(np.cos(a)*r,h,np.sin(a)*r)
        for k in range(3):b=k*2.094+a;FE.append(blade(t,(np.cos(b),.25,np.sin(b)),(0,1,0),.21,.11,(lin('#2c4c18'),lin('#5e8030')),.2,2,.2))
    return [leaves(FE)]
def coral(c='#b8402c',c2='#e8a070',seed=1):
    def g_():
        R=np.random.RandomState(seed);o=[]
        def gr(a,d,L,r,n):
            e=a+d*L;o.append(tb([tuple(a)+(r,),tuple((a+e)/2+R.normal(0,.03,3))+(r*.85,),tuple(e)+(r*.7,)],c if n>1 else c2,5,'horn'))
            if n>0:
                for k in range(2 if n<3 else 3):q=d+R.normal(0,.5,3)*np.array((1,.35,1));q[1]=abs(q[1])+.2;gr(e,q/np.linalg.norm(q),L*.74,r*.72,n-1)
        for k in range(3):gr(np.array((np.cos(k*2.1)*.15,0,np.sin(k*2.1)*.15)),np.array((np.cos(k*2.1)*.35,1,np.sin(k*2.1)*.35))/1.06,.5,.12,3)
        return o
    return g_
def vineball():return bush(('#0f1f0c','#24401a','#54702a'),.5,4,1.5,.2)()+hang([(0,1.6,0,1.2,.8)],8,.8,1.5)(np.random.RandomState(1))
def lavabloom():
    o=[];FE=[];R=np.random.RandomState(1)
    for i in range(12):a=i*2.4;FE.append(blade((np.cos(a)*.08,.05,np.sin(a)*.08),(np.cos(a),.5+.05*i,np.sin(a)),(0,1,0),R.uniform(.8,1.2),.15,(lin('#1a1414'),lin('#5a2218')),.3,3,.35))
    return [leaves(FE),tb([(0,0,0,.07),(0,.9,0,.05)],'#2a1a18',5,'leaf'),leaves([blade((0,.9,0),(np.cos(a),.9,np.sin(a)),(0,1,0),.55,.13,(lin('#ffb030'),lin('#ff4a0c')),.4,3,.3) for a in np.linspace(0,TA,8,endpoint=False)],'lava'),ball((0,1.0,0),.13,None,'#ffd060','lava',5,7)]
M_=lambda n,f:(n,f,1)
MODELS=dict(acacia=M_('Umbrella Tree',acacia),baobab=M_('Baobab',baobab),redtree=M_('Fire Tree',redtree),pinktree=M_('Blossom Tree',pinktree),ginkgo=M_('Golden Tree',ginkgo),fig=M_('Strangler Fig',fig),mangrove=M_('Mangrove',mangrove),swampcyp=M_('Swamp Giant',swampcyp),willow=M_('Weeping Tree',willow),
 pine=M_('Pine',conifer(('#16281c','#2c4a30','#486a44'))),snowpine=M_('Snowy Pine',conifer(('#16281f','#24402f'),1)),araucaria=M_('Monkey Tree',araucaria),redwood=M_('Redwood',redwood),dead=M_('Dead Tree',dead()),burnt=M_('Burning Tree',dead('#1c1614',1)),stump=M_('Old Stump',stump),
 treefern=M_('Tree Fern',treefern),fanpalm=M_('Fan Palm',fanpalm),banana=M_('Banana Tree',banana),cycad=M_('Cycad',cycad),dragontree=M_('Dragon Tree',dragontree),bamboo=M_('Bamboo',bamboo),horsetail=M_('Giant Horsetail',horsetail),agave=M_('Agave',agave),bromel=M_('Bromeliad',bromel),taro=M_('Elephant Ear',taro),monstera=M_('Monstera',monstera),
 fl_blue=M_('Blue Flowers',flowers('#3a50b8','#e8c840')),fl_red=M_('Hibiscus',flowers('#b81c2c','#f0c030',7,1.1,5,.38,w=.17)),fl_white=M_('Moon Flowers',flowers('#c8ccb8','#d8a030',12,.7,8,.2,w=.06)),fl_orange=M_('Fire Lilies',flowers(('#c8501a','#d8902a'),'#5a1c10',8,1.3,6,.36,w=.08,open_=1.1)),fl_violet=M_('Orchids',flowers(('#7a2c8a','#b86ab0'),'#e8e0c0',10,1.,5,.26,w=.13)),
 paradise=M_('Bird of Paradise',paradise),heliconia=M_('Heliconia',heliconia),rafflesia=M_('Giant Stink Flower',rafflesia),pitcher=M_('Pitcher Plant',pitcher),cattail=M_('Cattails',cattail),papyrus=M_('Papyrus',papyrus),lily=M_('Lily Pads',lily),berry=M_('Berry Bush',berry()),berry2=M_('Blueberry Bush',berry('#2c3a9a',('#1c2c1c','#486a4c'))),
 bush=M_('Bush',bush()),bush2=M_('Golden Bush',bush(('#3a3210','#6a5a1c','#a08a34'),.38,3)),vineball=M_('Vine Bush',vineball),fiddle=M_('Curly Ferns',fiddle),cactus=M_('Cactus',cactus),bigshroom=M_('Giant Mushroom',bigshroom()),bigshroom2=M_('Violet Mushroom',bigshroom('#4a2c6a','#9a78c8','#a898b0')),seagrass=M_('Beach Grass',seagrass),ashgrass=M_('Ash Grass',ashgrass),clover=M_('Clover',clover),
 coral=M_('Red Coral',coral()),coral2=M_('Blue Coral',coral('#2c5a8a','#7ac0c8',4)),lavabloom=M_('Lava Bloom',lavabloom),redfern=M_('Red Fern',lambda:fronds(12,2.1,1.2,.95,12,.5,'#4a1810','#a84a24','#5a2a18')),bluefern=M_('Moon Fern',lambda:fronds(12,2.1,1.2,.95,12,.5,'#143038','#4a8a88','#2a4a48')),snowfern=M_('Frost Fern',lambda:fronds(11,1.9,1.3,.9,11,.5,'#5a7078','#d8e4ec','#6a7a80')))
