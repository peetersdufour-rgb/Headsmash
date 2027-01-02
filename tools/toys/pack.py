"""python3 pack.py <kit folder, e.g. assets/toybox> [out folder]: puts the toys of toys.py in the place of the old ones in kit.json and kit.bin.gz. The maps stay as they are:
a new toy keeps its number, tier and place, and is made to fit on the ground its forerunner stood on. Keeps every other model bit for bit."""
import sys,os,json,gzip,struct,time,numpy as np;import kit;from toys import TOYS,OWN
src,out=sys.argv[1],(sys.argv[2:] or sys.argv[1:2])[0];J=json.load(open(src+'/kit.json'));D=gzip.decompress(open(src+'/kit.bin.gz','rb').read());r5=lambda v:round(float(v),5)
# ---- read the pack
U=np.frombuffer(D,np.uint8);sec=J['sec'];nv=sum(g[0] for g in J['geoms']);o=[*sec];M=[]
for v,n,*_ in J['geoms']:
    q=np.zeros((v,3),np.int64);nn=np.zeros((v,3),np.int64)
    for a in range(3):
        z=U[o[0]:o[0]+v].astype(np.int64)|(U[o[0]+v:o[0]+2*v].astype(np.int64)<<8);o[0]+=2*v;q[:,a]=np.cumsum((z>>1)^-(z&1));d=U[o[1]:o[1]+v].astype(np.int64);o[1]+=v;nn[:,a]=np.cumsum(d)
    q=((q+32768)&65535)-32768;nn=((nn+128)&255)-128;k=U[o[2]:o[2]+v].astype(np.int64);o[2]+=v;b=U[o[3]:o[3]+n].astype(np.int64)|(U[o[3]+n:o[3]+2*n].astype(np.int64)<<8);o[3]+=2*n
    I=np.zeros(n,np.int64);hw=0
    for i,x in enumerate(b.tolist()):I[i]=w=hw-x;hw=max(hw,w+1)
    M.append((q,nn,k,I))
assert o[3]==len(U) and nv==sum(len(m[0]) for m in M)
# ---- colours: one of the table if it is near enough, a new one otherwise
T=[list(x) for x in J['mats']];enc=lambda c:np.where(np.array(c)<=.0031308,np.array(c)*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055)
T0=len(T)
def mat(col,ro,me,gl):
    """gl only says that a screen shines; the table has places for 18 colours more, so a colour the other toys have is taken where it is near"""
    s=np.array([int(col[i:i+2],16) for i in(1,3,5)])/255;ro=.302 if ro<.45 else .6;w=lambda i:np.abs((enc(np.array(T[i][:3]))-s)*(.9,1.1,.8)).max()+abs(T[i][3]-ro)*.15+T[i][4]+T[i][5];best=min(range(len(T)),key=w)
    if w(best)<(.012 if col in OWN else .085):return best
    T.append([round(float(x),6) for x in np.where(s<=.04045,s/12.92,((s+.055)/1.055)**2.4)]+[ro,0.,0.]);print('   new colour',col,ro);return len(T)-1
def geom(L,ce,hs):
    P=np.concatenate([p.V for p in L]);N=np.concatenate([p.N for p in L]);K=np.concatenate([np.full(len(p.V),mat(p.col,p.ro,p.me,p.gl)) for p in L]);q=np.round((P-ce)/hs*8191).astype(np.int64);n8=np.round(N*127).astype(np.int64);R=np.hstack([q,n8,K[:,None]])
    u,first,inv=np.unique(R,axis=0,return_index=True,return_inverse=True);inv=inv.ravel();t=inv.reshape(-1,3);t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])].ravel();_,f=np.unique(t,return_index=True);od=t[np.sort(f)];rm=np.zeros(len(u),np.int64);rm[od]=np.arange(len(od));M.append((u[od,:3],u[od,3:6],u[od,6],rm[t]))
    G.append([len(od),len(t),*[r5(x) for x in ce],round(hs*32767/8191,6)]);return len(G)-1
def cube(L):V=np.concatenate([p.V for p in L]);lo,hi=V.min(0),V.max(0);return (lo+hi)/2,float((hi-lo).max()/2)*1.0001
def build(f,most,lo=.15,small=0):
    Q=1.25 if not small else .6
    while True:
        kit.Q=Q;L=f();big=max(np.ptp(np.concatenate([p.V for p in L]),axis=0));L=[p for p in L if np.ptp(p.V,axis=0).max()>big*small];n=sum(len(p.V) for p in L)//3
        if n<=most or Q<lo:return L,n,Q
        Q*=.9
G=[list(g) for g in J['geoms']];FREE={'tt_sprout_03','tt_cap_02','tt_paint_01'};MORE=dict(tt_duck_03=3000,tt_chalk_02=260);MOST={1:800,2:1400,3:2300,4:3200,5:3600,6:4200};dead=set();t0=time.time();old={i:dict(J['assets'][i]) for i in TOYS}
for i,f in TOYS.items():
    a=J['assets'][i];t=a['sp'];b=json.loads(json.dumps(a)).get('was') or dict(d=a['dim'],c=a['c'][:3]);L,n,q=build(f,MORE.get(i,MOST[min(t,6)]));F,nf,qf=build(f,max(150,int(MOST[min(t,6)]*.25)),.1,.09);V=np.concatenate([p.V for p in L]);lo,hi=V.min(0),V.max(0);d=hi-lo
    # as big as the old one allows: on its footprint, at most a seventh taller (the smallest a quarter)
    w,hh=(1.28,1.25) if t<3 and i!='tt_chalk_02' else (1.04,1.15);s=min(b['d'][0]*w/d[0],b['d'][2]*w/d[2],b['d'][1]*hh/d[1]) if d[0]/d[2]<1.6*b['d'][0]/b['d'][2] and i not in FREE else min(b['d'][0]*w/d[0],b['d'][1]*hh/d[1]);mv=-np.array([(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2])*s
    def fit(L):
        r=[p.at(mv,None,s) for p in L]
        for p in r:
            if p.spin:p.spin=(p.spin[0],tuple(np.array(p.spin[1])*s+mv),p.spin[2])
        return r
    L,F=fit(L),fit(F);ce,hs=cube(L+F)
    for g in [a['g'],a['l'],a.get('sb',-1)]+[x[0] for x in a.get('ss',[])]:dead.add(g)
    a['g']=geom(L,ce,hs);a['l']=geom(F,ce,hs);a['tri']=G[a['g']][1]//3;dm=d*s;a['dim']=[round(float(x),3) for x in dm];a['c']=[round(float(dm[0]/2),5),round(float(dm[2]/2),5),round(float(dm[1]),3),a['c'][3]];a['was']=b
    for k in('pr','sb','ss'):a.pop(k,None)
    ar={}
    for p in L:ar[p.col]=ar.get(p.col,0)+np.linalg.norm(np.cross(p.V[1::3]-p.V[::3],p.V[2::3]-p.V[::3]),axis=1).sum()
    a['pal']=sorted(ar,key=ar.get,reverse=True)[:3]
    sp={}
    for p in L:
        if p.spin:sp.setdefault(p.spin,[]).append(p)
    if sp:
        bd=[p for p in L if not p.spin];a['sb']=geom(bd,*cube(bd));a['ss']=[[geom(v,*cube(v)),ax,*[round(float(x),4) for x in pv],w] for (ax,pv,w),v in sp.items()]
    print(i,a['n'],'tier',t,a['tri'],'near',G[a['l']][1]//3,'far','was',old[i]['tri'],'dim',b['d'],'->',a['dim'],'Q %.2f'%q,flush=True)
# ---- write it: the old geometries nobody uses go, colours nobody uses too
dead.discard(-1);keep=[i for i in range(len(G)) if i not in dead];new={g:n for n,g in enumerate(keep)}
for a in J['assets'].values():
    a['g']=new[a['g']];a['l']=new.get(a['l'],-1)
    if 'sb' in a:a['sb']=new[a['sb']];a['ss']=[[new[x[0]],*x[1:]] for x in a['ss']]
used=np.unique(np.concatenate([M[i][2] for i in keep]));assert len(used)<=128,len(used);rk=np.zeros(len(T),np.int64);rk[used]=np.arange(len(used));S=[[],[],[],[]];by=lambda x:(x&255).astype(np.uint8).tobytes()
for i in keep:
    q,n,k,I=M[i];assert len(q)<65536 and abs(q).max()<=32767
    for a in range(3):
        z=((np.diff(q[:,a],prepend=0)+32768)&65535)-32768;z=((z<<1)^(z>>63))&65535;S[0].append(by(z)+by(z>>8));S[1].append(by(np.diff(n[:,a],prepend=0)))
    S[2].append(by(rk[k]));b=np.maximum.accumulate(np.concatenate([[-1],I[:-1]]))+1-I;assert b.min()>=0;S[3].append(by(b)+by(b>>8))
P=[b''.join(s) for s in S];J['sec']=[0,len(P[0]),len(P[0])+len(P[1]),len(P[0])+len(P[1])+len(P[2])];J['mats']=[T[i] for i in used];J['geoms']=[G[i] for i in keep];J['version']=J.get('version',1);os.makedirs(out,exist_ok=True);z=gzip.compress(b''.join(P),9,mtime=0)
open(out+'/kit.bin.gz','wb').write(z);json.dump(J,open(out+'/kit.json','w'),separators=(',',':'));print(len(keep),'geometries',len(used),'colours',round(len(z)/1e6,2),'MB',round(time.time()-t0,1),'s')
