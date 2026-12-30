import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import nextConfig from "../next.config.mjs";
import { GEN_BUNDLES, runBuildGenBundles } from "../scripts/build-gen-bundles.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("generated GEN CSS/JS bundles and HTML version hashes are up to date and valid syntax", () => {
  const res = runBuildGenBundles({ checkOnly: true });
  assert.equal(res.ok, true, "Dist bundles or HTML hashes are stale; run node scripts/build-gen-bundles.mjs");

  for (const bundle of GEN_BUNDLES) {
    const outPath = path.join(ROOT, "public", "gen", "assets", "dist", bundle.name);
    assert.equal(existsSync(outPath), true, `Missing dist bundle ${bundle.name}`);
    const content = readFileSync(outPath, "utf8");
    assert.ok(content.length > 0, `Empty bundle ${bundle.name}`);
    if (bundle.kind === "js") {
      assert.doesNotThrow(() => new vm.Script(content, { filename: bundle.name }));
    }
  }
});

test("GEN HTML entrypoints keep static CSS/JS request counts bounded to prevent 508 bursts", () => {
  const pages = [
    ["public/gen/index.html", 5],
    ["public/gen/mobile.html", 4],
    ["public/gen/backup.html", 3],
    ["public/gen/mobile-stats.html", 3],
  ];

  for (const [relPath, maxAssetRequests] of pages) {
    const html = readFileSync(path.join(ROOT, relPath), "utf8");
    const cssHrefs = [...html.matchAll(/<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["']/gi)].map((m) => m[1]);
    const jsSrcs = [...html.matchAll(/<script\b[^>]*src=["']([^"']+)["']/gi)].map((m) => m[1]);
    const total = cssHrefs.length + jsSrcs.length;

    assert.ok(total <= maxAssetRequests, `${relPath} makes ${total} CSS/JS requests (limit ${maxAssetRequests})`);
    assert.equal(/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), false, `${relPath} must not contain inline scripts`);

    for (const ref of [...cssHrefs, ...jsSrcs]) {
      const clean = ref.split("?")[0];
      assert.ok(clean.startsWith("/gen/"), `Unexpected external asset ref ${ref} in ${relPath}`);
      const diskPath = path.join(ROOT, "public", clean.slice(1));
      assert.equal(existsSync(diskPath), true, `Missing asset file ${diskPath} referenced by ${relPath}`);
    }
  }
});

test("service worker rejects 508/text-html responses and falls back to valid cached CSS/JS", async () => {
  const swSrc = readFileSync(path.join(ROOT, "public", "gen", "sw.js"), "utf8");
  const listeners = new Map();
  const cachedMap = new Map();
  const cacheObj = {
    async match(req) { return cachedMap.get(typeof req === "string" ? req : req.url); },
    async put(req, res) { cachedMap.set(typeof req === "string" ? req : req.url, res); },
  };
  let nextFetchRes = null;

  const env = {
    URL,
    Response,
    caches: {
      async open() { return cacheObj; },
      async keys() { return []; },
      async delete() { return true; },
    },
    fetch: async () => nextFetchRes,
    self: {
      location: { origin: "https://gen.royalarm.uk" },
      skipWaiting: async () => {},
      clients: { claim: async () => {} },
      addEventListener(type, fn) { listeners.set(type, fn); },
    },
  };
  vm.runInNewContext(swSrc, env, { filename: "sw.js" });

  const onFetch = listeners.get("fetch");
  assert.equal(typeof onFetch, "function");

  const runFetch = async (url, accept = "*/*") => {
    let promised = null;
    onFetch({
      request: {
        url,
        method: "GET",
        mode: "no-cors",
        headers: { get: (k) => (k.toLowerCase() === "accept" ? accept : null) },
      },
      respondWith(p) { promised = p; },
    });
    return promised ? await promised : null;
  };

  // Prime cache with valid JS
  const coreUrl = "https://gen.royalarm.uk/gen/assets/js/core/radial.js?v=v4";
  nextFetchRes = new Response("window.FTRadial = {};", {
    status: 200,
    headers: { "Content-Type": "application/javascript; charset=utf-8" },
  });
  const okRes = await runFetch(coreUrl);
  assert.equal(okRes.status, 200);
  assert.equal(await okRes.text(), "window.FTRadial = {};");

  // Simulate CloudLinux 508 HTML error page -> MUST fall back to cached JS, NOT return 508 HTML!
  nextFetchRes = new Response("<html>508 Resource Limit Is Reached</html>", {
    status: 508,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
  const fallbackRes = await runFetch(coreUrl);
  assert.equal(fallbackRes.status, 200);
  assert.equal(fallbackRes.headers.get("content-type"), "application/javascript; charset=utf-8");

  // Uncached CSS returning 200 text/html must also be rejected cleanly (not cached or served as text/html)
  const uncachedCss = "https://gen.royalarm.uk/gen/assets/css/other.css?v=1";
  nextFetchRes = new Response("<html>Not CSS</html>", {
    status: 200,
    headers: { "Content-Type": "text/html" },
  });
  const badCssRes = await runFetch(uncachedCss);
  assert.equal(badCssRes.status, 503);
  assert.equal(cachedMap.has(uncachedCss), false);
});

test("next.config.mjs configures immutable caching for dist bundles and no-store for asset data", async () => {
  const rules = await nextConfig.headers();
  const findRule = (src) => rules.find((r) => r.source === src);

  const distRule = findRule("/gen/assets/dist/:path*");
  assert.ok(distRule, "Missing /gen/assets/dist/:path* header rule");
  assert.match(distRule.headers.find((h) => h.key === "Cache-Control")?.value || "", /immutable/);

  const assetsRule = findRule("/gen/assets/:path*");
  assert.ok(assetsRule, "Missing /gen/assets/:path* header rule");
  assert.ok(rules.indexOf(assetsRule) < rules.indexOf(distRule), "dist rule must appear after general assets rule");

  const dataRule = findRule("/gen/assets/data/:path*");
  assert.ok(dataRule, "Missing /gen/assets/data/:path* header rule");
  assert.match(dataRule.headers.find((h) => h.key === "Cache-Control")?.value || "", /no-store/);
});

test("cpanel-auto-update.sh dereferences annotated tags and resolves cPanel nodevenv PATH", () => {
  const sh = readFileSync(path.join(ROOT, "scripts", "cpanel-auto-update.sh"), "utf8");
  assert.match(sh, /\$\{TARGET_REF\}\^\{commit\}/);
  assert.match(sh, /nodevenv/);
});
