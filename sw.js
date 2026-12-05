// Shows turn and invite alerts, and opens the game when one is tapped.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch {}
  e.waitUntil(self.registration.showNotification(d.title || 'Word Ladder', {
    body: d.body || "It's your move.", tag: d.tag, renotify: true, icon: 'icon-192.png', badge: 'icon-192.png', data: {url: d.url || './'}
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = e.notification.data && e.notification.data.url || './';
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(cs => {
    const c = cs[0];
    if (c) return c.focus().then(w => w && w.navigate ? w.navigate(url) : w).catch(() => self.clients.openWindow(url));
    return self.clients.openWindow(url);
  }));
});
