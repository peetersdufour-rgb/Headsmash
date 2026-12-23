// the home screen's layout on small and large iPhones: no scrolling, nothing overlapping, text big enough
const {browser,player,vis,sleep}=require('./ptlib');
(async()=>{const b=await browser();let fails=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fails++};const errs=[];
const SAVE={v:4,coins:1936,xp:3300,lvClaim:8,wp:45210,maps:['city'],bestW:{city:9800},cbt:1,tut:1};
try{
  // ---- layout at four sizes: no scroll, no overlap between the main parts, text big enough ----
  for(const [w,h] of [[375,548],[390,664],[390,844],[430,752]]){const P=await player(b,{name:'NoahPD',vp:{width:w,height:h},extra:SAVE});await sleep(1200);
    const L=JSON.parse(await P.E(`(()=>{const R=id=>{const e=typeof id==='string'?$(id):id;const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height}};
      const ids=['profBtn','coinBtn','gearBtn','lvPanel','wjPanel','misBtn','achBtn','rwBtn','evBtn','skPrev','skNext','lsl0','heroName','lsl1','play','mpBtn'],o={};for(const k of ids)o[k]=R(k);
      o.logo=R(document.querySelector('#start .logo'));o.row4=R(document.querySelector('#start .row4'));o.app=R('app');const st=$('start');o.sc=[st.scrollHeight,st.clientHeight];
      o.fonts=[...document.querySelectorAll('#start .hpt,#start .lxp,#start .stile small,#start .row4 .gb,#play .pt small,#mpBtn .pt small,#wjNx small,#lvRw small')].map(e=>parseFloat(getComputedStyle(e).fontSize));
      o.clip=[...document.querySelectorAll('#start .hpt')].map(e=>e.scrollWidth>e.clientWidth+1);return JSON.stringify(o)})()`));
    ok(L.sc[0]<=L.sc[1]+1,`${w}x${h}: the home screen fits without scrolling (${L.sc[0]} / ${L.sc[1]})`);
    const hit=(a,c)=>a.l<c.r-1&&c.l<a.r-1&&a.t<c.b-1&&c.t<a.b-1;
    const pairs=[['achBtn','lsl0'],['evBtn','lsl1'],['achBtn','heroName'],['evBtn','heroName'],['lvPanel','wjPanel'],['play','mpBtn'],['mpBtn','row4'],['lvPanel','misBtn'],['wjPanel','rwBtn'],['logo','lvPanel'],['profBtn','coinBtn'],['coinBtn','gearBtn'],['skPrev','misBtn'],['skNext','rwBtn']];
    const bad=pairs.filter(([a,c])=>hit(L[a],L[c]));ok(!bad.length,`${w}x${h}: nothing overlaps${bad.length?' ('+bad.map(x=>x.join('/')).join(', ')+')':''}`);
    const out=Object.entries(L).filter(([k,r])=>r&&r.l!==undefined&&k!=='app'&&(r.l<L.app.l-1||r.r>L.app.r+1||r.b>L.app.b+1));ok(!out.length,`${w}x${h}: everything inside the game area${out.length?' ('+out.map(x=>x[0]).join(',')+')':''}`);
    ok(Math.min(...L.fonts)>=9.5,`${w}x${h}: smallest text ${Math.min(...L.fonts)}px`);ok(!L.clip.some(Boolean),`${w}x${h}: both panel titles fit (${L.clip})`);
    await P.p.screenshot({path:`shots/home_${w}x${h}.png`});errs.push(...P.errs);await P.ctx.close()}

}catch(e){ok(false,'crashed: '+(e.stack||e))}
console.log(fails?fails+' FAILED':'ALL PASS');console.log(errs.length?errs:'no errors');await b.close();process.exit(0)})();
