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

  async async function importBackupFromFile(file, { keepSession=false }={}){
    if(!file) throw new Error("NO_FILE");
    const text = await file.text();

    let obj = jparse(text, null);
    if(!obj) throw new Error("BAD_FORMAT");

    // ✅ Support NEW format: { meta, data:{ users, branches, people, prefs } }
    // ✅ Support OLD format: { users, branches, people } OR { data:{...} } without meta
    const data = (obj.data && typeof obj.data === "object") ? obj.data : obj;

    const users    = Array.isArray(data.users)    ? data.users    : [];
    const branches = Array.isArray(data.branches) ? data.branches : [];
    const people   = Array.isArray(data.people)   ? data.people   : [];

    if(users.length===0 && branches.length===0 && people.length===0){
      throw new Error("WRONG_APP");
    }

    jstore(USERS_KEY, users);
    jstore(BRANCHES_KEY, branches);
    jstore(PEOPLE_KEY, people);

    // Restore exported UI prefs (optional)
    const prefs = (data && data.prefs && typeof data.prefs === "object") ? data.prefs : null;
    if(prefs){
      Object.keys(prefs).forEach((k)=>{
        try{ localStorage.setItem(k, String(prefs[k])); }catch(e){}
      });
    }

    if(!keepSession){
      localStorage.removeItem(SESSION_KEY);
    }

    // Ensure gate won't block after restore
    localStorage.setItem(KEY_UNLOCK, "1");
    localStorage.setItem(KEY_ONBOARD, "1");
    localStorage.removeItem(KEY_DEMO);
    localStorage.setItem(KEY_PINLABEL, "RESTORED");

    return { users: users.length, branches: branches.length, people: people.length };
  }

  function goIndex(){
    try{
      const u = new URL(location.href);
      // supports /backup and /backup.html (and subfolders)
      u.pathname = u.pathname.replace(/backup(?:\.html)?\/?$/i, "index.html");
      u.search = "";
      u.hash = "";
      location.replace(u.toString());
    }catch{
      location.replace("/index.html");
    }
  }

  function goGate(){
    try{
      const u = new URL(location.href);
      // supports /backup and /backup.html (and subfolders)
      u.pathname = u.pathname.replace(/backup(?:\.html)?\/?$/i, "gate");
      u.search = "";
      u.hash = "";
      location.replace(u.toString());
    }catch{
      location.replace("/gate");
    }
  }

  document.addEventListener("DOMContentLoaded", ()=>{
    $("btn-back")?.addEventListener("click", (e)=>{ e.preventDefault(); goGate(); });

    $("btn-restore")?.addEventListener("click", async (e)=>{
      e.preventDefault();
      note("");

      const file = $("backup-file")?.files?.[0] || null;
      const keep = !!$("keep-session")?.checked;
      if(!file){ note("Ընտրեք backup .json ֆայլը"); return; }

      try{
        note("⏳ Վերականգնում ենք...");
        const r = await importBackupFromFile(file, { keepSession: keep });
        note(`✅ Վերականգնվեց • people=${r.people}, branches=${r.branches}, users=${r.users}`);
        setTimeout(()=>goIndex(), 250);
      }catch(err){
        console.error(err);
        let msg = "❌ Չստացվեց վերականգնել";
        const code = String(err?.message || "");
        if(code === "BAD_FORMAT") msg = "❌ Backup ֆայլի ձևաչափը սխալ է";
        else if(code === "WRONG_APP") msg = "❌ Սա Տոհմածառի backup չէ";
        else if(code === "VERSION_MISMATCH") msg = "❌ Backup-ի տարբերակը չի համապատասխանում";
        note(msg);
      }finally{
        const inp = $("backup-file");
        if(inp) inp.value = "";
      }
    });
  });
})();
