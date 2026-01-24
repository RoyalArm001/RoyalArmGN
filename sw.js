/* sw.js — Tohmatsar PWA (offline-first, cache-first) */
const CACHE = "tohmatsar-v9_7_10-pwa1";
const CORE = [
  "./",
  "./index.html",
  "./mobile.html",
  "./mobile-contact.html",
  "./mobile-about.html",
  "./mobile-help.html",
  "./mobile-author.html",
  "./mobile-stats.html",
  "./gate.html",
  "./backup.html",
  "./manifest.webmanifest",
  "./img/icons/icon-192.png",
  "./img/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => (k === CACHE ? null : caches.delete(k))))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // only handle same-origin
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        // cache successful basic responses
        if (res && res.status === 200 && (res.type === "basic" || res.type === "cors")) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(()=>{});
        }
        return res;
      }).catch(() => {
        // Offline fallback MUST return a Response.
        // If this is a navigation, serve cached index.
        if (req.mode === "navigate") {
          return caches.match("./index.html").then((r) => r || new Response("Offline", { status: 503 }));
        }
        // For assets / API-like GETs: return a small 503 response instead of null,
        // otherwise respondWith throws: "Failed to convert value to 'Response'".
        return new Response("", {
          status: 503,
          statusText: "Offline",
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      });
    })
  );
});
