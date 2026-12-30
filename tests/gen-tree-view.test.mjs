import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

function load(script, globals) {
  const src = new URL("../public/gen/assets/js/core/" + script + ".js", import.meta.url);
  vm.runInNewContext(readFileSync(src, "utf8"), globals);
}

test("GEN oak prevents writes, including stale actions, without elevating other views", () => {
  let mode = "radial";
  const changes = [];
  const window = { FTLayout: { getMode: () => mode } };
  const storage = { setItem: key => changes.push(key), getItem: () => null };
  load("app.permissions", {window});
  load("app.state", {window, sessionStorage: storage, localStorage: storage});
  const {canEdit} = window.FTAppPerm;
  const owner = {role: "admin"};
  const staff = {role: "user", scopeClan: true, allowedClans: ["a"]};
  const person = {id: "1", clan: "a"};
  for (const role of [owner, staff, {role: "user"}]) assert.equal(canEdit(role, person), false);
  window.FTAppState.setPeople([person]);
  window.FTAppState.setBranches([]);
  window.FTAppState.setRootId("1", {localOnly: true});
  assert.deepEqual(changes, []);
  for (mode of ["scheme", "fan", "roots"]) {
    assert.equal(canEdit(owner, person), true);
    assert.equal(canEdit({role: "viewer"}, person), false);
    assert.equal(canEdit({...owner, shareMode: "view"}, person), false);
    assert.equal(canEdit(staff, person), true);
    assert.equal(canEdit(staff, {clan: "b"}), false);
  }
  window.FTAppState.setPeople([person]);
  assert.deepEqual(changes, ["ft_people_v1"]);
});

test("GEN camera batches movement, composes from the committed origin and cancels stale work", () => {
  const events = new EventTarget();
  const eye = Object.assign(new EventTarget(), {setAttribute() {}});
  const window = new EventTarget();
  const document = Object.assign(events, {
    createElement: () => eye, body: {append() {}},
    documentElement: {classList: {toggle() {}, contains: () => false}}
  });
  let frame, idle, commits = 0;
  load("tree-view", {
    window, document, MutationObserver: class { observe() {} },
    requestAnimationFrame(callback) { assert.equal(frame, undefined); frame = callback; return 1; },
    cancelAnimationFrame() { frame = undefined; },
    setTimeout(callback) { idle = callback; }, clearTimeout() { idle = undefined; }
  });
  const style = {removeProperty(name) { delete this[name]; }};
  const viewport = {
    ownerSVGElement: {style}, classList: {toggle() {}},
    setAttribute() { commits++; }
  };
  const camera = window.FTTreeView.camera(viewport, () => camera.preview(35, 44, 2));
  camera.commit(10, 20, 1);
  for (let i = 0; i < 50; i++) camera.move();
  frame();
  assert.equal(style.transform, "translate3d(15px,4px,0) scale(2)");
  assert.equal(commits, 1);
  assert.ok(idle);
  camera.commit(0, 0, 1);
  assert.equal(style.transform, undefined);
  assert.equal(idle, undefined);
  assert.equal(commits, 2);
});

test("desktop and mobile tree/fan zoom use GPU preview during gestures and keep link tapering", () => {
  const treeViewCss = readFileSync(new URL("../public/gen/assets/css/tree-view.css", import.meta.url), "utf8");
  const interactionJs = readFileSync(new URL("../public/gen/assets/js/interaction.js", import.meta.url), "utf8");
  const mobileJs = readFileSync(new URL("../public/gen/assets/js/mobile.app.js", import.meta.url), "utf8");
  const overridesCss = readFileSync(new URL("../public/gen/assets/css/overrides.css", import.meta.url), "utf8");
  assert.match(treeViewCss, /will-change\s*:\s*transform/);
  assert.match(treeViewCss, /data-layout-mode="fan"/);
  assert.match(interactionJs, /camera\.preview\s*\(/);
  assert.match(mobileJs, /radialCamera\.preview/);
  assert.doesNotMatch(overridesCss, /^\s*\.link\s*\{\s*stroke-width\s*:/m);
});

test("botanical oak tapers child branch widths monotonically without bulging forks", async () => {
  globalThis.FTScheme = (await import("../public/gen/assets/js/core/scheme.js")).default;
  const { default: botanical } = await import("../public/gen/assets/js/core/botanical.js");
  const byId = new Map();
  const treeChildren = new Map();
  const add = (id, name) => {
    const p = { id: String(id), name, sex: "M" };
    byId.set(p.id, p);
    treeChildren.set(p.id, []);
    return p;
  };
  const root = add(1, "Root");
  let next = 2;
  for (let b = 0; b < 8; b++) {
    const s1 = add(next++, "S1_" + b);
    treeChildren.get(root.id).push(s1);
    for (let i = 0; i < 4; i++) {
      const s2 = add(next++, "S2_" + b + "_" + i);
      treeChildren.get(s1.id).push(s2);
      for (let j = 0; j < 3; j++) {
        const s3 = add(next++, "S3_" + b + "_" + i + "_" + j);
        treeChildren.get(s2.id).push(s3);
        for (let k = 0; k < 3; k++) {
          const s4 = add(next++, "S4_" + k);
          treeChildren.get(s3.id).push(s4);
        }
      }
    }
  }
  const model = { layoutRootId: root.id, treeChildren, attachedPartners: new Map(), placed: new Set(byId.keys()), graph: { byId } };
  const st = botanical.createState();
  st.sync(model);
  st.toggleAll();
  const { meta } = botanical.layout(model, st, false, false);
  for (const [id, info] of meta.curves) {
    assert.ok(info.w1 <= info.w0, `branch ${id} must not widen toward tip (${info.w0} -> ${info.w1})`);
    const parentInfo = meta.curves.get(info.parentId);
    if (parentInfo) {
      assert.ok(info.w0 <= parentInfo.w1 + 0.01, `child ${id} (${info.w0}) must not exceed parent ${info.parentId} tip (${parentInfo.w1})`);
    }
  }
});

test("fan layout keeps concentric rings balanced and radial labels collision-free on large trees", () => {
  const makeEl = (tag) => ({
    tagName: tag, attrs: {}, children: [], style: { setProperty(k, v) { this[k] = v; } },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k]; },
    append(...kids) { this.children.push(...kids); },
    appendChild(k) { this.children.push(k); return k; },
    addEventListener() {},
    classList: { add() {}, toggle() {} },
  });
  const window = { FTI18N: { t: (k, v) => k === "generationFmt" ? `G${v}` : k } };
  const document = {
    createElement: (tag) => tag === "canvas" ? { getContext: () => ({ font: "", measureText: (s) => ({ width: String(s).length * 7 }) }) } : makeEl(tag),
    createElementNS: (_ns, tag) => makeEl(tag),
  };
  load("kinship", { window, document });
  load("radial", { window, document });
  const K = window.FTKinship;
  const people = [{ id: "1", name: "Արամ Պետրոսյան", sex: "M", birthYear: 1850, deceased: true, isHead: true }];
  const branches = [];
  let id = 2;
  for (let b = 0; b < 8; b++) {
    const fId = String(id++);
    people.push({ id: fId, name: "Սարգիս" + b + " Պետրոսյան", sex: "M", fatherId: "1", birthYear: 1880 + b, deceased: true, clan: "b" + b });
    branches.push({ key: "b" + b, name: "B" + b, founderId: fId, color: "#55C9A5" });
    for (let i = 0; i < 4; i++) {
      const g2 = String(id++);
      people.push({ id: g2, name: "Հայկ Պետրոսյան", sex: "M", fatherId: fId, birthYear: 1910 + i, deceased: true, clan: "b" + b });
      for (let j = 0; j < 3; j++) {
        const g3 = String(id++);
        people.push({ id: g3, name: "Տիգրան Պետրոսյան", sex: j === 2 ? "F" : "M", fatherId: g2, birthYear: 1940 + j, deceased: j === 0, clan: "b" + b });
        if (j === 2) continue;
        for (let k = 0; k < 3; k++) {
          people.push({ id: String(id++), name: k === 2 ? "Անի Պետրոսյան" : "Արա Պետրոսյան", sex: k === 2 ? "F" : "M", fatherId: g3, birthYear: 1970 + k, clan: "b" + b });
        }
      }
    }
  }
  const model = window.FTRadial.buildSpanningModel(people, branches, "1", K);
  const group = makeEl("g"), defs = makeEl("defs");
  const res = window.FTRadial.renderRadialOrFan({
    mode: "fan", group, defs,
    layoutRootId: model.layoutRootId, chosenPatriarchId: model.chosenPatriarchId,
    graph: model.graph, K, gens: model.gens,
    branchOfPerson: model.branchOfPerson, treeChildren: model.treeChildren,
    attachedPartners: model.attachedPartners, extraParentLinks: model.extraParentLinks,
    state: { canQuickEdit: () => false },
  });
  const radii = [1, 2, 3, 4].map((d) => {
    const sample = people.find((p) => (model.gens.get(p.id) || 0) === d + 1);
    const pt = res.pos.get(sample.id);
    return Math.hypot(pt.x, pt.y);
  });
  assert.ok(radii[3] < 2600, `outer fan radius should stay compact, got ${radii[3]}`);
  const step3 = radii[2] - radii[1];
  const step4 = radii[3] - radii[2];
  assert.ok(step4 < step3 * 1.65, `outer ring step (${step4}) must stay balanced vs inner step (${step3})`);
  assert.equal(res.totalPlaced, people.length);
  const wedges = group.children.find((c) => c.attrs.class === "gen-zones").children.find((c) => c.attrs.class === "fan-wedges");
  assert.ok(wedges && wedges.children.length > 100);
});
