/* ---------- Andere Aktivitäten (EMS, Rad, Schwimmen …) ---------- */
/* MET-Werte grob nach dem Compendium of Physical Activities. Verbrannt wird (MET − 1) × kg × Stunden, also ohne Grundumsatz. */
const ACTS = [
  ['EMS-Training', 'zap', 5.5, 20], ['Radfahren locker', 'bike', 4, 45], ['Radfahren zügig', 'bike', 8, 45], ['Spinning', 'bike', 8.5, 45],
  ['Schwimmen locker', 'waves', 6, 30], ['Schwimmen zügig', 'waves', 9.8, 30], ['Spazieren', 'footprints', 3.5, 45], ['Wandern', 'mountain', 6, 90],
  ['Fußball', 'trophy', 7, 60], ['Tennis oder Padel', 'circle-dot', 7, 60], ['Basketball', 'circle-dot', 6.5, 60], ['Boxen, Kampfsport', 'swords', 9, 60],
  ['HIIT oder Zirkel', 'timer', 8, 30], ['Crosstrainer', 'activity', 5, 30], ['Rudergerät', 'ship', 7, 30], ['Treppensteigen', 'trending-up', 9, 20],
  ['Seilspringen', 'repeat', 11, 15], ['Tanzen', 'music', 5, 60], ['Yoga', 'flower-2', 2.5, 60], ['Pilates', 'person-standing', 3, 45]
];
const actByName = n => ACTS.find(a => a[0].toLowerCase() === String(n || '').toLowerCase());
const actKcal = (met, min, kg = weightAt(Date.now())) => Math.round(Math.max(met - 1, 0) * kg * min / 60);

function actView() {
  const list = D.workouts.filter(w => w.kind === 'akt').slice(-15).reverse(), kg = weightAt(Date.now());
  return `<section class="card">${head('Andere Aktivitäten', 'sparkles', 'var(--vio)')}
      <p class="small mute" style="margin-top:0">EMS, Radfahren, Schwimmen, Fußball und alles andere. Die Kalorien zählen bei „Verbrannt“ mit.</p>
      <div class="two" style="gap:10px"><button class="btn" style="--c:var(--vio)" id="actChat">${ic('message-circle')}Per Chat</button><button class="btn" style="--c:var(--ind)" id="actPaste">${ic('clipboard-paste')}KI-Antwort</button></div>
      <p class="small mute" style="margin:8px 0 0">„KI-Antwort“: Antwort von Claude, ChatGPT oder einer anderen KI einfügen, die App übernimmt die Werte.</p>
    </section>
    <section class="card">${head('Schnell auswählen', 'list', 'var(--ind)', '<span class="small mute">Schätzung für dich</span>')}
      <div class="acts">${ACTS.map((a, i) => `<button data-act="${i}">${ic(a[1])}<b>${esc(a[0])}</b><span>${a[3]} min, ca. ${actKcal(a[2], a[3], kg)} kcal</span></button>`).join('')}</div>
    </section>
    ${list.length ? `<section class="card">${head('Zuletzt', 'history', 'var(--vio)')}${list.map(w => `<div class="item" data-aedit="${w.id}" role="button" tabindex="0">${tile(w.icon || actByName(w.title)?.[1] || 'sparkles', 'var(--vio)')}<div style="flex:1"><b>${esc(w.title || 'Aktivität')}</b><div class="small mute">${fdate(w.d)}, ${fmt(w.min || 0, 0)} min</div></div><b class="num" style="color:var(--ora)">${fmt(burned(w), 0)} kcal</b></div>`).join('')}</section>` : ''}`;
}
function actSheet(item, preset) {
  const a = preset || actByName(item?.title);
  formSheet({title: item ? 'Aktivität ändern' : 'Aktivität eintragen', col: 'var(--vio)', fields: [
    {id: 'title', l: 'Was', type: 'text', v: item?.title ?? a?.[0] ?? '', ph: 'z. B. EMS-Training'}, {id: 'd', l: 'Zeitpunkt', type: 'datetime', v: item ? item.d : Date.now()},
    {id: 'min', l: 'Dauer', u: 'min', v: item?.min ?? a?.[3] ?? 30}, {id: 'kcal', l: 'Verbrannt', u: 'kcal', v: item?.kcal, ph: a ? 'leer = Schätzung' : 'z. B. 200'}],
    extra: `<p class="small mute">${a || item?.met ? 'Leer lassen für die Schätzung aus Dauer und Gewicht. Ein Wert von deiner Uhr oder vom Studio hat Vorrang.' : 'Ohne Wert schätzt die App etwa 4 kcal pro Minute bei mittlerer Anstrengung. Genauer geht es per Chat.'}</p>`,
    onSave: x => {
      if (!x.title) { toast('Bitte eintragen, was du gemacht hast.'); return false; }
      if (!x.min) { toast('Bitte die Dauer eintragen.'); return false; }
      const pa = actByName(x.title) || a;
      const e = {d: x.d, title: x.title, min: x.min, kcal: x.kcal == null ? undefined : Math.round(x.kcal), met: pa?.[2] ?? item?.met ?? 5, icon: pa?.[1] ?? item?.icon};
      let entry = item;
      if (item) Object.assign(item, e); else { entry = {id: uid(), kind: 'akt', ...e}; D.workouts.push(entry); }
      sortBy('workouts'); hcPush([hcWorkout(entry)]);
    },
    onDelete: item ? () => { D.workouts = D.workouts.filter(w => w !== item); hcDel('workout', item.id); } : null});
}
function actChatSheet() {
  if (!aiReady()) return noKeySheet('sport');
  sheet(`<h2 class="sh">Sport per Chat</h2><p class="mute" style="margin-top:-6px">Schreib, was du gemacht hast, gern mit Dauer und Intensität.</p>
    <textarea id="actText" placeholder="z. B. 20 min EMS-Training, mittlere Stufe, danach 15 min Rad"></textarea>
    <button class="btn" style="--c:var(--vio)" id="actGo">${ic('sparkles')}Kalorien schätzen</button>`);
  $('#actText').focus();
  $('#actGo').onclick = () => { const t = $('#actText').value.trim(); if (!t) { toast('Bitte etwas eintragen.'); return; } actAnalyze(t); };
}
async function aiJSON(prompt) {
  if (WEB && Cloud.sample) return Cloud.sample.json(prompt);
  const res = await xfetch('https://api.anthropic.com/v1/messages', {method: 'POST', headers: {'content-type': 'application/json', 'x-api-key': D.settings.apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true'}, body: JSON.stringify({model: D.settings.model || 'claude-sonnet-5-5', max_tokens: 900, messages: [{role: 'user', content: prompt}]})});
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(res.status === 401 ? 'Der API-Schlüssel stimmt nicht.' : res.status === 404 ? 'Das Modell gibt es so nicht. Prüf den Namen in den Einstellungen.' : data?.error?.message || `Fehler ${res.status}`);
  const out = (data.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
  const m = out.match(/\{[\s\S]*\}/); if (!m) throw new Error('Keine Werte erkannt.');
  return JSON.parse(m[0]);
}
async function actAnalyze(text) {
  sheet(`<h2 class="sh">Wird ausgewertet</h2><div class="spinner" role="status" aria-label="Lädt"></div><p class="mute" style="text-align:center">Einen Moment …</p>`);
  const p = D.profile || {}, kg = weightAt(Date.now());
  const prompt = `Du schätzt den Kalorienverbrauch für eine Fitness-App. Person: ${p.sex === 'w' ? 'weiblich' : 'männlich'}${age() ? `, ${age()} Jahre` : ''}, ${fmt(kg, 1)} kg${p.height ? `, ${p.height} cm` : ''}.
Angaben des Nutzers: ${text}
Antworte nur mit JSON, ohne weiteren Text, in diesem Format:
{"items":[{"name":"EMS-Training","minutes":20,"kcal":150}],"hint":"kurzer Hinweis auf Deutsch, z. B. wie sicher die Schätzung ist"}
kcal sind die aktiv verbrannten Kalorien ohne Grundumsatz für die genannte Dauer. Ein Eintrag pro Aktivität, Namen auf Deutsch. Fehlt die Dauer, nimm eine übliche an und sag es im hint.`;
  try {
    const r = await aiJSON(prompt);
    const n = v => Math.max(Number(String(v ?? 0).replace(',', '.')) || 0, 0);
    if (sheetOpen()) actResultSheet((r?.items || []).map(i => ({n: String(i.name || 'Aktivität'), min: n(i.minutes), kcal: n(i.kcal)})), String(r?.hint || ''));
  } catch (e) {
    if (sheetOpen()) sheet(`<h2 class="sh">Hat nicht geklappt</h2><p class="mute">${esc(WEB ? sampleError(e) : e.message === 'Failed to fetch' ? 'Keine Verbindung. Prüf dein Internet.' : e.message)}</p><button class="btn" data-close>OK</button>`);
  }
}
function actResultSheet(items, hint, after) {
  const row = (it, i) => `<div class="ai-item" data-act-i="${i}"><div class="row" style="gap:8px"><input type="checkbox" class="sw" data-k="on" checked aria-label="Übernehmen"><input class="name" data-k="n" value="${esc(it.n)}" aria-label="Aktivität"></div><div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[['min', 'Minuten'], ['kcal', 'kcal']].map(([k, l]) => `<label>${l}<input data-k="${k}" inputmode="decimal" value="${it[k] ? fmt(it[k], 0) : ''}"></label>`).join('')}</div></div>`;
  sheet(`<h2 class="sh">Sport erkannt</h2>${items.length ? items.map(row).join('') : '<p class="mute">Keine Aktivität erkannt.</p>'}
    ${hint ? `<p class="small mute">${esc(hint)}</p>` : ''}
    ${fieldHtml({id: 'ad', l: 'Zeitpunkt', type: 'datetime', v: Date.now()})}
    <button class="btn" style="--c:var(--vio)" id="actSave" ${items.length ? '' : 'disabled'}>${ic('check')}Eintragen</button>
    <p class="small mute">Werte sind Schätzungen. Du kannst sie vor dem Speichern ändern.</p>`);
  $('#actSave').onclick = () => {
    const d = readField({id: 'ad', type: 'datetime'});
    const rows = [...document.querySelectorAll('[data-act-i]')].map(el => { const g = k => el.querySelector(`[data-k=${k}]`); return {on: g('on').checked, n: g('n').value.trim() || 'Aktivität', min: num(g('min').value) || 0, kcal: num(g('kcal').value)}; }).filter(x => x.on);
    const added = rows.map(x => { const a = actByName(x.n); return {id: uid(), kind: 'akt', d, title: x.n, min: x.min || 30, kcal: x.kcal == null ? undefined : Math.round(x.kcal), met: a?.[2] || 5, icon: a?.[1]}; });
    D.workouts.push(...added); sortBy('workouts'); hcPush(added.map(hcWorkout));
    closeSheet(); commit(); toast(`${added.length} ${added.length === 1 ? 'Aktivität' : 'Aktivitäten'}, ${fmt(added.reduce((s, w) => s + burned(w), 0), 0)} kcal`);
    if (after) after();
  };
}

/* ---------- Antworten von KIs übernehmen (Claude, ChatGPT, Gemini …) ---------- */
const Clip = {
  async read() {
    try {
      if (IS_APP && AndroidApp.clipReadAsync) return await AndroidApp.clipReadAsync();
      if (IS_APP && AndroidApp.clipRead) return AndroidApp.clipRead();
      return await navigator.clipboard.readText();
    } catch (e) { return null; }
  },
  async write(t) {
    try { if (IS_APP && AndroidApp.clipWrite) { AndroidApp.clipWrite(t); return true; } await navigator.clipboard.writeText(t); return true; } catch (e) {}
    try { const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e) { return false; }
  }
};
const aiPrompt = () => `Wenn ich dir Essen (Foto oder Text) oder eine sportliche Aktivität nenne: Schätz die Werte und schreib am Ende deiner Antwort zusätzlich genau eine Zeile in diesem Format in einen Code-Block:
RETA:{"essen":[{"n":"Name","g":Gramm,"kcal":Kalorien,"p":Eiweiß in g,"c":Kohlenhydrate in g,"f":Fett in g}],"sport":[{"n":"Aktivität","min":Minuten,"kcal":aktiv verbrannte Kalorien ohne Grundumsatz}]}
Lass "essen" oder "sport" weg, wenn es nicht vorkommt. Nur Zahlen, keine Einheiten. Ich wiege ${fmt(weightAt(Date.now()), 1)} kg.`;

function pasteSheet(ctx) {
  sheet(`<h2 class="sh">KI-Antwort einfügen</h2>
    <p class="mute" style="margin-top:-6px">Frag Claude, ChatGPT oder eine andere KI ${ctx === 'sport' ? 'nach den verbrannten Kalorien' : 'nach den Nährwerten, gern mit Foto'}. Kopier die Antwort und füg sie hier ein. Essen und Sport werden automatisch erkannt.</p>
    <button class="btn ghost" style="--c:var(--ind)" id="pClip">${ic('clipboard-paste')}Aus der Zwischenablage</button>
    <textarea id="pText" placeholder="Hier die Antwort der KI einfügen (lange tippen, Einfügen)" style="min-height:120px;margin-top:10px"></textarea>
    <button class="btn" style="--c:var(--vio)" id="pGo">${ic('wand-sparkles')}Werte übernehmen</button>
    <button class="btn ghost" style="--c:var(--teal);margin-top:10px" id="pPrompt">${ic('copy')}Anleitung für die KI kopieren</button>
    <p class="small mute">Die Anleitung schickst du einmal an die KI (z. B. bei ChatGPT unter „Anpassen“ oder in Claude in einem Projekt). Dann hängt sie immer eine RETA-Zeile an, die sicher erkannt wird. Normale Antworten mit kcal, Eiweiß usw. klappen aber auch ohne.</p>`);
  const fill = t => { if (t && $('#pText')) { $('#pText').value = t; } };
  $('#pClip').onclick = async () => { const t = await Clip.read(); if (t) { fill(t); importText(t, ctx); } else toast('Zwischenablage leer oder gesperrt. Füg den Text von Hand ein.'); };
  $('#pGo').onclick = () => { const t = $('#pText').value.trim(); if (!t) { toast('Bitte zuerst die Antwort einfügen.'); return; } importText(t, ctx); };
  $('#pPrompt').onclick = async () => toast(await Clip.write(aiPrompt()) ? 'Anleitung kopiert. Füg sie bei der KI ein.' : 'Kopieren ging nicht.');
  if (IS_APP && !IOS && AndroidApp.clipRead) { try { const t = AndroidApp.clipRead(); if (t && /kcal|kalorien|calories|RETA/i.test(t)) fill(t); } catch (e) {} }
}
function importText(text, ctx) {
  const r = parseAI(text, ctx);
  if (!r.food.length && !r.sport.length) {
    sheet(`<h2 class="sh">Keine Werte gefunden</h2><p class="mute">In dem Text stehen keine Kalorien, die die App zuordnen kann. Prüf, ob die ganze Antwort kopiert ist, oder bitte die KI um eine Liste mit kcal, Eiweiß, Kohlenhydraten und Fett.</p>
      <textarea id="pText" style="min-height:120px">${esc(text)}</textarea><button class="btn" style="--c:var(--vio)" id="pGo">${ic('wand-sparkles')}Nochmal versuchen</button>`);
    $('#pGo').onclick = () => importText($('#pText').value, ctx);
    return;
  }
  const sport = r.sport.length ? () => actResultSheet(r.sport, r.food.length ? '' : 'Aus der KI-Antwort übernommen. Prüf die Werte kurz.') : null;
  if (r.food.length) resultSheet(r.food, 'Aus der KI-Antwort übernommen. Prüf die Werte kurz.' + (r.sport.length ? ' Danach kommt der Sport.' : ''), null, sport);
  else sport();
}
window.__shared = t => { if (t) { closeSheet(); importText(String(t), null); } };

/* Zahlen wie „1.200“, „2,5“, „600–700“ (Mittelwert) */
const NUMRE = '(\\d{1,3}(?:\\.\\d{3})+(?![\\d,])|\\d+(?:[.,]\\d+)?)';
const RANGE = NUMRE + '(?:\\s*(?:–|—|-|bis|to)\\s*' + NUMRE + ')?';
const APPROX = '(?:ca\\.?|circa|~|≈|etwa|rund|ungefähr|approx\\.?)?\\s*';
function pnum(a, b) {
  const f = s => s == null ? null : /^\d{1,3}(\.\d{3})+$/.test(s) ? +s.replace(/\./g, '') : +s.replace(',', '.');
  const x = f(a), y = f(b);
  return y != null && !isNaN(y) && y >= x ? (x + y) / 2 : x;
}
const LBL = {p: '(?:eiwei(?:ß|ss)|proteine?|\\bew\\b)', c: '(?:kohlenhydrate?|\\bkh\\b|carbs?|carbohydrates?)', f: '(?:fett(?!s)|\\bfat\\b)'};
const SPORTRE = /(training|trainiert|joggen|\blauf|radfahr|fahrrad|\bbike|schwimm|\bems\b|workout|verbrann|verbrenn|verbrauch|burn|aktivität|\bsport|yoga|pilates|tanzen|fu(ß|ss)ball|tennis|padel|wander|spazier|boxen|crossfit|hiit|spinning|rudern|zumba|klettern|skifahr|squash|basketball|volleyball|handball|seilspring|treppen)/i;
const TOTALRE = /(gesamt|summe|total|insgesamt|zusammen)/i;

function fieldsOf(line) {
  const s = line, o = {}, spans = [];
  const grab = (re, k, mult = 1) => { const m = s.match(re); if (m && o[k] == null) { o[k] = pnum(m[1], m[2]) * mult; spans.push(m[0]); } };
  grab(new RegExp(APPROX + RANGE + '\\s*(?:kcal|kilokalorien|kalorien|calories|cal)\\b', 'i'), 'kcal');
  grab(new RegExp('(?:kcal|kalorien|calories|energie|energy|brennwert)\\s*(?:\\(kcal\\))?\\s*[:=–-]?\\s*' + APPROX + RANGE + '(?!\\s*kj)', 'i'), 'kcal');
  const valueFirst = Object.values(LBL).some(l => new RegExp(RANGE + '\\s*g\\s*' + l, 'i').test(s));
  for (const k of ['p', 'c', 'f']) {
    if (valueFirst) grab(new RegExp(APPROX + RANGE + '\\s*g\\s*' + LBL[k], 'i'), k);
    grab(new RegExp(LBL[k] + '\\s*[:=–-]?\\s*' + APPROX + RANGE + '\\s*g?', 'i'), k);
  }
  grab(new RegExp(RANGE + '\\s*(?:min|minuten|minutes|mins)\\b', 'i'), 'min');
  grab(new RegExp(RANGE + '\\s*(?:h|std\\.?|stunden?|hours?)\\b', 'i'), 'min', 60);
  let rest = s; for (const x of spans) rest = rest.replace(x, ' ');
  const gm = rest.match(new RegExp(APPROX + RANGE + '\\s*(?:g|gramm|grams|ml)\\b', 'i'));
  if (gm) { o.g = pnum(gm[1], gm[2]); rest = rest.replace(gm[0], ' '); }
  return o;
}
function nameOf(line) {
  let t = line.replace(/[*_#`>|]/g, ' ').replace(/^\s*(?:[-•·–]|\d+[.)])\s*/, '').trim();
  const cut = t.search(/[:=]|\s[–—-]\s|\(|\d/);
  if (cut > 0) t = t.slice(0, cut);
  t = t.replace(/\b(ca|circa|etwa|rund|ungefähr)\.?\s*$/i, '').replace(/[\s,;:–—-]+$/, '').trim();
  if (!t || /^(kcal|kalorien|calories|energie|eiwei(ß|ss)|protein|kohlenhydrate?|kh|fett|fat|carbs?|menge|portion|dauer|zeit|nährwerte|makros)$/i.test(t)) return '';
  return t.length > 60 ? t.slice(0, 60) : t;
}
function balancedJSON(text, from) {
  const i = text.indexOf('{', from); if (i < 0) return null;
  let depth = 0, str = false, esc2 = false;
  for (let j = i; j < text.length; j++) {
    const ch = text[j];
    if (str) { if (esc2) esc2 = false; else if (ch === '\\') esc2 = true; else if (ch === '"') str = false; continue; }
    if (ch === '"') str = true; else if (ch === '{') depth++; else if (ch === '}') { depth--; if (!depth) return text.slice(i, j + 1); }
  }
  return null;
}
function fromJSON(o, ctx) {
  const n = v => { const x = num(String(v ?? '').replace(/[^\d,.-]/g, '')); return x == null ? null : Math.max(x, 0); };
  const pick = (x, ks) => { for (const k of ks) if (x[k] != null) return x[k]; return null; };
  let food = o.essen || o.food || o.foods || o.mahlzeit || null, sport = o.sport || o.aktivitaeten || o.activities || o.aktivitäten || null;
  if (!food && !sport && Array.isArray(o.items)) { const hasMacro = o.items.some(i => i.protein != null || i.p != null || i.carbs != null || i.fat != null); if (hasMacro || ctx !== 'sport') food = o.items; else sport = o.items; }
  return {
    food: (food || []).map(i => ({n: String(pick(i, ['n', 'name', 'lebensmittel']) || 'Lebensmittel'), g: n(pick(i, ['g', 'grams', 'gramm', 'menge'])) || 0, kcal: n(pick(i, ['kcal', 'kalorien', 'calories'])) || 0, p: n(pick(i, ['p', 'protein', 'eiweiss', 'eiweiß'])) || 0, c: n(pick(i, ['c', 'carbs', 'kh', 'kohlenhydrate'])) || 0, f: n(pick(i, ['f', 'fat', 'fett'])) || 0})),
    sport: (sport || []).map(i => ({n: String(pick(i, ['n', 'name', 'aktivitaet', 'activity']) || 'Aktivität'), min: n(pick(i, ['min', 'minutes', 'minuten', 'dauer'])) || 0, kcal: n(pick(i, ['kcal', 'kalorien', 'calories'])) || 0}))
  };
}
function parseAI(text, ctx) {
  text = String(text || '').replace(/\r/g, '');
  /* 1) RETA-Zeile oder JSON aus einem Code-Block */
  const starts = []; let m; const re = /RETA\s*:/gi; while ((m = re.exec(text))) starts.push(m.index);
  for (const i of starts) { const j = balancedJSON(text, i); if (j) { try { const r = fromJSON(JSON.parse(j), ctx); if (r.food.length || r.sport.length) return r; } catch (e) {} } }
  for (let i = text.indexOf('{'); i >= 0; i = text.indexOf('{', i + 1)) { const j = balancedJSON(text, i); if (!j) break; try { const r = fromJSON(JSON.parse(j), ctx); if (r.food.length || r.sport.length) return r; } catch (e) {} }
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const items = [], totals = [];
  /* 2) Markdown-Tabellen */
  const rows = lines.filter(l => l.startsWith('|')).map(l => l.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
  if (rows.length >= 2) {
    const hdr = rows[0].map(h => h.toLowerCase()), col = {};
    hdr.forEach((h, i) => {
      const k = /kcal|kalorien|calories|energie/.test(h) ? 'kcal' : /eiwei|protein/.test(h) ? 'p' : /kohlenhydrat|carb|\bkh\b/.test(h) ? 'c' : /fett|\bfat\b/.test(h) ? 'f' : /dauer|minuten|\bmin\b|duration/.test(h) ? 'min' : /menge|gramm|portion|gewicht|amount|^g$|\(g\)/.test(h) ? 'g' : /lebensmittel|zutat|speise|gericht|komponente|name|item|food|produkt|aktivit|sport|übung|mahlzeit|was/.test(h) ? 'n' : null;
      if (k && col[k] == null) col[k] = i;
    });
    if (col.kcal != null) {
      for (const r of rows.slice(1)) {
        if (r.every(c => /^:?-{2,}:?$/.test(c) || !c)) continue;
        const v = k => { if (col[k] == null) return null; const mm = (r[col[k]] || '').match(new RegExp(RANGE)); return mm ? pnum(mm[1], mm[2]) : null; };
        const nm = (r[col.n ?? 0] || '').replace(/[*_`]/g, '').trim();
        const it = {n: nm, kcal: v('kcal'), p: v('p'), c: v('c'), f: v('f'), g: v('g'), min: v('min'), line: r.join(' ')};
        if (it.kcal == null) continue;
        (TOTALRE.test(nm) ? totals : items).push(it);
      }
    }
  }
  /* 3) Freitext: eine Zeile pro Lebensmittel oder Werte über mehrere Zeilen verteilt */
  if (!items.length) {
    let pending = '', cur = null;
    for (const raw of lines) {
      if (raw.startsWith('|') || /^```/.test(raw)) continue;
      const f = fieldsOf(raw), nm = nameOf(raw), isTotal = TOTALRE.test(raw.slice(0, 40));
      const hasMacro = f.p != null || f.c != null || f.f != null;
      if (f.kcal == null && !hasMacro && f.min == null) { if (nm && nm.length <= 60 && /[a-zäöüß]/i.test(nm)) { pending = nm; cur = null; } continue; }
      if (isTotal && f.kcal != null) { totals.push({n: 'Mahlzeit', ...f, line: raw}); cur = null; continue; }
      if (f.kcal != null) {
        if (nm && !(cur && cur.kcal == null && !nm)) { cur = {n: nm, ...f, line: raw}; items.push(cur); pending = ''; }
        else if (cur && cur.kcal == null) Object.assign(cur, Object.fromEntries(Object.entries(f).filter(([k]) => cur[k] == null)), {line: cur.line + ' ' + raw});
        else { cur = {n: pending || '', ...f, line: (pending || '') + ' ' + raw}; items.push(cur); pending = ''; }
      } else if (cur && !TOTALRE.test(cur.n)) {
        for (const [k, v] of Object.entries(f)) if (cur[k] == null) cur[k] = v;
        cur.line += ' ' + raw;
      } else if (pending || nm) { cur = {n: nm || pending, ...f, line: raw}; items.push(cur); pending = ''; }
    }
  }
  const list = (items.filter(i => i.kcal != null).length ? items : totals).filter(i => i.kcal != null && i.kcal > 0);
  const food = [], sport = [];
  for (const i of list) {
    const macros = i.p != null || i.c != null || i.f != null, sportish = SPORTRE.test((i.n || '') + ' ' + (i.line || ''));
    const isSport = !macros && (ctx === 'sport' ? true : ctx === 'food' ? sportish && i.min != null : sportish || (i.min != null && i.g == null));
    if (isSport) {
      let nm = i.n || '';
      if (nm.length < 4 || /^(bei|mit|für|du|ich|das|die|der|ein|eine|wenn|hier|etwa|also|in|nach|beim|dein|deine)\b/i.test(nm)) { const mm = (i.line || '').match(new RegExp('\\S*' + SPORTRE.source + '\\S*', 'i')); nm = mm ? mm[0].replace(/[^\wäöüÄÖÜß-]/g, '').replace(/^\w/, c => c.toUpperCase()) : 'Aktivität'; }
      sport.push({n: nm, min: i.min || 0, kcal: i.kcal});
    }
    else food.push({n: i.n || 'Mahlzeit', g: i.g || 0, kcal: i.kcal, p: i.p || 0, c: i.c || 0, f: i.f || 0});
  }
  return {food, sport};
}
window.__parseAI = parseAI;

/* KI-Verbindung mit eigenem Anthropic-API-Schlüssel */
function apiSheet() {
  const s = D.settings, on = !!s.apiKey;
  sheet(`<div style="text-align:center"><span class="stepico" style="--c:${on ? 'var(--teal)' : 'var(--ind)'}">${ic(on ? 'plug-zap' : 'plug')}</span></div>
    <h2 class="sh" style="text-align:center;margin:10px 0 2px">KI verbinden</h2>
    <p class="small mute" style="text-align:center;margin:0 0 12px">${on ? 'Verbunden. Foto, Essens-Chat und Sport-Chat laufen über deinen Schlüssel.' : 'Optional. Ohne Schlüssel funktioniert alles andere, und „KI-Antwort einfügen“ geht immer.'}</p>
    ${gBox('Ein Claude-Abo deckt das nicht ab. Der Schlüssel läuft über ein eigenes Guthaben bei Anthropic, meist nur ein paar Euro im Monat.', 'var(--ind)', 'info')}
    ${on ? '' : `<ol class="gsteps"><li><span>Auf <b>console.anthropic.com</b> anmelden.</span></li><li><span>Unter <b>Billing</b> etwas Guthaben aufladen.</span></li><li><span>Unter <b>API Keys</b> auf „Create Key“ tippen und den Code kopieren.</span></li><li><span>Hier einfügen und „Verbinden“ tippen.</span></li></ol>`}
    <label class="f" for="f_akey">API-Schlüssel<span class="row" style="gap:6px;flex:1;justify-content:flex-end"><input id="f_akey" class="wide" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="sk-ant-..." value="${esc(s.apiKey || '')}" style="width:100%;max-width:220px"><button class="round" id="akPaste" aria-label="Einfügen">${ic('clipboard-paste')}</button></span></label>
    <details class="cimore"><summary>${ic('settings-2')}Erweitert</summary>${fieldHtml({id: 'amodel', l: 'Modell', type: 'text', v: s.model || 'claude-sonnet-5-5'})}</details>
    <div id="akMsg"></div>
    <button class="btn" style="--c:var(--teal)" id="akSave">${ic('plug-zap')}${on ? 'Speichern und testen' : 'Verbinden'}</button>
    ${on ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="akOff">${ic('unplug')}Trennen</button>` : ''}
    <p class="small mute">Der Schlüssel bleibt nur auf diesem Gerät und wird direkt an Anthropic geschickt. Behandle ihn wie ein Passwort.</p>`);
  $('#akPaste').onclick = async () => { const t = await Clip.read(); if (t) $('#f_akey').value = t.trim(); else toast('Zwischenablage leer oder gesperrt.'); };
  const msg = (t, col, icn) => { $('#akMsg').innerHTML = gBox(t, col, icn); icons(); };
  $('#akSave').onclick = async () => {
    const key = $('#f_akey').value.trim(), model = $('#f_amodel').value.trim() || 'claude-sonnet-5-5';
    if (!key) { msg('Bitte zuerst den Schlüssel einfügen.', 'var(--ora)', 'triangle-alert'); return; }
    if (!key.startsWith('sk-ant-')) { msg('Der Schlüssel beginnt normalerweise mit „sk-ant-“. Prüf, ob alles kopiert ist.', 'var(--ora)', 'triangle-alert'); return; }
    msg('Verbindung wird getestet …', 'var(--ind)', 'loader');
    try {
      const res = await xfetch('https://api.anthropic.com/v1/messages', {method: 'POST', headers: {'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true'}, body: JSON.stringify({model, max_tokens: 5, messages: [{role: 'user', content: 'Hi'}]})});
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { msg(res.status === 401 ? 'Der Schlüssel stimmt nicht.' : res.status === 404 ? 'Das Modell gibt es so nicht. Prüf es unter „Erweitert“.' : res.status === 400 && /credit/i.test(data?.error?.message || '') ? 'Kein Guthaben. Lade unter Billing etwas auf.' : (data?.error?.message || `Fehler ${res.status}`), 'var(--pro)', 'circle-x'); return; }
      s.apiKey = key; s.model = model; save();
      msg('Verbunden. Foto, Chat und Sport-Chat sind jetzt an.', 'var(--teal)', 'circle-check'); Native.vibrate(40);
      setTimeout(() => { if (sheetOpen()) apiSheet(); }, 1200);
    } catch (e) { msg(e.message === 'Failed to fetch' ? 'Keine Verbindung. Prüf dein Internet.' : e.message, 'var(--pro)', 'wifi-off'); }
  };
  const off = $('#akOff'); if (off) off.onclick = () => confirmSheet('KI trennen? Der Schlüssel wird von diesem Gerät gelöscht.', 'Trennen', () => { s.apiKey = ''; save(); toast('Getrennt'); });
}
