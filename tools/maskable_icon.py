# icon-maskable-512.png: the app icon with a margin, for Android, which crops home screen icons to a circle or a rounded square
import numpy as np,sys
from PIL import Image,ImageDraw,ImageFilter
o=np.asarray(Image.open('icon-1024.png').convert('RGB')).astype(np.float32);N=1024
def samp(px,py):
    u=np.clip((px+1)/2*N-.5,0,N-1.001);v=np.clip((py+1)/2*N-.5,0,N-1.001);i=u.astype(int);j=v.astype(int);a=(u-i)[...,None];b=(v-j)[...,None]
    return (o[j,i]*(1-a)+o[j,i+1]*a)*(1-b)+(o[j+1,i]*(1-a)+o[j+1,i+1]*a)*b
t=np.linspace(0,2*np.pi,3600,endpoint=False);R=samp(.93*np.cos(t),.93*np.sin(t)).sum(1);k=np.ones(300)/300;R=R-np.convolve(np.r_[R,R,R],k,'same')[3600:7200]
ac=np.array([(R*np.roll(R,s)).sum() for s in range(0,700)]);pk=[s for s in range(60,699) if ac[s]>ac[s-1] and ac[s]>=ac[s+1]];pk.sort(key=lambda s:-ac[s]);print('turns (deg), strength:',[(s/10,round(float(ac[s]/ac[0]),2)) for s in pk[:6]])
T=np.radians(pk[0]/10)
# the cube that the left edge cuts off: take the rays one turn further instead
def clean(px,py):
    c=samp(px,py);d=np.hypot((px+.975)/.11,(py+.165)/.1);w=np.clip((1.1-d)/.1,0,1)[...,None];w[(px<-.93)&(np.abs(py/np.minimum(px,-1e-3)-.165)<.09)]=1
    s=1;ca,sa=np.cos(s*T),np.sin(s*T);return c*(1-w)+samp(px*ca-py*sa,px*sa+py*ca)*w
k=.76;y,x=np.mgrid[0:N,0:N].astype(np.float32);px=(x+.5)/N*2-1;py=(y+.5)/N*2-1;qx=px/k;qy=py/k
m=np.maximum(np.abs(qx),np.abs(qy));lim=.985;f=np.where(m>lim,lim/m,1);r=clean(qx*f,qy*f)     # outside the picture: back along the ray to its edge, so the rays run on
d=np.clip((np.maximum(np.abs(px),np.abs(py))-k)/(1-k),0,1)[...,None];r=r*(1-.22*d)
im=Image.fromarray(np.clip(r,0,255).astype(np.uint8)).resize((512,512),Image.LANCZOS);im.save('icon-maskable-512.png',optimize=True)
if len(sys.argv)>1:
    S=Image.new('RGB',(620+300,520),'#88a');S.paste(im,(4,4));a=im.resize((360,360),Image.LANCZOS);M=Image.new('L',(360,360),0);ImageDraw.Draw(M).ellipse((36,36,324,324),fill=255);S.paste(a,(540,60),M);S.save(sys.argv[1])
