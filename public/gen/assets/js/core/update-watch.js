/* assets/js/core/update-watch.js
   Live pre-update & 30-second countdown watcher across Desktop & Mobile GEN views.
   - Polls /api/gen/version (visibility-aware; 0 requests in hidden tabs).
   - When a Git tag / cPanel update starts, announces to ALL users immediately,
     saves pending local edits via FTGenSync.pushNow(), shows a live 30s countdown,
     and reloads cleanly after the server finishes restarting on the new build.
*/
(function () {
  "use strict";

  const POLL_MS = 10_000;
  const DEFAULT_PREPARE_SEC = 30;
  const READY_COUNTDOWN_SEC = 4;

  const FALLBACK_TEXT = {
    updatePreparingCountdown: (sec) =>
      `⏳ Կա նոր թարմացում․ տվյալները պահպանվում են, կայքը կթարմացվի ${sec} վայրկյանում…`,
    updatePreparingApplying: "⏳ Տվյալները պահպանված են․ տեղադրվում է նոր տարբերակը, խնդրում ենք սպասել…",
    updateReadyBanner: (sec) => `✨ Թարմացումը պատրաստ է․ վերաբեռնվում է (${sec} վ)…`,
    updateModalOpenHint: "✨ Առկա է նոր թարմացում․ ավարտեք կամ փակեք պատուհանը՝ թարմացնելու համար",
    saveFailed: "Փոփոխությունները չեն պահպանվել։ Ստուգեք կապը և կրկին փորձեք։",
    updateRefreshNow: "Թարմացնել հիմա",
  };
  const tr = (k, ...a) => {
    if (window.FTI18N?.t) {
      const val = window.FTI18N.t(k, ...a);
      if (val && val !== k && !k.startsWith("updatePreparing")) return val;
    }
    const fb = FALLBACK_TEXT[k];
    return typeof fb === "function" ? fb(...a) : (fb || k);
  };

  let initialBuildId = null;
  let sawPreparingNotice = false;
  let readyPhase = false;
  let reloading = false;
  let savedForUpdate = false;
  let prepareReloadAt = null;
  let prepareTimer = null;
  let countdown = READY_COUNTDOWN_SEC;
  let countdownTimer = null;
  let pollTimer = null;
  let waitingWorker = null;
  let bannerEl = null;

  function hasOpenEditorModal() {
    const deskSelectors = ["#editModal", "#linksModal", "#shareModal", "#usersModal"];
    for (const s of deskSelectors) {
      const el = document.querySelector(s);
      if (el && !el.classList.contains("hidden")) return true;
    }
    const mobSelectors = ["#mAddModal", "#mConfirmModal", "#mCollabModal", "#mShareModal"];
    for (const s of mobSelectors) {
      const el = document.querySelector(s);
      if (el && el.classList.contains("is-open")) return true;
    }
    return false;
  }

  function ensureBanner() {
    if (bannerEl && document.body?.contains(bannerEl)) return bannerEl;
    const el = document.createElement("div");
    el.id = "ft-update-banner";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.hidden = true;

    const icon = document.createElement("span");
    icon.className = "ft-upd-dot";
    icon.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.className = "ft-upd-text";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ft-upd-btn";
    btn.hidden = true;
    btn.addEventListener("click", applyUpdateReload);

    el.append(icon, text, btn);
    document.body?.appendChild(el);
    bannerEl = el;
    return el;
  }

  function stopPrepareTimer() {
    if (prepareTimer) {
      clearInterval(prepareTimer);
      prepareTimer = null;
    }
  }

  function hideBanner() {
    stopPrepareTimer();
    savedForUpdate = false;
    prepareReloadAt = null;
    if (!bannerEl) return;
    bannerEl.hidden = true;
    bannerEl.dataset.phase = "";
  }

  function renderPreparingTick() {
    const el = ensureBanner();
    el.dataset.phase = "preparing";
    el.hidden = false;
    const btn = el.querySelector(".ft-upd-btn");
    if (btn) btn.hidden = true;
    const textEl = el.querySelector(".ft-upd-text");
    const remain = prepareReloadAt ? Math.ceil((prepareReloadAt - Date.now()) / 1000) : DEFAULT_PREPARE_SEC;
    if (remain > 0) {
      textEl.textContent = tr("updatePreparingCountdown", remain);
    } else {
      textEl.textContent = tr("updatePreparingApplying");
    }
  }

  function showPreparingBanner(notice) {
    const sec = Number(notice?.countdownSec) > 0 ? Number(notice.countdownSec) : DEFAULT_PREPARE_SEC;
    if (notice?.reloadAt && Number.isFinite(Number(notice.reloadAt))) {
      prepareReloadAt = Number(notice.reloadAt);
    } else if (!prepareReloadAt) {
      prepareReloadAt = Date.now() + sec * 1000;
    }
    if (!savedForUpdate) {
      savedForUpdate = true;
      // Save any pending local changes immediately when the 30s update window begins
      try { window.FTGenSync?.pushNow?.(); } catch {}
    }
    renderPreparingTick();
    if (!prepareTimer) {
      prepareTimer = setInterval(renderPreparingTick, 1000);
    }
  }

  async function applyUpdateReload() {
    if (reloading || hasOpenEditorModal()) return;
    reloading = true;
    stopPrepareTimer();
    try {
      const result = await window.FTGenSync?.pushNow?.();
      if (result?.ok === false) throw new Error("Pending changes");
    } catch {
      clearInterval(countdownTimer);
      countdownTimer = null;
      reloading = false;
      ensureBanner().querySelector(".ft-upd-text").textContent = tr("saveFailed");
      return;
    }
    if (hasOpenEditorModal()) {
      reloading = false;
      renderReadyBanner();
      return;
    }
    clearInterval(countdownTimer);
    countdownTimer = null;
    try { waitingWorker?.postMessage?.({ type: "SKIP_WAITING" }); } catch {}
    location.reload();
  }

  function renderReadyBanner() {
    const el = ensureBanner();
    el.dataset.phase = "ready";
    el.hidden = false;
    const textEl = el.querySelector(".ft-upd-text");
    const btnEl = el.querySelector(".ft-upd-btn");
    btnEl.textContent = tr("updateRefreshNow");
    btnEl.hidden = false;

    if (hasOpenEditorModal()) {
      btnEl.hidden = true;
      textEl.textContent = tr("updateModalOpenHint");
      return;
    }
    textEl.textContent = tr("updateReadyBanner", Math.max(1, countdown));
  }

  function triggerUpdateReady(worker) {
    if (worker) waitingWorker = worker;
    if (readyPhase) return;
    stopPrepareTimer();
    readyPhase = true;
    sawPreparingNotice = false;
    countdown = READY_COUNTDOWN_SEC;
    try { window.FTGenSync?.pushNow?.(); } catch {}
    renderReadyBanner();

    countdownTimer = setInterval(() => {
      if (reloading) return;
      if (hasOpenEditorModal()) {
        countdown = READY_COUNTDOWN_SEC;
        renderReadyBanner();
        return;
      }
      countdown -= 1;
      if (countdown <= 0) {
        applyUpdateReload();
        return;
      }
      renderReadyBanner();
    }, 1000);
  }

  async function checkNow(force) {
    if (!document.body || readyPhase) return null;
    if (!force && document.hidden) return null;
    try {
      const res = await fetch("/api/gen/version", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) return null;
      const data = await res.json().catch(() => null);
      if (!data || data.ok !== true) return null;

      if (readyPhase) return data;
      if (!initialBuildId && typeof data.buildId === "string" && data.buildId) {
        initialBuildId = data.buildId;
      } else if (initialBuildId && typeof data.buildId === "string" && data.buildId && data.buildId !== initialBuildId) {
        triggerUpdateReady(null);
        return data;
      }

      if (data.notice?.active) {
        sawPreparingNotice = true;
        showPreparingBanner(data.notice);
      } else {
        // Clearing a notice can also mean rollback. Wait for a changed build ID.
        sawPreparingNotice = false;
        hideBanner();
      }
      return data;
    } catch {
      return null;
    }
  }

  async function sendNotice(payload) {
    const res = await fetch("/api/gen/version", {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok !== true) {
      throw new Error(data?.error || "Չհաջողվեց թարմացնել ծանուցումը։");
    }
    if (data.notice?.active) {
      sawPreparingNotice = true;
      showPreparingBanner(data.notice);
    } else {
      sawPreparingNotice = false;
      hideBanner();
    }
    return data;
  }

  function start() {
    if (pollTimer) clearInterval(pollTimer);
    setTimeout(() => checkNow(true), 1800);
    pollTimer = setInterval(() => checkNow(false), POLL_MS);
  }

  window.addEventListener("ft:sw-update", (e) => {
    const worker = e?.detail?.worker || e?.detail?.registration?.waiting || null;
    triggerUpdateReady(worker);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) checkNow(true);
  });
  window.addEventListener("online", () => checkNow(true));

  window.FTUpdateWatch = {
    checkNow: () => checkNow(true),
    announce: (message, minutes = 2, countdownSec = DEFAULT_PREPARE_SEC) =>
      sendNotice({ action: "announce", message, minutes, countdownSec }),
    clear: () => sendNotice({ action: "clear" }),
    getState: () => ({ initialBuildId, readyPhase, sawPreparingNotice, countdown, prepareReloadAt }),
  };

  if (document.readyState !== "loading") start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
})();
