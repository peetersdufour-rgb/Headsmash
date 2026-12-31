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

# ---- the darker, wilder look: colours that run into each other, small sharp eyes, single leaves ----
def lin(h):
    c=np.array([int(h[i:i+2],16)/255 for i in(1,3,5)]);return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
cl=lambda x:np.clip(x,0,1)
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(cl((x-a)/(b-a)))
def tapbox(p,A0,A1,h0,h1,r,k=0):
    """a box from A0 to A1 whose half width and half height change on the way: skulls, jaws"""
    A0,A1=np.array(A0,float),np.array(A1,float);d=A1-A0;L=np.linalg.norm(d);d/=L;up=np.array((0,1.,0));up=up-d*(up@d);up/=np.linalg.norm(up);sd=np.cross(up,d);q=[p[i]-A0[i] for i in range(3)]
    z=q[0]*d[0]+q[1]*d[1]+q[2]*d[2];y=q[0]*up[0]+q[1]*up[1]+q[2]*up[2];x=q[0]*sd[0]+q[1]*sd[1]+q[2]*sd[2];t=np.clip(z/L,0,1);t=t**(1+k)
    a=np.abs(x)-(h0[0]+(h1[0]-h0[0])*t)+r;b=np.abs(y)-(h0[1]+(h1[1]-h0[1])*t)+r;c=np.abs(z-L/2)-L/2+r
    return np.sqrt(np.maximum(a,0)**2+np.maximum(b,0)**2+np.maximum(c,0)**2)+np.minimum(np.maximum(np.maximum(a,b),c),0)-r
class P:
    """a finished piece: triangles with their own colours. kind: which surface (skin, bark, rock, leaf, horn, eye, wet, lava)"""
    def __init__(s,V,N,C,kind):s.V,s.N,s.C,s.kind=np.asarray(V,float).reshape(-1,3),np.asarray(N,float).reshape(-1,3),np.asarray(C,float).reshape(-1,3),kind
def ball(c,r,R,col,kind,m=12,n=18):
    R=np.eye(3) if R is None else R;r=np.array((r,)*3 if np.isscalar(r) else r,float);V=[];F=[]
    for i in range(m+1):
        for j in range(n):t=np.pi*i/m;a=2*np.pi*j/n;V.append((np.sin(t)*np.cos(a),np.cos(t),np.sin(t)*np.sin(a)))
    for i in range(m):
        for j in range(n):
            a,b,c_,d=i*n+j,i*n+(j+1)%n,(i+1)*n+j,(i+1)*n+(j+1)%n
            if i:F.append((a,b,d))
            if i<m-1:F.append((a,d,c_))
    U_=np.array(V);N=U_/r;N/=np.linalg.norm(N,axis=1,keepdims=True);V=(U_*r)@R.T+np.array(c,float);N=N@R.T;F=np.array(F);cc=col(U_[F].reshape(-1,3)) if callable(col) else np.tile(lin(col),(len(F)*3,1));return P(V[F],N[F],cc,kind)
def basis(d,up=(0,1,0)):
    d=np.array(d,float);d/=max(np.linalg.norm(d),1e-9);x=np.cross(up,d)
    if x@x<1e-8:x=np.cross((.1,.2,1.) if abs(d[2])<.9 else (1.,.1,.2),d)
    x/=max(np.linalg.norm(x),1e-9);return np.stack([x,np.cross(d,x),d],1)
def eye(c,r,look,iris='#e8a11c',ring='#7c2c08'):
    """an eyeball on both sides, with a slit for a pupil"""
    o=[]
    for s in(-1,1):
        B=basis((look[0]*s,look[1],look[2]));C=(c[0]*s,c[1],c[2]);a,b=lin(iris),lin(ring);o.append(ball(C,r,B,lambda u:a+(b-a)*sm(.95,.62,u[:,2:3]),'eye',14,20))
        o.append(ball(np.array(C)+B[:,2]*r*.8,(r*.15,r*.62,r*.24),B,'#050403','eye',8,10));o.append(ball(np.array(C)+B@np.array((.3*s*-1,.36,.86))*r,r*.13,None,'#ffffff','eye',6,8))
    return o
def lids(q,c,r,look,open_=(.42,.55),tilt=.35):
    """thick skin over and under the eye; tilt: how grim"""
    B=basis(look);l=loc(q,c,B);d=ell(q,c,r*1.3);up=l[1]-l[2]*0-tilt*l[0]*np.sign(1)-open_[0]*r;lo=-l[1]-open_[1]*r;return np.maximum(d,-np.maximum(up,lo))
def cones(L,m='horn',col='#cdbf9b',tip=None,seg=7,ring=3):
    """many teeth, claws, spikes at once: (from, to, thickness, bend)"""
    V=[];N=[];C=[];c0,c1=lin(col),lin(tip or col)
    for a,b,r,bend in L:
        a,b=np.array(a,float),np.array(b,float);bend=np.array(bend,float);pr=None
        for k in range(ring+1):
            t=k/ring;c=a+(b-a)*t+bend*(t*(1-t)*4*.5);T=(b-a)+bend*(1-2*t)*2;T/=np.linalg.norm(T);B=basis(T,(1,0,0) if abs(T[1])>.9 else (0,1,0));w=r*(1-t)**.8+1e-4
            ang=np.arange(seg)*2*np.pi/seg;n=np.cos(ang)[:,None]*B[:,0]+np.sin(ang)[:,None]*B[:,1];cur=(c+n*w,n,c0+(c1-c0)*t)
            if pr:
                for j in range(seg):
                    i=(j+1)%seg;Q=[(pr,j),(pr,i),(cur,i),(pr,j),(cur,i),(cur,j)]
                    for g,x in Q:V.append(g[0][x]);N.append(g[1][x]);C.append(g[2])
            pr=cur
    return P(V,N,C,m)
def blade(a,d,up,L,W,cols,droop=.3,seg=3,fold=.25,wide=.42):
    """one leaf or feather: from a along d, L long, W wide; cols: middle, edge"""
    a=np.array(a,float);B=basis(d,up);V=[];N=[];C=[];pr=None
    for k in range(seg+1):
        t=k/seg;w=W*(np.sin(np.pi*min(1,t**(.6/wide*.6)))+.06) if k<seg else 0;c=a+B[:,2]*L*t-np.array(up,float)*droop*L*t*t;T=B[:,2]-np.array(up,float)*droop*2*t;T/=np.linalg.norm(T);n=np.cross(T,B[:,0]);n/=np.linalg.norm(n);l=c-B[:,0]*w+n*w*fold;r=c+B[:,0]*w+n*w*fold;cur=(l,c,r,n,t)
        if pr is not None:
            for x,y,z in((pr,0,1),(pr,1,2)) and [(0,1,-1),(1,2,1)]:
                nn=[]
                for g in(pr,cur):m=g[3]+B[:,0]*(-z)*fold*0;nn.append(m)
                for g,i in((pr,x),(pr,y),(cur,y),(pr,x),(cur,y),(cur,x)):V.append(g[i]);N.append(g[3]+B[:,0]*(i-1)*-.35);C.append(cols[0] if i==1 else cols[1])
        pr=cur
    return V,N,C
def leaves(L,kind='leaf'):
    V=[];N=[];C=[]
    for x in L:V+=x[0];N+=x[1];C+=x[2]
    N=np.array(N);N/=np.linalg.norm(N,axis=1,keepdims=True);return P(V,N,C,kind)
class K_(S):
    """a solid with running colours: tone = [(how much (p, n) 0..1, colour)]"""
    def __init__(s,f,col,kind,tris,bx,tone=(),paint=(),n=2.2e6):S.__init__(s,f,col,tris,bx,[(a,b,w) for a,b,w,*_ in paint],n);s.kind=kind;s.tone=tone;s.kinds=[kind]+[(x[3] if len(x)>3 else kind) for x in paint]
def pieces(L,q=1.):
    o=[]
    for s in L:
        if isinstance(s,P):o.append(s);continue
        V,F,M,N=mesh(s,q);fc=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
        if np.sum(fc*N[F].sum(1))<0:F=F[:,::-1]
        for k,c in enumerate([s.mat]+[x[1] for x in s.paint]):
            f=F[M==k]
            if not len(f):continue
            v,n=V[f].reshape(-1,3),N[f].reshape(-1,3);C=np.tile(lin(c),(len(v),1))
            if k==0:
                for fn,c2 in s.tone:w=cl(fn([v[:,0],v[:,1],v[:,2]],n))[:,None];C=C+(lin(c2)-C)*w
            o.append(P(v,n,C,s.kinds[k]))
    return o
