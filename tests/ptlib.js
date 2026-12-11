// shared helpers for the party tests: two (or more) browsers on the local test site and the local party server
const {chromium}=require('playwright');
const URL='http://localhost:8765/index.html?party=ws://localhost:8787/party';
const ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
async function browser(){return chromium.launch({args:ARGS})}
// a player: name, skin and level, on a phone-sized screen unless vp says otherwise
async function player(b,o){o=Object.assign({name:'Player',skin:'robot',xp:2000,vp:{width:390,height:844},mobile:true,extra:{}},o);
  const ctx=await b.newContext({viewport:o.vp,deviceScaleFactor:1,hasTouch:o.mobile,isMobile:o.mobile});
  await ctx.addInitScript(o=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();localStorage.setItem('headsmash-reset','2');
    localStorage.setItem('headsmash-profiles',JSON.stringify({cur:'a',list:[{id:'a',n:o.name,c:0,k:'headsmash-save'}]}));
    localStorage.setItem('headsmash-save',JSON.stringify(Object.assign({v:3,coins:500,xp:o.xp,tut:1,owned:['robot','classic','robot~gold','ninja','ninja~gold','pumpkin','alien'],skin:o.skin,fx:'classic',map:'city',mode:'classic',abil:['shield','jump']},o.extra)))},o);
  const p=await ctx.newPage();const errs=[];
  p.on('pageerror',e=>errs.push('PE '+String(e.stack||e).slice(0,500)));p.on('console',m=>{if(m.type()==='error'&&!/favicon|net::ERR/.test(m.text()))errs.push(m.text().slice(0,300))});
  await p.goto(o.url||URL,{waitUntil:'commit',timeout:300000});
  await p.waitForFunction(()=>window.__ev&&__ev('objs.length>0&&figLobbyOk()&&figLoAll()&&introGone'),null,{timeout:240000,polling:500});
  const E=s=>p.evaluate(s=>__ev(s),s);
  await E("for(const id of['lvup','unlock','tutDone'])if($(id))$(id).classList.add('hide');save.fresh=false;save.pend=[];save.pendMaps=[];0");
  return {p,E,errs,ctx,name:o.name}}
const vis=(P,id)=>P.E(`!$('${id}').classList.contains('hide')`);
async function waitE(P,expr,ms,label){const t0=Date.now();while(Date.now()-t0<(ms||20000)){if(await P.E(expr))return true;await P.p.waitForTimeout(150)}throw new Error('timeout: '+(label||expr))}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
module.exports={browser,player,vis,waitE,sleep,URL};
