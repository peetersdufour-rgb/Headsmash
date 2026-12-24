#!/bin/bash
# copy the repo page into the test site: local three.js, plus a debug eval hook at the end of the game's block scope
S=/tmp/claude-0/s/017389373754/scratchpad/site
SRC=${1:-/home/user/Headsmash/index.html}
mkdir -p $S/audio && cp /home/user/Headsmash/audio/* $S/audio/
mkdir -p $S/assets; for d in /home/user/Headsmash/assets/*/; do n=$(basename $d); [ -L $S/assets/$n ] || { mkdir -p $S/assets/$n; cp -r $d. $S/assets/$n/; }; done
cp /home/user/Headsmash/*.png /home/user/Headsmash/manifest.webmanifest $S/ 2>/dev/null
python3 - "$SRC" "$S/index.html" <<'PY'
import sys
s=open(sys.argv[1]).read()
s=s.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','three.min.js')
i=s.rfind('requestAnimationFrame(loop);')
s=s[:i]+'window.__ev=s=>eval(s);'+s[i:]
# rewards an old save catches up on would cover the lobby in suites that are about something else: on the test site they wait until a test asks
assert s.count("if(s.rv.length){CEL='r';")==1
s=s.replace("if(s.rv.length){CEL='r';","if(s.rv.length&&localStorage.getItem('hs-test-rv')==='1'){CEL='r';",1)
# the start (studio logo and flight) plays only for a test that asks for it: every suite would otherwise wait for it
assert s.count('const TTL={on:save.mus')==1   # the same for its first picture, which waits for a tap
s=s.replace('const TTL={on:save.mus',"const TTL={on:localStorage.getItem('hs-test-title')==='1'&&save.mus",1)
assert s.count('const INT={on:!BOOT.light')==1
s=s.replace('const INT={on:!BOOT.light',"const INT={on:localStorage.getItem('hs-test-intro')==='1'&&!BOOT.light",1)
open(sys.argv[2],'w').write(s)
PY
