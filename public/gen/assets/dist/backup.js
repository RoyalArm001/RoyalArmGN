/* === js/bg.preset.js === */
// assets/js/bg.preset.js
// Applies selected background animation preset (bg-1..bg-4) across all pages.
(function(){
  const KEY = "ft_bg_preset_v1"; // values: 1|2|3|4
  function apply(){
    const v = String(localStorage.getItem(KEY) || "1");
    const html = document.documentElement;
    html.classList.toggle("anim-off", localStorage.getItem("ft_anim_on") === "0");
    html.classList.remove("bg-1","bg-2","bg-3","bg-4");
    html.classList.add(v==="2"?"bg-2":v==="3"?"bg-3":v==="4"?"bg-4":"bg-1");
  }
  window.addEventListener("storage", (e)=>{ if(e.key===KEY || e.key==="ft_anim_on") apply(); });
  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded", apply);
  }else{
    apply();
  }
  // expose helper for settings UI
  window.FT_applyBgPreset = apply;
})();
;
/* === js/modules/users.js === */
(function () {
  "use strict";

  async function apiJson(url, opts) {
    const res = await fetch(url, Object.assign({
      credentials: "same-origin",
      cache: "no-store",
      signal: AbortSignal.timeout(30000),
      headers: { "Content-Type": "application/json" },
    }, opts || {}));
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok !== true) {
      const err = new Error(data?.error || "Սերվերի պատասխանը սխալ է։");
      err.status = res.status;
      throw err;
    }
    return data;
  }

  window.FTUsers = {
    ensureAdminHard: function () {},
    ensureDefaults: function () {},
    listAll: function () { return []; },
    listActive: function () { return []; },
    getUser: function () { return null; },
    async authenticate(identifier, password) {
      return apiJson("/api/gen/auth/login", {
        method: "POST",
        body: JSON.stringify({ identifier, password }),
      });
    },
    async register({ username, email, fullName, password, policyVersion }) {
      return apiJson("/api/gen/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, email, fullName, password, policyVersion }),
      });
    },
    async forgotPassword(identifier) {
      return apiJson("/api/gen/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ identifier }),
      });
    },
    async resetPassword(token, password) {
      return apiJson("/api/gen/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password }),
      });
    },
    async logout() {
      return apiJson("/api/gen/auth/logout", { method: "POST" });
    },
    async me() {
      return apiJson("/api/gen/auth/me", { method: "GET" });
    },
    async fetchTree() {
      return await apiJson("/api/gen/tree", { method: "GET" });
    },
    async saveTree(people, branches, userId, expectedUpdatedAt, rootId) {
      const payload = { people, branches, userId };
      if (typeof expectedUpdatedAt === "number" && Number.isFinite(expectedUpdatedAt)) {
        payload.expectedUpdatedAt = expectedUpdatedAt;
      }
      if (rootId) payload.rootId = rootId;
      return await apiJson("/api/gen/tree", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
    async exportBackup() {
      return await apiJson("/api/gen/backup", { method: "GET" });
    },
    async restoreBackup(backup) {
      return await apiJson("/api/gen/backup", {
        method: "POST",
        body: JSON.stringify({ backup }),
      });
    },
    async listCollaborators() {
      return await apiJson("/api/gen/collaborators", { method: "GET" });
    },
    async manageCollaborators(payload) {
      return await apiJson("/api/gen/collaborators", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },
  };
})();
;
/* === js/backup.page.js === */
(() => {
  "use strict";
  const get = (id) => document.getElementById(id);
  const btnExport = get("btn-export");
  const exportNote = get("export-note");
  const button = get("btn-restore");
  const note = get("restore-note");

  function homeUrl() {
    if (new URLSearchParams(location.search).get("view") === "mobile") return "/gen/mobile.html";
    return location.pathname.startsWith("/gen/") ? "/gen/index.html" : "/";
  }

  get("btn-back").onclick = () => location.replace(homeUrl());

  if (btnExport) {
    btnExport.onclick = async () => {
      btnExport.disabled = true;
      exportNote.textContent = "";
      try {
        const res = await window.FTUsers.exportBackup();
        const backup = res.backup;
        const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        const ts = new Date().toISOString().replace(/[:.]/g, "-");
        a.href = URL.createObjectURL(blob);
        a.download = `royalarm-gen-backup-${ts}.json`;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
        exportNote.textContent = `Ներբեռնվեց ✅ (${backup.data.people.length} անձ, ${backup.data.branches.length} ճյուղ)`;
      } catch (err) {
        if (err.status === 401) return location.replace("/login");
        exportNote.textContent = err.message || "Չհաջողվեց արտահանել պահուստային ֆայլը։";
      } finally {
        btnExport.disabled = false;
      }
    };
  }

  button.onclick = async () => {
    const file = get("backup-file").files[0];
    if (!file) {
      note.textContent = "Ընտրեք պահուստային ֆայլը։";
      return;
    }
    button.disabled = true;
    note.textContent = "";
    try {
      const backup = JSON.parse(await file.text());
      const { people, branches = [] } = backup?.data || {};
      const app = backup?.meta?.app;
      const ver = backup?.meta?.version;
      if (
        (ver !== 1 && ver !== 2) ||
        (app && !["royalarm-gen", "tohmatsar", "tohmatsar-local", "tohmatsar-pwa"].includes(app)) ||
        !Array.isArray(people) || !people.length ||
        !people.every((p) => p?.id != null && typeof p.name === "string") ||
        !Array.isArray(branches) || !branches.every((b) => b && typeof b === "object")
      ) {
        note.textContent = "Տոհմածառի պահուստային ֆայլը վավեր չէ։";
        return;
      }
      const { user } = await window.FTUsers.me();
      if (!user) return location.replace("/login");
      if (!confirm("Փոխարինե՞լ " + user.username + " հաշվի տոհմածառը։ Ֆայլում կա " + people.length + " անձ։")) return;
      const restored = await window.FTUsers.restoreBackup(backup);
      note.textContent = `Վերականգնվեց ✅ (${restored.restored} անձ)։ Վերադարձ…`;
      setTimeout(() => location.replace(homeUrl()), 400);
    } catch (err) {
      if (err.status === 401 || err.status === 409) return location.replace("/login");
      note.textContent = err.message || "Չհաջողվեց վերականգնել տոհմածառը։ Ստուգեք ֆայլը և կապը։";
    } finally {
      button.disabled = false;
    }
  };
})();
;
/* === js/register-sw.js === */
(function () {
  const host = location.hostname;
  if (host !== "gen.royalarm.uk" || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/gen/sw.js", { scope: "/gen/" }).then((reg) => {
      const notify = (worker) => {
        window.dispatchEvent(new CustomEvent("ft:sw-update", { detail: { registration: reg, worker } }));
      };
      if (reg.waiting && navigator.serviceWorker.controller) notify(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const next = reg.installing;
        if (!next) return;
        next.addEventListener("statechange", () => {
          if (next.state === "installed" && navigator.serviceWorker.controller) notify(next);
        });
      });
    }).catch(() => {});
  });
})();
;
