import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ASSETS_DIR = path.join(ROOT, "public", "gen", "assets");
const DIST_DIR = path.join(ASSETS_DIR, "dist");

export const GEN_BUNDLES = [
  {
    name: "desktop.css",
    kind: "css",
    html: "public/gen/index.html",
    files: [
      "css/base.css",
      "css/ui.css",
      "css/anim.effects.css",
      "css/bg.presets.css",
      "css/tree.css",
      "css/splash.css",
      "css/themes/theme.colorful.css",
      "css/overrides.css",
      "css/ui.comfort.css",
      "css/desktop.settings.css",
      "css/desktop.mcp.css",
      "css/desktop.profile.css",
      "css/desktop.person.css",
      "css/desktop.share.css",
      "css/desktop.landscape.css",
      "css/desktop.print.css",
      "css/botanical.css",
      "css/tree-view.css",
    ],
  },
  {
    name: "desktop.js",
    kind: "js",
    html: "public/gen/index.html",
    files: [
      "js/store.js",
      "js/core/i18n.js",
      "js/core/kinship.js",
      "js/modules/users.js",
      "js/modules/users-ui.js",
      "js/core/autobackup.js",
      "js/modules/title.banner.js",
      "js/ui/title.clock.ui.js",
      "js/ui/toast.ui.js",
      "js/core/app.state.js",
      "js/core/app.permissions.js",
      "js/ui/panel.ui.js",
      "js/ui/legend.ui.js",
      "js/modals/person.modal.js",
      "js/core/print-plan.js",
      "js/modules/tree-print.js",
      "js/modules/settings-ui.js",
      "js/core/scheme.js",
      "js/core/tree-view.js",
      "js/core/botanical.js",
      "js/tree.js",
      "js/interaction.js",
      "js/core/stats.js",
      "js/core/daylight.js",
      "js/core/app.boot.js",
      "js/bg.preset.js",
      "js/app.js",
      "js/ui/modal.behavior.js",
      "js/mcp.js",
      "js/share.js",
      "js/register-sw.js",
    ],
  },
  {
    name: "mobile.css",
    kind: "css",
    html: "public/gen/mobile.html",
    files: [
      "css/base.css",
      "css/mobile.app.css",
      "css/mobile.tree.css",
      "css/botanical.css",
      "css/tree-view.css",
    ],
  },
  {
    name: "mobile.js",
    kind: "js",
    html: "public/gen/mobile.html",
    files: [
      "js/core/i18n.js",
      "js/modules/users.js",
      "js/modules/users-ui.js",
      "js/core/kinship.js",
      "js/core/daylight.js",
      "js/core/scheme.js",
      "js/core/tree-view.js",
      "js/core/botanical.js",
      "js/mobile.app.js",
      "js/register-sw.js",
    ],
  },
  {
    name: "backup.css",
    kind: "css",
    html: "public/gen/backup.html",
    files: [
      "css/base.css",
      "css/ui.css",
      "css/anim.effects.css",
      "css/bg.presets.css",
      "css/gate.css",
    ],
  },
  {
    name: "backup.js",
    kind: "js",
    html: "public/gen/backup.html",
    files: [
      "js/bg.preset.js",
      "js/modules/users.js",
      "js/backup.page.js",
      "js/register-sw.js",
    ],
  },
  {
    name: "mobile-stats.css",
    kind: "css",
    html: "public/gen/mobile-stats.html",
    files: [
      "css/base.css",
      "css/ui.css",
      "css/mobile.ui.css",
      "css/mobile.app.css",
      "css/bg.presets.css",
      "css/mobile.pages.css",
    ],
  },
  {
    name: "mobile-stats.js",
    kind: "js",
    html: "public/gen/mobile-stats.html",
    files: [
      "js/core/i18n.js",
      "js/modules/users.js",
      "js/modules/users-ui.js",
      "js/core/kinship.js",
      "js/core/stats.js",
    ],
  },
];

function normalizeLf(text) {
  return String(text).replace(/\r\n/g, "\n");
}

export function buildBundleContent(bundle) {
  const parts = [];
  for (const rel of bundle.files) {
    const abs = path.join(ASSETS_DIR, rel);
    const body = normalizeLf(readFileSync(abs, "utf8")).trimEnd();
    if (!body) continue;
    parts.push(`/* === ${rel} === */\n${body}`);
  }
  const joiner = bundle.kind === "js" ? "\n;\n" : "\n\n";
  const output = parts.join(joiner) + (bundle.kind === "js" ? "\n;\n" : "\n");
  const hash = createHash("sha256").update(output, "utf8").digest("hex").slice(0, 10);
  return { output, hash };
}

export function runBuildGenBundles({ checkOnly = false } = {}) {
  if (!checkOnly) mkdirSync(DIST_DIR, { recursive: true });
  const hashesByHtml = new Map();
  let stale = false;

  for (const bundle of GEN_BUNDLES) {
    const { output, hash } = buildBundleContent(bundle);
    const outPath = path.join(DIST_DIR, bundle.name);
    const existing = existsSync(outPath) ? normalizeLf(readFileSync(outPath, "utf8")) : null;
    if (existing !== output) {
      if (checkOnly) stale = true;
      else writeFileSync(outPath, output, "utf8");
    }
    if (!hashesByHtml.has(bundle.html)) hashesByHtml.set(bundle.html, []);
    hashesByHtml.get(bundle.html).push({ name: bundle.name, hash });
  }

  for (const [relHtml, items] of hashesByHtml) {
    const htmlPath = path.join(ROOT, relHtml);
    const before = normalizeLf(readFileSync(htmlPath, "utf8"));
    let after = before;
    for (const { name, hash } of items) {
      const escaped = name.replace(".", "\\.");
      const rx = new RegExp(`(/gen/assets/dist/${escaped})(?:\\?v=[a-z0-9_-]+)?`, "g");
      after = after.replace(rx, `$1?v=${hash}`);
    }
    if (after !== before) {
      if (checkOnly) stale = true;
      else writeFileSync(htmlPath, after, "utf8");
    }
  }

  return { ok: !stale, count: GEN_BUNDLES.length };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const checkOnly = process.argv.includes("--check");
  const res = runBuildGenBundles({ checkOnly });
  if (!res.ok) {
    console.error("[build-gen-bundles] Generated bundles or HTML hashes are out of date. Run: node scripts/build-gen-bundles.mjs");
    process.exit(1);
  }
}
