/* Public practice catalogue. No accounts, student records or per-race network changes. */
(function (root, make) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = make([]);
  } else {
    const bank = make(root.QuizKartBankRows);
    root.QuizKartBank = bank;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bank.mount, {once:true});
    else bank.mount();
  }
})(globalThis, function (source) {
  'use strict';
  const prefix = 'quizbank:';
  const idRE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  let queued = null;

  function build(rows) {
    const sets = new Map(), counts = new Map();
    if (!Array.isArray(rows) || rows.length > 12000) return sets;
    for (const raw of rows) {
      if (!Array.isArray(raw) || raw.length !== 8 || !raw.every(x=>typeof x==='string')) continue;
      const [id, subject, title, ...q] = raw.map(x=>x.trim());
      if (!idRE.test(id) || id.length>48 || !subject || subject.length>55 || !title || title.length>72) continue;
      if (!q.every((x,i)=>x.length>0 && x.length<=(i===0?145:95) && !/[;\x00-\x1f\x7f]/.test(x)) ||
          q[0].startsWith('#') || new Set(q.slice(1).map(x=>x.toLowerCase())).size!==4) continue;
      if (!sets.has(id)) {
        sets.set(id,{id,subject,title,questions:[]}); counts.set(id,new Set());
      }
      const set = sets.get(id), seen = counts.get(id), qKey = q[0].toLowerCase();
      if (set.title!==title || set.subject!==subject || seen.has(qKey) || set.questions.length>=600) continue;
      seen.add(qKey);set.questions.push(Object.freeze(q));
    }
    for (const set of sets.values()) {
      set.text = set.questions.map(q=>q.join('; ')).join('\n');
      Object.freeze(set.questions);
      Object.freeze(set);
    }
    return sets;
  }
  const sets=build(source);
  function find(value) {
    return typeof value==='string' && value.startsWith(prefix) ? sets.get(value.slice(prefix.length)) : undefined;
  }
  function optgroups(select, forRace) {
    if (!select || !sets.size) return;
    const groups = new Map();
    for (const set of sets.values()) {
      if (!groups.has(set.subject)) {
        const group=document.createElement('optgroup');
        group.label=forRace?'Zentrale Übung · '+set.subject:set.subject;
        select.append(group);groups.set(set.subject,group);
      }
      const option=document.createElement('option');
      option.value=prefix+set.id;
      option.textContent=set.title+' ('+set.questions.length+')';
      groups.get(set.subject).append(option);
    }
  }
  function appendToRaceSelect(select, previous) {
    optgroups(select,true);
    const requested = queued || previous;
    if (find(requested)) select.value=requested;
    queued=null;
  }
  function localCopyTitle(value) {
    const row=find(value);
    return row?'Kopie: '+row.title.slice(0,52):null;
  }
  function mount() {
    const panel=document.getElementById('qkBankEntry'), select=document.getElementById('qkBankSet');
    if (!panel || !select || !sets.size) return;
    const play=document.getElementById('qkBankPlay'), share=document.getElementById('qkBankShare');
    const status=document.getElementById('qkBankStatus');
    optgroups(select,false);
    const requested=new URLSearchParams(location.search).get('set');
    if(sets.has(requested)) select.value=prefix+requested;
    panel.hidden=false;
    play.addEventListener('click',()=>{
      if(!find(select.value)) return;
      const solo=document.getElementById('btnSolo');
      if(!solo)return;
      queued=select.value;
      solo.click();
      const raceSelect=document.getElementById('sSet');
      if(raceSelect?.value!==select.value) return;
      document.getElementById('btnStart')?.click();
      const run=document.getElementById('btnStart');
      // The ordinary race code handles starting and the ability to return to settings.
      if(run?.disabled) document.getElementById('btnHidePanel')?.click();
    });
    share.addEventListener('click',async()=>{
      const pick=find(select.value);
      if(!pick)return;
      const url=new URL(location.href);
      url.search='';url.hash='';url.searchParams.set('set',pick.id);
      const input=document.getElementById('qkBankShareUrl');
      if(url.protocol!=='https:' && url.protocol!=='http:'){
        status.textContent='Einen Schülerlink kannst du auf der Online-Version kopieren.';
        return;
      }
      try {
        await navigator.clipboard.writeText(url.href);
        status.textContent='Übungslink kopiert.';
        input.hidden=true;
      } catch (_) {
        input.hidden=false;input.value=url.href;input.focus();input.select();
        status.textContent='Markierten Übungslink kopieren.';
      }
    });
  }
  return Object.freeze({build,appendToRaceSelect,localCopyTitle,mount,
    raceText:value=>find(value)?.text});
});
