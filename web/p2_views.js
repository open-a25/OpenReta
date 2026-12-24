
/* ---------- Muskel-Figuren ---------- */
const BACK = ['ruecken', 'trizeps', 'po', 'ham', 'waden'];
const primaryOf = id => Object.entries(MM[id] || {}).filter(([, f]) => f >= 1).map(([m]) => m);
const secondaryOf = id => Object.entries(MM[id] || {}).filter(([, f]) => f < 1).map(([m]) => m);
const MUSCLE_SHAPES = {
  brust: '<path d="M12.2 16.2Q16 14.8 19.6 16v5.6q-4 1.6-7.4-.6Z"/><path d="M27.8 16.2Q24 14.8 20.4 16v5.6q4 1.6 7.4-.6Z"/>',
  schulter: '<ellipse cx="10.6" cy="16.6" rx="2.8" ry="3"/><ellipse cx="29.4" cy="16.6" rx="2.8" ry="3"/>',
  bizeps: '<path d="M6.7 20.2q1.6-1.4 3.2 0l-.3 7.4q-1.5 1-2.9 0Z"/><path d="M33.3 20.2q-1.6-1.4-3.2 0l.3 7.4q1.5 1 2.9 0Z"/>',
  trizeps: '<path d="M6.7 20.2q1.6-1.4 3.2 0l-.3 7.4q-1.5 1-2.9 0Z"/><path d="M33.3 20.2q-1.6-1.4-3.2 0l.3 7.4q1.5 1 2.9 0Z"/>',
  bauch: '<rect x="16.4" y="23" width="7.2" height="11.6" rx="2.2"/><path d="M20 23.4v10.8M16.8 26.8h6.4M16.8 30.6h6.4" stroke="var(--card)" stroke-width=".7" opacity=".7"/>',
  quad: '<path d="M13.8 37.4h5.6l-.5 11.4h-4.3Z"/><path d="M26.2 37.4h-5.6l.5 11.4h4.3Z"/>',
  ham: '<path d="M13.8 40h5.6l-.5 9h-4.3Z"/><path d="M26.2 40h-5.6l.5 9h4.3Z"/>',
  po: '<ellipse cx="16.6" cy="36.6" rx="3.5" ry="3"/><ellipse cx="23.4" cy="36.6" rx="3.5" ry="3"/>',
  ruecken: '<path d="M12.4 16.4Q20 13.8 27.6 16.4l-1 12.4Q20 32 13.4 28.8Z"/>',
  waden: '<path d="M14.8 51.2h3.8l-.5 7.6h-2.8Z"/><path d="M25.2 51.2h-3.8l.5 7.6h2.8Z"/>'
};
const BODY = '<circle cx="20" cy="7" r="4.8"/><rect x="18" y="11" width="4" height="3.4" rx="1"/><path d="M11 14.2Q20 12 29 14.2L30.2 22Q28.3 30 27.3 36.2H12.7Q11.7 30 9.8 22Z"/><path d="M10.2 15.2Q6.4 15.8 6.2 21.6L5.8 30.2q1.6 1 3.2 0L10.6 22Z"/><path d="M29.8 15.2Q33.6 15.8 33.8 21.6l.4 8.6q-1.6 1-3.2 0L29.4 22Z"/><path d="M5.8 30.6 5 40.2q1.4 1 2.8 0L9 30.6Z"/><path d="M34.2 30.6l.8 9.6q-1.4 1-2.8 0L31 30.6Z"/><path d="M12.8 35.6h7l-.6 14.4h-5.2Z"/><path d="M27.2 35.6h-7l.6 14.4h5.2Z"/><path d="M14 50h5l-.6 12.6h-3.6Z"/><path d="M26 50h-5l.6 12.6h3.6Z"/>';
function muscleFig(keys, size = 34, col = 'var(--pro)') {
  keys = keys.filter(k => MUSCLE_SHAPES[k]);
  const front = keys.filter(k => !BACK.includes(k)), back = keys.filter(k => BACK.includes(k));
  const one = (ks, isBack) => `<svg class="mfig" viewBox="0 0 40 64" style="height:${size}px;width:${size * 40 / 64}px" aria-hidden="true"><g fill="var(--body)">${BODY}</g>${isBack ? '<path d="M20 15v19" stroke="var(--card)" stroke-width=".9" fill="none" opacity=".8"/>' : ''}<g class="mhi" fill="${col}">${ks.map(k => MUSCLE_SHAPES[k]).join('')}</g></svg>`;
  const parts = [];
  if (front.length || !back.length) parts.push(one(front, false));
  if (back.length) parts.push(one(back, true));
  return `<span class="mfigs" title="${esc(keys.map(k => MUSCLES.find(m => m[0] === k)?.[1] || k).join(', '))}">${parts.join('')}</span>`;
}

/* ---------- Ansichten ---------- */
const emptyCard = (icon, col, title, text, btnId, btnLabel) => `<section class="card empty"><span class="ico" style="background:${col};margin:0 auto 10px;width:52px;height:52px;border-radius:16px">${ic(icon)}</span><b style="font-size:18px">${title}</b><p>${text}</p>${btnId ? `<button class="btn" style="--c:${col}" id="${btnId}">${ic('plus')}${btnLabel}</button>` : ''}</section>`;
function levelCurve(pastDays, futDays, k) {
  const now = Date.now(), pts = [];
  for (let t = now - pastDays * DAY; t < now; t += DAY / 4) pts.push([t, level(t, k)]);
  pts.push([now, level(now, k)]);
  for (let t = now + DAY / 4; t <= now + futDays * DAY; t += DAY / 4) pts.push([t, level(t, k), true]);
  return pts;
}
/* mg-Schild an jeder Injektion in der Wirkstoffkurve, farbig nach Dosis (wie in der Gewichtskurve) */
function injTags(svg, pts, k, h) {
  if (h < 100 || !pts.length) return svg;
  const x0 = pts[0][0], x1 = pts[pts.length - 1][0], ys = pts.map(p => p[1]); let y0 = Math.min(...ys), y1 = Math.max(...ys); const pad = (y1 - y0) * .12 || 1; y0 -= pad; y1 += pad;
  const all = D.inj.filter(i => cmpOf(i) === k && i.mg > 0), lv = [...new Set(all.map(i => i.mg))].sort((a, b) => a - b);
  const inj = all.filter(i => i.d >= x0 && i.d <= x1).sort((a, b) => a.d - b.d); if (!inj.length) return svg;
  let lastX = -99; const tags = [];
  for (const i of inj) { const x = (i.d - x0) / (x1 - x0) * 100; if (x - lastX < 13) continue; lastX = x; const yv = level(i.d + DAY / 2, k), y = (1 - (yv - y0) / (y1 - y0)) * 100; tags.push(`<span class="dosetag" style="left:${Math.min(Math.max(x, 8), 92)}%;top:calc(${Math.max(y, 0)}% - 26px);background:${DOSE_COLS[lv.indexOf(i.mg) % DOSE_COLS.length]}">${fmt(i.mg, 2)} mg</span>`); }
  return `<div style="position:relative;margin-top:26px">${svg}${tags.join('')}</div>`;
}
/* Wirkstoffkurve: ein Wirkstoff als Fläche, mehrere als farbige Linien mit Legende */
function levelChart(past, fut, h) {
  const ks = curveCmps(), now = Date.now();
  if (!ks.length && usedCmps().length) return `<p class="small mute" style="margin:6px 0">${fmtN('Für {n} gibt es keine verlässliche Halbwertszeit, deshalb keine Kurve. Injektionen, Vial und Einheiten werden trotzdem erfasst.', usedCmps().map(k => CMPS[k].s).join(', '))}</p>`;
  if (ks.length <= 1) { const pts = levelCurve(past, fut, ks[0]); return injTags(lineChart(pts, cmpCol(ks[0] || 'reta'), {h, now}), pts, ks[0] || 'reta', h); }
  return multiChart(ks.map(k => ({pts: levelCurve(past, fut, k), col: CMPS[k].c})), {h, now});
}
const levelBig = (size = 'big') => { const ks = curveCmps(), now = Date.now(); if (!ks.length && usedCmps().length) return `<div class="${size}">–</div>`; return ks.length <= 1 ? `<div class="${size}">${fmt(level(now), 2)}<small>mg</small></div>` : `<div class="cmplv">${ks.map(k => `<div style="color:${CMPS[k].c}"><b>${fmt(level(now, k), 2)}</b><small>mg ${CMPS[k].s}</small></div>`).join('')}</div>`; };
const todayFoods = (off = 0) => { const s = dayStart(Date.now()) + off * DAY; return D.foods.filter(f => f.d >= s && f.d < s + DAY); };

function home() {
  const g = macroGoals(), foods = todayFoods(), now = Date.now();
  const p = sum(foods, 'p'), kc = sum(foods, 'kcal'), cb = sum(foods, 'c'), ft = sum(foods, 'f');
  const meals = new Set(foods.map(f => f.meal)).size;
  const moved = D.workouts.some(w => dayKey(w.d) === dayKey(now));
  const weighed = D.weights.some(w => w.d >= weekStart(now));
  const goals = [
    {t: 'Mahlzeiten eintragen', d: `${Math.min(meals, 3)} von 3`, i: 'utensils', c: 'var(--ora)', v: meals / 3},
    {t: 'Eiweißziel', d: `${fmt(p, 0)} von ${g.p} g`, i: 'zap', c: 'var(--pro)', v: g.p ? p / g.p : 0},
    {t: 'Bewegung', d: moved ? 'Erledigt' : 'Training oder Lauf', i: 'footprints', c: 'var(--vio)', v: moved ? 1 : 0},
    {t: 'Wiegen diese Woche', d: weighed ? 'Erledigt' : 'Noch offen', i: 'scale', c: 'var(--teal)', v: weighed ? 1 : 0},
    ...(D.settings.checkin === false ? [] : [{t: 'Check-in', d: checkOf() ? 'Erledigt' : 'Noch offen', i: 'heart-handshake', c: 'var(--pro)', v: checkOf() ? 1 : 0}])
  ];
  const done = goals.filter(x => x.v >= 1).length;
  const hour = new Date().getHours();
  const greet = hour < 5 ? 'Gute Nacht' : hour < 11 ? 'Guten Morgen' : hour < 17 ? 'Guten Tag' : hour < 22 ? 'Guten Abend' : 'Gute Nacht';
  const st = streak(), bs = badges(), w = lastW(), f = firstW(), li = lastInj(), v = activeVial();
  const wk = weekStart(now), kraft = D.workouts.filter(x => x.kind === 'kraft' && x.d >= wk).length, lauf = D.workouts.filter(x => x.kind === 'lauf' && x.d >= wk).length;
  const injCard = li ? `<section class="card" data-tab="inj" role="button" tabindex="0">
    ${head('Injektion', 'syringe', 'var(--ind)')}
    <div class="row between" style="align-items:flex-end">
      <div><div class="small mute">Nächste</div><div style="font-size:26px;font-weight:900;line-height:1.1">${dueBig()}</div><div class="small mute">${dueSub()}</div></div>
      <div style="text-align:right"><div class="small mute">Im Körper, Schätzung</div>${levelBig()}</div>
    </div>
    <div style="margin:10px 0 6px;color:var(--ink)">${levelChart(14, 7, 64)}</div>
    ${v ? `<div class="row">${contSVG(v, vialLeft(v) / v.total, 22)}<div class="small"><b>${contName(v)}: ${fmt(vialLeft(v), 2)} mg übrig</b><div class="mute">Letzte Dosis ${fmt(li.mg, 2)} mg am ${fdate(li.d)}</div>${v.exp && expDays(v) <= 3 ? `<div style="color:${expDays(v) < 0 ? 'var(--pro)' : 'var(--ora)'};font-weight:900">${ic('triangle-alert')} ${contName(v)} ${expText(expDays(v))}</div>` : ''}</div></div>` : `<div class="small mute">Letzte Dosis ${fmt(li.mg, 2)} mg am ${fdate(li.d)}</div>`}
  </section>` : emptyCard('syringe', 'var(--ind)', 'Injektion', 'Trag deine erste Injektion ein. Dann siehst du hier, wann die nächste fällig ist.', 'addInj', 'Injektion eintragen');
  return `
  <div class="row between" style="margin:4px 0 12px;gap:8px">
    <div class="row" style="gap:10px;min-width:0">${logoSVG(40)}<div style="min-width:0"><div class="small mute" style="font-weight:900;white-space:nowrap">${new Date().toLocaleDateString(LOC, {weekday: 'long', day: 'numeric', month: 'long'})}</div><h2 style="margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:clamp(18px,5.4vw,23px)">${greet}${D.profile?.name ? `, ${esc(D.profile.name)}` : ''}</h2></div></div>
    <div class="row" style="gap:6px;flex:none"><span class="streak" aria-label="Serie ${st} Tage">${ic('flame')}${st}</span><button class="iconbtn" id="openSettings" aria-label="Einstellungen">${ic('settings')}</button></div>
  </div>
  <div class="row" style="gap:8px;margin:0 0 14px"><button class="guidepill" id="guideBtn">${ic('graduation-cap')}<b>Anfänger-Guide</b></button><button class="guidepill" id="calBtn" style="--teal:#6166f5;flex:0 0 auto">${ic('calendar-days')}<b>Kalender</b></button></div>
  <div class="tiles">
    ${[['Injektion', 'syringe', 'var(--ind)', 'inj'], ['Essen', 'utensils', 'var(--ora)', 'food'], ['Wiegen', 'scale', 'var(--teal)', 'body'], ['Training', 'dumbbell', 'var(--vio)', 'train']].map(x => `<button class="tile" style="--c:${x[2]}" data-tab="${x[3]}">${ic(x[1])}${x[0]}</button>`).join('')}
  </div>
  <section class="card">
    ${head('Tagesziele', 'target', 'var(--teal)', `<b class="num" style="color:${done === goals.length ? 'var(--teal)' : 'var(--mute)'}">${done} / ${goals.length}</b>`)}
    ${goals.map(x => `<div class="goal" style="--c:${x.c}"><span class="dot ${x.v >= 1 ? 'ok' : ''}">${ic(x.v >= 1 ? 'check' : x.i)}</span><div style="flex:1"><div class="row between"><b>${x.t}</b><span class="small mute">${x.d}</span></div>${bar(x.v, x.c)}</div></div>`).join('')}
  </section>
  ${D.settings.checkin === false ? '' : checkCard()}
  ${injCard}
  <section class="card" data-tab="food" role="button" tabindex="0">
    ${head('Ernährung heute', 'utensils', 'var(--ora)')}
    <div class="row" style="gap:18px">
      ${ring(kc / kcalGoal(), '#f8832f', 100, 12, `<b class="num">${fmt(kc, 0)}</b><div class="small mute">von ${fmt(kcalGoal(), 0)}</div>`)}
      <div style="flex:1" class="col">
        ${[['Eiweiß', p, g.p, '#ec4c6a'], ['Kohlenhydrate', cb, g.c, '#f6ad1f'], ['Fett', ft, g.f, '#3d9cf0']].map(m => `<div><div class="row between small"><b>${m[0]}</b><span class="mute num">${fmt(m[1], 0)} / ${m[2]} g</span></div>${bar(m[2] ? m[1] / m[2] : 0, m[3])}</div>`).join('')}
      </div>
    </div>
  </section>
  <div class="two" style="margin-bottom:16px">
    <section class="card" data-tab="body" role="button" tabindex="0">${head('Körper', 'scale', 'var(--teal)')}${w ? `<div class="big">${fmt(toU(w.kg, 'kg'))}<small data-nounit>${uName('kg')}</small></div><div class="small" style="color:${w.kg <= f.kg ? 'var(--teal)' : 'var(--ora)'};font-weight:900">${w.kg - f.kg > 0 ? '+' : ''}${fmt(w.kg - f.kg)} kg seit Start</div>${bmiOf(w.kg) ? `<div class="small" style="font-weight:800"><span class="mute">BMI</span> ${fmt(bmiOf(w.kg), 1)} <span style="color:${bmiCat(bmiOf(w.kg))[1]}">${bmiCat(bmiOf(w.kg))[0]}</span></div>` : ''}${(() => { const r = weeklyRate(); return r ? `<div class="small" style="font-weight:800;color:${r.kg < 0 && Math.abs(r.pct) > 1 ? 'var(--ora)' : 'var(--mute)'}">${r.kg > 0 ? '+' : '−'}${fmt(Math.abs(r.kg), 2)} kg pro Woche</div>` : lastBfEntry() ? `<div class="small mute">Körperfett ${fmt(lastBfEntry().bf)} %</div>` : ''; })()}` : '<div class="small mute">Noch keine Messung</div>'}</section>
    <section class="card" data-tab="train" role="button" tabindex="0">${head('Training', 'dumbbell', 'var(--vio)')}<div class="small" style="font-weight:900;color:var(--ora)">${ic('flame')} ${fmt(burnedDay(), 0)} kcal heute verbrannt</div>${stepsOf(Date.now()) != null ? `<div class="small mute">${ic('footprints')} ${fmt(stepsOf(Date.now()), 0)} Schritte</div>` : ''}<div class="small mute">Diese Woche ${fmt(burnedWeek(), 0)} kcal</div><div style="font-size:24px;font-weight:900">${kraft}/${D.train.days} <span class="small mute">Kraft</span></div><div style="font-size:24px;font-weight:900">${lauf}/${D.settings.runsPerWeek} <span class="small mute">Läufe</span></div></section>
  </div>
  <section class="card">
    ${head('Abzeichen', 'award', '#e2a400', `<b class="mute">${bs.filter(b => b.done).length} / ${bs.length}</b>`)}
    <div class="badges">${bs.map((b, i) => `<button class="badge ${b.done ? '' : 'lock'}" style="--c:${b.col}" data-badge="${i}"><span>${ic(b.done ? b.icon : 'lock')}</span>${esc(b.name)}</button>`).join('')}</div>
  </section>`;
}

function inj() {
  const li = lastInj(), v = activeVial(), c = D.calc, cc = c.vial / c.water, units = c.dose / cc * 100, now = Date.now();
  const top = li ? `<section class="card">
    <div class="row between" style="align-items:flex-start">
      <div><div class="small mute">Im Körper, Schätzung</div>${levelBig()}</div>
      <div style="text-align:right"><div class="small mute">Nächste Injektion</div><div style="font-size:20px;font-weight:900;color:${activePause() ? 'var(--mute)' : 'var(--ind)'}">${dueBig()}</div><div class="small mute">${dueSub()}${D.settings.remind && nextDue() && !activePause() ? `, ${pad2(D.settings.remindHour)}:00 Uhr` : ''}</div></div>
    </div>
    <div style="margin:12px 0 4px;color:var(--ink)">${levelChart(28, 14, 150)}</div>${cmpLegend()}
    <p class="small mute" style="margin:4px 0 0">Durchgezogen: Verlauf. Gestrichelt: Prognose ohne weitere Dosis. ${multiCmp() ? 'Jeder Wirkstoff hat seine eigene Kurve, mg verschiedener Wirkstoffe kann man nicht zusammenzählen.' : fmtN('Schätzung mit Halbwertszeit {n} Tage, keine Messung.', fmt(cmpHalf(usedCmps()[0] || 'reta')))}</p>
    ${pauseBanner()}
    <div class="injbtns"><button class="btn" id="addInj">${ic('plus')}Injektion eintragen</button><button class="btn ghost" style="--c:var(--mute)" id="addSkip">${ic('circle-pause')}Auslassen</button></div>
  </section>
  ${D.weights.length >= 2 && D.inj.some(x => x.mg > 0) ? `<section class="card">${head('Gewicht und Dosis', 'trending-down', 'var(--teal)')}${doseBar()}<div style="color:var(--ink)">${trendChart('#16a896')}</div><p class="small mute" style="margin:6px 0 0">Jede Farbe ist eine Dosisstufe. Das Schild zeigt, ab wann du welche Dosis hattest.</p></section>` : ''}` : emptyCard('syringe', 'var(--ind)', 'Noch keine Injektion', 'Trag deine Injektionen ein. Die App schätzt, wie viel noch im Körper ist, und erinnert dich an die nächste.', 'addInj', 'Injektion eintragen');
  let vialCard;
  if (v) {
    const left = vialLeft(v), frac = left / v.total, dose = li ? li.mg : D.calc.dose, k = conc(v), mixedDays = Math.max(0, Math.round((dayStart(now) - dayStart(v.mixed)) / DAY));
    const ed = expDays(v), own = vialOwn(v), outs = vialOuts(v), shared = outs.filter(o => o.kind === 'share').reduce((s, o) => s + o.mg, 0), wasted = outs.filter(o => o.kind !== 'share').reduce((s, o) => s + o.mg, 0), wk = vialWeekly(v);
    const byP = multiP() ? D.people.map(x => [x.name, allInj().filter(i => whoOf(i) === x.id).reduce((s, i) => s + injFrom(i, v), 0), x.color]) : [['Du', own, 'var(--ind)']];
    const expCol = ed === null ? 'var(--mute)' : ed < 0 ? 'var(--pro)' : ed <= 3 ? 'var(--ora)' : 'var(--teal)';
    vialCard = `<section class="card">
    ${head(isPen(v) ? 'Aktiver Pen' : 'Aktives Vial', isPen(v) ? 'syringe' : 'test-tubes', 'var(--vio)', `<button class="chip preset" style="--c:var(--vio)" id="vialList">${ic('history')}Verlauf</button>`)}
    <div class="vsel">${activeVials().map(x => `<button data-vsel="${x.id}" aria-pressed="${x.id === v.id}" style="--c:${CMPS[cmpOf(x)].c}">${contSVG(x, vialLeft(x) / x.total, 15)}<b>${CMPS[cmpOf(x)].s}</b></button>`).join('')}${activeVials().length < CMP_KEYS.length ? `<button id="addCmp" class="vadd" aria-label="Weiteren Wirkstoff hinzufügen">${ic('plus')}</button>` : ''}</div>
    ${incCount() > 1 ? `<div class="gbox" style="--c:var(--ora)">${ic('triangle-alert')}<span>Zwei Wirkstoffe gleichzeitig: Beide wirken über GLP-1, Nebenwirkungen können sich verstärken. Dazu gibt es keine Studien. <br><button class="chip preset" style="--c:var(--ora);margin-top:6px" id="comboInfo">${ic("book-open")}Mehr dazu</button></span></div>` : ''}
    <div class="row" style="gap:18px;align-items:center">
      <div style="color:var(--ink)">${contSVG(v, frac, 82)}</div>
      <div class="col" style="gap:6px">
        <div class="big">${fmt(left, 2)}<small>mg übrig</small></div>
        <div class="mute">${isPen(v) ? `${fmt(left / k * 100, 0)} von ${fmt(v.water * 100, 0)} E, ${fmt(v.total)} mg Pen` : `${fmt(left / k, 2)} von ${fmt(v.water)} ml, ${fmt(v.total)} mg Vial`}</div>
        <div class="small mute">${isPen(v) ? 'Angebrochen' : 'Gemischt'} ${daysAgo(mixedDays)}, ${isPen(v) ? `${fmt(k / 100, 3)} mg pro Einheit` : `${fmt(k, 2)} mg/ml`}</div>
        <div class="chips">${dose && left + 1e-6 < dose ? chip(`Reicht nicht mehr für ${fmt(dose, 2)} mg`, 'triangle-alert', 'var(--ora)') : dose && !wk.others ? chip(`Reicht für ${Math.floor(left / dose + 1e-6)} × ${fmt(dose, 2)} mg`, 'syringe', 'var(--ind)') : ''}${wk.others && wk.total > 0 ? chip(`Bei euch zusammen etwa ${fmt(left / wk.total, 1)} Wochen`, 'users', 'var(--teal)') : ''}${v.exp ? chip(`${expText(ed)}`, ed !== null && ed <= 3 ? 'triangle-alert' : 'calendar-clock', expCol) : ''}</div>
      </div>
    </div>
    ${shared || wasted || multiP() ? `<div style="margin-top:12px">
      <div class="row" style="gap:2px;height:10px;border-radius:9px;overflow:hidden;background:var(--soft)">${[...byP.map(x => [x[1], x[2]]), [shared, 'var(--teal)'], [wasted, 'var(--ora)'], [left, 'color-mix(in srgb,var(--vio) 30%,transparent)']].map(x => `<span style="height:100%;width:${x[0] / v.total * 100}%;background:${x[1]}"></span>`).join('')}</div>
      <div class="row small" style="gap:12px;flex-wrap:wrap;margin-top:6px">${[...byP, ['Andere', shared, 'var(--teal)'], ['Verworfen/sonst.', wasted, 'var(--ora)'], ['Übrig', left, 'var(--vio)']].filter(x => x[1] > 0 || x[0] === 'Übrig').map(x => `<span class="row" style="gap:5px"><span style="width:9px;height:9px;border-radius:50%;background:${x[2]}"></span><b>${esc(x[0])}</b> <span class="mute">${fmt(x[1], 2)} mg</span></span>`).join('')}</div>
    </div>` : ''}
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px"><button class="btn ghost" style="--c:var(--teal);padding:12px 6px;font-size:14px" id="vialOut">${ic('share-2')}Entnahme</button><button class="btn ghost" style="--c:var(--vio);padding:12px 6px;font-size:14px" id="vialFix">${ic('pencil')}Ändern</button><button class="btn ghost" style="--c:var(--vio);padding:12px 6px;font-size:14px" id="newVial">${ic('flask-conical')}Neu</button></div>
    <p class="small mute" style="margin:8px 0 0">Entnahme: Dosis für jemand anderen, verworfen oder sonstiges. Wird vom ${contName(v)} abgezogen, zählt aber nicht zu deinen Injektionen.</p>
  </section>`;
  } else {
    vialCard = emptyCard('test-tubes', 'var(--vio)', 'Kein aktives Vial oder Pen', 'Leg ein Vial (z. B. 10 oder 20 mg mit BAC-Wasser) oder einen Pen (z. B. 80 Einheiten) an. Jede Injektion wird abgezogen und du siehst, wie viel noch drin ist.', 'newVial', 'Vial oder Pen anlegen');
  }
  const hist = [...D.inj.map(i => ({...i, _k: 'inj'})), ...(D.outs || []).map(o => ({...o, _k: 'out'})), ...D.skips.map(o => ({...o, _k: 'skip'}))].sort((a, b) => b.d - a.d);
  const siteCard = li ? `<section class="card">${head('Spritzstellen', 'map-pin', 'var(--ind)')}<div class="row" style="gap:12px;align-items:flex-start"><div style="flex:0 0 46%">${siteMap(null, false)}</div><div style="flex:1">${siteLegend().replace('grid-template-columns:repeat(2,minmax(0,1fr))', 'grid-template-columns:1fr')}</div></div><p class="small mute" style="margin-bottom:0">Rot: letzte 3 Tage, orange: diese Woche, grün: frei. Die Figur schaut dich an, ihre linke Seite ist rechts im Bild.</p></section>` : '';
  return `<h2>Injektion</h2>${top}${siteCard}${vialCard}
  <section class="card">
    ${head('Reta-Rechner', 'calculator', 'var(--vio)', `<button class="chip preset" style="--c:var(--teal)" id="guideBtn">${ic('graduation-cap')}Anleitung</button>`)}
    <div class="cmode" role="group" aria-label="Spritze oder Pen">${[['syr', 'Spritze', 'syringe'], ['pen', 'Pen', 'pen-line']].map(([k, l, i]) => `<button type="button" data-cmode="${k}" aria-pressed="${calcMode() === k}">${ic(i)}<b>${l}</b><small>${k === 'pen' ? fmtN('{n} Einheiten', penU()) : 'Vial + BAC-Wasser'}</small></button>`).join('')}</div>
    ${calcMode() === 'pen' ? `<label class="f" for="cpen">Wirkstoff im Pen <span class="row" style="gap:6px"><input id="cpen" type="text" inputmode="decimal" value="${fmt(penMg(), 2)}"><span class="small mute">mg</span></span></label>
    <label class="f">Einheiten pro Pen <span class="row" style="gap:6px"><b class="num">${penU()} ${UNIT}</b><span class="small mute" id="penPer">${fmt(penMg() / penU(), 3)} mg/E</span></span></label>` : `<label class="f" for="cvial">Wirkstoff im Vial <span class="row" style="gap:6px"><input id="cvial" type="text" inputmode="decimal" value="${fmt(c.vial, 2)}"><span class="small mute">mg</span></span></label>
    <label class="f">BAC-Wasser <span class="row" style="gap:6px"><button class="round" data-water="-0.5" aria-label="Weniger Wasser">${ic('minus')}</button><b class="num">${fmt(c.water)} ml</b><button class="round" data-water="0.5" aria-label="Mehr Wasser">${ic('plus')}</button></span></label>`}
    <label class="f" for="cdose">Deine Dosis <span class="row" style="gap:6px"><input id="cdose" type="text" inputmode="decimal" value="${fmt(c.dose, 3)}"><span class="small mute">mg</span></span></label>
    <div id="calcOut">${calcOut()}</div>
    <p class="small mute" style="margin-bottom:0">Reine Umrechnung deiner Eingaben, ersetzt keine ärztliche Beratung.</p>
  </section>
  ${hist.length ? `<section class="card">
    ${head('Verlauf', 'history', 'var(--ind)', `<span class="small mute">${hist.length} Einträge</span>`)}
    <div>${hist.slice(0, U.histAll ? 300 : 8).map(i => i._k === 'skip' ? skipItem(i) : i._k === 'out' ? `<div class="item" data-outedit="${i.id}" role="button" tabindex="0">${tile(OUT_KINDS[i.kind]?.[1] || 'circle-minus', OUT_KINDS[i.kind]?.[2] || 'var(--mute)')}<div style="flex:1"><b>${fdate(i.d)}, ${ftime(i.d)}</b><div class="small mute">${esc(OUT_KINDS[i.kind]?.[0] || 'Entnahme')}${i.who ? `: ${esc(i.who)}` : ''}${i.note ? `, ${esc(i.note)}` : ''}</div></div><b class="num mute">−${fmt(i.mg, 2)} mg</b></div>` : `<div class="item" data-injedit="${i.id}" role="button" tabindex="0">${tile('syringe', multiCmp() ? CMPS[cmpOf(i)].c : 'var(--ind)')}<div style="flex:1"><b>${fdate(i.d)}, ${ftime(i.d)}</b><div class="small mute">${multiCmp() ? `<b style="color:${CMPS[cmpOf(i)].c}">${CMPS[cmpOf(i)].s}</b>, ` : ''}${esc(siteLabel(i.site))}${injUnits(i) ? `, ${injUnits(i)} ${UNIT}` : ''}${i.parts ? ` ${ic('split')}` : ''}${i.note ? `, ${esc(i.note)}` : ''}</div></div><b class="num">${fmt(i.mg, 2)} mg</b></div>`).join('')}</div>
    ${!U.histAll && hist.length > 8 ? `<button class="btn ghost" style="--c:var(--ind);margin-top:10px" data-histall>${ic('chevrons-down')}${fmtN('Alle {n} anzeigen', hist.length)}</button>` : ''}
    ${cmpLegend()}<p class="small mute" style="margin-bottom:0">Antippen zum Ändern oder Löschen.</p>
  </section>` : ''}`;
}
function pauseBanner() {
  const p = activePause();
  if (!p) return '';
  return `<div class="gbox" style="--c:var(--mute);margin-top:12px">${ic('circle-pause')}<span><b>${esc(pauseText(p))}</b> ${fmtN('Seit {n}', fdate(p.d))}${p.reason ? `, ${esc(skipReason(p.reason))}` : ''}. Die App erinnert dich nicht an Injektionen, solange die Pause läuft.<br><button class="chip preset" style="--c:var(--ind);margin-top:8px" id="endPause">${ic('play')}Pause beenden</button></span></div>`;
}
const skipItem = i => `<div class="item" data-skipedit="${i.id}" role="button" tabindex="0">${tile('circle-pause', 'var(--mute)')}<div style="flex:1"><b>${fdate(i.d)}</b><div class="small mute">${i.kind === 'pause' ? esc(pauseText(i)) : 'Dosis bewusst ausgelassen'}${i.reason ? `, ${esc(skipReason(i.reason))}` : ''}${i.note ? `, ${esc(i.note)}` : ''}</div></div><b class="num mute">0 mg</b></div>`;
/* Spritzengröße: alle U-100, nur Fassungsvermögen und Skala sind anders */
const SYRS = [30, 50, 100];
const syrCap = () => SYRS.includes(D.settings.syr) ? D.settings.syr : 100;
const syrStep = cap => cap === 100 ? 2 : 1;
/* Wie oft aufziehen, wenn die Dosis nicht in eine Spritze passt */
const syrDraws = (units, cap = syrCap()) => { const out = []; let r = Math.round(units * 10) / 10; while (r > cap + .05 && out.length < 9) { out.push(cap); r = Math.round((r - cap) * 10) / 10; } out.push(r); return out; };
const syrNote = (units, cap = syrCap()) => units > cap + .05 ? fmtN('Passt nicht in eine {n}-E-Spritze', cap) + `: ${fmtN('{n}× aufziehen', syrDraws(units, cap).length)}, ${syrDraws(units, cap).map(x => fmt(x)).join(' + ')} ${UNIT}.` : '';
function syrScale(units, cap = syrCap(), anim = true) {
  const L = 40, W = 250, u = Math.max(0, Math.min(units || 0, cap)), w = u / cap * W, step = syrStep(cap), major = cap === 100 ? 10 : 5, lab = cap === 50 ? 10 : major;
  let ticks = '';
  for (let t = 0; t <= cap + 1e-9; t += step) { const x = L + t / cap * W, big = t % major === 0; ticks += `<line x1="${x.toFixed(1)}" y1="22" x2="${x.toFixed(1)}" y2="${big ? 36 : 29}" stroke="currentColor" stroke-opacity="${big ? .55 : .3}" stroke-width="${big ? 1.6 : 1}"/>`; if (t % lab === 0) ticks += `<text x="${x.toFixed(1)}" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor" fill-opacity=".55">${t}</text>`; }
  return `<svg class="syr${anim ? ' grow' : ''}" viewBox="0 0 330 66" role="img" aria-label="${esc(fmtN('{n}-E-Spritze', cap))}: ${fmt(u)} ${UNIT}">
    <rect x="4" y="27" width="${L - 4}" height="5" rx="2" fill="currentColor" fill-opacity=".35"/>
    <rect x="${L}" y="18" width="${W}" height="24" rx="5" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
    <rect class="syrfill" x="${L}" y="20" width="${w.toFixed(1)}" height="20" rx="3" fill="var(--vio)" fill-opacity=".55"/>
    ${ticks}
    <g class="syrplunger" style="--dx:${w.toFixed(1)}px"><rect x="${L + 1}" y="19" width="6" height="22" rx="2" fill="var(--vio)"/><rect x="${L + 7}" y="27" width="${W + 18}" height="6" rx="2" fill="currentColor" fill-opacity=".25"/><rect x="${L + W + 25}" y="16" width="5" height="28" rx="2" fill="currentColor" fill-opacity=".35"/></g>
  </svg>`;
}
const syrPick = () => `<div class="syrpick" role="group" aria-label="Spritzengröße">${SYRS.map(n => `<button type="button" data-syr="${n}" aria-pressed="${syrCap() === n}">${n} ${UNIT}<small>${fmt(n / 100, 1)} ml</small></button>`).join('')}</div>`;
/* Pen: immer 80 Einheiten (einstellbar über das angelegte Pen), nur ganze Einheiten am Drehknopf */
const calcMode = () => D.calc.mode === 'pen' ? 'pen' : 'syr';
const penU = () => { const v = activeVial(); return isPen(v) && v.water > 0 ? Math.round(v.water * 100) : (+D.settings.penUnits > 0 ? +D.settings.penUnits : 80); };
const penMg = () => +D.calc.pen > 0 ? +D.calc.pen : (() => { const v = activeVial(); return isPen(v) ? v.total : 10; })();
function penScale(units, total, anim = true) {
  const u = Math.max(0, Math.min(units || 0, total)), L = 46, W = 168, w = u / total * W, shown = Math.round(u);
  let ticks = '';
  for (let t = 0; t <= total; t += 5) { const x = L + W - t / total * W, big = t % 20 === 0; ticks += `<line x1="${x.toFixed(1)}" y1="${big ? 22 : 25}" x2="${x.toFixed(1)}" y2="29" stroke="currentColor" stroke-opacity="${big ? .55 : .3}" stroke-width="${big ? 1.5 : 1}"/>`; if (big) ticks += `<text x="${x.toFixed(1)}" y="17" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor" fill-opacity=".5">${t}</text>`; }
  return `<svg class="pensc${anim ? ' grow' : ''}" viewBox="0 0 330 74" role="img" aria-label="${esc(fmtN('{n} Einheiten am Pen einstellen', shown))}">
    <defs><linearGradient id="pbody" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7b7ff8"/><stop offset="1" stop-color="#4b3fb8"/></linearGradient>
    <linearGradient id="pknob" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e6e6ee"/><stop offset="1" stop-color="#8a8a96"/></linearGradient></defs>
    <rect x="4" y="37" width="20" height="2.4" rx="1" fill="currentColor" fill-opacity=".45"/>
    <path d="M24 31 H${L - 4} V45 H24 Q20 45 20 41 V35 Q20 31 24 31 Z" fill="currentColor" fill-opacity=".25"/>
    <rect x="${L - 4}" y="27" width="${W + 8}" height="22" rx="6" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
    <rect x="${L}" y="30" width="${W}" height="16" rx="3" fill="var(--vio)" fill-opacity=".18"/>
    <rect class="pfill" x="${(L + W - w).toFixed(1)}" y="30" width="${w.toFixed(1)}" height="16" rx="3" fill="var(--vio)" fill-opacity=".7"/>
    ${ticks}
    <rect x="${L + W + 4}" y="22" width="62" height="32" rx="8" fill="url(#pbody)"/>
    <rect x="${L + W + 14}" y="28" width="42" height="20" rx="4" fill="#fff" fill-opacity=".95"/>
    <text class="pwin" x="${L + W + 35}" y="43" text-anchor="middle" font-size="14" font-weight="900" fill="#3a3d58" font-family="Nunito,system-ui">${shown}</text>
    <g class="pdial"><rect x="${L + W + 66}" y="24" width="36" height="28" rx="7" fill="url(#pknob)"/>
    <clipPath id="pkc"><rect x="${L + W + 68}" y="26" width="32" height="24" rx="5"/></clipPath>
    <g clip-path="url(#pkc)"><g class="pridge">${Array.from({length: 12}, (_, i) => `<rect x="${L + W + 60 + i * 5}" y="27" width="2.2" height="22" rx="1" fill="#000" fill-opacity=".18"/>`).join('')}</g></g></g>
    <text x="${L + W / 2}" y="66" text-anchor="middle" font-size="9.5" font-weight="800" fill="currentColor" fill-opacity=".55">${esc(fmtN('Diese Dosis {n} von', shown))} ${total} ${UNIT}</text>
  </svg>`;
}
function penOut(anim = true) {
  const total = penU(), mg = penMg(), per = mg / total, exact = per > 0 ? D.calc.dose / per : 0, units = Math.round(exact), real = units * per, doses = units > 0 ? Math.floor(total / units + 1e-9) : 0;
  const over = exact > total + .05, off = !over && exact > 0 && Math.abs(exact - units) > .05;
  return `<div class="big" style="margin:6px 0">${fmt(units, 0)}<small>Einheiten am Pen einstellen</small></div>
    <div class="mute small">${fmtN('{n} mg pro Einheit', fmt(per, 3))}, ${fmtN('Pen mit {n} mg', fmt(mg, 2))} ${fmtN('und {n} Einheiten', total)}</div>
    <div class="syrbox">${penScale(units, total, anim)}</div>
    <div class="chips" style="margin-top:10px">${chip(fmtN('{n} Dosen pro Pen', doses), 'layers', 'var(--teal)')}${units > 0 ? chip(fmtN('Rest {n} E', Math.max(total - doses * units, 0)), 'circle-dashed', 'var(--mute)') : ''}</div>
    ${over ? `<div class="gbox" style="--c:var(--ora);margin-top:10px">${ic('triangle-alert')}<span>${esc(fmtN('Die Dosis ist größer als ein ganzer Pen ({n} E).', total))}</span></div>` : off ? `<p class="small mute" style="margin:8px 0 0">${ic('ruler')} ${esc(fmtN('Der Pen stellt nur ganze Einheiten ein, also {n} E', units))} = ${fmt(real, 3)} mg ${esc(fmtN('statt {n} mg', fmt(D.calc.dose, 3)))}.</p>` : ''}`;
}
function calcOut(anim = true) {
  if (calcMode() === 'pen') return penOut(anim);
  const c = D.calc, cc = c.vial / c.water, units = c.dose / cc * 100, cap = syrCap(), step = syrStep(cap), note = syrNote(units, cap);
  const off = !note && units > 0 && Math.abs(units / step - Math.round(units / step)) > .05;
  return `<div class="big" style="margin:6px 0">${fmt(units)}<small>Einheiten</small></div>
    <div class="mute small">= ${fmt(c.dose / cc, 3)} ml (U-100), Konzentration ${fmt(cc, 2)} mg/ml</div>
    <div class="syrbox">${syrScale(units, cap, anim)}</div>
    ${syrPick()}
    ${note ? `<div class="gbox" style="--c:var(--ora);margin-top:10px">${ic('triangle-alert')}<span>${esc(note)}</span></div>` : off ? `<p class="small mute" style="margin:8px 0 0">${ic('ruler')} ${fmtN('Striche alle {n} E', step)}: ${fmtN('{n} E liegt zwischen', fmt(units))} ${Math.floor(units / step) * step} ${fmtN('und {n}', Math.ceil(units / step) * step)}.</p>` : ''}`;
}

const equipLine = () => { const e = eqs(), p = []; if (e.includes('m')) p.push('Geräte mit Steckgewicht, Kabelzug und Multipresse'); if (e.includes('d')) p.push('Kurzhanteln und Bank'); if (e.includes('b')) p.push('Langhantel'); if (e.includes('d') || e.includes('b')) p.push('Klimmzugstange und Dipbarren'); return p.join(', ') + '.'; };
/* Ausrüstung: mehrere gleichzeitig wählbar, mindestens eine bleibt an */
const eqPick = () => `<div style="margin-bottom:12px"><div class="small mute" style="font-weight:900;margin-bottom:6px">Ausrüstung (mehrere möglich)</div><div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr));margin:0">${[['m', 'Geräte'], ['d', 'Kurzhanteln'], ['b', 'Langhantel']].map(([k, l]) => `<button aria-pressed="${eqs().includes(k)}" data-eqt="${k}">${l}</button>`).join('')}</div></div>`;
/* „Was schaffst du schon?“ und „Mein Studio“ */
const trainTools = () => { const nk = Object.keys(D.train.known || {}).length, ne = (D.train.noEq || []).length; return `<div class="two" style="gap:8px;margin-top:12px"><button class="btn ghost" style="--c:var(--pro);padding:10px" id="knownBtn">${ic('weight')}Was schaffst du schon?${nk ? ` (${nk})` : ''}</button><button class="btn ghost" style="--c:var(--teal);padding:10px" id="gymBtn">${ic('building-2')}Mein Studio${ne ? ` (−${ne})` : ''}</button></div>`; };
const leanLine = () => {
  const w = lastW(); if (!w) return 'Trag dein Gewicht ein, dann passen die Startgewichte zu dir.';
  const b = lastBfEntry(), mu = lastMuEntry();
  if (mu) return `Startgewichte aus deiner Muskelmasse (${fmt(mu.mu)} kg laut Waage), angepasst an Alter, Geschlecht und Erfahrung.`;
  return b ? `Startgewichte aus deiner fettfreien Masse (${fmt(b.kg * (1 - b.bf / 100))} kg laut Waage).` : `Startgewichte aus deinem Gewicht (${fmt(w.kg)} kg). Mit Körperfett von der Waage werden sie genauer.`;
};
function exRow(id, sets = 3) {
  const dl = deloadState().on; if (dl) sets = deloadSets(sets);
  const e = DATA.ex[id], pl = plannedFor(id, sets), s = suggest(id, sets); if (dl && s.w) s.w = deloadW(id, s.w);
  return `<div role="button" tabindex="0" data-ex="${id}" data-sets="${sets}" style="cursor:pointer">${figCanvas(id, 56)}<div style="flex:1"><b>${esc(e.n)}</b><div class="small mute">${esc(e.mu)}</div><div class="chips" style="margin-top:6px">${chip(`${pl.sets} × ${pl.r[0]} bis ${pl.r[1]} Wdh.`, 'repeat', 'var(--vio)')}${s.w ? chip(`${fmt(s.w)} kg`, 'weight', 'var(--pro)') : e.bw ? chip('Körpergewicht', 'person-standing', 'var(--pro)') : ''}${chip(`${pl.rest >= 60 ? fmt(pl.rest / 60, 1) + ' min' : pl.rest + ' s'}`, 'timer', 'var(--ind)')}</div></div>${muscleFig(primaryOf(id), 46)}</div>`;
}
const opt = (key, vals, label, obj = D.train) => `<div style="margin-bottom:12px">${label ? `<div class="small mute" style="font-weight:900;margin-bottom:6px">${label}</div>` : ''}<div class="seg" style="grid-template-columns:repeat(${vals.length},minmax(0,1fr));margin:0">${vals.map(v => `<button aria-pressed="${obj[key] === v[0]}" data-opt="${key}:${v[0]}">${v[1]}</button>`).join('')}</div></div>`;

function train() {
  const seg = `<div class="seg" role="group" aria-label="Bereich" style="grid-template-columns:repeat(3,minmax(0,1fr))"><button aria-pressed="${U.sub === 'kraft'}" data-sub="kraft">Kraft</button><button aria-pressed="${U.sub === 'lauf'}" data-sub="lauf">Laufen</button><button aria-pressed="${U.sub === 'akt'}" data-sub="akt">Mehr</button></div>`;
  if (U.sub === 'lauf') return `<h2>Training</h2>${seg}${runView()}${burnCard()}`;
  if (U.sub === 'akt') return `<h2>Training</h2>${seg}${actView()}${burnCard()}`;
  const nSaved = (D.train.saved || []).length;
  const modeSeg = burnCard() + opt('mode', [[1, 'Eigene Auswahl'], [0, 'Wochenplan']], '') + `<button class="btn ghost" style="--c:var(--ind);margin:-4px 0 14px" id="myPlans">${ic('folder-open')}Meine Pläne${nSaved ? ` (${nSaved})` : ''}</button>` + deloadBanner();
  const tail = fineCard() + progressCard();
  if (D.train.mode === 1) return `<h2>Training</h2>${seg}${modeSeg}${customView(opt, leanLine())}${tail}`;
  const days = plan(), day = days[D.train.dayIndex % days.length];
  const sets = day.ex.reduce((n, e) => n + e.sets, 0);
  const vol = weeklyVolume();
  return `<h2>Training</h2>${seg}${modeSeg}
  <section class="card">
    ${head('Dein Plan', 'sliders-horizontal', 'var(--teal)')}
    ${opt('dur', [[30, '30 min'], [45, '45 min'], [60, '60 min'], [90, '90 min']], 'Dauer pro Training')}
    ${opt('days', [[2, '2×'], [3, '3×'], [4, '4×'], [5, '5×']], 'Trainings pro Woche')}
    ${opt('level', [[0, 'Einsteiger'], [1, 'Fortgeschritten']], 'Erfahrung')}
    ${eqPick()}
    <p class="small mute" style="margin:0">${equipLine()} ${leanLine()}</p>
    ${trainTools()}
    ${Object.keys(D.train.swaps || {}).length ? `<div class="row between" style="margin-top:10px">${chip(`${Object.keys(D.train.swaps).length} Übung(en) getauscht`, 'arrow-left-right', 'var(--vio)')}<button class="chip preset" style="--c:var(--pro)" id="resetSwaps">Zurücksetzen</button></div>` : ''}
  </section>
  <section class="card">
    ${head('Nächstes Training', 'dumbbell', 'var(--vio)')}
    <div style="font-size:26px;font-weight:900;line-height:1.1">${day.t}</div>
    <div class="mute" style="margin-bottom:10px">${day.f}, etwa ${day.min} min</div>
    <div class="chips" style="margin-bottom:6px">${chip(`${day.ex.length} Übungen`, 'list', 'var(--vio)')}${chip(`${sets} Sätze`, 'layers', 'var(--teal)')}${chip(WARMUP + ' min aufwärmen', 'flame', 'var(--ora)')}</div>
    ${day.mod ? `<div class="row between" style="margin-bottom:8px;gap:8px">${chip('Von dir angepasst', 'pencil', 'var(--ind)')}<button class="chip preset" style="--c:var(--mute)" data-modreset="${day.mod}">${ic('rotate-ccw')}Original</button></div>` : ''}
    ${(() => { const b = blockRir(); return b ? `<div class="gbox" style="--c:var(--ind);margin-bottom:8px">${ic('trending-up')}<span>${fmtN('Woche {n}', `${b.n} / ${b.m}`)}: ${fmtN('Ziel {n} Wdh. Reserve im letzten Satz.', b.rir)} ${b.rir === 3 ? 'Ruhig einsteigen.' : b.rir === 2 ? 'Jetzt etwas härter.' : 'Härteste Woche vor der leichteren Woche.'}</span></div>` : ''; })()}
    ${(() => { const miss = day.ex.filter(e => !DATA.ex[e.id].bw && !lastSets(e.id).length && !D.train.known?.[e.id]).length; return miss ? `<button class="gbox" style="--c:var(--pro);margin-bottom:8px;width:100%;text-align:left;border:0;cursor:pointer" id="knownBtn2">${ic('weight')}<span>${fmtN('Bei {n} Übungen fehlt dein Gewicht. Trag ein, was du schon schaffst, dann passen die Gewichte ab dem ersten Training.', miss)}</span></button>` : ''; })()}
    <div class="list">${day.ex.map(e => exRow(e.id, e.sets)).join('')}</div>
    <div style="margin-top:12px"><button class="btn" style="--c:var(--vio)" id="startW">${ic('play')}Training starten</button></div>
  </section>
  <section class="card">
    ${head('Sätze pro Muskel und Woche', 'chart-column', 'var(--ind)')}
    ${MUSCLES.map(([k, n]) => { const [lo, hi] = target(k), v = vol[k], ok = v >= lo && v <= hi + 2, col = ok ? 'var(--teal)' : v < lo ? 'var(--ora)' : 'var(--pro)'; return `<div style="margin:9px 0"><div class="row between small"><b class="row" style="gap:6px">${muscleFig([k], 30)}${n}</b><span><span class="mute">Ziel ${lo} bis ${hi}</span> <b class="num" style="color:${col}">${fmt(v)}</b></span></div><div class="bar" style="--c:${col};position:relative"><span style="position:absolute;left:${lo / 24 * 100}%;width:${(hi - lo) / 24 * 100}%;top:0;bottom:0;background:color-mix(in srgb,var(--teal) 22%,transparent)"></span><i style="width:${Math.min(v / 24, 1) * 100}%"></i></div></div>`; }).join('')}
    ${(() => { const low = MUSCLES.filter(([k]) => vol[k] < target(k)[0]).length; return low ? `<p style="margin:10px 0 0">${chip(`${low} Muskelgruppen unter dem Ziel`, 'info', 'var(--ora)')}</p><p class="small mute" style="margin:4px 0 0">Mehr Zeit oder ein Training mehr pro Woche hilft.</p>` : `<p style="margin:10px 0 0">${chip('Alle Muskeln im Zielbereich', 'check', 'var(--teal)')}</p>`; })()}
    <p class="small mute" style="margin:6px 0 0">Grüne Fläche: Zielbereich. Mittrainierte Muskeln zählen halb (z. B. Trizeps bei der Brustpresse).</p>
  </section>
  <section class="card">
    ${head('Alle Trainingstage', 'calendar', 'var(--ind)')}
    ${days.map((p, i) => `<button class="btn ghost" style="--c:var(--ind);justify-content:space-between;margin-bottom:10px" data-day="${i}"><span>${p.t}${i === D.train.dayIndex % days.length ? ' (als Nächstes)' : ''}</span><span class="small mute">${p.ex.length} Übungen, ${p.min} min</span></button>`).join('')}
  </section>
  <section class="card">
    ${head('So ist der Plan aufgebaut', 'graduation-cap', 'var(--ind)')}
    ${[['Wochenvolumen', `${target('brust')[0]} bis ${target('brust')[1]} harte Sätze pro großer Muskelgruppe und Woche, ${target('bizeps')[0]} bis ${target('bizeps')[1]} für Arme, Waden und Bauch, die bei großen Übungen mitarbeiten.`], ['Häufigkeit', 'Jeder Muskel 2× pro Woche, das wirkt besser als 1× mit gleich vielen Sätzen.'], ['Wiederholungen', `${D.train.level ? '6 bis 10' : '8 bis 12'} bei großen Übungen, 10 bis 15 bei kleinen. Die letzten 1 bis 2 Wiederholungen sind hart, aber sauber.`], ['Pausen', '2 min bei großen Übungen, 75 s bei kleinen.'], ['Steigerung', 'Schaffst du in allen Sätzen die obere Zahl, wird das Gewicht beim nächsten Mal erhöht.']].map(x => `<div style="margin:10px 0"><b>${x[0]}</b><div class="small mute">${x[1]}</div></div>`).join('')}
    <p class="small mute" style="margin:8px 0 0">Grundlage: Meta-Analysen u. a. von Schoenfeld und Kollegen zu Volumen, Häufigkeit, Pausen und Last.</p>
  </section>${tail}`;
}
function burnCard() {
  const days = Array.from({length: 7}, (_, i) => { const d = dayStart(weekStart(Date.now()) + i * DAY + 12 * 3600e3); return {d, k: burnedOn(d)}; });
  const si = stepInfo(Date.now());
  const max = Math.max(...days.map(x => x.k), 1), today = dayStart(Date.now());
  return `<section class="card">${head('Verbrannt', 'flame', 'var(--ora)', `<span class="small mute">Schätzung</span>`)}
    <div class="row" style="gap:18px;align-items:flex-end">
      <div><div class="small mute">Heute</div><div class="big" style="color:var(--ora)">${fmt(burnedDay(), 0)}<small>kcal</small></div></div>
      <div><div class="small mute">Diese Woche</div><div class="big">${fmt(burnedWeek(), 0)}<small>kcal</small></div></div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;height:70px;margin-top:12px">${days.map(x => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end"><div style="width:100%;max-width:26px;border-radius:7px;background:${x.d === today ? 'var(--ora)' : 'color-mix(in srgb,var(--ora) 45%,transparent)'};height:${Math.max(x.k / max * 48, x.k ? 6 : 2)}px"></div><span class="small mute" style="font-size:11px">${new Date(x.d).toLocaleDateString(LOC, {weekday: 'short'}).slice(0, 2)}</span></div>`).join('')}</div>
    ${si ? `<div class="steprow">${ic('footprints')}<div style="flex:1"><b>${fmt(si.n, 0)} Schritte</b> <span class="small mute">heute, ca. ${fmt(si.km, 1)} km</span><div class="small mute">${D.settings.stepsKcal === false ? 'Zählen nicht zu den Kalorien (Einstellungen).' : si.kcal ? fmtN('{n} Schritte über deinem Alltag', fmt(si.extra, 0)) + `: <b style="color:var(--ora)">+${fmt(si.kcal, 0)} kcal</b>` : fmtN('Kalorien zählen ab {n} Schritten, darunter ist es normaler Alltag.', fmt(stepBase(), 0))}</div></div></div>` : HC.supported() && D.settings.health ? '' : ''}
    <p class="small mute" style="margin:8px 0 0">Ohne Grundumsatz, der steckt schon im Tagesziel.${D.settings.addSport ? ' Wird auf dein Kalorienziel des Tages draufgerechnet.' : ''} Werte von deiner Uhr kannst du beim Training eintragen.</p>
  </section>`;
}
/* Fortschritt: nach Trainingseinheiten zusammengefasst, Antippen zeigt die Einheit */
function progressCard() {
  const ws = D.workouts.filter(w => w.kind === 'kraft');
  const ids = [...new Set(ws.flatMap(w => (w.sets || []).map(s => s.ex)))].filter(id => DATA.ex[id]);
  const st = ids.map(id => { const h = exHistory(id); if (!h.length) return null; return {id, pct: h[0].rm ? (h[h.length - 1].rm / h[0].rm - 1) * 100 : 0, n: h.length}; }).filter(Boolean);
  if (!ws.length) return `<section class="card">${head('Dein Fortschritt', 'trending-up', 'var(--pro)')}<p class="small mute" style="margin:0">Nach deinem ersten Training siehst du hier jede Trainingseinheit und wie viel stärker du geworden bist.</p></section>`;
  const multi = st.filter(x => x.n > 1), avg = multi.length ? multi.reduce((s, x) => s + x.pct, 0) / multi.length : null;
  const list = ws.slice(-(U.wkAll ? 60 : 6)).reverse();
  return `<section class="card">
    ${head('Dein Fortschritt', 'trending-up', 'var(--pro)')}
    ${avg != null ? `<div class="row" style="gap:6px;align-items:baseline;margin-bottom:6px"><span style="font-size:32px;font-weight:900;color:${avg >= 0 ? 'var(--teal)' : 'var(--ora)'}">${avg >= 0 ? '+' : ''}${fmt(avg, 0)} %</span><span class="mute">Kraft im Schnitt seit Beginn</span></div>` : ''}
    ${list.map(w => { const n = new Set((w.sets || []).map(x => x.ex)).size, up = wkUps(w); return `<div class="item" data-wk="${w.id}" role="button" tabindex="0">${tile('dumbbell', 'var(--vio)')}<div style="flex:1;min-width:0"><b>${fmtN('Training vom {n}', new Date(w.d).toLocaleDateString(LOC, {weekday: 'short', day: 'numeric', month: 'numeric'}))}</b><div class="small mute">${esc(w.title || 'Krafttraining')}, ${fmtN('{n} Übungen', n)}, ${fmtN('{n} Sätze', (w.sets || []).length)}, ${fmt(w.min || 0, 0)} min</div></div>${up ? `<b style="color:var(--teal);white-space:nowrap">${ic('trending-up', 'var(--teal)')} ${up}</b>` : ''}${ic('chevron-right', 'var(--mute)')}</div>`; }).join('')}
    ${ws.length > 6 && !U.wkAll ? `<button class="chip preset" style="--c:var(--ind);margin-top:8px" id="wkAll">${fmtN('Alle {n} anzeigen', ws.length)}</button>` : ''}
    ${st.length ? `<details class="cimore" style="margin-top:10px"><summary>${ic('list')}Fortschritt pro Übung</summary>${st.sort((a, b) => b.pct - a.pct).map(x => `<div class="item" data-prog="${x.id}" role="button" tabindex="0"><div style="flex:1"><b>${esc(DATA.ex[x.id].n)}</b><div class="small mute">${fmtN('{n} Trainings', x.n)}</div></div><b style="color:${x.pct >= 0 ? 'var(--teal)' : 'var(--ora)'}">${x.pct >= 0 ? '+' : ''}${fmt(x.pct, 0)} %</b>${ic('chevron-right', 'var(--mute)')}</div>`).join('')}</details>` : ''}
    <p class="small mute" style="margin-bottom:0">Kraft = geschätztes Maximalgewicht für 1 Wiederholung aus Gewicht und Wiederholungen.</p>
  </section>`;
}
/* Wie viele Übungen waren in dieser Einheit stärker als beim Mal davor? */
function wkUps(w) {
  const by = {}; for (const s of w.sets || []) if (s.w > 0 && s.r > 0) by[s.ex] = Math.max(by[s.ex] || 0, s.r === 1 ? s.w : s.w * (1 + s.r / 30));
  let n = 0; for (const id in by) { const h = exHistory(id), i = h.findIndex(x => dayKey(x.d) === dayKey(w.d)); if (i > 0 && by[id] > h[i - 1].rm + .01) n++; }
  return n ? fmtN('{n} stärker', n) : '';
}
function runView() {
  const a = age(), max = a ? Math.round(208 - .7 * a) : null, wk = weekStart(Date.now());
  const runs = D.workouts.filter(w => w.kind === 'lauf'), week = runs.filter(r => r.d >= wk);
  const target = D.settings.runsPerWeek || 2, mins = D.settings.runMinutes || 30;
  const zones = [[1, .5, .6, 'Sehr locker'], [2, .6, .7, 'Grundlage, Unterhaltung möglich'], [3, .7, .8, 'Zügig'], [4, .8, .9, 'Hart, Intervalle'], [5, .9, 1, 'Maximal, kurz']];
  const kmWeek = sum(week, 'km'), minWeek = sum(week, 'min'), kcalWeek = week.reduce((s, r) => s + burned(r), 0), gainWeek = sum(week, 'gain');
  const lastWeek = runs.filter(r => r.d >= wk - 7 * DAY && r.d < wk), lastMin = sum(lastWeek, 'min');
  RunGPS.poll();
  const live = RunGPS.st?.active;
  return `<section class="card">${head('Laufen', 'footprints', 'var(--teal)', `<span class="small mute">${RunGPS.native() ? 'GPS, auch mit Bildschirm aus' : 'GPS'}</span>`)}
      <button class="btn" style="--c:var(--teal);min-height:64px;font-size:19px" id="runGo">${ic(live ? 'activity' : 'play')}${live ? 'Zum laufenden Lauf' : 'Lauf starten'}</button>
      <div class="two" style="gap:10px;margin-top:10px"><button class="btn ghost" style="--c:var(--teal)" id="addRun">${ic('pencil')}Manuell</button><button class="btn ghost" style="--c:var(--teal)" id="addTread">${ic('move-up-right')}Laufband</button></div>
      <p class="small mute" style="margin:8px 0 0">Misst Strecke, Tempo, Kilometerzeiten, Höhenmeter und Steigung. Die Kalorien rechnen Tempo und Steigung mit ein.</p>
    </section>
    ${runOverview()}
    ${lastMin ? `<p class="small mute" style="margin:-4px 4px 12px">${fmtN('Steigere die Laufzeit pro Woche um höchstens etwa 10 %: diese Woche bis ca. {n} min.', fmt(lastMin * 1.1, 0))}</p>` : ''}
    ${runGoals()}
    <section class="card">${head('Laufplan diese Woche', 'list-checks', 'var(--teal)')}
      <b>${Math.min(week.length, target)} von ${target} Läufen erledigt</b>
      ${Array.from({length: target}, (_, i) => { const done = i < week.length; return `<div class="goal" style="--c:var(--teal)"><span class="dot ${done ? 'ok' : ''}">${ic(done ? 'check' : 'footprints')}</span><div style="flex:1"><div class="row between"><b>Lauf ${i + 1}</b><span class="num">${mins} min</span></div><div class="small mute">${i === target - 1 && target > 2 ? 'Etwas zügiger, Zone 3 für 10 bis 15 min.' : 'Locker, du kannst dich dabei unterhalten.'}</div>${max ? `<div class="small" style="color:var(--teal);font-weight:900">Zone 2: ${Math.round(max * .6)} bis ${Math.round(max * .7)} bpm</div>` : ''}</div></div>`; }).join('')}
    </section>
    ${runRecords(runs)}
    ${runProgress()}
    ${runs.length ? `<section class="card">${head('Letzte Läufe', 'history', 'var(--teal)', runs.length > 8 ? `<button class="chip preset" style="--c:var(--teal)" id="runAll">${ic('list')}Alle ${runs.length}</button>` : '')}${runs.slice(-8).reverse().map(runItem).join('')}</section>` : ''}
    <section class="card">${head('Deine Pulszonen', 'heart-pulse', 'var(--pro)')}
      ${max ? zones.map(z => `<div class="row" style="margin:8px 0"><b style="width:62px">Zone ${z[0]}</b><div style="flex:1">${bar(z[2], z[0] === 2 ? 'var(--teal)' : 'var(--pro)')}<div class="small mute">${z[3]}</div></div><b class="num small">${Math.round(max * z[1])} bis ${Math.round(max * z[2])}</b></div>`).join('') + `<p class="small mute" style="margin-bottom:0">Geschätzt aus deinem Alter (Maximalpuls etwa ${max}).</p>` : '<p class="small mute" style="margin:0">Trag dein Geburtsjahr in den Einstellungen ein, dann werden deine Zonen berechnet.</p>'}
    </section>`;
}
const paceText = p => { const m = Math.floor(p), s = Math.round((p - m) * 60); return `${m}:${pad2(s === 60 ? 0 : s)} min/km`; };

function body() {
  const w = lastW(), f = firstW();
  if (!w) return `<h2>Körper</h2>${emptyCard('scale', 'var(--teal)', 'Noch keine Messung', 'Trag Gewicht ein und, wenn deine Waage das kann, Körperfett und Muskelmasse. Umfänge wie Bauch oder Arm gehen auch.', 'addW', 'Messung eintragen')}`;
  const metrics = [['kg', 'Gewicht', 'kg', '#16a896'], ['bf', 'Körperfett', '%', '#f8832f'], ['mu', 'Muskeln', 'kg', '#ec4c6a'], ['water', 'Wasser', '%', '#3d9cf0'], ['waist', 'Bauch', 'cm', '#6166f5'], ['hip', 'Hüfte', 'cm', '#9d5cf0'], ['chest', 'Brust', 'cm', '#e2a400'], ['arm', 'Arm', 'cm', '#16a896'], ['thigh', 'Oberschenkel', 'cm', '#ec4c6a']].filter(m => m[0] === 'kg' || D.weights.filter(x => x[m[0]] != null).length >= 1);
  if (!metrics.find(x => x[0] === U.bodyMetric)) U.bodyMetric = 'kg';
  const m = metrics.find(x => x[0] === U.bodyMetric);
  const pts = D.weights.filter(x => x[m[0]] != null).map(x => [x.d, x[m[0]]]);
  const lastBf = lastBfEntry(), firstBf = D.weights.find(x => x.bf);
  const goal = D.profile?.goalKg, h = D.profile?.height;
  const latest = k => [...D.weights].reverse().find(x => x[k] != null)?.[k];
  const tiles = [['Körperfett', lastBf ? fmt(lastBf.bf) + ' %' : '–'], ['Muskeln', latest('mu') != null ? fmt(latest('mu')) + ' kg' : '–'], ['Fettmasse', lastBf ? fmt(lastBf.kg * lastBf.bf / 100) + ' kg' : '–'], ['Fettfrei', lastBf ? fmt(lastBf.kg * (1 - lastBf.bf / 100)) + ' kg' : '–'], ['Bauch', latest('waist') != null ? fmt(latest('waist')) + ' cm' : '–'], ['BMI', h ? fmt(w.kg / (h / 100) ** 2) : '–']];
  let changed = '';
  if (lastBf && firstBf && lastBf !== firstBf) {
    const fatNow = lastBf.kg * lastBf.bf / 100, fatThen = firstBf.kg * firstBf.bf / 100, dW = lastBf.kg - firstBf.kg;
    const rows = [['Gewicht', dW, 'kg', true], ['davon Fett', fatNow - fatThen, 'kg', true], ['davon fettfreie Masse', (lastBf.kg - fatNow) - (firstBf.kg - fatThen), 'kg', false]];
    changed = `<section class="card">${head('Was sich verändert hat', 'scan-line', 'var(--ind)')}
      ${rows.map(r => { const good = r[3] ? r[1] <= 0 : r[1] >= 0; return `<div class="row between" style="margin:8px 0"><span>${r[0]}</span><b class="num" style="color:${good ? 'var(--teal)' : 'var(--ora)'}">${r[1] > 0 ? '+' : ''}${fmt(r[1])} ${r[2]}</b></div>`; }).join('')}
      ${dW < -0.5 ? `<p class="small mute" style="margin-bottom:0">Etwa ${Math.round(Math.min(Math.max((fatNow - fatThen) / dW, 0), 1.5) * 100)} % der Abnahme ist Fett. Eiweiß und Krafttraining helfen, Muskeln zu halten.</p>` : ''}
      <p class="small mute" style="margin-bottom:0">Seit ${fdate(firstBf.d)}. Waagen mit Körperfett schwanken, achte auf den Trend.</p></section>`;
  }
  return `<h2>Körper</h2>
  <section class="card">
    <div class="row between" style="align-items:flex-start">
      <div><div class="small mute">Aktuell</div><div class="big">${fmt(toU(w.kg, 'kg'))}<small data-nounit>${uName('kg')}</small></div><div class="small mute">${fdate(w.d)}</div></div>
      <div style="text-align:right"><div class="small mute">Seit Start</div><div style="font-size:22px;font-weight:900;color:${w.kg <= f.kg ? 'var(--teal)' : 'var(--ora)'}">${w.kg - f.kg > 0 ? '+' : ''}${fmt(w.kg - f.kg)} kg</div>${goal ? `<div class="small mute">${w.kg > goal ? `Noch ${fmt(w.kg - goal)} kg bis Ziel` : 'Ziel erreicht'}</div>` : ''}</div>
    </div>
    ${goal && f.kg > goal ? `<div style="margin-top:10px">${bar((f.kg - w.kg) / (f.kg - goal), 'var(--teal)')}<div class="row between small mute" style="margin-top:4px"><span>${fmt(f.kg)} kg</span><span>Ziel ${fmt(goal)} kg</span></div></div>` : ''}
    <div class="two" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px">
      ${tiles.map(t => `<div style="background:var(--soft);border-radius:12px;padding:8px;text-align:center"><div class="small mute">${t[0]}</div><b class="num">${t[1]}</b></div>`).join('')}
    </div>
    ${h ? (() => { const b = bmiOf(w.kg), c = bmiCat(b), gb = goal ? bmiOf(goal) : null; return `<div style="margin-top:14px"><div class="row between"><b>BMI ${fmt(b, 1)}</b><b style="color:${c[1]}">${c[0]}</b></div>${bmiBar(b)}<div class="row between small mute"><span>18,5</span><span>25</span><span>30</span><span>35</span></div><p class="small mute" style="margin:6px 0 0">${gb ? `Mit deinem Zielgewicht: BMI ${fmt(gb, 1)} (${bmiCat(gb)[0]}). ` : ''}Der BMI berücksichtigt keine Muskeln. Bei viel Muskelmasse sind Körperfett und Bauchumfang aussagekräftiger.</p></div>`; })() : `<p class="small mute" style="margin:12px 0 0">Trag deine Größe in den Einstellungen ein, dann siehst du hier deinen BMI.</p>`}
  </section>
  ${tempoCard()}
  ${changed}
  <section class="card">
    <div class="chips" style="margin-bottom:12px">${metrics.map(x => `<button class="chip" style="--c:${x[3]};border:0;min-height:36px;${x[0] === U.bodyMetric ? `background:${x[3]};color:#fff` : ''}" data-metric="${x[0]}">${x[1]}</button>`).join('')}</div>
    ${pts.length >= 2 ? `${m[0] === 'kg' ? doseBar() : ''}<div style="color:var(--ink)">${m[0] === 'kg' ? trendChart(m[3]) : lineChart(pts, m[3], {h: 150, dots: true})}</div>
    <div class="row between small mute" style="margin-top:6px"><span>${fdate(pts[0][0])}</span><span>${m[0] === 'kg' ? 'Punkte: Messungen, Linie: Trend' : `${m[1]} in ${m[2]}`}</span><span>${fdate(pts[pts.length - 1][0])}</span></div>` : `<p class="small mute" style="margin:0">Ab 2 Messungen siehst du hier den Verlauf.</p>`}
  </section>
  <button class="btn" style="--c:var(--teal)" id="addW">${ic('plus')}Messung eintragen</button>
  <section class="card" style="margin-top:16px">${head('Alle Messungen', 'history', 'var(--teal)')}
    ${[...D.weights].reverse().slice(0, 40).map(x => `<div class="item" data-wedit="${x.id}" role="button" tabindex="0"><div style="flex:1"><b>${fdate(x.d)}</b><div class="small mute">${[x.bf != null ? `${fmt(x.bf)} % Fett` : '', x.mu != null ? `${fmt(x.mu)} kg Muskeln` : '', x.waist != null ? `Bauch ${fmt(x.waist)} cm` : ''].filter(Boolean).join(', ') || 'Nur Gewicht'}</div></div><b class="num">${fmt(x.kg)} kg</b></div>`).join('')}
    <p class="small mute" style="margin-bottom:0">Antippen zum Ändern oder Löschen.</p>
  </section>
  ${photosCard()}`;
}

function food() {
  const off = U.foodDay, foods = todayFoods(off), g = macroGoals(), sport = burnedDay(off), goal = kcalGoal(off);
  const p = sum(foods, 'p'), kc = sum(foods, 'kcal'), cb = sum(foods, 'c'), ft = sum(foods, 'f');
  const meals = ['Frühstück', 'Mittagessen', 'Abendessen', 'Snack'];
  const tot = p * 4 + cb * 4 + ft * 9 || 1;
  const label = off === 0 ? 'Heute' : off === -1 ? 'Gestern' : fdate(dayStart(Date.now()) + off * DAY);
  return `<h2>Ernährung</h2>
  <div class="daynav"><button class="iconbtn" data-fday="-1" aria-label="Vorheriger Tag">${ic('chevron-left')}</button><b>${label}</b><button class="iconbtn" data-fday="1" aria-label="Nächster Tag" ${off >= 0 ? 'disabled style="opacity:.35"' : ''}>${ic('chevron-right')}</button></div>
  <section class="card">
    <div class="row" style="gap:18px">
      ${ring(kc / goal, '#f8832f', 124, 14, `<b class="num" style="font-size:28px">${fmt(kc, 0)}</b><div class="small mute">kcal</div>`)}
      <div class="col" style="gap:8px"><div><div class="small mute">Ziel</div><b class="num">${fmt(goal, 0)} kcal</b>${sport && D.settings.addSport ? `<div class="small mute">${g.kcal} + ${fmt(sport, 0)} Sport</div>` : ''}</div><div><div class="small mute">${kc > goal ? 'Drüber' : 'Übrig'}</div><b class="num">${fmt(Math.abs(goal - kc), 0)} kcal</b></div><div><div class="small mute">Verbrannt</div><b class="num" style="color:var(--ora)">${ic('flame', 'var(--ora)')} ${fmt(sport, 0)} kcal</b></div></div>
    </div>
    <div class="row" style="justify-content:space-around;margin-top:16px">
      ${[['Eiweiß', p, g.p, '#ec4c6a'], ['Kohlenh.', cb, g.c, '#f6ad1f'], ['Fett', ft, g.f, '#3d9cf0']].map(m => `<div style="text-align:center">${ring(m[2] ? m[1] / m[2] : 0, m[3], 62, 8, `<b class="num" style="font-size:16px">${fmt(m[1], 0)}</b>`)}<div class="small" style="font-weight:900;margin-top:4px">${m[0]}</div><div class="small mute">von ${m[2]} g</div></div>`).join('')}
    </div>
    ${foods.length ? `<div class="row" style="gap:2px;height:10px;border-radius:9px;overflow:hidden;margin-top:14px">${[[p * 4, '#ec4c6a'], [cb * 4, '#f6ad1f'], [ft * 9, '#3d9cf0']].map(x => `<span style="height:100%;width:${x[0] / tot * 100}%;background:${x[1]}"></span>`).join('')}</div>` : ''}
  </section>
  ${!WEB && !aiReady() && !D.settings.aiHintOff ? `<div class="gbox" style="--c:var(--vio);margin:0 0 12px">${ic('sparkles')}<span><b>Foto und Chat brauchen einen eigenen API-Schlüssel.</b> Am einfachsten kostenlos mit Google Gemini: auf aistudio.google.com/apikey einen Schlüssel erstellen und unter „KI verbinden“ einfügen. Ohne Schlüssel: „KI-Antwort“ nutzen und die Antwort von Claude, ChatGPT oder Gemini einfügen.<span class="row" style="gap:8px;margin-top:8px"><button class="chip preset" style="--c:var(--vio)" id="aiHintGo">${ic('plug-zap')}KI verbinden</button><button class="chip preset" style="--c:var(--mute)" id="aiHintOff">Ausblenden</button></span></span></div>` : ''}
  <div class="tiles" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">
    ${[['Foto', 'camera', 'var(--ora)', 'photo'], ['Scan', 'scan-barcode', 'var(--ind)', 'scan'], ['Favoriten', 'star', 'var(--carb)', 'favs'], ['Chat', 'message-circle', 'var(--vio)', 'chat'], ['KI-Antwort', 'clipboard-paste', 'var(--pro)', 'paste'], ['Manuell', 'pencil', 'var(--teal)', 'manual']].map(x => `<button class="tile" style="--c:${x[2]};font-size:12px" data-add="${x[3]}">${ic(x[1])}${x[0]}</button>`).join('')}
  </div>
  ${foods.length ? meals.map(ml => { const items = foods.filter(f => f.meal === ml); if (!items.length) return ''; return `<section class="card"><div class="row between" style="margin-bottom:6px"><h3>${ml}</h3><b class="mute num">${fmt(sum(items, 'kcal'), 0)} kcal</b></div><div>${items.map(f => `<div class="item" data-fedit="${f.id}" role="button" tabindex="0">${tile(D.favs.some(x => x.n === f.n) ? 'star' : 'utensils', 'var(--ora)')}<div style="flex:1"><b>${esc(f.n)}</b><div class="small">${f.g ? `<span class="mute">${fmt(f.g, 0)} g</span> ` : ''}<b style="color:var(--pro)">E</b> <span class="mute">${fmt(f.p, 0)}</span> <b style="color:var(--carb)">K</b> <span class="mute">${fmt(f.c, 0)}</span> <b style="color:var(--fat)">F</b> <span class="mute">${fmt(f.f, 0)}</span></div></div><b class="num">${fmt(f.kcal, 0)} kcal</b></div>`).join('')}</div></section>`; }).join('') : `<section class="card empty"><p style="margin:0">Noch nichts eingetragen. Tipp oben auf Foto, Scan, Chat, KI-Antwort oder Manuell.</p></section>`}`;
}

/* ---------- Training läuft ---------- */
function sessionView() {
  const s = D.session;
  const done = s.ex.reduce((n, e) => n + e.sets.filter(x => x.done).length, 0), total = s.ex.reduce((n, e) => n + (e.skipped ? e.sets.filter(x => x.done).length : e.sets.length), 0) || 1;
  return `<div class="row between" style="margin:6px 0 12px;gap:8px"><button class="btn ghost" style="width:auto;--c:var(--pro);padding:10px 14px" id="quitW">Abbrechen</button><b style="text-align:center">${esc(s.title)}</b><button class="btn" style="width:auto;--c:var(--teal);padding:10px 14px" id="finishW">Fertig</button></div>
  <section class="card"><div class="row between"><div><div class="small mute">Dauer</div><div class="big" id="clock">00:00</div></div><div style="text-align:right"><div class="small mute">Sätze</div><div class="big">${done} / ${total}</div></div></div><div style="margin-top:10px">${bar(done / total, 'var(--vio)')}</div>
  <div class="small mute" style="margin-top:10px">${ic('flame', 'var(--ora)')} Erst ${WARMUP} min locker aufwärmen und vor schweren Übungen einen leichten Satz.</div></section>
  ${s.ex.map((e, ei) => { const ex = DATA.ex[e.id], pl = plannedFor(e.id, e.sets.length); if (e.skipped) return `<section class="card skipped"><div class="row" style="align-items:center;gap:10px">${tile('skip-forward', 'var(--mute)')}<div style="flex:1"><b>${esc(ex.n)}</b><div class="small mute">Heute übersprungen</div></div><button class="chip preset" style="--c:var(--vio)" data-unskip="${ei}">${ic('undo-2')}Doch machen</button></div></section>`; return `<section class="card">
    <div class="row" style="align-items:flex-start">${figCanvas(e.id, 52)}<div style="flex:1"><b>${esc(ex.n)}</b><div class="small mute">${esc(ex.eq)}, ${pl.sets} × ${pl.r[0]} bis ${pl.r[1]} Wdh.</div></div>${muscleFig(primaryOf(e.id), 46)}</div>
    <div class="chips" style="margin-top:8px"><button class="chip preset" style="--c:var(--vio)" data-ex="${e.id}">${ic('circle-play')}So geht's</button>${alternatives(e.id).length ? `<button class="chip preset" style="--c:var(--ind)" data-swap="${ei}">${ic('arrow-left-right')}Tauschen</button>` : ''}${e.sets.some(x => x.done) ? '' : `<button class="chip preset" style="--c:var(--ora)" data-busy="${ei}">${ic('user-x')}Besetzt</button><button class="chip preset" style="--c:var(--pro)" data-rmex="${ei}">${ic('trash-2')}Entfernen</button>`}</div>
    <div class="small" style="margin-top:8px;color:var(--mute)">${ic('lightbulb', 'var(--carb)')} ${esc(e.hint)}</div>
    ${D.train.note?.[e.id] ? `<div class="small" style="margin-top:6px;font-weight:800;color:var(--ind)">${ic('sticky-note', 'var(--ind)')} ${esc(D.train.note[e.id])}</div>` : ''}
    ${(() => { const nx = e.sets.find(x => !x.done) || e.sets[e.sets.length - 1], p = plates(e.id, nx?.w); return p ? `<div class="small" style="margin-top:6px;font-weight:800;color:var(--pro)">${ic('disc', 'var(--pro)')} ${p}</div>` : ''; })()}
    ${D.train.warmup && warmupSets(e.id, e.sets[0]?.w).length ? `<div class="small" style="margin-top:6px;color:var(--ora);font-weight:800">${ic('flame', 'var(--ora)')} Aufwärmen: ${warmupSets(e.id, e.sets[0].w).map(w => `${w.r} × ${fmt(w.w)} kg`).join(', dann ')}</div>` : ''}
    ${e.sets.map((st, si) => `<div class="set ${st.done ? 'done' : ''} ${D.train.rir ? 'rir' : ''}"><span class="n">${si + 1}</span><input aria-label="${IMP() ? 'lb' : 'kg'}" inputmode="decimal" value="${fmt(toU(st.w, 'kg'), IMP() ? 1 : 2)}" data-w="${ei}-${si}"><input aria-label="Wiederholungen" inputmode="numeric" value="${st.r}" data-r="${ei}-${si}">${D.train.rir ? `<input aria-label="Wiederholungen übrig" inputmode="numeric" placeholder="–" value="${st.rir ?? ''}" data-rir="${ei}-${si}">` : ''}<button class="ck" data-ck="${ei}-${si}" aria-label="Satz abhaken">${ic('check')}</button></div>`).join('')}
    <div class="set ${D.train.rir ? 'rir' : ''} small mute" style="margin-top:2px;text-align:center"><span></span><span>${perHand(ex) ? 'kg/Hand' : 'kg'}</span><span>Wdh.</span>${D.train.rir ? '<span>übrig</span>' : ''}<span></span></div>
    <div class="row" style="gap:8px;margin-top:6px"><button class="chip preset" style="--c:var(--teal)" data-addset="${ei}">${ic('plus')}Satz</button>${e.sets.length > 1 ? `<button class="chip preset" style="--c:var(--mute)" data-delset="${ei}">${ic('minus')}Satz</button>` : ''}</div>
  </section>`; }).join('')}
  <button class="btn ghost" style="--c:var(--vio)" id="addEx">${ic('plus')}Übung hinzufügen</button>
  <p class="small mute" style="text-align:center;margin:8px 0 0">Was du hier änderst (Übungen, Sätze, Tauschen), kannst du am Ende für nächstes Mal im Plan speichern.</p>
  <div style="height:100px"></div>`;
}
function startSession(dayIdx, custom) {
  const day = custom || plan()[dayIdx % plan().length];
  D.session = {deload: deloadState().on, planIndex: custom ? -1 : dayIdx % plan().length, custom: !!custom, title: (custom ? custom.title : day.t) + (deloadState().on ? ' (leicht)' : ''), start: Date.now(), rest: null, ex: day.ex.filter(e => DATA.ex[e.id]).map(({id, sets}) => makeSessionEx(id, sets)),
    modKey: custom?.libId ? 'lib:' + custom.libId : custom ? modKey(true) : modKey(false, dayIdx % plan().length), base: day.ex.filter(e => DATA.ex[e.id]).map(({id, sets}) => ({id, sets}))};
  Native.askNotify();
  commit(); $('#screen').scrollTop = 0;
}
function makeSessionEx(id, sets) {
  const dl = deloadState().on; if (dl) sets = deloadSets(sets);
  const s = suggest(id, sets), pl = plannedFor(id, sets);
  if (dl) { if (s.w) s.w = deloadW(id, s.w); s.text = `Leichtere Woche: ${s.w ? fmt(s.w) + ' kg, ' : ''}weniger Sätze, 3 bis 4 Wdh. Reserve lassen.`; }
  return {id, hint: s.text, sets: Array.from({length: pl.sets}, () => ({w: s.w || 0, r: pl.r[0], done: false}))};
}
