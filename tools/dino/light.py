"""python3 light.py <out folder> near|far [ids]: the models for the game, much lighter than the ones of make.py (same files). near: what stands around you, far: what is small on the screen"""
import sys,os
import numpy as np,sculpt
from sculpt import *
FAR=sys.argv[2]=='far';KT=float(os.environ.get('KT',.05 if FAR else .2))
HI=dict(mount=4,mount2=4,mount3=5,mount4=4,spire=3.4,spire2=3.4,rarch=2.6,fall=2.4,smallvol=2.4,smallvol2=2.4,boulder=1,lavarock=2.4,lavarock2=2.2,rock2=1.7,rock3=1.7,rock4=1.7,sandrock=1.7,snowrock=1.7,volcano=1.6)   # big stone shows its corners: a larger share
ball0,cones0=sculpt.ball,sculpt.cones
def ball(c,r,R,col,kind,m=12,n=18):
    big=float(np.max(r));return ball0(c,r,R,col,kind,max(3,min(m,round(m*(.34 if FAR else .5)))),max(4,min(n,round(n*(.3 if FAR else .45)))))
def cones(L,m='horn',col='#cdbf9b',tip=None,seg=7,ring=3):
    if FAR and len(L)>12:L=L[::2]
    return cones0(L,m,col,tip,3 if FAR or len(L)>14 else 5,1 if FAR or len(L)>14 else 2)
def blade(a,d,up,L,W,cols,droop=.3,seg=3,fold=.25,wide=.42):
    """a leaf of four triangles (far: two), bent in the middle"""
    a=np.array(a,float);B=basis(d,up);u=np.array(up,float);W=W*(2.3 if FAR else 1.45);t=.45;c=a+B[:,2]*L*t-u*droop*L*t*t;e=a+B[:,2]*L-u*droop*L;T=B[:,2]-u*droop;T/=np.linalg.norm(T);n=np.cross(T,B[:,0]);n/=np.linalg.norm(n)
    l=c-B[:,0]*W+n*W*fold;r=c+B[:,0]*W+n*W*fold;nl,nr=n+B[:,0]*.35,n-B[:,0]*.35;C0,C1=cols
    if FAR:return [a,r,l,l,r,e],[n,nr,nl,nl,nr,n],[C0,C1,C1,C1,C1,C1]
    return [a,c,l,a,r,c,l,c,e,c,r,e],[n,n,nl,n,nr,n,nl,n,n,n,nr,n],[C0,C0,C1,C0,C1,C0,C1,C0,C1,C0,C1,C1]
leaves0=sculpt.leaves
def leaves(L,kind='leaf'):return leaves0((L[::5] if FAR else L[::2]) if len(L)>70 else L[::2] if FAR and len(L)>12 else L,kind)
init0=S.__init__
def init(s,f,mat,tris,bx,paint=(),n=2.2e6):init0(s,f,mat,max(40,int(tris*min(1,KT*HI.get(sculpt.CUR,1)))),bx,[] if FAR else paint,n)
S.__init__=init
for k,v in dict(ball=ball,cones=cones,blade=blade,leaves=leaves).items():setattr(sculpt,k,v)
sculpt.FINE=9.;sculpt.FARM=FAR
import wild
tb0=wild.tubemesh
wild.tubemesh=lambda pts,col,seg=8:tb0(pts[::2]+[pts[-1]] if FAR and len(pts)>6 and isinstance(pts,list) else pts,col,min(seg,3 if FAR else 5))
sys.argv=['make.py',sys.argv[1],'.12' if FAR else '.35']+sys.argv[3:];os.environ['FINE']='9'
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'make.py')).read())
