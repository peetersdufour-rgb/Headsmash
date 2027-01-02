"""python3 make.py <out folder> [ids]: writes <id>.json: for every part its colour, roughness, metal, glow and corners; <id>.bin: float32 position and normal"""
import sys,json,os,time;from kit import *;from toys import TOYS
out=sys.argv[1];os.makedirs(out,exist_ok=True)
for i in sys.argv[2:] or TOYS:
    t=time.time();L=TOYS[i]();V=np.concatenate([p.V for p in L]);lo,hi=V.min(0),V.max(0);sh=np.array([-(lo[0]+hi[0])/2,-lo[1],-(lo[2]+hi[2])/2]);G={}
    for p in L:G.setdefault((p.col,p.ro,p.me,p.gl),[]).append(np.hstack([p.V+sh,p.N]))
    open(f'{out}/{i}.bin','wb').write(b''.join(np.vstack(v).astype('<f4').tobytes() for v in G.values()));json.dump(dict(id=i,dim=[round(float(x),3) for x in hi-lo],parts=[[*k,sum(len(x) for x in v)] for k,v in G.items()]),open(f'{out}/{i}.json','w'));print(i,len(V)//3,'tris',[round(float(x),2) for x in hi-lo],len(G),'colours',round(time.time()-t,1),'s',flush=True)
