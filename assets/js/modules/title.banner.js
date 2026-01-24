// assets/js/modules/title.banner.js
// Updates the top subtitle based on current Root person (from localStorage or seed).
(function(){
  const $ = (s)=>document.querySelector(s);

  function formatSubtitle(root){
    if(!root) return "";
    const y = (root.birthYear != null && root.birthYear !== "") ? " (" + root.birthYear + ")" : "";
    return String((root.name || "") + y).trim();
  }

  function getRoot(){
    const people = window.FTAppState?.getPeople?.() || window.FT?.people || [];
    if(!Array.isArray(people)) return null;
    return people.find(p=>p && p.parentId === null) || null;
  }

  function update(){
    const el = $("#title-banner .subtitle");
    if(!el) return;
    const root = getRoot();
    const txt = formatSubtitle(root);
    if(txt) el.textContent = txt;
  }

  const onReady = (fn)=> (document.readyState !== "loading")
    ? fn()
    : document.addEventListener("DOMContentLoaded", fn, { once:true });

  onReady(()=>{
    update();
    // After boot scripts load, people might switch from seed to localStorage.
    setTimeout(update, 200);
    setTimeout(update, 900);
  });

  // Optional custom event hooks (safe no-op if never fired)
  window.addEventListener("ft:people", update);
  window.addEventListener("storage", (e)=>{
    if(e && (e.key === "ft_people_v1")) update();
  });
})();
