"""python3 make.py <out folder> [quality 0.2..1] [ids]: writes <id>.json (surfaces -> number of corners) and <id>.bin (float32 position, normal, colour, shade)"""
import sys,json,os,time;import numpy as np;from sculpt import *;import sculpt
from wild import MODELS;MODELS=dict(MODELS)
for m in('beasts','plants','things'):
    if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)),m+'.py')):MODELS.update(__import__(m).MODELS)
sculpt.FINE=float(os.environ.get('FINE',2.2));out,q=sys.argv[1],float(sys.argv[2]) if len(sys.argv)>2 else 1;os.makedirs(out,exist_ok=True)
for i in sys.argv[3:] or MODELS:
    t=time.time();n,fn,h=MODELS[i];sculpt.CUR=i;L=fn();Q=pieces(L,q);H=max(x.V[:,1].max() for x in Q);W=[s for s in L if not isinstance(s,P) or hasattr(s,'f')];parts={};b={}
    for x in Q:
        U_,inv=np.unique(np.round(np.hstack([x.V,x.N]),4),axis=0,return_inverse=True);u,nn=U_[:,:3],U_[:,3:];ao=np.zeros(len(u));ws=0
        for k,d in enumerate((.012,.03,.07,.14)):
            p=u+nn*H*d;D=p[:,1]+.02*H
            for s in W:D=np.minimum(D,s.f([p[:,0],p[:,1],p[:,2]]))
            w=.8**k;ws+=w;ao+=w*np.clip(D/(H*d),0,1)
        if x.kind in('eye',):ao[:]=ws
        a=np.clip(ao/ws,0,1)[inv.ravel()];b[x.kind]=b.get(x.kind,b'')+np.hstack([x.V,x.N,x.C,a[:,None]]).astype('<f4').tobytes();parts[x.kind]=parts.get(x.kind,0)+len(x.V)
    open(f'{out}/{i}.bin','wb').write(b''.join(b[k] for k in parts));json.dump(dict(id=i,name=n,h=h,H=float(H),parts=parts),open(f'{out}/{i}.json','w'));print(i,sum(parts.values())//3,'tris',round(time.time()-t,1),'s',flush=True)
