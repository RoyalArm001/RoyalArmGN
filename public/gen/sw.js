/* RoyalArm GEN isolated Service Worker (scope: /gen/)
   - Never caches HTML, API calls, or private family JSON data.
   - Uses cache-first for content-hashed bundles (/gen/assets/dist/?v=...) to prevent origin request bursts.
   - Uses network-first with strict MIME validation + cached fallback for other JS/CSS assets (never passes 508/HTML error pages).
   - Cleans up legacy v1-v3 and tohmatsar-* caches on activation.
*/
const STATIC_CACHE = "royalarm-gen-static-v5";

function isValidAssetResponse(pathname, res) {
  if (!res || !res.ok) return false;
  const ct = (res.headers.get("content-type") || "").toLowerCase();
  if (ct.includes("text/html")) return false;
  if (pathname.endsWith(".css")) return ct.includes("text/css");
  if (pathname.endsWith(".js")) return ct.includes("javascript") || ct.includes("ecmascript");
  return true;
}

self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => (k.startsWith("royalarm-gen-") || k.startsWith("tohmatsar-") || k.startsWith("ft-")) && k !== STATIC_CACHE)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Strictly never cache API responses, private data files, or authenticated HTML pages
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/gen/data/") || url.pathname.startsWith("/gen/assets/data/")) return;
  if (req.mode === "navigate" || req.headers.get("accept")?.includes("text/html")) return;
  if (!url.pathname.startsWith("/gen/assets/") && !url.pathname.startsWith("/gen/img/")) return;

  // Images: cache-first, rejecting HTML error bodies
  if (url.pathname.startsWith("/gen/img/")) {
    event.respondWith((async () => {
      const cache = await caches.open(STATIC_CACHE);
      const cached = await cache.match(req);
      if (isValidAssetResponse(url.pathname, cached)) return cached;
      try {
        const fresh = await fetch(req);
        if (isValidAssetResponse(url.pathname, fresh)) {
          await cache.put(req, fresh.clone());
          return fresh;
        }
        return cached || new Response("", { status: fresh?.status || 503 });
      } catch {
        return cached || new Response("", { status: 503 });
      }
    })());
    return;
  }

  // Content-hashed dist bundles: cache-first (hash changes whenever source files change)
  if (url.pathname.startsWith("/gen/assets/dist/") && url.searchParams.has("v")) {
    event.respondWith((async () => {
      const cache = await caches.open(STATIC_CACHE);
      const cached = await cache.match(req);
      if (isValidAssetResponse(url.pathname, cached)) return cached;
      try {
        const fresh = await fetch(req);
        if (isValidAssetResponse(url.pathname, fresh)) {
          await cache.put(req, fresh.clone());
          return fresh;
        }
        return cached || new Response("", { status: fresh?.status || 503 });
      } catch {
        return cached || new Response("", { status: 503 });
      }
    })());
    return;
  }

  // Other JS/CSS assets: network-first, falling back to cached on 508/error or text/html responses
  event.respondWith((async () => {
    const cache = await caches.open(STATIC_CACHE);
    try {
      const fresh = await fetch(req, { cache: "no-cache" });
      if (isValidAssetResponse(url.pathname, fresh)) {
        await cache.put(req, fresh.clone());
        return fresh;
      }
    } catch {}
    const cached = await cache.match(req);
    if (isValidAssetResponse(url.pathname, cached)) return cached;
    return new Response("", { status: 503 });
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});
