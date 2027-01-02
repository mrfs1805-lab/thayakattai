// keeps the game on the phone so that it opens without internet
const C='tk-2',LIBS=['app','auth','database','app-check'].map(n=>`https://www.gstatic.com/firebasejs/10.12.2/firebase-${n}-compat.js`);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./',...LIBS])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,page=r.mode==='navigate',lib=LIBS.includes(r.url);
  if(r.method!=='GET'||(!page&&!lib))return;
  const save=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(page?'./':r,y))}return x};
  e.respondWith(lib?caches.match(r).then(h=>h||fetch(r).then(save)):fetch(r).then(save).catch(()=>caches.match('./')));
});
