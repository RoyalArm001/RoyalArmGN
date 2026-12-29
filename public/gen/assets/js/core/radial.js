/* assets/js/core/radial.js
   Shared SVG Circular (Radial & Fan) Botanical Tree Renderer used by both Desktop and Mobile.
   - Patriarch golden medallion at center
   - Weighted branch sectors, concentric generation color zones & rings
   - Collision-aware horizontal upright (0deg) labels across radial stagger tiers
   - Golden continuing sons in Gens 1..4 (NOT Gens 5-6+)
   - Leaf daughters in Gens 1..5 tucked horizontally beside their father
   - RIP memorial rings/badges + static white deceased links + animated living pulses
*/
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const el = (t) => document.createElementNS(NS, t);
  const tr = (k, ...a) => (window.FTI18N?.t ? window.FTI18N.t(k, ...a) : k);
  const measureCtx = document.createElement("canvas").getContext("2d");

  function founderBox(first, count, compact = false) {
    const label = first + (count ? " · " + count : "");
    measureCtx.font = (compact ? "700 14.5px" : "700 16px") + " system-ui, sans-serif";
    const textWidth = Math.ceil(measureCtx.measureText(label).width);
    const pad = compact ? 34 : 44;
    const minW = compact ? 98 : 122;
    const maxW = compact ? 168 : 210;
    return { label, textWidth, width: Math.max(minW, Math.min(maxW, textWidth + pad)) };
  }

  function splitName2(name) {
    const s = String(name || "").trim();
    if (!s) return ["", ""];
    const parts = s.split(/\s+/).filter(Boolean);
    return [parts[0] || "", parts.slice(1).join(" ")];
  }

  function fitName(value, type, maxW = 140) {
    if (!measureCtx) return String(value || "");
    measureCtx.font = (type === "given-name" ? "700 15px" : "500 13px") + " system-ui, sans-serif";
    const fits = (s) => measureCtx.measureText(s).width <= maxW;
    if (fits(value)) return value;
    let short = value;
    while (short && !fits(short + "…")) short = short.slice(0, -1);
    return short + "…";
  }

  function addText(parent, cls, y, value, x = 0, anchor = "middle") {
    const text = el("text");
    text.setAttribute("class", cls);
    text.setAttribute("text-anchor", anchor);
    text.setAttribute("dominant-baseline", "central");
    if (x) text.setAttribute("x", String(x));
    text.setAttribute("y", String(y));
    text.textContent = value;
    parent.appendChild(text);
    return text;
  }

  function formatDates(p, deceased) {
    const years = [p.birthYear, p.deathYear].filter(Boolean).join(" – ");
    if (deceased && !p.deathYear && p.birthYear) return p.birthYear + " – †";
    return (deceased ? "† " : "") + years;
  }

  function addRipBadge(parent, x, y, cls = "rip-badge") {
    const g = el("g");
    g.setAttribute("class", cls);
    g.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    g.setAttribute("aria-hidden", "true");
    const compact = cls === "r-rip-badge";
    const w = compact ? 33 : 40;
    const h = compact ? 13 : 16;
    const rect = el("rect");
    rect.setAttribute("x", String(-w / 2));
    rect.setAttribute("y", String(-h / 2));
    rect.setAttribute("width", String(w));
    rect.setAttribute("height", String(h));
    rect.setAttribute("rx", String(h / 2));
    const txt = el("text");
    txt.setAttribute("text-anchor", "middle");
    txt.setAttribute("dominant-baseline", "central");
    txt.setAttribute("y", "0.3");
    txt.textContent = "† RIP";
    g.append(rect, txt);
    parent.appendChild(g);
    return g;
  }

  function buildRadialNode(ctx, id, x, y, angleRad, depth, isHighlighted, dimActive, isGoldenHeir = false, opts = {}) {
    const { graph, K, chosenPatriarchId, colorOf, descCount, state } = ctx;
    const p = graph.byId.get(id);
    if (!p) return null;
    const isPatriarch = id === chosenPatriarchId;
    const deceased = K.isDeceased(p);
    const isFemale = K.normSex(p) === "F";
    const isFanNode = Boolean(opts.isFan);
    const color = isGoldenHeir ? "#f5c96a" : colorOf(id);
    const dCount = descCount.get(id) || 0;
    const fullName = K.getFullName(p);
    const [first] = splitName2(fullName);
    const dates = formatDates(p, deceased);
    const labelStr = [fullName, dates, dCount ? tr("descendants") + " " + dCount : ""].filter(Boolean).join(" · ");

    const g = el("g");
    g.setAttribute(
      "class",
      "r-node" +
        (isPatriarch ? " is-patriarch" : "") +
        (depth === 1 ? " is-founder-son" : "") +
        (depth === 2 ? " is-subfounder" : "") +
        (isFemale ? " is-female" : "") +
        (isGoldenHeir ? " is-golden-heir" : "") +
        (deceased ? " deceased" : "") +
        (isHighlighted ? " is-highlighted" : "") +
        (dimActive && !isHighlighted ? " is-dimmed" : ""),
    );
    g.setAttribute("data-person-id", id);
    g.setAttribute("data-depth", String(depth));
    if (isFanNode) g.setAttribute("data-angle", angleRad.toFixed(4));
    g.setAttribute("transform", `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    g.style.setProperty("--branch", color);
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "group");
    g.setAttribute("aria-label", labelStr);

    if (isPatriarch) {
      const halo2 = el("circle");
      halo2.setAttribute("class", "r-patriarch-halo-outer");
      halo2.setAttribute("r", "96");
      const halo1 = el("circle");
      halo1.setAttribute("class", "r-patriarch-halo");
      halo1.setAttribute("r", "76");
      const disk = el("circle");
      disk.setAttribute("class", "r-patriarch-disk");
      disk.setAttribute("r", "64");
      g.append(halo2, halo1, disk);

      const [pFirst, pLast] = splitName2(fullName);
      if (pLast) {
        addText(g, "r-patriarch-name", -13, fitName(pFirst, "given-name", 108));
        addText(g, "r-patriarch-surname", 5, fitName(pLast, "family-name", 108));
        if (dates) addText(g, "r-patriarch-dates", 22, dates);
      } else {
        addText(g, "r-patriarch-name", -6, fitName(fullName, "given-name", 108));
        if (dates) addText(g, "r-patriarch-dates", 16, dates);
      }
      if (deceased) addRipBadge(g, 0, -37, "rip-badge");
      const pill = el("g");
      pill.setAttribute("class", "patriarch-badge");
      pill.setAttribute("transform", "translate(0,44)");
      const prect = el("rect");
      prect.setAttribute("x", "-44");
      prect.setAttribute("y", "-9.5");
      prect.setAttribute("width", "88");
      prect.setAttribute("height", "19");
      prect.setAttribute("rx", "9.5");
      pill.appendChild(prect);
      addText(pill, "head-label", 0.5, tr("patriarch"));
      g.appendChild(pill);
    } else if (depth === 1) {
      const { label, textWidth, width: pillW } = founderBox(first, dCount, isFanNode);
      const pillH = isFanNode ? (p.birthYear ? 42 : 34) : (p.birthYear ? 48 : 38);
      const rect = el("rect");
      rect.setAttribute("class", "r-founder-pill");
      rect.setAttribute("x", String(-pillW / 2));
      rect.setAttribute("y", String(-pillH / 2));
      rect.setAttribute("width", String(pillW));
      rect.setAttribute("height", String(pillH));
      rect.setAttribute("rx", String(pillH / 2));
      g.appendChild(rect);

      const dot = el("circle");
      dot.setAttribute("class", "r-founder-dot");
      dot.setAttribute("cx", String(-pillW / 2 + (isFanNode ? 13 : 16)));
      dot.setAttribute("cy", "0");
      dot.setAttribute("r", isFanNode ? "5" : "6");
      dot.setAttribute("fill", color);
      g.appendChild(dot);

      const textX = isFanNode ? 7 : 10;
      const nameY = p.birthYear ? (isFanNode ? -6.5 : -7) : 0;
      const maxTextW = pillW - (isFanNode ? 34 : 44);
      const text = addText(g, "r-founder-label", nameY, label, textX);
      if (isFanNode) text.style.fontSize = "14.5px";
      if (textWidth > maxTextW) {
        text.setAttribute("textLength", String(maxTextW));
        text.setAttribute("lengthAdjust", "spacingAndGlyphs");
      }
      if (p.birthYear) {
        addText(g, "r-founder-year", isFanNode ? 9.5 : 11, (deceased ? "† " : "") + String(p.birthYear), textX);
      }
      if (deceased) {
        addRipBadge(g, pillW / 2 - 20, -pillH / 2, "rip-badge");
      }
    } else if (isFanNode && opts.radialLabel) {
      const r = Number.isFinite(opts.dotR) ? opts.dotR : (depth === 2 ? 8 : dCount > 0 ? 5.6 : 4.2);
      const fs = Number.isFinite(opts.fontSize) ? opts.fontSize : (depth === 2 ? 13 : 11);
      const compactDead = deceased && Boolean(opts.compactDead);
      const hit = el("circle");
      hit.setAttribute("class", "r-hit");
      hit.setAttribute("r", String(Math.max(11, r + 6)));
      if (isGoldenHeir) {
        const goldRing = el("circle");
        goldRing.setAttribute("class", "r-gold-ring");
        goldRing.setAttribute("r", String(r + (deceased ? 4.4 : 3.2)));
        g.appendChild(goldRing);
      }
      if (deceased) {
        const memRing = el("circle");
        memRing.setAttribute("class", "r-rip-ring");
        memRing.setAttribute("r", String(r + 2.4));
        g.appendChild(memRing);
      }
      const ring = el("circle");
      ring.setAttribute("class", "r-dot");
      ring.setAttribute("r", String(r));
      g.append(hit, ring);

      const deg = (angleRad * 180) / Math.PI;
      const flip = Math.cos(angleRad) < -0.001;
      const rotDeg = flip ? deg + 180 : deg;
      const anchor = flip ? "end" : "start";
      const useRipPill = deceased && !compactDead;
      const ripOffset = useRipPill ? 35 : 0;
      const gap = Math.max(4.5, r + 4.5);
      const offset = flip ? -(gap + ripOffset) : gap + ripOffset;
      const rawDisplay = (compactDead ? "† " : "") + (first || fullName) + (depth === 2 && dCount > 0 ? ` (${dCount})` : "");
      const maxLabelW = Number.isFinite(opts.maxLabelW) ? opts.maxLabelW : 118;
      let display = rawDisplay;
      if (measureCtx && maxLabelW > 20) {
        measureCtx.font = (depth === 2 ? "700 " : dCount > 0 ? "650 " : "500 ") + `${fs}px system-ui, "Segoe UI", sans-serif`;
        if (measureCtx.measureText(display).width > maxLabelW) {
          let short = display;
          while (short.length > 1 && measureCtx.measureText(short + "…").width > maxLabelW) short = short.slice(0, -1);
          display = short + "…";
        }
      }

      const txtG = el("g");
      txtG.setAttribute("class", "r-label-rot");
      txtG.setAttribute("transform", `rotate(${rotDeg.toFixed(2)})`);
      if (useRipPill) {
        const bx = flip ? -(gap + 16.5) : (gap + 16.5);
        addRipBadge(txtG, bx, 0, "r-rip-badge");
      }
      const txt = el("text");
      txt.setAttribute("class", (depth === 2 ? "r-label-mid" : dCount > 0 ? "r-label-parent" : "r-label") + " is-radial-text");
      txt.style.fontSize = `${fs.toFixed(1)}px`;
      txt.setAttribute("x", offset.toFixed(1));
      txt.setAttribute("dominant-baseline", "central");
      txt.setAttribute("text-anchor", anchor);
      txt.textContent = display;
      txtG.appendChild(txt);
      g.appendChild(txtG);
    } else {
      const r = depth === 2 ? 11 : dCount > 0 ? 7.5 : 5.6;
      const hit = el("circle");
      hit.setAttribute("class", "r-hit");
      hit.setAttribute("r", String(Math.max(16, r + 8)));
      if (isGoldenHeir) {
        const goldRing = el("circle");
        goldRing.setAttribute("class", "r-gold-ring");
        goldRing.setAttribute("r", String(r + (deceased ? 6.2 : 4.2)));
        g.appendChild(goldRing);
      }
      if (deceased) {
        const memRing = el("circle");
        memRing.setAttribute("class", "r-rip-ring");
        memRing.setAttribute("r", String(r + 3.6));
        g.appendChild(memRing);
      }
      const ring = el("circle");
      ring.setAttribute("class", "r-dot");
      ring.setAttribute("r", String(r));
      g.append(hit, ring);

      const dir = opts.labelDir === -1 || opts.labelDir === 1
        ? opts.labelDir
        : (Math.cos(angleRad) < -0.02 ? -1 : 1);
      const flip = dir < 0;
      const anchor = flip ? "end" : "start";
      const ripOffset = deceased ? 36 : 0;
      const offset = flip ? -(r + 6 + ripOffset) : r + 6 + ripOffset;
      const display = (first || fullName) + (depth === 2 && dCount > 0 ? ` (${dCount})` : "");
      const labelY = Number.isFinite(opts.labelY) ? opts.labelY : 0;

      const txtG = el("g");
      if (labelY) txtG.setAttribute("transform", `translate(0,${labelY.toFixed(1)})`);
      if (deceased) {
        const bx = flip ? -(r + 5 + 16.5) : (r + 5 + 16.5);
        addRipBadge(txtG, bx, 0, "r-rip-badge");
      }
      const txt = el("text");
      txt.setAttribute("class", depth === 2 ? "r-label-mid" : dCount > 0 ? "r-label-parent" : "r-label");
      txt.setAttribute("x", String(offset));
      txt.setAttribute("dominant-baseline", "central");
      txt.setAttribute("text-anchor", anchor);
      txt.textContent = display;
      txtG.appendChild(txt);
      g.appendChild(txtG);
    }

    const canQuick = typeof state?.canQuickEdit === "function" && state.canQuickEdit(p);
    function select() {
      if (!canQuick) state?.onInfo?.(p, g);
      else state?.onSelect?.(p);
    }
    g.addEventListener("click", (e) => { e.stopPropagation(); select(); });
    g.addEventListener("keydown", (e) => {
      if (e.target !== g || !["Enter", " "].includes(e.key)) return;
      e.preventDefault();
      if (!e.repeat) select();
    });

    return g;
  }

  function renderRadialOrFan(opts) {
    const {
      mode, group, defs, layoutRootId, chosenPatriarchId, graph, K, gens,
      branchOfPerson, treeChildren, attachedPartners, extraParentLinks, state,
      activeBranchFilter = null, minRootWeight = 1, onRendered,
    } = opts;
    const isFan = mode === "fan";
    const depths = new Map([[layoutRootId, 0]]);
    let maxDepth = 0;
    const nodesByDepth = new Map();
    const descCount = new Map();
    const leafWeight = new Map();
    const renderChildren = new Map();
    const tuckedDaughters = new Map();

    function dfsCount(id, d) {
      depths.set(id, d);
      if (d > maxDepth) maxDepth = d;
      if (!nodesByDepth.has(d)) nodesByDepth.set(d, []);
      nodesByDepth.get(d).push(id);
      const allKids = treeChildren.get(id) || [];
      const bKids = [];
      const tDaughters = [];
      let totalDesc = 0;
      for (const k of allKids) {
        const kidId = String(k.id);
        const kidSubKids = treeChildren.get(kidId) || [];
        const isLeafDaughterInGen1to5 = !isFan && d + 1 <= 4 && K.normSex(k) === "F" && kidSubKids.length === 0;
        if (isLeafDaughterInGen1to5) {
          tDaughters.push(k);
          descCount.set(kidId, 0);
          totalDesc += 1;
        } else {
          bKids.push(k);
        }
      }
      if (tDaughters.length) tuckedDaughters.set(id, tDaughters);
      renderChildren.set(id, bKids);
      if (!bKids.length) {
        const w = d === 1 ? minRootWeight : 1;
        descCount.set(id, totalDesc);
        leafWeight.set(id, w);
        return { desc: totalDesc, w };
      }
      let w = 0;
      for (const k of bKids) {
        const res = dfsCount(String(k.id), d + 1);
        totalDesc += 1 + res.desc;
        w += res.w;
      }
      descCount.set(id, totalDesc);
      const finalW = Math.max(w, d === 1 ? (isFan ? minRootWeight : 6) : 1);
      leafWeight.set(id, finalW);
      return { desc: totalDesc, w: finalW };
    }
    dfsCount(layoutRootId, 0);

    const startTotal = isFan ? -Math.PI * 0.985 : -Math.PI / 2;
    const spanTotal = isFan ? Math.PI * 0.97 : Math.PI * 2;
    const rootKids = renderChildren.get(layoutRootId) || [];
    const majorGap = isFan
      ? (rootKids.length <= 1 ? 0 : Math.min(0.014, 0.09 / rootKids.length))
      : 0.032;

    const branchAngles = new Map();
    const sectorOf = new Map();
    const totalWeight = rootKids.reduce((s, c) => s + (leafWeight.get(String(c.id)) || 1), 0) || 1;
    const usableSpan = spanTotal - majorGap * (isFan ? Math.max(0, rootKids.length - 1) : rootKids.length);

    function assignAngles(id, aStart, aEnd) {
      sectorOf.set(id, [aStart, aEnd]);
      const mid = (aStart + aEnd) / 2;
      branchAngles.set(id, mid);
      const kids = renderChildren.get(id) || [];
      if (!kids.length) return;
      const sumW = kids.reduce((s, k) => s + (leafWeight.get(String(k.id)) || 1), 0) || 1;
      let cursor = aStart;
      for (const k of kids) {
        const kidId = String(k.id);
        const frac = (leafWeight.get(kidId) || 1) / sumW;
        const next = cursor + (aEnd - aStart) * frac;
        assignAngles(kidId, cursor, next);
        cursor = next;
      }
    }

    branchAngles.set(layoutRootId, isFan ? -Math.PI / 2 : 0);
    sectorOf.set(layoutRootId, [startTotal, startTotal + spanTotal]);
    let cursor = startTotal + (isFan ? 0 : majorGap / 2);
    for (const son of rootKids) {
      const sid = String(son.id);
      const slice = usableSpan * ((leafWeight.get(sid) || 1) / totalWeight);
      assignAngles(sid, cursor, cursor + slice);
      cursor += slice + majorGap;
    }

    const R = [0];
    if (isFan) {
      if (maxDepth >= 1) {
        const r1Init = Math.max(330, Math.min(580, rootKids.length * 52 + 75));
        R.push(r1Init);
      }
      if (maxDepth >= 2) {
        const slotArc =
          totalWeight <= 24 ? 32 :
          totalWeight <= 60 ? 25 :
          totalWeight <= 140 ? 19.5 :
          totalWeight <= 260 ? 16 : 13.8;
        const minStep = (d) => (d === 2 ? 198 : d === 3 ? 175 : 165);
        let sumMin = 0;
        for (let d = 2; d <= maxDepth; d++) sumMin += minStep(d);
        const neededOuter = (totalWeight * slotArc) / Math.max(0.5, usableSpan);
        const targetOuter = Math.max(R[1] + sumMin, neededOuter);
        const extra = Math.max(0, targetOuter - (R[1] + sumMin));
        const weights = [];
        let wSum = 0;
        for (let d = 2; d <= maxDepth; d++) {
          const w = d === 2 ? 1.15 : 1 + (d - 2) * 0.08;
          weights.push(w);
          wSum += w;
        }
        for (let d = 2; d <= maxDepth; d++) {
          const list = nodesByDepth.get(d) || [];
          const minArcAtD = d === 2 ? 22 : d === 3 ? 16.5 : 13.8;
          const neededAtD = (list.length * minArcAtD) / Math.max(0.5, usableSpan * 0.94);
          const share = wSum > 0 ? extra * (weights[d - 2] / wSum) : 0;
          const r = Math.max(R[d - 1] + minStep(d) + share, neededAtD);
          R.push(r);
        }
      }
    } else {
      const minChordByDepth = (d) => {
        if (d === 1) return 196;
        if (d === 2) return 108;
        if (d === 3) return 68;
        return 52;
      };
      const minStepByDepth = (d) => {
        if (d === 1) return Math.max(320, rootKids.length * 48);
        if (d === 2) return 300;
        if (d === 3) return 280;
        return 260;
      };
      for (let d = 1; d <= maxDepth; d++) {
        const list = nodesByDepth.get(d) || [];
        const neededByCount = (list.length * minChordByDepth(d)) / (spanTotal * 0.86);
        const r = Math.max(R[d - 1] + minStepByDepth(d), neededByCount);
        R.push(r);
      }
    }

    const ring1PillAngles = new Map();
    if (rootKids.length > 0) {
      const items = rootKids.map((son) => {
        const sid = String(son.id);
        const [first] = splitName2(K.getFullName(son));
        const dCount = descCount.get(sid) || 0;
        const { width: boxW } = founderBox(first, dCount, isFan);
        const w = boxW + (isFan ? 18 : 26);
        const h = (isFan ? (son.birthYear ? 42 : 34) : (son.birthYear ? 48 : 38)) + (K.isDeceased(son) ? 28 : 18);
        return { id: sid, ang: branchAngles.get(sid) ?? startTotal, w, h };
      });
      const fanMin = startTotal + 0.04;
      const fanMax = startTotal + spanTotal - 0.04;
      const boxesOverlap = (a, b, rad) => {
        const ax = rad * Math.cos(a.ang), ay = rad * Math.sin(a.ang);
        const bx = rad * Math.cos(b.ang), by = rad * Math.sin(b.ang);
        return Math.abs(ax - bx) < (a.w + b.w) / 2 && Math.abs(ay - by) < (a.h + b.h) / 2;
      };
      const relaxRing1 = (rad) => {
        items.sort((a, b) => a.ang - b.ang);
        const minGapAng = (a, b, r) => {
          const mid = (a.ang + b.ang) / 2;
          const tx = Math.abs(-Math.sin(mid));
          const ty = Math.abs(Math.cos(mid));
          const need = (tx * (a.w + b.w) + ty * (a.h + b.h)) / 2;
          return need / Math.max(120, r);
        };
        for (let pass = 0; pass < 200; pass++) {
          let moved = false;
          const step = pass < 90 ? 0.03 : 0.012;
          const count = isFan ? items.length - 1 : items.length;
          for (let i = 0; i < count; i++) {
            const j = (i + 1) % items.length;
            if (i === j) break;
            if (!boxesOverlap(items[i], items[j], rad)) continue;
            items[i].ang -= step;
            items[j].ang += step;
            moved = true;
          }
          for (let i = 0; i < items.length - 1; i++) {
            if (items[i + 1].ang <= items[i].ang + 0.02) {
              const mid = (items[i].ang + items[i + 1].ang) / 2;
              const mg = Math.max(0.03, minGapAng(items[i], items[i + 1], rad) * 0.25);
              items[i].ang = mid - mg / 2;
              items[i + 1].ang = mid + mg / 2;
              moved = true;
            }
          }
          if (isFan) {
            for (const it of items) {
              if (it.ang < fanMin) it.ang = fanMin;
              if (it.ang > fanMax) it.ang = fanMax;
            }
            for (let i = 1; i < items.length; i++) {
              if (items[i].ang < items[i - 1].ang + 0.02) {
                items[i].ang = Math.min(fanMax, items[i - 1].ang + 0.02);
              }
            }
            for (let i = items.length - 2; i >= 0; i--) {
              if (items[i].ang > items[i + 1].ang - 0.02) {
                items[i].ang = Math.max(fanMin, items[i + 1].ang - 0.02);
              }
            }
          }
          if (!moved) {
            let anyHit = false;
            for (let i = 0; i < items.length && !anyHit; i++) {
              for (let j = i + 1; j < items.length; j++) {
                if (boxesOverlap(items[i], items[j], rad)) { anyHit = true; break; }
              }
            }
            return !anyHit;
          }
        }
        return false;
      };
      const maxGrow = isFan ? 12 : 8;
      const growStep = isFan ? 42 : 75;
      for (let grow = 0; grow < maxGrow; grow++) {
        if (relaxRing1(R[1])) break;
        R[1] += growStep;
        for (let d = 2; d <= maxDepth; d++) R[d] += growStep;
      }
      for (const it of items) ring1PillAngles.set(it.id, it.ang);
    }

    if (!isFan) {
      for (let d = 2; d <= maxDepth; d++) {
        const ids = [...(nodesByDepth.get(d) || [])].sort((a, b) => (branchAngles.get(a) ?? 0) - (branchAngles.get(b) ?? 0));
        if (ids.length < 2) continue;
        const minChord = d === 2 ? 56 : d === 3 ? 40 : 34;
        let minArc = minChord / Math.max(120, R[d]);
        const maxArc = (spanTotal - 0.06) / ids.length;
        if (minArc > maxArc) {
          const neededR = (ids.length * minChord) / Math.max(0.5, spanTotal - 0.08);
          const delta = neededR - R[d];
          for (let k = d; k <= maxDepth; k++) R[k] += delta;
          minArc = minChord / Math.max(120, R[d]);
        }
        const arr = ids.map((id) => ({ id, ang: branchAngles.get(id) ?? startTotal }));
        const lo = startTotal + 0.02;
        const hi = startTotal + spanTotal - 0.02;
        for (let pass = 0; pass < 48; pass++) {
          let moved = false;
          const n = arr.length;
          const pairs = n;
          for (let i = 0; i < pairs; i++) {
            const j = (i + 1) % n;
            if (i === j) break;
            let diff = arr[j].ang - arr[i].ang;
            if (j === 0) diff += Math.PI * 2;
            if (diff < minArc) {
              const push = (minArc - diff) * 0.52;
              arr[i].ang -= push;
              arr[j].ang += push;
              moved = true;
            }
          }
          if (!moved) break;
        }
        for (const it of arr) branchAngles.set(it.id, it.ang);
      }
    }

    const measureRadialWidth = (text, cls) => {
      if (!measureCtx) return String(text || "").length * 6.5;
      measureCtx.font = cls === "r-label-mid"
        ? '700 13.5px system-ui, "Segoe UI", sans-serif'
        : cls === "r-label-parent"
          ? '650 12px system-ui, "Segoe UI", sans-serif'
          : '500 11px system-ui, "Segoe UI", sans-serif';
      return Math.ceil(measureCtx.measureText(String(text || "")).width);
    };

    const pos = new Map();
    const angleOf = new Map();
    const labelSpec = new Map();
    const placedBoxes = [];
    const boxesHit = (b1, b2) => b1.x1 < b2.x2 && b1.x2 > b2.x1 && b1.y1 < b2.y2 && b1.y2 > b2.y1;
    const calcOverlapArea = (b1, b2) => {
      const ix = Math.min(b1.x2, b2.x2) - Math.max(b1.x1, b2.x1);
      if (ix <= 0) return 0;
      const iy = Math.min(b1.y2, b2.y2) - Math.max(b1.y1, b2.y1);
      return iy > 0 ? ix * iy : 0;
    };

    pos.set(layoutRootId, { x: 0, y: 0, r: 0, angle: branchAngles.get(layoutRootId) ?? 0, depth: 0 });
    angleOf.set(layoutRootId, branchAngles.get(layoutRootId) ?? 0);
    const rootDaughters = tuckedDaughters.get(layoutRootId) || [];
    placedBoxes.push({ x1: -90, y1: -90, x2: 90, y2: rootDaughters.length ? 115 : 90 });

    for (const sid of (nodesByDepth.get(1) || [])) {
      const s = String(sid);
      const a = ring1PillAngles.has(s) ? ring1PillAngles.get(s) : (branchAngles.get(s) ?? 0);
      const r = R[1] || 0;
      const x = r * Math.cos(a), y = r * Math.sin(a);
      pos.set(s, { x, y, r, angle: a, depth: 1 });
      angleOf.set(s, a);
      const sp = graph.byId.get(s);
      const [first] = splitName2(K.getFullName(sp));
      const dCount = descCount.get(s) || 0;
      const { width: pillW } = founderBox(first, dCount);
      const pillH = sp?.birthYear ? 48 : 38;
      const td = tuckedDaughters.get(s) || [];
      const extraBottom = td.length ? 42 : 12;
      placedBoxes.push({
        x1: x - Math.max(pillW / 2, td.length * 35) - 6,
        y1: y - pillH / 2 - (K.isDeceased(sp) ? 14 : 6),
        x2: x + Math.max(pillW / 2, td.length * 35) + 6,
        y2: y + pillH / 2 + extraBottom,
      });
    }

    for (let d = 2; d <= maxDepth; d++) {
      placedBoxes.push({ x1: -95, y1: -R[d] - 32, x2: 95, y2: -R[d] + 4 });
    }

    const bandMin = new Map([[0, 0], [1, R[1] || 0]]);
    const bandMax = new Map([[0, 0], [1, R[1] || 0]]);

    const fanOuterRimPad = isFan ? 124 : 95;
    if (isFan) {
      for (let d = 2; d <= maxDepth; d++) {
        const ids = nodesByDepth.get(d) || [];
        const baseR = R[d] || 0;
        const slotArcAtD = (baseR * usableSpan) / Math.max(1, totalWeight);
        const fontSize = d === 2
          ? Math.max(12.0, Math.min(15.0, slotArcAtD * 0.85))
          : d === 3
            ? Math.max(10.6, Math.min(13.5, slotArcAtD * 0.80))
            : Math.max(9.4, Math.min(12.2, slotArcAtD * 0.78));
        const dotR = d === 2
          ? Math.min(8.5, Math.max(5.8, slotArcAtD * 0.30))
          : Math.min(6.0, Math.max(3.2, slotArcAtD * 0.25));
        const nextR = d < maxDepth ? R[d + 1] : baseR + fanOuterRimPad;
        const maxLabelW = Math.max(54, (nextR - baseR) - (d < maxDepth ? 34 : 18));
        const compactDead = d >= 3 || slotArcAtD < 46;
        for (const id of ids) {
          const a = branchAngles.get(id) ?? 0;
          const isParent = (descCount.get(id) || 0) > 0;
          pos.set(id, { x: baseR * Math.cos(a), y: baseR * Math.sin(a), r: baseR, angle: a, depth: d });
          angleOf.set(id, a);
          labelSpec.set(id, {
            isFan: true,
            radialLabel: true,
            fontSize,
            dotR: isParent && d >= 3 ? Math.min(dotR + 1.0, 6.4) : dotR,
            maxLabelW,
            compactDead,
          });
        }
        bandMin.set(d, baseR);
        bandMax.set(d, baseR);
      }
    } else {
      const drCandidates = [0, -24, 24, -48, 48, -72, 72, -96, 96];
      for (let d = 2; d <= maxDepth; d++) {
        const ids = [...(nodesByDepth.get(d) || [])];
        ids.sort((a, b) => {
          const da = (descCount.get(a) || 0) > 0 ? 0 : 1;
          const db = (descCount.get(b) || 0) > 0 ? 0 : 1;
          if (da !== db) return da - db;
          return (branchAngles.get(a) ?? 0) - (branchAngles.get(b) ?? 0);
        });
        const baseR = R[d] || 0;
        const minAllowR = d === 2 ? Math.max((bandMax.get(1) || 0) + 120, baseR - 98) : Math.max((bandMax.get(d - 1) || 0) + 68, baseR - 102);
        let dMin = Infinity, dMax = -Infinity;

        for (const id of ids) {
          const p = graph.byId.get(id);
          const a = branchAngles.get(id) ?? 0;
          const dCount = descCount.get(id) || 0;
          const dead = K.isDeceased(p);
          const dotR = d === 2 ? 11 : dCount > 0 ? 7.5 : 5.6;
          const [first] = splitName2(K.getFullName(p));
          const display = (first || K.getFullName(p)) + (d === 2 && dCount > 0 ? ` (${dCount})` : "");
          const cls = d === 2 ? "r-label-mid" : dCount > 0 ? "r-label-parent" : "r-label";
          const tw = measureRadialWidth(display, cls);
          const ripW = dead ? 36 : 0;
          const naturalDir = Math.cos(a) < -0.02 ? -1 : 1;
          const tdList = tuckedDaughters.get(id) || [];
          const labelY = tdList.length ? -3 : 0;
          const maxDTw = tdList.reduce((mx, dg) => {
            const [df] = splitName2(K.getFullName(dg));
            const lbl = (K.isDeceased(dg) ? "† " : "") + (df || K.getFullName(dg));
            return Math.max(mx, measureRadialWidth(lbl, "r-label") + 16);
          }, 0);
          const extRightOrLeft = Math.max(dotR + 7 + ripW + tw + 4, maxDTw);
          const topPad = Math.max(dotR + 4, 10 - labelY);
          const botPad = tdList.length ? 15 + (tdList.length - 1) * 14 + 10 : Math.max(dotR + 4, 10 + labelY);

          let best = null;
          let bestOverlap = Infinity;
          const dirTries = Math.abs(Math.cos(a)) < 0.35 ? [naturalDir, -naturalDir] : [naturalDir];

          outerTry:
          for (const tryDir of dirTries) {
            for (const dr of drCandidates) {
              const rr = Math.max(minAllowR, baseR + dr);
              const cx = rr * Math.cos(a);
              const cy = rr * Math.sin(a);
              const box = tryDir > 0
                ? { x1: cx - dotR - 4, y1: cy - topPad, x2: cx + extRightOrLeft, y2: cy + botPad }
                : { x1: cx - extRightOrLeft, y1: cy - topPad, x2: cx + dotR + 4, y2: cy + botPad };
              let overlap = 0;
              for (const pb of placedBoxes) {
                if (boxesHit(box, pb)) overlap += calcOverlapArea(box, pb);
                if (overlap >= bestOverlap) break;
              }
              if (overlap === 0) {
                best = { rr, cx, cy, dir: tryDir, box };
                bestOverlap = 0;
                break outerTry;
              }
              if (overlap < bestOverlap) {
                bestOverlap = overlap;
                best = { rr, cx, cy, dir: tryDir, box };
              }
            }
          }
          const chosen = best || { rr: baseR, cx: baseR * Math.cos(a), cy: baseR * Math.sin(a), dir: naturalDir, box: null };
          pos.set(id, { x: chosen.cx, y: chosen.cy, r: chosen.rr, angle: a, depth: d });
          angleOf.set(id, a);
          labelSpec.set(id, { dir: chosen.dir, labelY });
          if (chosen.box) placedBoxes.push(chosen.box);
          if (chosen.rr < dMin) dMin = chosen.rr;
          if (chosen.rr > dMax) dMax = chosen.rr;
        }
        bandMin.set(d, Number.isFinite(dMin) ? dMin : baseR);
        bandMax.set(d, Number.isFinite(dMax) ? dMax : baseR);
      }
    }

    const cx = 0, cy = 0;
    const colorOf = (id) => {
      if (id === chosenPatriarchId || id === layoutRootId) return "#f5c96a";
      return branchOfPerson.get(id)?.color || "#55C9A5";
    };

    const dimActive = Boolean(activeBranchFilter);
    const belongsToHighlight = (id) => {
      if (!activeBranchFilter) return true;
      if (id === layoutRootId || id === activeBranchFilter) return true;
      const br = branchOfPerson.get(id);
      return br && String(br.founderId) === String(activeBranchFilter);
    };

    const gZones = el("g"); gZones.setAttribute("class", "gen-zones");
    const gRings = el("g"); gRings.setAttribute("class", "gen-rings");
    const gLinks = el("g"); gLinks.setAttribute("class", "links");
    const gLabels = el("g"); gLabels.setAttribute("class", "branch-banners");
    const gNodes = el("g"); gNodes.setAttribute("class", "nodes");
    group.append(gZones, gRings, gLabels, gLinks, gNodes);

    const wedgePath = (rIn, rOut, a1, a2) => {
      const ox1 = rOut * Math.cos(a1), oy1 = rOut * Math.sin(a1);
      const ox2 = rOut * Math.cos(a2), oy2 = rOut * Math.sin(a2);
      const large = a2 - a1 > Math.PI ? 1 : 0;
      if (rIn > 0) {
        const ix1 = rIn * Math.cos(a1), iy1 = rIn * Math.sin(a1);
        const ix2 = rIn * Math.cos(a2), iy2 = rIn * Math.sin(a2);
        return `M ${ox1.toFixed(1)} ${oy1.toFixed(1)} A ${rOut.toFixed(1)} ${rOut.toFixed(1)} 0 ${large} 1 ${ox2.toFixed(1)} ${oy2.toFixed(1)} L ${ix2.toFixed(1)} ${iy2.toFixed(1)} A ${rIn.toFixed(1)} ${rIn.toFixed(1)} 0 ${large} 0 ${ix1.toFixed(1)} ${iy1.toFixed(1)} Z`;
      }
      return `M 0 0 L ${ox1.toFixed(1)} ${oy1.toFixed(1)} A ${rOut.toFixed(1)} ${rOut.toFixed(1)} 0 ${large} 1 ${ox2.toFixed(1)} ${oy2.toFixed(1)} Z`;
    };

    const fanOuterR = isFan ? Math.round((R[maxDepth] || 320) + fanOuterRimPad) : 0;
    const zoneBands = isFan
      ? [[0, Math.max(108, (R[1] || 320) - 42), 1]]
      : [[0, R[1] || 320, 1]];
    let prevOut = zoneBands[0][1];
    for (let d = 1; d <= maxDepth; d++) {
      if (!isFan && d === 1) continue;
      const rOut = isFan
        ? (d < maxDepth ? Math.round(R[d + 1]) : fanOuterR)
        : (d < maxDepth
          ? Math.round(((bandMax.get(d) ?? R[d]) + (bandMin.get(d + 1) ?? R[d + 1])) / 2)
          : Math.round((bandMax.get(d) ?? R[d]) + 95));
      zoneBands.push([prevOut, rOut, Math.min(d + (isFan ? 1 : 0), 7)]);
      prevOut = rOut;
    }

    const fanArchA1 = -Math.PI * 0.99;
    const fanArchA2 = -Math.PI * 0.01;
    for (let i = zoneBands.length - 1; i >= 0; i--) {
      const [rIn, rOut, zoneIdx] = zoneBands[i];
      if (!isFan) {
        const band = el("path");
        band.setAttribute("class", `gen-zone gen-zone-${zoneIdx}`);
        band.setAttribute("fill-rule", "evenodd");
        const outerPath = `M 0 ${-rOut} A ${rOut} ${rOut} 0 1 0 0 ${rOut} A ${rOut} ${rOut} 0 1 0 0 ${-rOut} Z`;
        const innerPath = rIn > 0
          ? ` M 0 ${-rIn} A ${rIn} ${rIn} 0 1 1 0 ${rIn} A ${rIn} ${rIn} 0 1 1 0 ${-rIn} Z`
          : "";
        band.setAttribute("d", outerPath + innerPath);
        gZones.appendChild(band);
      } else {
        const band = el("path");
        band.setAttribute("class", `gen-zone gen-zone-${zoneIdx}`);
        band.setAttribute("d", wedgePath(rIn, rOut, fanArchA1, fanArchA2));
        gZones.appendChild(band);
      }
    }

    // Stained-glass branch sector wedges (so every lineage reads as a cohesive royal fan petal)
    if (isFan && maxDepth >= 1) {
      const wedgeGroup = el("g");
      wedgeGroup.setAttribute("class", "fan-wedges");
      for (let d = 1; d <= maxDepth; d++) {
        const rIn = d === 1 ? Math.max(110, R[1] - 42) : R[d];
        const rOut = d < maxDepth ? R[d + 1] : fanOuterR;
        const opacityCls = `fan-wedge-d${Math.min(d, 5)}`;
        for (const id of (nodesByDepth.get(d) || [])) {
          const sec = sectorOf.get(id);
          if (!sec || sec[1] - sec[0] < 0.0008) continue;
          const p = graph.byId.get(id);
          const isFem = K.normSex(p) === "F";
          const hi = belongsToHighlight(id);
          const col = isFem ? "#f472b6" : colorOf(id);
          const wPath = el("path");
          wPath.setAttribute(
            "class",
            `fan-wedge ${opacityCls}` + (isFem ? " is-female" : "") + (dimActive && !hi ? " is-dimmed" : ""),
          );
          wPath.style.setProperty("--wedge-color", col);
          wPath.setAttribute("d", wedgePath(rIn, rOut, sec[0], sec[1]));
          wedgeGroup.appendChild(wPath);
        }
      }
      // Subtle clan separator ribs radiating along the seams between depth-1 founder branches
      const ribIn = Math.max(106, R[1] - 48);
      for (let i = 0; i < rootKids.length; i++) {
        const sec = sectorOf.get(String(rootKids[i].id));
        if (!sec) continue;
        const edges = i === 0 ? [sec[0], sec[1]] : [sec[1]];
        for (const ang of edges) {
          const rib = el("line");
          rib.setAttribute("class", "fan-clan-rib");
          rib.setAttribute("x1", (ribIn * Math.cos(ang)).toFixed(1));
          rib.setAttribute("y1", (ribIn * Math.sin(ang)).toFixed(1));
          rib.setAttribute("x2", ((fanOuterR + 4) * Math.cos(ang)).toFixed(1));
          rib.setAttribute("y2", ((fanOuterR + 4) * Math.sin(ang)).toFixed(1));
          wedgeGroup.appendChild(rib);
        }
      }
      gZones.appendChild(wedgeGroup);

      // Ornate double-hairline outer frame rim enclosing the entire fan arch
      const rimOuter = el("path");
      rimOuter.setAttribute("class", "fan-outer-rim");
      rimOuter.setAttribute(
        "d",
        `M ${(fanOuterR * Math.cos(fanArchA1)).toFixed(1)} ${(fanOuterR * Math.sin(fanArchA1)).toFixed(1)} A ${fanOuterR} ${fanOuterR} 0 0 1 ${(fanOuterR * Math.cos(fanArchA2)).toFixed(1)} ${(fanOuterR * Math.sin(fanArchA2)).toFixed(1)}`,
      );
      gRings.appendChild(rimOuter);
      const rimAccentR = fanOuterR + 10;
      const rimAccent = el("path");
      rimAccent.setAttribute("class", "fan-outer-rim-accent");
      rimAccent.setAttribute(
        "d",
        `M ${(rimAccentR * Math.cos(fanArchA1)).toFixed(1)} ${(rimAccentR * Math.sin(fanArchA1)).toFixed(1)} A ${rimAccentR} ${rimAccentR} 0 0 1 ${(rimAccentR * Math.cos(fanArchA2)).toFixed(1)} ${(rimAccentR * Math.sin(fanArchA2)).toFixed(1)}`,
      );
      gRings.appendChild(rimAccent);
    }

    for (let d = 1; d <= maxDepth; d++) {
      const zoneIdx = Math.min(d, 7);
      if (!isFan) {
        const c = el("circle");
        c.setAttribute("class", `gen-ring gen-ring-${zoneIdx}` + (d === 1 ? " is-primary" : ""));
        c.setAttribute("cx", String(cx));
        c.setAttribute("cy", String(cy));
        c.setAttribute("r", String(R[d]));
        gRings.appendChild(c);
        const lbl = el("text");
        lbl.setAttribute("class", `gen-ring-label gen-ring-label-${zoneIdx}`);
        lbl.setAttribute("x", "0");
        lbl.setAttribute("y", String(d === 1 ? -R[1] - 48 : -(R[d]) - 14));
        lbl.setAttribute("text-anchor", "middle");
        lbl.textContent = tr("generationFmt", d + 1);
        gRings.appendChild(lbl);
      } else {
        const x1 = R[d] * Math.cos(fanArchA1), y1 = R[d] * Math.sin(fanArchA1);
        const x2 = R[d] * Math.cos(fanArchA2), y2 = R[d] * Math.sin(fanArchA2);
        const path = el("path");
        path.setAttribute("class", `gen-ring gen-ring-${zoneIdx}` + (d === 1 ? " is-primary" : ""));
        path.setAttribute("d", `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R[d].toFixed(1)} ${R[d].toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`);
        gRings.appendChild(path);

        // Place generation labels cleanly along both left and right open baseline edges
        const stepRoom = d < maxDepth ? (R[d + 1] - R[d]) : fanOuterRimPad;
        const genText = tr("generationFmt", d + 1);
        let genFs = Math.max(11, Math.min(20, Math.round((R[maxDepth] || 600) * 0.012)));
        if (measureCtx) {
          measureCtx.font = `700 ${genFs}px system-ui, "Segoe UI", sans-serif`;
          const gw = measureCtx.measureText(genText).width;
          if (gw > stepRoom * 0.80) genFs = Math.max(9.5, Math.floor(genFs * (stepRoom * 0.80) / gw));
        }
        const rNext = d < maxDepth ? R[d + 1] : fanOuterR;
        const labelR = (R[d] + rNext) / 2;
        for (const side of [-1, 1]) {
          const tick = el("line");
          tick.setAttribute("class", `gen-ring-tick gen-ring-${zoneIdx}`);
          tick.setAttribute("x1", (side * R[d]).toFixed(1));
          tick.setAttribute("y1", "0");
          tick.setAttribute("x2", (side * R[d]).toFixed(1));
          tick.setAttribute("y2", "14");
          gRings.appendChild(tick);

          const lbl = el("text");
          lbl.setAttribute("class", `gen-ring-label gen-ring-label-${zoneIdx} is-baseline`);
          lbl.style.fontSize = `${genFs}px`;
          lbl.setAttribute("x", (side * labelR).toFixed(1));
          lbl.setAttribute("y", String(22 + genFs * 0.55));
          lbl.setAttribute("text-anchor", "middle");
          lbl.textContent = genText;
          gRings.appendChild(lbl);
        }
      }
    }

    if (isFan) {
      const baseLine = el("line");
      baseLine.setAttribute("class", "fan-baseline");
      baseLine.setAttribute("x1", String(-(fanOuterR + 10)));
      baseLine.setAttribute("y1", "0");
      baseLine.setAttribute("x2", String(fanOuterR + 10));
      baseLine.setAttribute("y2", "0");
      gRings.appendChild(baseLine);

      const trunk = el("path");
      trunk.setAttribute("class", "fan-trunk");
      trunk.setAttribute("d", "M -42 128 Q -28 60 -16 0 L 16 0 Q 28 60 42 128 Q 0 112 -42 128 Z");
      gRings.appendChild(trunk);
    }

    const isGoldenHeir = (person, d) =>
      Boolean(person) && d >= 1 && d <= 3 && K.normSex(person) === "M" && (descCount.get(String(person.id)) || 0) > 0;

    let pulseIdx = 0;
    for (const [parentId, kids] of renderChildren) {
      const a = pos.get(parentId);
      if (!a) continue;
      for (const kid of kids) {
        const childId = String(kid.id);
        const b = pos.get(childId);
        if (!b) continue;
        const childPerson = graph.byId.get(childId);
        const childDeceased = K.isDeceased(childPerson);
        const golden = isGoldenHeir(childPerson, b.depth);
        const childFemale = K.normSex(childPerson) === "F";
        const col = golden ? "#f5c96a" : (isFan && childFemale ? "#f472b6" : colorOf(childId));
        const d = b.depth;
        const rMid = (a.r + b.r) / 2;
        const cp1r = isFan && d >= 2 ? a.r + (b.r - a.r) * 0.46 : rMid;
        const cp2r = isFan ? a.r + (b.r - a.r) * 0.50 : (a.r + (b.r - a.r) * 0.56);
        const cp1x = cp1r * Math.cos(a.angle);
        const cp1y = cp1r * Math.sin(a.angle);
        const cp2x = cp2r * Math.cos(b.angle);
        const cp2y = cp2r * Math.sin(b.angle);
        const dAttr = `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)} ${cp2x.toFixed(1)} ${cp2y.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        const path = el("path");
        const hi = belongsToHighlight(childId);
        path.setAttribute(
          "class",
          `link r-link r-depth-${Math.min(d, 5)}` +
            (golden ? " is-golden-heir-link" : "") +
            (isFan && childFemale ? " is-female-link" : "") +
            (childDeceased ? " is-deceased-link" : " is-living-link") +
            (dimActive && !hi ? " is-dimmed" : ""),
        );
        path.setAttribute("stroke", childDeceased ? "#ffffff" : col);
        path.setAttribute("d", dAttr);
        gLinks.appendChild(path);

        if (!childDeceased && (d <= 2 || graph.list.length <= 80)) {
          const pulse = el("path");
          pulse.setAttribute(
            "class",
            `link-flow-pulse r-pulse r-depth-${Math.min(d, 5)}` + (dimActive && !hi ? " is-dimmed" : ""),
          );
          pulse.style.setProperty("--pulse-color", col);
          pulse.style.animationDelay = `-${((pulseIdx++ % 12) * 0.24).toFixed(2)}s`;
          pulse.setAttribute("d", dAttr);
          gLinks.appendChild(pulse);
        }
      }
    }

    const ctx = { graph, K, chosenPatriarchId, colorOf, descCount, state, defs, nodeIdx: 0 };
    const extraPos = [];
    const orderedIds = [...depths.entries()].sort((a, b) => b[1] - a[1]);
    for (const [id, d] of orderedIds) {
      const pt = pos.get(id);
      if (!pt) continue;
      const hi = belongsToHighlight(id);
      const golden = isGoldenHeir(graph.byId.get(id), d);
      const spec = isFan ? { ...(labelSpec.get(id) || {}), isFan: true } : (labelSpec.get(id) || {});
      const nodeEl = buildRadialNode(ctx, id, pt.x, pt.y, pt.angle, d, hi, dimActive, golden, spec);
      if (nodeEl) gNodes.appendChild(nodeEl);

      const dList = tuckedDaughters.get(id) || [];
      if (dList.length) {
        const dir = spec.dir || (Math.cos(pt.angle) < -0.02 ? -1 : 1);
        const flip = dir < 0;
        const canQuickCheck = (person) => typeof state?.canQuickEdit === "function" && state.canQuickEdit(person);
        dList.forEach((dg, idx) => {
          const dgId = String(dg.id);
          const dgDead = K.isDeceased(dg);
          const [dfirst] = splitName2(K.getFullName(dg));
          let dx, dy;
          if (d === 0) {
            dx = pt.x + (idx - (dList.length - 1) / 2) * 78;
            dy = pt.y + 84;
          } else if (d === 1) {
            dx = pt.x + (idx - (dList.length - 1) / 2) * 68;
            dy = pt.y + 38;
          } else {
            dx = pt.x + dir * 13;
            dy = pt.y + 15 + idx * 14;
          }
          const chip = el("g");
          chip.setAttribute("class", "r-daughter-chip" + (dgDead ? " deceased" : "") + (dimActive && !hi ? " is-dimmed" : ""));
          chip.setAttribute("data-person-id", dgId);
          chip.setAttribute("transform", `translate(${dx.toFixed(1)},${dy.toFixed(1)})`);
          chip.setAttribute("role", "button");
          chip.setAttribute("tabindex", "0");
          chip.setAttribute("aria-label", K.getFullName(dg) + (dgDead ? " (†)" : ""));
          chip.style.setProperty("--branch", colorOf(dgId));
          const tick = el("path");
          tick.setAttribute("class", "r-daughter-tick" + (dgDead ? " is-deceased-link" : ""));
          tick.setAttribute("d", d <= 1
            ? `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)} L ${dx.toFixed(1)} ${dy.toFixed(1)}`
            : `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)} L ${pt.x.toFixed(1)} ${dy.toFixed(1)} L ${dx.toFixed(1)} ${dy.toFixed(1)}`);
          gLinks.appendChild(tick);

          const cdot = el("circle");
          cdot.setAttribute("class", "r-daughter-dot");
          cdot.setAttribute("r", d <= 1 ? "4" : "3.2");
          const labelTxt = (dgDead ? "† " : "") + (dfirst || K.getFullName(dg));
          const ctxt = el("text");
          ctxt.setAttribute("class", "r-daughter-label");
          if (d <= 1) {
            ctxt.setAttribute("text-anchor", "middle");
            ctxt.setAttribute("y", "13");
          } else {
            ctxt.setAttribute("x", flip ? "-7" : "7");
            ctxt.setAttribute("text-anchor", flip ? "end" : "start");
            ctxt.setAttribute("dominant-baseline", "central");
          }
          ctxt.textContent = labelTxt;
          chip.append(cdot, ctxt);
          const openDg = (e) => {
            e.stopPropagation();
            if (canQuickCheck(dg)) state?.onSelect?.(dg);
            else state?.onInfo?.(dg, chip);
          };
          chip.addEventListener("click", openDg);
          chip.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDg(e); }
          });
          gNodes.appendChild(chip);
          extraPos.push([dgId, { x: dx, y: dy }]);
        });
      }

      const ptList = attachedPartners.get(id) || [];
      ptList.forEach((entry, idx) => {
        const spId = String(entry.person.id);
        const tang = pt.angle + Math.PI / 2;
        const dist = (d === 0 ? 92 : d === 1 ? (isFan ? 74 : 82) : (isFan ? 18 : 24)) + idx * (isFan ? 14 : 18);
        const sx = pt.x + dist * Math.cos(tang);
        const sy = pt.y + dist * Math.sin(tang);
        const link = el("path");
        const unionDeceased = K.isDeceased(graph.byId.get(id)) || K.isDeceased(graph.byId.get(spId));
        link.setAttribute("class", "r-union-link" + (unionDeceased ? " is-deceased-union" : "") + (dimActive && !hi ? " is-dimmed" : ""));
        link.setAttribute("d", `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)} L ${sx.toFixed(1)} ${sy.toFixed(1)}`);
        gLinks.appendChild(link);
        const spOpts = isFan && d >= 1
          ? { ...spec, isFan: true, radialLabel: true }
          : { labelDir: spec.dir, isFan };
        const spEl = buildRadialNode(ctx, spId, sx, sy, pt.angle, Math.max(2, d + 1), hi, dimActive, false, spOpts);
        if (spEl) {
          spEl.classList.add(entry.isUnion ? "is-spouse" : "is-coparent");
          gNodes.appendChild(spEl);
        }
        extraPos.push([spId, { x: sx, y: sy }]);
      });
    }

    const nodePosMap = new Map([
      ...[...pos.entries()].map(([id, pt]) => [id, { x: pt.x, y: pt.y }]),
      ...extraPos,
    ]);
    const totalPlaced = pos.size + extraPos.length;
    window.FT_TREE_SHIFT = { x: 0, y: 0, rowHeight: 210, mode };
    window.FT_NODE_POS = nodePosMap;
    window.FT_LAST_COUNT = totalPlaced;
    if (typeof onRendered === "function") onRendered(totalPlaced);
    return { pos: nodePosMap, totalPlaced };
  }

  function buildSpanningModel(people, branches, savedRoot, K) {
    const graph = K.buildGraph(people);
    const chosenPatriarch = K.pickPatriarch(graph, savedRoot);
    if (!chosenPatriarch) return null;
    const chosenPatriarchId = String(chosenPatriarch.id);

    let layoutRootId = chosenPatriarchId;
    const seenAnc = new Set([chosenPatriarchId]);
    let hasAncestorsAbove = false;
    while (true) {
      const pInfo = graph.parentsOf.get(layoutRootId);
      const up = pInfo?.fatherId || pInfo?.legacyParentId || pInfo?.motherId || null;
      if (!up || seenAnc.has(up) || !graph.byId.has(up)) break;
      seenAnc.add(up);
      layoutRootId = up;
      hasAncestorsAbove = true;
    }

    const gens = K.computeGenerations(graph, layoutRootId);
    const { branchOfPerson } = K.computeBranchMap(graph, layoutRootId, branches);

    const placed = new Set();
    const attachedAsSpouse = new Set();
    const attachedAsCoParent = new Set();
    const treeChildren = new Map();
    const attachedPartners = new Map();
    const extraParentLinks = [];

    const queue = [layoutRootId];
    placed.add(layoutRootId);
    while (queue.length) {
      const curId = queue.shift();
      const partnerList = [];
      for (const u of graph.unionsOf.get(curId) || []) {
        const spId = String(u.partnerId);
        if (!placed.has(spId) && graph.byId.has(spId)) {
          placed.add(spId);
          attachedAsSpouse.add(spId);
          partnerList.push({ person: graph.byId.get(spId), union: u, isUnion: true });
        }
      }
      const kids = [];
      const addKid = (kid) => {
        const kidId = String(kid.id);
        if (placed.has(kidId)) return;
        placed.add(kidId);
        kids.push(kid);
        queue.push(kidId);
        const pInfo = graph.parentsOf.get(kidId);
        if (pInfo) {
          for (const otherId of [pInfo.fatherId, pInfo.motherId]) {
            if (!otherId || otherId === curId || !graph.byId.has(otherId)) continue;
            if (!placed.has(otherId)) {
              placed.add(otherId);
              attachedAsCoParent.add(otherId);
              partnerList.push({ person: graph.byId.get(otherId), union: null, isUnion: false });
            }
            extraParentLinks.push({ parentId: otherId, childId: kidId });
          }
        }
      };
      for (const kid of graph.paternalChildrenOf.get(curId) || []) addKid(kid);
      for (const kid of graph.childrenOf.get(curId) || []) {
        const pInfo = graph.parentsOf.get(String(kid.id));
        if (!pInfo?.fatherId || attachedAsSpouse.has(pInfo.fatherId) || attachedAsCoParent.has(pInfo.fatherId)) addKid(kid);
      }
      for (const pt of partnerList) {
        const ptId = String(pt.person.id);
        for (const kid of graph.childrenOf.get(ptId) || []) {
          const pInfo = graph.parentsOf.get(String(kid.id));
          if (!pInfo?.fatherId || pInfo.fatherId === ptId || pInfo.fatherId === curId) addKid(kid);
        }
      }
      attachedPartners.set(
        curId,
        partnerList.filter(({ person, isUnion }) => !isUnion || K.normSex(person) !== "F" || String(person.id) === chosenPatriarchId),
      );
      treeChildren.set(curId, kids);
    }

    const unlinkedPeople = graph.list.filter((p) => !placed.has(String(p.id)));
    return {
      layoutRootId,
      chosenPatriarchId,
      hasAncestorsAbove,
      graph,
      gens,
      branchOfPerson,
      treeChildren,
      attachedPartners,
      extraParentLinks,
      placed,
      unlinkedPeople,
    };
  }

  window.FTRadial = {
    splitName2,
    fitName,
    addText,
    formatDates,
    addRipBadge,
    buildRadialNode,
    renderRadialOrFan,
    buildSpanningModel,
  };
})();
