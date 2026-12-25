#!/bin/bash
# look.sh q id… : build and draw each character from the front side, the front and behind on one sheet
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); q=$1; shift; timeout 100 node build.js $q "$@" || exit 1
(PRE=a_ timeout 60 node shots.js out/sa.png "$@" >/dev/null & PRE=b_ O='{"yaw":0,"pose":"rest"}' timeout 60 node shots.js out/sb.png "$@" >/dev/null & PRE=c_ O='{"yaw":150}' timeout 60 node shots.js out/sc.png "$@" >/dev/null & wait)
python3 - "$@" <<'P'
# three views next to each other, characters in COL columns
import sys,os
from PIL import Image
n=sys.argv[1:];col=int(os.environ.get('COL','1'));v=os.environ.get('V','abc');w,h=(640,690) if col==1 else (520,560);s=Image.new('RGB',(w*len(v)*col,h*((len(n)+col-1)//col)),(98,104,128))
for j,i in enumerate(n):
    for k,p in enumerate(v):
        a=Image.open('out/%s_%s.png'%(p,i)).convert('RGBA');a=a.crop((160,140,1440,1520)).resize((w,h),Image.LANCZOS);s.paste(a,(w*(k+len(v)*(j%col)),h*(j//col)),a)
s.save('out/look.png')
P
