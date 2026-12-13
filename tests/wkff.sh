#!/bin/bash
# WebKit memory through a whole match, end game and results screen included (440x956 at 3x, music on where the build has it).
# Software WebKit draws about 2 frames a second here, which runs the game at about a tenth of real speed, so from 30 s extra game
# updates run between frames (adaptive, about 2 game seconds per real second) while the page keeps drawing. A knocked-out player
# spectates, so a Battle Royale plays to its end.
# Run from the folder that sync.sh fills (the page served at $BASE, default http://localhost:8765/), with wkmem.js next to it.
# usage: MODE=royale|classic DUR=<s> [PAGE=other.html START='save.mode="classic";startGame()'] ./wkff.sh   (appends to wkff.out)
cd "$(dirname "$0")"; BASE=${BASE:-http://localhost:8765/}
export M=${MODE:-royale} DUR=${DUR:-450} START=${START:-}; OUT=${OUT:-wkff.out}; PAGE=${PAGE:-index.html}
ACT=$(node -e '
const M=process.env.M,DUR=+process.env.DUR,START=process.env.START||`playMP("${M}")`;
const R=`state+" T "+(Z.on?Z.T|0:"tl"+(timeLeft|0))+" left "+(Z.on?brLeft():heads.length)+" zone "+Z.st+" biggest "+Math.max(...heads.filter(h=>!h.out).map(h=>h.rs)).toFixed(1)+" broken "+objs.filter(o=>!o.alive).length+"/"+objs.length+" ff "+(window.FF?FF.n+"x"+FF.k:"-")+" music "+(typeof AUD!=="undefined"&&AUD.mus?AUD.mus.n:"-")`;
const FF=`window.FF={n:0,k:6};setInterval(()=>{if(state!=="play"||paused)return;const t0=performance.now();for(let i=0;i<FF.k;i++){T+=1/60;update(1/60,T);FF.n++;if(state!=="play")break}const ms=performance.now()-t0;FF.k=Math.max(1,Math.min(10,ms>35?FF.k-1:ms<20?FF.k+1:FF.k))},50);"ff on"`;
const A=[[24,`save.tut=1;save.cbt=1;for(const id of["lvup","unlock"])$(id).classList.add("hide");save.pend=[];save.pendMaps=[];${START};state`],[30,FF]];
for(let t=60;t<=DUR-10;t+=30)A.push([t,R]);console.log(JSON.stringify(A))')
PER='if(state==="play"){if(Z.on&&player.out&&!SPEC)brSpectate();const a=(performance.now()/1700)%6.283;joy.on=true;joy.dx=Math.cos(a)*40;joy.dy=Math.sin(a)*40}'
o=$(TAP=10 ACT="$ACT" PER="$PER" PERT=26 timeout $((DUR+90)) node wkmem.js $BASE$PAGE $DUR 2>&1)
echo "== $PAGE $M fast-forward" >> $OUT
echo "$o" | grep -E "act@|tap|crash|chang|HWM|PEAK|ERR|EXC" | grep -v "cg move\|cg read" >> $OUT
echo "$o" | grep -E "^[0-9.]+s web" | awk 'NR%5==1' | cut -c1-120 >> $OUT
echo DONE >> $OUT
