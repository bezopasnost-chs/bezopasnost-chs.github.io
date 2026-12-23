// Офлайн-кэш портала «Безопасность в ЧС».
// Версию менять при каждом обновлении index.html — это обновит кэш у всех.
const VERSION = 'v28';
const CACHE = 'bezopasnost-chs-' + VERSION;

// GitHub Pages отдаёт страницу и как ./, и как ./index.html — это два разных
// ключа кэша, поэтому кэшируем оба адреса
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // cache:'reload' — мимо HTTP-кэша браузера, иначе install может
      // забрать протухшую копию страницы
      Promise.all(ASSETS.map((url) =>
        fetch(url, { cache: 'reload' }).then((resp) => {
          if (resp.ok) return cache.put(url, resp);
        })
      ))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  // внешние запросы (погода Open-Meteo) сервис-воркер не перехватывает
  if (!event.request.url.startsWith(self.location.origin)) return;
  // alerts.js — оповещения об опасности: всегда из сети, кэш только как
  // запасная копия на случай офлайна
  if (event.request.url.endsWith('/alerts.js')) {
    event.respondWith(
      fetch(event.request, { cache: 'reload' })
        .then((resp) => {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put(event.request, copy));
          return resp;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) =>
      cached || fetch(event.request).then((resp) => {
        const copy = resp.clone();
        caches.open(CACHE).then((c) => c.put(event.request, copy));
        return resp;
      }).catch(() => caches.match('./index.html'))
    )
  );
});
