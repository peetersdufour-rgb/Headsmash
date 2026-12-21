#!/bin/bash
# copy the repo page into the test site: local three.js, plus a debug eval hook at the end of the game's block scope
S=/tmp/claude-0/s/017389373754/scratchpad/site
SRC=${1:-/home/user/Headsmash/index.html}
mkdir -p $S/audio && cp /home/user/Headsmash/audio/* $S/audio/
cp /home/user/Headsmash/*.png /home/user/Headsmash/manifest.webmanifest $S/ 2>/dev/null
python3 - "$SRC" "$S/index.html" <<'PY'
import sys
s=open(sys.argv[1]).read()
s=s.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js')
i=s.rfind('requestAnimationFrame(loop);')
s=s[:i]+'window.__ev=s=>eval(s);'+s[i:]
# the daily chest would cover the lobby in suites written before it: on the test site it only appears when a test asks for it
assert s.count('const dcReady=()=>')==1
s=s.replace('const dcReady=()=>',"const dcReady=()=>localStorage.getItem('hs-test-chest')==='1'&&",1)
open(sys.argv[2],'w').write(s)
PY
