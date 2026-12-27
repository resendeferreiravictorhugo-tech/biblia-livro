// Bíblia Livro offline v4.
// - index.html: network-first (sempre pega a versão nova; cache só sem internet)
// - livro-XX.json?v=4: cache-first (dados versionados, um livro por arquivo)
// - demais arquivos do app: stale-while-revalidate
// Na ativação apaga TODOS os caches antigos (v1/v2/v3) para nunca servir
// versão mista, e assume o controle na hora (skipWaiting + clients.claim).
const APP = 'biblia-livro-v4';
const SHELL = ['.', 'index.html', 'page-flip.browser.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const LIVROS = Array.from({length: 66}, (_, i) => 'livro-' + String(i).padStart(2, '0') + '.json?v=4');

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(APP);
    // Um por um, sem derrubar a instalação se algum falhar.
    await Promise.allSettled([...SHELL, ...LIVROS].map(u => c.add(u)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.filter(k => k !== APP).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  const ehPagina = e.request.mode === 'navigate' || /\/index\.html$/.test(url.pathname) || url.pathname.endsWith('/');
  const ehLivro = /\/livro-\d\d\.json$/.test(url.pathname);

  if (ehPagina) {
    // Network-first: versão nova sempre que houver internet.
    e.respondWith((async () => {
      try {
        const r = await fetch(e.request);
        if (r.ok) { const c = await caches.open(APP); c.put('index.html', r.clone()); }
        return r;
      } catch (err) {
        return (await caches.match('index.html')) || Response.error();
      }
    })());
    return;
  }

  if (ehLivro) {
    // Cache-first nos dados versionados; se não tiver, busca e guarda.
    e.respondWith((async () => {
      const hit = await caches.match(e.request, {ignoreSearch: true});
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) { const c = await caches.open(APP); c.put(e.request, r.clone()); }
      return r;
    })());
    return;
  }

  // Restante do app: cache primeiro, atualiza por trás.
  e.respondWith((async () => {
    const hit = await caches.match(e.request, {ignoreSearch: true});
    const rede = fetch(e.request).then(async r => {
      if (r.ok) { const c = await caches.open(APP); c.put(e.request, r.clone()); }
      return r;
    }).catch(() => hit);
    return hit || rede;
  })());
});
