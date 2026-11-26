/* Casa da Impressora - avisos de OS (notificações push). Não guarda páginas em cache. */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){ /* passa direto para a rede */ });

self.addEventListener('push', function(event){
  var d = {};
  try { d = event.data ? event.data.json() : {}; } catch(e) { d = { title: 'Casa da Impressora', body: event.data ? event.data.text() : '' }; }
  event.waitUntil(self.registration.showNotification(d.title || 'Casa da Impressora', {
    body: d.body || '',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: d.tag || undefined,
    renotify: !!d.tag,
    data: { url: d.url || './app.html' }
  }));
});

self.addEventListener('notificationclick', function(event){
  event.notification.close();
  var alvo = new URL((event.notification.data && event.notification.data.url) || './app.html', self.registration.scope).href;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(lista){
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].url.split('#')[0] === alvo.split('#')[0] && 'focus' in lista[i]) return lista[i].focus();
    }
    return self.clients.openWindow(alvo);
  }));
});
