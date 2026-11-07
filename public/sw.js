/* Nexvar Math Academy service worker (Stage 1 PWA).
   Conservative by design:
   - API calls are NEVER intercepted (progress, tutor, billing stay live).
   - Page navigations are network-first, falling back to /offline.
   - Static assets (/_next/static, icons, fonts) are cache-first. */
var CACHE = "nma-pwa-v1";
var PRECACHE = ["/offline", "/icons/icon.svg", "/icons/icon-maskable.svg"];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(function (cache) {
        return cache.addAll(PRECACHE);
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys.map(function (key) {
            return key === CACHE ? Promise.resolve() : caches.delete(key);
          })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Clerk/Stripe/etc. untouched
  if (url.pathname.indexOf("/api/") === 0) return; // never cache API traffic

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(function () {
        return caches.match("/offline");
      })
    );
    return;
  }

  var isStatic =
    url.pathname.indexOf("/_next/static/") === 0 ||
    url.pathname.indexOf("/icons/") === 0 ||
    /\.(?:css|js|woff2?|png|jpg|jpeg|svg|ico)$/.test(url.pathname);
  if (isStatic) {
    event.respondWith(
      caches.match(request).then(function (hit) {
        if (hit) return hit;
        return fetch(request).then(function (response) {
          if (response && response.status === 200) {
            var copy = response.clone();
            caches.open(CACHE).then(function (cache) {
              cache.put(request, copy);
            });
          }
          return response;
        });
      })
    );
  }
});
