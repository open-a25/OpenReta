/* ---------- Personen: mehrere Menschen auf einem Handy, gemeinsame Vials ---------- */
const pInitial = name => (String(name || '?').trim()[0] || '?').toUpperCase();
const pAvatar = (id, size = 30) => `<span class="pav" style="--c:${pColor(id)};width:${size}px;height:${size}px;font-size:${Math.round(size * .45)}px">${esc(pInitial(pName(id)))}</span>`;
/* Erste Person anlegen, sobald es eine zweite gibt */
function ensureMe() {
  if (!D.people.length) D.people.push({id: 'me', name: D.profile?.name || 'Person 1', color: PCOLS[0]});
}
function personBar() {
  if (!multiP()) return '';
  return `<button class="pbar" id="pSwitch" aria-label="${esc(fmtN('Person wechseln, aktiv: {n}', pName()))}">${pAvatar(pid(), 26)}<b>${esc(pName())}</b><span class="small mute">${ic('arrow-left-right')}Wechseln</span></button>`;
}
function switchSheet() {
  sheet(`<h2 class="sh">${ic('users')}Wer ist dran?</h2>
    <div class="plist">${D.people.map((x, i) => `<button class="pitem" data-pto="${x.id}" aria-pressed="${x.id === pid()}" style="animation-delay:${i * 50}ms">${pAvatar(x.id, 42)}<div style="flex:1;text-align:left"><b>${esc(x.name)}</b><div class="small mute">${x.id === pid() ? 'Aktiv' : personLine(x.id)}</div></div>${x.id === pid() ? ic('check', 'var(--teal)') : ic('chevron-right', 'var(--mute)')}</button>`).join('')}</div>
    <button class="btn ghost" style="margin-top:6px" id="pManage">${ic('user-cog')}Personen verwalten</button>`);
  document.querySelectorAll('[data-pto]').forEach(b => b.onclick = () => { const id = b.dataset.pto; closeSheet(); if (id !== pid()) { setPerson(id); commit(); toast(fmtN('Jetzt aktiv: {n}', pName())); } });
  $('#pManage').onclick = () => peopleSheet();
}
/* Kurze Zeile: letzte Spritze der Person */
function personLine(id) {
  return withPerson(id, () => { const l = lastInj(); return l ? `${fmtN('Zuletzt {n}', fdate(l.d))}, ${fmt(l.mg, 2)} mg` : 'Noch keine Injektion'; });
}
function peopleSheet() {
  const one = !multiP();
  sheet(`<h2 class="sh">${ic('users')}Personen</h2>
    <p class="small mute" style="margin-top:0">Nimmt noch jemand mit, zum Beispiel aus demselben Vial? Jede Person hat eigene Injektionen, eigenen Spiegel, Gewicht, Essen, Training und Spritzstellen. Vials, Pens und der Rechner sind gemeinsam, jede Dosis wird vom selben Vial abgezogen.</p>
    ${one ? '' : `<div class="plist">${D.people.map(x => `<div class="pitem" style="cursor:default">${pAvatar(x.id, 38)}<div style="flex:1;min-width:0"><b>${esc(x.name)}</b>${x.id === pid() ? ' <span class="chip" style="--c:var(--teal)">Aktiv</span>' : ''}<div class="small mute">${personLine(x.id)}</div></div><button class="iconbtn" data-pedit="${x.id}" aria-label="${esc(fmtN('{n} bearbeiten', x.name))}">${ic('pencil')}</button></div>`).join('')}</div>`}
    <button class="btn" style="--c:var(--teal);margin-top:8px" id="pAdd">${ic('user-plus')}Person hinzufügen</button>
    <p class="small mute" style="margin-bottom:0">${ic('info')} Health Connect, Apple Health und Schritte gelten nur für die erste Person, weil sie vom Handy kommen.</p>`);
  $('#pAdd').onclick = addPersonSheet;
  document.querySelectorAll('[data-pedit]').forEach(b => b.onclick = () => editPersonSheet(b.dataset.pedit));
}
function addPersonSheet() {
  ensureMe();
  const n = (D.people.length || 1) + 1, free = PCOLS.find(c => !D.people.some(x => x.color === c)) || PCOLS[n % PCOLS.length];
  formSheet({title: 'Person hinzufügen', col: 'var(--teal)', saveLabel: 'Anlegen und wechseln', top: `<p class="small mute" style="margin-top:0">Ein paar Angaben, damit Ziele und Startwerte passen. Alles bleibt auf diesem Handy.</p>`,
    fields: [{id: 'nm', l: 'Name', type: 'text', v: `Person ${n}`, ph: `Person ${n}`}, {id: 'by', l: 'Geburtsjahr', ph: 'z. B. 1994'}, {id: 'sex', l: 'Geschlecht', type: 'select', v: 'w', options: [['m', 'Männlich'], ['w', 'Weiblich']]}, {id: 'h', l: 'Größe', u: 'cm', ph: '170'}, {id: 'kg', l: 'Gewicht', u: 'kg', ph: '80'}],
    onSave: v => {
      if (D.session) { toast('Erst das laufende Training beenden.'); return false; }
      ensureMe();
      const id = 'p' + uid().slice(0, 8), name = (v.nm || '').trim().slice(0, 24) || `Person ${n}`;
      D.people.push({id, name, color: free});
      setPerson(id);
      D.profile = {name, birthYear: v.by || 0, sex: v.sex, height: v.h || 0, goalKg: 0};
      if (v.kg) { D.weights.push({id: uid(), d: Date.now(), kg: v.kg}); const sg = suggestGoals(v.kg, v.h, age(), v.sex); D.goals.kcal = sg.kcal; D.goals.p = sg.p; }
      setTimeout(() => toast(fmtN('Jetzt aktiv: {n}', name)), 50);
    }});
}
function editPersonSheet(id) {
  const x = personOf(id); if (!x) return;
  let col = x.color;
  formSheet({title: 'Person bearbeiten', col: 'var(--ind)', fields: [{id: 'nm', l: 'Name', type: 'text', v: x.name}, {type: 'html', html: `<div class="section-title">Farbe</div><div class="pcols">${PCOLS.map(c => `<button type="button" data-pcol="${c}" style="--c:${c}" aria-pressed="${c === col}" aria-label="${c}"></button>`).join('')}</div>`}],
    onSave: v => { x.name = (v.nm || '').trim().slice(0, 24) || x.name; x.color = col; if (id === pid() && D.profile) D.profile.name = x.name; else if (x.main?.profile) x.main.profile.name = x.name; },
    onDelete: D.people.length > 1 && id !== pid() ? () => deletePerson(id) : null});
  document.querySelectorAll('[data-pcol]').forEach(b => b.onclick = () => { col = b.dataset.pcol; document.querySelectorAll('[data-pcol]').forEach(y => y.setAttribute('aria-pressed', y.dataset.pcol === col)); });
  if (id === pid() && D.people.length > 1) { const p = document.createElement('p'); p.className = 'small mute'; p.textContent = 'Die aktive Person kann nicht gelöscht werden. Erst zu einer anderen wechseln.'; $('#saveF')?.after(p); }
}
function deletePerson(id) {
  for (const k of PLISTS) { if (k === 'photos') for (const ph of (HIDDEN.photos || []).filter(it => it.p === id)) Photos.del(ph.id); HIDDEN[k] = (HIDDEN[k] || []).filter(it => (it.p || 'me') !== id); }
  D.people = D.people.filter(x => x.id !== id);
  if (D.people.length === 1 && D.people[0].id === 'me') D.people = [];
  reminderKey = '';
  toast('Person und ihre Einträge gelöscht');
}
document.addEventListener('click', e => {
  const t = e.target.closest('#pSwitch,#openPeople'); if (!t) return;
  if (t.id === 'pSwitch') switchSheet(); else peopleSheet();
});
/* Nur für automatische Tests (Flag wird nur im Testlauf gesetzt) */
if (window.__noCheckin === 1 && window.__testHook) window.__T = f => f({D, HIDDEN, vialLeft, withPerson, nextDue, pid});
