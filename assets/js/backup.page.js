// assets/js/backup.page.js
// Standalone Quick Restore page (Backup Import) — no login/pass/pin
// ✅ Mobile-safe (no async/await syntax requirements), accepts multiple app ids.
(function () {
  "use strict";

  const PEOPLE_KEY   = "ft_people_v1";
  const BRANCHES_KEY = "ft_branches_v1";
  const USERS_KEY    = "ft_users_v1";
  const SESSION_KEY  = "ft_session_v1";

  // Gate flags (so index opens directly after restore)
  const KEY_UNLOCK   = "ft_gate_unlocked_v1";
  const KEY_ONBOARD  = "ft_onboard_done_v1";
  const KEY_DEMO     = "ft_demo_mode_v1";
  const KEY_PINLABEL = "ft_pin_label_v1";

  const ALLOWED_APPS = {
    "tohmatsar-local": true,
    "tohmatsar": true,
    "tohmatsar-pwa": true
  };

  function $(id){ return document.getElementById(id); }

  function note(msg){
    const el = $("backup-note");
    if(!el) { try{ alert(msg); }catch(e){}; return; }
    el.textContent = msg;
    el.style.opacity = "1";
  }

  function jparse(txt, fallback){
    try { return JSON.parse(txt); } catch(e){ return fallback; }
  }

  function jstore(key, obj){
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch(e){}
  }

  function readFileAsText(file){
    return new Promise(function(resolve, reject){
      try{
        const r = new FileReader();
        r.onerror = function(){ reject(new Error("READ_FAIL")); };
        r.onload  = function(){ resolve(String(r.result || "")); };
        r.readAsText(file);
      }catch(e){ reject(e); }
    });
  }

  function importBackupObject(obj, opts){
    opts = opts || {};
    const keepSession = !!opts.keepSession;

    if(!obj || !obj.meta || !obj.data) throw new Error("BAD_FORMAT");

    // App check (soft but strict if provided)
    const app = obj.meta.app;
    if(app && !ALLOWED_APPS[String(app)]) throw new Error("WRONG_APP");

    // Version check (v1)
    const ver = Number(obj.meta.version);
    if(ver !== 1) throw new Error("VERSION_MISMATCH");

    const users    = Array.isArray(obj.data.users)    ? obj.data.users    : [];
    const branches = Array.isArray(obj.data.branches) ? obj.data.branches : [];
    const people   = Array.isArray(obj.data.people)   ? obj.data.people   : [];

    jstore(USERS_KEY, users);
    jstore(BRANCHES_KEY, branches);
    jstore(PEOPLE_KEY, people);

    // Restore exported UI prefs (optional)
    const prefs = (obj.data && obj.data.prefs && typeof obj.data.prefs === "object") ? obj.data.prefs : null;
    if(prefs){
      Object.keys(prefs).forEach(function(k){
        try{ localStorage.setItem(k, String(prefs[k])); }catch(e){}
      });
    }

    if(!keepSession){
      try{ localStorage.removeItem(SESSION_KEY); }catch(e){}
    }

    // Ensure gate won't block after restore
    try{ localStorage.setItem(KEY_UNLOCK, "1"); }catch(e){}
    try{ localStorage.setItem(KEY_ONBOARD, "1"); }catch(e){}
    try{ localStorage.removeItem(KEY_DEMO); }catch(e){}
    try{ localStorage.setItem(KEY_PINLABEL, "RESTORED"); }catch(e){}

    return { users: users.length, branches: branches.length, people: people.length };
  }

  function doImport(file){
    if(!file) return Promise.reject(new Error("NO_FILE"));
    return readFileAsText(file).then(function(text){
      // Remove UTF-8 BOM if present
      if(text && text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
      const obj = jparse(text, null);
      return importBackupObject(obj, { keepSession: false });
    });
  }

  function go(href){
    try{
      // small delay so note can render
      setTimeout(function(){ location.href = href; }, 120);
    }catch(e){}
  }

  function bind(){
    const btn = $("btnRestore");
    const inp = $("backup-file");
    if(!btn || !inp) return;

    btn.addEventListener("click", function(){
      const f = (inp.files && inp.files[0]) ? inp.files[0] : null;
      note("⏳ Վերականգնում...");
      doImport(f).then(function(res){
        note("✅ Վերականգնվեց ("+res.people+" մարդ)");
        go("mobile.html");
      }).catch(function(err){
        let msg = "❌ Չստացվեց վերականգնել";
        const code = String(err && err.message ? err.message : "");
        if(code === "BAD_FORMAT") msg = "❌ Backup ֆայլի ձևաչափը սխալ է";
        else if(code === "WRONG_APP") msg = "❌ Սա Տոհմածառի backup չէ";
        else if(code === "VERSION_MISMATCH") msg = "❌ Backup-ի տարբերակը չի համապատասխանում";
        else if(code === "NO_FILE") msg = "❌ Ընտրիր backup ֆայլը";
        note(msg);
      });
    });
  }

  // boot
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();

})();