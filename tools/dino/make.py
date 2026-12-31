"""python3 make.py <out folder> [quality 0.2..1] [ids]: writes <id>.json (colours -> number of corners) and <id>.bin (float32 position, normal, shade)"""
import sys,json,os,time;import numpy as np;from models import MODELS;from sculpt import *
import sculpt;sculpt.FINE=float(os.environ.get('FINE',2.2))
out,q=sys.argv[1],float(sys.argv[2]) if len(sys.argv)>2 else 1;os.makedirs(out,exist_ok=True)
for i in sys.argv[3:] or MODELS:
    t=time.time();n,fn,h=MODELS[i];L=fn();o=build(L,q);H=max(v[0][:,1].max() for v in o.values());top={};b=b''
    for m,(V,N) in sorted(o.items()):
        # shade: how much of the model stands close in front of each spot
        U_,inv=np.unique(np.round(np.hstack([V,N]),4),axis=0,return_inverse=True);inv=inv.ravel();u,nn=U_[:,:3],U_[:,3:];ao=np.zeros(len(u));W=0
        for k,d in enumerate((.02,.045,.09,.16)):
            p=u+nn*H*d;P=[p[:,0],p[:,1],p[:,2]];D=np.minimum.reduce([s.f(P) for s in L]);D=np.minimum(D,p[:,1]+.02*H);w=.75**k;W+=w;ao+=w*np.clip(D/(H*d),0,1)
        a=np.clip(ao/W,0,1)[inv];top[m]=len(V);b+=np.hstack([V,N,a[:,None]]).astype('<f4').tobytes()
    open(f'{out}/{i}.bin','wb').write(b);json.dump(dict(id=i,name=n,h=h,H=float(H),parts=top),open(f'{out}/{i}.json','w'));print(i,sum(top.values())//3,'tris',round(time.time()-t,1),'s',flush=True)
