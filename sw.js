// Bíblia Livro offline: aplicativo + texto completo (biblia.json)
// ficam guardados no aparelho; depois de baixar/instalar, roda sem internet.
const APP='biblia-livro-v3';
const ASSETS=['.','index.html','page-flip.browser.js','biblia.json','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==APP).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    if(hit)return hit;
    return fetch(e.request).then(r=>{
      if(r.ok&&new URL(e.request.url).origin===self.location.origin){
        const copia=r.clone();
        caches.open(APP).then(c=>c.put(e.request,copia));
      }
      return r;
    }).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error());
  }));
});
