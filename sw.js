// 讓手機版沒網路也打得開。只管長輩用、家人用這兩頁，不碰其他網頁。
const CACHE = 'voicelife-phone', MINE = ['elder.html', 'family.html', 'elder.webmanifest', 'family.webmanifest', 'icon-elder-192.png', 'icon-family-192.png', 'icon-elder-512.png', 'icon-family-512.png'];
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), n = u.pathname.split('/').pop();
  if (e.request.method !== 'GET' || u.origin !== location.origin || MINE.indexOf(n) < 0) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(n, c))); } return r; }).catch(() => caches.open(CACHE).then(x => x.match(n)).then(m => m || Response.error())));
});
self.addEventListener('notificationclick', e => {
  const page = (e.notification.data || {}).page || 'elder.html';
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { const c = cs.filter(x => x.url.indexOf(page) >= 0)[0]; return c ? c.focus() : self.clients.openWindow(page); }));
});
