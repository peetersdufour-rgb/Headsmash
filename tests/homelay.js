// the home screen's layout on small and large phones: no scrolling, nothing overlapping, text big enough, plenty of room for the character
// (every other screen and many more shapes: fittest.js)
const {browser,player,sleep}=require('./ptlib');
(async()=>{const b=await browser();let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};const errs=[];
const SAVE={v:6,coins:131936,xp:3300,lvClaim:8,wbar:{city:21000},maps:['city'],bestW:{city:9800},cbt:1,tut:1};
try{
  // one page, resized: a browser whose bars come and go, or a phone that is turned, does the same
  const P=await player(b,{name:'NoahPD',vp:{width:390,height:844},extra:SAVE});await sleep(800);await P.E("if(RV.on)rvClose();0");
  for(const [w,h] of [[390,844],[320,508],[375,548],[390,664],[360,640],[430,752],[412,915],[280,653],[768,954]]){await P.p.setViewportSize({width:w,height:h});await sleep(900);
    const L=JSON.parse(await P.E(`(()=>{const R=id=>{const e=typeof id==='string'?$(id):id;const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height}};
      const ids=['profBtn','coinBtn','gearBtn','lvPanel','lsl0','heroName','lsl1','play','mpBtn'],o={};for(const k of ids)o[k]=R(k);
      o.logo=R(document.querySelector('#start .logo'));o.dock=R(document.querySelector('#start .dock'));o.stage=R('lobStage');o.app=R('app');const st=$('start');o.sc=[st.scrollHeight,st.clientHeight];
      o.fonts=[...document.querySelectorAll('#start .dkb,#lvXp,#profTt,#wjWn,#wjWp')].map(e=>parseFloat(getComputedStyle(e).fontSize));o.ui=UI;
      o.clip=[...document.querySelectorAll('#coinBtn .cv,#heroNm,#play b,#mpBtn b,#wjWn')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').map(e=>e.id||e.textContent);
      const cv=document.querySelector('#coinBtn .cv').getBoundingClientRect(),pl=document.querySelector('#coinBtn .plus').getBoundingClientRect();o.cv=pl.left-cv.right;return JSON.stringify(o)})()`));const n=`${w}x${h}: `;
    ok(L.sc[0]<=L.sc[1]+1,n+`fits without scrolling (${L.sc[0]} / ${L.sc[1]})`);
    const hit=(a,c)=>a.l<c.r-1&&c.l<a.r-1&&a.t<c.b-1&&c.t<a.b-1,K=['profBtn','coinBtn','gearBtn','lvPanel','logo','lsl0','heroName','lsl1','play','mpBtn','dock'],bad=[];
    for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++)if(hit(L[K[i]],L[K[j]]))bad.push(K[i]+'/'+K[j]);ok(!bad.length,n+'nothing overlaps'+(bad.length?' ('+bad.join(', ')+')':''));
    const out=K.filter(k=>L[k].l<L.app.l-1||L[k].r>L.app.r+1||L[k].b>L.app.b+1||L[k].t<L.app.t-1);ok(!out.length,n+'everything inside the game area'+(out.length?' ('+out.join(',')+')':''));
    ok(Math.min(...L.fonts)>=(w<300?8:8.4)&&!L.clip.length&&L.cv>=-1,n+`smallest text ${Math.min(...L.fonts).toFixed(1)} px, nothing cut off${L.clip.length?' ('+L.clip.join()+')':''}`);
    const free=(L.lsl0.t-L.lvPanel.b)/(L.app.b-L.app.t);ok(free>=(h/w<1.55?.3:.36),n+`${Math.round(free*100)}% of the height belongs to the character and the logo`)}
  errs.push(...P.errs);await P.ctx.close();
}catch(e){ok(false,'crashed: '+(e.stack||e))}
console.log(fails?fails+' FAILED':'ALL PASS');console.log(errs.length?errs:'no errors');await b.close();process.exit(0)})();
