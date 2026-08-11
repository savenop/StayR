const CACHE_NAME = 'devnotion-v2';
const ASSETS_TO_CACHE = [
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

// Install: cache core app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

// Activate: clear old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => key !== CACHE_NAME && caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

// Fetch: network-first for same-origin, skip external CDN requests
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        })
      )
  );
});

// ---- Scheduled Notifications via message from main thread ----
const scheduledTimers = [];

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SCHEDULE_NOTIFICATIONS') {
    const { times, unitName } = event.data;

    // Clear any previously scheduled timers
    scheduledTimers.forEach(clearTimeout);
    scheduledTimers.length = 0;

    const messages = [
      `📚 Time to study! Working on: ${unitName}`,
      `🧠 Don't forget your learning goal today — ${unitName}`,
      `💡 Quick check-in: how's ${unitName} going?`,
      `🔥 Keep the streak going! Continue: ${unitName}`,
      `⚡ Just a few topics left — ${unitName}`,
    ];

    times.forEach((fireAtMs) => {
      const delay = fireAtMs - Date.now();
      if (delay > 0) {
        const timerId = setTimeout(() => {
          const msg = messages[Math.floor(Math.random() * messages.length)];
          self.registration.showNotification('DevNotion', {
            body: msg,
            icon: './icon-192.png',
            badge: './icon-192.png',
            tag: 'devnotion-reminder',
            renotify: true,
            silent: false,
            data: { url: self.registration.scope }
          });
        }, delay);
        scheduledTimers.push(timerId);
      }
    });
  }
});

// Notification click — open or focus the app
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url && 'focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./index.html');
    })
  );
});
