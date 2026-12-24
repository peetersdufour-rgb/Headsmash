#!/bin/bash
# WebKit memory while a giant smashes through Suburban City (or MAP=candy: Candy Kingdom, chosen from the city's home screen) in Solo (the bursts' heaviest case for memory), 440x956 at 3x.
# Software WebKit draws about 2 frames a second here, so from 40 s extra game updates run between frames (as in wkff.sh).
# Run from the folder that sync.sh fills, with wkmem.js next to it (as wkff.sh).
# usage: PAGE=index.html|<an older build>.html DUR=<s> ./wkburst.sh   (appends to wkburst.out; the page served at BASE, default the local site)
cd "$(dirname "$0")"
BASE=${BASE:-http://localhost:8765/}; PAGE=${PAGE:-index.html}; export DUR=${DUR:-240} MAP=${MAP:-city}; OUT=${OUT:-wkburst.out}
ACT=$(node -e '
const DUR=+process.env.DUR,M=JSON.stringify(process.env.MAP);
const R=`state+" broken "+objs.filter(o=>!o.alive).length+"/"+objs.length+" rs "+(player?player.rs.toFixed(1):"-")+" ff "+(window.FF?FF.n+"x"+FF.k:"-")+" fb "+(typeof FB!=="undefined"&&FB.G?FB.G.size+" models "+(FB.bytes/1e6).toFixed(1)+"MB bursts "+FB.nb+(FB.st&&FB.st.wait!=null?" waited "+FB.st.wait+" late "+FB.st.late:""):"-")`;
const FF=`window.FF={n:0,k:6};setInterval(()=>{if(state!=="play"||paused)return;const t0=performance.now();for(let i=0;i<FF.k;i++){T+=1/60;update(1/60,T);FF.n++;if(state!=="play")break}const ms=performance.now()-t0;FF.k=Math.max(1,Math.min(10,ms>35?FF.k-1:ms<20?FF.k+1:FF.k))},50);"ff on"`;
const G=`(()=>{let lo=0,hi=1e6;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(Rof(m)<8)lo=m;else hi=m}player.gp=lo;player.rs=8;player.prot=1e9;player.bot=true;botProfile(player,{s:.5,tier:"me",p:"explorer"});player.think=0;return "giant"})()`;
const A=[[24,`save.tut=1;save.cbt=1;for(const id of["lvup","unlock"])$(id).classList.add("hide");save.pend=[];save.pendMaps=[];if(!save.maps.includes(${M}))save.maps.push(${M});save.map=${M};playSolo();state`],[34,G],[40,FF]];
for(let t=60;t<=DUR-10;t+=30)A.push([t,R]);console.log(JSON.stringify(A))')
o=$(TAP=10 ACT="$ACT" timeout $((DUR+90)) node wkmem.js $BASE$PAGE $DUR 2>&1)
echo "== $PAGE $MAP solo giant fast-forward" >> $OUT
echo "$o" | grep -E "act@|tap|crash|chang|HWM|PEAK|ERR|EXC" | grep -v "cg move\|cg read" >> $OUT
echo "$o" | grep -E "^[0-9.]+s web" | awk 'NR%5==1' | cut -c1-120 >> $OUT
echo DONE >> $OUT
