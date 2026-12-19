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
/* ---------- KI-Anbieter: Google Gemini (kostenloser Tarif) oder Anthropic Claude, jeweils mit eigenem Schlüssel ---------- */
const GEMINI_FREE = ['gemini-3.5-flash', 'gemini-2.5-flash', 'gemini-3-flash-preview'];
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/';
const OPENAI_DEFAULT = 'gpt-6-luna';
const AI_PROVS = ['gemini', 'openai', 'anthropic'];
const AI_KEYS = {gemini: 'geminiKey', openai: 'openaiKey', anthropic: 'apiKey'};
const AI_MODELS = {gemini: 'geminiModel', openai: 'openaiModel', anthropic: 'model'};
/* Für Essens- und Sportschätzungen reicht ein schnelles Modell. Das spart viele Sekunden pro Foto. */
const AI_DEFAULT = {gemini: GEMINI_FREE[0], openai: OPENAI_DEFAULT, anthropic: 'claude-haiku-5-5'};
/* Schnellmodus: lange Denkphasen der Modelle abschalten. Lehnt ein Modell die Einstellung ab, wird ohne sie wiederholt und das gemerkt. */
/* Schnellste Denkstufe je Modell: von der schnellsten an probieren, was das Modell ablehnt, wird für dieses Gerät gemerkt */
const AI_FAST = (() => { try { return JSON.parse(localStorage.getItem('openreta.aifast') || '{}') || {}; } catch (e) { return {}; } })();
const fastKeep = () => { try { localStorage.setItem('openreta.aifast', JSON.stringify(AI_FAST)); } catch (e) {} };
const gemLevels = m => /2\.5/.test(m) ? [{thinkingBudget: 0}, null] : /flash/.test(m) ? (/3\.[7-9]-flash(?!-lite)/.test(m) ? [{thinkingLevel: 'low'}, null] : [{thinkingLevel: 'minimal'}, {thinkingLevel: 'low'}, null]) : [{thinkingLevel: 'low'}, null];
const oaiLevels = () => [{effort: 'none'}, {effort: 'minimal'}, {effort: 'low'}, null];
/* Sekunden unter dem Ladekreis, damit man sieht, dass noch etwas passiert */
function aiTick() {
  const el = $('.sheet .spinner + p'); if (!el) return;
  const t0 = Date.now(), base = el.textContent;
  const iv = setInterval(() => { if (!el.isConnected) return clearInterval(iv); const s = Math.round((Date.now() - t0) / 1000); el.textContent = s < 3 ? base : `${base} ${s} s`; }, 1000);
}
/* Probiert die Stufen der Reihe nach, bis eine angenommen wird */
async function aiTry(key, levels, send) {
  let i = Math.min(AI_FAST[key] || 0, levels.length - 1), res, data;
  for (;;) {
    res = await send(levels[i]); data = await res.json().catch(() => ({}));
    if (i < levels.length - 1 && fastErr(res.status, data?.error?.message)) { i++; AI_FAST[key] = i; fastKeep(); continue; }
    return {res, data};
  }
}
const fastErr = (st, t) => st === 400 && !/api.?key|credit|billing/i.test(String(t || '')) && /thinking|reasoning|effort|budget|level|unknown name|invalid/i.test(String(t || ''));
const AI = {
  prov: () => AI_PROVS.includes(D.settings.aiProvider) ? D.settings.aiProvider : 'anthropic',
  key: (p = AI.prov()) => D.settings[AI_KEYS[p]] || '',
  model: (p = AI.prov()) => D.settings[AI_MODELS[p]] || AI_DEFAULT[p],
  ready: () => WEB ? !!Cloud.sample : !!AI.key(),
  name: (p = AI.prov()) => ({gemini: 'Google Gemini', openai: 'OpenAI', anthropic: 'Anthropic Claude'})[p]
};
function aiError(status, text, prov) {
  const t = String(text || '');
  if (prov === 'gemini') {
    if (/API key not valid|API_KEY_INVALID|invalid api key/i.test(t) || status === 401) return new Error('Der Schlüssel stimmt nicht.');
    if (status === 403) return new Error('Der Schlüssel darf die Gemini-API nicht nutzen. Erstell ihn in Google AI Studio neu.');
    if (status === 404) return new Error('Das Modell gibt es so nicht. Prüf es unter „Erweitert“.');
    if (status === 429) return new Error('Das kostenlose Limit ist gerade erreicht. Warte etwas oder versuch es morgen wieder.');
    if (/location is not supported|User location/i.test(t)) return new Error('Gemini ist in deinem Land gerade nicht verfügbar.');
  } else if (prov === 'openai') {
    if (status === 401) return new Error('Der Schlüssel stimmt nicht.');
    if (status === 404 || /model.*(not exist|not found)/i.test(t)) return new Error('Das Modell gibt es so nicht. Prüf es unter „Erweitert“.');
    if (status === 429 && /quota|billing/i.test(t)) return new Error('Kein Guthaben. Lade bei OpenAI unter Billing etwas auf.');
    if (status === 429) return new Error('Zu viele Anfragen gerade. Versuch es gleich noch mal.');
  } else {
    if (status === 401) return new Error('Der Schlüssel stimmt nicht.');
    if (status === 404) return new Error('Das Modell gibt es so nicht. Prüf es unter „Erweitert“.');
    if (status === 400 && /credit/i.test(t)) return new Error('Kein Guthaben. Lade unter Billing etwas auf.');
    if (status === 429) return new Error('Zu viele Anfragen gerade. Versuch es gleich noch mal.');
  }
  return new Error(t || `Fehler ${status}`);
}
/* Schickt Text und optional ein Foto (Data-URL) und gibt die Textantwort zurück */
async function aiText(prompt, image, maxTokens = 1200, o = {}) {
  const prov = o.prov || AI.prov(), key = o.key ?? AI.key();
  if (prov === 'gemini') {
    const model = o.model || D.settings.geminiModel || GEMINI_FREE[0], parts = [];
    if (image) parts.push({inline_data: {mime_type: 'image/jpeg', data: image.split(',')[1]}});
    parts.push({text: prompt});
    const cfg = {maxOutputTokens: Math.max(maxTokens * 3, 2048)};
    if (o.json) cfg.responseMimeType = 'application/json';
    const send = c => xfetch(`${GEMINI_URL}models/${encodeURIComponent(model)}:generateContent`, {method: 'POST', headers: {'content-type': 'application/json', 'x-goog-api-key': key}, body: JSON.stringify({contents: [{role: 'user', parts}], generationConfig: c})});
    const {res, data} = await aiTry('g:' + model, gemLevels(model), lv => send(lv ? {...cfg, thinkingConfig: lv} : cfg));
    if (!res.ok) throw aiError(res.status, data?.error?.message, 'gemini');
    const c = data.candidates?.[0], out = (c?.content?.parts || []).filter(p => p.text && !p.thought).map(p => p.text).join('');
    if (!out && (data.promptFeedback?.blockReason || /SAFETY|PROHIBITED/.test(c?.finishReason || ''))) throw new Error('Gemini hat die Anfrage abgelehnt. Versuch es anders formuliert.');
    return out;
  }
  if (prov === 'openai') {
    const content = [{type: 'input_text', text: prompt}];
    if (image) content.unshift({type: 'input_image', image_url: image});
    const m = o.model || AI.model('openai'), body = {model: m, max_output_tokens: Math.max(maxTokens * 3, 2048), input: [{role: 'user', content}]};
    const send = b => xfetch('https://api.openai.com/v1/responses', {method: 'POST', headers: {'content-type': 'application/json', authorization: 'Bearer ' + key}, body: JSON.stringify(b)});
    const {res, data} = await aiTry('o:' + m, oaiLevels(), lv => send(lv ? {...body, reasoning: lv} : body));
    if (!res.ok) throw aiError(res.status, data?.error?.message || data?.error?.code, 'openai');
    if (data.output_text) return data.output_text;
    return (data.output || []).filter(x => x.type === 'message').flatMap(x => x.content || []).filter(c => c.type === 'output_text' && c.text).map(c => c.text).join('');
  }
  const content = [];
  if (image) content.push({type: 'image', source: {type: 'base64', media_type: 'image/jpeg', data: image.split(',')[1]}});
  content.push({type: 'text', text: prompt});
  const res = await xfetch('https://api.anthropic.com/v1/messages', {method: 'POST', headers: {'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true'}, body: JSON.stringify({model: o.model || D.settings.model || AI_DEFAULT.anthropic, max_tokens: maxTokens, messages: [{role: 'user', content}]})});
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw aiError(res.status, data?.error?.message, 'anthropic');
  return (data.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
}
/* Sucht ein passendes Gemini-Modell, bevorzugt eins aus dem kostenlosen Tarif */
async function geminiPick(key) {
  const res = await xfetch(`${GEMINI_URL}models?pageSize=200`, {headers: {'x-goog-api-key': key}});
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw aiError(res.status, data?.error?.message, 'gemini');
  const names = (data.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => String(m.name).replace(/^models\//, ''));
  const free = GEMINI_FREE.find(n => names.includes(n));
  if (free) return free;
  const ver = n => parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1]) || 0;
  return names.filter(n => /flash/.test(n) && !/lite|image|tts|live|audio|embed|thinking/.test(n)).sort((a, b) => ver(b) - ver(a) || a.length - b.length)[0] || null;
}
/* Sucht ein passendes OpenAI-Modell, bevorzugt ein günstiges */
async function openaiPick(key) {
  const res = await xfetch('https://api.openai.com/v1/models', {headers: {authorization: 'Bearer ' + key}});
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw aiError(res.status, data?.error?.message, 'openai');
  const ids = (data.data || []).map(m => String(m.id)).filter(n => /^gpt-/.test(n) && !/audio|realtime|tts|transcribe|search|image|codex|instruct|cyber|\d{4}-\d{2}-\d{2}/.test(n));
  const ver = n => parseFloat((n.match(/^gpt-(\d+(?:\.\d+)?)/) || [])[1]) || 0;
  const by = re => ids.filter(n => re.test(n)).sort((a, b) => ver(b) - ver(a) || a.length - b.length)[0];
  return by(/luna/) || by(/mini/) || by(/terra/) || by(/./) || null;
}
async function aiJSON(prompt) {
  if (WEB && Cloud.sample) return Cloud.sample.json(prompt);
  const out = await aiText(prompt, null, 900, {json: true});
  const m = out.match(/\{[\s\S]*\}/); if (!m) throw new Error('Keine Werte erkannt.');
  return JSON.parse(m[0]);
}
async function actAnalyze(text) {
  sheet(`<h2 class="sh">Wird ausgewertet</h2><div class="spinner" role="status" aria-label="Lädt"></div><p class="mute" style="text-align:center">Einen Moment …</p>`);
  aiTick();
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

/* KI fragen in drei Schritten: Frage mit einem Tipp an ChatGPT, Claude oder Gemini schicken, Antwort kopieren, die App liest sie selbst aus */
const AIAPPS = [['chatgpt', 'ChatGPT', 'https://chatgpt.com/?q=', '#10a37f'], ['claude', 'Claude', 'https://claude.ai/new?q=', '#d97757'], ['gemini', 'Gemini', 'https://gemini.google.com/app', '#4b7bec']];
const askPrompt = (ctx, what) => aiPrompt() + '\n\n' + (what
  ? (ctx === 'sport' ? 'Das habe ich gemacht: ' : 'Das habe ich gegessen: ') + what
  : (ctx === 'sport' ? 'Ich schreibe dir gleich, was ich gemacht habe.' : 'Ich schicke dir gleich ein Foto oder schreibe, was ich gegessen habe.'));
const looksLikeAnswer = t => !!t && /RETA|kcal|kalorien|calor/i.test(t) && !(U.aiPend && (t === U.aiPend.prompt || t.includes(U.aiPend.prompt.slice(0, 60))));
/* Kommt man aus der KI-App zurück, schaut die App einmal kurz in die Zwischenablage */
/* Offene KI-Frage auch über einen Neustart merken: das iPhone lädt eine Homescreen-App beim Zurückkommen oft neu */
function aiPendSet(p) {
  U.aiPend = p;
  try { if (p) localStorage.setItem('openreta.aipend', JSON.stringify({ctx: p.ctx, t: p.t, prompt: p.prompt})); else localStorage.removeItem('openreta.aipend'); } catch (e) {}
}
try { const p = JSON.parse(localStorage.getItem('openreta.aipend') || 'null'); if (p && Date.now() - p.t < 30 * 60e3) U.aiPend = p; else localStorage.removeItem('openreta.aipend'); } catch (e) {}
/* Zurück aus der KI-App: Ohne automatisches Auslesen (iPhone, Web) direkt den Schritt „Antwort einfügen“ zeigen */
function aiBack() {
  const p = U.aiPend; if (!p || Date.now() - p.t > 30 * 60e3 || (IS_APP && !IOS && AndroidApp.clipRead)) return;
  if (Date.now() - p.t < 1500) return;
  const b = $('#pClip');
  if (b) { b.scrollIntoView({block: 'center', behavior: 'smooth'}); b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); return; }
  if (sheetOpen()) return;
  const sport = p.ctx === 'sport';
  sheet(`<h2 class="sh">${ic('sparkles')} Antwort übernehmen</h2>
    <p class="mute" style="margin-top:-6px">${sport ? 'Du hast die KI nach deinem Sport gefragt.' : 'Du hast die KI nach deinem Essen gefragt.'} Kopier dort die Antwort und tipp dann hier.</p>
    <button class="btn" style="--c:var(--vio)" id="pClip">${ic('clipboard-paste')}Antwort einfügen</button>
    <details class="cimore"><summary>${ic('pencil')}Von Hand einfügen</summary>
      <textarea id="pText" placeholder="Hier die Antwort der KI einfügen (lange tippen, Einfügen)" style="min-height:110px"></textarea>
      <button class="btn" style="--c:var(--vio);margin-top:8px" id="pGo">${ic('wand-sparkles')}Werte übernehmen</button>
    </details>
    <button class="btn ghost" style="margin-top:10px" id="pCancel">Abbrechen</button>`);
  $('#pClip').onclick = async () => {
    const t = await Clip.read();
    if (looksLikeAnswer(t)) { aiPendSet(null); importText(t, p.ctx); }
    else if (t && t.includes(p.prompt.slice(0, 60))) toast('In der Zwischenablage ist noch die Frage. Kopier erst die Antwort der KI.');
    else { toast('Keine Antwort in der Zwischenablage. Füg den Text von Hand ein.'); const d = $('#pText')?.closest('details'); if (d) d.open = true; }
  };
  $('#pGo').onclick = () => { const t = $('#pText').value.trim(); if (!t) { toast('Bitte zuerst die Antwort einfügen.'); return; } aiPendSet(null); importText(t, p.ctx); };
  $('#pCancel').onclick = () => { aiPendSet(null); closeSheet(); };
}
/* iPhone-Homescreen-App: Beim Zurückkommen aus der KI einmal frisch laden. Die offene Frage ist gespeichert,
   danach erscheint direkt „Antwort übernehmen“. So kann keine weiße Seite stehen bleiben. */
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); return; }
  const away = hiddenAt ? Date.now() - hiddenAt : 0;
  if (!IS_APP && IOSWEB && U.aiPend && away > 1500) {
    let last = 0; try { last = +sessionStorage.getItem('openreta.aireload') || 0; } catch (e) {}
    if (Date.now() - last > 10000) { try { sessionStorage.setItem('openreta.aireload', Date.now()); save(); } catch (e) {} location.reload(); return; }
  }
  if (U.aiPend) setTimeout(aiBack, 450);
});
setTimeout(() => { if (U.aiPend) aiBack(); }, 1500);
function aiCatch() {
  const p = U.aiPend; if (!p || Date.now() - p.t > 30 * 60e3 || !(IS_APP && !IOS && AndroidApp.clipRead)) return;
  let t = null; try { t = AndroidApp.clipRead(); } catch (e) {}
  if (!looksLikeAnswer(t) || t === p.seen) return;
  p.seen = t; aiPendSet(null); Native.vibrate(30); importText(t, p.ctx);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && U.aiPend) [350, 1000, 2200].forEach(ms => setTimeout(aiCatch, ms)); });
window.addEventListener('focus', () => { if (U.aiPend) setTimeout(aiCatch, 200); });

function pasteSheet(ctx) {
  const sport = ctx === 'sport', auto = IS_APP && !IOS && AndroidApp.clipRead;
  sheet(`<h2 class="sh">${ic('sparkles')} KI fragen</h2>
    <p class="mute" style="margin-top:-6px">Frag ChatGPT, Claude oder Gemini. Die App liest die Werte danach selbst aus.</p>
    <div class="aistep"><span class="aino">1</span><div style="flex:1">
      <b>${sport ? 'Was hast du gemacht?' : 'Was hast du gegessen?'}</b>
      <textarea id="aiWhat" placeholder="${sport ? 'z. B. 45 min Fußball, danach 20 min Rad' : 'z. B. 2 Eier, 1 Scheibe Vollkornbrot mit Butter, Milchkaffee'}" style="min-height:64px;margin:6px 0 4px"></textarea>
      <div class="small mute">${sport ? 'Leer lassen geht auch, dann schreibst du es direkt in der KI-App.' : 'Für ein Foto lass es leer und häng das Bild gleich in der KI-App an.'}</div>
      <div class="aiapps">${AIAPPS.map(a => `<button data-aiapp="${a[0]}" style="--c:${a[3]}">${ic(a[0] === 'gemini' ? 'sparkle' : a[0] === 'claude' ? 'asterisk' : 'message-circle')}<span>${a[1]}</span></button>`).join('')}</div>
      <div class="small mute">Die Frage samt Format wird mitgeschickt und zur Sicherheit auch kopiert.</div>
    </div></div>
    <div class="aistep"><span class="aino">2</span><div style="flex:1">
      <b>Antwort kopieren und zurückkommen</b>
      <div class="small mute" style="margin:2px 0 8px">${auto ? 'Die App erkennt die kopierte Antwort dann von selbst.' : 'Dann hier einfügen.'}</div>
      <button class="btn" style="--c:var(--vio)" id="pClip">${ic('clipboard-paste')}Antwort einfügen</button>
      <details class="cimore"><summary>${ic('pencil')}Von Hand einfügen</summary>
        <textarea id="pText" placeholder="Hier die Antwort der KI einfügen (lange tippen, Einfügen)" style="min-height:110px"></textarea>
        <button class="btn" style="--c:var(--vio);margin-top:8px" id="pGo">${ic('wand-sparkles')}Werte übernehmen</button>
      </details>
      ${auto ? `<div class="gbox" style="--c:var(--teal);margin-top:6px">${ic('share-2')}<span>Noch schneller: In der KI-App bei der Antwort auf Teilen tippen und OpenReta auswählen.</span></div>` : ''}
    </div></div>
    <details class="cimore" style="margin-top:4px"><summary>${ic('settings-2')}Für Profis: dauerhafte Anleitung</summary>
      <p class="small mute">Die Anleitung schickst du einmal an die KI (z. B. bei ChatGPT unter „Anpassen“ oder in Claude in einem Projekt). Dann hängt sie immer eine RETA-Zeile an, die sicher erkannt wird. Normale Antworten mit kcal, Eiweiß usw. klappen aber auch ohne.</p>
      <button class="btn ghost" style="--c:var(--teal)" id="pPrompt">${ic('copy')}Anleitung für die KI kopieren</button>
    </details>`);
  document.querySelectorAll('[data-aiapp]').forEach(b => b.onclick = async () => {
    const a = AIAPPS.find(x => x[0] === b.dataset.aiapp), q = askPrompt(ctx, ($('#aiWhat').value || '').trim()), url = a[0] === 'gemini' ? a[2] : a[2] + encodeURIComponent(q);
    aiPendSet({ctx, t: Date.now(), prompt: q});
    if (!IS_APP) {
      /* Web-App: alles sofort im selben Tipp, ohne Warten. Ein echter Link öffnet die KI in Safari bzw. der KI-App,
         statt die Homescreen-App selbst wegzunavigieren (danach blieb sie auf dem iPhone weiß). */
      try { navigator.clipboard.writeText(q).catch(() => {}); } catch (e) {}
      const l = document.createElement('a'); l.href = url; l.target = '_blank'; l.rel = 'noopener noreferrer'; document.body.appendChild(l); l.click(); l.remove();
    } else { await Clip.write(q); Native.url(url); }
    toast(a[0] === 'gemini' ? 'Frage kopiert. In Gemini einfügen und abschicken.' : 'Frage ist auch kopiert, falls sie nicht schon drinsteht.');
  });
  $('#pClip').onclick = async () => {
    const t = await Clip.read();
    if (looksLikeAnswer(t)) { aiPendSet(null); importText(t, ctx); }
    else if (t && U.aiPend && t.includes(U.aiPend.prompt.slice(0, 60))) toast('In der Zwischenablage ist noch die Frage. Kopier erst die Antwort der KI.');
    else { toast('Keine Antwort in der Zwischenablage. Füg den Text von Hand ein.'); const d = $('#pText')?.closest('details'); if (d) d.open = true; }
  };
  $('#pGo').onclick = () => { const t = $('#pText').value.trim(); if (!t) { toast('Bitte zuerst die Antwort einfügen.'); return; } aiPendSet(null); importText(t, ctx); };
  $('#pPrompt').onclick = async () => toast(await Clip.write(aiPrompt()) ? 'Anleitung kopiert. Füg sie bei der KI ein.' : 'Kopieren ging nicht.');
  if (auto && !U.aiPend) { try { const t = AndroidApp.clipRead(); if (t && /RETA/.test(t)) { const ta = $('#pText'); ta.value = t; ta.closest('details').open = true; } } catch (e) {} }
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

/* KI-Verbindung: Google Gemini (kostenlos bis zu einem Limit) oder Anthropic Claude, mit eigenem Schlüssel */
function apiSheet(prov) {
  const s = D.settings, cur = AI.prov(), on = !!AI.key();
  prov = prov || (on ? cur : 'gemini');
  const g = prov === 'gemini', oa = prov === 'openai', isCur = prov === cur && on;
  const steps = oa
    ? `<ol class="gsteps"><li><span>Auf <b>platform.openai.com</b> anmelden.</span></li><li><span>Unter <b>Billing</b> etwas Guthaben aufladen.</span></li><li><span>Unter <b>API keys</b> auf „Create new secret key“ tippen und den Schlüssel kopieren.</span></li><li><span>Hier einfügen und „Verbinden“ tippen.</span></li></ol><button class="chip preset" style="--c:var(--ind);margin:0 0 12px" id="akOpen">${ic('external-link')}OpenAI-Plattform öffnen</button>`
    : g
    ? `<ol class="gsteps"><li><span><b>aistudio.google.com/apikey</b> öffnen und mit deinem Google-Konto anmelden.</span></li><li><span>Auf „API-Schlüssel erstellen“ (Create API key) tippen und den Schlüssel kopieren.</span></li><li><span>Hier einfügen und „Verbinden“ tippen.</span></li></ol><button class="chip preset" style="--c:var(--ind);margin:0 0 12px" id="akOpen">${ic('external-link')}Google AI Studio öffnen</button>`
    : `<ol class="gsteps"><li><span>Auf <b>console.anthropic.com</b> anmelden.</span></li><li><span>Unter <b>Billing</b> etwas Guthaben aufladen.</span></li><li><span>Unter <b>API Keys</b> auf „Create Key“ tippen und den Code kopieren.</span></li><li><span>Hier einfügen und „Verbinden“ tippen.</span></li></ol><button class="chip preset" style="--c:var(--ind);margin:0 0 12px" id="akOpen">${ic('external-link')}Anthropic-Konsole öffnen</button>`;
  sheet(`<div style="text-align:center"><span class="stepico" style="--c:${on ? 'var(--teal)' : 'var(--ind)'}">${ic(on ? 'plug-zap' : 'plug')}</span></div>
    <h2 class="sh" style="text-align:center;margin:10px 0 2px">KI verbinden</h2>
    <p class="small mute" style="text-align:center;margin:0 0 12px">${on ? fmtN('Verbunden mit {n}. Foto, Essens-Chat und Sport-Chat sind an.', AI.name(cur)) : 'Optional. Ohne Schlüssel funktioniert alles andere, und „KI-Antwort einfügen“ geht immer.'}</p>
    <div class="seg" id="akProv" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:10px">${AI_PROVS.map(p => `<button data-p="${p}" aria-pressed="${p === prov}">${{gemini: 'Gemini', openai: 'OpenAI', anthropic: 'Claude'}[p]}</button>`).join('')}</div>
    ${oa ? gBox('Ein ChatGPT-Abo deckt das nicht ab. Der Schlüssel läuft über ein eigenes Guthaben bei OpenAI. Das günstige Standardmodell kostet meist nur Cent-Beträge im Monat.', 'var(--ind)', 'info') : g ? gBox('Kostenlos bis zu einem Tageslimit, nur ein Google-Konto nötig. Wichtig: Im kostenlosen Tarif darf Google deine Eingaben und Fotos zur Verbesserung seiner Produkte nutzen. Schick also nichts, was du nicht teilen willst.', 'var(--teal)', 'gift') : gBox('Ein Claude-Abo deckt das nicht ab. Der Schlüssel läuft über ein eigenes Guthaben bei Anthropic, meist nur ein paar Euro im Monat.', 'var(--ind)', 'info')}
    ${isCur ? '' : steps}
    <label class="f" for="f_akey">API-Schlüssel<span class="row" style="gap:6px;flex:1;justify-content:flex-end"><input id="f_akey" class="wide" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${g ? 'AIza...' : oa ? 'sk-...' : 'sk-ant-...'}" value="${esc(AI.key(prov))}" style="width:100%;max-width:220px"><button class="round" id="akPaste" aria-label="Einfügen">${ic('clipboard-paste')}</button></span></label>
    <details class="cimore"><summary>${ic('settings-2')}Erweitert</summary>${fieldHtml({id: 'amodel', l: 'Modell', type: 'text', v: AI.model(prov)})}${g || oa ? '<p class="small mute" style="margin-top:0">Findet die App das Modell nicht, sucht sie automatisch ein passendes.</p>' : ''}</details>
    <div id="akMsg"></div>
    <button class="btn" style="--c:var(--teal)" id="akSave">${ic('plug-zap')}${isCur ? 'Speichern und testen' : 'Verbinden'}</button>
    ${isCur ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="akOff">${ic('unplug')}Trennen</button>` : ''}
    <p class="small mute">${fmtN('Der Schlüssel bleibt nur auf diesem Gerät und wird direkt an {n} geschickt. Behandle ihn wie ein Passwort.', g ? 'Google' : oa ? 'OpenAI' : 'Anthropic')}</p>`);
  $('#akProv').onclick = e => { const b = e.target.closest('[data-p]'); if (b && b.dataset.p !== prov) apiSheet(b.dataset.p); };
  const open = $('#akOpen'); if (open) open.onclick = () => Native.url(g ? 'https://aistudio.google.com/apikey' : oa ? 'https://platform.openai.com/api-keys' : 'https://console.anthropic.com/settings/keys');
  $('#akPaste').onclick = async () => { const t = await Clip.read(); if (t) $('#f_akey').value = t.trim(); else toast('Zwischenablage leer oder gesperrt.'); };
  const msg = (t, col, icn) => { $('#akMsg').innerHTML = gBox(t, col, icn); icons(); };
  $('#akSave').onclick = async () => {
    const key = $('#f_akey').value.trim();
    let model = $('#f_amodel').value.trim() || AI_DEFAULT[prov];
    if (!key) { msg('Bitte zuerst den Schlüssel einfügen.', 'var(--ora)', 'triangle-alert'); return; }
    /* Schlüssel verrät den Anbieter: sk-ant- ist Anthropic, AIza ist Google, sonst sk- ist OpenAI */
    const kp = key.startsWith('sk-ant-') ? 'anthropic' : key.startsWith('AIza') ? 'gemini' : key.startsWith('sk-') ? 'openai' : prov;
    if (kp !== prov) { if (model === AI.model(prov)) model = AI.model(kp); prov = kp; }
    const gg = prov === 'gemini';
    msg('Verbindung wird getestet …', 'var(--ind)', 'loader');
    const test = m => aiText('Antworte nur mit OK.', null, 20, {prov, key, model: m});
    try {
      try { await test(model); }
      catch (e) {
        if (prov === 'anthropic' || !/Modell/.test(e.message)) throw e;
        const pick = gg ? await geminiPick(key) : await openaiPick(key);
        if (!pick) throw new Error('Kein passendes Modell gefunden.');
        model = pick; await test(model);
      }
      Object.assign(s, {[AI_KEYS[prov]]: key, [AI_MODELS[prov]]: model, aiProvider: prov});
      save();
      msg(fmtN('Verbunden mit {n}. Foto, Chat und Sport-Chat sind jetzt an.', AI.name(prov)), 'var(--teal)', 'circle-check'); Native.vibrate(40);
      setTimeout(() => { if (sheetOpen()) apiSheet(); }, 1200);
    } catch (e) { msg(e.message === 'Failed to fetch' ? 'Keine Verbindung. Prüf dein Internet.' : e.message, 'var(--pro)', 'circle-x'); }
  };
  const off = $('#akOff'); if (off) off.onclick = () => confirmSheet('KI trennen? Der Schlüssel wird von diesem Gerät gelöscht.', 'Trennen', () => { s[AI_KEYS[prov]] = ''; save(); toast('Getrennt'); });
}
