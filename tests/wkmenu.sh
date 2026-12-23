#!/bin/bash
# WebKit memory through the menus and into a match, 440x956 at 3x: the Locker with ten characters one after the other, the Shop with a
# spin of each of its three wheels, then a Solo round. Run from the folder that sync.sh fills, with wkmem.js next to it (as wkff.sh).
# usage: DUR=<s> ./wkmenu.sh   (appends to wkmenu.out; the page served at BASE, default the local site)
cd "$(dirname "$0")"
BASE=${BASE:-http://localhost:8765/}; PAGE=${PAGE:-index.html}; export DUR=${DUR:-230}; OUT=${OUT:-wkmenu.out}
ACT=$(node -e '
const DUR=+process.env.DUR;
const R=`state+" | locker "+!$("locker").classList.contains("hide")+" shop "+!$("shop").classList.contains("hide")+" spin "+(WX.on?WX.ph:"-")+" reveal "+RV.on+" | owned "+CHARS.filter(c=>cosOwn("char",c.id)).length+" coins "+save.coins+" | textures "+renderer.info.memory.textures+" geometries "+renderer.info.memory.geometries+" canvases "+document.querySelectorAll("canvas").length`;
const SKIP=`(()=>{for(let i=0;i<40&&WX.on;i++){if(RV.on)rvNext();else{whHurry();whRun(.05)}}return "skipped "+WX.on+" "+RV.on})()`;
const NEXT=`(()=>{const L=CHARS.map(c=>c.id).filter(i=>cosOwn("char",i)),i=(window.__ci=(window.__ci|0)+2);lkPick("char",L[i%L.length]);return L[i%L.length]})()`;
const A=[[22,`save.tut=1;save.cbt=1;for(const id of["lvup","unlock"])$(id).classList.add("hide");save.pend=[];save.pendMaps=[];save.rv=[];save.coins=90000;for(const c of CHARS)if(!cosOwn("char",c.id)&&rarOf("char",c.id)<3)save[pgList.char].push(c.id);"ready"`],
  [26,R],[28,`document.querySelector(".dock [data-open=locker]").click();"locker"`]];
for(let i=0;i<10;i++)A.push([34+i*5,NEXT]);
A.push([86,R],[88,`document.querySelector("#locker .gback").click();document.querySelector(".dock [data-open=shop]").click();"shop"`],[100,R]);
["d","s","e"].forEach((k,i)=>A.push([104+i*18,`whSpin("${k}");"spin ${k} "+WX.on`],[112+i*18,R],[114+i*18,SKIP],[118+i*18,SKIP]));
A.push([160,R],[162,`document.querySelector("#shop .gback").click();"back"`],[170,R],[172,`save.map="city";playSolo();state`],[190,R],[DUR-8,R]);console.log(JSON.stringify(A))')
o=$(TAP=10 ACT="$ACT" timeout $((DUR+90)) node wkmem.js $BASE$PAGE $DUR 2>&1)
echo "== $PAGE menus, wheels, solo" >> $OUT
echo "$o" | grep -E "act@|tap|crash|chang|HWM|PEAK|ERR|EXC" | grep -v "cg move\|cg read" >> $OUT
echo "$o" | grep -E "^[0-9.]+s web" | awk 'NR%5==1' | cut -c1-120 >> $OUT
echo DONE >> $OUT
