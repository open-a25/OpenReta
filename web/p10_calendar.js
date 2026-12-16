/* ---------- Kalender: alles auf einen Blick, Tag für Tag ---------- */
const CAL_KINDS = [['inj', 'Spritze', 'var(--ind)'], ['w', 'Gewicht', 'var(--teal)'], ['food', 'Essen', 'var(--ora)'], ['sport', 'Sport', '#e2a400'], ['ci', 'Check-in', 'var(--pro)'], ['skip', 'Pause', 'var(--mute)']];
function dayEntries(ts) {
  const k = dayKey(ts), out = [];
  for (const i of D.inj) if (dayKey(i.d) === k) out.push({t: i.d, kind: 'inj', icon: 'syringe', col: multiCmp() ? CMPS[cmpOf(i)].c : 'var(--ind)', title: multiCmp() ? `${CMPS[cmpOf(i)].s} ${fmt(i.mg, 2)} mg` : `Injektion ${fmt(i.mg, 2)} mg`, sub: [siteLabel(i.site), injUnits(i) ? `${injUnits(i)} ${UNIT}` : ''].filter(Boolean).join(', '), open: () => injSheet(i)});
  for (const o of D.outs || []) if (dayKey(o.d) === k) out.push({t: o.d, kind: 'inj', icon: OUT_KINDS[o.kind]?.[1] || 'circle-minus', col: 'var(--teal)', title: `Entnahme ${fmt(o.mg, 2)} mg`, sub: OUT_KINDS[o.kind]?.[0] + (o.who ? `: ${o.who}` : ''), open: () => outSheet(o)});
  for (const p of D.skips) if (p.kind === 'skip' ? dayKey(p.d) === k : dayStart(ts) >= dayStart(p.d) && dayStart(ts) < (p.until ? dayStart(p.until) : dayStart(Date.now()) + 1)) out.push({t: p.d, kind: 'skip', icon: 'circle-pause', col: 'var(--mute)', title: p.kind === 'skip' ? 'Dosis bewusst ausgelassen' : pauseText(p), sub: [skipReason(p.reason), p.note].filter(Boolean).join(', '), open: () => skipSheet(p)});
  { const si = stepInfo(ts); if (si && si.n) out.push({t: dayStart(ts) + 86399e3, kind: 'sport', icon: 'footprints', col: '#e2a400', title: fmtN('{n} Schritte', fmt(si.n, 0)), sub: si.kcal && D.settings.stepsKcal !== false ? `+${fmt(si.kcal, 0)} kcal` : '', open: () => {}}); }
  for (const w of D.weights) if (dayKey(w.d) === k) out.push({t: w.d, kind: 'w', icon: 'scale', col: 'var(--teal)', title: `${fmt(w.kg)} kg`, sub: [w.bf ? `${fmt(w.bf)} % Fett` : '', w.mu ? `${fmt(w.mu)} kg Muskeln` : '', w.waist ? `Bauch ${fmt(w.waist)} cm` : ''].filter(Boolean).join(', '), open: () => weightSheet(w)});
  const foods = D.foods.filter(f => dayKey(f.d) === k);
  if (foods.length) out.push({t: foods[0].d, kind: 'food', icon: 'utensils', col: 'var(--ora)', title: `${fmt(sum(foods, 'kcal'), 0)} kcal gegessen`, sub: `${foods.length} Einträge, ${fmt(sum(foods, 'p'), 0)} g Eiweiß`, open: () => { closeSheet(); U.tab = 'food'; U.foodDay = Math.round((dayStart(ts) - dayStart(Date.now())) / DAY); render(); }});
  for (const w of D.workouts) if (dayKey(w.d) === k) out.push({t: w.d, kind: 'sport', icon: w.kind === 'lauf' ? 'footprints' : w.kind === 'akt' ? (w.icon || 'sparkles') : 'dumbbell', col: 'var(--vio)', title: w.kind === 'lauf' ? `Lauf ${fmt(w.km, 2)} km` : w.title || 'Krafttraining', sub: `${fmt(w.min || 0, 0)} min, ${fmt(burned(w), 0)} kcal`, open: () => w.kind === 'lauf' ? runSheet(w) : w.kind === 'akt' ? actSheet(w) : workoutSheet(w)});
  for (const c of D.checks || []) if (dayKey(c.d) === k) out.push({t: c.d, kind: 'ci', icon: MOODS[c.mood - 1][0], col: MOODS[c.mood - 1][1], title: `Befinden: ${MOODS[c.mood - 1][2]}`, sub: symCount(c) ? Object.keys(c.sym).map(s => SYMS.find(x => x[0] === s)?.[1]).join(', ') : 'Keine Beschwerden', open: () => checkinSheet(false, c)});
  return out.sort((a, b) => a.t - b.t);
}
function calendarSheet(mOff = 0, sel = dayStart(Date.now())) {
  const now = new Date(), first = new Date(now.getFullYear(), now.getMonth() + mOff, 1), y = first.getFullYear(), m = first.getMonth();
  const days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7, today = dayStart(Date.now());
  const kinds = {};
  const mark = (d, k) => { const key = dayKey(d); (kinds[key] = kinds[key] || new Set()).add(k); };
  D.inj.forEach(i => mark(i.d, 'inj')); D.weights.forEach(w => mark(w.d, 'w')); D.foods.forEach(f => mark(f.d, 'food')); D.workouts.forEach(w => mark(w.d, 'sport')); (D.checks || []).forEach(c => mark(c.d, 'ci')); D.skips.forEach(p => { if (p.kind === 'skip') return mark(p.d, 'skip'); const end = Math.min(p.until || Date.now() + 1, Date.now() + 1); const mE = new Date(y, m + 1, 1).getTime(); for (let t = Math.max(dayStart(p.d), first.getTime() - DAY); t < end && t < mE; t += DAY) mark(t + 12 * 3600e3, 'skip'); });
  const ms = first.getTime(), me = new Date(y, m + 1, 1).getTime(), inM = x => x.d >= ms && x.d < me;
  const mInj = D.inj.filter(inM).length, mTrain = new Set(D.workouts.filter(inM).map(w => dayKey(w.d))).size, mW = D.weights.filter(inM);
  const fDays = [...new Set(D.foods.filter(inM).map(f => dayKey(f.d)))], avgK = fDays.length ? D.foods.filter(inM).reduce((s, f) => s + f.kcal, 0) / fDays.length : 0;
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push('<div></div>');
  for (let d = 1; d <= days; d++) {
    const t = new Date(y, m, d).getTime(), ks = kinds[dayKey(t)] || new Set(), ci = checkOf(t);
    cells.push(`<button data-cday="${t}" class="${t === today ? 'today' : ''} ${t === sel ? 'sel' : ''} ${t > today ? 'future' : ''}"><b>${d}</b>${ci ? `<span class="cmood" style="color:${MOODS[ci.mood - 1][1]}">${ic(MOODS[ci.mood - 1][0])}</span>` : ''}<i>${CAL_KINDS.filter(k => k[0] !== 'ci' && ks.has(k[0])).map(k => `<em style="background:${k[2]}"></em>`).join('')}</i></button>`);
  }
  const entries = dayEntries(sel);
  sheet(`<div class="row between" style="margin-bottom:8px"><button class="round" id="calPrev" aria-label="Voriger Monat">${ic('chevron-left')}</button><h2 class="sh" style="margin:0">${first.toLocaleDateString(LOC, {month: 'long', year: 'numeric'})}</h2><button class="round" id="calNext" aria-label="Nächster Monat" ${mOff >= 0 ? 'disabled style="opacity:.35"' : ''}>${ic('chevron-right')}</button></div>
    <div class="calgrid head">${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(x => `<span>${x}</span>`).join('')}</div>
    <div class="calgrid">${cells.join('')}</div>
    <div class="chips" style="margin:8px 0 12px">${CAL_KINDS.filter(k => k[0] !== 'ci').map(k => `<span class="row small" style="gap:5px;font-weight:800"><em class="cdot" style="background:${k[2]}"></em>${k[1]}</span>`).join('')}<span class="row small" style="gap:5px;font-weight:800">${ic('smile', 'var(--teal)')}Befinden</span></div>
    <div class="calsum">${[[mInj, 'Spritzen', 'syringe', 'var(--ind)'], [mTrain, 'Trainingstage', 'dumbbell', 'var(--vio)'], [avgK ? fmt(avgK, 0) : '–', 'kcal im Schnitt', 'utensils', 'var(--ora)'], [mW.length >= 2 ? `${mW[mW.length - 1].kg - mW[0].kg > 0 ? '+' : ''}${fmt(mW[mW.length - 1].kg - mW[0].kg, 1)}` : '–', 'kg im Monat', 'scale', 'var(--teal)']].map(x => `<div><span style="color:${x[3]}">${ic(x[2])}</span><b class="num">${x[0]}</b><small>${x[1]}</small></div>`).join('')}</div>
    <div class="card" style="padding:12px;margin-top:12px">${head(new Date(sel).toLocaleDateString(LOC, {weekday: 'long', day: 'numeric', month: 'long'}), 'calendar-days', 'var(--ind)')}
      ${entries.length ? entries.map((e, i) => `<div class="item" data-cent="${i}" role="button" tabindex="0">${tile(e.icon, e.col)}<div style="flex:1;min-width:0"><b>${esc(e.title)}</b><div class="small mute">${ftime(e.t)}${e.sub ? `, ${esc(e.sub)}` : ''}</div></div>${ic('chevron-right', 'var(--mute)')}</div>`).join('') : `<p class="small mute" style="margin:0">${sel > today ? 'Dieser Tag liegt in der Zukunft.' : 'An diesem Tag ist nichts eingetragen.'}</p>`}
      ${sel <= today && !checkOf(sel) && D.settings.checkin !== false ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="calCi">${ic('heart-handshake')}Befinden für diesen Tag nachtragen</button>` : ''}
    </div>
    <button class="btn" style="margin-top:12px" data-close>Fertig</button>`);
  $('#calPrev').onclick = () => calendarSheet(mOff - 1, dayStart(new Date(y, m - 1, 1).getTime()));
  if (mOff < 0) $('#calNext').onclick = () => calendarSheet(mOff + 1, mOff + 1 === 0 ? today : dayStart(new Date(y, m + 1, 1).getTime()));
  document.querySelectorAll('[data-cday]').forEach(b => b.onclick = () => { const t = +b.dataset.cday; if (t <= today) calendarSheet(mOff, t); });
  document.querySelectorAll('[data-cent]').forEach(el => el.onclick = () => entries[+el.dataset.cent].open());
  const cc = $('#calCi'); if (cc) cc.onclick = () => { const noon = sel + 12 * 3600e3; checkinSheet(false, {id: uid(), d: noon, mood: 0, sym: {}, _new: true}); };
}
