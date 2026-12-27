// Bíblia Livro v5 — service worker AUTO-DESTRUTIVO.
// Versões antigas (v1–v4) ficaram presas no aparelho servindo cache misto
// (tela verde/erro mesmo após republicar). Este SW não guarda nada:
// ao ativar, apaga TODOS os caches, se desregistra e recarrega as
// páginas abertas uma vez, para o aparelho pegar o app novo direto da rede.
// O offline agora é feito pelo próprio app (IndexedDB), sem SW no meio.
self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    try {
      const ks = await caches.keys();
      await Promise.all(ks.map(k => caches.delete(k)));
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    const clients = await self.clients.matchAll({ type: 'window' });
    for (const client of clients) {
      try { client.navigate(client.url); } catch (err) {}
    }
  })());
});

// Sem handler de fetch: toda requisição vai direto para a rede.
