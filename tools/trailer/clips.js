/* The trailer's gameplay clips: play.js films them, edit.py puts them together. Every clip is a moment of a real match: the match is played by the
   player script from its first second, always the same way for the same seed, and filmed from the second given. Most clips show the screen as it is
   on a phone; the ones with a cam are the same moments seen by a second camera, like a replay (cam and prep run inside the game).
   from: match second of the first picture; len: seconds of film; speed: [film second, how fast the match runs], eased from one to the next. */
const AV=[[112,0,100],[112,0,-215],[112,0,60]];   // up and down the main avenue once the player is big
const S12={mode:'solo',seed:12,plan:AV},S13={mode:'solo',seed:13},R21={mode:'royale',seed:21,skin:'ninja~neon'};
// a smash that lands lead seconds after the cut
const hit=(m,t,len,lead=.2,after=.8)=>Object.assign({from:+(t-lead).toFixed(3),len,speed:[[0,1],[lead+.03,1],[lead+.09,after]]},m);
// one unbroken stretch of a match in which the hits land on the beat: slow at every hit, fast-forward in between.
// hits: the match seconds of the hits; at: the film seconds they land on; v: the speed at a hit
const ramp=(m,hits,at,v,end)=>{const sp=[[0,v]],a=.13,b=.03,r=.1;for(let i=0;i<hits.length-1;i++){const D=at[i+1]-at[i],M=hits[i+1]-hits[i],q=Math.max(v,(M-v*(a+b+r))/(D-a-b-r)),t=at[i];sp.push([t+a,v],[t+a+r,q],[t+D-b-r,q],[t+D-b,v])}
  const l=at[at.length-1];sp.push([l+a,v],[l+a+.12,v*.5],[l+end,v*.5]);return Object.assign({from:+(hits[0]-at[0]*v).toFixed(3),len:+(l+end).toFixed(3),speed:sp.map(p=>[+p[0].toFixed(4),+p[1].toFixed(3)])},m)};
module.exports={
 // the hook (second camera): the giant comes down the avenue and slams his head at us
 hook:Object.assign({from:151.44,len:1.55,speed:[[0,1.08],[.5,1.08],[.58,.4],[.74,.2],[1.55,.2]],prep:()=>{clrNear(3,40,13,0);return 0},
   cam:(t,P)=>{const h=t-.5,s=shk(h,1.5,6),w=t*52;return {p:[3+Math.sin(w)*s,4.5+Math.sin(w*1.31+1)*s*.7,P.z+50-t*3.4],l:[P.x+Math.sin(w*1.13+2)*s*.5,17,P.z],fov:64-shk(h,9,5),roll:.02+Math.sin(w*.9)*s*.012,sh:[P.x,P.z+12,60]}}},S12),
 // the first seconds of the same match, seen from the street (second camera)
 tiny:Object.assign({from:.79,len:1.12,speed:[[0,1]],prep:()=>{for(let i=0;i<3;i++)clrOne('Lidded recycling bin',player.x,player.z);return 0},
   cam:(t,P)=>({p:[P.x+.9,.75,P.z+3.6-t*.25],l:[P.x-.1,1.2,P.z-1],fov:58,near:.05,sh:[P.x,P.z,16]})},S12),
 // from here on the phone's screen. One smash per beat, each time bigger: a mailbox, a traffic light, buses, houses
 l0:hit(S12,2.20,.55),l1:hit(S12,7.60,.55),l2:hit(S12,36.53,.55),l3:hit(S12,38.22,.55),
 // a shopping street in one go, then three shops at once and the Ferris wheel
 r1:ramp(S12,[48.65,50.00,50.92,52.32,53.47],[.2,.7,1.2,1.7,2.2],.75,.35),l6:hit(S12,79.18,.55),l7:hit(S12,82.65,.55),
 // the skyscrapers in one go, four towers at once in slow motion, the same smash from the street (second camera), four more
 r3:ramp(S13,[121.85,122.87,123.80,124.67],[.2,.7,1.2,1.7],.75,.35),
 d1:Object.assign({from:130.47,len:1.5,speed:[[0,1],[.23,1],[.3,.34],[1.1,.34],[1.5,.6]]},S13),
 d2:Object.assign({from:130.62,len:1.12,speed:[[0,1],[.1,1],[.2,.5],[.6,.36],[1.12,.36]],prep:()=>{clrNear(player.x+4,player.z-40,7,0);return 0},
   cam:(t,P)=>{if(!FILM.q)FILM.q=[P.x,P.z];const u=t/1.3,s=shk(t-.06,1.3,6),w=t*52;return {p:[FILM.q[0]+5-2*u+Math.sin(w)*s,3+.5*u+Math.sin(w*1.31+1)*s*.7,FILM.q[1]-42+8*u],l:[P.x,16,P.z],fov:72-shk(t-.06,7,5),roll:.03+Math.sin(w*.9)*s*.012,sh:[P.x,P.z,60]}}},S13),
 d3:Object.assign({from:132.98,len:1.05,speed:[[0,1],[.23,1],[.3,.45],[.8,.45],[1.05,.7]]},S13),
 // Battle Royale: three rivals, the last one, the winner
 b1:hit(R21,84.50,.55),b2:hit(R21,160.47,.55),b3:hit(R21,184.60,.76),
 b4:Object.assign({from:323.298,len:1.42,speed:[[0,.9],[.5,.9],[.58,.38],[1.1,.38],[1.42,.9]]},R21),
 b5:Object.assign({from:326.42,len:1.22,speed:[[0,1],[.9,1],[1.1,.5],[1.22,.4]]},R21)
};
