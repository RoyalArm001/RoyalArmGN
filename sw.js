/* sw.js — Tohmatsar PWA (Cloudflare Pages safe)
   Key fixes:
   - Bump CACHE VERSION on every release (otherwise old cached HTML/JS keeps breaking updates)
   - Navigation (HTML) = network-first, with cache fallback
   - Assets = cache-first
*/
const VERSION = "v10_0_1"; // <<< change this on every deploy/update
const STATIC_CACHE = `tohmatsar-static-${VERSION}`;
const HTML_CACHE   = `tohmatsar-html-${VERSION}`;

// Pre-cache only the essentials (avoid caching every JS/CSS forever)
const CORE = [
  "/",                // allow start_url
  "/index.html",
  "/gate.html",
  "/mobile.html",
  "/backup.html",
  "/manifest.webmanifest",
  "/img/icons/icon-192.png",
  "/img/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(STATIC_CACHE);
      await cache.addAll(CORE);
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => ![STATIC_CACHE, HTML_CACHE].includes(k))
          .map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const accept = req.headers.get("accept") || "";
  const isHTML = req.mode === "navigate" || accept.includes("text/html");

  // 1) HTML pages: NETWORK FIRST (prevents "stuck on old version")
  if (isHTML) {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req, { cache: "no-store" });
          const cache = await caches.open(HTML_CACHE);
          cache.put(req, fresh.clone());
          return fresh;
        } catch (e) {
          const cached = await caches.match(req);
          return (
            cached ||
            (await caches.match("/index.html")) ||
            new Response("Offline", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } })
          );
        }
      })()
    );
    return;
  }

  // 2) Static assets: CACHE FIRST
  event.respondWith(
    (async () => {
      const cached = await caches.match(req);
      if (cached) return cached;

      try {
        const fresh = await fetch(req);
        if (fresh && fresh.status === 200) {
          const cache = await caches.open(STATIC_CACHE);
          cache.put(req, fresh.clone());
        }
        return fresh;
      } catch (e) {
        return new Response("", { status: 503, statusText: "Offline" });
      }
    })()
  );
});
self.addEventListener('fetch', (event) => {
  const req = event.request;

  // Network-first for document navigations (prevents /mobile.html being served as cached /index.html)
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(CACHE_NAME);
        cache.put(req, fresh.clone());
        return fresh;
      } catch (e) {
        const cached = await caches.match(req);
        if (cached) return cached;
        // Fallbacks
        const url = new URL(req.url);
        if (url.pathname.endsWith('/mobile.html')) {
          return (await caches.match('/mobile.html')) || (await caches.match('/index.html'));
        }
        return (await caches.match('/index.html')) || Response.error();
      }
    })());
    return;
  }

  // Static assets: cache-first
  event.respondWith(
    caches.match(req).then((cachedResponse) => cachedResponse || fetch(req))
  );
});
