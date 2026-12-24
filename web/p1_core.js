const DATA = __DATA__;
const DAY = 864e5;
/* Sprache: wird beim Bauen je Sprachpaket eingesetzt */
const LANG = '__LANG__' === '__' + 'LANG__' ? 'de' : '__LANG__';
/* Schneller: toLocale*-Aufrufe bauen sonst jedes Mal einen neuen Formatierer. Hier werden sie wiederverwendet. */
(() => {
  const C = new Map(), get = (T, l, o) => { const k = T.name + '|' + l + '|' + (o ? JSON.stringify(o) : ''); let f = C.get(k); if (!f) { f = new T(l, o); C.set(k, f); } return f; };
  const has = (o, ks) => o && ks.some(k => o[k] !== undefined);
  const DK = ['weekday', 'era', 'year', 'month', 'day', 'dateStyle'], TK = ['hour', 'minute', 'second', 'dayPeriod', 'timeStyle', 'fractionalSecondDigits'];
  const nN = Number.prototype.toLocaleString, dD = Date.prototype.toLocaleDateString, dT = Date.prototype.toLocaleTimeString;
  Number.prototype.toLocaleString = function (l, o) { try { return get(Intl.NumberFormat, l, o).format(this); } catch (e) { return nN.call(this, l, o); } };
  Date.prototype.toLocaleDateString = function (l, o) { if (isNaN(this)) return dD.call(this, l, o); try { return get(Intl.DateTimeFormat, l, has(o, DK) || has(o, TK) ? o : Object.assign({year: 'numeric', month: 'numeric', day: 'numeric'}, o)).format(this); } catch (e) { return dD.call(this, l, o); } };
  Date.prototype.toLocaleTimeString = function (l, o) { if (isNaN(this)) return dT.call(this, l, o); try { return get(Intl.DateTimeFormat, l, has(o, TK) ? o : Object.assign({hour: 'numeric', minute: 'numeric', second: 'numeric'}, o)).format(this); } catch (e) { return dT.call(this, l, o); } };
})();
const LOC = {de: 'de-DE', en: 'en-GB', fr: 'fr-FR', es: 'es-ES', ru: 'ru-RU', ar: 'ar-u-nu-latn', zh: 'zh-CN', ary: 'fr-FR'}[LANG] || 'de-DE';
const DEC = (1.5).toLocaleString(LOC).replace(/\d/g, '');
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const fmt = (n, d = 1) => Number(n || 0).toLocaleString(LOC, {maximumFractionDigits: d, minimumFractionDigits: 0});
/* ---------- Einheiten: metrisch oder imperial. Gespeichert wird immer metrisch, umgerechnet nur bei Anzeige und Eingabe. ---------- */
const UNITS_KEY = 'openreta.units';
const IMP = () => { try { const u = typeof D !== 'undefined' && D?.settings?.units; return (u || localStorage.getItem(UNITS_KEY)) === 'imp'; } catch (e) { return false; } };
const UCONV = {kg: ['lb', 2.20462262], cm: ['in', 0.393700787], km: ['mi', 0.621371192], m: ['ft', 3.2808399], 'km/h': ['mph', 0.621371192]};
const toU = (v, u) => IMP() && UCONV[u] && v != null && v !== '' ? v * UCONV[u][1] : v;
const fromU = (v, u) => IMP() && UCONV[u] && v != null && v !== '' ? v / UCONV[u][1] : v;
const uName = u => IMP() && UCONV[u] ? UCONV[u][0] : u;
const fmtU = (v, u, d = 1) => `${fmt(toU(v, u), d)} ${uName(u)}`;
/* Zahl im Format der Sprache lesen ("1.234,5" bzw. "1,234.5") */
const parseLoc = t => { const g = DEC === ',' ? '.' : ','; return parseFloat(String(t).split(g).join('').replace(DEC, '.').replace(/[\u202f\u00a0 ]/g, '')); };
const NUMRX = '(\\d{1,3}(?:[.,\\u202f\\u00a0]\\d{3})+(?:[.,]\\d+)?|\\d+(?:[.,]\\d+)?)';
const decOf = t => { const i = Math.max(t.lastIndexOf(DEC)); return i >= 0 && !(DEC === ',' ? /\.\d{3}$/ : /,\d{3}$/).test(t) ? t.length - i - 1 : 0; };
const convNum = (t, u) => { const v = parseLoc(t); if (isNaN(v)) return t; const out = v * UCONV[u][1]; return fmt(out, u === 'm' ? 0 : Math.max(decOf(t), u === 'cm' || u === 'kg' ? (out < 20 ? 1 : 0) : 1)); };
const paceConv = (m, s) => { let sec = Math.round((+m * 60 + +s) / UCONV.km[1]); return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; };
const fToF = c => Math.round(parseLoc(c) * 9 / 5 + 32);
/* Text umrechnen: Bereiche ("60 bis 80 kg"), Tempo ("5:30 min/km"), Zahl + Einheit, Temperaturen */
function convText(t) {
  if (!t || !/kg|cm|km|°C|\d m\b/.test(t)) return t;
  t = t.replace(new RegExp(NUMRX + '(\\s*(?:bis|to|à|a|-|–)\\s*)' + NUMRX + '\\s?°C', 'g'), (_, a, mid, b) => `${fToF(a)}${mid}${fToF(b)} °F`);
  t = t.replace(new RegExp(NUMRX + '\\s?°C', 'g'), (_, a) => `${fToF(a)} °F`);
  t = t.replace(/(\d{1,2}):(\d{2})(\s*)(min\/km|\/km)/g, (_, m, s, sp, u) => `${paceConv(m, s)}${sp}${u.replace('km', 'mi')}`);
  t = t.replace(new RegExp(NUMRX + '(\\s*(?:bis|to|à|a|-|–)\\s*)' + NUMRX + '(\\s?)(kg|cm|km)\\b', 'g'), (_, a, mid, b, sp, u) => `${convNum(a, u)}${mid}${convNum(b, u)}${sp}${UCONV[u][0]}`);
  t = t.replace(new RegExp(NUMRX + '(\\s?)(km\\/h|kg|cm|km|m)(?![\\w/²³])', 'g'), (_, a, sp, u) => `${convNum(a, u)}${sp}${UCONV[u][0]}`);
  t = t.replace(/\b(\d+) (Kilometer|kilometres?|kilometers?)\b/g, (_, a) => `${fmt(+a * UCONV.km[1], 1)} mi`);
  return t;
}
/* Alles, was auf dem Bildschirm landet, im Imperial-Modus umrechnen (auch spätere Änderungen) */
const UNIT_SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'OPTION']);
function convNode(n) {
  if (n.nodeType === 3) { const p = n.parentElement; if (!p || UNIT_SKIP.has(p.tagName) || p.closest('[data-nounit]')) return; const t = n.nodeValue, c = convText(t); if (c !== t) n.nodeValue = c; return; }
  if (n.nodeType !== 1 || UNIT_SKIP.has(n.tagName)) return;
  const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); const list = []; while (w.nextNode()) list.push(w.currentNode);
  list.forEach(convNode);
}
let unitObs = null;
function unitWatch() {
  if (unitObs) { unitObs.disconnect(); unitObs = null; }
  if (!IMP() || typeof MutationObserver === 'undefined') return;
  convNode(document.body);
  unitObs = new MutationObserver(ms => { unitObs.disconnect(); for (const m of ms) { if (m.type === 'characterData') convNode(m.target); else m.addedNodes.forEach(convNode); } unitObs.observe(document.body, {subtree: true, childList: true, characterData: true}); });
  unitObs.observe(document.body, {subtree: true, childList: true, characterData: true});
}
const fdate = ts => new Date(ts).toLocaleDateString(LOC, {weekday: 'short', day: 'numeric', month: 'short'});
const ftime = ts => new Date(ts).toLocaleTimeString(LOC, {hour: '2-digit', minute: '2-digit'});
/* Icons gleich als fertiges SVG einsetzen statt sie nach jedem Neuzeichnen per Skript auszutauschen. Das spart einen zweiten Durchlauf durch die Seite. */
const ICO = new Map();
const icSvg = n => {
  if (ICO.has(n)) return ICO.get(n);
  let out = null;
  try {
    const node = window.lucide && lucide.icons[n.replace(/(^|-)([a-z0-9])/g, (m, a, ch) => ch.toUpperCase())];
    if (node) {
      const at = o => Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(' ');
      const kids = (node[2] || []).map(([t, o]) => `<${t} ${at(o)}/>`).join('');
      out = [`<svg ${at(node[1])} class="lucide lucide-${n}"`, `>${kids}</svg>`];
    }
  } catch (e) {}
  ICO.set(n, out); return out;
};
const ic = (n, c) => { const s = icSvg(n); return s ? `${s[0]}${c ? ` style="color:${c}"` : ''}${s[1]}` : `<i data-lucide="${n}"${c ? ` style="color:${c}"` : ''}></i>`; };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
/* Spritzstellen werden als feste Kennung gespeichert (bl, br …), nicht als angezeigter Text.
   So bleibt die Zuordnung auch nach einem Sprachwechsel eindeutig. SITES sind nur die Anzeigenamen. */
const SITE_IDS = ['bl', 'br', 'tl', 'tr', 'al', 'ar'];
const SITES = ['Bauch links', 'Bauch rechts', 'Oberschenkel links', 'Oberschenkel rechts', 'Arm links', 'Arm rechts'];
const SITE_ALIAS = [['bauchlinks', 'bellyleft', 'abdomenleft'], ['bauchrechts', 'bellyright', 'abdomenright'], ['oberschenkellinks', 'thighleft', 'leftthigh'], ['oberschenkelrechts', 'thighright', 'rightthigh'], ['armlinks', 'armleft', 'leftarm', 'oberarmlinks'], ['armrechts', 'armright', 'rightarm', 'oberarmrechts']];
const siteKey = v => String(v || '').toLowerCase().replace(/[^a-zäöüß]/g, '');
const siteId = v => {
  if (!v) return '';
  if (SITE_IDS.includes(v)) return v;
  const k = siteKey(v), i = SITE_ALIAS.findIndex((a, j) => a.includes(k) || siteKey(SITES[j]) === k);
  return i >= 0 ? SITE_IDS[i] : String(v);
};
const siteLabel = v => { const i = SITE_IDS.indexOf(v); return i >= 0 ? SITES[i] : String(v || ''); };
const num = v => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isNaN(n) ? null : n; };
const dayStart = ts => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };
const dayKey = ts => { const d = new Date(ts); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const weekStart = ts => { const d = new Date(dayStart(ts)); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return d.getTime(); };
const pad2 = n => String(n).padStart(2, '0');
const toLocalInput = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
const toDateInput = ts => toLocalInput(ts).slice(0, 10);
const sum = (arr, k) => arr.reduce((s, x) => s + (Number(x[k]) || 0), 0);

/* ---------- Android-Anbindung ---------- */
const IS_APP = typeof window.AndroidApp !== 'undefined';
const IOS = IS_APP && window.AndroidApp.platform === 'ios';
const HCN = IOS ? 'Apple Health' : 'Health Connect';
/* Web-App in Claude: window.claude bietet Online-Speicher, Claude für Foto und Chat, Fotos und Downloads */
const WEB = !IS_APP && !!(window.claude && typeof window.claude.use === 'function');
const Cloud = {db: null, base: null, ready: false, state: WEB ? 'loading' : 'local', synced: {}, chain: Promise.resolve(), timer: null, sample: null, assets: null, downloads: null, limits: null, warned: false};
const Native = {
  schedule(id, at, title, text) { try { if (IS_APP) AndroidApp.schedule(id, at, title, text); } catch (e) {} },
  cancel(id) { try { if (IS_APP) AndroidApp.cancel(id); } catch (e) {} },
  vibrate(ms) { try { IS_APP ? AndroidApp.vibrate(ms) : navigator.vibrate && navigator.vibrate(ms); } catch (e) {} },
  askNotify() { try { if (IS_APP) AndroidApp.requestNotifications(); } catch (e) {} },
  url(u) { try { IS_APP ? AndroidApp.openUrl(u) : window.open(u, '_blank'); } catch (e) {} },
  save(name, mime, text) {
    if (Cloud.downloads) return Cloud.downloads.save({filename: name, data: text}).then(() => true, e => { if (e && e.code !== 'declined') toast('Speichern ging hier nicht: ' + (e.message || e.code)); return false; });
    return new Promise(resolve => {
      if (IS_APP) { window.__onSaved = ok => resolve(!!ok); AndroidApp.saveFile(name, mime, text); return; }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([text], {type: mime}));
      a.download = name; document.body.appendChild(a); a.click(); a.remove();
      resolve(true);
    });
  },
  open() {
    return new Promise(resolve => {
      if (IS_APP) { window.__onFile = t => resolve(t); AndroidApp.openFile(); return; }
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
      inp.onchange = () => { const f = inp.files[0]; if (!f) return resolve(null); const r = new FileReader(); r.onload = () => resolve(String(r.result)); r.readAsText(f); };
      inp.click();
    });
  }
};

/* Netzwerk: in der App über Android (keine CORS-Grenzen), im Browser über fetch */
let httpSeq = 0; const httpWait = {};
window.__http = (id, status, text) => { const r = httpWait[id]; if (r) { delete httpWait[id]; r({status, text}); } };
async function xfetch(url, {method = 'GET', headers = {}, body = ''} = {}) {
  if (IS_APP && AndroidApp.http) {
    const id = ++httpSeq;
    const r = await new Promise(resolve => { httpWait[id] = resolve; AndroidApp.http(id, method, url, JSON.stringify(headers), body || ''); });
    if (r.status === 0) throw new Error('Failed to fetch');
    return {ok: r.status >= 200 && r.status < 300, status: r.status, json: async () => JSON.parse(r.text)};
  }
  return fetch(url, {method, headers, body: body || undefined});
}

/* ---------- Daten ---------- */
const KEY = 'reta.v1';
const defaults = () => ({
  v: 1,
  profile: null,
  settings: {half: 6, interval: 7, remind: true, remindHour: 9, apiKey: '', model: 'claude-haiku-5-5', runsPerWeek: 2, runMinutes: 30, health: false, addSport: true},
  goals: {kcal: 2000, p: 140, c: 0, f: 0},
  inj: [], vials: [], outs: [], weights: [], foods: [], favs: [], workouts: [], photos: [], checks: [], skips: [], people: [],
  train: {mode: 1, pick: ['ruecken', 'bizeps'], cdur: 60, dur: 60, days: 3, level: 0, equip: 0, dayIndex: 0, swaps: {}, warmup: 1, rir: 1, deloadEvery: 8, deloadDone: 0, deloadUntil: 0, deloadWeek: 0, known: {}, step: {}, note: {}, noEq: []},
  calc: {vial: 10, water: 2, dose: 2, mode: 'syr', pen: 0},
  hc: {last: 0, seen: [], pushed: false},
  steps: {},
  session: null
});
function normalize(x) {
  /* Früheres Standardmodell war langsam: auf das schnelle Modell umstellen */
  if (x && x.settings && x.settings.model === 'claude-sonnet-5-5') x.settings.model = 'claude-haiku-5-5';
  const d = defaults();
  if (!x || typeof x !== 'object') return d;
  for (const k of Object.keys(d)) {
    if (x[k] === undefined) continue;
    d[k] = (d[k] && typeof d[k] === 'object' && !Array.isArray(d[k]) && x[k] && typeof x[k] === 'object') ? {...d[k], ...x[k]} : x[k];
  }
  for (const k of ['inj', 'vials', 'outs', 'weights', 'foods', 'favs', 'workouts', 'photos', 'checks', 'skips', 'people']) if (!Array.isArray(d[k])) d[k] = [];
  if (d.settings.person && d.settings.person !== 'me' && !d.people.some(x => x.id === d.settings.person)) d.settings.person = 'me';
  for (const i of d.inj) { if (i.site) i.site = siteId(i.site); if (!i.id) i.id = uid(); }
  for (const k of ['inj', 'outs', 'weights', 'foods', 'workouts', 'checks', 'skips']) d[k].sort((a, b) => a.d - b.d);
  return d;
}
/* ---------- Mehrere Personen auf einem Gerät ----------
   D zeigt immer nur die Daten der aktiven Person. Die Einträge der anderen liegen in HIDDEN und haben ein Feld p.
   Gespeichert wird alles zusammen (fullData). Vials, Favoriten, Rechner und App-Einstellungen sind gemeinsam. */
const PLISTS = ['inj', 'weights', 'foods', 'workouts', 'photos', 'checks', 'skips'];
const PMAIN = ['profile', 'goals', 'train'];
const PSET = ['interval', 'runsPerWeek', 'runMinutes', 'goalKmW', 'goalKmM', 'goalKmY', 'stepBase'];
const PCOLS = ['#6166f5', '#16a896', '#f8832f', '#ec4c6a', '#9d5cf0', '#3d9cf0'];
let HIDDEN = {};
const pid = () => D.settings.person || 'me';
const multiP = () => (D.people || []).length > 1;
const personOf = id => (D.people || []).find(x => x.id === id);
const pName = (id = pid()) => personOf(id)?.name || 'Person 1';
const pColor = (id = pid()) => personOf(id)?.color || PCOLS[0];
/* Wem ein Eintrag gehört, steht im Feld "who". (Bis 1.15 stand es in "p", das kollidierte bei Mahlzeiten mit dem Eiweiß.) */
const whoOf = it => it.who || 'me';
function fixPersonTags() {
  const ids = new Set((D.people || []).map(x => x.id)); let n = 0;
  for (const k of PLISTS) for (const it of D[k] || []) {
    if (typeof it.p === 'string' && /^p[a-z0-9]{6,}$/i.test(it.p)) { if (ids.has(it.p) && !it.who) it.who = it.p; if (k === 'foods') it.p = 0; else delete it.p; n++; }
  }
  if (n) setTimeout(() => save(), 0);
}
function splitPersons() {
  HIDDEN = {};
  fixPersonTags();
  const cur = pid();
  for (const k of PLISTS) { const all = D[k] || []; HIDDEN[k] = all.filter(it => whoOf(it) !== cur); D[k] = all.filter(it => whoOf(it) === cur); }
}
function fullData() {
  const cur = pid(), out = {...D};
  for (const k of PLISTS) out[k] = [...(D[k] || []).map(it => { if (cur !== 'me') it.who = cur; return it; }), ...(HIDDEN[k] || [])].sort((a, b) => a.d - b.d);
  return out;
}
const allInj = () => [...(D.inj || []), ...(HIDDEN.inj || [])];
/* Daten einer anderen Person kurz ansehen (nur lesen), z.B. für Erinnerungen */
function withPerson(id, fn) {
  if (id === pid()) return fn();
  const keepD = D, keepH = HIDDEN, x = personOf(id)?.main || {};
  const v = {...D, settings: {...D.settings, ...(x.set || {}), person: id}, profile: x.profile || null, goals: x.goals || defaults().goals, train: x.train || defaults().train};
  for (const k of PLISTS) v[k] = [...(D[k] || []), ...(HIDDEN[k] || [])].filter(it => whoOf(it) === id);
  try { D = v; HIDDEN = {}; return fn(); } finally { D = keepD; HIDDEN = keepH; }
}
function setPerson(id) {
  const cur = pid(); if (id === cur) return;
  if (D.session) { toast('Erst das laufende Training beenden.'); return; }
  const full = fullData(), people = full.people.map(x => ({...x}));
  const me = people.find(x => x.id === cur), nx = people.find(x => x.id === id); if (!nx) return;
  if (me) me.main = {profile: D.profile, goals: D.goals, train: D.train, set: Object.fromEntries(PSET.filter(k => D.settings[k] !== undefined).map(k => [k, D.settings[k]]))};
  const m = nx.main || {}, d0 = defaults();
  for (const k of PSET) delete full.settings[k];
  full.settings = {...full.settings, ...(m.set || {}), person: id};
  full.profile = m.profile || null; full.goals = m.goals || d0.goals; full.train = m.train || d0.train; full.session = null;
  nx.main = null; full.people = people;
  D = full; splitPersons();
  reminderKey = ''; planCache = {}; customCache = {};
}
let D;
try { D = normalize(JSON.parse(localStorage.getItem(KEY))); } catch (e) { D = defaults(); }
splitPersons();
let storageWarned = false;
function save() {
  try { U.dver = (U.dver || 0) + 1; } catch (e) {}
  let json;
  try { json = JSON.stringify(fullData()); } catch (e) { console.error('save', e); if (!storageWarned) { storageWarned = true; toast('Speichern hat nicht geklappt. Bitte Daten sichern und uns den Fehler melden.'); } return; }
  try { localStorage.setItem(KEY, json); } catch (e) { if (!storageWarned && !WEB) { storageWarned = true; toast('Speicher voll. Bitte Daten sichern und alte Fotos löschen.'); } }
  syncReminder(); syncExpReminder(); syncPhotoReminder();
  if (Cloud.ready) { clearTimeout(Cloud.timer); Cloud.timer = setTimeout(cloudFlush, 700); }
}

/* ---------- Online-Speicher (nur Web-App) ---------- */
const LISTS = ['inj', 'vials', 'outs', 'weights', 'foods', 'favs', 'workouts', 'photos', 'checks', 'skips'];
const MAINKEYS = ['v', 'profile', 'settings', 'goals', 'train', 'calc', 'hc', 'session', 'people'];
function cloudDocs() {
  const F = fullData(), docs = {main: JSON.stringify(Object.fromEntries(MAINKEYS.map(k => [k, F[k] ?? null])))};
  for (const k of LISTS) for (const it of F[k] || []) { if (!it.id) it.id = uid(); docs[`${k}/${it.id}`] = JSON.stringify(it); }
  return docs;
}
const cloudRef = key => key === 'main' ? Cloud.db.doc(Cloud.base) : Cloud.db.doc(Cloud.base).collection(key.split('/')[0]).doc(key.split('/')[1]);
function cloudFlush() {
  if (!Cloud.ready) return;
  const docs = cloudDocs(), jobs = [];
  for (const [k, v] of Object.entries(docs)) if (Cloud.synced[k] !== v) jobs.push([k, v]);
  for (const k of Object.keys(Cloud.synced)) if (!(k in docs)) jobs.push([k, null]);
  for (const [k, v] of jobs) {
    Cloud.chain = Cloud.chain.then(async () => {
      try {
        if (v === null) await cloudRef(k).delete(); else await cloudRef(k).set(JSON.parse(v));
        if (v === null) delete Cloud.synced[k]; else Cloud.synced[k] = v;
      } catch (e) {
        if (!Cloud.warned) { Cloud.warned = true; toast(e && e.code === 'quota_exceeded' ? 'Online-Speicher ist voll. Alte Einträge löschen hilft.' : 'Online speichern hat nicht geklappt. Neuer Versuch bei der nächsten Änderung.'); setTimeout(() => { Cloud.warned = false; }, 20000); }
      }
    });
  }
}
async function cloudInit() {
  if (!WEB) return;
  claude.use('sample').then(s => { Cloud.sample = s; if (s) s.limits().then(l => { Cloud.limits = l; }).catch(() => {}); }).catch(() => {});
  claude.use('assets').then(a => { Cloud.assets = a; }).catch(() => {});
  claude.use('downloads').then(d => { Cloud.downloads = d; }).catch(() => {});
  let db = null, user = null, id = null;
  try { [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); id = user ? await user.id() : null; } catch (e) {}
  if (!db || !id) { Cloud.state = 'local'; render(); if (!D.profile) startOnboarding(); return; }
  Cloud.db = db; Cloud.base = `data/users/${id}/main`;
  const slow = setTimeout(() => { if (!Cloud.ready) { Cloud.state = 'slow'; render(); } }, 10000);
  try {
    const main = await db.doc(Cloud.base).get();
    const lists = {}; let cached = main.metadata.fromCache;
    for (const k of LISTS) { const s = await db.doc(Cloud.base).collection(k).get(); cached = cached || s.metadata.fromCache; lists[k] = s.docs.map(d => ({...d.data()})); }
    const hasCloud = main.exists || LISTS.some(k => lists[k].length);
    if (hasCloud) {
      D = normalize({...(main.exists ? main.data() : {}), ...lists}); splitPersons(); regCustomCmps();
      planCache = {}; customCache = {};
      Cloud.synced = cloudDocs();
    } else if (cached) {
      Cloud.state = 'slow'; render(); clearTimeout(slow);
      setTimeout(cloudInit, 4000); return;
    } else {
      Cloud.synced = {};
    }
    clearTimeout(slow);
    Cloud.ready = true; Cloud.state = 'cloud';
    try { localStorage.setItem(KEY, JSON.stringify(fullData())); } catch (e) {}
    render();
    if (!hasCloud && D.profile) cloudFlush();
    if (!D.profile) startOnboarding();
  } catch (e) {
    clearTimeout(slow); Cloud.state = 'local'; render(); toast('Online-Speicher nicht erreichbar. Änderungen bleiben vorerst auf diesem Gerät.');
    if (!D.profile) startOnboarding();
  }
}
const U = {tab: 'home', sub: 'kraft', bodyMetric: 'kg', foodDay: 0, stream: null, scanTimer: null};
const commit = () => { save(); render(); };
function toast(t) {
  if (IMP()) t = convText(t);
  const old = $('.toast'); if (old) old.remove();
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d);
  setTimeout(() => d.remove(), 2600);
}

/* ---------- Health Connect (Android 14 und neuer) ---------- */
let hcSeq = 0; const hcWait = {};
window.__healthDone = (id, ok, msg) => { const r = hcWait[id]; if (r) { delete hcWait[id]; r({ok, msg}); } };
const HC = {
  supported: () => IS_APP && typeof AndroidApp.healthStatus === 'function',
  status() { try { return JSON.parse(AndroidApp.healthStatus()); } catch (e) { return {available: false, granted: []}; } },
  call(fn, ...args) { const id = ++hcSeq; return new Promise(res => { hcWait[id] = res; try { AndroidApp[fn](id, ...args); } catch (e) { delete hcWait[id]; res({ok: false, msg: e.message}); } }); },
  on: () => !!D.settings.health && HC.supported() && pid() === 'me'
};
const MEAL_HC = {'Frühstück': 1, 'Mittagessen': 2, 'Abendessen': 3, 'Snack': 4};
const hcWeight = w => ({type: 'weight', id: w.id, t: w.d, kg: w.kg, bf: w.bf ?? null});
const hcFood = f => f.src === 'hc' ? null : ({type: 'food', id: f.id, t: f.d, kcal: f.kcal || 0, p: f.p || 0, c: f.c || 0, f: f.f || 0, name: f.n, meal: MEAL_HC[f.meal] || 0});
const hcWorkout = w => w.src === 'hc' ? null : w.kind === 'lauf' ? {type: 'run', id: w.id, t: w.d, end: w.d + (w.min || 1) * 60000, km: w.km || 0, kcal: burned(w), title: w.tread ? 'Laufband' : 'Lauf', sport: w.tread ? 'treadmill' : ''} : {type: 'workout', id: w.id, t: w.d, end: w.d + (w.min || 1) * 60000, kcal: burned(w), title: w.title || 'Krafttraining', sport: w.kind === 'akt' ? 'other' : ''};
function hcPush(entries) {
  entries = entries.filter(Boolean);
  if (!HC.on() || !entries.length) return Promise.resolve({ok: true, msg: '0'});
  return HC.call('healthWrite', JSON.stringify(entries)).then(r => { if (!r.ok) console.warn(HCN, r.msg); return r; });
}
function hcDel(type, id) { if (HC.on()) HC.call('healthDelete', type, id); }
async function hcSyncAll() {
  const r = await hcPush([...D.weights.filter(w => w.src !== 'hc').map(hcWeight), ...D.foods.filter(f => f.d > Date.now() - 90 * DAY).map(hcFood), ...D.workouts.map(hcWorkout)]);
  if (r.ok) { D.hc.pushed = true; save(); }
  return r;
}
const HK_ACT = {running: 'Laufen', walking: 'Gehen', hiking: 'Wandern', cycling: 'Radfahren', swimming: 'Schwimmen', strength: 'Krafttraining', hiit: 'HIIT', cardio: 'Cardio', elliptical: 'Crosstrainer', rowing: 'Rudern', stairs: 'Treppensteigen', yoga: 'Yoga', pilates: 'Pilates', dance: 'Tanzen', soccer: 'Fußball', basketball: 'Basketball', racket: 'Tennis', boxing: 'Boxen', core: 'Bauchtraining', stretch: 'Dehnen', other: 'Training'};
const HK_MET = {running: 9, walking: 3.5, hiking: 6, cycling: 7, swimming: 7, strength: 5, hiit: 8, cardio: 7, elliptical: 6, rowing: 7, stairs: 8, yoga: 3, pilates: 3.5, dance: 5, soccer: 7, basketball: 6.5, racket: 7, boxing: 8, core: 4, stretch: 2.5, other: 5};
async function hcPull(manual) {
  if (!HC.on()) return;
  const st = HC.status();
  if (!st.granted?.includes('READ_WEIGHT') && !st.granted?.includes('READ_STEPS')) { if (manual) toast(`Lesen ist in ${HCN} nicht erlaubt.`); return; }
  const since = D.hc.last ? D.hc.last - 3 * DAY : Date.now() - 365 * DAY;
  const r = await HC.call('healthRead', since);
  if (!r.ok) { if (manual) toast(`${HCN}: ` + r.msg); return; }
  let data; try { data = JSON.parse(r.msg); } catch (e) { return; }
  const seen = new Set(D.hc.seen); let added = 0, upd = 0;
  for (const w of data.weights || []) {
    if (w.pkg === data.self || seen.has(w.id)) continue;
    seen.add(w.id);
    if (D.weights.some(x => Math.abs(x.d - w.t) < 10 * 60e3 && Math.abs(x.kg - w.kg) < .06)) continue;
    D.weights.push({id: 'hc' + uid(), d: w.t, kg: Math.round(w.kg * 10) / 10, src: 'hc'}); added++;
  }
  D.weights.sort((a, b) => a.d - b.d);
  for (const f of data.fat || []) {
    const key = 'bf' + f.id;
    if (f.pkg === data.self || seen.has(key)) continue;
    seen.add(key);
    const near = D.weights.filter(x => Math.abs(x.d - f.t) < 30 * 60e3).sort((a, b) => Math.abs(a.d - f.t) - Math.abs(b.d - f.t))[0];
    if (near && near.bf == null) { near.bf = Math.round(f.bf * 10) / 10; upd++; }
  }
  if (Array.isArray(data.steps)) {
    if (!D.steps || typeof D.steps !== 'object') D.steps = {};
    for (const x of data.steps) if (x && x.t) D.steps[dayKey(x.t)] = Math.round(+x.n || 0);
    const keep = Date.now() - 181 * DAY;
    /* Schlüssel wie 2026-12-3 lassen sich nicht als Text vergleichen, deshalb übers Datum */
    for (const k of Object.keys(D.steps)) { const [y, m, dd] = k.split('-').map(Number); if (new Date(y, m - 1, dd).getTime() < keep) delete D.steps[k]; }
  }
  /* Bauchumfang zur Messung desselben Tages, Körpergröße nur, wenn im Profil noch keine steht */
  for (const x of data.waist || []) {
    const key = 'wa' + x.id;
    if (x.pkg === data.self || seen.has(key)) continue;
    seen.add(key);
    const near = D.weights.filter(w => dayKey(w.d) === dayKey(x.t)).sort((a, b) => Math.abs(a.d - x.t) - Math.abs(b.d - x.t))[0];
    if (near && near.waist == null) { near.waist = Math.round(x.cm * 10) / 10; upd++; }
  }
  const hgt = (data.height || [])[0];
  if (hgt && hgt.cm > 100 && hgt.cm < 250 && D.profile && !D.profile.height) D.profile.height = Math.round(hgt.cm);
  /* Trainings aus anderen Apps (Apple Watch, Fitness, Strava ...) als Aktivität oder Lauf übernehmen */
  let wk = 0;
  for (const x of data.workouts || []) {
    const key = 'wk' + x.id;
    if (x.pkg === data.self || seen.has(key) || !(x.min > 0)) continue;
    seen.add(key);
    if (D.workouts.some(w => Math.abs(w.d - x.t) < 10 * 60e3)) continue;
    const name = HK_ACT[x.act] || HK_ACT.other, min = Math.round(x.min), kcal = x.kcal > 0 ? Math.round(x.kcal) : undefined;
    if (x.act === 'running' && x.km > 0) D.workouts.push({id: 'hc' + uid(), kind: 'lauf', d: x.t, min, km: Math.round(x.km * 100) / 100, kcal, tread: !!x.indoor, src: 'hc', from: x.src || ''});
    else D.workouts.push({id: 'hc' + uid(), kind: 'akt', d: x.t, title: name, min, kcal, met: HK_MET[x.act] || 5, km: x.km > 0 ? Math.round(x.km * 100) / 100 : undefined, src: 'hc', from: x.src || ''});
    wk++;
  }
  if (wk) sortBy('workouts');
  /* Mahlzeiten aus anderen Apps (z. B. Yazio, MyFitnessPal) übernehmen */
  let fd = 0;
  for (const x of data.foods || []) {
    const key = 'fd' + x.id;
    if (x.pkg === data.self || seen.has(key) || !(x.kcal > 0)) continue;
    seen.add(key);
    if (D.foods.some(f => Math.abs(f.d - x.t) < 2 * 60e3 && Math.abs((f.kcal || 0) - x.kcal) < 3)) continue;
    const r1 = v => Math.round((v || 0) * 10) / 10;
    D.foods.push({id: 'hc' + uid(), d: x.t, meal: mealNow(x.t), n: x.name || (x.src ? `${x.src}` : 'Mahlzeit'), kcal: Math.round(x.kcal), p: r1(x.p), c: r1(x.c), f: r1(x.f), src: 'hc'});
    fd++;
  }
  if (fd) sortBy('foods');
  D.hc.seen = [...seen].slice(-4000); D.hc.last = Date.now();
  commit();
  if (added || upd || wk || fd) toast(`Aus ${HCN}: ${[added ? `${added} ${added === 1 ? 'Messung' : 'Messungen'}` : '', upd ? `${upd} ${upd === 1 ? 'Wert ergänzt' : 'Werte ergänzt'}` : '', wk ? `${wk} ${wk === 1 ? 'Training' : 'Trainings'}` : '', fd ? `${fd} ${fd === 1 ? 'Mahlzeit' : 'Mahlzeiten'}` : ''].filter(Boolean).join(', ')}`);
  else if (manual) toast(`${HCN}: nichts Neues`);
}
window.__healthStatus = st => {
  const n = (st.granted || []).length;
  if (!st.available) { toast(IOS ? 'Health ist auf diesem Gerät nicht verfügbar.' : 'Health Connect ist auf diesem Handy nicht eingebaut (ab Android 14).'); return; }
  toast(n ? `${HCN} verbunden${IOS ? '' : ` (${n} von 9 Freigaben)`}` : 'Keine Freigabe erteilt');
  if (n) { D.settings.health = true; save(); hcSyncAll(); hcPull(false); }
  if ($('#hcBox')) $('#hcBox').innerHTML = hcBoxHtml();
};
function hcBoxHtml() {
  if (!HC.supported()) return '<p class="small mute">Die Verbindung zu Health gibt es nur in der App auf dem Handy.</p>';
  const st = HC.status(), n = (st.granted || []).length;
  if (!st.available) return IOS ? '<p class="small mute">Health ist auf diesem Gerät nicht verfügbar.</p>' : `<p class="small mute">Health Connect ist auf diesem Handy nicht eingebaut. Das geht ab Android 14 (du hast Android-API ${st.sdk || '?'}).</p>`;
  return `<div class="row between" style="margin-bottom:10px"><b>${D.settings.health && n ? 'Verbunden' : 'Nicht verbunden'}</b>${IOS ? '' : chip(`${n} von 9 Freigaben`, n >= 9 ? 'check' : 'info', n >= 9 ? 'var(--teal)' : 'var(--ora)')}</div>
    ${IOS && n ? '<p class="small mute" style="margin-top:0">Freigaben änderst du in der Health-App unter Teilen > Apps > OpenReta.</p>' : ''}<p class="small mute" style="margin-top:0">Schreibt Gewicht, Körperfett, Mahlzeiten, Krafttrainings, Läufe und verbrannte Kalorien nach ${HCN}. ${IOS ? 'Liest Gewicht, Körperfett und Bauchumfang, z. B. von deiner Waagen-App, deine Schritte und Trainings aus anderen Apps wie der Apple Watch.' : 'Liest Gewicht und Körperfett, z. B. von deiner Waagen-App, und deine Schritte.'}</p>${D.settings.health && n && !st.granted.includes('READ_STEPS') ? `<p class="small" style="margin-top:0;color:var(--ora);font-weight:800">Schritte sind noch nicht freigegeben. Tipp auf „${IOS ? 'Health öffnen' : 'Freigaben'}“ und erlaube Schritte.</p>` : ''}
    <div class="two" style="margin-bottom:10px"><button class="btn ghost" style="--c:var(--teal)" id="hcConnect">${ic('heart-pulse')}${n ? (IOS ? 'Health öffnen' : 'Freigaben') : 'Verbinden'}</button><button class="btn ghost" style="--c:var(--teal)" id="hcSync" ${D.settings.health && n ? '' : 'disabled'}>${ic('refresh-cw')}Abgleichen</button></div>
    ${D.settings.health && n ? `<button class="chip preset" style="--c:var(--mute);margin-bottom:10px" id="hcOff">Verbindung in der App ausschalten</button>` : ''}`;
}

/* ---------- BMI ---------- */
const bmiOf = kg => D.profile?.height && kg ? kg / (D.profile.height / 100) ** 2 : null;
const bmiCat = b => b == null ? null : b < 18.5 ? ['Untergewicht', 'var(--fat)'] : b < 25 ? ['Normalgewicht', 'var(--teal)'] : b < 30 ? ['Übergewicht', 'var(--carb)'] : b < 35 ? ['Adipositas Grad 1', 'var(--ora)'] : b < 40 ? ['Adipositas Grad 2', 'var(--pro)'] : ['Adipositas Grad 3', 'var(--pro)'];
function bmiBar(b) {
  if (b == null) return '';
  const lo = 15, hi = 42, pos = Math.min(Math.max((b - lo) / (hi - lo), 0), 1) * 100, segs = [[15, 18.5, 'var(--fat)'], [18.5, 25, 'var(--teal)'], [25, 30, 'var(--carb)'], [30, 35, 'var(--ora)'], [35, 42, 'var(--pro)']];
  return `<div style="position:relative;margin:8px 0 2px"><div style="display:flex;height:8px;border-radius:99px;overflow:hidden">${segs.map(s => `<span style="width:${(s[1] - s[0]) / (hi - lo) * 100}%;background:${s[2]};opacity:.75"></span>`).join('')}</div><span style="position:absolute;top:-4px;left:calc(${pos}% - 8px);width:16px;height:16px;border-radius:50%;background:var(--card);border:3px solid var(--ink)"></span></div>`;
}

/* ---------- Verbrannte Kalorien durch Sport ---------- */
const weightAt = ts => { let w = null; for (const x of D.weights) if (x.d <= ts + DAY) w = x; return (w || D.weights[0])?.kg || 75; };
/* Schätzung ohne Grundumsatz (der steckt schon im Tagesziel): Krafttraining etwa 5 MET, Laufen etwa 1 kcal pro kg und km.
   Ein eingetragener Wert (z. B. von der Uhr) hat Vorrang. */
function burned(w) {
  if (w.kcal != null && w.kcal !== '' && !isNaN(+w.kcal)) return Math.round(+w.kcal);
  const kg = weightAt(w.d), h = Math.min(w.min || 0, 180) / 60;
  if (w.kind === 'lauf') {
    if (w.ek != null) return Math.round(w.ek);
    if (!w.km) return Math.round(6 * kg * h);
    const m = w.km * 1000, mpm = w.min ? m / w.min : 150;
    return Math.round(runKcal(m, (w.gain || 0) + (w.incline || 0) / 100 * m, mpm, kg));
  }
  if (w.kind === 'akt') return Math.round(Math.max((w.met || 5) - 1, 0) * kg * h);
  return Math.round((w.deload ? 3 : 4) * kg * h);
}
/* Schritte aus Health: gezählt wird nur, was über den normalen Alltag hinausgeht (der steckt schon im Tagesziel)
   und nicht schon als Lauf oder Spaziergang eingetragen ist. Gehen kostet netto etwa 0,5 kcal pro kg und km. */
const isWalk = w => w.kind === 'akt' && /spazier|wander|walk|hik|marche|randon|camin|senderi|ходьб|поход|步行|徒步|المشي/i.test(w.title || '');
const stepsOf = ts => pid() !== 'me' ? null : D.steps?.[dayKey(ts)] ?? null;
const stepBase = () => D.settings.stepBase ?? 5000;
const strideM = () => (D.profile?.height || 175) * (D.profile?.sex === 'w' ? .413 : .415) / 100;
function stepInfo(ts) {
  const n = stepsOf(ts);
  if (n == null) return null;
  const s = dayStart(ts), ws = D.workouts.filter(w => w.d >= s && w.d < s + DAY);
  const loggedKm = ws.reduce((a, w) => a + (w.kind === 'lauf' ? (w.km || (w.min || 0) * .15) : isWalk(w) ? (w.min || 0) * .08 : 0), 0);
  const st = strideM(), extraKm = Math.max(0, (n - stepBase()) * st / 1000 - loggedKm);
  return {n, extra: Math.round(extraKm * 1000 / st), km: n * st / 1000, kcal: Math.round(.5 * weightAt(ts) * extraKm)};
}
const stepKcal = ts => D.settings.stepsKcal === false ? 0 : stepInfo(ts)?.kcal || 0;
const burnedOn = d => D.workouts.filter(w => w.d >= d && w.d < d + DAY).reduce((a, w) => a + burned(w), 0) + stepKcal(d);
const burnedDay = (off = 0) => burnedOn(dayStart(Date.now()) + off * DAY);
const burnedWeek = () => { let a = 0; for (let d = weekStart(Date.now()); d <= Date.now(); d += DAY) a += burnedOn(dayStart(d + 12 * 3600e3)); return a; };
const kcalGoal = (off = 0) => macroGoals().kcal + (D.settings.addSport ? burnedDay(off) : 0);

/* ---------- Profil und Ziele ---------- */
const age = () => { const y = D.profile?.birthYear; const now = new Date().getFullYear(); return y > 1900 && y < now ? now - y : null; };
const lastW = () => D.weights[D.weights.length - 1] || null;
const firstW = () => D.weights[0] || null;
const lastBfEntry = () => [...D.weights].reverse().find(x => x.bf);
function macroGoals() {
  const g = D.goals, kcal = g.kcal || 2000, p = g.p || 0;
  const f = g.f > 0 ? g.f : Math.round(kcal * .3 / 9);
  const c = g.c > 0 ? g.c : Math.max(Math.round((kcal - p * 4 - f * 9) / 4), 0);
  return {kcal, p, c, f};
}
function suggestGoals(kg, cm, a, sex) {
  if (!kg) return {kcal: 2000, p: 140};
  const bmr = 10 * kg + 6.25 * (cm || 175) - 5 * (a || 35) + (sex === 'w' ? -161 : 5);
  const kcal = Math.max(Math.round((bmr * 1.45 - 500) / 50) * 50, sex === 'w' ? 1300 : 1500);
  return {kcal, p: Math.min(Math.round(kg * 1.8 / 5) * 5, 220)};
}

/* ---------- Injektionen und Vial ---------- */
const KA = 2;
/* Wirkstoffe: Farbe, Kurzname, typische Halbwertszeit in Tagen */
/* Wirkstoffe und Peptide. half = Halbwertszeit in Tagen, nur wo Studien sie verlässlich belegen.
   Ohne half (oder kürzer als 1 Tag) gibt es keine Spiegel-Kurve, nur Tagebuch, Vial und Einheiten.
   Quellen: Cagrilintide 159 bis 195 h (Enebo et al., Lancet 2021), CJC-1295 mit DAC 5,8 bis 8,1 Tage (Teichman et al., JCEM 2006). */
const CMPS = {
  reta: {n: 'Retatrutide', s: 'Reta', c: '#7c5cf0', g: ['#8f93ff', '#9d5cf0'], half: 6, cat: 'glp', inc: 1},
  tirz: {n: 'Tirzepatid', s: 'Tirz', c: '#0d9f8f', g: ['#5eead4', '#14b8a6'], half: 5, cat: 'glp', inc: 1, a: 'mounjaro zepbound'},
  sema: {n: 'Semaglutid', s: 'Sema', c: '#0b8fd6', g: ['#7dd3fc', '#0ea5e9'], half: 7, cat: 'glp', inc: 1, a: 'ozempic wegovy'},
  cagri: {n: 'Cagrilintide', s: 'Cagri', c: '#d63f7a', half: 7.5, cat: 'glp', a: 'amylin cagrisema'},
  mazdu: {n: 'Mazdutide', s: 'Mazdu', c: '#3b6fd8', cat: 'glp', inc: 1},
  survo: {n: 'Survodutide', s: 'Survo', c: '#0f8a6c', cat: 'glp', inc: 1},
  tesa: {n: 'Tesamorelin', s: 'Tesa', c: '#e0752c', short: 1, cat: 'gh', a: 'egrifta'},
  cjcdac: {n: 'CJC-1295 mit DAC', s: 'CJC DAC', c: '#c9547e', half: 7, cat: 'gh'},
  cjc: {n: 'CJC-1295 ohne DAC', s: 'CJC', c: '#b0458f', short: 1, cat: 'gh', a: 'mod grf 1-29'},
  ipa: {n: 'Ipamorelin', s: 'Ipa', c: '#8a52d6', short: 1, cat: 'gh'},
  serm: {n: 'Sermorelin', s: 'Serm', c: '#6a6fd8', short: 1, cat: 'gh'},
  bpc: {n: 'BPC-157', s: 'BPC', c: '#2e9e5b', cat: 'heal'},
  tb: {n: 'TB-500', s: 'TB-500', c: '#3c8f8f', cat: 'heal', a: 'thymosin beta'},
  wolv: {n: 'Wolverine (BPC + TB)', s: 'Wolverine', c: '#c79a1c', cat: 'heal', a: 'bpc tb500 blend'},
  ghk: {n: 'GHK-Cu', s: 'GHK-Cu', c: '#2a7fb8', cat: 'heal', a: 'copper kupfer'},
  aod: {n: 'AOD-9604', s: 'AOD', c: '#d1563a', cat: 'other'},
  motsc: {n: 'MOTS-c', s: 'MOTS-c', c: '#9b6a2f', cat: 'other'},
  pt141: {n: 'PT-141', s: 'PT-141', c: '#c43d5c', short: 1, cat: 'other', a: 'bremelanotide'},
  kiss: {n: 'Kisspeptin', s: 'Kiss', c: '#d65fa8', short: 1, cat: 'other'},
  epi: {n: 'Epitalon', s: 'Epitalon', c: '#5f7fa0', cat: 'other'},
  nad: {n: 'NAD+', s: 'NAD+', c: '#4e8f3a', cat: 'other'}
};
const CMP_CATS = [['glp', 'Abnehmen (GLP-1 und Co.)'], ['gh', 'Wachstumshormon-Achse'], ['heal', 'Regeneration'], ['other', 'Weitere'], ['own', 'Eigene']];
const lighten = (hex, f = .45) => { const n = parseInt(hex.slice(1), 16), m = x => Math.round(x + (255 - x) * f); return '#' + [n >> 16, n >> 8 & 255, n & 255].map(m).map(x => x.toString(16).padStart(2, '0')).join(''); };
for (const v of Object.values(CMPS)) if (!v.g) v.g = [lighten(v.c), v.c];
const CMP_KEYS = Object.keys(CMPS);
const BUILTIN = CMP_KEYS.length;
/* Eigene Peptide aus den Einstellungen dazunehmen */
function regCustomCmps() {
  for (const k of CMP_KEYS.splice(BUILTIN)) delete CMPS[k];
  for (const x of D.settings.cmps || []) { CMPS[x.k] = {n: x.n, s: x.n.length > 12 ? x.n.slice(0, 11) + '…' : x.n, c: x.c, g: [lighten(x.c), x.c], half: +x.half || 0, cat: 'own', own: 1}; CMP_KEYS.push(x.k); }
}
regCustomCmps();
const cmpOf = x => x && CMPS[x.cmp] ? x.cmp : 'reta';
const cmpHalf = k => k === 'reta' ? (D.settings.half || 6) : (+D.settings['half_' + k] || CMPS[k]?.half || 0);
const hasCurve = k => cmpHalf(k) >= 1;
const usedCmps = () => { const u = new Set([...D.inj.map(cmpOf), ...D.vials.filter(v => v.active).map(cmpOf)]); return CMP_KEYS.filter(k => u.has(k)); };
const curveCmps = () => usedCmps().filter(hasCurve);
const incCount = () => new Set(activeVials().map(cmpOf).filter(k => CMPS[k].inc)).size;
const multiCmp = () => usedCmps().length > 1;
const cmpCol = k => k === 'reta' && !multiCmp() ? '#6166f5' : CMPS[k].c;
const amount = (Dm, t, k) => {
  if (t < 0 || !hasCurve(k)) return 0;
  const ke = Math.LN2 / cmpHalf(k);
  return Dm * KA / (KA - ke) * (Math.exp(-ke * t) - Math.exp(-KA * t));
};
const level = (ts, k) => D.inj.reduce((s, i) => s + (i.d <= ts && (!k || cmpOf(i) === k) ? amount(i.mg, (ts - i.d) / DAY, cmpOf(i)) : 0), 0);
const lastInj = () => D.inj[D.inj.length - 1] || null;
/* Ganze Sätze mit Platzhalter {n}, damit die Übersetzung die Wortstellung selbst wählen kann */
const fmtN = (t, n) => t.replace('{n}', n);
/* Bewusst ausgelassene Dosen und Pausen: verschieben die nächste Fälligkeit, ohne als Injektion zu zählen */
const SKIP_REASONS = [['interval', 'Intervall-Plan'], ['side', 'Nebenwirkungen'], ['travel', 'Urlaub oder Reise'], ['break', 'Bewusste Pause'], ['other', 'Sonstiges']];
const skipReason = k => SKIP_REASONS.find(r => r[0] === k)?.[1] || '';
const activePause = (t = Date.now()) => D.skips.find(s => s.kind === 'pause' && s.d <= t && (!s.until || s.until > t)) || null;
const atHour = ts => { const d = new Date(ts); d.setHours(D.settings.remindHour ?? 9, 0, 0, 0); return d.getTime(); };
const nextDue = () => {
  const l = lastInj(), iv = (D.settings.interval || 7) * DAY, now = Date.now(), p = activePause(now);
  if (p) return p.until || null;
  if (!l) return null;
  let due = l.d + iv;
  for (const s of D.skips) {
    if (s.d <= l.d) continue;
    if (s.kind === 'skip') due = Math.max(due, s.d + iv);
    else if (s.until && s.until <= now) due = Math.max(due, s.until);
  }
  return atHour(due);
};
const countdown = ts => {
  if (ts == null) return 'Pause';
  const n = Math.round((dayStart(ts) - dayStart(Date.now())) / DAY);
  return n < -1 ? fmtN('seit {n} Tagen fällig', -n) : n === -1 ? 'seit gestern fällig' : n === 0 ? 'heute' : n === 1 ? 'morgen' : fmtN('in {n} Tagen', n);
};
const daysAgo = n => n === 0 ? 'heute' : n === 1 ? 'gestern' : fmtN('vor {n} Tagen', n);
const pauseText = p => p.until ? fmtN('Pause bis {n}', fdate(p.until)) : 'Pause ohne Enddatum';
const dueBig = () => activePause() ? 'Pause' : countdown(nextDue());
const dueSub = () => { const p = activePause(); if (p) return pauseText(p); const d = nextDue(); return d ? fdate(d) : ''; };
const activeVials = () => { const a = D.vials.filter(v => v.active); return CMP_KEYS.flatMap(k => a.filter(v => cmpOf(v) === k)); };
const activeVial = () => { const a = activeVials(); return a.find(v => v.id === U.vialSel) || a[0] || null; };
const vialFor = k => activeVials().find(v => cmpOf(v) === k) || null;
/* Wie viel mg eine Injektion aus einem Vial nimmt (bei aufgeteilten Injektionen aus parts) */
const injFrom = (i, v) => i.parts ? i.parts.filter(p => p.vial === v.id).reduce((s, p) => s + p.mg, 0) : i.vial === v.id ? i.mg : 0;
const UNIT = LANG === 'de' ? 'E' : 'U';
const injUnits = i => i.parts ? i.parts.map(p => fmt(p.units)).join(' + ') : i.units ? fmt(i.units) : '';
const vialOwn = v => allInj().reduce((s, i) => s + injFrom(i, v), 0);
const vialOuts = v => (D.outs || []).filter(o => o.vial === v.id);
const vialUsed = v => vialOwn(v) + vialOuts(v).reduce((s, o) => s + o.mg, 0) + (v.adj || 0);
const OUT_KINDS = {share: ['Für jemand anderen', 'users', 'var(--teal)'], waste: ['Verworfen', 'trash-2', 'var(--ora)'], other: ['Sonstiges', 'circle-minus', 'var(--mute)']};
/* Haltbarkeit: Tage bis zum Datum, das beim Anmischen festgelegt wurde */
const expDays = v => v && v.exp ? Math.round((dayStart(v.exp) - dayStart(Date.now())) / DAY) : null;
const expText = n => n === null ? '' : n < 0 ? (n === -1 ? 'seit gestern abgelaufen' : fmtN('seit {n} Tagen abgelaufen', -n)) : n === 0 ? 'läuft heute ab' : n === 1 ? 'läuft morgen ab' : fmtN('noch {n} Tage haltbar', n);
/* Verbrauch pro Woche aus dem Vial (du und andere), über die letzten 4 Wochen */
function vialWeekly(v) {
  const since = Math.max(Date.now() - 28 * DAY, v.mixed || 0), days = Math.max((Date.now() - since) / DAY, 7);
  const own = D.inj.filter(i => i.d >= since).reduce((s, i) => s + injFrom(i, v), 0);
  const others = vialOuts(v).filter(o => o.kind === 'share' && o.d >= since).reduce((s, o) => s + o.mg, 0) + (HIDDEN.inj || []).filter(i => i.d >= since).reduce((s, i) => s + injFrom(i, v), 0);
  return {own: own / days * 7, others: others / days * 7, total: (own + others) / days * 7};
}
const vialLeft = v => Math.max(v.total - vialUsed(v), 0);
const conc = v => v.total / v.water;
/* Nächste Stelle im Wechsel, ausgehend von der zuletzt gespritzten Stelle (Injektionen ohne Stelle zählen nicht) */
const nextSite = () => { const l = [...D.inj].reverse().find(i => i.d <= Date.now() + DAY && SITE_IDS.includes(i.site)); const i = l ? SITE_IDS.indexOf(l.site) : -1; return SITE_IDS[(i + 1) % SITE_IDS.length]; };
let reminderKey = '';
function syncReminder() {
  const ids = multiP() ? D.people.map(x => x.id) : [pid()];
  const plan = ids.map((id, n) => withPerson(id, () => ({id, nid: id === 'me' ? 1 : 40 + n, due: nextDue(), l: lastInj(), pause: !!activePause()})));
  const on = !!D.settings.remind;
  const key = on ? plan.map(x => `${x.id}:${x.due}`).join(',') : 'off';
  if (key === reminderKey) return;
  reminderKey = key;
  for (let n = 0; n < 8; n++) Native.cancel(40 + n);
  if (!on) { Native.cancel(1); return; }
  for (const x of plan) {
    if (!x.due) { Native.cancel(x.nid); continue; }
    const who = multiP() ? `${pName(x.id)}: ` : '';
    if (x.pause || !x.l) Native.schedule(x.nid, x.due, who + 'Pause endet', 'Heute endet deine eingetragene Pause. Trag die nächste Injektion ein, wenn du weitermachst, oder verlängere die Pause.');
    else Native.schedule(x.nid, x.due, who + 'Injektion fällig', `Heute ist deine nächste Injektion dran. Zuletzt ${fmt(x.l.mg, 2)} mg, ${siteLabel(x.l.site) || 'Stelle frei'}.`);
  }
}
/* Erinnerung an das Haltbarkeitsdatum des aktiven Vials: 2 Tage vorher und am Tag selbst */
let expKey = '';
/* Monatsfoto: Erinnerung am 1. des nächsten Monats */
let photoKey = '';
function syncPhotoReminder() {
  const on = D.settings.remind && D.settings.photoRemind !== false && D.profile;
  const n = new Date(); const at = new Date(n.getFullYear(), n.getMonth() + 1, 1, D.settings.remindHour ?? 9, 30).getTime();
  const key = on ? `${at}` : 'off';
  if (key === photoKey) return; photoKey = key;
  Native.cancel(5); if (on) Native.schedule(5, at, 'Monatsfoto', 'Neuer Monat: Zeit für deine Fortschrittsfotos. Gleiches Licht und gleiche Pose, dann kannst du gut vergleichen.');
}
function syncExpReminder() {
  const v = D.vials.find(x => x.active), on = D.settings.remind && v && v.exp;
  const key = on ? `${v.id}-${v.exp}-${D.settings.remindHour}` : 'off';
  if (key === expKey) return;
  expKey = key;
  Native.cancel(3); Native.cancel(4);
  if (!on) return;
  const at = (ts, back) => { const d = new Date(dayStart(ts) - back * DAY); d.setHours(D.settings.remindHour ?? 9, 0, 0, 0); return d.getTime(); };
  const label = `${fmt(v.total)} mg Vial vom ${new Date(v.mixed).toLocaleDateString(LOC, {day: 'numeric', month: 'short'})}`;
  if (at(v.exp, 2) > Date.now()) Native.schedule(3, at(v.exp, 2), 'Vial läuft bald ab', `${label}: haltbar bis ${fdate(v.exp)}. Rest ${fmt(vialLeft(v), 2)} mg.`);
  if (at(v.exp, 0) > Date.now()) Native.schedule(4, at(v.exp, 0), 'Vial läuft heute ab', `${label}: heute ist das Haltbarkeitsdatum. Neues Vial einplanen.`);
}

/* ---------- Aktivität, Serie, Abzeichen ---------- */
function activeDays() {
  const s = new Set();
  for (const k of ['inj', 'weights', 'foods', 'workouts', 'checks']) for (const x of D[k] || []) s.add(dayKey(x.d));
  return s;
}
function streak() {
  const s = activeDays(); let n = 0; let t = Date.now();
  if (!s.has(dayKey(t))) t -= DAY;
  while (s.has(dayKey(t))) { n++; t -= DAY; }
  return n;
}
function bestStreak() {
  const days = [...activeDays()].map(k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).getTime(); }).sort((a, b) => a - b);
  let best = 0, cur = 0, prev = null;
  for (const d of days) { cur = prev !== null && Math.round((d - prev) / DAY) === 1 ? cur + 1 : 1; best = Math.max(best, cur); prev = d; }
  return best;
}
function proteinDays() {
  const by = {};
  for (const f of D.foods) by[dayKey(f.d)] = (by[dayKey(f.d)] || 0) + (f.p || 0);
  const goal = macroGoals().p;
  return Object.values(by).filter(v => goal > 0 && v >= goal).length;
}
function badges() {
  const strength = D.workouts.filter(w => w.kind === 'kraft').length, runs = D.workouts.filter(w => w.kind === 'lauf').length;
  const loss = firstW() && lastW() ? firstW().kg - lastW().kg : 0;
  const best = bestStreak(), pdays = proteinDays();
  const any = D.inj.length + D.weights.length + D.foods.length + D.workouts.length;
  return [
    ['flag', 'Los geht\'s', 'var(--teal)', 'Ersten Eintrag gemacht.', Math.min(any, 1), 1],
    ['flame', '7 Tage', 'var(--ora)', '7 Tage am Stück etwas eingetragen.', best, 7],
    ['dumbbell', 'Erstes Training', 'var(--vio)', 'Erstes Krafttraining abgeschlossen.', strength, 1],
    ['arrow-down-circle', 'Minus 5 kg', 'var(--ind)', '5 kg weniger als bei der ersten Messung.', Math.max(loss, 0), 5],
    ['zap', 'Eiweiß-Profi', 'var(--pro)', 'An 7 Tagen das Eiweißziel erreicht.', pdays, 7],
    ['syringe', 'Dranbleiben', 'var(--ind)', '4 Injektionen eingetragen.', D.inj.length, 4],
    ['trophy', '10 Trainings', '#e2a400', '10 Krafttrainings abgeschlossen.', strength, 10],
    ['footprints', '10 Läufe', 'var(--teal)', '10 Läufe eingetragen.', runs, 10],
    ['award', 'Minus 10 kg', 'var(--vio)', '10 kg weniger als bei der ersten Messung.', Math.max(loss, 0), 10],
    ['utensils', '100 Mahlzeiten', 'var(--ora)', '100 Mahlzeiten eingetragen.', D.foods.length, 100],
    ['flame-kindling', '30 Tage', '#e0453a', '30 Tage am Stück etwas eingetragen.', best, 30],
    ['medal', '50 Trainings', '#e2a400', '50 Krafttrainings abgeschlossen.', strength, 50]
  ].map(b => ({icon: b[0], name: b[1], col: b[2], desc: b[3], have: b[4], need: b[5], done: b[4] >= b[5]}));
}

/* ---------- Training: Startgewichte und Steigerung ---------- */
const perHand = e => /Kurzhantel|pro Hand|pro Arm|pro Seite/.test(e.eq + e.tip);
const incFor = id => { const e = DATA.ex[id]; if (e.bw) return 0; const own = D.train.step?.[id]; if (own > 0) return own; return IMP() ? fromU(e.co && e.lo && !perHand(e) ? 10 : 5, 'kg') : perHand(e) ? 2 : (e.co && e.lo ? 5 : 2.5); };
/* Gewichtsschritte: metrisch 1 kg (Kurzhanteln) bzw. 2,5 kg, imperial 5 lb */
const wStep = e => IMP() ? fromU(5, 'kg') : perHand(e) ? 1 : 2.5;
/* Muskelmasse der Waage: Werte über ~55 % des Gewichts sind meist „Muskelmasse“ (fast fettfreie Masse), darunter Skelettmuskel */
const lastMuEntry = () => [...D.weights].reverse().find(x => x.mu > 0) || null;
const leanFromMu = (mu, kg) => mu / kg > .55 ? mu * 1.05 : mu / .53;
const effWeight = () => {
  const w = lastW(); if (!w) return null;
  const ref = D.profile?.sex === 'w' ? .75 : .85, mu = lastMuEntry(), bf = lastBfEntry()?.bf;
  if (mu) return Math.min(leanFromMu(mu.mu, mu.kg) / ref, w.kg);
  return bf ? Math.min(w.kg * (1 - bf / 100) / ref, w.kg) : Math.min(w.kg, 100);
};
const strengthFactor = () => {
  let f = D.profile?.sex === 'w' ? .6 : 1;
  if (D.train.level) f *= 1.35;
  const a = age(); if (a) { if (a >= 60) f *= .75; else if (a >= 45) f *= .85; }
  return f;
};
const stepOf = id => D.train.step?.[id] > 0 ? D.train.step[id] : wStep(DATA.ex[id]);
const isBar = id => typeof BAR !== 'undefined' && BAR.includes(id);
const barKg = id => id === 'bbcurl' || id === 'bbskull' ? 10 : 20;
const startWeight = id => {
  const e = DATA.ex[id], ew = effWeight(); if (!e || e.bw || !ew) return null;
  const step = stepOf(id);
  return Math.max(Math.round(ew * e.r * strengthFactor() / step) * step, step, isBar(id) ? barKg(id) : 0);
};
/* Eigene Angabe „schaffe ich“ (Gewicht × Wdh.) in ein Arbeitsgewicht für eine Ziel-Wiederholungszahl umrechnen (Epley) */
const rm1 = (w, r) => r <= 1 ? w : w * (1 + r / 30);
const fromKnown = (id, reps) => {
  const k = D.train.known?.[id]; if (!k || !(k.w > 0) || !(k.r > 0)) return null;
  const step = stepOf(id), w = rm1(k.w, k.r) / (1 + reps / 30);
  return Math.max(Math.floor(w / step + 1e-6) * step, step);
};
/* Scheibenrechner für Langhantel-Übungen: was pro Seite auf die Stange kommt */
const plates = (id, w) => {
  if (!isBar(id) || !(w > 0)) return '';
  const imp = IMP(), W = imp ? toU(w, 'kg') : w, bar = imp ? (barKg(id) === 10 ? 25 : 45) : barKg(id);
  let side = (W - bar) / 2; if (side < .01) return fmtN('Nur die Stange ({n})', `${fmt(bar)} ${imp ? 'lb' : 'kg'}`);
  const out = []; for (const p of imp ? [45, 35, 25, 10, 5, 2.5] : [25, 20, 15, 10, 5, 2.5, 1.25]) while (side >= p - .01) { out.push(p); side -= p; }
  return out.length ? fmtN('Pro Seite: {n}', out.map(p => fmt(p, 2)).join(' + ')) + ` (${fmtN('Stange {n}', `${fmt(bar)} ${imp ? 'lb' : 'kg'}`)})` : '';
};
/* Block mit steigender Anstrengung: anfangs mehr Reserve, kurz vor der leichteren Woche am härtesten */
const blockRir = () => {
  const st = deloadState(); if (!st.every || st.on) return null;
  const m = Math.max(st.every - 1, 1), n = Math.min((st.weeks || 0) + 1, m);
  return {n, m, rir: n <= m / 3 ? 3 : n <= 2 * m / 3 ? 2 : 1};
};
/* Im Training: Satz klar zu leicht (deutlich über dem Bereich oder viel Reserve) → folgende Sätze schwerer */
function bumpUp(ei, si) {
  const ex = D.session.ex[ei], st = ex.sets[si], e = DATA.ex[ex.id]; if (!e || e.bw || !(st.w > 0) || D.session.deload) return;
  const pl = plannedFor(ex.id, ex.sets.length), easy = st.r >= pl.r[1] + 2 || (st.rir !== '' && st.rir != null && st.rir >= 5 && st.r >= pl.r[0]);
  if (!easy) return;
  const step = stepOf(ex.id), est = rm1(st.w, st.rir > 0 ? st.r + st.rir : st.r) / (1 + (pl.r[0] + 2) / 30);
  const nw = Math.max(Math.floor(est / step + 1e-6) * step, st.w + incFor(ex.id) || st.w + step);
  let n = 0; for (const x of ex.sets.slice(si + 1)) if (!x.done && x.w <= st.w) { x.w = nw; x.r = pl.r[0]; n++; }
  if (n) { ex.bumped = nw; toast(fmtN('Stark! Nächste Sätze mit {n}', `${fmt(toU(nw, 'kg'), 1)} ${IMP() ? 'lb' : 'kg'}`)); }
}
/* Pausenlänge mit Faktor aus den Feineinstellungen (z. B. doppelt mit Trainingspartner) */
const restSec = id => Math.round(plannedFor(id).rest * (D.train.restMul || 1));
const restLabel = sec => { const s = Math.round(sec * (D.train.restMul || 1)); return s % 60 ? `${Math.floor(s / 60)}:${pad2(s % 60)} min` : `${s / 60} min`; };
const lastDate = id => { for (let i = D.workouts.length - 1; i >= 0; i--) { const w = D.workouts[i]; if (w.kind === 'kraft' && (w.sets || []).some(x => x.ex === id)) return w.d; } return 0; };
const plannedFor = (id, sets = 3) => { const e = DATA.ex[id]; if (e.bw) return e.co ? {sets, r: D.train.level ? [6, 12] : [4, 10], rest: 120} : {sets, r: [12, 20], rest: 60}; return e.co ? {sets, r: D.train.level ? [6, 10] : [8, 12], rest: 120} : {sets, r: [10, 15], rest: 75}; };
function lastSets(id) {
  for (let i = D.workouts.length - 1; i >= 0; i--) {
    const w = D.workouts[i]; if (w.kind !== 'kraft') continue;
    const s = (w.sets || []).filter(x => x.ex === id); if (s.length) return s;
  }
  return [];
}
function suggest(id, sets = 3) {
  const e = DATA.ex[id], pl = plannedFor(id, sets), inc = incFor(id), kn = D.train.known?.[id];
  /* Neue eigene Angabe schlägt alte Trainingsdaten */
  const last = kn && kn.d > lastDate(id) ? [] : lastSets(id);
  if (!last.length && kn && kn.w > 0 && !e.bw) {
    const w = fromKnown(id, pl.r[0] + 1);
    return {w, text: fmtN('Aus deiner Angabe ({n}):', `${fmt(kn.w)} kg × ${kn.r}`) + ` ${fmt(w)} kg${perHand(e) ? ' pro Hand' : ''} ` + fmtN('für {n} Wdh.', `${pl.r[0]} bis ${pl.r[1]}`) + ' Schaffst du mehr, geht es beim nächsten Satz hoch.'};
  }
  if (!last.length) {
    if (e.bw) return {w: 0, text: `Erstes Mal: ${pl.r[0]} bis ${pl.r[1]} saubere Wiederholungen mit eigenem Körpergewicht.`};
    const w = startWeight(id);
    return w ? {w, text: `Startvorschlag ${fmt(w)} kg${perHand(e) ? ' pro Hand' : ''}. Geräte unterscheiden sich: Schaffst du mehr als ${pl.r[1] + 3} Wdh., nimm mehr. Schaffst du keine ${pl.r[0]}, nimm weniger.`}
      : {w: 0, text: `Trag dein Gewicht ein, dann gibt es einen Startvorschlag. Bis dahin ein Gewicht, mit dem ${pl.r[1]} Wdh. sauber gehen.`};
  }
  const top = Math.max(...last.map(x => x.w)), work = last.filter(x => x.w >= top - .01), reps = work.map(x => x.r).join(', ');
  const rirs = work.map(x => x.rir).filter(x => x != null && x !== ''), rir = rirs.length ? rirs.reduce((a, b) => a + +b, 0) / rirs.length : null;
  const rirTxt = rir != null ? `, im Schnitt ${fmt(rir)} Wdh. Reserve` : '';
  if (e.bw && top === 0) return {w: 0, text: `Letztes Mal ${reps} Wdh.${rirTxt}. Versuch heute in jedem Satz 1 mehr.`};
  if (work.some(x => x.r >= pl.r[1] + 4) || (rir != null && rir >= 4 && work.every(x => x.r >= pl.r[0]))) { const best = Math.max(...work.map(x => x.r + (rir != null ? Math.min(rir, 6) : 0))), step = stepOf(id), n = Math.max(top + 2 * inc, Math.floor(rm1(top, best) / (1 + (pl.r[0] + 1) / 30) / step + 1e-6) * step); return {w: n, text: `Letztes Mal deutlich zu leicht (${reps} Wdh.${rirTxt}). Heute ${fmt(n)} kg.`}; }
  if (work.length >= pl.sets && work.every(x => x.r >= pl.r[1])) { const n = top + inc; return {w: n, text: `Alle Sätze mit ${pl.r[1]} Wdh. geschafft${rirTxt}. Heute ${fmt(n)} kg und wieder bei ${pl.r[0]} Wdh. starten.`}; }
  /* Nicht automatisch runtergehen: beim Gewicht bleiben und sich in den Bereich hocharbeiten */
  if (work.every(x => x.r < pl.r[0]) && top > inc) return {w: top, text: `Letztes Mal ${fmt(top)} kg mit ${reps} Wdh. Bleib dran und arbeite dich auf ${pl.r[0]} Wdh. hoch, dann geht es weiter rauf.`};
  if (rir != null && rir >= 3 && inc) { const n = top + inc; return {w: n, text: `Letztes Mal ${reps} Wdh. mit viel Reserve${rirTxt}. Heute ${fmt(n)} kg.`}; }
  return {w: top, text: `Letztes Mal ${fmt(top)} kg mit ${reps} Wdh.${rirTxt}. Gleiches Gewicht, Ziel: 1 Wdh. mehr pro Satz${D.train.rir ? ', 1 bis 2 Wdh. Reserve' : ''}.`};
}
function exHistory(id) {
  const days = {};
  for (const w of D.workouts) if (w.kind === 'kraft') for (const s of w.sets || []) if (s.ex === id && s.w > 0 && s.r > 0) {
    const k = dayKey(w.d), rm = s.r === 1 ? s.w : s.w * (1 + s.r / 30);
    if (!days[k]) days[k] = {d: w.d, rm: 0, w: 0};
    days[k].rm = Math.max(days[k].rm, rm); days[k].w = Math.max(days[k].w, s.w);
  }
  return Object.values(days).sort((a, b) => a.d - b.d);
}
const ALT_GROUPS = [['legpress', 'hack', 'smithsquat', 'lunges', 'bbsquat', 'goblet'], ['legext'], ['legcurl', 'lyingcurl', 'rdl'], ['glute', 'abductor', 'bbhip'], ['adductor'], ['calf', 'dbcalf'], ['chestpress', 'inclinepress', 'dbbench', 'bbbench', 'bbincline'], ['fly', 'cablefly', 'dbfly'], ['shoulderpress', 'dbpress', 'ohp'], ['lateral', 'cablelateral', 'dblateral'], ['revfly', 'facepull', 'dbrevfly'], ['latpull', 'closelat', 'pullup'], ['seatedrow', 'cablerow', 'dbrow', 'bbrow'], ['hyperext', 'backext', 'rdl', 'deadlift'], ['bicepsmachine', 'cablecurl', 'dbcurl', 'bbcurl'], ['pushdown', 'overheadtri', 'dipmachine', 'dips', 'dbtri', 'bbskull'], ['abmachine', 'cablecrunch', 'legraise', 'crunch']];
const alternatives = id => [...new Set(ALT_GROUPS.filter(g => g.includes(id)).flat())].filter(x => x !== id && avail(x));

