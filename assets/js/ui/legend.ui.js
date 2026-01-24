// assets/js/ui/legend.ui.js
(function () {
  const $ = (s) => document.querySelector(s);

  function rebuild(people) {
    const list = $("#legend-list");
    if (!list) return;

    const branches =
      (window.FTAppState && window.FTAppState.getBranches && window.FTAppState.getBranches()) ||
      (window.FT && Array.isArray(window.FT.branches) ? window.FT.branches : []);

    const branchByClan = new Map((branches || []).map((b) => [b.clan, b]));

    // root = Martiros (parentId === null)
    const mart = (people || []).find((p) => p.parentId === null);
    const heads = mart ? (people || []).filter((p) => p.parentId === mart.id) : [];

    // եթե mart չկա՝ fallback: հավաքիր բոլոր clan-երը, որ ցուցակը չդատարկվի
    const counts = new Map();

    function ensureClan(clan, nameGuess) {
      if (!clan) return;
      if (counts.has(clan)) return;
      const bi = branchByClan.get(clan);
      counts.set(clan, {
        clan,
        // Prefer current head name (nameGuess) so rename reflects immediately.
        name: nameGuess || bi?.name || clan,
        color: bi?.color || "#999999",
        all: 0,
        living: 0,
      });
    }

    if (heads.length) {
      for (const h of heads) ensureClan(h.clan, h.name);
    } else {
      // fallback: վերցրու բոլոր clan-երը
      for (const p of people || []) ensureClan(p.clan, p.name);
    }

    // v9.2: For clan counters, treat females like "non-lineage" members
    // (same idea as deceased: visible in tree, but not counted in branch totals).
    const isFemale = (p) => {
      const v = p && (p.sex ?? p.gender ?? p.g);
      const s = String(v ?? "").trim().toLowerCase();
      return s === "f" || s === "female" || s === "woman" || s === "կին" || s === "աղջիկ";
    };

    for (const p of people || []) {
      if (!p.clan || !counts.has(p.clan)) continue;
      // Exclude females from totals (but keep them visible in the tree)
      if (isFemale(p)) continue;
      const c = counts.get(p.clan);
      c.all++;
      if (!p.deceased) c.living++;
    }

    const arr = [...counts.values()].sort(
      (a, b) => (b.all - a.all) || (a.name || "").localeCompare(b.name || "")
    );

    list.innerHTML = "";
    for (const c of arr) {
      const div = document.createElement("div");
      div.className = "legend-item";
      div.innerHTML = `
        <div class="legend-left">
          <span class="dot" style="background:${c.color}"></span>
          <span>${c.name}</span>
        </div>
        <div class="counts">${c.living}/${c.all}</div>
      `;
      list.appendChild(div);
    }
  }

  window.FTAppUI = window.FTAppUI || {};
  window.FTAppUI.legend = { rebuild };
})();
