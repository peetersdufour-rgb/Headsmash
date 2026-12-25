#!/bin/bash
# look.sh q id… : build and draw each character from the front side, the front and behind on one sheet
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); q=$1; shift; timeout 100 node build.js $q "$@" || exit 1
(PRE=a_ timeout 60 node shots.js out/sa.png "$@" >/dev/null & PRE=b_ O='{"yaw":0,"pose":"rest"}' timeout 60 node shots.js out/sb.png "$@" >/dev/null & PRE=c_ O='{"yaw":150}' timeout 60 node shots.js out/sc.png "$@" >/dev/null & wait)
python3 - "$@" <<'P'
import sys
from PIL import Image
n=sys.argv[1:];s=Image.new('RGB',(800*3,860*len(n)),(98,104,128))
for j,i in enumerate(n):
    for k,p in enumerate('abc'):
        a=Image.open('out/%s_%s.png'%(p,i)).convert('RGBA');s.paste(a,(800*k,860*j),a)
s.save('out/look.png')
P
