"""python3 skins.py <out folder>: the surfaces (skin, bark, rock, leaf, horn) as small repeating pictures: red the height, green and blue its slope"""
import sys;import numpy as np;from PIL import Image;from scipy.spatial import cKDTree;from scipy.ndimage import gaussian_filter
n=512;R=np.random.RandomState(7);Y,X=np.mgrid[0:n,0:n]/n
def cells(k,ax=1,ay=1,j=.75):
    kx,ky=int(k*ax),int(k*ay);g=np.array([((i+.5+(b%2)*.5+R.uniform(-j,j)*.5)/kx%1,(b+.5+R.uniform(-j,j)*.5)/ky%1) for b in range(ky) for i in range(kx)]);T=np.vstack([g+(a,b) for a in(-1,0,1) for b in(-1,0,1)])*(kx,ky);d,i=cKDTree(T).query(np.stack([X.ravel()*kx,Y.ravel()*ky],1),k=2);return (d[:,1]-d[:,0]).reshape(n,n),(i[:,0]%len(g)).reshape(n,n)
def fb(a=1,b=1,o=6,s=0,p=.55):
    r=np.zeros((n,n));A=1;Q=np.random.RandomState(s)
    for k in range(o):r+=A*(lambda z:z/z.std())(gaussian_filter(Q.normal(size=(n,n)),(n/2**(k+2.5)/a,n/2**(k+2.5)/b),mode='wrap'));A*=p
    return (r-r.min())/(r.max()-r.min())
c,i=cells(26);rv=R.rand(9999)[i];skin=np.clip(c*2.6,0,1)**.6*(.72+.28*rv);c2,_=cells(64);skin=skin*.8+.2*np.clip(c2*2.4,0,1);skin=skin*.88+.12*fb(s=1)
bk=fb(.35,2.6,6,2);bark=1-np.abs(bk*2-1)**.7;bark=bark*.75+.25*fb(s=3)
r1=1-np.abs(fb(s=4)*2-1);rock=r1*.55+.45*fb(s=5,p=.7)
leaf=fb(.6,2,5,6);horn=fb(3,.4,5,8)
for k,v in dict(skin=skin,bark=bark,rock=rock,leaf=leaf,horn=horn).items():v=(v-np.percentile(v,1))/(np.percentile(v,99)-np.percentile(v,1));v=gaussian_filter(np.clip(v,0,1),1.1,mode='wrap');gx=(np.roll(v,-1,1)-np.roll(v,1,1))*3;gy=(np.roll(v,-1,0)-np.roll(v,1,0))*3;Image.fromarray(np.stack([v*255,np.clip(gx*127+128,0,255),np.clip(gy*127+128,0,255)],2).astype('u1')).save(f'{sys.argv[1]}/{k}.png')
