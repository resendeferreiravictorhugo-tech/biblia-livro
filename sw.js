const APP='biblia-livro-v1',TXT='biblia-texto-v1';
const ASSETS=['.','index.html','page-flip.browser.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==APP&&k!==TXT).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.hostname==='bible-api.com'){ // capítulos lidos ficam guardados p/ ler offline
    e.respondWith(caches.open(TXT).then(async c=>{
      const hit=await c.match(e.request); if(hit)return hit;
      const r=await fetch(e.request); if(r.ok)c.put(e.request,r.clone()); return r;
    })); return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));
});
