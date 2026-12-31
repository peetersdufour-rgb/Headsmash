"""python3 pack.py <folder with near/ and far/ from light.py> <folder of skins.py> <out>: the pack of the Dino Island test area, in the form the game loads
(kit.json, kit.bin.gz, solo.json, solo.bin.gz as tools/toy_pack.py writes them, and surface.webp). A colour's metal channel holds what it is made of (KIND)."""
import sys,os,json,math,random;import numpy as np
from scipy.cluster.vq import kmeans2
from scipy.ndimage import gaussian_filter,map_coordinates
from PIL import Image
SRC,SKN,OUT=sys.argv[1:4];os.makedirs(OUT,exist_ok=True)
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','toy_pack.py')).read()
import gzip;exec(src[src.index('def firstuse(m):'):src.index('man = json.load')])   # firstuse, Enc and n8of: how the game wants its numbers
r5=lambda v:round(float(v),5);cl=lambda x:np.clip(x,0,1);sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(cl((x-a)/(b-a)))
def lin(h):c=np.array([int(h[i:i+2],16)/255 for i in(1,3,5)]);return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
KIND=dict(skin=1,feather=4,shell=3,bark=2,rock=3,smoke=3,moss=3,leaf=4,horn=5,wet=6,eye=7,lava=8);RGH={1:.62,2:.93,3:.93,4:.88,5:.45,6:.28,7:.08,8:.7}
BUD={1:42,2:9,3:19,4:28,5:15,6:5,7:4,8:4}
# ---- what is in the kit: id: (model, name, metres high, Smash Power tier, category, debris, footprint across and along, walking: hip height, height where the leg is free, from the model; four legs)
TR=('Vegetation','vegetation');AN=('Animals','none');ST=('Props','stone');PR=('Props','none');WD=('Props','wood')
KIT=dict(grass=('grass','Grass',.75,1,*TR,.6,.6),grass_l=('grass','Tall Grass',1.25,1,*TR,.6,.6),egg=('egg','Dino Egg',.95,1,*PR,.9,.9),shroom=('shroom','Glow Shrooms',1.05,1,*TR,.8,.8),pebble=('rock','Stone',.75,1,*ST,.9,.9),
 fern=('fern','Fern',1.5,2,*TR,.45,.45),crystal=('crystal','Crystals',1.5,2,*ST,.8,.8),boulder=('rock','Boulder',1.7,2,*ST,.9,.9),fern_l=('fern','Giant Fern',2.8,3,*TR,.4,.4),shroom_l=('shroom','Big Shrooms',2.6,3,*TR,.8,.8),log=('log','Fallen Log',1.5,3,*WD,.9,.8),bones=('bones','Old Bones',2.1,3,*PR,.8,.85),
 nest=('nest','Dino Nest',2.6,4,*PR,.85,.85),runner=('runner','Raptor',2.9,4,*AN,.7,.7),runner_w=('runner','Raptor',2.9,4,*AN,.7,.7,(1.72,1.25,-9)),crystal_l=('crystal','Giant Crystals',4.2,4,*ST,.8,.8),flower=('flower','Biting Plant',4.6,5,*TR,.55,.55),boulder_l=('rock','Great Boulder',4.6,5,*ST,.9,.9),
 palm=('palm','Palm Tree',9,6,*TR,.2,.2),turtle=('turtle','Armored Tortoise',5.4,6,*AN,.85,.85),trike=('trike','Triceratops',7.2,7,*AN,.75,.8),trike_w=('trike','Triceratops',7.2,7,*AN,.75,.8,(1.75,.95,-.4)),palm_l=('palm','Old Palm',13,7,*TR,.2,.2),crag=('rock','Crag',9.5,7,*ST,.88,.88),
 trex=('trex','T. Rex',13,8,*AN,.8,.62),trex_w=('trex','T. Rex',13,8,*AN,.8,.62,(3.3,2.3,-9)),jungle=('jungle','Jungle Giant',22,9,*TR,.36,.36),longneck=('longneck','Long-Neck',25,9,*AN,.75,.62),jungle_l=('jungle','Ancient Giant',31,10,*TR,.36,.36),longneck_l=('longneck','Great Long-Neck',36,10,*AN,.75,.62),volcano=('volcano','Volcano',66,11,'Landmarks','stone',.8,.8))
SPD=dict(runner_w=4.6,trike_w=2.2,trex_w=3.4)
M={}
for d in('near','far'):
    for n in sorted({k[0] for k in KIT.values()}):
        f=f'{SRC}/{d}/{n}.json'
        if not os.path.exists(f):continue
        j=json.load(open(f));a=np.fromfile(f[:-5]+'.bin','<f4').reshape(-1,10).astype(float);kd=np.concatenate([np.full(c,KIND[k]) for k,c in j['parts'].items()]);lf=np.concatenate([np.full(c,{'leaf':1.55,'feather':2.}.get(k,1.12)) for k,c in j['parts'].items()]);C=a[:,6:9]*np.where(kd==8,1,(.30+.70*a[:,9])*lf)[:,None];M[n,d]=[a[:,:3],a[:,3:6],cl(C),kd,j['H']]
rng=np.random.default_rng(3);TAB={};PAL={}
for k,b in BUD.items():   # the 126 colours that serve all the models best, shared out by what they are made of
    X=[]
    for (n,d),m in M.items():
        c=np.sqrt(m[2][m[3]==k])
        if len(c) and d=='near':X.append(c[rng.integers(0,len(c),900)])
    X=np.vstack(X);u=np.unique(np.round(X,3),axis=0);PAL[k]=u if len(u)<=b else kmeans2(X,b,seed=5,minit='++')[0]
def matkey(c,k,g=0,r=None):return tuple(int(round(x*65535)) for x in cl(c))+(round((RGH[k] if r is None else r)*255),k,round(g*255))
def paint(C,kd):
    o=np.zeros(len(C),int)
    for k in np.unique(kd):
        w=kd==k;c=np.sqrt(C[w]);i=((c[:,None]-PAL[k][None])**2).sum(2).argmin(1);t=np.array([TAB.setdefault(matkey(p**2,k,1 if k==8 else 0),len(TAB)) for p in PAL[k]]);o[w]=t[i]
    return o
def weld(P,N,K):
    q=np.hstack([np.round(P*2000),np.round(N*24),K[:,None]]).astype(np.int64);_,i,inv=np.unique(q,axis=0,return_index=True,return_inverse=True);I=inv.ravel().reshape(-1,3);I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])];return firstuse(dict(P=P[i],N=N[i]/np.linalg.norm(N[i],axis=1,keepdims=True),K=K[i],I=I.ravel()))
E=Enc();geoms=[];G={}
for n in sorted({k[0] for k in KIT.values()}):
    ms=[M[n,d] for d in('near','far') if (n,d) in M];lo=np.min([m[0].min(0) for m in ms],0);hi=np.max([m[0].max(0) for m in ms],0);ce=(lo+hi)/2;hs=float((hi-lo).max()/2)*1.0001;ids=[]
    for m in ms:
        w=weld(m[0],m[1],paint(m[2],m[3]));q=np.round((w['P']-ce)/hs*8191).astype(np.int64);E.add(q,n8of(w['N']),w['K'],w['I']);geoms.append((len(w['P']),len(w['I']),ce,hs));ids.append(len(geoms)-1);print(n,len(w['P']),'corners',len(w['I'])//3,'triangles')
    srt=np.argsort(-np.bincount(paint(ms[0][2],ms[0][3]),minlength=len(TAB)))[:3];t=list(TAB);col=['#%02x%02x%02x'%tuple(int(255*(x/65535)**(1/2.2)) for x in t[i][:3]) for i in srt];G[n]=(ids,ce,hs,hi-lo,lo,hi,ms[0][4],col)
# the game's list names a geometry with its size in metres, so every size of a model gets an entry of its own on the same numbers (o: whose)
ge=[];kit={}
for g,(v,i,ce,hs) in enumerate(geoms):ge.append([v,i,*[r5(x) for x in ce],round(hs*32767/8191,6)])
for i,(n,name,h,t,cat,db,fx,fz,*wk) in KIT.items():
    ids,ce,hs,dm,lo,hi,H,col=G[n];k=h/H;own=ids;ids=[len(ge)+j for j in range(len(own))]
    for g in own:v,q,_,_=geoms[g];ge.append([v,q,*[r5(x*k) for x in ce],round(hs*k*32767/8191,6),g])
    hx,hz=max(-lo[0],hi[0])*k*fx,max(-lo[2],hi[2])*k*fz
    a=kit[i]=dict(g=ids[0],l=ids[1] if len(ids)>1 else -1,n=name,cat=cat,sz='large' if t>6 else 'medium' if t>3 else 'small',db=db,sp=t,pal=col,tri=geoms[own[0]][1]//3,dim=[round(float(x*k),3) for x in dm],c=[round(hx,3),round(hz,3),h,'box'])
    if db!='none' and t<11 or n in('nest','egg'):a['rd']=1
    if fx<.7 or t>8:a['ov']=[round(float(max(-lo[0],hi[0])*k),2),round(float(max(-lo[2],hi[2])*k),2)]
    if wk:hp,fr,zc=wk[0];A=.42 if zc<-5 else .34;a['wk']=[round((hp-ce[1])/hs,4),round((fr-ce[1])/hs,4),round((zc-ce[2])/hs,4),A,round(SPD[i]/(A*hp*k),3)];a['ws']=SPD[i]
sec=E.save('kit.bin.gz');assert len(TAB)<=128,len(TAB)
table=lambda T:[[round(c/65535,6) for c in k[:3]]+[round(c/255,4) for c in k[3:]] for k in T]
# ================================================================ the ground
nz=np.random.default_rng(9)
def field(s,seed):
    g=np.random.default_rng(seed).normal(size=(256,256));g=gaussian_filter(g,1.6,mode='wrap');g=(g-g.mean())/g.std();return lambda x,z:map_coordinates(g,[np.atleast_1d(z)/s+77,np.atleast_1d(x)/s+91],order=1,mode='wrap')
n1,n2,n3,n4=field(9,1),field(3.2,2),field(1.6,3),field(24,4);fb=lambda x,z:.5*n1(x,z)+.3*n2(x,z)+.2*n3(x,z)
Rc=lambda a:136+10*np.sin(3*a+1)+7*np.sin(5*a+2)+4*np.sin(9*a+.5);VO=(4,-34);VR=G['volcano'][3][0]/2*KIT['volcano'][2]/G['volcano'][6]
def smooth(P,n=10):
    P=np.array(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(len(P)-1):
        for t in np.linspace(0,1,n,endpoint=False):a,b,c,d=Q[i:i+4];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-3*c+d-a)*t**3))
    return np.array(o+[P[-1]])
TRAIL=[smooth(p) for p in([(-118,38),(-84,30),(-52,46),(-14,40),(24,50),(60,36),(92,44),(120,20)],[(-14,40),(-8,72),(-26,98),(-12,124)],[(-84,30),(-78,-8),(-86,-48),(-60,-88),(-14,-104),(36,-100),(76,-72),(80,-28),(60,36)],[(76,-72),(104,-62),(122,-40)])]
SW=(74,82,26)
def seg(x,z,P):
    d=np.full(np.shape(x),1e9)
    for a,b in zip(P[:-1],P[1:]):e=b-a;t=np.clip(((x-a[0])*e[0]+(z-a[1])*e[1])/(e@e),0,1);d=np.minimum(d,np.hypot(x-a[0]-e[0]*t,z-a[1]-e[1]*t))
    return d
GT={};GK=(.95,)
def look(x,z):
    """colour, roughness and the glow of the cracks at a place on the ground"""
    r=np.hypot(x,z);a=np.arctan2(z,x);d=Rc(a)-r;f=fb(x,z);g=n2(x,z)*.5+n3(x,z)*.5;mix=lambda A,B,w:A+(B-A)*np.asarray(w)[...,None];L=lambda h:np.broadcast_to(lin(h),x.shape+(3,))
    c=mix(L('#3a4a20'),L('#25341a'),sm(-.7,.7,f));c=mix(c,L('#55602a'),sm(.5,1.5,g)*.8);c=mix(c,L('#453a29'),sm(.35,1.1,n1(x+50,z)+.4*g)*.85);ro=np.full(x.shape,.96);gl=np.zeros(x.shape)
    t=np.min([seg(x,z,P) for P in TRAIL],0)+.9*g;c=mix(c,L('#5f4d38'),sm(6.2,3.6,t)*.95);c=mix(c,L('#756148'),sm(3.2,.6,t+.7*f)*.8)
    s=np.hypot(x-SW[0],z-SW[1])-SW[2]+4*f;c=mix(c,L('#2c2a1c'),sm(5,-2,s));w=sm(-4,-7,s+3*g);c=mix(c,L('#1c2a22'),w);ro=ro-(.72*w+.15*sm(5,-2,s))
    v=np.hypot(x-VO[0],z-VO[1])-VR+5*f;c=mix(c,L('#2b2628'),sm(20,8,v));c=mix(c,L('#1b181b'),sm(9,1,v+2*g));gl=sm(17,3,v+3*n1(x+30,z+9))
    b=d+4*f;c=mix(c,L('#a08a5c'),sm(16,10,b));c=mix(c,L('#b59d6b'),sm(9,4,b+g));c=mix(c,L('#6e5c3f'),sm(1.2,-1.5,d));ro=ro-.35*sm(1.2,-1.5,d);gl=gl*(1-sm(14,8,b));return c,ro,gl,d
def gmat(C,R,Gl,k,budget):
    X=np.hstack([np.sqrt(C.reshape(-1,3)),R.reshape(-1,1)*.5,Gl.reshape(-1,1)*.35]);T=kmeans2(X[rng.integers(0,len(X),min(len(X),14000))],budget,seed=2,minit='++')[0];i=np.concatenate([((x[:,None]-T[None])**2).sum(2).argmin(1) for x in np.array_split(X,40)])
    m=np.array([GT.setdefault(tuple(int(round(v*65535)) for v in cl(t[:3])**2)+(round(255*float(cl(t[3]*2))),k,round(255*float(cl(t[4]/.35)))),len(GT)) for t in T]);return m[i]
def gridmesh(X,Y,Z,K,keep=None):
    h,w=X.shape;P=np.stack([X,Y,Z],-1);du=np.gradient(P,axis=1);dv=np.gradient(P,axis=0);N=np.cross(dv,du);N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-9);N*=np.sign(N[...,1:2]+1e-9)
    i=np.arange(h*w).reshape(h,w);a,b,c,d=i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1];q=np.stack([a,d,c,a,c,b],-1)
    if keep is not None:q=q[keep]
    I=q.reshape(-1,3);V=P.reshape(-1,3);n=np.cross(V[I[:,1]]-V[I[:,0]],V[I[:,2]]-V[I[:,0]]);I=np.where((n[:,1]<0)[:,None],I[:,::-1],I);return dict(P=V,N=N.reshape(-1,3),K=K.ravel(),I=I.ravel())
st=2.5;g=np.arange(-165,165.1,st);X,Z=np.meshgrid(g,g);c,ro,gl,d=look(X,Z);Y=np.where(d>2,0,-3.4*sm(2,-20,d))+0.;K=gmat(c,ro,gl,10,92);kp=d>-20;land=gridmesh(X,Y,Z,K,kp[:-1,:-1]&kp[1:,1:])
A=np.linspace(0,math.tau,121);OF=np.array([-1.5,0.5,2,4,7,12,20,36,70,150,330,800.]);aa,oo=np.meshgrid(A,OF);rr=Rc(aa)+oo+np.where(oo<8,1.2*n1(aa*60,oo),0);xs,zs=rr*np.cos(aa),rr*np.sin(aa)
w=lambda a,b:sm(a,b,oo)[...,None];c=lin('#2f6f6c')+(lin('#0f3440')-lin('#2f6f6c'))*w(1,16);c=c+(lin('#0a2330')-c)*w(18,90);c=c+(lin('#8fa79a')-c)*(sm(3.2,.6,oo)*.75)[...,None];sea=gridmesh(xs,np.full(xs.shape,-.62),zs,gmat(c,np.full(oo.shape,.16),np.zeros(oo.shape),13,8))
# mountains across the water, behind the island as the camera sees it
A=np.linspace(math.pi*.93,math.pi*2.07,120);RR=np.linspace(190,400,24);aa,rr=np.meshgrid(A,RR);x,z=rr*np.cos(aa),rr*np.sin(aa);rid=1-np.abs(np.tanh(n4(x,z)*.9));e=sm(0,.12,(aa-A[0])/(A[-1]-A[0]))*sm(1,.88,(aa-A[0])/(A[-1]-A[0]));h=(-14+e*sm(190,300,rr)*sm(400,340,rr)*(46*np.maximum(0,n4(x*.6+40,z*.6)+.75)*(.35+.65*rid)+9*n1(x,z)+4*n2(x,z)))
c=lin('#39423a')+(lin('#241f28')-lin('#39423a'))*sm(8,40,h+5*n2(x,z))[...,None];c=c+(lin('#4c3f45')-c)*(sm(0,1.2,n1(x,z+31))*.5)[...,None];hill=gridmesh(x,h,z,gmat(c,np.full(h.shape,.97),np.zeros(h.shape),10,18))
YQ=4096;REC=[];GE=Enc()
def pieces(m,cl_,side,qs,yq):
    T=m['I'].reshape(-1,3);cell=np.floor(m['P'][T].mean(1)[:,[0,2]]/side+.5).astype(int)
    for c in sorted(set(map(tuple,cell))):
        s=firstuse(dict(m,I=T[(cell==c).all(1)].ravel()));o=np.array([c[0]*side,0,c[1]*side]);q=np.round((s['P']-o)*[qs,yq,qs]).astype(np.int64);N=s['N']*[1,qs/yq,1];N/=np.linalg.norm(N,axis=1,keepdims=True);GE.add(q,n8of(N),s['K'],s['I']);a,b=s['P'].min(0),s['P'].max(0);w_=(a+b)/2
        REC.append([len(s['P']),len(s['I'])]+[r5(x) for x in o]+[r5(32767/qs),r5(32767/yq)]+[round(float(x),2) for x in w_]+[round(float(np.linalg.norm(s['P']-w_,axis=1).max())+.1,2),cl_])
pieces(land,0,64,256,4096);pieces(sea,3,4000,32,4096);pieces(hill,3,4000,64,256);gsec=GE.save('solo.bin.gz');assert len(GT)<=128
# ================================================================ where everything stands
R=random.Random(21);rows=[];HASH={};START=(-14,98)
rad={i:max(a['c'][0],a['c'][1]) for i,a in kit.items()};edge=lambda x,z:float(Rc(math.atan2(z,x)))-math.hypot(x,z);trail=lambda x,z:float(min(seg(np.array(x),np.array(z),P) for P in TRAIL));vol=lambda x,z:math.hypot(x-VO[0],z-VO[1])-VR;swamp=lambda x,z:math.hypot(x-SW[0],z-SW[1])-SW[2]
def free(x,z,r,gap):
    q=int((r+gap+34)//16)+1;i,j=int(x//16),int(z//16)
    for a in range(i-q,i+q+1):
        for b in range(j-q,j+q+1):
            for u,v,w in HASH.get((a,b),()):
                if math.hypot(u-x,v-z)<w+r+gap:return False
    return True
def put(i,x,z,yaw=None,k=1.,gap=.25,way=.5,sea=4):
    r=rad[i]*k
    if edge(x,z)<sea+r or (trail(x,z)<r*.8+way and i!='volcano') or not free(x,z,r,gap) or math.hypot(x-START[0],z-START[1])<r+(3 if r>1 else 1.4):return False
    HASH.setdefault((int(x//16),int(z//16)),[]).append((x,z,r));rows.append((i,round(x,2),round(z,2),round(R.uniform(-3.14,3.14) if yaw is None else yaw,3),round(k,3)));return True
def many(i,n,ok=lambda x,z:True,k=(.85,1.18),gap=.25,way=.5,sea=4,yaw=None):
    c=0
    for _ in range(n*60):
        if c>=n:break
        a=R.uniform(0,math.tau);r=150*math.sqrt(R.random());x,z=r*math.cos(a),r*math.sin(a)
        if edge(x,z)>sea and vol(x,z)>1 and ok(x,z):c+=put(i,x,z,None if yaw is None else yaw(),R.uniform(*k),gap,way,sea)
    if c<n:print('   ',i,c,'of',n)
VR=kit['volcano']['c'][0];HASH[(0,-3)]=[(VO[0],VO[1],VR)];rows.append(('volcano',*VO,-1.35,1.))
# the walkers keep to their rounds: nothing stands on them
WALK=[('trex_w',[(-104,8),(-70,64),(-20,62),(40,66),(66,14),(96,-8),(100,34),(48,86),(-30,84),(-88,60)],1,0),('trike_w',[(-104,-20),(-98,-66),(-70,-82),(-66,-46),(-70,4),(-92,8)],3,13),('runner_w',[(28,72),(52,64),(56,104),(26,112),(8,92)],4,4.2),('runner_w',[(-52,90),(-70,70),(-52,60),(-34,78)],3,4.6),('runner_w',[(98,-44),(104,-10),(116,6),(112,-34)],3,5)]
walk=[]
for i,p,n,gap in WALK:
    q=smooth(p+[p[0]],12);TRAIL.append(q[::3]) if 0 else None;walk.append((i,q,n,gap))
lane=lambda x,z,r:all(float(seg(np.array(x),np.array(z),q))>r+max(kit[i]['c'][0]*.9,1.2) for i,q,_,_ in walk)
free0=free
def free(x,z,r,gap):return lane(x,z,r) and free0(x,z,r,gap)
frontish=lambda:R.uniform(-1.1,1.1)
jung=lambda x,z:float(n1(x*.5,z*.5)[0])+.25>0
for i,x,z,y in(('longneck_l',-34,-88,.9),('longneck_l',78,10,-.7),('longneck',-60,100,.6),('longneck',40,-108,.4),('trex',-62,18,.7),('trex',84,-56,-.6),('trex',28,96,.3)):
    for t in range(400):
        if put(i,x+R.uniform(-1,1)*t*.3,z+R.uniform(-1,1)*t*.3,y,1.,.8,0):break
    else:print('no room',i)
many('jungle_l',11,lambda x,z:vol(x,z)>22,(.92,1.12),3.5,2.5,16);many('jungle',22,lambda x,z:vol(x,z)>16,(.82,1.15),2.2,2,14)
many('trike',5,k=(.85,1.1),gap=1.5,yaw=frontish,sea=12);many('turtle',6,lambda x,z:edge(x,z)<34 or swamp(x,z)<8,(.8,1.2),1.5,1,6,frontish);many('crag',7,lambda x,z:vol(x,z)<30 or edge(x,z)<20,(.75,1.2),1.2)
many('palm_l',14,lambda x,z:edge(x,z)<30,(.85,1.15),1.2,1,5);many('palm',46,lambda x,z:edge(x,z)<34,(.8,1.2),.9,1,4)
many('boulder_l',22,k=(.75,1.2),gap=.8);many('flower',20,lambda x,z:swamp(x,z)<14 or jung(x,z),(.8,1.2),.8);many('nest',14,k=(.85,1.2),gap=.8);many('crystal_l',16,lambda x,z:vol(x,z)<26 or R.random()<.1,(.75,1.25),.6);many('runner',12,k=(.85,1.15),gap=.8,yaw=frontish)
many('bones',18,k=(.8,1.3),gap=.5);many('log',46,lambda x,z:edge(x,z)>16,(.8,1.25),.4);many('shroom_l',44,lambda x,z:swamp(x,z)<16 or jung(x,z),(.75,1.2),.35);many('fern_l',150,lambda x,z:edge(x,z)>15 and vol(x,z)>12,(.75,1.2),.3)
many('crystal',70,lambda x,z:vol(x,z)<30 or R.random()<.08,(.7,1.25),.2);many('boulder',130,k=(.7,1.25),gap=.2);many('fern',430,lambda x,z:edge(x,z)>13 and vol(x,z)>9,(.7,1.25),.12)
many('egg',90,k=(.8,1.15),gap=.15);many('shroom',150,lambda x,z:edge(x,z)>12,(.75,1.2),.12);many('pebble',190,k=(.6,1.2),gap=.1);many('grass_l',220,lambda x,z:edge(x,z)>12 and vol(x,z)>12,(.8,1.2),.05,.3);many('grass',420,lambda x,z:edge(x,z)>11 and vol(x,z)>10,(.8,1.25),.05,.2)
ids=sorted({r[0] for r in rows});DI=['Dino Island'];flat=[]
for n,(i,x,z,yaw,k) in enumerate(sorted(rows,key=lambda r:(-kit[r[0]]['sp'],r[0],r[2],r[1]))):flat+=[ids.index(i),x,0,z,yaw,k,0,n+1,0]
an=np.linspace(0,math.tau,97)[:-1];rd=lambda P:[round(float(v),1) for q in P[::2] for v in q]
json.dump(dict(name='Dino Island',mode='solo',wild=1,waterY=-3,spawns=[dict(position=[START[0],0,START[1]],yaw=3.0)],shore=[[round(float((Rc(a)-3)*math.cos(a)),1),round(float((Rc(a)-3)*math.sin(a)),1)] for a in an],roads=[dict(w=3.4,s=0,c=0,p=rd(P)) for P in TRAIL],plazas=[],
  swamp=[*SW],walk=[dict(id=i,sp=kit[i]['ws'],n=n,gap=gap,p=[[round(float(x),1),round(float(z),1)] for x,z in q[:-1]]) for i,q,n,gap in walk],ids=ids,districts=DI,stride=9,rows=flat,gsec=gsec,gnd=REC),open(OUT+'/solo.json','w'),separators=(',',':'))
json.dump(dict(version=1,src='Dino Island',fmt=2,mats=table(TAB),gmats=table(GT),sec=sec,geoms=ge,assets=kit),open(OUT+'/kit.json','w'),separators=(',',':'))
s=[np.asarray(Image.open(f'{SKN}/{k}.png').convert('RGB').resize((256,256),Image.LANCZOS))[...,0] for k in('skin','bark','rock')];Image.fromarray(np.stack(s,2)).save(OUT+'/surface.webp',quality=82)
print(len(rows),'things,',len(kit),'kinds,',len(TAB),'and',len(GT),'colours, volcano',round(VR,1),{t:sum(kit[r[0]]['sp']==t for r in rows) for t in range(1,12)})
