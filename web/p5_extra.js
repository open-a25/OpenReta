
/* ---------- Tempo der Abnahme ---------- */
function weightTrend() {
  let t = null, prev = null;
  return D.weights.map(w => {
    if (t === null) t = w.kg;
    else { const dt = Math.max((w.d - prev) / DAY, .0001); t += (1 - Math.exp(-dt / 7)) * (w.kg - t); }
    prev = w.d;
    return {d: w.d, kg: w.kg, t};
  });
}
/* Steigung der Messwerte der letzten bis zu 28 Tage (kleinste Quadrate) */
function weeklyRate() {
  const last = lastW(); if (!last) return null;
  const pts = D.weights.filter(w => w.d >= last.d - 28 * DAY);
  if (pts.length < 3 || last.d - pts[0].d < 6 * DAY) return null;
  const xs = pts.map(p => (p.d - pts[0].d) / DAY), ys = pts.map(p => p.kg), n = pts.length;
  const mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
  const sxx = xs.reduce((s, x) => s + (x - mx) ** 2, 0); if (!sxx) return null;
  const slope = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0) / sxx;
  const kg = slope * 7, ref = weightTrend().slice(-1)[0].t;
  return {kg, pct: kg / ref * 100, days: Math.round(last.d - pts[0].d) / DAY};
}
/* Vergleich der fettfreien Masse (aus Körperfett) und Muskelmasse über bis zu 8 Wochen */
function leanCheck() {
  const last = lastW(); if (!last) return null;
  const withBf = D.weights.filter(w => w.bf != null && w.d >= last.d - 56 * DAY);
  if (withBf.length < 2) return null;
  const a = withBf[0], b = withBf[withBf.length - 1];
  if (b.d - a.d < 14 * DAY) return null;
  const leanA = a.kg * (1 - a.bf / 100), leanB = b.kg * (1 - b.bf / 100);
  const lost = a.kg - b.kg, leanLost = leanA - leanB;
  const muA = withBf.find(w => w.mu != null), muB = [...withBf].reverse().find(w => w.mu != null);
  return {weeks: (b.d - a.d) / DAY / 7, lost, leanLost, share: lost > .5 ? leanLost / lost : null, muLost: muA && muB && muA !== muB ? muA.mu - muB.mu : null, from: a.d};
}
function tempoCard() {
  const r = weeklyRate();
  if (!r) return `<section class="card">${head('Tempo', 'gauge', 'var(--ind)')}<p class="small mute" style="margin:0">Ab 3 Messungen über mindestens eine Woche siehst du hier, wie schnell du abnimmst.</p></section>`;
  const losing = r.kg < 0, p = Math.abs(r.pct);
  const col = !losing ? 'var(--mute)' : p > 1 ? 'var(--ora)' : p >= .25 ? 'var(--teal)' : 'var(--ind)';
  const g = macroGoals(), lc = leanCheck();
  let msg = '';
  if (losing && p > 1) msg = `<div class="small note" style="display:flex;gap:8px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--ora) 12%,transparent);color:var(--ora);font-weight:800;margin-top:10px">${ic('triangle-alert')}<span>Schneller als die oft empfohlenen 0,5 bis 1 % pro Woche. Dann geht leicht Muskulatur mit verloren: Eiweißziel (${g.p} g) erreichen und 2 bis 3× pro Woche Krafttraining. Bei sehr schneller Abnahme mit der Ärztin oder dem Arzt sprechen.</span></div>`;
  else if (losing && p >= .25) msg = `<p class="small mute" style="margin:8px 0 0">Im Bereich von 0,5 bis 1 % pro Woche, der als gut machbar gilt.</p>`;
  else if (!losing) msg = `<p class="small mute" style="margin:8px 0 0">Gerade keine Abnahme. Einzelne Tage schwanken durch Wasser und Essen, achte auf die Trendlinie.</p>`;
  let lean = '';
  if (lc && lc.share != null && lc.lost > 0) {
    const bad = lc.leanLost > 1.5 || (lc.share > .35 && lc.leanLost > .5);
    lean = `<div style="margin-top:12px"><div class="row between small"><b>Davon fettfreie Masse</b><b style="color:${bad ? 'var(--ora)' : 'var(--teal)'}">${fmt(Math.max(lc.share, 0) * 100, 0)} %</b></div>${bar(Math.max(lc.share, 0), bad ? 'var(--ora)' : 'var(--teal)')}<div class="small mute" style="margin-top:4px">${fmt(lc.lost)} kg weniger in ${fmt(lc.weeks, 0)} Wochen, davon ${fmt(Math.max(lc.leanLost, 0))} kg fettfrei${lc.muLost != null ? `, Muskelmasse laut Waage ${lc.muLost > 0 ? '−' : '+'}${fmt(Math.abs(lc.muLost))} kg` : ''}.</div>
      ${bad ? `<div class="small note" style="display:flex;gap:8px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--pro) 12%,transparent);color:var(--pro);font-weight:800;margin-top:8px">${ic('biceps-flexed')}<span>Laut Waage geht viel fettfreie Masse verloren. Mehr Eiweiß, regelmäßig Krafttraining und nicht zu schnell abnehmen hilft, die Muskeln zu halten. Waagen schwanken, achte auf den Trend über mehrere Messungen.</span></div>` : ''}</div>`;
  }
  return `<section class="card">${head('Tempo', 'gauge', 'var(--ind)', `<span class="small mute">letzte ${fmt(Math.min(r.days, 28), 0)} Tage</span>`)}
    <div class="row" style="gap:10px;align-items:baseline"><span style="font-size:32px;font-weight:900;color:${col}">${r.kg > 0 ? '+' : r.kg < 0 ? '−' : ''}${fmt(Math.abs(r.kg), 2)} kg</span><span class="mute">pro Woche</span></div>
    <div class="small mute">${losing ? 'Das sind' : 'Plus'} ${fmt(p, 2)} % deines Gewichts pro Woche</div>
    ${losing ? `<div style="position:relative;margin-top:12px"><div class="bar" style="--c:${col};position:relative"><span style="position:absolute;left:${.5 / 1.5 * 100}%;width:${.5 / 1.5 * 100}%;top:0;bottom:0;background:color-mix(in srgb,var(--teal) 25%,transparent)"></span><i style="width:${Math.min(p / 1.5, 1) * 100}%"></i></div><div class="row between small mute" style="margin-top:4px"><span>0 %</span><span>0,5 bis 1 %</span><span>1,5 %</span></div></div>` : ''}
    ${msg}${lean}</section>`;
}
/* Dosis zum Zeitpunkt jeder Messung: Farbe pro Dosisstufe, Schild bei jedem Dosiswechsel */
const DOSE_COLS = ['#3d9cf0', '#16a896', '#8bbd2f', '#f6ad1f', '#f8832f', '#ec4c6a', '#c2185b', '#9d5cf0', '#5e48c9', '#2a7fb8'];
function doseCmp() {
  const cnt = {}; for (const i of D.inj) if (i.mg > 0) { const k = cmpOf(i); cnt[k] = (cnt[k] || 0) + (CMPS[k].cat === 'glp' ? 1000 : 1); }
  const ks = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]); if (!ks.length) return null;
  return ks.includes(U.doseCmp) ? U.doseCmp : ks[0];
}
function doseInfo(tr) {
  const k = doseCmp(); if (!k || U.doseOff) return null;
  const inj = D.inj.filter(i => cmpOf(i) === k && i.mg > 0).sort((a, b) => a.d - b.d); if (!inj.length) return null;
  const at = t => { let mg = null; for (const i of inj) { if (i.d <= t + DAY / 2) mg = i.mg; else break; } return mg; };
  const ds = tr.map(p => at(p.d)); if (!ds.some(x => x != null)) return null;
  const lv = [...new Set(ds.filter(x => x != null))].sort((a, b) => a - b);
  const col = mg => mg == null ? 'var(--mute)' : DOSE_COLS[lv.indexOf(mg) % DOSE_COLS.length];
  return {k, ds, lv, col};
}
function trendChart(col) {
  const tr = weightTrend(); if (tr.length < 2) return '';
  const di = doseInfo(tr); if (di) return doseChart(tr, di);
  const W = 320, H = 150, x0 = tr[0].d, x1 = tr[tr.length - 1].d;
  let y0 = Math.min(...tr.map(p => Math.min(p.kg, p.t))), y1 = Math.max(...tr.map(p => Math.max(p.kg, p.t)));
  const goal = D.profile?.goalKg; const pad = (y1 - y0) * .12 || 1; y0 -= pad; y1 += pad;
  const X = x => (x - x0) / (x1 - x0 || 1) * W, Y = y => H - (y - y0) / (y1 - y0) * H;
  const path = tr.map((p, i) => `${i ? 'L' : 'M'}${X(p.d).toFixed(1)},${Y(p.t).toFixed(1)}`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:${H}px;display:block;overflow:visible">
    <defs><linearGradient id="tg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
    <path d="${path}L${X(x1)},${H}L${X(x0)},${H}Z" fill="url(#tg)"/>
    ${tr.map(p => `<circle cx="${X(p.d)}" cy="${Y(p.kg)}" r="3" fill="currentColor" fill-opacity=".35" vector-effect="non-scaling-stroke"/>`).join('')}
    <path class="draw" d="${path}" fill="none" stroke="${col}" stroke-width="3.5" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`;
}

function doseChart(tr, di) {
  const W = 320, H = 170, x0 = tr[0].d, x1 = tr[tr.length - 1].d;
  let y0 = Math.min(...tr.map(p => Math.min(p.kg, p.t))), y1 = Math.max(...tr.map(p => Math.max(p.kg, p.t)));
  const pad = (y1 - y0) * .14 || 1; y0 -= pad; y1 += pad * 2.2;
  const X = x => (x - x0) / (x1 - x0 || 1) * W, Y = y => H - (y - y0) / (y1 - y0) * H;
  /* Linie in Abschnitte gleicher Dosis teilen */
  const segs = []; for (let i = 1; i < tr.length; i++) { const c = di.col(di.ds[i - 1]), last = segs[segs.length - 1]; const a = `${X(tr[i - 1].d).toFixed(1)},${Y(tr[i - 1].t).toFixed(1)}`, b = `${X(tr[i].d).toFixed(1)},${Y(tr[i].t).toFixed(1)}`; if (last && last.c === c) last.d += `L${b}`; else segs.push({c, d: `M${a}L${b}`}); }
  /* Schilder nur beim Wechsel, mit Abstand, damit nichts übereinanderliegt */
  const labels = []; let lastX = -99;
  di.ds.forEach((mg, i) => { if (mg == null || (i && di.ds[i - 1] === mg)) return; const x = X(tr[i].d) / W * 100; if (x - lastX < 15 && labels.length) return; lastX = x; labels.push({x, y: Y(tr[i].t) / H * 100, mg, c: di.col(mg)}); });
  const u = CMPS[di.k].unit || 'mg';
  return `<div style="position:relative">
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:${H}px;display:block;overflow:visible">
      ${tr.map((p, i) => `<circle cx="${X(p.d)}" cy="${Y(p.kg)}" r="3" fill="${di.col(di.ds[i])}" fill-opacity=".45"/>`).join('')}
      ${segs.map(s => `<path class="draw" d="${s.d}" fill="none" stroke="${s.c}" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}
    </svg>
    ${labels.map(l => `<span class="dosetag" style="left:${Math.min(Math.max(l.x, 9), 91)}%;top:calc(${l.y}% - 30px);background:${l.c}">${fmt(l.mg, 2)} ${u}</span>`).join('')}
  </div>
  <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:10px">${di.lv.map(mg => `<span class="small" style="display:inline-flex;align-items:center;gap:5px;font-weight:800"><i style="width:12px;height:12px;border-radius:4px;background:${di.col(mg)};display:inline-block"></i>${fmt(mg, 2)} ${u}</span>`).join('')}</div>`;
}
/* Auswahl über dem Diagramm: Dosis ein/aus und welches Mittel */
function doseBar() {
  const ks = [...new Set(D.inj.filter(i => i.mg > 0).map(cmpOf))]; if (!ks.length) return '';
  return `<div class="row between" style="gap:8px;margin-bottom:8px"><span class="small mute">${U.doseOff ? 'Gewicht und Trend' : 'Farbe zeigt die Dosis zu der Zeit'}</span><div class="row" style="gap:6px">${!U.doseOff && ks.length > 1 ? ks.map(k => `<button class="chip preset" style="--c:${cmpCol(k)};${k === doseCmp() ? `background:${cmpCol(k)};color:#fff` : ''}" data-dosecmp="${k}">${esc(CMPS[k].s)}</button>`).join('') : ''}<button class="chip preset" style="--c:var(--vio)" id="doseTog">${ic(U.doseOff ? 'syringe' : 'eye-off')}${U.doseOff ? 'Dosis zeigen' : 'Aus'}</button></div></div>`;
}
/* ---------- Spritzstellen-Karte ---------- */
const SITE_POS = {bl: [42, 41], br: [58, 41], tl: [42, 62], tr: [58, 62], al: [29, 32], ar: [71, 32]};
/* Die Figur ist von vorne gezeichnet: „links“ ist die linke Körperseite, also rechts im Bild. Deshalb gespiegelt. */
const sitePos = s => { const p = SITE_POS[s]; return p ? [100 - p[0], p[1]] : [50, 50]; };
function siteInfo() {
  const info = {}; const now = Date.now();
  /* Alter in Kalendertagen, damit „heute“ und „gestern“ zum Datum der Injektion passen */
  for (const s of SITE_IDS) { const last = [...D.inj].reverse().find(i => i.site === s && i.d <= now + DAY); info[s] = last ? Math.max(0, Math.round((dayStart(now) - dayStart(last.d)) / DAY)) : null; }
  return info;
}
function siteMap(selected, interactive) {
  const info = siteInfo(), next = nextSite();
  const body = '<circle cx="50" cy="9" r="7"/><rect x="46.5" y="15" width="7" height="5" rx="2"/><path d="M35 20Q50 16 65 20L67 34Q64 46 63 56H37Q36 46 33 34Z"/><path d="M34.5 21Q27 22 26 31L24 46q3 2 6 0L33 33Z"/><path d="M65.5 21Q73 22 74 31L76 46q-3 2-6 0L67 33Z"/><path d="M24 47 22 62q2.6 1.6 5 0L30 47Z"/><path d="M76 47l2 15q-2.6 1.6-5 0L70 47Z"/><path d="M37 55h12.4l-1 24h-9Z"/><path d="M63 55H50.6l1 24h9Z"/><path d="M39 79h9l-1 19h-6.6Z"/><path d="M61 79h-9l1 19h6.6Z"/>';
  const dots = SITE_IDS.map(s => {
    const [x, y] = sitePos(s), age = info[s], isSel = s === selected, isNext = s === next;
    const col = age === null ? 'var(--teal)' : age < 3 ? 'var(--pro)' : age < 7 ? 'var(--ora)' : 'var(--teal)';
    return `<g ${interactive ? `data-site="${esc(s)}" role="button" aria-label="${esc(siteLabel(s))}" style="cursor:pointer"` : ''}>
      ${isNext && !selected ? `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="var(--ind)" stroke-width="1.6" class="pulse"/>` : ''}
      <circle cx="${x}" cy="${y}" r="${isSel ? 5.6 : 4.4}" fill="${col}" stroke="${isSel ? 'var(--ink)' : 'var(--card)'}" stroke-width="${isSel ? 1.6 : 1.2}"/>
      ${interactive ? `<circle cx="${x}" cy="${y}" r="10" fill="transparent"/>` : ''}
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 100 100" style="width:100%;max-width:230px;display:block;margin:0 auto" role="img" aria-label="Körper mit Spritzstellen"><g fill="var(--body)">${body}</g>${dots}</svg>`;
}
function siteLegend() {
  const info = siteInfo(), next = nextSite();
  return `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 12px;margin-top:10px">${SITE_IDS.map(s => { const a = info[s]; const col = a === null ? 'var(--teal)' : a < 3 ? 'var(--pro)' : a < 7 ? 'var(--ora)' : 'var(--teal)'; return `<div class="small row" style="gap:6px"><span style="width:10px;height:10px;border-radius:50%;background:${col};flex:none"></span><span style="flex:1">${esc(siteLabel(s))}</span><b class="mute">${a === null ? 'frei' : daysAgo(a)}</b></div>`; }).join('')}</div>
    <div class="small" style="margin-top:10px;font-weight:900;color:var(--ind)">${ic('map-pin')} Nächste Stelle: ${esc(siteLabel(next))}</div>`;
}

/* ---------- Fortschrittsfotos ---------- */
const POSES = ['Vorne', 'Seite', 'Hinten'];
const idb = () => new Promise((res, rej) => { const r = indexedDB.open('reta-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const Photos = {
  native: () => IS_APP && typeof AndroidApp.photoSave === 'function',
  web: () => WEB && !!Cloud.assets,
  async save(id, dataUrl) {
    if (Photos.web()) { const r = await Cloud.assets.upload(dataUrlToBlob(dataUrl), {type: 'image/jpeg'}); return {asset: r.id}; }
    if (Photos.native()) { if (!AndroidApp.photoSave(id, dataUrl.split(',')[1])) throw new Error('Speichern fehlgeschlagen'); return; }
    const db = await idb(); await new Promise((res, rej) => { const t = db.transaction('p', 'readwrite'); t.objectStore('p').put(dataUrl, id); t.oncomplete = res; t.onerror = () => rej(t.error); });
  },
  async get(id) {
    const meta = (D.photos || []).find(p => p.id === id);
    if (meta && meta.asset) return '/_blob/' + meta.asset;
    if (Photos.native()) { const b = AndroidApp.photoLoadAsync ? await AndroidApp.photoLoadAsync(id) : AndroidApp.photoLoad(id); return b ? 'data:image/jpeg;base64,' + b : null; }
    const db = await idb(); return new Promise(res => { const r = db.transaction('p').objectStore('p').get(id); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); });
  },
  async del(id) {
    const meta = (D.photos || []).find(p => p.id === id);
    if (meta && meta.asset) { if (Cloud.assets) await Cloud.assets.delete(meta.asset).catch(() => {}); return; }
    if (Photos.native()) { AndroidApp.photoDelete(id); return; }
    const db = await idb(); await new Promise(res => { const t = db.transaction('p', 'readwrite'); t.objectStore('p').delete(id); t.oncomplete = res; t.onerror = res; });
  }
};
const photoCache = {};
async function hydratePhotos(root = document) {
  for (const img of root.querySelectorAll('img[data-photo]')) {
    const id = img.dataset.photo;
    if (!photoCache[id]) photoCache[id] = Photos.get(id).catch(() => null);
    const url = await photoCache[id];
    if (url) img.src = url; else img.alt = 'Foto fehlt';
  }
}
const photoImg = (id, style = '') => `<img data-photo="${esc(id)}" alt="Fortschrittsfoto" style="width:100%;height:100%;object-fit:cover;display:block;background:var(--soft);${style}">`;
function photosCard() {
  const list = D.photos || [];
  const byPose = POSES.map(p => list.filter(x => x.pose === p));
  return `<section class="card" style="margin-top:16px">${head('Fortschrittsfotos', 'camera', 'var(--vio)', list.length ? `<span class="small mute">${list.length} Fotos</span>` : '')}
    <div class="row" style="gap:10px">${POSES.map((p, i) => { const last = byPose[i][byPose[i].length - 1]; return `<button data-posegal="${p}" style="flex:1;aspect-ratio:3/4;border-radius:14px;border:2px solid var(--line);background:var(--soft);padding:0;overflow:hidden;position:relative">${last ? photoImg(last.id) : `<span style="display:grid;place-items:center;height:100%;color:var(--mute);font-weight:800;font-size:13px">${ic('user-round')}</span>`}<span style="position:absolute;left:6px;bottom:6px;background:#000a;color:#fff;border-radius:8px;padding:2px 7px;font-size:12px;font-weight:800">${p}${byPose[i].length ? ` (${byPose[i].length})` : ''}</span></button>`; }).join('')}</div>
    ${photoMonths()}
    <div class="two" style="margin-top:12px"><button class="btn" style="--c:var(--vio)" id="addPhoto">${ic('camera')}Foto machen</button><button class="btn ghost" style="--c:var(--vio)" id="cmpPhoto" ${list.length >= 2 ? '' : 'disabled'}>${ic('columns-2')}Vergleichen</button></div>
    <p class="small mute" style="margin-bottom:0">Die Fotos bleiben nur in der App, nicht in deiner Galerie.</p></section>`;
}
const monthKey = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`; };
const monthName = k => { const [y, m] = k.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString(LOC, {month: 'short', year: '2-digit'}); };
function photoMonths() {
  const list = D.photos || [], nowK = monthKey(Date.now());
  const months = [...new Set(list.map(p => monthKey(p.d)))].sort().reverse();
  const missing = !months.includes(nowK);
  const banner = list.length && missing ? `<div class="gbox" style="--c:var(--vio);margin-top:12px">${ic('calendar-plus')}<span><b>Monatsfoto für ${new Date().toLocaleDateString(LOC, {month: 'long'})} fehlt.</b> Am besten jeden Monat alle drei Ansichten, gleiches Licht, gleiche Uhrzeit.</span></div>` : '';
  if (!months.length) return '';
  return `${banner}<div class="section-title" style="margin-top:14px">Monat für Monat</div><div class="pmonths">${months.map(k => { const ps = list.filter(p => monthKey(p.d) === k), front = ps.find(p => p.pose === 'Vorne') || ps[0], kg = ps.find(p => p.kg)?.kg; return `<button data-pmonth="${k}">${photoImg(front.id)}<span><b>${monthName(k)}</b>${kg ? `<small>${fmt(kg)} kg</small>` : ''}<small>${ps.length} ${ps.length === 1 ? 'Foto' : 'Fotos'}</small></span></button>`; }).join('')}</div>`;
}
function photoMonthSheet(k) {
  const ps = (D.photos || []).filter(p => monthKey(p.d) === k);
  const [y, m] = k.split('-').map(Number);
  sheet(`<h2 class="sh">${new Date(y, m - 1, 1).toLocaleDateString(LOC, {month: 'long', year: 'numeric'})}</h2>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${POSES.map(pose => { const p = ps.filter(x => x.pose === pose).pop(); return `<button ${p ? `data-photoview="${p.id}"` : `data-mpose="${pose}"`} style="aspect-ratio:3/4;border:2px solid var(--line);padding:0;border-radius:12px;overflow:hidden;position:relative;background:var(--soft)">${p ? photoImg(p.id) : `<span style="display:grid;place-items:center;height:100%;color:var(--mute)">${ic('camera')}</span>`}<span style="position:absolute;left:4px;bottom:4px;background:#000a;color:#fff;border-radius:6px;padding:1px 6px;font-size:11px;font-weight:800">${pose}</span></button>`; }).join('')}</div>
    <button class="btn" style="--c:var(--vio);margin-top:12px" id="pmCmp" ${D.photos.length >= 2 ? '' : 'disabled'}>${ic('columns-2')}Mit anderem Monat vergleichen</button><button class="btn ghost" style="margin-top:10px" data-close>Fertig</button>`);
  hydratePhotos($('#overlay'));
  $('#sbg').addEventListener('click', e => { const b = e.target.closest('[data-photoview]'); if (b) photoView(b.dataset.photoview); const c = e.target.closest('[data-mpose]'); if (c) photoCaptureSheet(c.dataset.mpose); });
  $('#pmCmp').onclick = () => compareSheet(ps[0]?.pose, ps.find(p => p.pose === (ps[0]?.pose))?.id);
}
function photoCaptureSheet(pose = 'Vorne') {
  U.facing = U.facing || 'environment';
  if (WEB) return webProgressSheet(pose);
  sheet(`<h2 class="sh">Fortschrittsfoto</h2>
    <div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:10px" id="poseSeg">${POSES.map(p => `<button aria-pressed="${p === pose}" data-pose="${p}">${p}</button>`).join('')}</div>
    <div class="cam"><video playsinline muted style="${U.facing === 'user' ? 'transform:scaleX(-1)' : ''}"></video><div class="msg" id="camMsg">Kamera startet …</div><div id="countdown" style="position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:90px;font-weight:900;text-shadow:0 2px 10px #000;pointer-events:none"></div></div>
    <div class="row" style="gap:8px"><button class="btn" style="--c:var(--vio)" id="snapP">${ic('camera')}Aufnehmen</button><button class="btn ghost" style="--c:var(--vio);width:auto;padding:14px" id="timerP" aria-label="Mit 10 Sekunden Selbstauslöser">${ic('timer')}10 s</button><button class="btn ghost" style="--c:var(--vio);width:auto;padding:14px" id="flipP" aria-label="Kamera wechseln">${ic('switch-camera')}</button></div>
    <label class="btn ghost" style="--c:var(--vio);margin-top:10px">${ic('image')}Aus der Galerie<input type="file" accept="image/*" id="pickP" hidden></label>`);
  let cur = pose;
  $('#poseSeg').onclick = e => { const b = e.target.closest('[data-pose]'); if (!b) return; cur = b.dataset.pose; document.querySelectorAll('#poseSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  const video = $('.cam video');
  const start = async () => {
    stopCamera();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: U.facing}, width: {ideal: 1600}, height: {ideal: 1600}}, audio: false});
      U.stream = stream; video.srcObject = stream; await video.play().catch(() => {});
      const m = $('#camMsg'); if (m) m.textContent = '';
    } catch (e) { const m = $('#camMsg'); if (m) m.textContent = 'Kamera nicht verfügbar. Nimm ein Bild aus der Galerie.'; }
  };
  start();
  const store = async dataUrl => {
    const id = 'p' + uid();
    let extra;
    try { extra = await Photos.save(id, dataUrl); } catch (e) { toast('Foto konnte nicht gespeichert werden.'); return; }
    photoCache[id] = Promise.resolve(dataUrl);
    (D.photos = D.photos || []).push({id, d: Date.now(), pose: cur, kg: lastW()?.kg, ...(extra || {})});
    D.photos.sort((a, b) => a.d - b.d);
    closeSheet(); commit(); toast(`Foto „${cur}“ gespeichert`);
  };
  const snap = () => {
    if (!U.stream || !video.videoWidth) { toast('Kamera noch nicht bereit'); return; }
    const k = Math.min(1, 1400 / Math.max(video.videoWidth, video.videoHeight)), cv = document.createElement('canvas');
    cv.width = Math.round(video.videoWidth * k); cv.height = Math.round(video.videoHeight * k);
    const c = cv.getContext('2d'); if (U.facing === 'user') { c.translate(cv.width, 0); c.scale(-1, 1); }
    c.drawImage(video, 0, 0, cv.width, cv.height);
    Native.vibrate(40); store(cv.toDataURL('image/jpeg', .85));
  };
  $('#snapP').onclick = snap;
  $('#timerP').onclick = () => {
    let n = 10; const el = $('#countdown');
    const step = () => { if (!$('#countdown')) return; if (n === 0) { el.textContent = ''; snap(); return; } el.textContent = n; if (n <= 3) Native.vibrate(60); n--; setTimeout(step, 1000); };
    step();
  };
  $('#flipP').onclick = () => { U.facing = U.facing === 'user' ? 'environment' : 'user'; video.style.transform = U.facing === 'user' ? 'scaleX(-1)' : ''; start(); };
  $('#pickP').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => store(shrink(im, 1400)); im.src = r.result; }; r.readAsDataURL(f); };
}
function poseGallery(pose) {
  const list = (D.photos || []).filter(p => p.pose === pose).reverse();
  sheet(`<h2 class="sh">${pose}</h2>${list.length ? `<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">${list.map(p => `<button data-photoview="${p.id}" style="aspect-ratio:3/4;border:0;padding:0;border-radius:12px;overflow:hidden;position:relative">${photoImg(p.id)}<span style="position:absolute;left:4px;bottom:4px;background:#000a;color:#fff;border-radius:6px;padding:1px 5px;font-size:11px;font-weight:800">${new Date(p.d).toLocaleDateString(LOC, {day: 'numeric', month: 'short'})}</span></button>`).join('')}</div>` : '<p class="mute">Noch keine Fotos in dieser Ansicht.</p>'}
    <button class="btn" style="--c:var(--vio);margin-top:12px" id="galAdd">${ic('camera')}Foto machen</button><button class="btn ghost" style="margin-top:10px" data-close>Fertig</button>`);
  hydratePhotos($('#overlay'));
  $('#galAdd').onclick = () => photoCaptureSheet(pose);
  $('#sbg').addEventListener('click', e => { const b = e.target.closest('[data-photoview]'); if (b) photoView(b.dataset.photoview); });
}
function photoView(id) {
  const p = (D.photos || []).find(x => x.id === id); if (!p) return;
  sheet(`<div style="border-radius:16px;overflow:hidden;max-height:62vh">${photoImg(id, 'object-fit:contain;max-height:62vh')}</div>
    <div class="row between" style="margin:12px 0"><div><b>${p.pose}</b><div class="small mute">${fdate(p.d)}${p.kg ? `, ${fmt(p.kg)} kg` : ''}</div></div><button class="iconbtn" id="phDel" aria-label="Foto löschen">${ic('trash-2', 'var(--pro)')}</button></div>
    <button class="btn" id="phBack">Zurück</button>`);
  hydratePhotos($('#overlay'));
  $('#phBack').onclick = () => poseGallery(p.pose);
  $('#phDel').onclick = () => confirmSheet('Foto löschen?', 'Löschen', async () => { await Photos.del(id); delete photoCache[id]; D.photos = D.photos.filter(x => x.id !== id); commit(); });
}
function compareSheet(pose, bId) {
  const avail = POSES.filter(p => (D.photos || []).filter(x => x.pose === p).length >= 2);
  pose = pose && avail.includes(pose) ? pose : avail[0];
  if (!pose) { toast('Mach mindestens 2 Fotos in derselben Ansicht.'); return; }
  const list = D.photos.filter(x => x.pose === pose);
  const opts = list.map(p => [p.id, `${new Date(p.d).toLocaleDateString(LOC, {day: 'numeric', month: 'short', year: '2-digit'})}${p.kg ? `, ${fmt(p.kg)} kg` : ''}`]);
  sheet(`<h2 class="sh">Vorher und nachher</h2>
    <div class="seg" style="grid-template-columns:repeat(${POSES.length},minmax(0,1fr));margin-bottom:10px">${POSES.map(p => `<button aria-pressed="${p === pose}" data-cmppose="${p}" ${avail.includes(p) ? '' : 'disabled style="opacity:.4"'}>${p}</button>`).join('')}</div>
    <div class="chips" style="margin-bottom:6px">${[[1, 'Vor 1 Monat'], [3, 'Vor 3 Monaten'], [6, 'Vor 6 Monaten'], [0, 'Erstes Foto']].map(x => `<button class="chip preset" style="--c:var(--vio)" data-cmpm="${x[0]}">${x[1]}</button>`).join('')}</div>
    ${fieldHtml({id: 'cA', l: 'Vorher', type: 'select', v: list[0].id, options: opts})}${fieldHtml({id: 'cB', l: 'Nachher', type: 'select', v: list.some(x => x.id === bId) ? bId : list[list.length - 1].id, options: opts})}
    <div id="cmpBox" style="position:relative;aspect-ratio:3/4;border-radius:16px;overflow:hidden;background:var(--soft)">
      <div style="position:absolute;inset:0" id="cmpB"></div><div style="position:absolute;inset:0" id="cmpA"></div>
      <div id="cmpLine" style="position:absolute;top:0;bottom:0;width:3px;background:#fff;box-shadow:0 0 6px #0008;left:50%"></div>
      <span style="position:absolute;left:8px;top:8px;background:#000a;color:#fff;border-radius:8px;padding:2px 8px;font-size:12px;font-weight:800">Vorher</span><span style="position:absolute;right:8px;top:8px;background:#000a;color:#fff;border-radius:8px;padding:2px 8px;font-size:12px;font-weight:800">Nachher</span>
    </div>
    <input type="range" id="cmpR" min="0" max="100" value="50" style="width:100%;margin:14px 0;accent-color:var(--vio)" aria-label="Regler vorher nachher">
    <p class="small mute" id="cmpInfo"></p><button class="btn" data-close>Fertig</button>`);
  const upd = () => {
    const a = $('#f_cA').value, b = $('#f_cB').value, r = $('#cmpR').value;
    $('#cmpA').innerHTML = photoImg(a); $('#cmpB').innerHTML = photoImg(b);
    $('#cmpA').style.clipPath = `inset(0 ${100 - r}% 0 0)`; $('#cmpLine').style.left = r + '%';
    hydratePhotos($('#cmpBox'));
    const pa = list.find(x => x.id === a), pb = list.find(x => x.id === b);
    $('#cmpInfo').textContent = pa && pb ? `${Math.round(Math.abs(pb.d - pa.d) / DAY)} Tage dazwischen${pa.kg && pb.kg ? `, ${pb.kg - pa.kg > 0 ? '+' : ''}${fmt(pb.kg - pa.kg)} kg` : ''}` : '';
  };
  $('#f_cA').onchange = upd; $('#f_cB').onchange = upd;
  $('#cmpR').oninput = () => { const r = $('#cmpR').value; $('#cmpA').style.clipPath = `inset(0 ${100 - r}% 0 0)`; $('#cmpLine').style.left = r + '%'; };
  document.querySelectorAll('[data-cmppose]').forEach(b => b.onclick = () => compareSheet(b.dataset.cmppose));
  document.querySelectorAll('[data-cmpm]').forEach(b => b.onclick = () => {
    const after = list.find(x => x.id === $('#f_cB').value) || list[list.length - 1], mo = +b.dataset.cmpm;
    let pick = list[0];
    if (mo) { const target = after.d - mo * 30.4 * DAY; pick = list.filter(x => x.d < after.d).reduce((best, x) => !best || Math.abs(x.d - target) < Math.abs(best.d - target) ? x : best, null) || list[0]; }
    $('#f_cA').value = pick.id; upd();
  });
  upd();
}

/* ---------- Training feiner: Aufwärmen und leichtere Woche ---------- */
function warmupSets(id, work) {
  const e = DATA.ex[id]; if (!e || !e.co || e.bw || !work) return [];
  const step = wStep(e), r = x => Math.max(Math.round(x / step) * step, step);
  return [[.5, 10], [.75, 5]].map(([f, reps]) => ({w: r(work * f), r: reps})).filter((s, i, a) => s.w < work && (i === 0 || s.w > a[i - 1].w));
}
/* Leichtere Woche: nach 6 Trainingswochen mit Krafttraining (einstellbar) eine Woche mit weniger Sätzen und etwas weniger Gewicht */
function deloadState() {
  const every = D.train.deloadEvery;
  if (!every) return {on: !!(D.train.deloadUntil > Date.now()), manual: true, every: 0};
  const strength = D.workouts.filter(w => w.kind === 'kraft');
  if (!strength.length) return {on: false, weeks: 0, every};
  const anchor = Math.max(D.train.deloadDone || 0, strength[0].d);
  const weeksSet = new Set(strength.filter(w => w.d >= weekStart(anchor)).map(w => weekStart(w.d)));
  const thisWeek = weekStart(Date.now());
  const weeks = [...weeksSet].filter(w => w < thisWeek).length;
  const manual = D.train.deloadUntil && D.train.deloadUntil > Date.now();
  if (D.train.deloadWeek === thisWeek) return {on: true, manual, weeks, every};
  return {on: !!manual || weeks >= every - 1, manual, weeks, every};
}

const deloadSets = n => Math.max(n - 1, 2);
/* Gewicht bleibt auch in der leichteren Woche, nur weniger Sätze und mehr Reserve */
const deloadW = (id, w) => w;
function deloadBanner() {
  const st = deloadState(); if (!st.on) return '';
  return `<section class="card" style="border-color:color-mix(in srgb,var(--teal) 50%,var(--line))">${head('Leichtere Woche', 'battery-charging', 'var(--teal)')}
    <p style="margin:0 0 10px">${st.manual ? 'Du hast eine leichtere Woche eingelegt.' : `Nach ${st.weeks} Wochen Training ist eine Erholungswoche dran.`} Diese Woche: 1 Satz weniger pro Übung, gleiches Gewicht, aber 3 bis 4 Wdh. Reserve. Danach geht es mit frischer Kraft weiter.</p>
    <button class="chip preset" style="--c:var(--mute)" id="deloadSkip">Diese Woche normal trainieren</button></section>`;
}
function fineCard() {
  const st = deloadState();
  const next = st.every ? Math.max(st.every - 1 - (st.weeks || 0), 0) : null;
  return `<section class="card">${head('Feineinstellungen', 'settings-2', 'var(--ind)')}
    ${opt('warmup', [[1, 'Anzeigen'], [0, 'Aus']], 'Aufwärmsätze vor großen Übungen')}
    ${opt('rir', [[1, 'Eintragen'], [0, 'Aus']], 'Wiederholungen übrig (Reserve) pro Satz')}
    ${opt('restMul', [[1, 'Normal'], [1.5, 'Länger'], [2, 'Mit Partner']], 'Pause zwischen den Sätzen')}
    <p class="small mute" style="margin:-6px 0 12px">${fmtN('Große Übungen: {n}', restLabel(120))}, ${fmtN('kleine Übungen: {n}', restLabel(75))}. Mit Partner wechselt ihr euch ab, deshalb doppelt so lang.</p>
    ${opt('deloadEvery', [[6, 'Alle 6 Wo.'], [8, 'Alle 8 Wo.'], [0, 'Aus']], 'Leichtere Woche zur Erholung')}
    <p class="small mute" style="margin:0">Reserve heißt: wie viele saubere Wiederholungen wären noch gegangen? Für Muskelaufbau sind 0 bis 3 gut. Die App steigert das Gewicht schneller, wenn du oft viel Reserve hast.</p>
    ${st.every && !st.on ? `<div class="row between" style="margin-top:10px"><span class="small mute">${next === 0 ? 'Nächste Woche ist eine leichtere Woche dran.' : `Leichtere Woche in etwa ${next} ${next === 1 ? 'Woche' : 'Wochen'}.`}</span><button class="chip preset" style="--c:var(--teal)" id="deloadNow">Jetzt einlegen</button></div>` : ''}
  </section>`;
}


/* ---------- Web-App: Helfer ---------- */
function dataUrlToBlob(u) {
  const [head, b64] = u.split(','), mime = (head.match(/data:([^;]+)/) || [])[1] || 'image/jpeg';
  const bin = atob(b64), arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], {type: mime});
}
const blobToDataUrl = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = rej; r.readAsDataURL(b); });
const loadImage = file => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = r.result; }; r.onerror = rej; r.readAsDataURL(file); });
function sampleError(e) {
  const c = e && e.code;
  if (c === 'not_granted') return 'Claude wurde für diese App nicht erlaubt. Beim nächsten Öffnen kannst du es erlauben.';
  if (c === 'rate_limited') return 'Gerade zu viele Anfragen oder dein Nutzungslimit ist erreicht. Versuch es später noch einmal.';
  if (c === 'image_rejected') return 'Das Bild ging nicht. Nimm ein anderes Foto (JPEG oder PNG).';
  if (c === 'invalid_json') return 'Die Antwort war unvollständig. Versuch es noch einmal.';
  if (c === 'session_expired') return 'Bitte in Claude neu anmelden.';
  if (c === 'sampling_disabled' || c === 'capability_disabled') return 'Claude ist in dieser Ansicht nicht verfügbar.';
  return (e && e.message) || 'Unbekannter Fehler. Versuch es noch einmal.';
}
function webPhotoSheet() {
  sheet(`<h2 class="sh">Foto vom Essen</h2>
    <label class="btn" style="--c:var(--ora)">${ic('camera')}Foto machen<input type="file" accept="image/*" capture="environment" id="wpCam" hidden></label>
    <label class="btn ghost" style="--c:var(--ora);margin-top:10px">${ic('image')}Aus der Galerie<input type="file" accept="image/*" id="wpPick" hidden></label>
    <div id="wpPrev" style="margin-top:12px"></div>
    <textarea id="photoNote" placeholder="Optional: was ist drauf oder wie viel? z. B. „große Portion, mit Olivenöl“" style="min-height:64px;margin-top:10px"></textarea>
    <button class="btn" style="--c:var(--ora)" id="wpGo" disabled>${ic('sparkles')}Auswerten</button>
    <p class="small mute">Claude schätzt die Nährwerte über dein Claude-Konto.</p>`);
  let img = null;
  const take = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { img = shrink(await loadImage(f)); } catch (x) { toast('Bild konnte nicht gelesen werden'); return; }
    $('#wpPrev').innerHTML = `<img src="${img}" alt="Ausgewähltes Foto" style="width:100%;max-height:240px;object-fit:cover;border-radius:16px">`;
    $('#wpGo').disabled = false;
  };
  $('#wpCam').onchange = take; $('#wpPick').onchange = take;
  $('#wpGo').onclick = () => { if (img) analyze($('#photoNote').value, img); };
}
function webProgressSheet(pose) {
  let cur = pose;
  sheet(`<h2 class="sh">Fortschrittsfoto</h2>
    <div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:12px" id="poseSeg">${POSES.map(p => `<button aria-pressed="${p === pose}" data-pose="${p}">${p}</button>`).join('')}</div>
    <label class="btn" style="--c:var(--vio)">${ic('camera')}Foto machen<input type="file" accept="image/*" capture="environment" id="ppCam" hidden></label>
    <label class="btn ghost" style="--c:var(--vio);margin-top:10px">${ic('user-round')}Selfie-Kamera<input type="file" accept="image/*" capture="user" id="ppSelf" hidden></label>
    <label class="btn ghost" style="--c:var(--vio);margin-top:10px">${ic('image')}Aus der Galerie<input type="file" accept="image/*" id="ppPick" hidden></label>
    <p class="small mute">${Photos.web() ? 'Die Fotos liegen privat im Online-Speicher dieser App.' : 'Die Fotos bleiben nur in diesem Browser.'}</p>`);
  $('#poseSeg').onclick = e => { const b = e.target.closest('[data-pose]'); if (!b) return; cur = b.dataset.pose; document.querySelectorAll('#poseSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  const take = async e => {
    const f = e.target.files[0]; if (!f) return;
    let url; try { url = shrink(await loadImage(f), 1400); } catch (x) { toast('Bild konnte nicht gelesen werden'); return; }
    const id = 'p' + uid(); let extra;
    sheet('<h2 class="sh">Foto wird gespeichert</h2><div class="spinner" role="status" aria-label="Lädt"></div>');
    try { extra = await Photos.save(id, url); } catch (x) { closeSheet(); toast('Foto konnte nicht gespeichert werden.'); return; }
    photoCache[id] = Promise.resolve(url);
    (D.photos = D.photos || []).push({id, d: Date.now(), pose: cur, kg: lastW()?.kg, ...(extra || {})});
    D.photos.sort((a, b) => a.d - b.d);
    closeSheet(); commit(); toast(`Foto „${cur}“ gespeichert`);
  };
  $('#ppCam').onchange = take; $('#ppSelf').onchange = take; $('#ppPick').onchange = take;
}
/* Barcode aus einem Foto lesen (im Browser gibt es keine Live-Kamera) */
async function decodeBarcode(im) {
  if ('BarcodeDetector' in window) {
    try { const r = await new BarcodeDetector({formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128']}).detect(im); if (r[0]?.rawValue) return r[0].rawValue; } catch (e) {}
  }
  if (!window.ZXing) return null;
  const hints = new Map();
  hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, [ZXing.BarcodeFormat.EAN_13, ZXing.BarcodeFormat.EAN_8, ZXing.BarcodeFormat.UPC_A, ZXing.BarcodeFormat.UPC_E, ZXing.BarcodeFormat.CODE_128]);
  hints.set(ZXing.DecodeHintType.TRY_HARDER, true);
  const reader = new ZXing.MultiFormatReader(); reader.setHints(hints);
  const w0 = im.naturalWidth || im.width, h0 = im.naturalHeight || im.height;
  for (const max of [1600, 1000, 2400]) for (const rot of [0, 90]) {
    const k = Math.min(1, max / Math.max(w0, h0)), w = Math.round(w0 * k), h = Math.round(h0 * k);
    const cv = document.createElement('canvas'), c = cv.getContext('2d', {willReadFrequently: true});
    if (rot) { cv.width = h; cv.height = w; c.translate(h, 0); c.rotate(Math.PI / 2); } else { cv.width = w; cv.height = h; }
    c.drawImage(im, 0, 0, w, h);
    for (const Bin of [ZXing.HybridBinarizer, ZXing.GlobalHistogramBinarizer]) {
      try { const r = reader.decode(new ZXing.BinaryBitmap(new Bin(new ZXing.HTMLCanvasElementLuminanceSource(cv)))); if (r) return r.getText(); } catch (e) {}
    }
  }
  return null;
}
function webScanSheet() {
  sheet(`<h2 class="sh">Barcode</h2><p class="mute" style="margin-top:-6px">Fotografier den Strichcode nah und scharf, oder tipp die Nummer ein.</p>
    <label class="btn" style="--c:var(--ind)">${ic('scan-barcode')}Barcode fotografieren<input type="file" accept="image/*" capture="environment" id="bcCam" hidden></label>
    <label class="btn ghost" style="--c:var(--ind);margin-top:10px">${ic('image')}Foto aus der Galerie<input type="file" accept="image/*" id="bcPick" hidden></label>
    <p class="small mute" id="bcMsg"></p>
    <label class="f" for="f_code">Nummer eintippen<span class="row" style="gap:6px"><input id="f_code" type="text" inputmode="numeric" placeholder="4000000000000"><button class="round" id="codeGo" aria-label="Suchen">${ic('search')}</button></span></label>`);
  const take = async e => {
    const f = e.target.files[0]; if (!f) return;
    $('#bcMsg').textContent = 'Barcode wird gelesen …';
    let code = null; try { code = await decodeBarcode(await loadImage(f)); } catch (x) {}
    if (!code) { $('#bcMsg').textContent = 'Kein Barcode erkannt. Noch einmal näher und gerade fotografieren, oder die Nummer eintippen.'; return; }
    lookup(code);
  };
  $('#bcCam').onchange = take; $('#bcPick').onchange = take;
  $('#codeGo').onclick = () => { const c = $('#f_code').value.replace(/\D/g, ''); if (c.length < 6) { toast('Bitte die Nummer unter dem Barcode eintippen.'); return; } lookup(c); };
}
async function webLookup(code) {
  if (!Cloud.sample) { sheet(`<h2 class="sh">Suche nicht verfügbar</h2><p class="mute">Die Produktsuche läuft über dein Claude-Konto, das ist hier gerade nicht möglich.</p><button class="btn" style="--c:var(--teal)" id="toManual">${ic('pencil')}Manuell eintragen</button>`); $('#toManual').onclick = () => foodSheet(null); return; }
  const search = !!Cloud.limits?.webSearch;
  const prompt = `Finde die Nährwerte des Lebensmittels mit dem Barcode (EAN/GTIN) ${code}${search ? ', z. B. über Open Food Facts oder den Hersteller' : ''}.
Antworte nur mit JSON in diesem Format:
{"found":true,"name":"Produktname","brand":"Marke","kcal_100g":63,"protein_100g":11,"carbs_100g":4,"fat_100g":0.2,"serving_g":150,"source":"https://..."}
Werte pro 100 g. Wenn du das Produkt nicht sicher findest: {"found":false}.`;
  try {
    const r = await Cloud.sample.json(prompt, search ? {webSearch: true} : {});
    if (!sheetOpen()) return;
    if (!r || !r.found || !(Number(r.kcal_100g) >= 0)) throw {code: 'notfound'};
    const num2 = v => Math.max(Number(String(v ?? 0).replace(',', '.')) || 0, 0);
    const name = [String(r.name || 'Produkt'), r.brand ? `(${String(r.brand)})` : ''].filter(Boolean).join(' ');
    portionSheet(name, {kcal: num2(r.kcal_100g), p: num2(r.protein_100g), c: num2(r.carbs_100g), f: num2(r.fat_100g)}, num2(r.serving_g) || 100);
    const src = String(r.source || '');
    if (src.startsWith('https://') && $('#portOut')) { const a = document.createElement('a'); a.href = src; a.target = '_blank'; a.rel = 'noopener'; a.className = 'small'; a.textContent = 'Quelle ansehen'; a.style.cssText = 'display:block;margin:-4px 0 10px'; $('#portOut').after(a); }
    const note = document.createElement('p'); note.className = 'small mute'; note.textContent = 'Werte aus einer Online-Suche, bitte mit der Packung vergleichen.'; $('#portSave').after(note);
  } catch (e) {
    if (!sheetOpen()) return;
    sheet(`<h2 class="sh">Nicht gefunden</h2><p class="mute">${e && e.code && e.code !== 'notfound' ? esc(sampleError(e)) : `Zu ${esc(code)} wurden keine sicheren Nährwerte gefunden.`} Du kannst das Produkt manuell eintragen oder die Nährwerttabelle per Foto auswerten lassen.</p><button class="btn" style="--c:var(--teal)" id="toManual">${ic('pencil')}Manuell eintragen</button><button class="btn ghost" style="--c:var(--ora);margin-top:10px" id="toPhoto">${ic('camera')}Nährwerttabelle fotografieren</button>`);
    $('#toManual').onclick = () => foodSheet(null); $('#toPhoto').onclick = photoSheet;
  }
}
/* Ladeanzeige und Speicherhinweis der Web-App */
function cloudBanner() {
  if (!WEB) return '';
  if (Cloud.state === 'loading') return `<section class="card empty"><div class="spinner" role="status" aria-label="Lädt"></div><p>Deine Daten werden geladen …</p></section>`;
  if (Cloud.state === 'slow') return `<section class="card empty"><div class="spinner" role="status" aria-label="Lädt"></div><p>Der Online-Speicher antwortet noch nicht. Deine Daten erscheinen, sobald die Verbindung steht.</p></section>`;
  if (Cloud.state === 'local') return `<div class="small" style="display:flex;gap:8px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--ora) 12%,transparent);color:var(--ora);font-weight:800;margin-bottom:12px">${ic('cloud-off')}<span>Kein Online-Speicher in dieser Ansicht: Änderungen bleiben nur in diesem Browser. Melde dich in Claude an, um alles geräteübergreifend zu speichern.</span></div>`;
  return '';
}
