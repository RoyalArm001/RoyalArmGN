/* sw.js — SAFE MODE (no crash, Cloudflare friendly)
   Fixes:
   - NO cache.addAll (never crash on missing files)
   - NO route precache (/gate, /mobile)
   - HTML = network-first
   - Assets = cache-first
*/

const VERSION = "v10_0_9"; // ամեն deploy-ին փոխիր
const STATIC_CACHE = `tohmatsar-static-${VERSION}`;
const HTML_CACHE   = `tohmatsar-html-${VERSION}`;

// Միայն իրական, պարտադիր ֆայլեր
const CORE = [
  "/",
  "/index.html",
  "/gate.html"
  // mobile.html / backup.html intentionally NOT cached
];

// ---- SAFE PRECACHE ----
async function safePrecache() {
  const cache = await caches.open(STATIC_CACHE);
  for (const url of CORE) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (res && res.ok) await cache.put(url, res.clone());
    } catch (e) {
      // intentionally ignore (NEVER crash SW)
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
    await Promise.all(
      keys
        .filter(k => ![STATIC_CACHE, HTML_CACHE].includes(k))
        .map(k => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isHTML =
    req.mode === "navigate" ||
    req.headers.get("accept")?.includes("text/html");

  // ---- HTML: NETWORK FIRST ----
  if (isHTML) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req, { cache: "no-store" });
        const cache = await caches.open(HTML_CACHE);
        cache.put(req, fresh.clone());
        return fresh;
      } catch {
        return (
          (await caches.match(req)) ||
          (await caches.match("/index.html")) ||
          new Response("Offline", { status: 503 })
        );
      }
    })());
    return;
  }

  // ---- ASSETS: CACHE FIRST ----
  event.respondWith((async () => {
    const cached = await caches.match(req);
    if (cached) return cached;

    try {
      const fresh = await fetch(req);
      if (fresh && fresh.ok) {
        const cache = await caches.open(STATIC_CACHE);
        cache.put(req, fresh.clone());
      }
      return fresh;
    } catch {
      return new Response("", { status: 503 });
    }
  })());
});

// ---- allow update banner / force refresh ----
self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
