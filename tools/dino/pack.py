"""python3 pack.py <folder with near/ and far/ from light.py> <folder of skins.py> <out>: the pack of the Dino Island test area, in the form the game loads
(kit.json, kit.bin.gz, solo.json, solo.bin.gz as tools/toy_pack.py writes them, and surface.webp). A colour's metal channel holds what it is made of (KIND)."""
import sys,os,json,math,random,re;import numpy as np
from scipy.cluster.vq import kmeans2
from scipy.ndimage import gaussian_filter,map_coordinates
from PIL import Image
SRC,SKN,OUT=sys.argv[1:4];os.makedirs(OUT,exist_ok=True)
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','toy_pack.py')).read()
import gzip;exec(src[src.index('def firstuse(m):'):src.index('man = json.load')])   # firstuse, Enc and n8of: how the game wants its numbers
r5=lambda v:round(float(v),5);cl=lambda x:np.clip(x,0,1);sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(cl((x-a)/(b-a)))
def lin(h):c=np.array([int(h[i:i+2],16)/255 for i in(1,3,5)]);return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
KIND=dict(skin=1,feather=4,shell=3,bark=2,rock=3,smoke=3,moss=3,leaf=4,horn=5,wet=6,eye=7,lava=8);RGH={11:.42,1:.62,2:.93,3:.93,4:.88,5:.45,6:.28,7:.08,8:.7}
BUD={1:82,2:17,3:42,4:56,5:30,6:8,7:5,8:4,11:12}
# ---- what is in the kit. A model comes in one to four sizes; a size is named by its Smash Power tier (a little more than a whole one: larger for its tier), and the metres follow from
# that: MT is how big things of a tier are (the root of height times length). Areas: J jungle, D dry land, S swamp, N snow, L lava land, F flower valley, B beach, R river, C camp, T temple
MT=[0,.8,1.4,2.4,3.5,5.3,7.8,10.8,14.5,21,31,46,80];AN,TR,ST,PR=('Animals','none'),('Vegetation','vegetation'),('Props','stone'),('Props','none');VE,ME,WD,GL,BO=('Vehicles','vehicle'),('Props','metal'),('Props','wood'),('Props','glass'),('Props','none')
KITS=[  # kind, how the sizes are called, share of its footprint that is solid, models: tiers, areas (a number: how much more of it)
 (AN,'a',(.72,.68),dict(trex=((6,8,9.4),'JD'),longneck=((9,10.3),'JR2'),trike=((5,7.2),'JDF'),runner=((3.6,4.4),'JDT'),turtle=((5,6.4),'BSJ'),allo=((6,8),'JD'),carno=((6,7.7),'DL2'),spino=((7,9),'S2R'),dilo=((4,6),'JT'),cerato=((6,7.5),'L2J'),bary=((6,7.6),'SR2'),alberto=((6,8.4),'N2'),
   compy=((1.6,2.3),'JCT2'),galli=((4,5.5),'DF'),ovi=((3.5,4.6),'FJ'),theri=((7,8.6),'JF'),pachy=((5,6.2),'DJN'),para=((6,7.8),'FSJ'),cory=((6,7.5),'FJ'),igua=((6,7.6),'JF'),psitta=((2.5,3.4),'JF'),stego=((6,8),'JDF'),kentro=((5,6.3),'D2'),ankylo=((5.2,6.8),'DL'),styra=((5.5,7),'JF'),chasmo=((5.5,7),'D'),
   proto=((3,4),'D2'),brach=((9,10.6),'JF'),diplo=((9,10.4),'SD'),amarg=((7.5,8.7),'DJ'),plateo=((5.6,7),'J'),dimet=((4.4,5.8),'DLS'),croc=((4,6),'S2R'),ptera=((4.6,6),'BL'),quetz=((6.3,7.8),'NB'),mammoth=((6,8),'N3'),rhino=((5,6.4),'N2'),sabre=((3.8,4.6),'N3'),panther=((3.5,4.2),'JT'),boar=((2.8,3.6),'JS'),
   elk=((5,6.2),'N2F'),sloth=((5,6.5),'J'),capy=((2,2.9),'SR2'),terror=((3.8,5),'D'),flam=((2.2,3),'S2BR2'),toucan=((1.2,1.8),'J'),parrot=((1,1.6),'JT'),parrot2=((1,1.6),'JF'),dodo=((1.5,2.2),'FB'),frog=((1,1.6),'SJ'),frog2=((1,1.6),'SR'),frog3=((1,1.6),'LS'),crab=((1,1.8),'B2'),crab2=((1,1.8),'B2'),
   beetle=((1,1.9),'JT'),snail=((1,1.8),'JF'),seaturt=((2.2,3.3),'B2'),snake=((1.9,2.9),'JST'),drag=((1.3,2),'SR'),scorp=((1.3,2.4),'DL'),gecko=((1,1.7),'DT'),iguana=((1.6,2.6),'BD'))),
 (TR,'p',(.3,.3),dict(acacia=((5.5,7,8.4),'D3'),baobab=((7,8.7,9.8),'D2'),redtree=((6,7.6),'FJ'),pinktree=((5.6,7.2),'F3'),ginkgo=((6,7.7),'F3'),fig=((7.2,8.8,10),'JT2'),mangrove=((5.5,7),'S3'),swampcyp=((7,8.6,9.7),'S3'),willow=((6.4,8),'SR3F'),pine=((5.8,7.4,8.8),'N3'),snowpine=((5.6,7.3,8.8),'N4'),araucaria=((6.2,8,9.2),'JD'),
   redwood=((9.4,10.7),'JN'),dead=((5,6.5),'LSD'),burnt=((5,6.6),'L4'),treefern=((4,5.6),'J2'),fanpalm=((5.4,6.8),'B2J'),dragontree=((5.6,7),'DB'),palm=((5.6,7),'B4J'),jungle=((8.5,9.8),'J3'),banana=((3.6,5),'JC'),cactus=((2.4,4,5.4),'D3'),bamboo=((4.4,6),'JFT'),bigshroom=((3,4.6,6),'JS'),bigshroom2=((3,4.6,6),'SF'))),
 (TR,'p',(.62,.62),dict(stump=((2.6,3.6),'JS'),cycad=((2.6,3.6),'JD'),horsetail=((2.4,4),'S2R'),agave=((1.6,2.5),'D2'),bromel=((1.2,2.1),'J'),taro=((2.2,3.3),'JS'),monstera=((2,3.1),'J2'),fl_blue=((1,1.9),'FJ'),fl_red=((1,1.9),'FJ'),fl_white=((1,1.9),'FT'),fl_orange=((1,1.9),'F'),fl_violet=((1,1.9),'FJ'),paradise=((2,3),'JF'),
   heliconia=((1.8,2.8),'J'),rafflesia=((1.7,3),'J'),pitcher=((1.6,2.5),'SJ'),cattail=((1.5,2.4),'S2R3'),papyrus=((2,3),'SR2'),lily=((1.4,2.4),'S2'),berry=((1.7,2.7),'JF'),berry2=((1.7,2.7),'FN'),bush=((1.8,2.8),'JT'),bush2=((1.8,2.8),'FD'),vineball=((2.2,3.4),'JT'),fiddle=((1.6,2.6),'JR'),seagrass=((1,1.7),'B3'),
   ashgrass=((1,1.6),'L3D'),clover=((1,1.5),'F2R'),coral=((1.5,2.6),'B'),coral2=((1.5,2.6),'B'),lavabloom=((1.2,2.2),'L3'),redfern=((1.4,2.4),'LJ'),bluefern=((1.4,2.4),'JT'),snowfern=((1.4,2.4),'N3'),fern=((1.6,2.7),'J3SRT'),grass=((1,1.7),'J2FDRNT'),flower=((3.6,5),'JS'),shroom=((1,2.6),'JS'),log=((2.6,3.6),'JSR'))),
 (ST,'r',(.86,.86),dict(rock=((1.1,2.2),'JFTR'),rock2=((1.6,3.2,5.4),'JTR2'),rock3=((1.2,2.5,4.2),'RFJ'),rock4=((3,5,7.4),'JF'),sandrock=((1.2,2.4,4.4,6.6),'D3B'),lavarock=((1.1,2.3,4.2,6.4),'L3'),lavarock2=((1.7,3.4,5.6,7.6),'L3'),snowrock=((1.2,2.4,4.4,6.6),'N3'),basalt=((4.2,6.2,8),'LB'),meteor=((4.8,),'D'),
   crystal=((2,4,5.4),'LT'),crys_b=((1.4,2.6,4.4),'NT'),crys_g=((1.4,2.6),'JT'),crys_o=((1.4,2.6),'LD'),amber=((1.2,2.3),'JD'),ice=((2.2,3.8,5.6),'N4'),termite=((3,4.6),'D2'))),
 (PR,'r',(.85,.85),dict(egg=((1,2),'JF'),egg_b=((1,2),'NS'),egg_r=((1,2),'LD'),egg_s=((1.5,2.4),'JDT'),egg_x=((1.1,),'JFD'),nest=((3,4.3),'JFD'),bones=((3,4.2),'DL'),skull=((2.6,4.2,6),'DL'),skull2=((2.6,4.2),'DJ'),ribs=((5.4,7.4),'D2L'),clam=((1.2,2.2),'B2'),conch=((1,1.8),'B2'),star=((1,1.4),'B2'),star2=((1,1.4),'B2'),
   drift=((1.8,3),'B2R'),snowdino=((2.4,3.4),'N'),geyser=((4.2,5.8),'NL'),tar=((4.4,5.8),'S2D'),lavapool=((4,5.6),'L4'),spring=((4,5.6),'NR'))),
 (ST,'m',(.8,.8),dict(spire=((7.6,9.2,10.3),'JF'),spire2=((7.6,9.2,10.3),'D3'),rarch=((8,9.6),'DB'))),
 (PR,'c',(.9,.9),dict(cooler=((1,),'C'),pack=((1,),'C2'),lantern=((1,),'C2'),chair=((1.4,),'C2'),table=((2.2,),'C'),fire=((2,),'C'),dig=((3.8,),'CD'),egg_g=((1.6,),'T'),tent=((4.6,),'C'),tent2=((4.6,),'C'),bigtent=((6.2,),''),balloon=((8.6,),''))),
 (WD,'c',(.92,.92),dict(crate=((1.5,),'C3'),crate2=((1.6,),'C3'),crates=((3,),'C2'),sign=((1.8,),'C'),sign2=((1.8,),'C'),cage=((3.8,),'C'),dock=((4.8,),''),bridge=((6.2,),''),totem=((3.4,),'T'))),
 (ME,'c',(.92,.92),dict(barrel=((1.3,),'C3'),barrel2=((1.3,),'C3'),barrels=((2.8,),'C2'),genr=((2.1,),'C'),flood=((3.6,),'C'),fence=((3.4,),''),fence2=((3.4,),''),mast=((7,),''))),
 (VE,'c',(.92,.92),dict(jeep=((5,),'C'),jeep2=((5,),'C'),jeep3=((5,),'C'),wreck=((5,),'JD'),truck=((6,),'C'),quad=((3.5,),'C'),boat=((4.6,),''),digger=((6.4,),''),plane=((8,),''))),
 (('Residential','building'),'c',(.92,.92),dict(tower=((6.8,),''),cabin=((6.2,),''),gate=((7,),''))),
 (ST,'t',(.88,.88),dict(pillar=((4.6,6),'T2'),pillar2=((4.6,6),'T2'),head=((4.6,6.4),'T'),idol=((6,),'T'),arch=((6.4,),''),torch=((3,),'T'),wall=((4.6,),'T2'),wall2=((4,),'T2'),altar=((4,),''),obelisk=((6.6,),''),disc=((3.6,),'T'))),
 (('Landmarks','stone'),'m',(.8,.8),dict(volcano=((11,),''),mount=((10.4,11.8),''),mount2=((10.4,11.9),''),mount3=((11.4,),''),mount4=((10.5,11.7),''),smallvol=((9.4,10.9),''),smallvol2=((9.4,11.2),''),fall=((9.4,10.6),''),pyramid=((10.8,),'')))]
CALL=dict(a={2:['Young ',''],3:['Baby ','Young ','']},p={2:['','Tall '],3:['Small ','','Ancient ']},r={2:['','Big '],3:['','Big ','Huge '],4:['Little ','','Big ','Huge ']},m={2:['','Great '],3:['Small ','','Great ']},c={},t={2:['','Great ']})
# the ones that walk: hip height, height from where the leg is free, where the front legs begin (-9: two legs), metres a second. ;: as many as a second model of the same size
WK=dict(trex=(3.3,2.3,-9,3.6),runner=(1.72,1.25,-9,4.8),trike=(1.75,.95,-.4,2.3),carno=(3.,2.1,-9,3.6),allo=(2.9,2.,-9,3.4),para=(3.,2.1,-9,2.6),galli=(3.4,2.4,-9,5.4),compy=(2.5,1.75,-9,3.6),stego=(1.9,1.,-.1,2.),brach=(3.6,2.1,0,2.4),longneck=(0,0,0,2.4),mammoth=(2.3,1.3,-.1,2.3),elk=(1.9,1.1,-.1,3.2),ankylo=(1.2,.6,-.1,1.8),theri=(3.2,2.2,-9,2.4))
WKT=dict(trex=8,runner=4.4,trike=7.2,carno=7.7,allo=8,para=7.8,galli=5.5,compy=2.3,stego=8,brach=10.4,mammoth=8,elk=6.2,ankylo=6.8,theri=8.6)
# every animal that stands about strolls a little too: how high its hips are, from where a leg is free, where the front legs begin (-9: two legs), its voice
# (r roar, b deep call, s snarl, h honk, c chirp, k croak) and how it goes: 0 on its legs, 1 it hops, 2 it creeps, 3 it waddles
two=lambda b,v:(1.55*b,1.08*b,-9,v,0);four=lambda b,z,v:(1.7*b,.95*b,z,v,0);no=lambda v,g:(0,0,0,v,g)
LG=dict(trex=(3.3,2.3,-9,'r',0),carno=(3.,2.1,-9,'r',0),allo=(2.9,2.,-9,'r',0),alberto=two(2.15,'r'),bary=two(1.6,'r'),spino=two(1.6,'r'),cerato=two(1.7,'r'),dilo=two(1.75,'s'),runner=(1.72,1.25,-9,'s',0),compy=(2.5,1.75,-9,'s',0),
 galli=(3.4,2.4,-9,'h',0),ovi=two(1.75,'h'),theri=(3.2,2.2,-9,'b',0),para=(3.,2.1,-9,'h',0),cory=two(1.72,'h'),igua=two(1.58,'h'),pachy=two(1.64,'h'),psitta=two(1.31,'h'),terror=two(1.2,'s'),flam=two(1.3,'c'),dodo=two(.39,'c'),
 brach=(3.6,2.1,0,'b',0),longneck=(3.5,2.05,.2,'b',0),diplo=four(2.02,.15,'b'),amarg=four(1.84,.15,'b'),plateo=four(1.58,.17,'b'),trike=(1.75,.95,-.4,'h',0),chasmo=four(.95,-.1,'h'),proto=four(.95,-.1,'h'),styra=four(.95,-.1,'h'),stego=(1.9,1.,-.1,'h',0),kentro=four(1.05,0,'h'),
 ankylo=(1.2,.6,-.1,'h',0),mammoth=(2.3,1.3,-.1,'b',0),rhino=(1.5,.8,0,'b',0),elk=(1.9,1.1,-.1,'h',0),sloth=(1.5,.7,.15,'b',0),boar=(1.05,.58,0,'s',0),capy=(.68,.36,0,'s',0),panther=(1.5,.85,0,'s',0),sabre=(1.5,.85,0,'r',0),dimet=(1.2,.6,0,'s',0),croc=(.7,.34,-.2,'s',0),
 turtle=(1.15,.55,0,'b',0),iguana=(.55,.26,0,'s',0),gecko=(.3,.14,0,'',0),ptera=no('s',3),quetz=no('s',3),parrot=no('c',1),parrot2=no('c',1),toucan=no('c',1),frog=no('k',1),frog2=no('k',1),frog3=no('k',1),crab=no('',3),crab2=no('',3),scorp=no('',2),beetle=no('',2),snail=no('',2),snake=no('',2),seaturt=no('',2),drag=no('',2))
PAINT={n for (c,d),_,_,q in KITS if d in('vehicle','metal') for n in q}|{'cooler','table','chair','lantern','tower','cabin','gate'};MOD=sorted({n for _,_,_,q in KITS for n in q});M={}
for d in('near','far'):
    for n in MOD:
        f=f'{SRC}/{d}/{n}.json'
        if not os.path.exists(f):continue
        j=json.load(open(f));a=np.fromfile(f[:-5]+'.bin','<f4').reshape(-1,10).astype(float);kd=np.concatenate([np.full(c,KIND[k]) for k,c in j['parts'].items()]);lf=np.concatenate([np.full(c,{'leaf':1.55,'feather':2.}.get(k,1.12)) for k,c in j['parts'].items()]);C=a[:,6:9]*np.where(kd==8,1,(.30+.70*a[:,9])*lf)[:,None];kd[(kd==5)&(n in PAINT)]=11;M[n,d]=[a[:,:3],a[:,3:6],cl(C),kd,j['H']]
rng=np.random.default_rng(3);TAB={};PAL={}
for k,b in BUD.items():   # the 256 colours that serve all the models best, shared out by what they are made of
    X=[]
    for (n,d),m in M.items():
        c=np.sqrt(m[2][m[3]==k])
        if len(c) and d=='near':X.append(c[rng.integers(0,len(c),500)])
    X=np.vstack(X);u=np.unique(np.round(X,3),axis=0);PAL[k]=u if len(u)<=b else kmeans2(X,b,seed=5,minit='++')[0]
def matkey(c,k,g=0,r=None):return tuple(int(round(x*65535)) for x in cl(c))+(round((RGH[k] if r is None else r)*255),k,round(g*255))
def paint(C,kd):
    o=np.zeros(len(C),int)
    for k in np.unique(kd):
        w=kd==k;c=np.sqrt(C[w]);i=((c[:,None]-PAL[k][None])**2).sum(2).argmin(1);t=np.array([TAB.setdefault(matkey(p**2,k,1 if k==8 else 0),len(TAB)) for p in PAL[k]]);o[w]=t[i]
    return o
def weld(P,N,K):
    q=np.hstack([np.round(P*2000),np.round(N*24),K[:,None]]).astype(np.int64);_,i,inv=np.unique(q,axis=0,return_index=True,return_inverse=True);I=inv.ravel().reshape(-1,3);I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])];return firstuse(dict(P=P[i],N=N[i]/np.maximum(np.linalg.norm(N[i],axis=1,keepdims=True),1e-9),K=K[i],I=I.ravel()))
E=Enc();geoms=[];G={}
for n in MOD:
    ms=[M[n,d] for d in('near','far') if (n,d) in M];lo=np.min([m[0].min(0) for m in ms],0);hi=np.max([m[0].max(0) for m in ms],0);ce=(lo+hi)/2;hs=float((hi-lo).max()/2)*1.0001;ids=[]
    for m in ms:
        w=weld(m[0],m[1],paint(m[2],m[3]));q=np.round((w['P']-ce)/hs*8191).astype(np.int64);E.add(q,n8of(w['N']),w['K'],w['I']);geoms.append((len(w['P']),len(w['I']),ce,hs));ids.append(len(geoms)-1)
    srt=np.argsort(-np.bincount(paint(ms[0][2],ms[0][3]),minlength=len(TAB)))[:3];t=list(TAB);col=['#%02x%02x%02x'%tuple(int(255*(x/65535)**(1/2.2)) for x in t[i][:3]) for i in srt];G[n]=(ids,ce,hs,hi-lo,lo,hi,ms[0][4],col)
# the game's list names a geometry with its size in metres, so every size of a model gets an entry of its own on the same numbers (o: whose)
ge=[];kit={};REG={};SIZ={};WHO={}
for g,(v,i,ce,hs) in enumerate(geoms):ge.append([v,i,*[r5(x) for x in ce],round(hs*32767/8191,6)])
NAMES={}
for f in MOD:NAMES[f]=json.load(open(f'{SRC}/near/{f}.json'))['name']
def model(i,n,name,t,cat,db,fx,fz,h=None,wk=None):
    """one size of a model in the kit"""
    ids,ce,hs,dm,lo,hi,H,col=G[n];ti=min(11,int(t));lg=max(dm[0],dm[2]);b={'Animals':.82,'Vegetation':.85}.get(cat,1.)
    if h is None:h=(MT[int(t)]*(MT[int(t)+1]/MT[int(t)])**(t-int(t)))*b*math.sqrt(max(.25,min(4,H/lg)))
    k=h/H;own=ids;ids=[len(ge)+j for j in range(len(own))]
    for g in own:v,q,_,_=geoms[g];ge.append([v,q,*[r5(x*k) for x in ce],round(hs*k*32767/8191,6),g])
    hx,hz=max(-lo[0],hi[0])*k*fx,max(-lo[2],hi[2])*k*fz
    a=kit[i]=dict(g=ids[0],l=ids[1] if len(ids)>1 else -1,n=name,cat=cat,sz='large' if ti>6 else 'medium' if ti>3 else 'small',db=db,sp=ti,pal=col,tri=geoms[own[0]][1]//3,dim=[round(float(x*k),3) for x in dm],c=[round(hx,3),round(hz,3),round(float(h),3),'box'])
    if cat!='Animals' and ti<11:a['rd']=1
    if re.match('mount|volcano|smallvol',n):   # mountains are round: how wide they are at 0, 1/12, 2/12 ... of their height (median over all sides), for the collision and for what hides the player
        P=M[n,'near'][0]-np.array([0,lo[1],0]);ang=((np.arctan2(P[:,2],P[:,0])/math.tau+.5)*36).astype(int)%36;rr_=np.hypot(P[:,0],P[:,2]);yy=P[:,1]/H;pr=[]
        for j in range(13):
            w=yy>=j/12-.001;pr.append(round(float(np.median([rr_[w&(ang==q)].max() if (w&(ang==q)).any() else 0 for q in range(36)]))*k,2))
        a['pr']=pr;a['c'][0]=a['c'][1]=round(float(np.interp(.08,np.arange(13)/12,pr)),2);print('   ',i,pr,a['c'][0])
    if fx<.7 or ti>8:a['ov']=[round(float(max(-lo[0],hi[0])*k),2),round(float(max(-lo[2],hi[2])*k),2)]
    if wk:hp,fr,zc,sp=wk;A=.42 if zc<-5 else .34;a['wk']=[round((hp-ce[1])/hs,4),round((fr-ce[1])/hs,4),round((zc-ce[2])/hs,4),A,round(sp/(A*hp*k),3)];a['ws']=sp
    elif cat=='Animals':
        hp,fr,zc,vo,go=LG[n];A=.42 if zc<-5 else .34
        if go:hp,fr,zc,A=ce[1]-3*hs,ce[1]-4*hs,ce[2]-9*hs,0
        a['wk']=[round((hp-ce[1])/hs,4),round((fr-ce[1])/hs,4),round((zc-ce[2])/hs,4),A,-round(.94/(A*math.sqrt(hp/hs)),3) if A else -1];a['an']=[go,round(hp*k,3) if A else round(float(h)*(.1 if go==2 else .35),3),vo]
    if cat=='Animals' and wk:a['an']=[0,0,LG[n][3]]
    WHO[i]=n
for (cat,db),call,(fx,fz),q in KITS:
    for n,(ts,reg) in q.items():
        SIZ[n]=[]
        for j,t in enumerate(ts):
            i=n if len(ts)==1 else n+str(j+1);assert i not in kit,i;p=CALL[call].get(len(ts),['']*len(ts))[j];w=NAMES[n]
            if p.strip() and p.strip() in w:p={'Giant ':'Mighty ','Big ':'Huge ','Tall ':'Grand '}.get(p,'')
            model(i,n,p+w,t,cat,db,fx,fz,h=118 if n=='volcano' else None);SIZ[n].append(i)
        REG[n]={}
        for c in reg:
            if c.isdigit():REG[n][last]=int(c)
            else:REG[n][c]=1;last=c
        if n in WKT:model(n+'_w',n,w,WKT[n],cat,db,fx,fz,wk=WK[n])
# ---- the giants: what is left to smash for somebody who is big. The same models, as tall as the towers of the other worlds (no more to download).
# model: name, height in metres, the size that is needed, areas and how many there
TIT=dict(trex=('Titan Rex',40,6.4,'J4D2'),spino=('Titan Spinosaurus',34,6.,'S2D1'),allo=('Titan Allosaurus',30,5.2,'J2D1'),brach=('Titan Brachiosaurus',82,8.6,'J4F1'),longneck=('Titan Long-Neck',62,7.6,'J4'),diplo=('Titan Diplodocus',32,6.2,'D1S1'),
 trike=('Titan Triceratops',26,5.,'D1J2F1'),stego=('Titan Stegosaurus',30,5.4,'J2D1'),mammoth=('Titan Mammoth',36,5.8,'N3'),theri=('Titan Therizinosaurus',44,6.2,'J2F1'),alberto=('Titan Snow Tyrant',32,5.6,'N2'),carno=('Titan Carnotaurus',34,5.6,'L2'),
 redwood=('World Redwood',118,9.8,'J8N3'),jungle=('Sky Jungle Giant',64,6.8,'J9'),fig=('Elder Fig',50,6.4,'J5T1'),baobab=('Sky Baobab',56,7.,'D5'),araucaria=('Sky Monkey Tree',74,7.6,'J6D2'),snowpine=('Sky Pine',70,7.2,'N8'),pine=('Mighty Sky Pine',82,8.,'N4'),swampcyp=('Sky Swamp Giant',62,6.8,'S6'),
 bigshroom=('Sky Mushroom',48,5.6,'J4S2'),bigshroom2=('Glowing Sky Mushroom',52,6.,'F4S2'),spire=('Sky Spire',96,9.2,'J4'),spire2=('Red Sky Spire',92,9.,'D3'),rarch=('Giant Arch',44,6.6,'D1'),crystal=('Crystal Tower',62,7.,'L5'),crys_b=('Ice Crystal Tower',58,6.8,'N4'),crys_g=('Jade Tower',54,6.4,'J3T1'),
 basalt=('Basalt Tower',48,6.6,'L4'),lavarock2=('Lava Rock Tower',40,5.6,'L2'),obelisk=('Sky Obelisk',78,8.2,'T3'),idol=('Titan Idol',56,7.2,'T2J2'),head=('Titan Stone Head',38,6.2,'T1J2'),egg=('Titan Egg',28,4.8,'J2F2'),skull=('Titan Skull',26,5.,'D1L1'),totem=('Sky Totem',58,6.8,'T1J2'),pyramid=('Great Lost Temple',60,9.6,'J1'))
TIW=dict(trex=(44,6.6,7.5),brach=(70,8.,5.5));TN=[]   # two kinds that walk: height, size needed, metres a second
for (cat,db),call,(fx,fz),q in KITS:
    for n in q:
        if n in TIT:
            w,h,nd,_=TIT[n];model(n+'X',n,w,10 if nd<8 else 11,cat,db,fx,fz,h=h);kit[n+'X']['nd']=nd;TN.append(n+'X')
            if n in TIW:h,nd,v=TIW[n];model(n+'X_w',n,w,10,cat,db,fx,fz,h=h,wk=WK[n][:3]+(v,));kit[n+'X_w']['nd']=nd
sec=E.save('kit.bin.gz');assert len(TAB)<=256,len(TAB)
table=lambda T:[[round(c/65535,6) for c in k[:3]]+[round(c/255,4) for c in k[3:]] for k in T]
# ================================================================ the ground
nz=np.random.default_rng(9)
def field(s,seed):
    g=np.random.default_rng(seed).normal(size=(256,256));g=gaussian_filter(g,1.6,mode='wrap');g=(g-g.mean())/g.std();return lambda x,z:map_coordinates(g,[np.atleast_1d(z)/s+77,np.atleast_1d(x)/s+91],order=1,mode='wrap')
n1,n2,n3,n4=field(9,1),field(3.2,2),field(1.6,3),field(24,4);fb=lambda x,z:.5*n1(x,z)+.3*n2(x,z)+.2*n3(x,z)
Rc=lambda a:(465+30*np.cos(2*a)+22*np.sin(3*a+1)+16*np.sin(5*a+2)+9*np.sin(9*a+.5)+6*np.sin(17*a));VO=(6,-24);VR=G['volcano'][3][0]/2*kit['volcano']['c'][2]/G['volcano'][6]
def smooth(P,n=10):
    P=np.array(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(len(P)-1):
        for t in np.linspace(0,1,n,endpoint=False):a,b,c,d=Q[i:i+4];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-3*c+d-a)*t**3))
    return np.array(o+[P[-1]])
P_=lambda *p:[smooth(q) for q in p]
CAMP,TEMP,SWA,DRY,FLO,SNO=(262,212,64),(292,-128,84),(-292,176,98),(-312,-62,138),(58,300,92),(-30,-338,0)
TRAIL=P_([(0,126),(-86,112),(-146,40),(-150,-60),(-104,-148),(4,-180),(106,-152),(160,-66),(158,34),(96,108),(0,126)],   # around the volcano
 [(96,108),(160,160),(214,192),CAMP[:2],(330,190),(394,110),(420,10),(392,-84),(330,-112),TEMP[:2],(236,-150),(160,-66)],[(214,192),(196,262),(150,330),(60,372),(-40,372),(-130,350)],
 [(0,126),(18,200),(54,282),(60,372)],[(-86,112),(-150,150),(-214,168),SWA[:2],(-364,200),(-404,120),(-416,20),(-404,-80),(-350,-170),(-262,-238)],[(-146,40),(-214,10),DRY[:2],(-404,-80)],
 [(-104,-148),(-170,-196),(-262,-238),(-180,-312),(-70,-330),(40,-322),(140,-300),(232,-250),(236,-150)],[(4,-180),(-8,-250),(40,-322)],[(-214,168),(-196,262),(-130,350)])
RIV=P_([(126,-262),(118,-226),(176,-206),(206,-110),(214,-20),(250,44),(330,62),(400,70),(520,86)],[(-292,176),(-330,250),(-344,300),(-380,400)])   # from the waterfall to the sea, and out of the swamp
LAV=P_([(-30,60),(-66,104),(-96,176),(-90,232),(-140,300),(-196,330),(-230,470)],[(-60,-90),(-120,-128),(-190,-130),(-250,-172),(-330,-250),(-420,-330)],[(70,40),(118,70),(166,84),(196,132)])   # lava, down to the water
def seg(x,z,P):
    d=np.full(np.shape(x),1e9)
    for a,b in zip(P[:-1],P[1:]):e=b-a;t=np.clip(((x-a[0])*e[0]+(z-a[1])*e[1])/(e@e),0,1);d=np.minimum(d,np.hypot(x-a[0]-e[0]*t,z-a[1]-e[1]*t))
    return d
from scipy.ndimage import distance_transform_edt
EX=530;g1=np.arange(-EX,EX+1.);GX,GZ=np.meshgrid(g1,g1)
def dist(L):
    """how far every metre of the map is from these lines"""
    m=np.ones(GX.shape,bool)
    for P in L:
        l=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(P,axis=0).T))]);t=np.arange(0,l[-1],.5);x,z=np.interp(t,l,P[:,0]),np.interp(t,l,P[:,1]);i,j=np.round(z+EX).astype(int),np.round(x+EX).astype(int);w=(i>=0)&(j>=0)&(i<len(g1))&(j<len(g1));m[i[w],j[w]]=0
    return distance_transform_edt(m)
at=lambda D:(lambda x,z:map_coordinates(D,[np.atleast_1d(np.asarray(z,float))+EX,np.atleast_1d(np.asarray(x,float))+EX],order=1,mode='nearest').reshape(np.shape(x)))
dT,dR,dL=at(dist(TRAIL)),at(dist(RIV)),at(dist(LAV));RW,LW=7.5,5.5
cir=lambda x,z,c,k=1.:np.hypot(x-c[0],z-c[1])-c[2]*k
area=dict(   # below 0: inside. The edges wander
 L=lambda x,z,f:np.minimum(np.hypot(x-VO[0],z-VO[1])-VR-46,dL(x,z)-20)+14*f,C=lambda x,z,f:cir(x,z,CAMP),T=lambda x,z,f:cir(x,z,TEMP)+9*f,S=lambda x,z,f:cir(x,z,SWA)+16*f,
 N=lambda x,z,f:z+236+22*f+.0005*(x+20)**2,D=lambda x,z,f:cir(x,z,DRY)+20*f,F=lambda x,z,f:cir(x,z,FLO)+18*f)
GT={}
def look(x,z):
    """colour, roughness, the glow of the cracks, and what it is, at a place on the ground"""
    r=np.hypot(x,z);a=np.arctan2(z,x);d=Rc(a)-r;f=fb(x,z);g=n2(x,z)*.5+n3(x,z)*.5;mix=lambda A,B,w:A+(B-A)*np.asarray(w)[...,None];L=lambda h:np.broadcast_to(lin(h),x.shape+(3,));A={k:v(x,z,f) for k,v in area.items()};kd=np.full(x.shape,10)
    c=mix(L('#3a4a20'),L('#25341a'),sm(-.7,.7,f));c=mix(c,L('#55602a'),sm(.5,1.5,g)*.8);c=mix(c,L('#453a29'),sm(.35,1.1,n1(x+50,z)+.4*g)*.85);ro=np.full(x.shape,.96);gl=np.zeros(x.shape);w=lambda k,e=9:sm(e,-e,A[k])
    q=mix(mix(L('#4e6428'),L('#3a5022'),sm(-.6,.8,f)),L('#7a5a6a'),sm(.75,1.5,g)*.6);c=mix(c,q,w('F',14))
    q=mix(mix(L('#8a6238'),L('#6e4526'),sm(-.7,.8,f)),L('#a8824e'),sm(.4,1.4,g)*.7);c=mix(c,q,w('D',16))
    q=mix(mix(L('#a9b6c6'),L('#8495aa'),sm(-.5,1.,f)),L('#4e5258'),sm(.9,1.6,n1(x+20,z+70)+.4*g)*.8);c=mix(c,q,w('N',9));ro=ro-.18*w('N',9)
    s=w('S',9);c=mix(c,L('#2c2a1c'),s);p=s*sm(.05,.5,n1(x*.6+9,z*.6)+.25*g);c=mix(c,L('#1c2a22'),p);ro=ro-(.62*p+.12*s)
    q=mix(mix(L('#5a4934'),L('#463826'),sm(-.6,.8,f)),L('#6e5a40'),sm(.3,1.2,g)*.7);c=mix(c,q,w('C',6))
    q=mix(L('#4c4a3e'),L('#36402a'),sm(-.1,.8,f+.4*g));c=mix(c,q,w('T',9)*.9)
    v=np.hypot(x-VO[0],z-VO[1])-VR;c=mix(c,L('#2b2628'),w('L',10));c=mix(c,L('#1b181b'),sm(26,6,np.minimum(v,dL(x,z)*1.6)+4*f));gl=np.maximum(sm(40,8,v+10*n1(x+30,z+9)),sm(15,6,dL(x,z)+4*f)*.8)*w('L',10)
    t=dT(x,z)+1.1*g;sn=w('N',9);tc=mix(mix(L('#5f4d38'),L('#756148'),sm(3.2,.6,t+.7*f)),L('#6a6a70'),sn*.8);c=mix(c,tc,sm(7.2,4.2,t)*.92);gl=gl*(1-sm(8,4,t))
    b=d+4*f;c=mix(c,L('#a08a5c'),sm(34,24,b));c=mix(c,L('#b59d6b'),sm(20,8,b+g));c=mix(c,L('#6e5c3f'),sm(1.2,-1.5,d));ro=ro-.35*sm(1.2,-1.5,d);gl=gl*(1-sm(24,14,b))
    ri=dR(x,z)+.8*f;c=mix(c,L('#7a6c50'),sm(RW+5,RW+1,ri)*.9);ro=ro-.3*sm(RW+4,RW,ri);wa=(ri<RW-1)&(d>-4);c=np.where(wa[...,None],mix(L('#2f6f6c'),L('#174a52'),sm(RW,RW*.3,ri)),c);ro=np.where(wa,.4,ro);gl=np.where(ri<RW+4,0,gl)
    la=(dL(x,z)+.7*f<LW)&(d>2);c=np.where(la[...,None],L('#1a1214'),c);ro=np.where(la,.7,ro);gl=np.where(la,0,gl);return c,ro,gl,d,kd
def gmat(C,R,Gl,k,budget):
    X=np.hstack([np.sqrt(C.reshape(-1,3)),R.reshape(-1,1)*.5,Gl.reshape(-1,1)*.35]);T=kmeans2(X[rng.integers(0,len(X),min(len(X),14000))],budget,seed=2,minit='++')[0];i=np.concatenate([((x[:,None]-T[None])**2).sum(2).argmin(1) for x in np.array_split(X,40)])
    m=np.array([GT.setdefault(tuple(int(round(v*65535)) for v in cl(t[:3])**2)+(round(255*float(cl(t[3]*2))),k,round(255*float(cl(t[4]/.35)))),len(GT)) for t in T]);return m[i]
def gridmesh(X,Y,Z,K,keep=None):
    h,w=X.shape;P=np.stack([X,Y,Z],-1);du=np.gradient(P,axis=1);dv=np.gradient(P,axis=0);N=np.cross(dv,du);N/=np.maximum(np.linalg.norm(N,axis=-1,keepdims=True),1e-9);N*=np.sign(N[...,1:2]+1e-9)
    i=np.arange(h*w).reshape(h,w);a,b,c,d=i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1];q=np.stack([a,d,c,a,c,b],-1)
    if keep is not None:q=q[keep]
    I=q.reshape(-1,3);V=P.reshape(-1,3);n=np.cross(V[I[:,1]]-V[I[:,0]],V[I[:,2]]-V[I[:,0]]);I=np.where((n[:,1]<0)[:,None],I[:,::-1],I);return dict(P=V,N=N.reshape(-1,3),K=K.ravel(),I=I.ravel())
st=4.;g=np.arange(-520,520.1,st);X,Z=np.meshgrid(g,g);d=Rc(np.arctan2(Z,X))-np.hypot(X,Z);rx=lambda x,z,dd:x
# the outermost corners move onto the shore line, so it runs smooth although the net is wide
R0=np.hypot(X,Z)+1e-9;m=(np.abs(d)<st*.55);X=np.where(m,X*(R0+d)/R0,X);Z=np.where(m,Z*(R0+d)/R0,Z);c,ro,gl,d,kd=look(X,Z);Y=np.where(d>2,0,-3.4*sm(2,-24,d))+0.;K=np.zeros(X.shape,int);kp=d>-24
for k,bu in((10,88),):
    w=(kd==k)
    K[w]=gmat(c[w],ro[w],gl[w],k,bu)
land=gridmesh(X,Y,Z,K,kp[:-1,:-1]&kp[1:,1:])
def ribbon(P,w,k,c0,c1,seed,y,ends=(1,1)):
    """water or lava along a line, its banks wandering, a little above the ground"""
    l=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(P,axis=0).T))]);t=np.arange(0,l[-1],2.2);x,z=np.interp(t,l,P[:,0]),np.interp(t,l,P[:,1]);x,z=gaussian_filter(x,3),gaussian_filter(z,3);dx,dz=np.gradient(x),np.gradient(z);q=np.hypot(dx,dz);dx/=q;dz/=q
    g=np.random.default_rng(seed);wv=lambda:gaussian_filter(g.normal(size=len(t)),3.2)*3.4+gaussian_filter(g.normal(size=len(t)),1.3)*.9
    e=np.minimum(sm(0,14,t) if ends[0] else 1,sm(0,14,l[-1]-t) if ends[1] else 1);a,b=(w+wv())*e,(w+wv())*e;u=np.array([-1,-.72,-.3,0,.3,.72,1])[:,None];o=np.where(u<0,u*a,u*b);X,Z=x-dz*o,z+dx*o;d=Rc(np.arctan2(Z,X))-np.hypot(X,Z);Y=np.where(d>1,y,y-3.3*sm(1,-22,d))
    C=lin(c0)+(lin(c1)-lin(c0))*np.broadcast_to(1-np.abs(u),X.shape)[...,None]**.7;return gridmesh(X,Y,Z,gmat(C,np.full(X.shape,.16 if k==13 else .7),np.zeros(X.shape),k,4 if k==13 else 1))
flows=[ribbon(P,RW-.6,13,'#2f6f6c','#174a52',i,.05,(1,0)) for i,P in enumerate(RIV)]+[ribbon(P,LW-.4,9,'#1a1214','#1a1214',9+i,.07,(0,i==2)) for i,P in enumerate(LAV)]
A=np.linspace(0,math.tau,241);OF=np.array([-1.5,0.5,2,4,7,12,20,36,70,150,330,700.]);aa,oo=np.meshgrid(A,OF);rr=Rc(aa)+oo+np.where(oo<8,1.2*n1(aa*60,oo),0);xs,zs=rr*np.cos(aa),rr*np.sin(aa)
w=lambda a,b:sm(a,b,oo)[...,None];c=lin('#2f6f6c')+(lin('#0f3440')-lin('#2f6f6c'))*w(1,16);c=c+(lin('#0a2330')-c)*w(18,90);c=c+(lin('#8fa79a')-c)*(sm(3.2,.6,oo)*.75)[...,None];sea=gridmesh(xs,np.full(xs.shape,-.62),zs,gmat(c,np.full(oo.shape,.16),np.zeros(oo.shape),13,8))
# mountains across the water, behind the island as the camera sees it
A=np.linspace(math.pi*.93,math.pi*2.07,120);RR=np.linspace(560,820,24);aa,rr=np.meshgrid(A,RR);x,z=rr*np.cos(aa),rr*np.sin(aa);rid=1-np.abs(np.tanh(n4(x*.5,z*.5)*.9));e=sm(0,.12,(aa-A[0])/(A[-1]-A[0]))*sm(1,.88,(aa-A[0])/(A[-1]-A[0]));h=(-14+e*sm(560,690,rr)*sm(820,750,rr)*(70*np.maximum(0,n4(x*.3+40,z*.3)+.75)*(.35+.65*rid)+9*n1(x,z)+4*n2(x,z)))
c=lin('#39423a')+(lin('#241f28')-lin('#39423a'))*sm(8,40,h+5*n2(x,z))[...,None];c=c+(lin('#4c3f45')-c)*(sm(0,1.2,n1(x,z+31))*.5)[...,None];hill=gridmesh(x,h,z,gmat(c,np.full(h.shape,.97),np.zeros(h.shape),10,18))
YQ=4096;REC=[];GE=Enc()
def pieces(m,cl_,side,qs,yq):
    T=m['I'].reshape(-1,3);cell=np.floor(m['P'][T].mean(1)[:,[0,2]]/side+.5).astype(int)
    for c in sorted(set(map(tuple,cell))):
        s=firstuse(dict(m,I=T[(cell==c).all(1)].ravel()));o=np.array([c[0]*side,0,c[1]*side]);q=np.round((s['P']-o)*[qs,yq,qs]).astype(np.int64);N=s['N']*[1,qs/yq,1];N/=np.linalg.norm(N,axis=1,keepdims=True);GE.add(q,n8of(N),s['K'],s['I']);a,b=s['P'].min(0),s['P'].max(0);w_=(a+b)/2
        REC.append([len(s['P']),len(s['I'])]+[r5(x) for x in o]+[r5(32767/qs),r5(32767/yq)]+[round(float(x),2) for x in w_]+[round(float(np.linalg.norm(s['P']-w_,axis=1).max())+.1,2),cl_])
pieces(land,0,80,256,4096);[pieces(f,0,80,256,4096) for f in flows];pieces(sea,3,4000,16,4096);pieces(hill,3,4000,32,256);gsec=GE.save('solo.bin.gz');assert len(GT)<=128
# ================================================================ where everything stands
R=random.Random(21);rows=[];HASH={};HUGE=[]
rad={i:max(a['c'][0],a['c'][1]) for i,a in kit.items()}
GE_=Rc(np.arctan2(GZ,GX))-np.hypot(GX,GZ);GF=fb(GX,GZ);one=lambda D:(lambda x,z:float(D[int(round(z+EX)),int(round(x+EX))]) if abs(x)<EX-1 and abs(z)<EX-1 else -1e3)
edge,trail,river,lavad=one(GE_),one(dist(TRAIL)),one(dist(RIV)),one(dist(LAV))
AR=np.full(GX.shape,'J');AD={k:v(GX,GZ,GF) for k,v in area.items()}
for k in 'FDNSLTC':AR[AD[k]<0]=k
AR[(np.asarray(dist(RIV))<RW+13)&(AR=='J')]='R';AR[GE_<36]='B';AR[(GE_<4)|(np.hypot(GX-VO[0],GZ-VO[1])<VR+1)]='-'
reg=lambda x,z:AR[int(round(z+EX)),int(round(x+EX))] if abs(x)<EX-1 and abs(z)<EX-1 else '-'
WAL=[]
def free(x,z,r,gap):
    for u,v,w in HUGE:
        if math.hypot(u-x,v-z)<w+r+gap:return False
    q=int((r+gap+14)//16)+1;i,j=int(x//16),int(z//16)
    for a in range(i-q,i+q+1):
        for b in range(j-q,j+q+1):
            for u,v,w in HASH.get((a,b),()):
                if math.hypot(u-x,v-z)<w+r+gap:return False
    return all(D(x,z)>r+h for D,h in WAL)
def put(i,x,z,yaw=None,k=1.,gap=.25,way=.5,sea=4,wet=0,must=0):
    r=rad[i]*k
    if not must and (edge(x,z)<sea+r*.8 or trail(x,z)<r*.8+way or not free(x,z,r,gap) or (not wet and (river(x,z)<RW+r*.7 or lavad(x,z)<LW+r*.7))):return False
    if r>14:HUGE.append((x,z,r))
    else:HASH.setdefault((int(x//16),int(z//16)),[]).append((x,z,r))
    rows.append((i,round(x,2),round(z,2),round(R.uniform(-3.14,3.14) if yaw is None else yaw,3),round(k,3)));return True
fr_=lambda:R.uniform(-1.1,1.1);NOY={'pyramid','fall'}
def near(i,x,z,yaw=None,k=1.,gap=.5,s=.6,way=1.,**q):
    """as close to a place as there is room"""
    for t in range(500):
        if put(i,x+R.uniform(-1,1)*t*s*.5,z+R.uniform(-1,1)*t*s*.5,yaw,k,gap,way,**q):return True
    print('   no room for',i,x,z);return False
put('volcano',*VO,-1.35,1.,must=1)
# the walkers keep to their rounds: nothing stands on them
WALK=[('trex',[(-176,150),(-120,170),(-60,160),(-34,196),(-70,250),(-150,240),(-196,214)],2,34),('trexX',[(180,-40),(240,-60),(330,-70),(372,-30),(356,40),(290,84),(226,96),(188,40)],1,0),('brach',[(190,240),(196,320),(120,356),(100,250),(130,214)],2,46),('brachX',[(-262,-150),(-190,-200),(-170,-130),(-200,-90),(-266,-80)],1,0),
 ('trike',[(20,240),(100,230),(150,270),(110,330),(30,340),(-10,290)],4,15),('stego',[(-360,-30),(-300,-20),(-260,-70),(-310,-120),(-380,-90)],3,17),('para',[(40,190),(130,180),(150,230),(60,226)],3,14),('galli',[(-380,-130),(-280,-160),(-220,-90),(-240,-20),(-340,10),(-400,-50)],6,9),
 ('mammoth',[(-140,-350),(-40,-300),(70,-340),(20,-390),(-90,-392)],4,17),('elk',[(110,-330),(180,-280),(210,-310),(150,-352)],3,10),('carno',[(-130,20),(-170,-20),(-168,-90),(-124,-130),(-190,-60),(-186,20)],2,30),('allo',[(300,-220),(380,-160),(340,-40),(226,-90),(222,-190)],2,30),
 ('ankylo',[(-120,-180),(-60,-210),(0,-200),(-30,-240),(-100,-240)],2,18),('theri',[(20,150),(90,160),(80,190),(10,180)],2,18),('compy',[(214,150),(300,140),(330,220),(280,276),(220,262)],6,3.4),('compy',[(250,-90),(330,-90),(340,-170),(260,-176)],6,3.4),('runner',[(330,130),(390,150),(380,200),(340,240)],4,6),
 ('runner',[(-220,120),(-160,96),(-180,60),(-250,70)],4,6),('runner',[(-20,-150),(40,-160),(60,-210),(-10,-220)],3,6),('jeep2',[(214,170),(262,164),(318,180),(312,244),(262,262),(212,246)],2,60)]
walk=[]
for n,p,m,gap in WALK:
    i=n+'_w' if n+'_w' in kit else n;q=smooth(p+[p[0]],12);walk.append((i,q,m,gap));WAL.append((one(dist([q])),kit[i]['c'][0]*(1.9 if m>2 else 1.)+.4))
kit['jeep2']['ws']=5.2
# ---- the big ones, most of them one of a kind
for i,x,z in(('mount22',-40,-392),('mount21',-150,-384),('mount22',80,-398),('mount21',-250,-318),('mount2',176,-384),('mount1',330,-262),('mount42',-426,-10),('mount41',-300,-150),('mount3',-206,-40),('mount1',420,-180),('mount2',-60,330),
 ('smallvol2',-168,204),('smallvol1',206,70),('smallvol22',-250,-226),('smallvol21',330,20),('fall2',126,-292),('fall1',-250,250)):
    near(i,x,z,0 if i[:4]=='fall' else None,R.uniform(.94,1.08),9,1.6,.5,wet=i[:4]=='fall')   # room between two mountains even for the biggest
near('pyramid',TEMP[0]+6,TEMP[1]-30,0,1.,.5,.4,1)
# ---- the temple: a way between pillars to the gate, heads and idols, fire bowls, broken walls around it
tx,tz=TEMP[:2]
near('arch',tx,tz+50,0,1.05,.2,.3,0)
for j in range(4):
    for s in(-1,1):near('pillar1' if (j+s)%3 else 'pillar21',tx+s*11,tz+8+j*9.5,None if (j+s)%3==0 else 0,R.uniform(.9,1.1),.2,.3,0)
for i,x,z,y in(('head2',-26,18,.3),('head2',28,20,-.3),('head1',-40,-4,.6),('head1',44,2,-.6),('idol',-17,42,.4),('idol',17,42,-.4),('altar',0,8,0),('obelisk',-30,-26,0),('obelisk',46,-34,0),('disc',0,28,0),('totem',-8,56,0),('totem',8,56,0),('torch',-6,14,0),('torch',6,14,0),('torch',-12,50,0),('torch',12,50,0),('pillar2',-52,20,0),('pillar2',56,24,0)):near(i,tx+x,tz+z,y,1.,.2,.3,0)
for j in range(17):
    a=j/17*math.tau+.2
    if abs(math.cos(a))>.25 or math.sin(a)<0:near('wall' if j%2 else 'wall2',tx+math.cos(a)*70,tz+math.sin(a)*64,math.atan2(math.cos(a),math.sin(a)),1.05,.1,.4,1.5)
# ---- the camp: tents around the fire, the cars in a row, a fence with gates and towers
cx,cz=CAMP[:2]
near('fire',cx-8,cz+16,0,1.1,.4,.3,1)
for j,i in enumerate(('tent','tent2','tent','tent2','tent')):a=.3+j*.72;near(i,cx-8+math.cos(a)*13,cz+16+math.sin(a)*11,math.atan2(-math.cos(a),-math.sin(a)),1.,.2,.3,1)
for j in range(4):a=j*1.57+.5;near('chair',cx-8+math.cos(a)*3.6,cz+16+math.sin(a)*3.6,math.atan2(-math.cos(a),-math.sin(a)),1.,.1,.2,.2)
for i,x,z,y in(('bigtent',18,-26,-.5),('cabin',-26,-24,.3),('truck',26,12,.6),('jeep',34,-10,-.5),('jeep3',40,-2,-.5),('jeep2',-34,6,1.),('quad',10,-4,.8),('quad',14,-8,1.2),('digger',40,30,-.8),('dig',30,38,0),('dig',44,16,0),('mast',-14,-32,0),('balloon',-34,34,0),('cage',4,34,.4),('cage',-20,-6,-.3),
 ('flood',-22,10,.8),('flood',20,24,-2),('flood',2,-18,2),('genr',-10,-14,.2),('genr',24,-14,1),('table',4,-22,.1),('crates',12,-34,.2),('crates',-32,-14,1.2),('barrels',-18,-30,0),('barrels',32,20,.4),('sign',-46,-22,0),('sign2',46,-20,0)):near(i,cx+x,cz+z,y,1.,.25,.3,.6)
for j in range(4):a=j*math.pi/2+.8;near('tower',cx+math.cos(a)*56,cz+math.sin(a)*56,math.atan2(-math.cos(a),-math.sin(a)),1.,.2,.4,1)
n_=int(math.tau*60/(kit['fence']['c'][0]*2/.92+.15))
for j in range(n_):
    a=j/n_*math.tau;put('fence' if j%5 else 'fence2',cx+math.cos(a)*60,cz+math.sin(a)*60,math.atan2(math.cos(a),math.sin(a)),1.,-1.2,4.4,2)
for x,z in((214,192),(330,190)):
    a=math.atan2(z-cz,x-cx);rows.append(('gate',round(cx+math.cos(a)*60,2),round(cz+math.sin(a)*60,2),round(math.atan2(math.cos(a),math.sin(a)),3),1.));HASH.setdefault((int(x//16),int(z//16)),[]).append((x,z,3.))
# ---- people were here: a lost plane, boats and docks, bridges where the ways cross the water
near('meteor',-352,-140,0,1.2,.4,.5,1);near('spring1',-20,-292,0,1.,.4,.5,1);near('spring2',196,-176,0,1.,.4,.5,1);near('lavapool2',90,130,0,1.,.4,.5,1)
near('plane',-60,214,.7,1.1,.3,.6,1);near('wreck',120,-190,2.,1.,.2,.5,1);near('wreck',-200,120,.5,1.,.2,.5,1);near('balloon',360,-200,0,1.,.5,1,1)
for a in(.42,1.2,2.2,2.9,-.5):r=float(Rc(a))-3;rows.append(('dock',round(math.cos(a)*(r+3),2),round(math.sin(a)*(r+3),2),round(math.atan2(math.cos(a),math.sin(a)),3),1.2));near('boat',math.cos(a+.03)*(r-6),math.sin(a+.03)*(r-6),None,1.,.2,.3,1)
for P in TRAIL:
    for a,b in zip(P[:-1],P[1:]):
        m=(a+b)/2
        if river(*m)<1.6+np.hypot(*(b-a))/2 and all(math.hypot(m[0]-r[1],m[1]-r[2])>30 for r in rows if r[0]=='bridge'):d=(b-a)/np.hypot(*(b-a));rows.append(('bridge',round(float(m[0]),2),round(float(m[1]),2),round(math.atan2(d[0],d[1]),3),1.35))
# ---- everything else by area: so many things of a tier on a hectare, shared out among what lives there
HA=[0,100,80,38,11,9.5,11.5,8.5,6.8,4.4,1.8,0];REP=[0,99,99,60,26,20,17,13,10,8,5,0];# tier 1 and 2 are what everybody starts on: plenty of it; from tier 4 there is always a way through between two things
DEN=dict(J=1.,D=.82,S=1.05,N=.86,L=.95,F=1.05,B=.9,R=1.25,C=1.35,T=1.1)
CEL={k:np.argwhere(AR==k) for k in 'JDSNLFBRCT'};MISS={}
def spot(c,w):
    """a place in an area; w: how much it is drawn to the ways, where everyone starts small"""
    for _ in range(40):
        q=CEL[c][R.randrange(len(CEL[c]))];x,z=q[1]-EX+R.random()-.5,q[0]-EX+R.random()-.5
        if R.random()<1-w+w*math.exp(-max(0,trail(x,z)-5)/20):break
    return x,z
# the giants first: they need the most room, some way from the paths so that nobody small starts at their feet
miss=[]
for i in sorted(TN,key=lambda i:-rad[i]):
    for c,m in re.findall(r'([A-Z])(\d+)',TIT[i[:-1]][3]):
        for _ in range(int(m)):
            for t in range(900):
                x,z=spot(c,0)
                if put(i,x,z,fr_() if kit[i]['cat']=='Animals' else None,R.uniform(.9,1.1),7 if t<500 else 4,5,10):break
            else:miss.append(i+c)
print('giants:',sum(r[0] in TN for r in rows),'no room for',miss)
KS={5:(.86,1.16),6:(.88,1.15),7:(.9,1.14),8:(.92,1.12),9:(.93,1.1),10:(.95,1.08)}
for t in(10,9,8,7,6,5,4,3,2,1):
    for c in CEL:
        L=[(i,REG[WHO[i]][c]*(1.6 if a['cat']=='Vegetation' and t<4 or a['cat']=='Vegetation' and t>5 else 1.)*(1.7 if a['cat']=='Vegetation' and t>5 and c=='J' else 1.)) for i,a in kit.items() if a['sp']==t and not i.endswith('_w') and i not in TN and c in REG[WHO[i]] and i!='flower_']
        if not L:continue
        N=len(CEL[c])/1e4*HA[t]*DEN[c];W=sum(w for _,w in L);cap=REP[t]*max(1,len(CEL[c])/9e4)**.5 if c!='C' or t<4 else 3;an=lambda i:kit[i]['cat']=='Animals';Q=[]
        for i,w in L:Q+=[i]*int(min(cap*w,N*w/W)+R.random())
        R.shuffle(Q);way={1:.3,2:.5,3:1.8}.get(t,4.2);gap={1:.08,2:.15,3:.55,4:1.6,5:2.,6:2.5,7:3.2,8:4.6,9:6.5,10:8.5}[t];sea={'B':3}.get(c,8);w=.72 if t<4 else .3 if t<7 else 0;miss=0
        if t<4:   # small things in patches of one to three kinds, a third on their own
            Q.sort(key=lambda i:(R.random()<.35,WHO[i]));k_=0
            while k_<len(Q):
                m=R.randint(5,14) if t<3 else R.randint(3,7);p=Q[k_:k_+m];k_+=m
                if R.random()<.5:R.shuffle(p)
                x0,z0=spot(c,w);s=(2.,3.,4.6)[t-1]*R.uniform(.8,1.5)
                for i in p:
                    for _ in range(9):
                        x,z=x0+R.gauss(0,s),z0+R.gauss(0,s)
                        if reg(x,z)==c and put(i,x,z,fr_() if an(i) else None,R.uniform(.78,1.2),gap,way,sea,wet=WHO[i] in('lily',)):break
                        s*=1.12
                    else:miss+=1
            MISS[t]=MISS.get(t,0)+miss;continue
        for i in Q:
            for _ in range(70):
                x,z=spot(c,w)
                if put(i,x,z,fr_() if an(i) else None,R.uniform(*KS.get(t,(.84,1.18))),gap,way,sea+(6 if t>7 else 0)):
                    if an(i) and t>4 and R.random()<.6:   # its young stay close
                        S_=SIZ[WHO[i]];j=S_.index(i)
                        for y in S_[max(0,j-1):j]*R.randint(1,2):
                            y_=rows[-1][3];b=R.uniform(0,math.tau);d=rad[i]+rad[y]+1.;[0 for q in range(6) if put(y,x+math.cos(b+q)*d,z+math.sin(b+q)*d,y_+R.uniform(-.5,.5),R.uniform(.85,1.05),1.3,way,sea) and (_ for _ in ()).throw(StopIteration)] if 0 else put(y,x+math.cos(b)*d,z+math.sin(b)*d,y_+R.uniform(-.5,.5),R.uniform(.85,1.05),1.3,way,sea)
                    break
            else:miss+=1
        MISS[t]=MISS.get(t,0)+miss
print('no room:',MISS)
HARD={'stump','log','shroom','coral','coral2'}   # the other low plants are soft: whoever cannot smash them yet walks through them
for i,a in kit.items():
    if WHO.get(i) in KITS[2][3] and WHO[i] not in HARD:a['so']=1
use={r[0] for r in rows}|{i for i,*_ in walk};off=[i for i in kit if i not in use];print('not on the map:',off)
ids=sorted({r[0] for r in rows});DI=['Dino Island'];flat=[]
for n,(i,x,z,yaw,k) in enumerate(sorted(rows,key=lambda r:(-kit[r[0]]['sp'],r[0],r[2],r[1]))):flat+=[ids.index(i),x,0,z,yaw,k,0,n+1,0]
an=np.linspace(0,math.tau,193)[:-1];rd=lambda P:[round(float(v),1) for q in P[::2] for v in q]
json.dump(dict(name='Dino Island',mode='solo',wild=1,waterY=-3,spawns=[dict(position=[0,0,126],yaw=3.0)],shore=[[round(float((Rc(a)-3)*math.cos(a)),1),round(float((Rc(a)-3)*math.sin(a)),1)] for a in an],roads=[dict(w=4.4,s=0,c=0,p=rd(P)) for P in TRAIL],plazas=[],
  areas=[[*SWA,'#3a4a38'],[*DRY,'#a07a48'],[*FLO,'#6f8a3c'],[*CAMP,'#8a7452'],[*TEMP,'#6d6a58'],[-20,-352,150,'#cfd9e6'],[-170,-330,110,'#cfd9e6'],[130,-330,110,'#cfd9e6']],rivers=[rd(P) for P in RIV],lava=[rd(P) for P in LAV],peak=[*VO,round(VR,1),round(kit['volcano']['c'][2]*11.2/G['volcano'][6],1)],
  walk=[dict(id=i,sp=kit[i]['ws'],n=n,gap=gap,p=[[round(float(x),1),round(float(z),1)] for x,z in q[:-1]]) for i,q,n,gap in walk],ids=ids,districts=DI,stride=9,rows=flat,gsec=gsec,gnd=REC),open(OUT+'/solo.json','w'),separators=(',',':'))
for i in off:del kit[i]
json.dump(dict(version=1,src='Dino Island',fmt=2,mats=table(TAB),gmats=table(GT),sec=sec,geoms=ge,assets=kit),open(OUT+'/kit.json','w'),separators=(',',':'))
s=[np.asarray(Image.open(f'{SKN}/{k}.png').convert('RGB').resize((256,256),Image.LANCZOS))[...,0] for k in('skin','bark','rock')];Image.fromarray(np.stack(s,2)).save(OUT+'/surface.webp',quality=82)
import collections;C_=collections.Counter(r[0] for r in rows);print(len(rows),'things,',sum(n for *_,n,_ in walk),'walkers,',len(kit),'kinds of',len({WHO[i] for i in kit}),'models,',len(TAB),'and',len(GT),'colours, volcano',round(VR,1),{t:sum(kit[r[0]]['sp']==t for r in rows) for t in range(1,12)})
print('areas (ha)',{k:round(len(v)/1e4,1) for k,v in CEL.items()},'most of one big kind',[(i,n) for i,n in C_.most_common() if kit[i]['sp']>6][:8])
if os.environ.get('MAP'):   # a drawing of the map to look at
    from PIL import ImageDraw
    W=1300;im=Image.new('RGB',(W,W),'#174a58');q=lambda v:int((v+EX)/(2*EX)*W);cc,_,_,dd,_=look(*np.meshgrid(np.linspace(-EX,EX,W),np.linspace(-EX,EX,W)));A_=(cl(cc)**(1/2.2)*255).astype(np.uint8);A_[dd<0]=(23,74,88);im=Image.fromarray(A_);D_=ImageDraw.Draw(im)
    for i,x,z,_,k in sorted(rows,key=lambda r:kit[r[0]]['sp']):a=kit[i];r=max(1,rad[i]*k/(2*EX)*W);D_.ellipse((q(x)-r,q(z)-r,q(x)+r,q(z)+r),fill={'Animals':'#ffb347','Vegetation':'#4c9a3a','Vehicles':'#ff3030'}.get(a['cat'],'#9a9490'),outline='#000' if r>3 else None)
    for i,p,n,_ in walk:D_.line([(q(x),q(z)) for x,z in p],fill='#ff40ff',width=2)
    im.save(os.environ['MAP'])
