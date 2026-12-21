/* ---------- GPS-Lauf ---------- */
const hav = (la1, lo1, la2, lo2) => { const r = 6371000, p1 = la1 * Math.PI / 180, p2 = la2 * Math.PI / 180, dp = p2 - p1, dl = (lo2 - lo1) * Math.PI / 180; const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2; return 2 * r * Math.asin(Math.min(1, Math.sqrt(a))); };
/* Energie nach den ACSM-Formeln für Gehen und Laufen, ohne Grundumsatz.
   Sauerstoff in ml pro kg: waagerecht 0,1 (Gehen) bis 0,2 (Laufen) pro Meter, bergauf 1,8 bis 0,9 pro Höhenmeter. 1 l O2 sind etwa 5 kcal. */
const hCost = v => v <= 100 ? .1 : v >= 134 ? .2 : .1 + .1 * (v - 100) / 34;
const vCost = v => v <= 100 ? 1.8 : v >= 134 ? .9 : 1.8 - .9 * (v - 100) / 34;
const runKcal = (distM, gainM, mpm, kg) => kg * .005 * (hCost(mpm) * distM + vCost(mpm) * Math.max(gainM, 0));
const paceStr = secPerKm => { if (!secPerKm || !isFinite(secPerKm) || secPerKm > 3600) return '–:–'; const s = Math.round(secPerKm); return `${Math.floor(s / 60)}:${pad2(s % 60)}`; };
const durStr = sec => { sec = Math.max(Math.round(sec || 0), 0); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return h ? `${h}:${pad2(m)}:${pad2(s)}` : `${m}:${pad2(s)}`; };

/* Punkte: [Zeit ms, Breite, Länge, Höhe, Genauigkeit, Abschnitt] */
function runCalc(pts, kg, src, auto) {
  const thr = src === 'baro' ? 1.5 : 4, k = src === 'baro' ? 1 : .25;
  let dist = 0, mt = 0, gain = 0, loss = 0, kcal = 0, autoMs = 0, anc = null, alt = null, ref = null, lastT = null, lastSeg = null, v = 150;
  const series = [], splits = []; let sMt = 0, sGain = 0, next = 1000;
  for (const p of pts) {
    const [t, la, lo, al, acc, sg] = p;
    if (lastT != null && sg === lastSeg) mt += Math.max(0, (t - lastT) / 1000);
    lastT = t; lastSeg = sg;
    if (la == null || acc > 30) continue;
    if (al != null && !isNaN(al)) {
      alt = alt == null ? al : alt + k * (al - alt);
      if (ref == null) ref = alt;
      else if (alt - ref >= thr) { const g = alt - ref; gain += g; sGain += g; kcal += kg * .005 * vCost(v) * g; ref = alt; }
      else if (ref - alt >= thr) { loss += ref - alt; ref = alt; }
    }
    if (!anc || anc.sg !== sg) anc = {t, la, lo, sg};
    else {
      const d = hav(anc.la, anc.lo, la, lo), dt = (t - anc.t) / 1000;
      if (d >= 4) {
        if (dt <= 0 || d / dt <= 12) { if (dt > 0) v = d / dt * 60; dist += d; kcal += kg * .005 * hCost(v) * d; }
        /* Auto-Pause: nach mehr als 10 s Stillstand zählt die übrige Standzeit nicht */
        if (auto && t - anc.t > 10000) { const x = t - anc.t - 3000; autoMs += x; mt -= x / 1000; }
        anc = {t, la, lo, sg};
      }
    }
    while (dist >= next) { splits.push({sec: mt - sMt, gain: sGain}); sMt = mt; sGain = 0; next += 1000; }
    series.push([mt, dist, la, lo, alt]);
  }
  const last = series[series.length - 1];
  let pace = null, grade = null;
  if (last) {
    let i = series.length - 1; while (i > 0 && last[0] - series[i - 1][0] <= 30) i--;
    const dd = last[1] - series[i][1], dtt = last[0] - series[i][0];
    if (dd > 15 && dtt > 0) pace = dtt / (dd / 1000);
    let j = series.length - 1; while (j > 0 && last[1] - series[j][1] < 100) j--;
    if (last[4] != null && series[j][4] != null && last[1] - series[j][1] >= 50) grade = (last[4] - series[j][4]) / (last[1] - series[j][1]) * 100;
  }
  return {dist, mt, gain, loss, kcal, splits, part: {sec: mt - sMt, gain: sGain, m: dist - (next - 1000)}, series, pace, grade, autoMs, lastMove: anc ? anc.t : null, lastSeg};
}
function downsample(series, max = 300) {
  if (series.length <= max) return series.map(roundPt);
  const step = series.length / max, out = [];
  for (let i = 0; i < max - 1; i++) out.push(roundPt(series[Math.floor(i * step)]));
  out.push(roundPt(series[series.length - 1]));
  return out;
}
const roundPt = p => [Math.round(p[0]), Math.round(p[1]), +p[2].toFixed(5), +p[3].toFixed(5), p[4] == null ? null : +p[4].toFixed(1)];
/* Schnellste Zeit über eine Strecke innerhalb eines Laufs (wie die Bestleistungen bei Strava) */
function bestDist(r, m) {
  if (!r || r.length < 2 || r[r.length - 1][1] < m) return null;
  let best = Infinity, j = 0;
  for (let i = 0; i < r.length; i++) {
    while (j < r.length && r[j][1] - r[i][1] < m) j++;
    if (j >= r.length) break;
    const t = (r[j][0] - r[i][0]) * m / (r[j][1] - r[i][1]);
    if (t < best) best = t;
  }
  return isFinite(best) ? best : null;
}
const best5k = r => bestDist(r, 5000);
const BEST = [[1000, '1 km'], [5000, '5 km'], [10000, '10 km'], [21097, 'Halbmarathon'], [42195, 'Marathon']];
/* Einstellungen des laufenden Laufs (Ziel, Auto-Pause), auch über einen Neustart der App */
const RunCfg = {
  get() { try { return JSON.parse(localStorage.getItem('reta.runcfg') || 'null') || {}; } catch (e) { return {}; } },
  set(o) { try { localStorage.setItem('reta.runcfg', JSON.stringify(o)); } catch (e) {} },
  clear() { try { localStorage.removeItem('reta.runcfg'); } catch (e) {} }
};
/* Aktive Laufzeit: ohne Pausen und ohne Auto-Pause */
function runMoving(c) {
  const st = RunGPS.st, cfg = RunGPS.cfg || {};
  let ms = RunGPS.moving() - (c.autoMs || 0);
  if (cfg.auto && st?.active && !st.paused && c.lastMove && Date.now() - c.lastMove > 10000) ms -= Date.now() - c.lastMove - 3000;
  return Math.max(ms, 0) / 1000;
}
const runStill = c => { const st = RunGPS.st; return !!(RunGPS.cfg?.auto && st?.active && !st.paused && c.lastMove && Date.now() - c.lastMove > 10000); };

/* Aufzeichnung: in der App nativ (läuft auch bei gesperrtem Bildschirm), sonst im Browser */
const RUN_LS = 'reta.run';
const RunGPS = {
  pts: [], st: null, watch: null, wake: null, spoken: 1,
  native: () => IS_APP && typeof AndroidApp.runState === 'function',
  perm() {
    if (!this.native()) return Promise.resolve(!!navigator.geolocation);
    return new Promise(res => {
      window.__runPerm = ok => { window.__runPerm = null; res(!!ok); };
      let r = 'asking'; try { r = AndroidApp.runPermission(); } catch (e) {}
      if (r === 'granted') { window.__runPerm = null; res(true); } else if (r === 'denied') { window.__runPerm = null; res(false); }
    });
  },
  cfg: null,
  start(voice, cfg = {}) {
    this.pts = []; this.spoken = 1; this.cfg = {...cfg, said: {}}; RunCfg.set(this.cfg);
    if (this.native()) { AndroidApp.runStart(JSON.stringify({voice, auto: !!cfg.auto, goalKm: cfg.km || 0, goalMin: cfg.min || 0, lang: LOC, km: 'Kilometer', time: 'Zeit', last: 'Letzter Kilometer', avg: 'Durchschnitt', perkm: 'pro Kilometer', goal: 'Ziel erreicht', half: 'Halbzeit', h1: 'Stunde', h2: 'Stunden', m1: 'Minute', m2: 'Minuten', s1: 'Sekunde', s2: 'Sekunden', run: 'Lauf läuft', pause: 'Lauf pausiert'})); this.poll(); return; }
    this.st = {active: true, paused: false, start: Date.now(), pausedMs: 0, pausedAt: 0, stoppedAt: 0, src: 'gps', acc: -1, voice};
    this.webSave(); this.webWatch();
  },
  pause() { if (this.native()) AndroidApp.runPause(); else if (this.st?.active && !this.st.paused) { this.st.paused = true; this.st.pausedAt = Date.now(); this.webSave(); } this.poll(); },
  resume() {
    if (this.native()) AndroidApp.runResume();
    else if (this.st?.active) { if (this.st.paused) { this.st.pausedMs += Date.now() - this.st.pausedAt; this.st.paused = false; this.st.pausedAt = 0; this.st.seg = (this.st.seg || 0) + 1; } this.webSave(); this.webWatch(); }
    this.poll();
  },
  stop() {
    if (this.native()) AndroidApp.runStop();
    else if (this.st) { const s = this.st; if (s.paused) { s.pausedMs += Date.now() - s.pausedAt; s.pausedAt = 0; } s.active = false; s.paused = false; s.stoppedAt = Date.now(); this.webSave(); this.webUnwatch(); }
    this.poll();
  },
  clear() { if (this.native()) AndroidApp.runClear(); else { try { localStorage.removeItem(RUN_LS); } catch (e) {} this.webUnwatch(); } this.pts = []; this.st = null; this.cfg = null; RunCfg.clear(); },
  voice(on) { if (this.native()) { try { AndroidApp.runVoice(on); } catch (e) {} } if (this.st) this.st.voice = on; if (!this.native()) this.webSave(); },
  poll() {
    if (!this.cfg) this.cfg = RunCfg.get();
    if (this.native()) {
      let s; try { s = JSON.parse(AndroidApp.runState(this.pts.length)); } catch (e) { return; }
      if ((s.n || 0) < this.pts.length) { this.pts = []; try { s = JSON.parse(AndroidApp.runState(0)); } catch (e) { return; } }
      this.pts.push(...(s.pts || [])); delete s.pts; this.st = s.start ? s : null;
      return;
    }
    if (!this.st) { try { const o = JSON.parse(localStorage.getItem(RUN_LS) || 'null'); if (o && o.start) { this.pts = o.pts || []; delete o.pts; this.st = o; if (o.active && !o.paused) this.webWatch(); } } catch (e) {} }
  },
  webSave() { try { localStorage.setItem(RUN_LS, JSON.stringify({...this.st, pts: this.pts})); } catch (e) {} },
  webWatch() {
    if (this.watch != null || !navigator.geolocation) return;
    try { navigator.wakeLock?.request('screen').then(l => { this.wake = l; }).catch(() => {}); } catch (e) {}
    this.watch = navigator.geolocation.watchPosition(p => {
      const s = this.st; if (!s) return;
      s.acc = p.coords.accuracy; s.err = '';
      if (!s.active || s.paused) return;
      this.pts.push([p.timestamp || Date.now(), p.coords.latitude, p.coords.longitude, p.coords.altitude, p.coords.accuracy, s.seg || 0]);
      /* Spätestens alle 3 Sekunden sichern, damit beim Schließen kaum etwas verloren geht */
      if (!this.savedAt || Date.now() - this.savedAt > 3000) { this.savedAt = Date.now(); this.webSave(); }
    }, e => { if (this.st) this.st.err = e.code === 1 ? 'denied' : 'unavailable'; }, {enableHighAccuracy: true, maximumAge: 0, timeout: 30000});
  },
  webUnwatch() { if (this.watch != null) navigator.geolocation.clearWatch(this.watch); this.watch = null; try { this.wake?.release(); } catch (e) {} this.wake = null; },
  total() { const s = this.st; if (!s || !s.start) return 0; return Math.max((s.active ? Date.now() : s.stoppedAt || Date.now()) - s.start, 0); },
  moving() { const s = this.st; if (!s || !s.start) return 0; const now = Date.now(), end = s.active ? now : s.stoppedAt || now; return Math.max(end - s.start - (s.pausedMs || 0) - (s.paused ? now - s.pausedAt : 0), 0); },
  has() { return !!(this.st && this.st.start && (this.st.active || this.pts.length || this.st.stoppedAt)); }
};

async function runGo() {
  RunGPS.poll();
  if (RunGPS.st?.active) { U.runOpen = true; return runLive(); }
  if (RunGPS.st && !RunGPS.st.active && RunGPS.st.start) return runSummary();
  if (!RunGPS.native() && !navigator.geolocation) return sheet(`<h2 class="sh">Kein GPS</h2><p class="mute">Hier gibt es keinen Standort. Trag den Lauf manuell ein.</p><button class="btn" data-close>OK</button>`);
  const ok = await RunGPS.perm();
  if (!ok) return sheet(`<h2 class="sh">Standort nicht erlaubt</h2><p class="mute">Für die Aufzeichnung braucht die App deinen Standort, nur während des Laufs. Erlaube ihn in den Einstellungen deines Handys unter Apps, OpenReta, Standort.</p><button class="btn" data-close>OK</button>`);
  runStartSheet();
}
/* Vor dem Start: Ziel, Auto-Pause und Ansage wählen, dann 3, 2, 1 */
function runStartSheet() {
  const s = D.settings, g = s.runGoal || {t: 'free'};
  const KM = [3, 5, 10, 21.1], MIN = [20, 30, 45, 60];
  const draw = () => {
    const t = g.t || 'free';
    sheet(`<h2 class="sh">${ic('footprints')} Lauf starten</h2>
      <div class="small mute" style="font-weight:900;margin-bottom:6px">Ziel</div>
      <div class="rgoal">${[['free', 'Frei', 'infinity', 'var(--ind)'], ['km', 'Strecke', 'flag', 'var(--teal)'], ['min', 'Zeit', 'timer', 'var(--ora)']].map(([k, l, i, c]) => `<button data-rgt="${k}" aria-pressed="${t === k}" style="--c:${c}">${ic(i)}<b>${l}</b></button>`).join('')}</div>
      ${t === 'km' ? `<div class="chips" style="margin-bottom:10px">${KM.map(v => `<button class="chip preset${g.km === v ? ' on' : ''}" data-rgv="${v}" style="--c:${g.km === v ? 'var(--teal)' : 'var(--mute)'}">${fmt(v, v % 1 ? 1 : 0)} km</button>`).join('')}</div>` : ''}
      ${t === 'min' ? `<div class="chips" style="margin-bottom:10px">${MIN.map(v => `<button class="chip preset${g.min === v ? ' on' : ''}" data-rgv="${v}" style="--c:${g.min === v ? 'var(--ora)' : 'var(--mute)'}">${v} min</button>`).join('')}</div>` : ''}
      <label class="f" for="rgAuto" style="align-items:center"><span style="flex:1"><b>${ic('circle-pause', 'var(--ind)')} Auto-Pause</b><span class="small mute" style="display:block;font-weight:600">Stehst du länger als 10 Sekunden, z. B. an der Ampel, läuft die Zeit nicht weiter.</span></span><input type="checkbox" class="sw" id="rgAuto" ${s.runAuto !== false ? 'checked' : ''}></label>
      <label class="f" for="rgVoice" style="align-items:center"><span style="flex:1"><b>${ic('volume-2', 'var(--teal)')} Ansage</b><span class="small mute" style="display:block;font-weight:600">Jeden Kilometer: Strecke, Zeit, letzter Kilometer und Ø Tempo${t !== 'free' ? ', dazu Halbzeit und Ziel' : ''}.</span></span><input type="checkbox" class="sw" id="rgVoice" ${s.runVoice !== false ? 'checked' : ''}></label>
      <button class="btn" style="--c:var(--teal);margin-top:12px;font-size:18px" id="rgGo">${ic('play')}Los</button>`);
    document.querySelectorAll('[data-rgt]').forEach(b => b.onclick = () => { g.t = b.dataset.rgt; if (g.t === 'km' && !g.km) g.km = 5; if (g.t === 'min' && !g.min) g.min = 30; draw(); });
    document.querySelectorAll('[data-rgv]').forEach(b => b.onclick = () => { g[g.t] = +b.dataset.rgv; draw(); });
    $('#rgGo').onclick = () => {
      s.runAuto = $('#rgAuto').checked; s.runVoice = $('#rgVoice').checked; s.runGoal = {...g}; save();
      const cfg = {auto: s.runAuto, km: g.t === 'km' ? g.km : 0, min: g.t === 'min' ? g.min : 0};
      closeSheet(); runCountdown(() => { RunGPS.start(s.runVoice, cfg); Native.vibrate(120); U.runOpen = true; runLive(); });
    };
  };
  draw();
}
/* Ziel erreicht: kurze Feier über der Live-Ansicht, der Lauf läuft weiter */
function runGoalParty(cfg, mv, dist) {
  const el = document.createElement('div'); el.className = 'goalparty';
  el.innerHTML = `<div class="gp-card"><div class="gp-ring">${ic('trophy')}</div><b>Ziel erreicht!</b><span>${cfg.km ? fmtN('{n} km in', fmt(dist / 1000, 2)) + ' ' + durStr(mv) : `${durStr(mv)}, ${fmt(dist / 1000, 2)} km`}</span><small>Lauf weiter oder beende ihn, wann du willst.</small></div>`;
  document.body.appendChild(el); icons();
  try { confetti(); } catch (e) {}
  const off = () => { el.classList.add('out'); setTimeout(() => el.remove(), 350); };
  el.onclick = off; setTimeout(off, 4200);
}
function runCountdown(done) {
  const el = document.createElement('div'); el.id = 'runCount'; el.className = 'runcount'; document.body.appendChild(el);
  let n = 3;
  const step = () => {
    if (n === 0) { el.remove(); done(); return; }
    el.innerHTML = `<div class="cd-ring" style="--i:${3 - n}"><b>${n}</b></div><span>${n === 3 ? 'Mach dich bereit' : n === 2 ? 'GPS wird ausgerichtet' : 'Los geht’s'}</span><small>Tippen zum Überspringen</small>`; Native.vibrate(40); n--; setTimeout(step, 1000);
  };
  el.onclick = () => { n = 0; };
  step();
}

/* Live-Ansicht während des Laufs */
function runLive() {
  closeSheet();
  let el = $('#runLive');
  if (!el) { el = document.createElement('div'); el.id = 'runLive'; document.body.appendChild(el); }
  const voice = RunGPS.st?.voice !== false;
  el.innerHTML = `<div class="rl-top"><button class="round" id="rlMin" aria-label="Verkleinern">${ic('chevron-down')}</button><span id="rlGps" class="chip" style="--c:var(--mute)">${ic('satellite')}GPS</span><button class="round" id="rlVoice" aria-label="Ansage" aria-pressed="${voice}">${ic(voice ? 'volume-2' : 'volume-x')}</button></div>
    <div style="text-align:center;margin:6px 0 2px"><div class="small mute" style="font-weight:900">KILOMETER</div><div class="num" id="rlKm" style="font-size:76px;font-weight:900;line-height:1">0,00</div></div>
    <div id="rlGoal" style="margin:6px 4px 2px"></div>
    <div class="rl-grid">
      <div><span>Aktive Zeit</span><b id="rlTime">0:00</b></div><div><span>Gesamtzeit</span><b id="rlTotal" style="color:var(--mute)">0:00</b></div>
      <div><span>Tempo jetzt</span><b id="rlPace">–:–</b></div><div><span>Ø Tempo</span><b id="rlAvg">–:–</b></div>
      <div><span>Kalorien</span><b id="rlKcal" style="color:var(--ora)">0</b></div><div><span>Höhenmeter ↑</span><b id="rlGain">0 m</b><small id="rlGrade" class="small mute"></small></div>
    </div>
    <div id="rlRoute" class="card" style="padding:8px;margin:12px 0"></div>
    <div id="rlSplits"></div>
    <div class="rl-ctrl" id="rlCtrl"></div>`;
  icons(); runTick(true);
  $('#rlMin').onclick = () => { U.runOpen = false; el.remove(); runTick(true); };
  $('#rlVoice').onclick = () => { const on = !(RunGPS.st?.voice !== false); RunGPS.voice(on); D.settings.runVoice = on; save(); const b = $('#rlVoice'); b.setAttribute('aria-pressed', on); b.innerHTML = ic(on ? 'volume-2' : 'volume-x'); icons(); toast(on ? 'Ansage jeden Kilometer an' : 'Ansage aus'); };
}
let runCtrlKey = '';
function runTick(force) {
  if (!RunGPS.st && !force) { if (!$('#runPill') && !$('#runLive')) return; }
  RunGPS.poll();
  const st = RunGPS.st, live = $('#runLive');
  let pill = $('#runPill');
  if (!st || !st.start) { live?.remove(); pill?.remove(); return; }
  if (!st.active) { live?.remove(); pill?.remove(); if (!U.runSummaryShown && !sheetOpen()) { U.runSummaryShown = true; runSummary(); } return; }
  const cfg = RunGPS.cfg || {}, c = runCalc(RunGPS.pts, weightAt(Date.now()), st.src, cfg.auto), mv = runMoving(c), still = runStill(c);
  const say = t => { try { const u = new SpeechSynthesisUtterance(t); u.lang = LOC; speechSynthesis.speak(u); } catch (e) {} };
  const spk = sec => `${Math.floor(sec / 60)} ${'Minuten'} ${Math.round(sec % 60)} ${'Sekunden'}`;
  if (!RunGPS.native() && st.voice !== false && c.dist >= RunGPS.spoken * 1000) { const km = RunGPS.spoken++, sp = c.splits[km - 1]; say(`${km} ${'Kilometer'}. ${'Zeit'} ${spk(mv)}.${sp ? ` ${'Letzter Kilometer'} ${spk(sp.sec)}.` : ''} ${'Durchschnitt'} ${spk(mv / km)} ${'pro Kilometer'}.`); }
  const goalPart = cfg.km ? c.dist / (cfg.km * 1000) : cfg.min ? mv / (cfg.min * 60) : null;
  if (goalPart != null && cfg.said && st.voice !== false && !st.paused) {
    if (goalPart >= 1 && !cfg.said.goal) { cfg.said.goal = cfg.said.half = 1; RunCfg.set(cfg); Native.vibrate(300); if (!RunGPS.native()) say(`${'Ziel erreicht'}. ${'Zeit'} ${spk(mv)}.`); runGoalParty(cfg, mv, c.dist); }
    else if (goalPart >= .5 && !cfg.said.half) { cfg.said.half = 1; RunCfg.set(cfg); if (!RunGPS.native()) say('Halbzeit'); }
  }
  if (!live) {
    if (!pill) { pill = document.createElement('button'); pill.id = 'runPill'; pill.onclick = () => { U.runOpen = true; runLive(); }; document.body.appendChild(pill); }
    pill.innerHTML = `${ic(st.paused ? 'pause' : 'footprints')}<b>${fmt(c.dist / 1000, 2)} km</b><span>${durStr(mv)}</span>`; icons();
    return;
  }
  pill?.remove();
  const set = (id, v) => { const e = $('#' + id); if (e && e.textContent !== v) e.textContent = v; };
  set('rlKm', (c.dist / 1000).toLocaleString(LOC, {minimumFractionDigits: 2, maximumFractionDigits: 2}));
  set('rlTime', durStr(mv)); set('rlTotal', durStr(RunGPS.total() / 1000)); set('rlPace', st.paused ? 'Pause' : still ? 'Auto-Pause' : paceStr(c.pace));
  const gl = $('#rlGoal');
  if (gl) {
    if (goalPart == null) gl.innerHTML = '';
    else { const left = cfg.km ? `${fmt(Math.max(cfg.km - c.dist / 1000, 0), 2)} km` : durStr(Math.max(cfg.min * 60 - mv, 0)); const pc = Math.min(goalPart, 1), done = goalPart >= 1, lbl = `${ic(done ? 'trophy' : cfg.km ? 'flag' : 'timer')} ${fmtN('Ziel {n}', cfg.km ? fmt(cfg.km, cfg.km % 1 ? 1 : 0) + ' km' : cfg.min + ' min')}|${done ? 'Geschafft!' : fmtN('noch {n}', left)}|${done}`;
      if (gl.dataset.h !== lbl) { gl.dataset.h = lbl; const [a, b2] = lbl.split('|'); gl.innerHTML = `<div class="row between small" style="font-weight:900;margin-bottom:6px"><span>${a}</span><span${done ? ' style="color:var(--teal)"' : ''}>${b2}</span></div><div class="gtrack${done ? ' done' : ''}"><div class="gfill"></div><span class="grun">${ic(done ? 'party-popper' : 'footprints')}</span><span class="gflag">${ic('flag')}</span></div>`; icons(); }
      gl.style.setProperty('--p', (pc * 100).toFixed(1) + '%'); }
  } set('rlAvg', c.dist > 50 ? paceStr(mv / (c.dist / 1000)) : '–:–');
  set('rlKcal', fmt(c.kcal, 0)); set('rlGain', fmt(c.gain, 0) + ' m'); set('rlGrade', c.grade == null ? '' : `Steigung ${c.grade > 0 ? '+' : ''}${fmt(c.grade, 1)} %`);
  const acc = st.acc, gps = $('#rlGps');
  if (gps) { const [t, col] = st.err === 'denied' ? ['Standort gesperrt', 'var(--pro)'] : acc == null || acc < 0 ? ['GPS sucht …', 'var(--ora)'] : acc > 30 ? [`GPS schwach (±${Math.round(acc)} m)`, 'var(--ora)'] : [`GPS gut (±${Math.round(acc)} m)`, 'var(--teal)']; if (gps.dataset.t !== t) { gps.dataset.t = t; gps.style.setProperty('--c', col); gps.innerHTML = ic('satellite') + esc(t); icons(); } }
  const key = st.paused ? 'p' : 'r';
  if (key !== runCtrlKey || force || !$('#rlCtrl').children.length) {
    runCtrlKey = key;
    $('#rlCtrl').innerHTML = st.paused
      ? `<button class="btn" style="--c:var(--teal)" id="rlResume">${ic('play')}Weiter</button><button class="btn" style="--c:var(--pro)" id="rlStop">${ic('square')}Beenden</button>`
      : `<button class="btn" style="--c:var(--ora)" id="rlPause">${ic('pause')}Pause</button>`;
    icons();
    const b1 = $('#rlPause'), b2 = $('#rlResume'), b3 = $('#rlStop');
    if (b1) b1.onclick = () => { RunGPS.pause(); Native.vibrate(40); runTick(true); };
    if (b2) b2.onclick = () => { RunGPS.resume(); Native.vibrate(40); runTick(true); };
    if (b3) b3.onclick = () => confirmSheet('Lauf beenden?', 'Beenden', () => { RunGPS.stop(); U.runSummaryShown = true; $('#runLive')?.remove(); runSummary(); }, 'var(--pro)');
  }
  const now = Date.now();
  if (force || !U.runDrawn || now - U.runDrawn > 4000) {
    U.runDrawn = now;
    $('#rlRoute').innerHTML = c.series.length > 1 ? routeSVG(c.series, 150) : `<p class="small mute" style="text-align:center;margin:40px 0">${st.paused ? 'Pausiert' : 'Die Strecke erscheint, sobald du losläufst.'}</p>`;
    const sp = c.splits.slice(-3).map((s, i, a) => [c.splits.length - a.length + i + 1, s]);
    $('#rlSplits').innerHTML = sp.length ? `<div class="card" style="padding:10px 14px">${sp.reverse().map(([n, s]) => `<div class="row between" style="margin:4px 0"><b>Kilometer ${n}</b><span class="num">${paceStr(s.sec)} min/km${s.gain >= 1 ? `, ↑ ${fmt(s.gain, 0)} m` : ''}</span></div>`).join('')}</div>` : '';
  }
}

/* Strecke ohne Kartenhintergrund, eingefärbt nach Tempo */
/* Linienstücke der Strecke, eingefärbt nach Tempo im Vergleich zum Median */
function routePaths(pts, P) {
  const paces = [];
  for (let i = 1; i < pts.length; i++) { const dd = pts[i][1] - pts[i - 1][1], dt = pts[i][0] - pts[i - 1][0]; paces.push(dd > 0 ? dt / dd : null); }
  const sorted = paces.filter(x => x).sort((a, b) => a - b), med = sorted[Math.floor(sorted.length / 2)] || 1;
  const colOf = p => p == null ? 'var(--mute)' : p < med * .95 ? 'var(--teal)' : p > med * 1.06 ? 'var(--ora)' : 'var(--ind)';
  let paths = '', cur = null, d = '';
  for (let i = 1; i < pts.length; i++) {
    const col = colOf(paces[i - 1]), [x0, y0] = P(i - 1), [x1, y1] = P(i);
    if (col !== cur) { if (d) paths += `<path d="${d}" stroke="${cur}"/>`; cur = col; d = `M${x0.toFixed(1)},${y0.toFixed(1)}`; }
    d += `L${x1.toFixed(1)},${y1.toFixed(1)}`;
  }
  if (d) paths += `<path d="${d}" stroke="${cur}"/>`;
  return paths;
}
function routeSVG(series, h = 180, small = false) {
  const pts = series.filter(p => p[2] != null);
  if (pts.length < 2) return '';
  const lat0 = pts.reduce((s, p) => s + p[2], 0) / pts.length, kx = Math.cos(lat0 * Math.PI / 180);
  const xs = pts.map(p => p[3] * kx), ys = pts.map(p => -p[2]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const W = small ? h : 320, pad = small ? 4 : 14, span = Math.max(maxX - minX, maxY - minY, 1e-6);
  const sc = Math.min((W - 2 * pad) / (maxX - minX || span), (h - 2 * pad) / (maxY - minY || span));
  const ox = (W - (maxX - minX) * sc) / 2, oy = (h - (maxY - minY) * sc) / 2;
  const P = i => [(xs[i] - minX) * sc + ox, (ys[i] - minY) * sc + oy];
  const paths = routePaths(pts, P);
  const [sx, sy] = P(0), [ex, ey] = P(pts.length - 1);
  return `<svg viewBox="0 0 ${W} ${h}" style="width:${small ? h + 'px' : '100%'};height:${h}px;display:block;flex:none" role="img" aria-label="Laufstrecke">
    ${small ? `<rect width="${W}" height="${h}" rx="10" fill="var(--soft)"/>` : `<defs><pattern id="rg" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="var(--line)" stroke-width="1"/></pattern></defs><rect width="${W}" height="${h}" rx="12" fill="url(#rg)"/>`}
    <g fill="none" stroke-width="${small ? 2.5 : 4.5}" stroke-linecap="round" stroke-linejoin="round">${paths}</g>
    <circle cx="${sx}" cy="${sy}" r="${small ? 3 : 6}" fill="var(--teal)" stroke="var(--card)" stroke-width="2"/><circle cx="${ex}" cy="${ey}" r="${small ? 3 : 6}" fill="var(--pro)" stroke="var(--card)" stroke-width="2"/>
  </svg>`;
}
/* Strecke auf einer OpenStreetMap-Karte (nur wenn eingeschaltet, weil dafür Kartenkacheln geladen werden) */
const mercX = (lo, z) => (lo + 180) / 360 * 256 * 2 ** z;
const mercY = (la, z) => { const r = la * Math.PI / 180; return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * 256 * 2 ** z; };
function routeMap(series, h = 220) {
  const pts = series.filter(p => p[2] != null);
  if (pts.length < 2) return '';
  const W = 320, pad = 22;
  let z = 18, minX, maxX, minY, maxY;
  for (; z > 2; z--) {
    const xs = pts.map(p => mercX(p[3], z)), ys = pts.map(p => mercY(p[2], z));
    minX = Math.min(...xs); maxX = Math.max(...xs); minY = Math.min(...ys); maxY = Math.max(...ys);
    if (maxX - minX <= W - 2 * pad && maxY - minY <= h - 2 * pad) break;
  }
  const ox = (minX + maxX) / 2 - W / 2, oy = (minY + maxY) / 2 - h / 2, n = 2 ** z;
  const P = i => [mercX(pts[i][3], z) - ox, mercY(pts[i][2], z) - oy];
  let tiles = '';
  for (let tx = Math.floor(ox / 256); tx <= Math.floor((ox + W) / 256); tx++) for (let ty = Math.floor(oy / 256); ty <= Math.floor((oy + h) / 256); ty++) {
    if (ty < 0 || ty >= n) continue;
    tiles += `<image href="https://tile.openstreetmap.org/${z}/${((tx % n) + n) % n}/${ty}.png" x="${(tx * 256 - ox).toFixed(1)}" y="${(ty * 256 - oy).toFixed(1)}" width="256" height="256"/>`;
  }
  const [sx, sy] = P(0), [ex, ey] = P(pts.length - 1);
  return `<svg viewBox="0 0 ${W} ${h}" style="width:100%;height:auto;display:block;border-radius:12px;background:var(--soft)" role="img" aria-label="Laufstrecke auf der Karte">
    <defs><clipPath id="mapclip"><rect width="${W}" height="${h}" rx="12"/></clipPath></defs><g clip-path="url(#mapclip)">${tiles}
    <g fill="none" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${routePaths(pts, P)}</g>
    <circle cx="${sx}" cy="${sy}" r="6" fill="var(--teal)" stroke="#fff" stroke-width="2"/><circle cx="${ex}" cy="${ey}" r="6" fill="var(--pro)" stroke="#fff" stroke-width="2"/>
    <rect x="${W - 112}" y="${h - 15}" width="112" height="15" fill="#fff" fill-opacity=".8"/><text x="${W - 4}" y="${h - 4}" text-anchor="end" font-size="9" fill="#333">© OpenStreetMap-Mitwirkende</text></g></svg>`;
}
/* Strecke mit Umschalter: einfache Linie oder Karte */
function routeBox(series) {
  const map = !!D.settings.runMap;
  return `<div class="card" style="padding:8px;margin-top:12px"><div class="row between" style="margin:0 0 6px"><b class="small" style="padding-left:4px">Strecke</b><button class="chip preset" style="--c:var(--ind)" data-runmap="1">${ic(map ? 'route' : 'map')}${map ? 'Ohne Karte' : 'Karte zeigen'}</button></div><div class="rbox" data-series='${esc(JSON.stringify(series.filter(p => p[2] != null).map(p => [Math.round(p[0]), Math.round(p[1]), p[2], p[3]])))}'>${map ? routeMap(series) : routeSVG(series, 190)}</div>${routeLegend()}${map ? '' : '<p class="small mute" style="margin:6px 0 0">Die Karte lädt Kartenbilder von OpenStreetMap. Dabei erfährt OpenStreetMap, in welcher Gegend die Strecke liegt.</p>'}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-runmap]'); if (!b) return;
  e.stopPropagation();
  D.settings.runMap = !D.settings.runMap; save();
  const card = b.closest('.card'), box = card.querySelector('.rbox');
  let series = []; try { series = JSON.parse(box.dataset.series); } catch (er) {}
  card.outerHTML = routeBox(series); icons();
}, true);
const routeLegend = () => `<div class="chips" style="margin-top:6px">${chip('schneller', '', 'var(--teal)')}${chip('normal', '', 'var(--ind)')}${chip('langsamer', '', 'var(--ora)')}</div>`;

function runStatsHtml(o) {
  return `<div class="rl-grid" style="margin-top:4px">${o.map(([l, v, col]) => `<div><span>${l}</span><b${col ? ` style="color:${col}"` : ''}>${v}</b></div>`).join('')}</div>`;
}
function splitsHtml(sp, part) {
  if (!sp.length && !(part && part.m > 50)) return '';
  const rows = sp.map((s, i) => ({n: `${i + 1}`, sec: s[0] ?? s.sec, gain: s[1] ?? s.gain, pace: s[0] ?? s.sec}));
  if (part && part.m > 50) rows.push({n: `${fmt(sp.length + part.m / 1000, 2)}`, sec: part.sec, gain: part.gain, pace: part.sec / (part.m / 1000)});
  const fast = Math.min(...rows.map(r => r.pace)), slow = Math.max(...rows.map(r => r.pace));
  return `<div class="card" style="padding:12px 14px">${head('Kilometer', 'flag', 'var(--ind)')}${rows.map(r => `<div class="row" style="gap:10px;margin:7px 0"><b class="num" style="width:38px">${r.n}</b><div style="flex:1">${bar(slow > fast ? .35 + .65 * (slow - r.pace) / (slow - fast) : 1, r.pace === fast ? 'var(--teal)' : 'var(--ind)')}</div><b class="num" style="width:58px;text-align:right">${paceStr(r.pace)}</b><span class="small mute num" style="width:48px;text-align:right">${r.gain >= 1 ? '↑' + fmt(r.gain, 0) : ''}</span></div>`).join('')}<p class="small mute" style="margin:6px 0 0">Tempo in min/km, rechts Höhenmeter bergauf.</p></div>`;
}
function elevHtml(series) {
  const s = series.filter(p => p[4] != null);
  if (s.length < 3) return '';
  const alts = s.map(p => p[4]), lo = Math.min(...alts);
  return `<div class="card" style="padding:12px 14px">${head('Höhenprofil', 'mountain', 'var(--teal)', `<span class="small mute">${fmt(Math.max(...alts) - lo, 0)} m Unterschied</span>`)}<div style="color:var(--ink)">${lineChart(s.map(p => [p[1] / 1000, p[4] - lo]), '#16a896', {h: 110})}</div><div class="row between small mute"><span>0 km</span><span>${fmt(s[s.length - 1][1] / 1000, 1)} km</span></div></div>`;
}

/* Nach dem Lauf: Zusammenfassung, speichern oder verwerfen */
function runSummary() {
  RunGPS.poll();
  const st = RunGPS.st; if (!st) return;
  $('#runLive')?.remove(); $('#runPill')?.remove();
  const kg = weightAt(st.start), c = runCalc(RunGPS.pts, kg, st.src, RunGPS.cfg?.auto), sec = runMoving(c), tot = RunGPS.total() / 1000;
  sheet(`<h2 class="sh">Lauf beendet</h2><p class="mute" style="margin-top:-6px">${fdate(st.start)}, ${ftime(st.start)}</p>
    ${runStatsHtml([['Distanz', `${fmt(c.dist / 1000, 2)} km`], ['Zeit', durStr(sec)], ['Ø Tempo', c.dist > 50 ? paceStr(sec / (c.dist / 1000)) + ' /km' : '–'], ['Kalorien', `${fmt(c.kcal, 0)} kcal`, 'var(--ora)'], ['Höhenmeter', `↑ ${fmt(c.gain, 0)}  ↓ ${fmt(c.loss, 0)} m`], ['Kilometer', `${c.splits.length}`]])}
    ${tot - sec > 30 ? `<p class="small mute" style="margin:8px 0 0">${fmtN('Gesamtzeit mit Pausen: {n}', durStr(tot))}</p>` : ''}
    ${c.series.length > 1 ? routeBox(c.series) : ''}
    ${splitsHtml(c.splits.map(s => [s.sec, s.gain]), c.part)}${elevHtml(c.series)}
    ${c.dist < 50 ? '<p class="small mute">Es wurde kaum Strecke aufgezeichnet. War das GPS an und hattest du freie Sicht zum Himmel?</p>' : ''}
    <button class="btn" style="--c:var(--teal)" id="runSave">${ic('check')}Speichern</button>
    <button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="runDrop">${ic('trash-2')}Verwerfen</button>`, {lock: true});
  $('#runSave').onclick = () => {
    const w = {id: uid(), kind: 'lauf', gps: true, d: st.start, km: +(c.dist / 1000).toFixed(2), min: +(sec / 60).toFixed(1), sec: Math.round(sec), tot: Math.round(tot), gain: Math.round(c.gain), loss: Math.round(c.loss), ek: Math.round(c.kcal), sp: c.splits.map(s => [Math.round(s.sec), Math.round(s.gain)]), r: downsample(c.series)};
    const prs = runPRs(w);
    D.workouts.push(w); sortBy('workouts'); RunGPS.clear(); U.runSummaryShown = false;
    hcPush([hcWorkout(w)]); closeSheet(); U.tab = 'train'; U.sub = 'lauf'; commit(); confetti();
    toast(prs.length ? `${'Neuer Rekord'}: ${prs.join(', ')}` : `${fmt(w.km, 2)} km gespeichert, ${fmt(w.ek, 0)} kcal verbrannt`);
  };
  $('#runDrop').onclick = () => confirmSheet('Lauf verwerfen? Die Aufzeichnung wird gelöscht.', 'Verwerfen', () => { RunGPS.clear(); U.runSummaryShown = false; render(); });
}

/* Neue Bestzeiten eines Laufs gegenüber allen bisherigen */
function runPRs(w) {
  const old = runsAll(), out = [];
  for (const [m, l] of BEST) {
    const t = bestDist(w.r, m); if (!t) continue;
    const prev = old.map(r => bestDist(r.r, m)).filter(Boolean);
    if (prev.length && t < Math.min(...prev) - .5) out.push(`${l} ${durStr(t)}`);
  }
  if (old.length && w.km > Math.max(...old.map(r => r.km || 0)) + .05) out.push(fmtN('längster Lauf {n}', `${fmt(w.km, 2)} km`));
  return out;
}
/* GPX-Datei, z. B. für Strava oder Komoot. Zeiten ohne Pausen ab dem Start. */
function runGPX(w) {
  const pts = (w.r || []).filter(p => p[2] != null), x = v => String(v).replace(/[<&"]/g, '');
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="OpenReta" xmlns="http://www.topografix.com/GPX/1/1">
<trk><name>${x((w.tread ? 'Laufband' : 'Lauf') + ' ' + fdate(w.d))}</name><type>running</type><trkseg>
${pts.map(p => `<trkpt lat="${p[2]}" lon="${p[3]}">${p[4] != null ? `<ele>${p[4]}</ele>` : ''}<time>${new Date(w.d + p[0] * 1000).toISOString()}</time></trkpt>`).join('\n')}
</trkseg></trk></gpx>`;
}

/* Gespeicherter GPS-Lauf */
function runDetail(w) {
  const r = w.r || [], sp = w.sp || [], fast = sp.length ? Math.min(...sp.map(s => s[0])) : null, b5 = best5k(r);
  sheet(`<h2 class="sh">${w.tread ? 'Laufband' : 'Lauf'}</h2><p class="mute" style="margin-top:-6px">${fdate(w.d)}, ${ftime(w.d)}</p>
    ${runStatsHtml([['Distanz', `${fmt(w.km, 2)} km`], ['Zeit', durStr(w.sec || w.min * 60)], ['Ø Tempo', w.km ? paceStr((w.sec || w.min * 60) / w.km) + ' /km' : '–'], ['Kalorien', `${fmt(burned(w), 0)} kcal`, 'var(--ora)'], ['Höhenmeter', `↑ ${fmt(w.gain || 0, 0)} m  ↓ ${fmt(w.loss || 0, 0)} m`], ['Schnellster km', fast ? paceStr(fast) : '–']])}
    ${BEST.some(([m]) => bestDist(r, m)) ? `<div class="chips" style="margin-top:10px">${BEST.map(([m, l]) => { const t = bestDist(r, m); return t ? chip(`${l}: ${durStr(t)}`, 'trophy', 'var(--carb)') : ''; }).join('')}</div><p class="small mute" style="margin:4px 0 0">Schnellste Abschnitte in diesem Lauf.</p>` : ''}
    ${w.tot && w.sec && w.tot - w.sec > 30 ? `<p class="small mute" style="margin:8px 0 0">${fmtN('Gesamtzeit mit Pausen: {n}', durStr(w.tot))}</p>` : ''}
    ${r.length > 1 ? routeBox(r) : ''}
    ${splitsHtml(sp)}${elevHtml(r)}
    <label class="f" for="f_rkcal">${ic('flame', 'var(--ora)')} Verbrannt<span class="row" style="gap:6px"><input id="f_rkcal" type="text" inputmode="numeric" value="${w.kcal ?? ''}" placeholder="${burned({...w, kcal: undefined})}"><span class="small mute">kcal</span></span></label>
    <p class="small mute" style="margin-top:-4px">Leer lassen für die Schätzung aus Strecke, Tempo, Höhenmetern und deinem Gewicht, oder den Wert deiner Uhr eintragen.</p>
    <button class="btn" data-close>Fertig</button>
    ${r.length > 1 ? `<button class="btn ghost" style="--c:var(--ind);margin-top:10px" id="runGpx">${ic('download')}Als GPX exportieren</button>` : ''}
    <button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="runDel">${ic('trash-2')}Löschen</button>`);
  $('#f_rkcal').addEventListener('change', () => { const v = num($('#f_rkcal').value); w.kcal = v == null ? undefined : Math.round(v); hcPush([hcWorkout(w)]); save(); render(); });
  const gx = $('#runGpx'); if (gx) gx.onclick = () => Native.save(`OpenReta-Lauf-${new Date(w.d).toISOString().slice(0, 10)}.gpx`, 'application/gpx+xml', runGPX(w));
  $('#runDel').onclick = () => confirmSheet('Lauf wirklich löschen?', 'Löschen', () => { D.workouts = D.workouts.filter(x => x !== w); hcDel('run', w.id); commit(); });
}

/* Laufbereich */
function runRecords(runs) {
  if (!runs.length) return '';
  const longest = runs.reduce((a, r) => (r.km || 0) > (a.km || 0) ? r : a, runs[0]);
  const splits = runs.flatMap(r => (r.sp || []).map(s => ({s: s[0], r})));
  const fastKm = splits.length ? splits.reduce((a, x) => x.s < a.s ? x : a) : null;
  const bests = BEST.map(([m, l]) => { const xs = runs.map(r => ({t: bestDist(r.r, m), r})).filter(x => x.t); return xs.length ? ['trophy', fmtN('Schnellste {n}', l), durStr(xs.reduce((a, x) => x.t < a.t ? x : a).t), xs.reduce((a, x) => x.t < a.t ? x : a).r] : null; }).filter(Boolean);
  const avgs = runs.filter(r => r.km >= 3).map(r => ({p: (r.sec || r.min * 60) / r.km, r}));
  const avg = avgs.length ? avgs.reduce((a, x) => x.p < a.p ? x : a) : null;
  const climb = runs.reduce((a, r) => (r.gain || 0) > (a.gain || 0) ? r : a, runs[0]);
  const rows = [
    ['ruler', 'Längster Lauf', longest.km ? `${fmt(longest.km, 2)} km` : null, longest],
    ['zap', 'Schnellster Kilometer', fastKm ? `${paceStr(fastKm.s)} min` : null, fastKm?.r],
    ...bests,
    ['gauge', 'Bestes Ø Tempo ab 3 km', avg ? `${paceStr(avg.p)} /km` : null, avg?.r],
    ['mountain', 'Meiste Höhenmeter', climb.gain ? `${fmt(climb.gain, 0)} m` : null, climb]
  ].filter(x => x[2]);
  if (!rows.length) return '';
  return `<section class="card">${head('Deine Rekorde', 'trophy', 'var(--carb)')}${rows.map(x => `<div class="item" data-run="${x[3].id}" role="button" tabindex="0">${tile(x[0], 'var(--carb)')}<div style="flex:1"><b>${x[1]}</b><div class="small mute">${fdate(x[3].d)}</div></div><b class="num">${x[2]}</b></div>`).join('')}</section>`;
}
function runWeeks() {
  const wk = weekStart(Date.now()), weeks = Array.from({length: 8}, (_, i) => { const s = wk - (7 - i) * 7 * DAY; return {s, km: D.workouts.filter(w => w.kind === 'lauf' && w.d >= s && w.d < s + 7 * DAY).reduce((a, w) => a + (w.km || 0), 0)}; });
  const max = Math.max(...weeks.map(w => w.km), 1);
  return `<div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;align-items:end;height:84px;margin-top:12px">${weeks.map((w, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end"><span class="small num" style="font-size:10px;font-weight:900;color:var(--mute)">${w.km ? fmt(toU(w.km, 'km'), w.km < 10 ? 1 : 0) : ''}</span><div style="width:100%;max-width:24px;border-radius:7px;background:${i === 7 ? 'var(--teal)' : 'color-mix(in srgb,var(--teal) 45%,transparent)'};height:${Math.max(w.km / max * 52, w.km ? 5 : 2)}px"></div><span class="small mute" style="font-size:10px">${i === 7 ? 'jetzt' : 'KW' + kw(w.s)}</span></div>`).join('')}</div>`;
}
const kw = ts => { const d = new Date(ts); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7); const w1 = new Date(d.getFullYear(), 0, 4); return 1 + Math.round(((d - w1) / DAY - 3 + (w1.getDay() + 6) % 7) / 7); };

/* ---------- Übersichten, Ziele, Verlauf und Entwicklung ---------- */
const runsAll = () => D.workouts.filter(w => w.kind === 'lauf');
const runSec = r => r.sec || (r.min || 0) * 60;
const monthStart = ts => { const d = new Date(ts); return new Date(d.getFullYear(), d.getMonth(), 1).getTime(); };
const yearStart = ts => new Date(new Date(ts).getFullYear(), 0, 1).getTime();
const addMonths = (ts, n) => { const d = new Date(ts); return new Date(d.getFullYear(), d.getMonth() + n, 1).getTime(); };
function runBuckets(per) {
  const now = Date.now(), runs = runsAll();
  let list;
  if (per === 'm') list = Array.from({length: 12}, (_, i) => { const s = addMonths(monthStart(now), i - 11); return {s, e: addMonths(s, 1), l: new Date(s).toLocaleDateString(LOC, {month: 'narrow'})}; });
  else if (per === 'y') { const y0 = runs.length ? new Date(runs[0].d).getFullYear() : new Date().getFullYear(), y1 = new Date().getFullYear(); list = []; for (let y = Math.max(y0, y1 - 5); y <= y1; y++) list.push({s: new Date(y, 0, 1).getTime(), e: new Date(y + 1, 0, 1).getTime(), l: String(y).slice(2)}); }
  else { const wk = weekStart(now); list = Array.from({length: 8}, (_, i) => { const s = wk - (7 - i) * 7 * DAY; return {s, e: s + 7 * DAY, l: fmtN('KW {n}', kw(s))}; }); }
  return list.map(b => { const rs = runs.filter(r => r.d >= b.s && r.d < b.e); return {...b, n: rs.length, km: sum(rs, 'km'), sec: rs.reduce((a, r) => a + runSec(r), 0), gain: sum(rs, 'gain'), kcal: rs.reduce((a, r) => a + burned(r), 0)}; });
}
function runOverview() {
  const per = U.runPer || 'w', bs = runBuckets(per), cur = bs[bs.length - 1], max = Math.max(...bs.map(b => b.km), 1);
  const title = {w: 'Diese Woche', m: 'Dieser Monat', y: 'Dieses Jahr'}[per];
  const tiles = [[fmt(toU(cur.km, 'km'), 1), uName('km')], [String(cur.n), 'Läufe'], [durStr(cur.sec), 'Zeit'], [cur.km > .2 ? paceStr(cur.sec / toU(cur.km, 'km')) : '–:–', 'Ø /' + uName('km')]];
  return `<section class="card">${head('Übersicht', 'chart-column', 'var(--ind)')}
    <div class="seg" id="runPer" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:10px">${[['w', 'Woche'], ['m', 'Monat'], ['y', 'Jahr']].map(([k, l]) => `<button data-runper="${k}" aria-pressed="${k === per}">${l}</button>`).join('')}</div>
    <div class="small mute" style="font-weight:900;margin-bottom:6px">${title}</div>
    <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px">${tiles.map(t => `<div style="background:var(--soft);border-radius:12px;padding:8px 4px;text-align:center"><b class="num" style="font-size:18px">${t[0]}</b><div class="small mute">${t[1]}</div></div>`).join('')}</div>
    <div class="small mute" style="margin-top:6px">${fmtN('{n} Höhenmeter', fmt(cur.gain, 0))}, ${fmtN('{n} kcal', fmt(cur.kcal, 0))}</div>
    <div style="display:grid;grid-template-columns:repeat(${bs.length},minmax(0,1fr));gap:5px;align-items:end;height:96px;margin-top:12px">${bs.map((b, i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end"><span class="small num" style="font-size:10px;font-weight:800">${b.km ? fmt(toU(b.km, 'km'), b.km < 10 ? 1 : 0) : ''}</span><div style="width:100%;max-width:26px;border-radius:7px 7px 3px 3px;background:${i === bs.length - 1 ? 'var(--teal)' : 'color-mix(in srgb,var(--teal) 40%,transparent)'};height:${Math.max(b.km / max * 64, b.km ? 4 : 2)}px;transition:height .4s"></div><span class="small mute" style="font-size:10px;white-space:nowrap">${b.l}</span></div>`).join('')}</div>
  </section>`;
}
function runGoals() {
  const s = D.settings, g = [['w', 'Woche', s.goalKmW, weekStart(Date.now())], ['m', 'Monat', s.goalKmM, monthStart(Date.now())], ['y', 'Jahr', s.goalKmY, yearStart(Date.now())]].filter(x => x[2] > 0);
  const runs = runsAll();
  const rows = g.map(([k, l, goal, from]) => { const km = sum(runs.filter(r => r.d >= from), 'km'), p = Math.min(km / goal, 1); return `<div style="margin:10px 0"><div class="row between"><b>${l}</b><span class="num small"><b>${fmt(toU(km, 'km'), 1)}</b> <span data-nounit>${fmtN('von {n}', fmt(toU(goal, 'km'), 0))} ${uName('km')}</span>${p >= 1 ? ` ${ic('circle-check', 'var(--teal)')}` : ''}</span></div>${bar(p, p >= 1 ? 'var(--teal)' : 'var(--ind)')}</div>`; }).join('');
  return `<section class="card">${head('Laufziele', 'target', 'var(--teal)', `<button class="chip preset" style="--c:var(--teal)" id="runGoalsEdit">${ic('pencil')}${g.length ? 'Ändern' : 'Festlegen'}</button>`)}
    ${rows || '<p class="small mute" style="margin:0">Leg eigene Ziele in Kilometern fest, z. B. 15 km pro Woche oder 500 km im Jahr. Die App zeigt dir, wie weit du bist.</p>'}</section>`;
}
function runGoalsSheet() {
  const s = D.settings;
  formSheet({title: 'Laufziele', col: 'var(--teal)', top: '<p class="small mute" style="margin-top:-6px">In Kilometern. Leer oder 0 heißt: kein Ziel.</p>',
    fields: [{id: 'gw', l: 'Pro Woche', u: 'km', v: s.goalKmW || ''}, {id: 'gm', l: 'Pro Monat', u: 'km', v: s.goalKmM || ''}, {id: 'gy', l: 'Pro Jahr', u: 'km', v: s.goalKmY || ''}],
    onSave: x => { s.goalKmW = Math.max(+x.gw || 0, 0); s.goalKmM = Math.max(+x.gm || 0, 0); s.goalKmY = Math.max(+x.gy || 0, 0); toast('Ziele gespeichert'); }});
}
function runProgress() {
  const runs = runsAll().filter(r => r.km >= 1 && runSec(r) > 0).slice(-30);
  if (runs.length < 3) return '';
  const pts = runs.map(r => [r.d, runSec(r) / r.km / 60]);
  const recent = runs.slice(-5), before = runs.slice(-10, -5);
  const avg = rs => rs.reduce((a, r) => a + runSec(r), 0) / Math.max(sum(rs, 'km'), .1);
  let trend = '';
  if (before.length >= 3) { const d = avg(before) - avg(recent); trend = Math.abs(d) < 3 ? 'Dein Tempo ist in den letzten Läufen gleich geblieben.' : d > 0 ? fmtN('Deine letzten 5 Läufe waren im Schnitt {n} Sekunden pro Kilometer schneller als die 5 davor.', Math.round(d)) : fmtN('Deine letzten 5 Läufe waren im Schnitt {n} Sekunden pro Kilometer langsamer als die 5 davor. Das ist normal, z. B. bei lockeren Läufen.', Math.round(-d)); }
  const long = runs.map(r => [r.d, r.km]);
  return `<section class="card">${head('Deine Entwicklung', 'trending-up', 'var(--ind)')}
    <div class="small mute" style="font-weight:900">Ø Tempo pro Lauf (min/km, weiter unten ist schneller)</div>
    <div style="color:var(--ink)">${lineChart(pts, '#6166f5', {h: 110})}</div>
    <div class="small mute" style="font-weight:900;margin-top:10px">Distanz pro Lauf (km)</div>
    <div style="color:var(--ink)">${lineChart(long, '#16a896', {h: 90})}</div>
    ${trend ? `<p class="small" style="margin:8px 0 0">${trend}</p>` : ''}</section>`;
}
function runHistorySheet() {
  const runs = runsAll().slice().reverse(), groups = [];
  for (const r of runs) { const k = monthStart(r.d); let g = groups[groups.length - 1]; if (!g || g.k !== k) groups.push(g = {k, rs: []}); g.rs.push(r); }
  sheet(`<h2 class="sh">Alle Läufe</h2><p class="mute" style="margin-top:-6px">${fmtN('{n} Läufe', runs.length)}, ${fmt(sum(runs, 'km'), 1)} km</p>
    ${groups.map(g => `<div class="section-title row between"><span>${new Date(g.k).toLocaleDateString(LOC, {month: 'long', year: 'numeric'})}</span><span class="small mute">${fmt(sum(g.rs, 'km'), 1)} km</span></div>${g.rs.map(runItem).join('')}`).join('')}
    <button class="btn" data-close>Fertig</button>`);
}
const runItem = r => `<div class="item" data-run="${r.id}" role="button" tabindex="0">${r.r && r.r.length > 1 ? routeSVG(r.r, 44, true) : tile(r.tread ? 'move-up-right' : 'footprints', 'var(--teal)')}<div style="flex:1;min-width:0"><b>${fdate(r.d)}</b><div class="small mute">${durStr(runSec(r))}${r.km ? `, ${paceStr(runSec(r) / r.km)} /km` : ''}${r.gain ? `, ↑ ${fmt(r.gain, 0)} m` : ''}${r.tread ? ', Laufband' : ''}, ${fmt(burned(r), 0)} kcal</div></div><b class="num">${fmt(r.km || 0, 2)} km</b></div>`;
