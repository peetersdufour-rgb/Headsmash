#!/usr/bin/env python3
"""Puts the trailer together: python3 edit.py <folder with the filmed clips> <out folder> [--from s] [--to s] [--fps 60] [--size 1080] [--still s,s,...] [--mbit 9.5]
It writes headsmash-trailer.mp4 (with text) and headsmash-trailer-no-text.mp4: 1080 x 1920, 60 pictures a second, the game's smash sounds, no music.
The cuts sit on a grid of 120 beats a minute: every smash lands on a beat (0.5 s), so music of that speed fits without moving anything.
CUTS is the edit: when a clip starts, which one, from which second of it, and when things hit in it. TEXT is what is written over it."""
import sys,os,math,glob,subprocess,functools
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import sound
FONT=os.environ.get('TRFONT','')   # Lilita One as a .ttf file (the game's own font)
class C:   # a cut: from film second t on, clip k from its second a; hits: (film second, strength 0..1.5)
    def __init__(s,t,k,a=0,hits=(),**o):s.t,s.k,s.a,s.hits,s.o=t,k,a,list(hits),o
END=24.0
CUTS=[
 C(0,'hook',0,[(.5,1.5)],impact=1),                                                   # second camera
 C(1.5,'rewind'),                                                                     # the same match, backwards
 C(2.0,'tiny',.26,[(2.5,.45)],whip=1),                                                # second camera
 C(2.8,'l0',0,[(3.0,.45)]),C(3.3,'l1',0,[(3.5,.5)]),C(3.8,'l2',0,[(4.0,.6)]),C(4.3,'l3',0,[(4.5,.7)]),   # the phone's screen from here on
 C(4.8,'r1',0,[(5.0,.6),(5.5,.6),(6.0,.7),(6.5,.5),(7.0,.9)],run=1),
 C(7.3,'l6',0,[(7.5,.8)]),C(7.8,'l7',0,[(8.0,.9)]),
 C(8.3,'r3',0,[(8.5,1.0),(9.0,1.0),(9.5,.8),(10.0,1.1)],run=1),
 C(10.3,'d1',0,[(10.5,1.5)],impact=1),
 C(11.75,'d2',0,[(11.81,1.1)],whip=1),                                                # second camera
 C(12.8,'d3',0,[(13.0,1.2)]),
 C(13.8,'b1',0,[(14.0,.6)],whip=1),C(14.3,'b2',0,[(14.5,.6)]),C(14.8,'b3',0,[(15.0,.7)]),
 C(15.52,'b4',0,[(16.0,1.2)]),C(16.9,'b5',.1),
 C(18.0,'chars',0,[(18+i*.25,.3) for i in range(9)],pop=1),
 C(20.25,'logo',.55,[(21.0,1.5)],impact=1)]
REWIND=[('l7',.45),('l6',.45),('r1',2.35),('r1',1.3),('l3',.45),('l1',.45)]
WHITE=('#ffffff','#dfe6ff');GOLD=('#ffe358','#ff9d12');RAR=['#9fb0c8','#4fd96a','#55a2ff','#b56bff','#ffae1f','#ff4a52']
# from, to, words, x, y, size, colours, tilt (degrees), hit: kicks at every hit
TEXT=[
 (0,1.5,'POV: YOUR HEAD IS',540,292,84,WHITE,0),(0,1.5,'A WRECKING BALL',540,402,122,GOLD,0),
 (1.5,2.0,'2 MINUTES EARLIER',540,900,104,WHITE,0),
 (2.08,2.8,'START TINY',540,1460,62,WHITE,0)]
for i,(t,w) in enumerate([(3.0,'SMASH'),(3.5,'GROW'),(4.0,'SMASH'),(4.5,'GROW'),(5.0,'SMASH'),(5.5,'GROW'),(6.0,'SMASH'),(6.5,'GROW'),(7.0,'BIGGER'),(7.5,'BIGGER'),(8.0,'BIGGER')]):
    TEXT.append((t-.02,t+(.46 if t<8 else .3),w,540,1335,int(74+13.5*i),GOLD if i%2 or t>=7 else WHITE,(-3,3)[i%2] if t>=5 else 0))
TEXT+=[(8.5,10.25,'100% REAL GAMEPLAY',540,1330,62,WHITE,0),(10.48,11.45,'HUGE',540,1330,330,GOLD,-4),(11.8,12.78,'REPLAY',250,300,64,WHITE,0),
 (13.98,15.45,'16 PLAYERS',540,1160,122,WHITE,-3),(17.1,18.0,'1 WINNER',540,1420,150,GOLD,-3),
 (18.0,20.25,'41 CHARACTERS',540,1450,122,GOLD,0)]
TEXT+=[(18+i*.25,18.25+i*.25,n,540,285,92,(RAR[r],RAR[r]),0) for i,(n,r) in enumerate([('PUMPKIN JACK',1),('RED RONIN',0),('ZORP',3),('DISCO DEX',2),('FROSTBITE',2),('MOLTEN MAX',3),('GLOWBERT',4),('SIR BLING',4),('GOLDEN DRAGON',5)])]
TEXT+=[(21.5,END,'PLAY FREE',540,400,190,GOLD,-3),(22.0,END,'NO DOWNLOAD',540,565,88,WHITE,0),(22.5,END,'LINK IN BIO',540,1400,118,WHITE,0)]

A=sys.argv[1:];opt=lambda k,d:type(d)(A[A.index('--'+k)+1]) if '--'+k in A else d
SRC=A[0] if A else '';W=opt('size',1080);H=W*16//9;K=W/1080;FPS=opt('fps',60);cv2.setNumThreads(1)
hx=lambda c:np.array([int(c[i:i+2],16) for i in(5,3,1)],np.float32)   # #rrggbb -> b, g, r
@functools.lru_cache(None)
def files(k):return sorted((int(os.path.basename(f)[:-4]),f) for f in glob.glob(f'{SRC}/{k}/*.jpg'))
def pic(k,s):   # the picture of clip k at its second s
    L=files(k);q=round(s*60);lo,hi=0,len(L)-1
    while lo<hi:
        m=(lo+hi+1)//2
        if L[m][0]<=q:lo=m
        else:hi=m-1
    im=cv2.imread(L[lo][1]);return im if im.shape[1]==W else cv2.resize(im,(W,H),interpolation=cv2.INTER_AREA if im.shape[1]>W else cv2.INTER_CUBIC)
def warp(im,z=1,x=0,y=0,r=0,cy=.45,fl=cv2.INTER_LINEAR):
    M=cv2.getRotationMatrix2D((W/2,H*cy),r,z);M[0,2]+=x*K;M[1,2]+=y*K;return cv2.warpAffine(im,M,(W,H),flags=fl,borderMode=cv2.BORDER_REFLECT_101)
def zoomblur(im,a,n=7,cy=.45):
    s=np.zeros(im.shape,np.uint16)
    for i in range(n):s+=warp(im,1+a*i/(n-1),cy=cy) if i else im
    return (s//n).astype(np.uint8)
def split(im,c,cy=.45):   # the colours come apart towards the edges
    b,g,r=cv2.split(im);return cv2.merge([warp(b,1+2*c,cy=cy),warp(g,1+c,cy=cy),r])
@functools.lru_cache(None)
def rays(i):   # speed lines around the middle, like in a comic
    R=np.random.RandomState(40+i);m=np.zeros((H,W),np.uint8);cx,cy=W/2,H*.45
    for a in np.sort(R.uniform(0,2*np.pi,58)):
        r0=R.uniform(.56,.86)*W*(1+.55*abs(math.sin(a)));w=R.uniform(.004,.017);p=[(cx+math.cos(a)*r0,cy+math.sin(a)*r0)]+[(cx+math.cos(a+s*w)*H*1.2,cy+math.sin(a+s*w)*H*1.2) for s in(-1,1)]
        cv2.fillPoly(m,[np.array(p,np.float32).astype(np.int32)],255,cv2.LINE_AA)
    return m
@functools.lru_cache(None)
def vig():
    y,x=np.mgrid[0:H,0:W].astype(np.float32);d=np.hypot((x/W-.5)*1.0,(y/H-.47)*.9);v=1-.30*np.clip((d-.34)/.36,0,1)**2;return cv2.merge([(v*255).astype(np.uint8)]*3)
_x=np.arange(256)/255.;LUT=(np.clip(_x+.045*np.sin(2*np.pi*(_x-.5))*1.0+.004,0,1)*255).astype(np.uint8)
_s=1.12;_l=np.array([.114,.587,.299]);SAT=(np.outer(np.ones(3),_l)*(1-_s)+np.eye(3)*_s).astype(np.float32)
def grade(im):return cv2.LUT(cv2.transform(im,SAT),LUT)
def noise(im,t):   # the tape running back
    R=np.random.RandomState(int(t*FPS));im=cv2.transform(im,(np.outer(np.ones(3),_l)*.45+np.eye(3)*.55).astype(np.float32));b,g,r=cv2.split(im);d=int(13*K);im=cv2.merge([np.roll(b,d,1),g,np.roll(r,-d,1)])
    for _ in range(9):
        y=R.randint(0,H-10);h=int(R.uniform(.004,.03)*H);im[y:y+h]=np.roll(im[y:y+h],int(R.normal(0,46)*K),1)
    y=int(H*((t*5.3)%1));h=int(H*.045);q=im[y:y+h]
    if len(q):n=R.randint(0,256,(len(q)//3+1,W//9+1),np.uint8);n=cv2.resize(n,(W,len(q)),interpolation=cv2.INTER_NEAREST);q[:]=np.roll(cv2.addWeighted(q,.45,cv2.merge([n]*3),.55,0),int(60*K),1)
    k=max(1,int(4*K));m=(np.arange(H)//k%2==0);im[m]=(im[m]*.80).astype(np.uint8);return im
def comic(im,neg):   # two pictures long at the biggest hits: only ink and light
    g=cv2.GaussianBlur(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),(0,0),2.2*K);m=(g>np.median(g))^neg;o=np.empty_like(im);o[m]=(255,255,255) if neg else hx('#ffe358').astype(np.uint8);o[~m]=hx('#1b0d47').astype(np.uint8);return o
def cut_at(t):
    i=0
    while i+1<len(CUTS) and CUTS[i+1].t<=t+1e-6:i+=1
    return i
def base(t):
    i=cut_at(t);c=CUTS[i];nx=CUTS[i+1] if i+1<len(CUTS) else None;u=t-c.t
    if c.k=='rewind':
        n=len(REWIND);p=u/(nx.t-c.t)*n;k,a=REWIND[min(n-1,int(p))];return noise(warp(pic(k,max(0,a-(p%1)*.3)),1.04,y=math.sin(t*90)*5),t)
    im=pic(c.k,u+c.a);z,x,y,r,ca,rb,fl,ry=1.,0.,0.,0.,0.,0.,0.,0.
    for h,s in c.hits:
        d=t-h
        if d<-1e-6 or d>1.2:continue
        e=math.exp(-d*8.5)*s;z+=.085*e;x+=math.sin(d*74+h)*15*e;y+=math.cos(d*63+h*2)*17*e;r+=math.sin(d*51+h)*.55*e;ca+=.0085*math.exp(-d*15)*s;rb+=.055*math.exp(-d*30)*max(0,s-.35);fl+=math.exp(-d*30)*.26*min(1,s)
        if s>=.95 and d<.16:ry=max(ry,(1-d/.16)*.62)
    if c.o.get('impact') and 0<=t-c.hits[0][0]+1e-6<2.9/60:
        q=int((t-c.hits[0][0])*60+.01);return comic(warp(im,1.06+.03*q,x=12*(-1)**q),q==0)
    if c.o.get('run'):   # fast-forward between two hits
        H_=[h for h,s in c.hits]
        for a,b in zip(H_,H_[1:]):
            if a+.14<t<b-.03:rb+=.07*math.sin(math.pi*(t-a-.14)/(b-a-.17))**1.5
    if c.k!='chars':z+=.05*math.exp(-u*20) if u<.3 and not c.o.get('whip') else 0
    if nx and not nx.o.get('whip') and nx.k!='rewind':
        q=nx.t-t
        if q<.075 and c.k not in('chars',):rb+=.10*(1-q/.075)
    if rb>.006:im=zoomblur(im,min(.16,rb))
    if ca>.0009:im=split(im,ca)
    if z>1.0005 or abs(x)+abs(y)>.2:im=warp(im,z,x,y,r)
    if c.o.get('whip') and u<.1:q=(1-u/.1)**2;im=whip(im,q,1)
    if nx and nx.o.get('whip') and nx.t-t<.1:q=(1-(nx.t-t)/.1)**2;im=whip(im,q,-1)
    im=grade(im)
    if c.k not in('rewind',):im=cv2.multiply(im,vig(),scale=1/255.)
    if ry>.02:m=rays(int(t*30)%3);im=cv2.add(im,cv2.merge([(m*ry).astype(np.uint8)]*3))
    if fl>.012:im=cv2.addWeighted(im,1-fl,np.full_like(im,255),fl,0)
    return im
def whip(im,q,s):   # the camera is torn away sideways
    im=np.roll(im,int(s*q*.62*W),1);n=max(1,int(q*.30*W));return cv2.blur(im,(n,1)) if n>2 else im
@functools.lru_cache(None)
def words(s,size,top,bot):   # the look of the game's logo: a gradient, a dark outline, a purple edge below. Colour and cover, with room for moving
    S=2;f=ImageFont.truetype(FONT,int(size*K*S));o=max(2,int(size*.095*K*S));e=int(size*.085*K*S);L,T,R,B=f.getbbox(s,stroke_width=o);p=int(size*.25*K*S);w,h=R-L+2*p,B-T+2*p+e;w+=w%2;h+=h%2
    def mask(st,dy=0):m=Image.new('L',(w,h),0);ImageDraw.Draw(m).text((p-L,p-T+dy),s,font=f,fill=255,stroke_width=st);return np.asarray(m).astype(np.float32)/255
    ink=mask(o);glyph=mask(0);ext=ink.copy()
    for d in range(1,e+1,2):ext=np.maximum(ext,mask(o,d))
    sh=cv2.GaussianBlur(np.roll(ext,int(size*.06*K*S),0),(0,0),size*.07*K*S)*.5;col=np.zeros((h,w,3),np.float32);al=sh.copy()
    def over(m,c):
        nonlocal col,al
        col=col*(1-m[...,None])+c*m[...,None];al=al*(1-m)+m
    over(ext,hx('#6d2fe0'));over(ink,hx('#1b0d47'));ys=np.where(glyph.max(1)>.5)[0];g=np.clip((np.arange(h)-ys[0])/max(1,ys[-1]-ys[0]),0,1)[:,None,None];g=g**1.5;over(glyph,hx(top)*(1-g)+hx(bot)*g)
    q=lambda a:cv2.resize(a,(w//S,h//S),interpolation=cv2.INTER_AREA);return np.dstack([q(col),q(al)[...,None]])   # colours already multiplied by their cover
def put(im,sp,cx,cy,z=1,rot=0,al=1):
    h,w=sp.shape[:2]
    if abs(z-1)>.002 or abs(rot)>.01:
        r=math.radians(abs(rot));W2=int((w*math.cos(r)+h*math.sin(r))*z)+4;H2=int((h*math.cos(r)+w*math.sin(r))*z)+4;M=cv2.getRotationMatrix2D((w/2,h/2),rot,z);M[0,2]+=W2/2-w/2;M[1,2]+=H2/2-h/2;sp=cv2.warpAffine(sp,M,(W2,H2),flags=cv2.INTER_LINEAR);h,w=H2,W2
    x0,y0=int(cx*K-w/2),int(cy*K-h/2);x1,y1,x2,y2=max(0,x0),max(0,y0),min(W,x0+w),min(H,y0+h)
    if x2<=x1 or y2<=y1:return
    q=sp[y1-y0:y2-y0,x1-x0:x2-x0]*al;im[y1:y2,x1:x2]=np.clip(im[y1:y2,x1:x2]*(1-q[...,3:])+q[...,:3],0,255).astype(np.uint8)
def text(im,t):
    L=[q for q in TEXT if q[0]<=t+1e-6<q[1]]
    if not L:return None
    im=im.copy();c=CUTS[cut_at(t)];kick=sum(math.exp(-(t-h)*9)*s for h,s in c.hits if 0<=t-h<.8)
    for a,b,s,x,y,size,(top,bot),rot in L:
        u=t-a;z=1;al=1
        if a>0 and size!=92:
            if u<.13:q=u/.13;z=1.75-.75*(1-(1-q)**3);al=min(1,q*3+.3)
            elif u<.27:z=1-.055*math.sin((u-.13)/.14*math.pi)
        z*=1+(.075*kick if size!=92 and not c.o.get('pop') else 0);dx=dy=0
        if s=='LINK IN BIO' and u>.3:dy=-14*abs(math.sin((t-22.5)*math.pi*2))
        if s=='2 MINUTES EARLIER':dx=8*math.sin(t*140)
        if s=='HUGE':z*=1+.10*u;al*=min(1,(b-t)/.14)
        if s=='2 MINUTES EARLIER':   # the sign of a tape running back
            for col,o in(((71,13,27),16),((255,255,255),0)):
                for k in(-1,1):
                    X,Y=540+k*62+dx,745;p=np.array([(X-62-o*1.7,Y),(X+50+o,Y-72-o*1.7),(X+50+o,Y+72+o*1.7)])*K;cv2.fillPoly(im,[p.astype(np.int32)],col,cv2.LINE_AA)
        if s=='REPLAY':
            if int(t*4)%2==0:cv2.circle(im,(int(88*K),int(300*K)),int(19*K),(60,50,235),-1,cv2.LINE_AA)
        sp=words(s,size,top,bot);w=sp.shape[1]/K-size*.5
        if w>940:z*=940/w
        put(im,sp,x+dx,y+dy,z,rot,al)
    return im
def job(t):
    im=base(t);q=text(im,t);return im.tobytes(),None if q is None else q.tobytes()
if __name__=='__main__':
    OUT=A[1];os.makedirs(OUT,exist_ok=True)
    if '--still' in A:
        for s in opt('still','0').split(','):
            t=float(s);im=base(t);q=text(im,t);cv2.imwrite(f'{OUT}/still_{t:06.3f}.jpg',im if q is None or '--bare' in A else q,[cv2.IMWRITE_JPEG_QUALITY,90])
        sys.exit()
    from multiprocessing import Pool
    a,b=opt('from',0.),min(END,opt('to',END));wav=f'{OUT}/sound.wav';n=sound.mix(CUTS,SRC,END,wav,a);mb=opt('mbit',9.5)
    def enc(name):return subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',wav,'-c:v','libx264','-preset',opt('preset','medium'),'-profile:v','high','-b:v',f'{mb}M','-maxrate',f'{mb*1.9}M','-bufsize',f'{mb*2.2}M','-pix_fmt','yuv420p',
        '-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','256k','-shortest','-movflags','+faststart',f'{OUT}/{name}.mp4'],stdin=subprocess.PIPE)
    E=[enc('headsmash-trailer'),enc('headsmash-trailer-no-text')] if '--one' not in A else [enc('headsmash-trailer')]
    T=[a+i/FPS for i in range(int(round((b-a)*FPS)))]
    with Pool(opt('jobs',3)) as p:
        for im,q in p.imap(job,T,chunksize=3):
            E[0].stdin.write(q or im)
            if len(E)>1:E[1].stdin.write(im)
    for e in E:e.stdin.close();e.wait()
    print(f'{len(T)} pictures, {n} game sounds')
