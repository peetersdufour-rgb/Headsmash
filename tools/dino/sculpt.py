"""A small sculpting kit: shapes as distance fields that melt into each other (numpy), turned into a light triangle mesh with smooth normals and crisp paint.

A model is a list of solids. S(f, mat, tris, box, paint=[(mask, mat, w)], n=...): f(p) the field (p: x, y, z arrays; negative inside), mat its colour name,
tris about how many triangles it may have, box ((x0,y0,z0),(x1,y1,z1)), paint: masks (positive where the other colour goes; w: how fine its edge must be).
y is up, the front looks towards +z, one unit is one metre of the game."""
import numpy as np
from skimage.measure import marching_cubes
import fast_simplification
A=lambda *v:np.array(v,np.float32)
def rot(rx=0,ry=0,rz=0):
    c,s=np.cos,np.sin;X=np.array([[1,0,0],[0,c(rx),-s(rx)],[0,s(rx),c(rx)]]);Y=np.array([[c(ry),0,s(ry)],[0,1,0],[-s(ry),0,c(ry)]]);Z=np.array([[c(rz),-s(rz),0],[s(rz),c(rz),0],[0,0,1]]);return Y@X@Z
def loc(p,c,R=None):
    q=[p[i]-c[i] for i in range(3)]
    return q if R is None else [q[0]*R[0,i]+q[1]*R[1,i]+q[2]*R[2,i] for i in range(3)]
mir=lambda p:[np.abs(p[0]),p[1],p[2]]
def smin(a,b,k):
    if k<=0:return np.minimum(a,b)
    h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k*.25
smax=lambda a,b,k:-smin(-a,-b,k)
def U(k,*f):
    r=f[0]
    for g in f[1:]:r=smin(r,g,k)
    return r
def ell(p,c,r,R=None):
    q=loc(p,c,R);r=(r,)*3 if np.isscalar(r) else r
    a=np.sqrt(sum((q[i]/r[i])**2 for i in range(3)));b=np.sqrt(sum((q[i]/r[i]**2)**2 for i in range(3)));return a*(a-1)/np.maximum(b,1e-6)
def rc(p,a,b,r1,r2):
    """a stick with a round end of its own size on each side"""
    a=np.asarray(a,float);b=np.asarray(b,float);ba=b-a;l2=ba@ba;rr=r1-r2;a2=l2-rr*rr
    if a2<=1e-9:return np.minimum(ell(p,a,r1),ell(p,b,r2))
    il2=1/l2;q=[p[i]-a[i] for i in range(3)];y=q[0]*ba[0]+q[1]*ba[1]+q[2]*ba[2];z=y-l2;x2=sum((q[i]*l2-ba[i]*y)**2 for i in range(3));y2=y*y*l2;z2=z*z*l2
    k=np.sign(rr)*rr*rr*x2;d1=np.sqrt(x2+z2)*il2-r2;d2=np.sqrt(x2+y2)*il2-r1;d3=(np.sqrt(x2*a2*il2)+y*rr)*il2-r1
    return np.where(np.sign(z)*a2*z2>k,d1,np.where(np.sign(y)*a2*y2<k,d2,d3))
def spline(P,n):
    P=np.asarray(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(len(P)-1):
        for t in np.linspace(0,1,n,endpoint=False):
            a,b,c,d=Q[i:i+4];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-3*c+d-a)*t**3))
    o.append(P[-1]);return np.array(o)
def tube(p,P,n=5,k=0):
    """through the points (x, y, z, radius), as one smooth line"""
    Q=spline(P,n);r=None
    for a,b in zip(Q[:-1],Q[1:]):
        d=rc(p,a[:3],b[:3],max(a[3],.01),max(b[3],.01));r=d if r is None else smin(r,d,k)
    return r
def box(p,c,h,r,R=None):
    q=loc(p,c,R);d=[np.abs(q[i])-h[i]+r for i in range(3)];return np.sqrt(sum(np.maximum(x,0)**2 for x in d))+np.minimum(np.maximum(d[0],np.maximum(d[1],d[2])),0)-r
def torus(p,c,R0,r,R=None):
    q=loc(p,c,R);return np.hypot(np.hypot(q[0],q[2])-R0,q[1])-r
def poly2(x,y,V):
    V=np.asarray(V,float);d=np.full(x.shape,1e9,np.float32);s=np.ones(x.shape,np.float32);j=len(V)-1
    for i in range(len(V)):
        e=V[j]-V[i];wx=x-V[i][0];wy=y-V[i][1];t=np.clip((wx*e[0]+wy*e[1])/(e@e),0,1);d=np.minimum(d,(wx-e[0]*t)**2+(wy-e[1]*t)**2)
        a=y>=V[i][1];b=y<V[j][1];c=e[0]*wy>e[1]*wx;s=np.where((a&b&c)|(~a&~b&~c),-s,s);j=i
    return s*np.sqrt(d)
def plate(p,c,V,th,r,R=None,ax=2):
    """an outline (x, y) with a thickness: th at the middle, soft edge r. ax: the thin direction before turning"""
    q=loc(p,c,R);u,v,w=(q[0],q[1],q[2]) if ax==2 else (q[2],q[1],q[0]);d=poly2(u,v,V)+r;e=np.abs(w)-th+r;return np.sqrt(np.maximum(d,0)**2+np.maximum(e,0)**2)+np.minimum(np.maximum(d,e),0)-r
def noise(p,s,seed=0,o=2):
    r=0;R=np.random.RandomState(seed)
    for k in range(o):
        f=s*2**k
        for _ in range(3):
            v=R.normal(size=3);v/=np.linalg.norm(v);h=R.rand()*6.28;w=R.normal(size=3);w/=np.linalg.norm(w)
            r=r+np.sin((p[0]*v[0]+p[1]*v[1]+p[2]*v[2])*f+h+1.7*np.sin((p[0]*w[0]+p[1]*w[1]+p[2]*w[2])*f*.7+h*2))/3/2**k
    return r
class S:
    def __init__(s,f,mat,tris,bx,paint=(),n=2.2e6):s.f,s.mat,s.tris,s.bx,s.paint,s.n=f,mat,tris,bx,paint,n
def grad(f,V,h):
    p=[V[:,i].astype(np.float64) for i in range(3)];g=[]
    for i in range(3):
        a=list(p);b=list(p);a[i]=p[i]+h;b[i]=p[i]-h;g.append(f(a)-f(b))
    g=np.stack(g,1);return g/np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-9)
def onto(f,V,h):
    V=V.astype(np.float64)
    for _ in range(3):V=V-grad(f,V,h)*np.clip(f([V[:,0],V[:,1],V[:,2]]),-4*h,4*h)[:,None]*.9
    return V
def split(V,F,M,flag,point):
    """cuts every edge for which flag is true at point(i, j); triangles stay joined"""
    E=np.sort(np.stack([F,np.roll(F,-1,1)],2).reshape(-1,2),1);u,inv=np.unique(E,axis=0,return_inverse=True);inv=inv.reshape(-1,3);fl=flag(u[:,0],u[:,1])
    if not fl.any():return V,F,M
    nid=np.full(len(u),-1);nid[fl]=len(V)+np.arange(fl.sum());V=np.vstack([V,point(u[fl,0],u[fl,1])]);o=[];m=[]
    for t,e,q in zip(F,nid[inv],M):
        a,b,c=t;x,y,z=e;n=int(x>=0)+int(y>=0)+int(z>=0)
        if n==0:o.append((a,b,c));m.append(q);continue
        if n==3:N=[(a,x,z),(x,b,y),(z,y,c),(x,y,z)]
        else:
            while not (x>=0 and (n==1 or y>=0)):a,b,c,x,y,z=b,c,a,y,z,x
            N=[(a,x,c),(x,b,c)] if n==1 else [(x,b,y),(a,x,y),(a,y,c)]
        o+=N;m+=[q]*len(N)
    return V,np.array(o),np.array(m)
FINE=1. # how fine the edges of the paint are: larger is lighter
def mesh(s,q=1.):
    lo,hi=np.array(s.bx[0],float),np.array(s.bx[1],float);h=((hi-lo).prod()/(s.n*q))**(1/3);n=np.ceil((hi-lo)/h).astype(int)+1
    g=[(lo[i]+h*np.arange(n[i])).astype(np.float32) for i in range(3)];D=np.empty(n,np.float32)
    for k in range(0,n[0],24):
        P=np.meshgrid(g[0][k:k+24],g[1],g[2],indexing='ij');D[k:k+24]=s.f(P)
    V,F,_,_=marching_cubes(D,0);V=V*h+lo;F=F[:,::-1]
    if s.tris<len(F):V,F=fast_simplification.simplify(V.astype(np.float32),F.astype(np.int32),target_count=s.tris,agg=7)
    V=onto(s.f,V,h*.5);M=np.zeros(len(F),int)
    for k,(mk,_,w) in enumerate(s.paint,1):
        w=w*FINE
        at=lambda V:np.asarray(mk([V[:,0],V[:,1],V[:,2]]),float)
        for _ in range(2):
            v=at(V);L=lambda i,j:np.linalg.norm(V[i]-V[j],axis=1);fl=lambda i,j:(L(i,j)>w)&(np.minimum(np.abs(v[i]),np.abs(v[j]))<L(i,j)*.75);k0=len(V);V,F,M=split(V,F,M,fl,lambda i,j:onto(s.f,(V[i]+V[j])/2,h*.5))
            if len(V)==k0:break
        v=at(V);v[np.abs(v)<w*.04]=0
        def pt(i,j):
            a=np.zeros(len(i));b=np.ones(len(i));sa=v[i]>0
            for _ in range(9):
                t=(a+b)/2;x=at(V[i]*(1-t)[:,None]+V[j]*t[:,None])>0;a=np.where(x==sa,t,a);b=np.where(x==sa,b,t)
            t=(a+b)/2;return onto(s.f,V[i]*(1-t)[:,None]+V[j]*t[:,None],h*.5)
        k0=len(V);V,F,M=split(V,F,M,lambda i,j:v[i]*v[j]<0,pt);v=np.concatenate([v,np.zeros(len(V)-k0)]);M=np.where(v[F].sum(1)>0,k,M)
    a=np.linalg.norm(np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]),axis=1);F,M=F[a>1e-7],M[a>1e-7]
    return V,F,M,grad(s.f,V,h*.7)
def build(solids,q=1.):
    """positions, normals and a colour name per corner, as flat lists of triangles by colour"""
    o={}
    for s in solids:
        V,F,M,N=mesh(s,q);fc=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
        if np.sum(fc*N[F].sum(1))<0:F=F[:,::-1]
        for k,mt in enumerate([s.mat]+[x[1] for x in s.paint]):
            f=F[M==k]
            if len(f):o.setdefault(mt,[]).append((V[f].reshape(-1,3),N[f].reshape(-1,3)))
    return {m:(np.vstack([x[0] for x in L]),np.vstack([x[1] for x in L])) for m,L in o.items()}
