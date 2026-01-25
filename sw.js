const VERSION = "v10_0_9";           // ամեն deploy-ին փոխիր
const STATIC_CACHE = `ft_static_${VERSION}`;
const HTML_CACHE = `ft_html_${VERSION}`;

// Մի՛ cache արա /gate կամ /mobile route-երը (redirect կարող են տալ)
// Cache արա միայն իրական ֆայլերը (.html) ու assets-ը
const PRECACHE = [
  "/",
  "/index.html",
  "/gate.html",
  "/mobile.html",         // եթե չունես՝ հանիր
  "/assets/css/base.css",
  "/assets/css/ui.css",
  "/assets/css/gate.css",
  "/assets/js/core/app.boot.js",
];

// ✅ Safe precache՝ չի պայթի, եթե 1 ֆայլ fail լինի
async function safePrecache() {
  const cache = await caches.open(STATIC_CACHE);

  for (const url of PRECACHE) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (res && res.ok) await cache.put(url, res.clone());
    } catch (e) {
      // ignore single-file failures
    }
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(safePrecache());
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => ![STATIC_CACHE, HTML_CACHE].includes(k)).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// HTML -> network-first, մնացածը -> cache-first
self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  const isHTML = req.mode === "navigate" || req.headers.get("accept")?.includes("text/html");

  if (isHTML) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(HTML_CACHE);
        cache.put(req, fresh.clone());
        return fresh;
      } catch {
        return (await caches.match(req)) || (await caches.match("/index.html"));
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(req);
    if (cached) return cached;
    const fresh = await fetch(req);
    const cache = await caches.open(STATIC_CACHE);
    cache.put(req, fresh.clone());
    return fresh;
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});
