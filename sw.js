/* Head Smash without internet. This small program sits between the game and the network. It only hands out what the game itself has put on the phone (the part
   "play offline" in index.html fills the store):
   - the page: always from the server when there is one, so an update arrives at once; the saved page when there is no connection, or none that answers in time;
   - files with a version in their address: the saved copy, else the server;
   - everything else (party server, update check, the test copy next to the live game) is left alone.
   The live game and the test copy each have their own one, with their own store. */
const SCOPE=self.registration.scope,STORE='headsmash-files:'+new URL(SCOPE).pathname,PAGE=SCOPE+'?saved-page';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const saved=async u=>{try{if(await caches.has(STORE))return await(await caches.open(STORE)).match(u,{ignoreVary:true})}catch(e){}};
async function page(q){const old=await saved(PAGE);if(!old)return fetch(q);
  return new Promise(ok=>{const t=setTimeout(()=>ok(old),/[?&]v=\d/.test(q.url)?12000:5000);   // ?v=: the game asks for its new version
    fetch(q.url,{cache:'no-cache'}).then(r=>{clearTimeout(t);ok(r.status>=500?old:r)},()=>{clearTimeout(t);ok(old)})})}
// asked for past the store (a saved file that would not unpack): from the server, and the saved copy is replaced
async function fresh(q){try{const r=await fetch(q);if(r.ok&&await saved(q.url)){const c=await caches.open(STORE);await c.put(q.url,r.clone())}return r}catch(e){const r=await saved(q.url);if(r)return r;throw e}}
self.addEventListener('fetch',e=>{const q=e.request,u=q.url;if(q.method!=='GET')return;
  if(q.mode==='navigate'){const p=u.split(/[?#]/)[0];if(p===SCOPE||p===SCOPE+'index.html')e.respondWith(page(q));return}
  if(q.cache==='no-store'||q.headers.has('range'))return;
  if(!u.startsWith(SCOPE)||u.startsWith(SCOPE+'test/'))return;
  e.respondWith(q.cache==='reload'?fresh(q):saved(u).then(r=>r||fetch(q)))});
