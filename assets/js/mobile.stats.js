/* assets/js/mobile.stats.js */
(function(){
  'use strict';

  const LS_PEOPLE = 'ft_people_v1';

  function jparse(s, fallback){ try{return JSON.parse(s);}catch{ return fallback; } }

  function normGender(p){
    const g = (p && (p.gender ?? p.sex ?? p.g ?? '')).toString().trim().toLowerCase();
    if(!g) return 'u';
    if(g==='f' || g==='female' || g.includes('կին') || g.includes('woman') || g==='2') return 'f';
    if(g==='m' || g==='male' || g.includes('տղ') || g.includes('man') || g==='1') return 'm';
    return 'u';
  }

  function isDead(p){
    if(!p) return false;
    if(p.isDead===true || p.dead===true) return true;
    if(p.deathYear!=null && String(p.deathYear).trim()!=='') return true;
    if(p.deathDate!=null && String(p.deathDate).trim()!=='') return true;
    return false;
  }

  function getPeople(){
    const arr = jparse(localStorage.getItem(LS_PEOPLE) || '[]', []);
    return Array.isArray(arr) ? arr.filter(Boolean) : [];
  }

  function setText(id, v){
    const el = document.getElementById(id);
    if(el) el.textContent = String(v);
  }

  function run(){
    const people = getPeople();
    const total = people.length;

    let dead=0, male=0, female=0, unk=0;
    for(const p of people){
      if(isDead(p)) dead++;
      const g = normGender(p);
      if(g==='m') male++;
      else if(g==='f') female++;
      else unk++;
    }
    const alive = Math.max(0, total - dead);

    setText('stTotal', total);
    setText('stAlive', alive);
    setText('stMale', male);
    setText('stFemale', female);
    setText('stUnknown', unk);

    const note = document.getElementById('stDeadNote');
    if(note) note.textContent = dead ? `(${dead} մահ)` : '(մահ չկա)';

    const sub = document.getElementById('stSub');
    if(sub){
      const now = new Date();
      const d = now.toLocaleDateString('hy-AM');
      const t = now.toLocaleTimeString('hy-AM', {hour:'2-digit', minute:'2-digit'});
      sub.textContent = `Թարմացված է՝ ${d} ${t}`;
    }
  }

  document.addEventListener('visibilitychange', ()=>{ if(!document.hidden) run(); });
  run();
})();
