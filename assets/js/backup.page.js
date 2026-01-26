// assets/js/backup.page.js
// Standalone Quick Restore page (Backup Import) — no login/pass/pin
(function(){
  "use strict";

  const PEOPLE_KEY   = "ft_people_v1";
  const BRANCHES_KEY = "ft_branches_v1";
  const USERS_KEY    = "ft_users_v1";
  const SESSION_KEY  = "ft_session_v1";

  // Gate flags (so index opens directly after restore)
  const KEY_UNLOCK   = "ft_gate_unlocked_v1";
  const KEY_DEMO     = "ft_demo_mode_v1";
  const KEY_PINLABEL = "ft_gate_pin_label_v1";
  const KEY_ONBOARD  = "ft_onboard_done_v1";

  const $ = (id)=>document.getElementById(id);
  const note = (t)=>{ const el=$("restore-note"); if(el) el.textContent = t || ""; };
  const jparse = (s, fb=null)=>{ try{ return JSON.parse(s); }catch{ return fb; } };
  const jstore = (k, v)=>localStorage.setItem(k, JSON.stringify(v));

  function readFileAsText(file){
    // Compatibility: use FileReader for older browsers; fallback to file.text() when available
    return new Promise((resolve, reject)=>{
      try{
        if(file && typeof file.text === "function"){
          file.text().then(resolve).catch(()=>{
            const r = new FileReader();
            r.onerror = ()=>reject(new Error("READ_FAIL"));
            r.onload = ()=>resolve(String(r.result||""));
            r.readAsText(file);
          });
          return;
        }
        const r = new FileReader();
        r.onerror = ()=>reject(new Error("READ_FAIL"));
        r.onload = ()=>resolve(String(r.result||""));
        r.readAsText(file);
      }catch(e){ reject(e); }
    });
  }

  function importBackupFromFile(file, opts){
    opts = opts || {};
    const keepSession = !!opts.keepSession;
    if(!file) return Promise.reject(new Error("NO_FILE"));
    return readFileAsText(file).then((text)=>{
      const obj = jparse(text, null);
      if(!obj || !obj.meta || !obj.data) throw new Error("BAD_FORMAT");
      if(String(obj.meta.app||"").toLowerCase() !== "tohmatsar") throw new Error("WRONG_APP");

      // version gate (soft)
      const v = String(obj.meta.version||"");
      if(v && !/^v?9\./.test(v)) throw new Error("VERSION_MISMATCH");

      const data = obj.data || {};
      const people = Array.isArray(data.people) ? data.people : [];
      const branches = Array.isArray(data.branches) ? data.branches : [];
      const users = Array.isArray(data.users) ? data.users : [];

      // restore
      jstore("ft_people_v1", people);
      jstore("ft_branches_v1", branches);
      jstore("ft_users_v1", users);
      if(!keepSession){
        // clear gate/session state
        try{ localStorage.removeItem("ft_pin_ok_v1"); }catch{}
      }

      return { people: people.length, branches: branches.length, users: users.length };
    });
  }

  function goIndex(){
    try{
      const u = new URL(location.href);
      // works even if site is hosted in subfolder
      u.pathname = u.pathname.replace(/backup\.html$/i, "index.html");
      u.search = "";
      u.hash = "";
      location.replace(u.toString());
    }catch{
      location.replace("index.html");
    }
  }

  function goGate(){
    try{
      const u = new URL(location.href);
      u.pathname = u.pathname.replace(/backup\.html$/i, "gate.html");
      u.search = "";
      u.hash = "";
      location.href = u.toString();
    }catch{
      location.href = "gate.html";
    }
  }

  document.addEventListener("DOMContentLoaded", ()=>{
    $("btn-back")?.addEventListener("click", (e)=>{ e.preventDefault(); goGate(); });

    $("btn-restore")?.addEventListener("click", (e)=>{
      e.preventDefault();
      note("");

      const file = $("backup-file")?.files?.[0] || null;
      const keep = !!$("keep-session")?.checked;
      if(!file){ note("Ընտրեք backup .json ֆայլը"); return; }

      note("⏳ Վերականգնում ենք...");
      importBackupFromFile(file, { keepSession: keep })
        .then((r)=>{
          note(`✅ Վերականգնվեց • people=${r.people}, branches=${r.branches}, users=${r.users}`);
          setTimeout(()=>goIndex(), 250);
        })
        .catch((err)=>{
          console.error(err);
          let msg = "❌ Չստացվեց վերականգնել";
          const code = String(err?.message || "");
          if(code === "BAD_FORMAT") msg = "❌ Backup ֆայլի ձևաչափը սխալ է";
          else if(code === "WRONG_APP") msg = "❌ Սա Տոհմածառի backup չէ";
          else if(code === "VERSION_MISMATCH") msg = "❌ Backup-ի տարբերակը չի համապատասխանում";
          note(msg);
        })
        .finally(()=>{
          const inp = $("backup-file");
          if(inp) inp.value = "";
        });
    });
  });
})();