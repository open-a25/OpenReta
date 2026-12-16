/* ---------- Tägliches Check-in: Befinden und Nebenwirkungen ---------- */
const MOODS = [['angry', '#ec4c6a', 'Mies'], ['frown', '#f8832f', 'Nicht so'], ['meh', '#f6ad1f', 'Okay'], ['smile', '#16a896', 'Gut'], ['laugh', '#6166f5', 'Super']];
const SCALES = [['energy', 'Energie', 'battery-medium', 'kaum', 'voll da'], ['hunger', 'Hunger', 'utensils', 'kaum', 'großer Hunger'], ['sleep', 'Schlaf', 'moon', 'schlecht', 'super']];
const SYMS = [['nausea', 'Übelkeit'], ['vomit', 'Erbrechen'], ['diarrhea', 'Durchfall'], ['constip', 'Verstopfung'], ['reflux', 'Sodbrennen'], ['bloat', 'Blähungen'], ['belly', 'Bauchschmerzen'], ['headache', 'Kopfschmerzen'], ['dizzy', 'Schwindel'], ['tired', 'Müdigkeit'], ['heart', 'Herzrasen'], ['tingle', 'Hautkribbeln'], ['site', 'Spritzstelle'], ['craving', 'Heißhunger'], ['noise', 'Ständig ans Essen denken']];
const SYM_TIPS = {nausea: 'Kleine Portionen, langsam essen, beim ersten Sattsein aufhören.', vomit: 'Schluckweise trinken, Elektrolyte. Hört es nicht auf: ärztlich abklären.', diarrhea: 'Mild essen, Flüssigkeit und Elektrolyte auffüllen.', constip: 'Erst trinken, dann langsam Ballaststoffe, täglich gehen.', reflux: 'Nach dem Essen etwa 3 Stunden nicht hinlegen, weniger Fett und Scharfes.', bloat: 'Langsam essen, kleinere Portionen, wenig Kohlensäure.', belly: 'Leichte Schmerzen beobachten. Starke Schmerzen bis in den Rücken: sofort zum Arzt.', headache: 'Oft zu wenig getrunken oder gegessen. Wasser, Elektrolyte, Eiweiß.', dizzy: 'Langsam aufstehen, genug trinken.', tired: 'Meist zu wenig Essen oder Flüssigkeit. Eiweiß und Trinken priorisieren.', heart: 'Ein etwas höherer Ruhepuls ist zu erwarten. Herzstolpern oder Brustschmerz: ärztlich abklären.', tingle: 'Meist mild und geht vorbei. Notier, wann es auftritt.', site: 'Stelle wechseln. Wird es rot, heiß oder größer: ärztlich ansehen lassen.', craving: 'Regelmäßig essen, genug Eiweiß, nicht zu lange Pausen.', noise: 'Feste Essenszeiten helfen. Notier, an welchem Tag nach der Spritze es stärker ist.'};
const checkOf = (ts = Date.now()) => (D.checks || []).find(c => dayKey(c.d) === dayKey(ts));
const symCount = c => Object.keys(c.sym || {}).length;

function checkinSheet(auto, item) {
  const isNewPast = !!(item && item._new);
  if (isNewPast) item = null;
  const ex = item || (isNewPast ? null : checkOf());
  const backDate = isNewPast ? arguments[1].d : null;
  const c = ex ? JSON.parse(JSON.stringify(ex)) : {mood: 0, energy: 0, hunger: 0, sleep: 0, sym: {}, rhr: '', note: ''};
  const st = streak();
  let first = true;
  const draw = () => {
    const html = (`<div class="row between" style="margin-bottom:4px"><span class="streak" style="font-size:16px">${ic('flame')}${st}</span>${auto ? `<button class="chip preset" style="--c:var(--mute)" id="ciLater">Später</button>` : '<span></span>'}</div>
      <h2 class="sh" style="text-align:center;margin:4px 0 2px">${backDate ? `Befinden am ${fdate(backDate)}` : ex && !item ? 'Dein Check-in heute' : item ? fdate(item.d) : 'Wie geht\'s dir heute?'}</h2>
      <p class="small mute" style="text-align:center;margin:0 0 12px">Dauert 20 Sekunden und hält deine Serie am Leben.</p>
      <div class="moods">${MOODS.map((m, i) => `<button data-mood="${i + 1}" aria-pressed="${c.mood === i + 1}" style="--c:${m[1]}">${ic(m[0])}<span>${m[2]}</span></button>`).join('')}</div>
      ${SCALES.map(([k, l, icn, lo, hi]) => `<div class="ciscale"><div class="row between"><b class="row" style="gap:6px">${ic(icn, 'var(--ind)')}${l}</b><span class="small mute">${c[k] ? [lo, '', 'mittel', '', hi][c[k] - 1] || '' : ''}</span></div><div class="dots">${[1, 2, 3, 4, 5].map(n => `<button data-sc="${k}:${n}" aria-label="${l} ${n} von 5" aria-pressed="${c[k] >= n}"></button>`).join('')}</div><div class="row between small mute"><span>${lo}</span><span>${hi}</span></div></div>`).join('')}
      <div class="section-title" style="margin-top:14px">Beschwerden <span class="small mute" style="font-weight:700;text-transform:none;letter-spacing:0">einmal tippen leicht, zweimal stark</span></div>
      <div class="symchips"><button data-sym="none" aria-pressed="${!symCount(c)}" class="none">${ic('check')}Keine</button>${SYMS.map(([k, l]) => `<button data-sym="${k}" data-lv="${c.sym[k] || 0}">${esc(l)}${c.sym[k] === 2 ? ' <b>stark</b>' : ''}</button>`).join('')}</div>
      <details class="cimore" ${c.rhr || c.note ? 'open' : ''}><summary>${ic('plus')}Ruhepuls und Notiz</summary>
        ${fieldHtml({id: 'rhr', l: 'Ruhepuls (morgens)', u: 'bpm', v: c.rhr || '', ph: 'optional'})}
        <textarea id="ciNote" placeholder="Notiz, z. B. „nach Pizza übel“" style="min-height:60px">${esc(c.note || '')}</textarea>
      </details>
      <button class="btn" style="--c:var(--teal);margin-top:12px;min-height:58px;font-size:18px" id="ciSave">${ic('check')}${ex ? 'Speichern' : 'Fertig'}</button>
      ${item ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="ciDel">${ic('trash-2')}Löschen</button>` : ''}`);
    const box = $('#sbg .sheet');
    if (first || !box) { sheet(html, {lock: !!auto}); first = false; }
    else { const top = box.scrollTop; box.innerHTML = '<div class="grab"></div>' + html; box.scrollTop = top; icons(); }
    const keep = () => { c.rhr = num($('#f_rhr')?.value); c.note = $('#ciNote')?.value || ''; };
    document.querySelectorAll('[data-mood]').forEach(b => b.onclick = () => { keep(); c.mood = +b.dataset.mood; Native.vibrate(15); draw(); });
    document.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { keep(); const [k, n] = b.dataset.sc.split(':'); c[k] = c[k] === +n ? 0 : +n; draw(); });
    document.querySelectorAll('[data-sym]').forEach(b => b.onclick = () => { keep(); const k = b.dataset.sym; if (k === 'none') c.sym = {}; else { const lv = ((c.sym[k] || 0) + 1) % 3; if (lv) c.sym[k] = lv; else delete c.sym[k]; } draw(); });
    const later = $('#ciLater'); if (later) later.onclick = closeSheet;
    const del = $('#ciDel'); if (del) del.onclick = () => confirmSheet('Check-in löschen?', 'Löschen', () => { D.checks = D.checks.filter(x => x.id !== item.id); commit(); });
    $('#ciSave').onclick = () => {
      keep();
      if (!c.mood) { toast('Tipp kurz an, wie es dir geht.'); return; }
      const before = streak(), isNew = !ex;
      const rec = {id: ex?.id || uid(), d: ex?.d || backDate || Date.now(), mood: c.mood, energy: c.energy || undefined, hunger: c.hunger || undefined, sleep: c.sleep || undefined, sym: c.sym, rhr: c.rhr || undefined, note: c.note.trim() || undefined};
      if (ex) Object.assign(D.checks.find(x => x.id === ex.id), rec); else D.checks.push(rec);
      D.checks.sort((a, b) => a.d - b.d);
      closeSheet(); commit();
      const after = streak();
      if (isNew && !item && !backDate) flameSheet(before, after, rec); else toast('Gespeichert');
    };
  };
  draw();
}

/* Duolingo-Moment: Flamme wächst, Wochenleiste füllt sich */
function flameSheet(before, after, rec) {
  const days = activeDays(), ws = weekStart(Date.now()), today = dayStart(Date.now());
  const strong = Object.entries(rec.sym || {}).filter(([, v]) => v === 2).map(([k]) => k);
  const red = strong.some(k => ['vomit', 'belly', 'heart'].includes(k));
  const top = strong[0] || Object.keys(rec.sym || {})[0];
  sheet(`<div style="text-align:center">
      <div class="bigflame ${after > before ? 'up' : ''}">${ic('flame')}</div>
      <div class="flamenum num" id="flNum">${before}</div>
      <h2 class="sh" style="margin:2px 0 4px">${after > before ? (after === 1 ? 'Serie gestartet!' : `${after} Tage am Stück!`) : 'Check-in gespeichert'}</h2>
      <p class="mute" style="margin:0 0 14px">${after >= 7 ? 'Stark, du bleibst richtig dran.' : after >= 3 ? 'Weiter so, die Flamme wächst.' : 'Morgen wieder, dann wächst die Flamme.'}</p>
      <div class="weekrow">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((n, i) => { const d = ws + i * DAY, on = days.has(dayKey(d)); return `<div class="${on ? 'on' : ''} ${d === today ? 'today' : ''}"><span>${on ? ic('flame') : ''}</span><b>${n}</b></div>`; }).join('')}</div>
    </div>
    ${red ? gBox('Starke Beschwerden wie anhaltendes Erbrechen, starke Bauchschmerzen oder Herzrasen solltest du ärztlich abklären lassen.', 'var(--pro)', 'siren') + `<button class="btn ghost" style="--c:var(--pro);margin-bottom:10px" id="flWarn">${ic('siren')}Wann sofort zum Arzt?</button>` : top && SYM_TIPS[top] ? gBox(`<b>Tipp für heute:</b> ${SYM_TIPS[top]}`, 'var(--teal)', 'lightbulb') : ''}
    <button class="btn" style="--c:var(--ora);min-height:56px;font-size:18px" data-close>Weiter</button>`);
  Native.vibrate(after > before ? 60 : 20);
  if (after > before) {
    setTimeout(() => { const n = $('#flNum'); if (n) { n.textContent = after; n.classList.add('pop'); } confetti(); }, 650);
  }
  const w = $('#flWarn'); if (w) w.onclick = () => guideSheet(GUIDE.findIndex(g => g[2] === 'Sofort zum Arzt'));
}

/* Startseite: Befinden */
function checkCard() {
  const c = checkOf(), ws = Array.from({length: 7}, (_, i) => Date.now() - (6 - i) * DAY);
  const strip = `<div class="moodstrip">${ws.map(t => { const x = checkOf(t), m = x ? MOODS[x.mood - 1] : null; return `<div>${m ? `<span style="color:${m[1]}">${ic(m[0])}</span>` : '<span class="empty"></span>'}<b>${new Date(t).toLocaleDateString(LOC, {weekday: 'short'}).slice(0, 2)}</b></div>`; }).join('')}</div>`;
  return `<section class="card" data-cicard="1" role="button" tabindex="0">${head('Befinden', 'heart-handshake', 'var(--pro)', c ? `<span class="small mute">heute erledigt</span>` : '')}
    ${c ? `<div class="row" style="gap:10px;margin-bottom:8px"><span style="color:${MOODS[c.mood - 1][1]}" class="moodbig">${ic(MOODS[c.mood - 1][0])}</span><div style="flex:1"><b>${MOODS[c.mood - 1][2]}</b><div class="small mute">${symCount(c) ? Object.entries(c.sym).map(([k, v]) => SYMS.find(s => s[0] === k)?.[1] + (v === 2 ? ' (stark)' : '')).join(', ') : 'Keine Beschwerden'}</div></div></div>`
      : `<button class="btn" style="--c:var(--pro);margin-bottom:10px" id="ciOpen">${ic('heart-handshake')}Check-in machen</button>`}
    ${strip}</section>`;
}

/* Verlauf mit Häufigkeiten und Tagen nach der Spritze */
function checkHistorySheet() {
  const list = [...(D.checks || [])].reverse(), since = Date.now() - 30 * DAY, recent = list.filter(c => c.d >= since);
  const freq = SYMS.map(([k, l]) => [l, recent.filter(c => c.sym?.[k]).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
  const byDay = Array.from({length: 7}, () => ({n: 0, s: 0, m: 0}));
  for (const c of D.checks || []) {
    const li = [...D.inj].reverse().find(i => i.d <= c.d + DAY * .99 && dayStart(i.d) <= dayStart(c.d)); if (!li) continue;
    const off = Math.round((dayStart(c.d) - dayStart(li.d)) / DAY); if (off < 0 || off > 6) continue;
    byDay[off].n++; byDay[off].s += symCount(c); byDay[off].m += c.mood;
  }
  const enough = byDay.filter(x => x.n).length >= 3, maxS = Math.max(...byDay.map(x => x.n ? x.s / x.n : 0), 1);
  const moods = list.slice(0, 30).reverse().map(c => [c.d, c.mood]);
  sheet(`<h2 class="sh">Befinden</h2>
    ${moods.length >= 2 ? `<div class="card" style="padding:12px">${head('Stimmung', 'smile', 'var(--teal)')}<div style="color:var(--ink)">${lineChart(moods, '#16a896', {h: 90, dots: true})}</div></div>` : ''}
    ${freq.length ? `<div class="card" style="padding:12px">${head('Beschwerden, letzte 30 Tage', 'activity', 'var(--pro)')}${freq.map(([l, n]) => `<div class="row" style="gap:10px;margin:6px 0"><b style="flex:0 0 42%;font-size:14px">${esc(l)}</b><div style="flex:1">${bar(n / Math.max(recent.length, 1), 'var(--pro)')}</div><span class="small mute num" style="width:44px;text-align:right">${n} Tg.</span></div>`).join('')}</div>` : ''}
    ${enough ? `<div class="card" style="padding:12px">${head('Nach der Spritze', 'syringe', 'var(--ind)')}<p class="small mute" style="margin-top:0">Wie viele Beschwerden du im Schnitt am jeweiligen Tag nach der Injektion hattest.</p>
      <div class="phase">${byDay.map((x, i) => `<div><span class="small num">${x.n ? fmt(x.s / x.n, 1) : ''}</span><i style="height:${x.n ? Math.max(x.s / x.n / maxS * 70, 4) : 2}px;background:${x.n ? 'var(--ind)' : 'var(--line)'}"></i><b>Tag ${i}</b></div>`).join('')}</div></div>` : '<p class="small mute">Nach ein paar Check-ins siehst du hier, an welchen Tagen nach der Spritze du die meisten Beschwerden hast.</p>'}
    <div>${list.slice(0, 40).map(c => { const m = MOODS[c.mood - 1]; return `<div class="item" data-ci="${c.id}" role="button" tabindex="0"><span style="color:${m[1]}" class="moodbig">${ic(m[0])}</span><div style="flex:1"><b>${fdate(c.d)}</b><div class="small mute">${symCount(c) ? Object.keys(c.sym).map(k => SYMS.find(s => s[0] === k)?.[1]).join(', ') : 'Keine Beschwerden'}${c.rhr ? `, Puls ${c.rhr}` : ''}</div></div>${ic('chevron-right', 'var(--mute)')}</div>`; }).join('')}</div>
    <button class="btn" style="margin-top:12px" data-close>Fertig</button>`);
  document.querySelectorAll('[data-ci]').forEach(el => el.onclick = () => { const c = D.checks.find(x => x.id === el.dataset.ci); if (c) checkinSheet(false, c); });
}

/* Einmal am Tag beim Öffnen fragen */
function maybeCheckin() {
  if (window.__noCheckin || !D.profile || !D.settings.consent || D.settings.checkin === false || D.session || sheetOpen() || $('#runLive')) return;
  if (WEB && (Cloud.state === 'loading' || Cloud.state === 'slow')) return;
  const k = dayKey(Date.now());
  if (checkOf() || D.settings.ciAsked === k) return;
  D.settings.ciAsked = k; save();
  checkinSheet(true);
}
