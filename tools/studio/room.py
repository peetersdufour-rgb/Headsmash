#!/usr/bin/env python3
"""Finish a room picture from studio.js rooms: floor reflection, glow around the lamps, a soft lens blur, a vignette, then WebP.
   python3 tools/studio/room.py <room_x.png> <out.webp> [--blur 1.6] [--dark .8] [--q 82] [--glow .35] [--con 0]"""
import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,gaussian_filter1d
a=sys.argv[1:]
def opt(k,d):
    if '--'+k in a:
        i=a.index('--'+k);v=a[i+1];del a[i:i+2];return float(v)
    return d
blur,dark,q,gl,con=opt('blur',1.6),opt('dark',.82),int(opt('q',82)),opt('glow',.35),opt('con',0)
im=np.asarray(Image.open(a[0]).convert('RGB')).astype(np.float32)/255;H=im.shape[0]//3;W=im.shape[1]
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4);srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,0,None)**(1/2.4)-.055)
A,B,M=lin(im[:H]),lin(im[H:2*H]),im[2*H:,:,:1]
k=W/1280
# the reflection fades and blurs towards the viewer
yy=np.linspace(0,1,H)[:,None,None];ys=np.where(M[:,:,0].max(1)>.5)[0];y0=ys.min()/H if len(ys) else .6;d=np.clip((yy-y0)/(1-y0),0,1)
R1=gaussian_filter(B,(3*k,2*k,0));R2=gaussian_filter(B,(12*k,6*k,0));R=R1*(1-d)+R2*d
C=A*(1-.25*M)+R*M*(.42*(1-d)**1.3+.05)
# glow: what is brighter than a threshold spreads
L=C.max(2,keepdims=True);hi=C*np.clip((L-.72)/.28,0,1);C=C+gaussian_filter(hi,(10*k,10*k,0))*gl+gaussian_filter(hi,(38*k,38*k,0))*gl
C=gaussian_filter(C,(blur*k,blur*k,0))
# grade: richer colour, darker edges and top, light in the middle
x=(np.arange(W)/W-.5)[None,:,None]*2;y=(np.arange(H)/H-.47)[:,None,None]*2
v=1-np.clip(np.sqrt((x*.95)**2+(y*1.05)**2)-.28,0,1)*.62;l=(C*np.array([.2126,.7152,.0722])).sum(2,keepdims=True);C=np.clip(l+(C-l)*1.16,0,None)*v*dark
o=np.clip(srgb(np.clip(C,0,1)),0,1);o=o+(o*o*(3-2*o)-o)*con;o=o+(np.random.RandomState(1).rand(H,W,1)-.5)/255
Image.fromarray((np.clip(o,0,1)*255+.5).astype(np.uint8)).save(a[1],quality=q,method=6)
import os;print(a[1],W,H,os.path.getsize(a[1]))
