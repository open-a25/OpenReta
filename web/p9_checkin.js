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
      ${auto ? `<button class="btn ghost" style="--c:var(--mute);margin-top:10px" id="ciSkip">${ic('skip-forward')}Überspringen, später eintragen</button>` : ''}
      ${item ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="ciDel">${ic('trash-2')}Löschen</button>` : ''}`);
    const box = $('#sbg .sheet');
    if (first || !box) { sheet(html); first = false; }
    else { const top = box.scrollTop; box.innerHTML = '<div class="grab"></div>' + html; box.scrollTop = top; icons(); }
    const keep = () => { c.rhr = num($('#f_rhr')?.value); c.note = $('#ciNote')?.value || ''; };
    document.querySelectorAll('[data-mood]').forEach(b => b.onclick = () => { keep(); c.mood = +b.dataset.mood; Native.vibrate(15); draw(); });
    document.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { keep(); const [k, n] = b.dataset.sc.split(':'); c[k] = c[k] === +n ? 0 : +n; draw(); });
    document.querySelectorAll('[data-sym]').forEach(b => b.onclick = () => { keep(); const k = b.dataset.sym; if (k === 'none') c.sym = {}; else { const lv = ((c.sym[k] || 0) + 1) % 3; if (lv) c.sym[k] = lv; else delete c.sym[k]; } draw(); });
    ['#ciLater', '#ciSkip'].forEach(id => { const b = $(id); if (b) b.onclick = closeSheet; });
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
    ${strip}${(() => { const t = patternsCard(false); return t ? `<div class="patteaser">${t}</div>` : ''; })()}</section>`;
}


/* ---------- Deine Muster: Auswertung der eigenen Check-ins (keine Bewertung, nur Häufigkeiten) ---------- */
const symLoad = c => Object.values(c.sym || {}).reduce((a, v) => a + (v || 0), 0);
const dayWord = n => n === 0 ? 'am Spritztag' : fmtN('an Tag {n}', n);
const dayRange = (a, b) => a === b ? dayWord(a) : a === 0 ? fmtN('vom Spritztag bis Tag {n}', b) : fmtN('an Tag {n} bis', a) + ' ' + b;
function ciPatterns() {
  const checks = D.checks || [], inj = D.inj || [];
  const need = Math.max(0, 7 - checks.length);
  if (need || inj.length < 1) return {need: need || 1};
  const offOf = c => { const li = [...inj].reverse().find(i => dayStart(i.d) <= dayStart(c.d)); if (!li) return -1; const o = Math.round((dayStart(c.d) - dayStart(li.d)) / DAY); return o >= 0 && o <= 6 ? o : -1; };
  const rows = checks.map(c => ({c, o: offOf(c)})).filter(r => r.o >= 0);
  const out = {sym: [], incs: [], trend: null, hunger: null};
  for (const [k, l] of SYMS) {
    const by = Array.from({length: 7}, () => ({n: 0, y: 0}));
    for (const r of rows) { by[r.o].n++; if (r.c.sym?.[k]) by[r.o].y++; }
    const total = by.reduce((a, x) => a + x.y, 0); if (total < 3) continue;
    const rate = by.map(x => x.n ? x.y / x.n : 0), mx = Math.max(...rate), i0 = rate.indexOf(mx);
    let a = i0, b = i0;
    while (a > 0 && by[a - 1].n && rate[a - 1] >= .6 * mx) a--;
    while (b < 6 && by[b + 1].n && rate[b + 1] >= .6 * mx) b++;
    const inWin = by.slice(a, b + 1).reduce((s, x) => s + x.y, 0);
    if (inWin / total < .5) continue;
    out.sym.push({k, l, rate, a, b, inWin, total});
  }
  out.sym.sort((x, y) => y.total - x.total); out.sym = out.sym.slice(0, 3);
  /* Dosiserhöhungen: Beschwerden in der Woche davor und danach */
  const byCmp = {};
  for (const i of inj) (byCmp[cmpOf(i)] = byCmp[cmpOf(i)] || []).push(i);
  for (const list of Object.values(byCmp)) for (let j = 1; j < list.length; j++) {
    const prev = list[j - 1], cur = list[j];
    if (cur.mg <= prev.mg + 1e-6) continue;
    const s0 = dayStart(cur.d), next = list.slice(j + 1).find(x => x.mg > cur.mg + 1e-6);
    const before = checks.filter(c => c.d >= Math.max(dayStart(prev.d), s0 - 7 * DAY) && c.d < s0);
    const after = checks.filter(c => c.d >= s0 && c.d < Math.min(s0 + 7 * DAY, next ? dayStart(next.d) : Infinity));
    if (before.length < 2 || after.length < 2) continue;
    const avg = a => a.reduce((s, c) => s + symLoad(c), 0) / a.length, b0 = avg(before), a0 = avg(after);
    /* Vergleich Tag für Tag mit derselben Stelle im Zyklus davor, weil Beschwerden oft jede Woche am selben Tag kommen */
    const at = (arr, t) => { const c = arr.find(x => dayStart(x.d) === t); return c ? symLoad(c) : null; };
    const pairs = Array.from({length: 7}, (_, k) => [at(after, s0 + k * DAY), at(checks, s0 - 7 * DAY + k * DAY) ?? b0]);
    const ok = k => pairs.slice(k).every(([x, y]) => x == null || x <= y + .5);
    let back = -1; if (a0 > b0 + .3) for (let k = 1; k < 7; k++) if (pairs[k][0] != null && ok(k)) { back = k; break; }
    out.incs.push({d: cur.d, from: prev.mg, to: cur.mg, cmp: cmpOf(cur), b0, a0, back, n: after.length});
  }
  out.incs = out.incs.slice(-3).reverse();
  /* Verlauf: erste zwei Wochen gegen die letzten zwei Wochen */
  if (checks.length >= 10 && checks[checks.length - 1].d - checks[0].d >= 28 * DAY) {
    const first = checks.filter(c => c.d < checks[0].d + 14 * DAY), last = checks.filter(c => c.d > checks[checks.length - 1].d - 14 * DAY);
    if (first.length >= 4 && last.length >= 4) { const f = first.reduce((s, c) => s + symLoad(c), 0) / first.length, l = last.reduce((s, c) => s + symLoad(c), 0) / last.length; if (Math.abs(f - l) >= .3) out.trend = {f, l}; }
  }
  /* Hunger nach Tag seit der Spritze */
  const hb = Array.from({length: 7}, () => ({n: 0, s: 0}));
  for (const r of rows) if (r.c.hunger) { hb[r.o].n++; hb[r.o].s += r.c.hunger; }
  const hv = hb.map(x => x.n >= 2 ? x.s / x.n : null), hd = hv.map((v, i) => [v, i]).filter(x => x[0] != null);
  const win = (i, test) => { let a = i, b = i; while (a > 0 && hv[a - 1] != null && test(hv[a - 1])) a--; while (b < 6 && hv[b + 1] != null && test(hv[b + 1])) b++; return [a, b]; };
  if (hd.length >= 4) { const lo = hd.reduce((m, x) => x[0] < m[0] ? x : m), hi = hd.reduce((m, x) => x[0] > m[0] ? x : m); if (hi[0] - lo[0] >= .8) out.hunger = {lo: win(lo[1], v => v <= lo[0] + .3), hi: win(hi[1], v => v >= hi[0] - .3), hv}; }
  out.any = out.sym.length || out.incs.length || out.trend || out.hunger;
  return out;
}
const patStrip = (vals, col) => { const mx = Math.max(...vals.map(v => v || 0), .001); return `<div class="patstrip">${vals.map((v, i) => `<div style="animation-delay:${i * 45}ms"><i style="--c:${col};opacity:${v == null ? .12 : .18 + .82 * (v / mx)}"></i><b>${i === 0 ? ic('syringe') : i}</b></div>`).join('')}</div>`; };
function patternsCard(full = true) {
  const p = ciPatterns();
  if (p.need) return full ? `<div class="card patcard" style="padding:12px">${head('Deine Muster', 'sparkles', 'var(--vio)')}<p class="small mute" style="margin:0">${fmtN('Noch {n} Check-ins, dann zeigt die App hier, an welchen Tagen nach der Spritze und nach Dosiserhöhungen du Beschwerden hattest.', p.need)}</p></div>` : '';
  if (!p.any) return full ? `<div class="card patcard" style="padding:12px">${head('Deine Muster', 'sparkles', 'var(--vio)')}<p class="small mute" style="margin:0">Bisher kein deutliches Muster. Je mehr Check-ins, desto genauer.</p></div>` : '';
  const rows = [];
  for (const x of p.sym) rows.push(`<div class="patrow">${tile('activity', 'var(--pro)')}<div style="flex:1;min-width:0"><b>${esc(x.l)}</b><div class="small mute">${fmtN('Meist {n} nach der Spritze', dayRange(x.a, x.b))} ${fmtN('({n} von {m} Mal)', x.inWin).replace('{m}', x.total)}</div>${patStrip(x.rate, 'var(--pro)')}</div></div>`);
  for (const x of p.incs) {
    const mx = Math.max(x.a0, x.b0, .5), up = x.a0 > x.b0 + .3;
    rows.push(`<div class="patrow">${tile('trending-up', 'var(--ora)')}<div style="flex:1;min-width:0"><b>${fmtN('Erhöhung auf {n} mg', fmt(x.to, 2))}</b> <span class="small mute">${fdate(x.d)}</span>
      <div class="small mute">${up ? fmtN('Danach mehr Beschwerden: Ø {n} pro Tag', fmt(x.a0, 1)) + ' ' + fmtN('statt {n}', fmt(x.b0, 1)) + '. ' + (x.back > 0 ? fmtN('Nach {n} Tagen wieder wie vorher.', x.back) : 'In der Woche danach nicht wieder wie vorher.') : 'Danach nicht mehr Beschwerden als vorher.'}</div>
      <div class="patbars"><div><span>Vorher</span><i style="--w:${x.b0 / mx * 100}%;--c:var(--mute)"></i><b class="num">${fmt(x.b0, 1)}</b></div><div><span>Danach</span><i style="--w:${x.a0 / mx * 100}%;--c:var(--ora)"></i><b class="num">${fmt(x.a0, 1)}</b></div></div></div></div>`);
  }
  if (p.trend) rows.push(`<div class="patrow">${tile(p.trend.l < p.trend.f ? 'trending-down' : 'trending-up', 'var(--teal)')}<div style="flex:1"><b>${p.trend.l < p.trend.f ? 'Weniger Beschwerden als am Anfang' : 'Mehr Beschwerden als am Anfang'}</b><div class="small mute">${fmtN('Erste zwei Wochen Ø {n} pro Tag', fmt(p.trend.f, 1))}, ${fmtN('letzte zwei Wochen Ø {n}', fmt(p.trend.l, 1))}.</div></div></div>`);
  if (p.hunger) rows.push(`<div class="patrow">${tile('utensils', 'var(--carb)')}<div style="flex:1;min-width:0"><b>Hunger</b><div class="small mute">${fmtN('Am kleinsten {n}', dayRange(...p.hunger.lo))}, ${fmtN('am größten {n}', dayRange(...p.hunger.hi))}.</div>${patStrip(p.hunger.hv, 'var(--carb)')}</div></div>`);
  if (!full) return rows.slice(0, 1).join('');
  return `<div class="card patcard" style="padding:12px">${head('Deine Muster', 'sparkles', 'var(--vio)')}${rows.join('')}<p class="small mute" style="margin:10px 0 0">${ic('info')} Nur deine eigenen Einträge gezählt, keine medizinische Bewertung. Starke oder anhaltende Beschwerden ärztlich abklären.</p></div>`;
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
    ${patternsCard(true)}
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
  if (window.__noCheckin || U.aiPend || !D.profile || !D.settings.consent || D.settings.checkin === false || D.session || sheetOpen() || $('#runLive')) return;
  if (WEB && (Cloud.state === 'loading' || Cloud.state === 'slow')) return;
  const k = dayKey(Date.now());
  if (checkOf() || D.settings.ciAsked === k) return;
  /* Nachts nicht nerven: zwischen 0 und 5 Uhr fragt die App nicht, sondern erst beim nächsten Öffnen danach */
  if (new Date().getHours() < 5) return;
  D.settings.ciAsked = k; save();
  checkinSheet(true);
}
