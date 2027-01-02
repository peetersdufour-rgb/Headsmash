"""Well-made toys for Toybox Town: smooth shapes built from a few clean kinds of part (turned, rounded box, cut-out plate, tube, ball, modelled).
Every colour is a part of its own with its own edge, so lines stay crisp with few triangles. A part: V, N (a corner each, three to a triangle), colour, roughness, metal, glow."""
import math,numpy as np
from shapely.geometry import Polygon,Point
import mapbox_earcut as ec
pi,tau=math.pi,math.tau
Q=1.   # how fine: the packer lowers it until a toy fits its number of triangles, and lower still for the version seen from far away
def nq(n,lo=5):return max(lo,int(round(n*Q)))
def rot(rx=0,ry=0,rz=0):
    a,b,c=[(math.cos(t),math.sin(t)) for t in(rx,ry,rz)];X=np.array([[1,0,0],[0,a[0],-a[1]],[0,a[1],a[0]]]);Y=np.array([[b[0],0,b[1]],[0,1,0],[-b[1],0,b[0]]]);Z=np.array([[c[0],-c[1],0],[c[1],c[0],0],[0,0,1]]);return Y@X@Z
class Part:
    spin=None   # (axis 0..2, the point it turns around, how fast)
    def __init__(s,V,N,col,ro=.3,me=0.,gl=0.):
        s.V=np.asarray(V,float).reshape(-1,3);N=np.asarray(N,float).reshape(-1,3);s.N=N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9);s.col,s.ro,s.me,s.gl=col,ro,me,gl
        t=s.V.reshape(-1,3,3);g=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);keep=np.linalg.norm(g,axis=1)>1e-9;w=(g*s.N.reshape(-1,3,3).sum(1)).sum(1)<0;t[w]=t[w][:,[0,2,1]];n=s.N.reshape(-1,3,3);n[w]=n[w][:,[0,2,1]];s.V=t[keep].reshape(-1,3);s.N=n[keep].reshape(-1,3)
    def at(s,p=(0,0,0),R=None,k=1.):
        k=np.broadcast_to(np.asarray(k,float),3);V,N=s.V*k,s.N/k
        if R is not None:V,N=V@R.T,N@R.T
        o=Part(V+np.array(p,float),N,s.col,s.ro,s.me,s.gl);o.spin=s.spin;return o
def put(L,p=(0,0,0),R=None,k=1.):return [x.at(p,R,k) for x in L]
def grid(P,N,close_u=False):
    """triangles of a net of points [a][b]"""
    if close_u:P=np.concatenate([P,P[:1]]);N=np.concatenate([N,N[:1]])
    q=lambda A:np.stack([A[:-1,:-1],A[1:,:-1],A[1:,1:],A[:-1,:-1],A[1:,1:],A[:-1,1:]],2).reshape(-1,3);return q(P),q(N)
def turn(prof,col,n=20,sharp=35,bands=None,**k):
    """a turned shape round the y axis: prof = (radius, height) from bottom to top; where it bends by more than `sharp` degrees it gets an edge. bands: {segment: colour}"""
    n=nq(n);p=np.array(prof,float);d=np.diff(p,axis=0);nn=np.stack([d[:,1],-d[:,0]],1);nn/=np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9);A=np.linspace(0,tau,n+1);c,s=np.cos(A),np.sin(A);out={}
    for i in range(len(d)):
        e=[]
        for j,o in((i,i-1),(i+1,i+1)):
            m=nn[i].copy()
            if 0<=o<len(d) and nn[i]@nn[o]>math.cos(math.radians(sharp)):m=m+nn[o]
            elif p[j][0]<1e-6 and abs(nn[i][1])>.3:m=np.array([0,np.sign(nn[i][1])])
            e.append(m/np.linalg.norm(m))
        P=np.stack([np.stack([p[j][0]*c,np.full(n+1,p[j][1]),p[j][0]*s],1) for j in(i,i+1)],1);N=np.stack([np.stack([m[0]*c,np.full(n+1,m[1]),m[0]*s],1) for m in e],1);v,w=grid(P,N);q=(bands or {}).get(i,col);o=out.setdefault(q,([],[]));o[0].append(v);o[1].append(w)
    return [Part(np.concatenate(v),np.concatenate(w),q,**k) for q,(v,w) in out.items()]
def ball(r,col,n=18,m=10,**k):
    m=nq(m,4);r=np.broadcast_to(np.asarray(r,float),3);return turn([(math.cos(a) if abs(a)<1.57 else 0,math.sin(a)) for a in np.linspace(-pi/2,pi/2,m+1)],col,n,180,**k)[0].at(k=r)
def rbox(w,h,d,r,col,q=3,**k):
    """a box with round edges, whole size w h d"""
    q=nq(q,1);I=np.array([w,h,d],float)/2-r;t=[math.tan(a) for a in np.linspace(0,pi/4,q+1)];U=[(-x,-1) for x in t[::-1]]+[(x,1) for x in t];V,N=[],[]
    for a in range(3):
        for s in(-1,1):
            P=np.zeros((len(U),len(U),3));M=P.copy()
            for i,(u,su) in enumerate(U):
                for j,(v,sv) in enumerate(U):n=np.zeros(3);n[a]=s;n[(a+1)%3]=u;n[(a+2)%3]=v;n/=np.linalg.norm(n);c=np.zeros(3);c[a]=s*I[a];c[(a+1)%3]=su*I[(a+1)%3];c[(a+2)%3]=sv*I[(a+2)%3];P[i,j]=c+r*n;M[i,j]=n
            v,n=grid(P,M);V.append(v);N.append(n)
    return Part(np.concatenate(V),np.concatenate(N),col,**k)
def rrect(w,h,r,q=4):
    o=[];q=nq(q,2)
    for cx,cy,a in((1,1,0),(-1,1,1),(-1,-1,2),(1,-1,3)):o+=[(cx*(w/2-r)+r*math.cos((a+i/q)*pi/2),cy*(h/2-r)+r*math.sin((a+i/q)*pi/2)) for i in range(q+1)]
    return o
def disc(r,n=20):
    n=nq(n,7);return [(r*math.cos(i/n*tau),r*math.sin(i/n*tau)) for i in range(n)]
def plate(S,d,col,b=.04,q=2,back=True,**k):
    """a cut-out of an outline (list of points or a shapely shape) standing in the xy plane, from z=0 to z=d, with a round edge b in front"""
    q=nq(q,1);S=S if hasattr(S,'exterior') else Polygon(S);S=S.buffer(0);V,N=[],[];polys=list(S.geoms) if hasattr(S,'geoms') else [S]
    for g in polys:
        rings=[(np.array(r.coords)[:-1],h) for r,h in [(g.exterior,0)]+[(i,1) for i in g.interiors]];cap=[]
        for R_,h in rings:
            a2=sum(R_[i-1][0]*R_[i][1]-R_[i][0]*R_[i-1][1] for i in range(len(R_)))
            if (a2<0)!=bool(h):R_=R_[::-1]
            e=np.roll(R_,-1,0)-R_;e/=np.maximum(np.linalg.norm(e,axis=1,keepdims=True),1e-9);en=np.stack([e[:,1],-e[:,0]],1);pn=np.roll(en,1,0);m=en+pn;m/=np.maximum(np.linalg.norm(m,axis=1,keepdims=True),1e-9);co=np.maximum((m*en).sum(1),.4)[:,None];soft=(en*pn).sum(1)>.8
            lv=[(0,0,0)]+[(b*(1-math.cos(t)),d-b+b*math.sin(t),t) for t in np.linspace(0,pi/2,q+1)];cap.append(R_-m/co*b)
            for i in range(len(R_)):
                j=(i+1)%len(R_);ni=m[i] if soft[i] else en[i];nj=m[j] if soft[j] else en[i]
                P=np.array([[[*(R_[x]-m[x]/co[x]*o),z] for o,z,_ in lv] for x in(i,j)]);M=np.array([[[*(n*math.cos(t)),math.sin(t)] for _,_,t in lv] for n in(ni,nj)]);v,n=grid(P,M);V.append(v);N.append(n)
        pts=np.concatenate(cap);ends=np.cumsum([len(c) for c in cap]).astype(np.uint32);tr=ec.triangulate_float64(pts,ends).reshape(-1);f=pts[tr];V.append(np.c_[f,np.full(len(f),d)]);N.append(np.tile([0,0,1.],(len(f),1)))
        if back:
            pts=np.concatenate([r for r,_ in rings]);tr=ec.triangulate_float64(pts,ends).reshape(-1);f=pts[tr];V.append(np.c_[f,np.zeros(len(f))]);N.append(np.tile([0,0,-1.],(len(f),1)))
    return Part(np.concatenate(V),np.concatenate(N),col,**k)
def spline(P,n):
    P=np.array(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for t in np.linspace(0,len(P)-1-1e-9,n):i=int(t);u=t-i;a,b,c,d=Q[i:i+4];o.append(.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u**3))
    return np.array(o)
def tube(P,r,col,n=8,closed=False,flat=None,caps=True,**k):
    """a round cord along points; r: one radius or one a point; flat: (width, height, up) for a strap"""
    P=np.array(P,float);r=np.asarray(r,float)
    if Q<.8 and len(P)>6 and not (closed and len(P)>30):
        st=2 if Q>.4 else 3;ix=np.arange(0,len(P),st);ix=ix if closed or ix[-1]==len(P)-1 else np.r_[ix,len(P)-1];P=P[ix];r=r[ix] if r.ndim else r
    n=nq(n,3);m=len(P);r=np.broadcast_to(np.asarray(r,float),m).copy();T=np.roll(P,-1,0)-np.roll(P,1,0) if closed else np.gradient(P,axis=0);T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-9)
    up=np.array(flat[2] if flat else (.13,1,.21),float);X=[]
    for t in T:
        if flat:x=np.cross(up,t)
        else:x=(X[-1]-t*(X[-1]@t)) if X else np.cross(up,t) if abs(up/np.linalg.norm(up)@t)<.95 else np.cross((1,0,0),t)
        X.append(x/np.linalg.norm(x))
    X=np.array(X);Y=np.cross(T,X);A=np.linspace(0,tau,n+1);w,h=(flat[0],flat[1]) if flat else (1,1);R_=[];M=[]
    for i in range(m):R_.append(P[i]+np.outer(np.cos(A)*w*r[i],X[i])+np.outer(np.sin(A)*h*r[i],Y[i]));M.append(np.outer(np.cos(A)/w,X[i])+np.outer(np.sin(A)/h,Y[i]))
    if caps and not closed:   # round ends
        for e,s in((0,-1),(m-1,1)):
            rr,nn=[],[]
            for a in((.55,1.1,1.5707) if Q>.75 and n>5 else (.8,1.5707)):rr.append(P[e]+T[e]*s*math.sin(a)*r[e]*min(w,h)+(R_[e if s>0 else 0]-P[e])*math.cos(a) if s>0 else P[e]-T[e]*math.sin(a)*r[e]*min(w,h)+(R0-P[e])*math.cos(a) if (R0:=R_[0] if s<0 else None) is not None or s>0 else None);nn.append(T[e]*s*math.sin(a)+(M[0] if s<0 else M[e])*math.cos(a))
            if s<0:head=(rr[::-1],nn[::-1])
            else:tail=(rr,nn)
        R_=head[0]+R_+tail[0];M=head[1]+M+tail[1]
    R_,M=np.array(R_),np.array(M);v,n_=grid(R_,M,closed);return Part(v,n_,col,**k)
def ring(R,r,col,n=24,m=8,**k):return tube([(R*math.cos(a),R*math.sin(a),0) for a in np.arange(n)/n*tau],r,col,m,True,**k)
# ---- modelled: a shape given as a distance, meshed and made light
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)
def ell(p,c,r,R=None):
    q=p-np.array(c,float)
    if R is not None:q=q@R
    r=np.array(r,float);a=np.linalg.norm(q/r,axis=-1);b=np.linalg.norm(q/r/r,axis=-1);return np.where(b>1e-9,a*(a-1)/np.maximum(b,1e-9),-r.min())
def caps(p,a,b,r1,r2,sq=1.,ax=(0,0,1)):
    a,b,ax=[np.array(x,float) for x in(a,b,ax)];q=p-a;d=b-a;h=np.clip(q@d/(d@d),0,1);e=q-h[...,None]*d;e=e+np.outer((e@ax).ravel()*(1/sq-1),ax).reshape(e.shape);return (np.linalg.norm(e,axis=-1)-(r1+(r2-r1)*h))*min(1,sq*1.2)
def model(f,lo,hi,tris,col,n=70,**k):
    from skimage.measure import marching_cubes;import fast_simplification as fs
    tris=max(60,int(tris*min(1.3,Q**1.5)));n=int(n*max(.55,min(1,Q**.5)));lo,hi=np.array(lo,float),np.array(hi,float);st=(hi-lo).max()/n;c=[np.arange(l,h+st,st) for l,h in zip(lo,hi)];G=np.stack(np.meshgrid(*c,indexing='ij'),-1);v,F,_,_=marching_cubes(f(G.reshape(-1,3)).reshape(G.shape[:3]),0,spacing=(st,)*3);v=v+lo
    if len(F)>tris:v,F=fs.simplify(v.astype(np.float32),F.astype(np.int32),target_reduction=1-tris/len(F),agg=3)
    if len(F)>tris*1.15:v,F=fs.simplify(v.astype(np.float32),F.astype(np.int32),target_reduction=1-tris/len(F),agg=9)
    v=v.astype(float);e=st*.6;g=np.stack([f(v+d)-f(v-d) for d in np.eye(3)*e],1);g/=np.maximum(np.linalg.norm(g,axis=1,keepdims=True),1e-9);v=v-g*np.clip(f(v),-st*.4,st*.4)[:,None];return Part(v[F].reshape(-1,3),g[F].reshape(-1,3),col,**k)
