import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

test("a rollback, open editor, or failed save cannot reload an active page", async () => {
  const source = readFileSync(new URL("../public/gen/assets/js/core/update-watch.js", import.meta.url), "utf8");
  let version = "v11.0.5", active = false, editing = false, saved = false, reloads = 0;
  const button = { addEventListener(_, fn) { this.click = fn; } };
  const label = {};
  const banner = { dataset: {}, setAttribute() {}, append() {},
    querySelector: selector => selector === ".ft-upd-btn" ? button : label };
  const document = {
    body: { contains: () => true, appendChild() {} },
    createElement: tag => tag === "div" ? banner : tag === "button" ? button : { setAttribute() {} },
    querySelector: sel => sel === "#mAddModal" && editing ? { classList: { contains: () => true } } : null,
    addEventListener() {},
  };
  const window = { addEventListener() {}, FTGenSync: { pushNow: async () => ({ ok: saved }) } };
  vm.runInNewContext(source, {
    document, window, AbortSignal, location: { reload() { reloads++; } },
    fetch: async () => ({ ok: true, json: async () => ({ ok: true, buildId: version, notice: { active } }) }),
    setInterval: () => 1, clearInterval() {}, setTimeout() {},
  });
  const watcher = window.FTUpdateWatch;
  await watcher.checkNow();
  active = true;
  await watcher.checkNow();
  active = false;
  await watcher.checkNow();
  assert.equal(watcher.getState().readyPhase, false);
  assert.equal(banner.hidden, true);
  editing = true;
  version = "v11.0.6";
  await watcher.checkNow();
  assert.equal(watcher.getState().readyPhase, true);
  assert.equal(button.hidden, true);
  await button.click();
  editing = false;
  await button.click();
  assert.equal(reloads, 0);
  saved = true;
  await button.click();
  assert.equal(reloads, 1);
});
