/* Nur Geräte mit Steckgewicht oder Kabelzug. m: Muskelanteil je Satz (1 = Hauptmuskel, 0,5 = mittrainiert) */
const MUSCLES = [['brust', 'Brust'], ['ruecken', 'Rücken'], ['schulter', 'Schultern'], ['quad', 'Oberschenkel vorne'], ['ham', 'Oberschenkel hinten'], ['po', 'Po'], ['bizeps', 'Bizeps'], ['trizeps', 'Trizeps'], ['waden', 'Waden'], ['bauch', 'Bauch']];
const MM = {
  legpress: {quad: 1, po: .5}, legext: {quad: 1}, legcurl: {ham: 1}, lyingcurl: {ham: 1}, glute: {po: 1, ham: .5}, abductor: {po: .5}, adductor: {quad: .5}, calf: {waden: 1},
  chestpress: {brust: 1, trizeps: .5, schulter: .5}, inclinepress: {brust: 1, schulter: .5, trizeps: .5}, fly: {brust: 1},
  latpull: {ruecken: 1, bizeps: .5}, closelat: {ruecken: 1, bizeps: .5}, seatedrow: {ruecken: 1, bizeps: .5, schulter: .5}, cablerow: {ruecken: 1, bizeps: .5},
  shoulderpress: {schulter: 1, trizeps: .5}, lateral: {schulter: 1}, revfly: {schulter: 1, ruecken: .5}, facepull: {schulter: 1, ruecken: .5},
  bicepsmachine: {bizeps: 1}, cablecurl: {bizeps: 1}, pushdown: {trizeps: 1}, dipmachine: {trizeps: 1, brust: .5}, abmachine: {bauch: 1}, backext: {ruecken: .5, po: .5},
  smithsquat: {quad: 1, po: .5}, hack: {quad: 1, po: .5}, lunges: {quad: 1, po: .5}, rdl: {ham: 1, po: .5, ruecken: .5},
  dbbench: {brust: 1, trizeps: .5, schulter: .5}, cablefly: {brust: 1}, dbpress: {schulter: 1, trizeps: .5}, cablelateral: {schulter: 1},
  dbrow: {ruecken: 1, bizeps: .5}, dbcurl: {bizeps: 1}, overheadtri: {trizeps: 1}, cablecrunch: {bauch: 1}, hyperext: {ruecken: .5, po: .5}, legraise: {bauch: 1},
  bbsquat: {quad: 1, po: 1}, bbbench: {brust: 1, trizeps: .5, schulter: .5}, deadlift: {po: 1, ham: .5, ruecken: .5, quad: .5}, bbrow: {ruecken: 1, bizeps: .5, schulter: .5},
  ohp: {schulter: 1, trizeps: .5}, pullup: {ruecken: 1, bizeps: .5}, dips: {trizeps: 1, brust: .5, schulter: .5}, bbcurl: {bizeps: 1},
  dblateral: {schulter: 1}, dbfly: {brust: 1}, dbtri: {trizeps: 1}, dbcalf: {waden: 1}, dbrevfly: {schulter: 1, ruecken: .5}, goblet: {quad: 1, po: .5}, bbhip: {po: 1, ham: .5}, bbskull: {trizeps: 1}, crunch: {bauch: 1}, bbincline: {brust: 1, schulter: .5, trizeps: .5}
};
/* Freie Gewichte, Bank und Multipresse: fallen bei „Nur Geräte“ weg */
const FREE = ['smithsquat', 'lunges', 'rdl', 'dbbench', 'dbpress', 'dbrow', 'dbcurl', 'hyperext', 'legraise', 'pullup', 'dips'];
/* Langhantel-Klassiker: nur bei Ausrüstung „Alles inkl. Langhantel“ */
const BAR = ['bbsquat', 'bbbench', 'deadlift', 'bbrow', 'ohp', 'bbcurl', 'bbhip', 'bbskull', 'bbincline'];
/* Darf die Übung in den Plan? Ausrüstung und Geräte, die das eigene Studio nicht hat */
/* Ausrüstung frei kombinierbar: m = Geräte und Kabelzug, d = Kurzhanteln, b = Langhantel. Körpergewicht (Klimmzug, Dips, Rückenstrecker, Beinheben) mit Hanteln oder Langhantel. */
const DB = ['lunges', 'rdl', 'dbbench', 'dbpress', 'dbrow', 'dbcurl', 'dblateral', 'dbfly', 'dbtri', 'dbcalf', 'dbrevfly', 'goblet'], BW = ['pullup', 'dips', 'hyperext', 'legraise', 'crunch'];
const eqs = () => Array.isArray(D.train.eq) && D.train.eq.length ? D.train.eq : ({1: ['m'], 2: ['m', 'd', 'b']}[D.train.equip] || ['m', 'd']);
const eqOf = id => BAR.includes(id) ? 'b' : DB.includes(id) ? 'd' : BW.includes(id) ? 'w' : 'm';
const eqOk = id => { const c = eqOf(id), e = eqs(); return c === 'w' ? e.includes('d') || e.includes('b') : e.includes(c); };
const avail = id => !!DATA.ex[id] && eqOk(id) && !(D.train.noEq || []).includes(id);
const TEMPLATES = {
  'Ganzkörper A': ['legpress', 'chestpress', 'latpull', 'legcurl', 'shoulderpress', 'pushdown', 'bicepsmachine', 'calf', 'abmachine', 'lateral', 'glute', 'revfly', 'smithsquat', 'dbbench', 'rdl', 'dbcurl'],
  'Ganzkörper B': ['seatedrow', 'inclinepress', 'legpress', 'legext', 'lyingcurl', 'lateral', 'revfly', 'cablecurl', 'dipmachine', 'glute', 'abmachine', 'calf', 'dbrow', 'dbpress', 'lunges', 'cablefly'],
  'Ganzkörper C': ['closelat', 'legpress', 'fly', 'legcurl', 'shoulderpress', 'cablerow', 'pushdown', 'bicepsmachine', 'calf', 'backext', 'glute', 'abmachine', 'lateral', 'rdl', 'dbbench', 'hack', 'cablelateral'],
  'Oberkörper A': ['chestpress', 'latpull', 'shoulderpress', 'seatedrow', 'fly', 'lateral', 'pushdown', 'bicepsmachine', 'revfly', 'dbbench', 'dbrow', 'dbpress', 'dbcurl'],
  'Unterkörper A': ['legpress', 'legcurl', 'legext', 'glute', 'calf', 'abductor', 'abmachine', 'backext', 'smithsquat', 'rdl', 'lunges', 'legraise'],
  'Oberkörper B': ['inclinepress', 'closelat', 'cablerow', 'dipmachine', 'revfly', 'lateral', 'cablecurl', 'fly', 'dbpress', 'cablefly', 'overheadtri'],
  'Unterkörper B': ['legpress', 'lyingcurl', 'legext', 'glute', 'adductor', 'calf', 'abmachine', 'backext', 'hack', 'rdl', 'lunges', 'cablecrunch'],
  'Push': ['chestpress', 'shoulderpress', 'inclinepress', 'fly', 'lateral', 'pushdown', 'dipmachine', 'dbbench', 'dbpress', 'cablefly', 'cablelateral', 'overheadtri'],
  'Pull': ['latpull', 'seatedrow', 'closelat', 'cablerow', 'revfly', 'bicepsmachine', 'cablecurl', 'backext', 'dbrow', 'dbcurl', 'hyperext'],
  'Beine': ['legpress', 'legcurl', 'legext', 'lyingcurl', 'glute', 'calf', 'abmachine', 'smithsquat', 'rdl', 'lunges', 'hack']
};
/* Langhantel und Körpergewicht in die Vorlagen mischen. Nur Objekt-Schlüssel, damit die Übersetzung sie nicht verändert. */
const BAR_ADD = {'Ganzkörper A': ['bbsquat', 'bbbench', 'bbrow'], 'Ganzkörper B': ['deadlift', 'ohp', 'pullup', 'bbincline'], 'Ganzkörper C': ['bbsquat', 'bbbench', 'pullup', 'dips'], 'Oberkörper A': ['bbbench', 'bbrow', 'ohp', 'pullup', 'bbcurl', 'bbincline'], 'Unterkörper A': ['bbsquat', 'deadlift'], 'Oberkörper B': ['bbincline', 'pullup', 'dips', 'ohp', 'bbrow'], 'Unterkörper B': ['deadlift', 'bbsquat'], Push: ['bbbench', 'bbincline', 'ohp', 'dips'], Pull: ['pullup', 'bbrow', 'bbcurl'], Beine: ['bbsquat', 'deadlift']};
for (const t in BAR_ADD) TEMPLATES[t].push(...BAR_ADD[t]);
/* Freie Gewichte für Isolationsübungen, damit auch reines Hantel- oder Langhantel-Training alle Muskeln trifft */
const FREE_ADD = {'Ganzkörper A': ['goblet', 'dblateral', 'dbtri', 'dbcalf', 'crunch', 'bbhip'], 'Ganzkörper B': ['dbfly', 'dbrevfly', 'dbcalf', 'crunch', 'bbskull', 'goblet'], 'Ganzkörper C': ['dblateral', 'dbtri', 'bbhip', 'crunch', 'dbcalf'], 'Oberkörper A': ['dbfly', 'dblateral', 'dbtri', 'dbrevfly', 'bbskull'], 'Unterkörper A': ['goblet', 'bbhip', 'dbcalf', 'crunch'], 'Oberkörper B': ['dblateral', 'dbrevfly', 'dbtri', 'dbfly', 'bbskull'], 'Unterkörper B': ['bbhip', 'goblet', 'dbcalf', 'crunch'], Push: ['dbfly', 'dblateral', 'dbtri', 'bbskull'], Pull: ['dbrevfly'], Beine: ['goblet', 'bbhip', 'dbcalf', 'crunch']};
for (const t in FREE_ADD) TEMPLATES[t].push(...FREE_ADD[t]);
Object.assign(TEMPLATES, {'Push 2': TEMPLATES.Push, 'Pull 2': TEMPLATES.Pull, 'Beine 2': TEMPLATES.Beine});
const TK = Object.keys(TEMPLATES);
const FOCUS = {'Ganzkörper A': 'Beine, Brust, Rücken', 'Ganzkörper B': 'Rücken, Brust, Beine', 'Ganzkörper C': 'Rücken, Beine, Brust', 'Oberkörper A': 'Brust, Rücken, Schultern', 'Unterkörper A': 'Beine, Po, Bauch', 'Oberkörper B': 'Brust, Rücken, Arme', 'Unterkörper B': 'Beine, Po, Rücken', 'Push': 'Brust, Schultern, Trizeps', 'Pull': 'Rücken, Bizeps', 'Beine': 'Beine, Po, Waden'};
Object.assign(FOCUS, {'Push 2': FOCUS.Push, 'Pull 2': FOCUS.Pull, 'Beine 2': FOCUS.Beine});
/* Angezeigte Namen der Trainingstage (werden übersetzt), Schlüssel bleiben deutsch */
const TTL = {'Ganzkörper A': 'Ganzkörper A', 'Ganzkörper B': 'Ganzkörper B', 'Ganzkörper C': 'Ganzkörper C', 'Oberkörper A': 'Oberkörper A', 'Unterkörper A': 'Unterkörper A', 'Oberkörper B': 'Oberkörper B', 'Unterkörper B': 'Unterkörper B', Push: 'Push', Pull: 'Pull', Beine: 'Beine', 'Push 2': 'Push 2', 'Pull 2': 'Pull 2', 'Beine 2': 'Beine 2'};
const SPLIT = {2: [0, 1], 3: [0, 1, 2], 4: [3, 4, 5, 6], 5: [7, 8, 9, 3, 4], 6: [7, 8, 9, 10, 11, 12]};
const WARMUP = 7;
/* Minuten pro Satz inklusive Pause: große Übungen 2 min Pause, kleine 75 s */
const setTime = id => DATA.ex[id].co ? 3 : 2.25;
/* Plan nach Bedarf: Runde für Runde bekommt jedes Training das Gerät, das die größte noch offene
   Lücke im Wochenvolumen am zeitsparendsten füllt, bis die Zeit pro Training aufgebraucht ist. */
let planCache = {};
/* Eigene Anpassungen pro Trainingstag (Übungen, Sätze), dauerhaft gespeichert */
const modKey = (custom, i) => custom ? `c:${MUSCLES.map(m => m[0]).filter(k => D.train.pick.includes(k)).join('+')}:${D.train.cdur}` : `w${Math.min(Math.max(D.train.days, 2), 6)}:${i}`;
function applyMod(day, key) {
  const m = D.train.mods?.[key]; if (!day || !Array.isArray(m)) return day;
  const ex = m.filter(e => avail(e.id)).map(e => ({id: e.id, sets: Math.max(1, Math.min(10, e.sets | 0 || 3))})); if (!ex.length) return day;
  const n0 = day.ex.reduce((n, e) => n + e.sets, 0) || 1, n1 = ex.reduce((n, e) => n + e.sets, 0);
  return {...day, ex, mod: key, min: Math.round(WARMUP + (day.min - WARMUP) * n1 / n0)};
}
const plan = () => planBase().map((d, i) => applyMod(d, modKey(false, i)));
const customPlan = () => applyMod(customBase(), modKey(true));
function planBase() {
  const key = `${D.train.dur}-${D.train.days}-${D.train.level}-${eqs().join('')}-${JSON.stringify(D.train.swaps || {})}-${(D.train.noEq || []).join()}`;
  if (planCache[key]) return planCache[key];
  const titles = SPLIT[Math.min(Math.max(D.train.days, 2), 6)].map(i => TK[i]), budget = D.train.dur - WARMUP, adv = D.train.level === 1;
  const base = D.train.dur <= 30 ? 2 : 3;
  const need = Object.fromEntries(MUSCLES.map(m => [m[0], target(m[0])[0] + 1]));
  const days = titles.map(k => ({k, t: TTL[k], f: FOCUS[k], ex: [], used: 0, open: true}));
  let progress = true;
  while (progress) {
    progress = false;
    for (const day of days) {
      if (!day.open) continue;
      let best = null, bestScore = 0;
      for (const id of TEMPLATES[day.k]) {
        if (day.ex.some(e => e.id === id)) continue;
        if (!avail(id)) continue;
        if (day.ex.some(e => JSON.stringify(Object.keys(MM[e.id]).sort()) === JSON.stringify(Object.keys(MM[id]).sort()) && DATA.ex[e.id].co === DATA.ex[id].co)) continue;
        const sets = DATA.ex[id].co && adv && D.train.dur >= 90 ? 4 : base;
        const cost = sets * setTime(id);
        if (day.used + cost > budget + 1) continue;
        const gain = Object.entries(MM[id] || {}).reduce((g, [m, f]) => g + Math.min(Math.max(need[m], 0), sets * f), 0);
        const hit = new Set(day.ex.flatMap(e => Object.entries(MM[e.id]).filter(([, f]) => f >= 1).map(([m]) => m)));
        const fresh = Object.entries(MM[id] || {}).some(([m, f]) => f >= 1 && !hit.has(m) && !SMALL.includes(m));
        const score = gain / cost + (DATA.ex[id].co ? .05 : 0) + (fresh ? .3 : 0) + (BAR.includes(id) ? .12 : 0);
        if (score > bestScore) { best = {id, sets, cost}; bestScore = score; }
      }
      if (!best) { day.open = false; continue; }
      day.ex.push({id: best.id, sets: best.sets}); day.used += best.cost;
      for (const [m, f] of Object.entries(MM[best.id] || {})) need[m] -= best.sets * f;
      progress = true;
    }
  }
  for (const day of days) {
    day.ex.sort((x, y) => (DATA.ex[y.id].co - DATA.ex[x.id].co));
    day.min = Math.round(day.used + WARMUP);
  }
  for (const day of days) day.ex = day.ex.map(e => { const r = D.train.swaps?.[e.id]; return r && MM[r] && !day.ex.some(x => x.id === r) && avail(r) ? {...e, id: r} : e; });
  return (planCache[key] = days);
}
function weeklyVolume() {
  const v = Object.fromEntries(MUSCLES.map(m => [m[0], 0]));
  for (const day of plan()) for (const e of day.ex) for (const [m, f] of Object.entries(MM[e.id] || {})) v[m] += e.sets * f;
  return v;
}
const SMALL = ['bizeps', 'trizeps', 'waden', 'bauch'];
/* Zielbereich je Muskel: große Gruppen 10 bis 20 Sätze, kleine (bekommen viel indirekt mit) 6 bis 14 */
const target = m => SMALL.includes(m) ? (D.train.level ? [8, 14] : [6, 12]) : (D.train.level ? [12, 20] : [10, 16]);

/* ---------- Eigene Auswahl: ein Training für die angetippten Muskeln ---------- */
const PRESETS = [['Rücken + Bizeps', ['ruecken', 'bizeps']], ['Brust + Schultern + Trizeps', ['brust', 'schulter', 'trizeps']], ['Beine + Po', ['quad', 'ham', 'po', 'waden']], ['Arme', ['bizeps', 'trizeps']], ['Oberkörper', ['brust', 'ruecken', 'schulter', 'bizeps', 'trizeps']], ['Ganzkörper', ['brust', 'ruecken', 'quad', 'ham', 'schulter']]];
/* Pro Einheit wirken bei einem Muskel etwa 6 bis 10 harte Sätze, darüber bringt dieselbe Einheit kaum mehr */
const sessTarget = m => SMALL.includes(m) ? (D.train.level ? [4, 8] : [3, 6]) : (D.train.level ? [6, 10] : [5, 8]);
const mName = k => MUSCLES.find(m => m[0] === k)[1];
let customCache = {};
function customBase() {
  const pick = MUSCLES.map(m => m[0]).filter(k => D.train.pick.includes(k));
  const key = `${pick}-${D.train.cdur}-${D.train.level}-${eqs().join('')}-${(D.train.noEq || []).join()}`;
  if (customCache[key]) return customCache[key];
  const budget = D.train.cdur - WARMUP, adv = D.train.level === 1, base = D.train.cdur <= 30 ? 2 : 3;
  const need = Object.fromEntries(pick.map(m => [m, sessTarget(m)[1]]));
  const cands = Object.keys(MM).filter(id => avail(id) && Object.entries(MM[id]).some(([m, f]) => f >= 1 && pick.includes(m)));
  const ex = []; let used = 0;
  const pattern = id => JSON.stringify(Object.keys(MM[id]).sort()) + DATA.ex[id].co;
  while (true) {
    let best = null, bestScore = 0;
    const hit = new Set(ex.flatMap(e => Object.entries(MM[e.id]).filter(([, f]) => f >= 1).map(([m]) => m)));
    for (const id of cands) {
      if (ex.some(e => e.id === id)) continue;
      const sets = DATA.ex[id].co && adv && D.train.cdur >= 90 ? 4 : base;
      const cost = sets * setTime(id);
      if (used + cost > budget + 1) continue;
      const gain = Object.entries(MM[id]).reduce((g, [m, f]) => g + (m in need ? Math.min(Math.max(need[m], 0), sets * f) : 0), 0);
      if (gain <= 0) continue;
      /* Zuerst bekommt jeder gewählte Muskel eine eigene Übung, dann wird nach Bedarf aufgefüllt */
      const fresh = Object.entries(MM[id]).filter(([m, f]) => f >= 1 && m in need && !hit.has(m)).length;
      const same = ex.filter(e => pattern(e.id) === pattern(id)).length;
      const score = (gain / cost + (DATA.ex[id].co ? .05 : 0) + (BAR.includes(id) ? .12 : 0) + fresh * (DATA.ex[id].co ? 1.9 : 1.5)) * (same ? .6 : 1);
      if (score > bestScore) { best = {id, sets, cost}; bestScore = score; }
    }
    if (!best) break;
    ex.push({id: best.id, sets: best.sets}); used += best.cost;
    for (const [m, f] of Object.entries(MM[best.id])) if (m in need) need[m] -= best.sets * f;
  }
  const order = id => Math.min(...Object.entries(MM[id]).filter(([, f]) => f >= 1).map(([m]) => MUSCLES.findIndex(x => x[0] === m)));
  ex.sort((x, y) => (DATA.ex[y.id].co - DATA.ex[x.id].co) || (order(x.id) - order(y.id)));
  const vol = Object.fromEntries(pick.map(m => [m, 0]));
  for (const e of ex) for (const [m, f] of Object.entries(MM[e.id])) if (m in vol) vol[m] += e.sets * f;
  const title = pick.length >= 8 ? 'Ganzkörper' : pick.map(mName).join(' + ');
  return (customCache[key] = {title, pick, ex, vol, min: Math.round(used + WARMUP)});
}


/* ---------- Strichfiguren ---------- */
const L = {torso: .26, neck: .035, head: .055, ua: .14, fa: .13, th: .19, sh: .19, foot: .055, shoulder: .085, hipw: .045};
const vec = (a, l) => { const r = a * Math.PI / 180; return [Math.sin(r) * l, -Math.cos(r) * l]; };
const add = (p, v) => [p[0] + v[0], p[1] + v[1]];
const sub = (p, v) => [p[0] - v[0], p[1] - v[1]];
const mix = (a, b, t) => a + (b - a) * t;
function sideSkel(a, b, t) {
  const g = (k, fb) => mix(a[k] ?? a[fb], b[k] ?? b[fb], t);
  const T = g('T'), UA = g('UA'), FA = g('FA'), TH = g('TH'), SH = g('SH');
  const UA2 = g('UA2', 'UA'), FA2 = g('FA2', 'FA'), TH2 = g('TH2', 'TH'), SH2 = g('SH2', 'SH');
  const fd = mix(a.footdir ?? a.SH - 90, b.footdir ?? b.SH - 90, t);
  const fd2 = mix(a.footdir2 ?? a.footdir ?? (a.SH2 ?? a.SH) - 90, b.footdir2 ?? b.footdir ?? (b.SH2 ?? b.SH) - 90, t);
  const P = [mix(a.P[0], b.P[0], t), mix(a.P[1], b.P[1], t)];
  let hip;
  if (a.anchor === 'ankle') { const k = sub(P, vec(SH, L.sh)); hip = sub(k, vec(TH, L.th)); }
  else if (a.anchor === 'hand') { const e = sub(P, vec(FA, L.fa)); const s = sub(e, vec(UA, L.ua)); hip = sub(s, vec(T, L.torso)); }
  else hip = P;
  const p = {hip, SH};
  p.sh = add(hip, vec(T, L.torso)); p.head = add(p.sh, vec(T, L.neck + L.head));
  p.el = add(p.sh, vec(UA, L.ua)); p.hand = add(p.el, vec(FA, L.fa));
  p.el2 = add(p.sh, vec(UA2, L.ua)); p.hand2 = add(p.el2, vec(FA2, L.fa));
  p.kn = add(hip, vec(TH, L.th)); p.ankle = add(p.kn, vec(SH, L.sh)); p.toe = add(p.ankle, vec(fd, L.foot));
  p.kn2 = add(hip, vec(TH2, L.th)); p.ank2 = add(p.kn2, vec(SH2, L.sh)); p.toe2 = add(p.ank2, vec(fd2, L.foot));
  return p;
}
const FIG = '#6166f5', FAR = 'rgba(97,102,245,.4)', ACC = '#ec4c6a', EQ = 'rgba(128,130,150,.38)';
function drawFig(cv, id, t) {
  const f = DATA.figs[id]; if (!f) return;
  const dpr = window.devicePixelRatio || 1, w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
  const S2 = Math.min(w, h), ox = (w - S2) / 2, oy = (h - S2) / 2;
  const X = q => [ox + q[0] * S2, oy + q[1] * S2];
  c.lineCap = 'round'; c.lineJoin = 'round';
  const line = (a, b, lw, col) => { c.strokeStyle = col; c.lineWidth = lw * S2; c.beginPath(); c.moveTo(...X(a)); c.lineTo(...X(b)); c.stroke(); };
  const dot = (p, r, col) => { c.fillStyle = col; c.beginPath(); const q = X(p); c.arc(q[0], q[1], r * S2, 0, 7); c.fill(); };
  const rect = (x, y, rw, rh) => { c.fillStyle = EQ; c.fillRect(ox + x * S2, oy + y * S2, rw * S2, rh * S2); };
  const ground = () => line([.05, .92], [.95, .92], .01, 'rgba(128,130,150,.25)');
  if (f.kind === 'side') {
    const p = sideSkel(f.start, f.end, t);
    for (const pr of f.props || []) {
      if (pr[0] === 'rect') rect(pr[1], pr[2], pr[3], pr[4]);
      if (pr[0] === 'line') line(pr[1], pr[2], pr[3], EQ);
      if (pr[0] === 'cable') line(pr[1], p[pr[2]], .008, 'rgba(128,130,150,.7)');
    }
    if (!f.noGround) ground();
    line(p.hip, p.kn2, .045, FAR); line(p.kn2, p.ank2, .04, FAR); line(p.ank2, p.toe2, .035, FAR);
    line(p.sh, p.el2, .04, FAR); line(p.el2, p.hand2, .035, FAR);
    line(p.hip, p.sh, .06, FIG); dot(p.head, .055, FIG);
    line(p.hip, p.kn, .05, FIG); line(p.kn, p.ankle, .045, FIG); line(p.ankle, p.toe, .038, FIG);
    line(p.sh, p.el, .045, FIG); line(p.el, p.hand, .04, FIG);
    for (const pr of f.props || []) {
      if (pr[0] === 'weight') dot(p[pr[1]], pr[2], ACC);
      if (pr[0] === 'pad') dot(p[pr[1]], .03, ACC);
      if (pr[0] === 'plate') { const d = vec(pr[2] ?? p.SH - 90, .08); line(sub(p.ankle, d), add(p.ankle, d), .03, ACC); }
    }
  } else {
    const a = f.start, b = f.end, g = k => mix(a[k] ?? 0, b[k] ?? 0, t);
    const hipY = g('hipY'), arm = g('arm') * Math.PI / 180, depth = mix(a.depth ?? 1, b.depth ?? 1, t);
    const el = (g('arm') + g('elbow')) * Math.PI / 180, leg = g('leg') * Math.PI / 180, shin = g('shin') * Math.PI / 180;
    const thl = L.th * mix(a.thighScale ?? 1, b.thighScale ?? 1, t);
    const neckY = hipY - L.torso, hands = [], limbs = [];
    for (const s of [1, -1]) {
      const sh = [.5 + s * L.shoulder, neckY + .01];
      const e = [sh[0] + s * Math.sin(arm) * L.ua * depth, sh[1] + Math.cos(arm) * L.ua];
      const hd = [e[0] + s * Math.sin(el) * L.fa * depth, e[1] + Math.cos(el) * L.fa];
      const hp = [.5 + s * L.hipw, hipY];
      const kn = [hp[0] + s * Math.sin(leg) * thl, hp[1] + Math.cos(leg) * thl];
      const an = [kn[0] + s * Math.sin(shin) * L.sh, kn[1] + Math.cos(shin) * L.sh];
      hands.push(hd); limbs.push([sh, e, .045], [e, hd, .04], [hp, kn, .05], [kn, an, .045]);
    }
    for (const pr of f.props || []) {
      if (pr[0] === 'rect') rect(pr[1], pr[2], pr[3], pr[4]);
      if (pr[0] === 'cable') { line(pr[1], hands[0], .008, 'rgba(128,130,150,.7)'); line([1 - pr[1][0], pr[1][1]], hands[1], .008, 'rgba(128,130,150,.7)'); }
    }
    ground();
    line([.5 - L.shoulder, neckY + .01], [.5 + L.shoulder, neckY + .01], .05, FIG);
    line([.5 - L.hipw, hipY], [.5 + L.hipw, hipY], .05, FIG);
    line([.5, hipY], [.5, neckY], .07, FIG); dot([.5, neckY - L.neck - L.head], L.head, FIG);
    for (const l of limbs) line(l[0], l[1], l[2], FIG);
    if ((f.flags || []).includes('weight')) hands.forEach(hd => dot(hd, .025, ACC));
  }
}
const phase = (time, period = 2.8) => {
  const ph = (time / 1000 % period) / period;
  const tri = ph < .5 ? ph * 2 : (1 - ph) * 2;
  const s = Math.min(Math.max(tri * 1.3 - .15, 0), 1);
  return s * s * (3 - 2 * s);
};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function figLoop(time) {
  const t = reduce ? 1 : phase(time);
  document.querySelectorAll('canvas[data-fig]').forEach(cv => drawFig(cv, cv.dataset.fig, t));
  requestAnimationFrame(figLoop);
}
const figCanvas = (id, size) => `<canvas class="fig" data-fig="${esc(id)}" style="width:${size}px;height:${size}px" aria-label="Animierte Figur zeigt die Übung"></canvas>`;


/* ---------- Bausteine ---------- */
const tile = (icon, col) => `<span class="ico" style="background:${col}">${ic(icon)}</span>`;
const head = (title, icon, col, right = '') => `<div class="head">${tile(icon, col)}<h3>${title}</h3><span style="margin-left:auto">${right}</span></div>`;
const bar = (v, col) => `<div class="bar" style="--c:${col}"><i style="width:${Math.min(Math.max(v, 0), 1) * 100}%"></i></div>`;
const chip = (txt, icon, col) => `<span class="chip" style="--c:${col}">${icon ? ic(icon) : ''}${esc(txt)}</span>`;
function ring(v, col, size, stroke, inner) {
  const r = (size - stroke) / 2, cf = 2 * Math.PI * r, p = Math.min(Math.max(v, 0), 1);
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="color-mix(in srgb,${col} 18%,transparent)" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${cf * p} ${cf}"/></svg><div style="text-align:center">${inner}</div></div>`;
}
function lineChart(points, col, opts = {}) {
  const W = 320, H = opts.h || 120;
  if (points.length < 2) return '';
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  let y0 = Math.min(...ys), y1 = Math.max(...ys);
  if (opts.zero) y0 = 0;
  const pad = (y1 - y0) * .12 || 1; y0 -= opts.zero ? 0 : pad; y1 += pad;
  const X = x => (x - x0) / (x1 - x0 || 1) * W, Y = y => H - (y - y0) / (y1 - y0) * H;
  const seg = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
  const past = points.filter(p => !p[2]), fut = points.filter(p => p[2]);
  const area = seg(past) + `L${X(past[past.length - 1][0]).toFixed(1)},${H}L${X(past[0][0]).toFixed(1)},${H}Z`;
  const nowX = opts.now ? X(opts.now) : null;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:${H}px;display:block">
    <defs><linearGradient id="g${col.slice(1)}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
    <path d="${area}" fill="url(#g${col.slice(1)})"/>
    <path d="${seg(past)}" fill="none" stroke="${col}" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
    ${fut.length ? `<path d="${seg([past[past.length - 1], ...fut])}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="6 6" vector-effect="non-scaling-stroke"/>` : ''}
    ${nowX !== null ? `<line x1="${nowX}" x2="${nowX}" y1="0" y2="${H}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>` : ''}
    ${opts.dots ? past.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.5" fill="${col}" vector-effect="non-scaling-stroke"/>`).join('') : ''}
  </svg>`;
}

/* App-Logo OpenReta: Vial mit blubbernder Flüssigkeit */
let logoN = 0;
const logoSVG = (size = 48, bgOn = true) => { const n = ++logoN, G = 'M42 30 V37 C42 41 30 41 30 48 V80 C30 86 34 88 38 88 H62 C66 88 70 86 70 80 V48 C70 41 58 41 58 37 V30 Z';
  const bub = (x, r, dur, delay) => `<circle cx="${x}" cy="84" r="${r}" fill="#fff" opacity="0"><animate attributeName="cy" values="84;58" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.9;.8;0" keyTimes="0;.15;.8;1" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></circle>`;
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="flex:none;display:block" role="img" aria-label="OpenReta">
  <defs><linearGradient id="lgbg${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4338ca"/><stop offset="1" stop-color="#a855f7"/></linearGradient><radialGradient id="lgsh${n}" cx=".3" cy=".22" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".24"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <linearGradient id="lgliq${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5eead4"/><stop offset="1" stop-color="#14b8a6"/></linearGradient><clipPath id="lgcl${n}"><path d="${G}"/></clipPath></defs>
  ${bgOn ? `<rect width="100" height="100" rx="22" fill="url(#lgbg${n})"/><rect width="100" height="100" rx="22" fill="url(#lgsh${n})"/>` : ''}
  <ellipse cx="50" cy="90" rx="22" ry="5" fill="#000" opacity=".18"/>
  <path d="${G}" fill="#fff" fill-opacity=".2"/>
  <g clip-path="url(#lgcl${n})"><path d="M0 58 C13 53 23 63 35 57 C47 51 57 61 69 56 C81 51 91 60 103 56 V100 H0 Z" fill="url(#lgliq${n})"><animateTransform attributeName="transform" type="translate" values="0 0;-34 0;0 0" dur="4s" repeatCount="indefinite"/></path>
  ${bub(42, 3.4, 2.4, 0)}${bub(55, 2.4, 2.9, .8)}${bub(48, 1.8, 2.2, 1.5)}${bub(61, 2.1, 2.6, 2.1)}</g>
  <path d="M35 50 V76" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>
  <path d="${G}" fill="none" stroke="#fff" stroke-opacity=".95" stroke-width="3.2"/>
  <rect x="37" y="23" width="26" height="8" rx="1.5" fill="#dcdeea"/><rect x="34" y="11" width="32" height="13" rx="4" fill="#fbbf24"/><rect x="37" y="13.5" width="12" height="3.5" rx="1.7" fill="#fff" opacity=".55"/>
</svg>`; };
function vialSVG(frac, size, cmp) {
  frac = Math.min(Math.max(frac || 0, 0), 1);
  const low = frac < .2, top = 72, bottom = 196, y = bottom - (bottom - top) * frac;
  const uid2 = size + '_' + Math.round(frac * 1000) + (cmp || '');
  const bubbles = frac > .06 ? [[34, 0, 3.2, 2.4], [52, .9, 2.4, 2.9], [64, 1.7, 3.6, 2.2], [44, 2.4, 2, 3.1], [58, 3.1, 2.8, 2.6]].map(([x, delay, r, dur]) => `<circle class="bub" cx="${x}" cy="190" r="${r}" fill="#fff" style="--h:${-(190 - y - 7)}px;--dx:${x % 2 ? 3 : -3}px;animation-delay:${delay}s;animation-duration:${dur}s"/>`).join('') : '';
  return `<svg class="vial" viewBox="0 0 100 200" style="width:${size}px;height:${size * 2}px;flex:none" role="img" aria-label="Vial zu ${Math.round(frac * 100)} Prozent gefüllt">
    <defs><clipPath id="glass${uid2}"><path d="M37 30 V42 Q16 42 16 58 V182 Q16 196 30 196 H70 Q84 196 84 182 V58 Q84 42 63 42 V30 Z"/></clipPath>
    <linearGradient id="liq${uid2}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${low ? '#f8a35f' : liqG(cmp)[0]}"/><stop offset="1" stop-color="${low ? '#f8832f' : liqG(cmp)[1]}"/></linearGradient>
    <linearGradient id="cap${uid2}" x1="0" x2="1"><stop offset="0" stop-color="#6166f5"/><stop offset="1" stop-color="#9d5cf0"/></linearGradient>
    <linearGradient id="crimp${uid2}" x1="0" x2="1"><stop offset="0" stop-color="#9a9aa6"/><stop offset=".5" stop-color="#e8e8ee"/><stop offset="1" stop-color="#9a9aa6"/></linearGradient></defs>
    <g class="vcap"><rect x="19" y="2" width="62" height="16" rx="6" fill="url(#cap${uid2})"/>
    <rect x="23" y="17" width="54" height="13" fill="url(#crimp${uid2})"/></g>
    <path d="M37 30 V42 Q16 42 16 58 V182 Q16 196 30 196 H70 Q84 196 84 182 V58 Q84 42 63 42 V30 Z" fill="currentColor" fill-opacity=".06"/>
    <g clip-path="url(#glass${uid2})">
      ${frac > 0 ? `<path class="wave back" d="M-100 ${y + 1} Q-75 ${y + 5} -50 ${y + 1} T0 ${y + 1} T50 ${y + 1} T100 ${y + 1} T150 ${y + 1} T200 ${y + 1} V200 H-100 Z" fill="url(#liq${uid2})" opacity=".45"/>
      <path class="wave" d="M-100 ${y} Q-75 ${y - 4} -50 ${y} T0 ${y} T50 ${y} T100 ${y} T150 ${y} T200 ${y} V200 H-100 Z" fill="url(#liq${uid2})"/>` : ''}
      <g class="bubs" opacity=".55">${bubbles}</g>
    </g>
    ${[.25, .5, .75, 1].map(m => { const yy = bottom - (bottom - top) * m; return `<line x1="${m === .5 || m === 1 ? 64 : 70}" x2="80" y1="${yy}" y2="${yy}" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>`; }).join('')}
    <rect x="23" y="64" width="6" height="84" rx="3" fill="#fff" fill-opacity=".45"/>
    <path d="M37 30 V42 Q16 42 16 58 V182 Q16 196 30 196 H70 Q84 196 84 182 V58 Q84 42 63 42 V30 Z" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2.5"/>
  </svg>`;
}

/* Pen (z. B. 80 Einheiten): Kartusche mit Flüssigkeit und aufsteigenden Blasen, der Stopfen wandert mit dem Verbrauch nach oben */
function penSVG(frac, size, cmp) {
  frac = Math.min(Math.max(frac || 0, 0), 1);
  const low = frac < .2, top = 26, bottom = 118, y = top + (bottom - top) * frac;
  const uid2 = 'p' + size + '_' + Math.round(frac * 1000) + (cmp || '');
  const bubbles = frac > .08 ? [[44, 0, 2.6, 2.4], [52, .8, 2, 2.9], [58, 1.6, 2.8, 2.2], [48, 2.3, 1.8, 3.1], [55, 3, 2.3, 2.6]].map(([x, delay, r, dur]) => `<circle class="bub" cx="${x}" cy="${y - 4}" r="${r}" fill="#fff" style="--h:${-(y - top - 8)}px;--dx:${x % 2 ? 2 : -2}px;animation-delay:${delay}s;animation-duration:${dur}s"/>`).join('') : '';
  return `<svg class="vial pen" viewBox="0 0 100 200" style="width:${size}px;height:${size * 2}px;flex:none" role="img" aria-label="Pen zu ${Math.round(frac * 100)} Prozent gefüllt">
    <defs><clipPath id="cart${uid2}"><rect x="37" y="${top}" width="26" height="${bottom - top}" rx="5"/></clipPath>
    <linearGradient id="liq${uid2}" x1="0" x2="1"><stop offset="0" stop-color="${low ? '#f8a35f' : liqG(cmp)[0]}"/><stop offset="1" stop-color="${low ? '#f8832f' : liqG(cmp)[1]}"/></linearGradient>
    <linearGradient id="body${uid2}" x1="0" x2="1"><stop offset="0" stop-color="#4f54e0"/><stop offset=".45" stop-color="#7b7ff8"/><stop offset="1" stop-color="#4b3fb8"/></linearGradient>
    <linearGradient id="knob${uid2}" x1="0" x2="1"><stop offset="0" stop-color="#8a8a96"/><stop offset=".5" stop-color="#e6e6ee"/><stop offset="1" stop-color="#8a8a96"/></linearGradient></defs>
    <rect x="45" y="2" width="10" height="10" rx="2" fill="url(#knob${uid2})"/>
    <path d="M38 12 H62 L66 20 H34 Z" fill="url(#body${uid2})"/>
    <rect x="31" y="20" width="38" height="104" rx="9" fill="currentColor" fill-opacity=".07" stroke="currentColor" stroke-opacity=".3" stroke-width="2.5"/>
    <g clip-path="url(#cart${uid2})">
      ${frac > 0 ? `<rect x="37" y="${top}" width="26" height="${y - top}" fill="url(#liq${uid2})"/><rect class="shine" x="40" y="${top}" width="4" height="${Math.max(y - top - 4, 0)}" rx="2" fill="#fff" fill-opacity=".45"/>` : ''}
      <g opacity=".6">${bubbles}</g>
      <rect x="37" y="${y}" width="26" height="10" rx="2" fill="#3a3d58"/><rect x="37" y="${y + 3}" width="26" height="2" fill="#5b5f80"/>
      <rect x="47" y="${y + 10}" width="6" height="${bottom - y}" fill="currentColor" fill-opacity=".25"/>
    </g>
    ${[0, .25, .5, .75, 1].map(m => { const yy = bottom - (bottom - top) * m; return `<line x1="${m === .5 || m === 1 || m === 0 ? 63 : 66}" x2="69" y1="${yy}" y2="${yy}" stroke="currentColor" stroke-opacity=".4" stroke-width="1.5"/>`; }).join('')}
    <rect x="29" y="124" width="42" height="50" rx="8" fill="url(#body${uid2})"/>
    <rect x="38" y="134" width="24" height="16" rx="4" fill="#fff" fill-opacity=".92"/>
    <text x="50" y="146" text-anchor="middle" font-size="11" font-weight="900" fill="#3a3d58" font-family="Nunito,system-ui">${Math.round(frac * 100)}%</text>
    <rect x="33" y="160" width="34" height="4" rx="2" fill="#fff" fill-opacity=".25"/>
    <g class="${size >= 40 ? 'penknob' : ''}">
      <rect x="31" y="174" width="38" height="22" rx="6" fill="url(#knob${uid2})"/>
      <clipPath id="kc${uid2}"><rect x="33" y="176" width="34" height="18" rx="4"/></clipPath>
      <g clip-path="url(#kc${uid2})"><g class="penridge">${[19, 25, 31, 37, 43, 49, 55, 61, 67, 73, 79].map(x => `<rect x="${x}" y="177" width="2.5" height="16" rx="1" fill="#000" fill-opacity=".18"/>`).join('')}</g></g>
      ${size >= 40 ? `<g class="pclick" stroke="var(--vio)" stroke-width="2.2" stroke-linecap="round"><path d="M24 179 l-5 -3 M23 185 h-6 M24 191 l-5 3"/><path d="M76 179 l5 -3 M77 185 h6 M76 191 l5 3"/></g>` : ''}
    </g>
  </svg>`;
}
const isPen = v => v && v.type === 'pen';
const liqG = cmp => (CMPS[cmp] || CMPS.reta).g;
const contSVG = (v, frac, size) => isPen(v) ? penSVG(frac, size, cmpOf(v)) : vialSVG(frac, size, cmpOf(v));
const contName = v => multiCmp() ? `${CMPS[cmpOf(v)].s}-${isPen(v) ? 'Pen' : 'Vial'}` : isPen(v) ? 'Pen' : 'Vial';
const cmpDot = k => `<span style="width:9px;height:9px;border-radius:50%;background:${CMPS[k].c};display:inline-block;flex:none"></span>`;
const cmpLegend = (ks = usedCmps()) => ks.length > 1 ? `<div class="row small" style="gap:12px;flex-wrap:wrap;margin-top:6px">${ks.map(k => `<span class="row" style="gap:5px">${cmpDot(k)}<b>${CMPS[k].n}</b></span>`).join('')}</div>` : '';
/* Mehrere Linien mit gemeinsamer Skala, z. B. ein Wirkstoff pro Linie */
function multiChart(series, opts = {}) {
  const W = 320, H = opts.h || 120, all = series.flatMap(s => s.pts);
  if (all.length < 2) return '';
  const x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0])), y1 = Math.max(...all.map(p => p[1])) * 1.12 || 1;
  const X = x => (x - x0) / (x1 - x0 || 1) * W, Y = y => H - y / y1 * H;
  const seg = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('');
  const nowX = opts.now ? X(opts.now) : null;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:${H}px;display:block">${series.map(s => { const past = s.pts.filter(p => !p[2]), fut = s.pts.filter(p => p[2]); return `<path d="${seg(past)}L${X(past[past.length - 1][0]).toFixed(1)},${H}L${X(past[0][0]).toFixed(1)},${H}Z" fill="${s.col}" fill-opacity=".1"/><path d="${seg(past)}" fill="none" stroke="${s.col}" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>${fut.length ? `<path d="${seg([past[past.length - 1], ...fut])}" fill="none" stroke="${s.col}" stroke-width="3" stroke-dasharray="6 6" vector-effect="non-scaling-stroke"/>` : ''}`; }).join('')}
    ${nowX !== null ? `<line x1="${nowX}" x2="${nowX}" y1="0" y2="${H}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>` : ''}</svg>`;
}
const contSize = v => isPen(v) ? `${fmt(v.total)} mg, ${fmt(Math.round(v.water * 100), 0)} E` : `${fmt(v.total)} mg in ${fmt(v.water)} ml`;

function customView(opt, lean) {
  const c = D.train.pick.length ? customPlan() : null;
  const pickCard = `<section class="card">
    ${head('Was trainierst du heute?', 'target', 'var(--vio)')}
    <div class="chips" style="margin-bottom:12px">${PRESETS.map((p, i) => `<button class="chip preset" style="--c:var(--ind)" data-preset="${i}">${p[0]}</button>`).join('')}</div>
    <div class="mgrid">${MUSCLES.map(([k, n]) => { const on = D.train.pick.includes(k); return `<button class="mtile" aria-pressed="${on}" data-pick="${k}">${muscleFig([k], 48)}<span style="flex:1">${n}</span>${on ? ic('circle-check') : ''}</button>`; }).join('')}</div>
    <div style="margin-top:14px">${opt('cdur', [[30, '30 min'], [45, '45 min'], [60, '60 min'], [90, '90 min']], 'Zeit')}
    ${opt('level', [[0, 'Einsteiger'], [1, 'Fortgeschritten']], 'Erfahrung')}
    ${eqPick()}</div>
    ${trainTools()}
    <p class="small mute" style="margin:0">${lean}</p>
  </section>`;
  if (!c) return pickCard + `<section class="card" style="text-align:center"><p class="mute" style="margin:6px 0">Tippe mindestens eine Muskelgruppe an, dann stelle ich dir das Training zusammen.</p></section>`;
  const sets = c.ex.reduce((n, e) => n + e.sets, 0);
  const low = c.pick.filter(m => c.vol[m] < sessTarget(m)[0]);
  const spare = D.train.cdur - c.min;
  const box = (txt, icon, col) => `<div class="small note" style="display:flex;gap:8px;align-items:flex-start;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,${col} 12%,transparent);color:${col};font-weight:800">${ic(icon)}<span>${txt}</span></div>`;
  const COMPL = {ruecken: ['schulter', 'bauch'], bizeps: ['trizeps', 'schulter'], brust: ['trizeps', 'schulter'], schulter: ['trizeps', 'brust'], trizeps: ['bizeps', 'schulter'], quad: ['ham', 'po', 'waden'], ham: ['po', 'quad', 'waden'], po: ['ham', 'quad'], waden: ['bauch', 'quad'], bauch: ['waden', 'ruecken']};
  const sugg = [...new Set(c.pick.flatMap(m => COMPL[m]))].filter(m => !c.pick.includes(m)).slice(0, 2);
  const note = low.length
    ? box(`Zu wenig Zeit für ${low.map(mName).join(', ')}. Mehr Zeit oder weniger Muskelgruppen wählen.`, 'info', 'var(--ora)')
    : spare >= 10
      ? box(`Fertig in etwa ${c.min} min. Mehr Sätze bringen diesen Muskeln heute kaum zusätzliches Wachstum. Willst du die Zeit nutzen, nimm eine Gruppe dazu:`, 'info', 'var(--ind)') + (sugg.length ? `<div class="chips" style="margin-top:8px">${sugg.map(m => `<button class="chip preset" style="--c:var(--vio)" data-pick="${m}">${ic('plus')}${mName(m)}</button>`).join('')}</div>` : '')
      : box('Alle gewählten Muskeln im Zielbereich', 'check', 'var(--teal)');
  return pickCard + `<section class="card">
    ${head('Dein Training', 'dumbbell', 'var(--vio)')}
    <div style="font-size:24px;font-weight:900;line-height:1.15">${esc(c.title)}</div>
    <div class="mute" style="margin-bottom:10px">Muskelaufbau, etwa ${c.min} min</div>
    <div class="chips" style="margin-bottom:6px">${chip(`${c.ex.length} Übungen`, 'list', 'var(--vio)')}${chip(`${sets} Sätze`, 'layers', 'var(--teal)')}${chip(WARMUP + ' min aufwärmen', 'flame', 'var(--ora)')}</div>
    <div class="list">${c.ex.map(e => exRow(e.id, e.sets)).join('')}</div>
    <div style="margin-top:12px"><button class="btn" style="--c:var(--vio)" id="startC" ${c.ex.length ? '' : 'disabled'}>${ic('play')}Training starten</button></div>
  </section>
  <section class="card">
    ${head('Sätze pro Muskel heute', 'chart-column', 'var(--ind)')}
    ${c.pick.map(k => { const [lo, hi] = sessTarget(k), v = c.vol[k], ok = v >= lo, col = ok ? 'var(--teal)' : 'var(--ora)'; return `<div style="margin:9px 0"><div class="row between small"><b class="row" style="gap:6px">${muscleFig([k], 30)}${mName(k)}</b><span><span class="mute">Ziel ${lo} bis ${hi}</span> <b class="num" style="color:${col}">${fmt(v)}</b></span></div><div class="bar" style="--c:${col};position:relative"><span style="position:absolute;left:${lo / 12 * 100}%;width:${(hi - lo) / 12 * 100}%;top:0;bottom:0;background:color-mix(in srgb,var(--teal) 22%,transparent)"></span><i style="width:${Math.min(v / 12, 1) * 100}%"></i></div></div>`; }).join('')}
    <div style="margin-top:10px">${note}</div>
    <p class="small mute" style="margin:8px 0 0">Mittrainierte Muskeln zählen halb, z. B. der Bizeps beim Latzug.</p>
  </section>
  <section class="card">
    ${head('Damit es wächst', 'sprout', 'var(--teal)')}
    ${[['Pro Training', `${sessTarget('brust')[0]} bis ${sessTarget('brust')[1]} harte Sätze für große Muskeln, ${sessTarget('bizeps')[0]} bis ${sessTarget('bizeps')[1]} für Arme, Waden und Bauch. Mehr in einer Einheit bringt kaum zusätzlich.`], ['Pro Woche', 'Jeden Muskel 2× trainieren, mit 48 bis 72 Stunden Pause dazwischen. Zum Beispiel Mo Rücken + Bizeps, Di Beine + Po, Do Brust + Schultern + Trizeps, dann wieder von vorn.'], ['Wiederholungen', `${D.train.level ? '6 bis 10' : '8 bis 12'} bei großen Übungen, 10 bis 15 bei kleinen, die letzten 1 bis 2 hart, aber sauber.`], ['Steigerung', 'Schaffst du in allen Sätzen die obere Zahl, gibt es beim nächsten Mal mehr Gewicht.']].map(x => `<div style="margin:10px 0"><b>${x[0]}</b><div class="small mute">${x[1]}</div></div>`).join('')}
  </section>`;
}

function confetti() {
  if (reduce) return;
  const cv = $('#confetti'), dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const cols = ['#6166f5', '#16a896', '#f8832f', '#ec4c6a', '#f6ad1f', '#3d9cf0', '#9d5cf0'];
  const ps = Array.from({length: 110}, () => ({x: Math.random() * W, v: .35 + Math.random() * .4, wob: 2 + Math.random() * 3, ph: Math.random() * 6, sp: 2 + Math.random() * 5, dl: Math.random() * .6, c: cols[Math.floor(Math.random() * cols.length)], wd: Math.random() < .5}));
  const t0 = performance.now();
  const step = now => {
    const el = (now - t0) / 1000; c.clearRect(0, 0, W, H);
    if (el > 4.2) return;
    const fade = Math.min(1, 4 - el);
    for (const p of ps) { const t = el - p.dl; if (t < 0) continue; const y = -20 + t * p.v * H; if (y > H + 20) continue; c.save(); c.globalAlpha = Math.max(fade, 0); c.translate(p.x + Math.sin(t * p.wob + p.ph) * 18, y); c.rotate(t * p.sp); c.fillStyle = p.c; p.wd ? c.fillRect(-5, -2.5, 10, 5) : c.fillRect(-3, -3, 6, 6); c.restore(); }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

