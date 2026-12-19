
/* ---------- Blätter ---------- */
function sheet(html, opts = {}) {
  stopCamera();
  const was = !!$('#sbg');
  $('#overlay').innerHTML = `<div class="sheet-bg${was ? ' still' : ''}" id="sbg"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div></div>`;
  U.sheetLocked = !!opts.lock;
  icons();
  $('#sbg').addEventListener('click', e => { if ((e.target.id === 'sbg' && !U.sheetLocked) || e.target.closest('[data-close]')) closeSheet(); });
  sheetDrag($('#sbg .sheet'));
}
/* Fenster nach unten wegwischen: oben am Griff oder wenn der Inhalt ganz oben ist */
function sheetDrag(el) {
  if (!el) return;
  let y0 = 0, dy = 0, t0 = 0, on = false;
  el.addEventListener('touchstart', e => {
    if (U.sheetLocked || e.touches.length > 1) return;
    const grab = e.target.closest('.grab'), tag = e.target.tagName;
    if (!grab && (el.scrollTop > 0 || /INPUT|TEXTAREA|SELECT/.test(tag))) return;
    y0 = e.touches[0].clientY; dy = 0; t0 = Date.now(); on = true;
  }, {passive: true});
  el.addEventListener('touchmove', e => {
    if (!on) return;
    dy = e.touches[0].clientY - y0;
    if (dy <= 0) { el.style.transform = ''; return; }
    if (el.scrollTop > 0 && !e.target.closest('.grab')) { on = false; el.style.transform = ''; return; }
    el.style.transition = 'none'; el.style.transform = `translateY(${dy}px)`;
    const bg = el.parentElement; if (bg) bg.style.backgroundColor = `rgba(0,0,0,${Math.max(.44 - dy / 900, .05)})`;
  }, {passive: true});
  el.addEventListener('touchend', () => {
    if (!on) return; on = false;
    const v = dy / Math.max(Date.now() - t0, 1), bg = el.parentElement;
    if (dy > 120 || (dy > 40 && v > .6)) { closeSheet(); return; }
    el.style.transition = 'transform .38s cubic-bezier(.32,.72,0,1)'; el.style.transform = '';
    if (bg) { bg.style.transition = 'background-color .3s'; bg.style.backgroundColor = ''; }
  });
}
const sheetOpen = () => !!$('#sbg');
function closeSheet() {
  stopCamera();
  const ov = $('#overlay'), bg = ov.firstElementChild;
  /* Die alte Ansicht gleitet als Kopie nach unten weg, der Zustand ist aber sofort wieder frei */
  if (bg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ghost = document.createElement('div'); ghost.className = 'sheet-ghost'; ghost.setAttribute('aria-hidden', 'true');
    const sh = bg.querySelector('.sheet'); if (sh && sh.style.transform) { sh.style.setProperty('--from', sh.style.transform); sh.style.transform = ''; sh.style.transition = ''; }
    ghost.appendChild(bg); document.body.appendChild(ghost);
    bg.removeAttribute('id'); bg.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
    setTimeout(() => ghost.remove(), 320);
  }
  ov.innerHTML = ''; U.sheetLocked = false;
}
function confirmSheet(text, okLabel, cb, col = 'var(--pro)') {
  sheet(`<h2 class="sh">${esc(text)}</h2><button class="btn" style="--c:${col}" id="cfOk">${okLabel}</button><button class="btn ghost" style="margin-top:10px" data-close>Abbrechen</button>`);
  $('#cfOk').onclick = () => { closeSheet(); cb(); };
}
const fieldHtml = f => {
  const id = 'f_' + f.id;
  if (f.type === 'select') return `<label class="f" for="${id}">${f.l}<select id="${id}">${f.options.map(o => `<option value="${esc(o[0])}" ${String(o[0]) === String(f.v) ? 'selected' : ''}>${esc(o[1])}</option>`).join('')}</select></label>`;
  if (f.type === 'datetime') return `<label class="f" for="${id}">${f.l}<input id="${id}" type="datetime-local" value="${toLocalInput(f.v ?? Date.now())}"></label>`;
  if (f.type === 'date') return `<label class="f" for="${id}">${f.l}<input id="${id}" type="date" value="${toDateInput(f.v ?? Date.now())}"></label>`;
  if (f.type === 'text' || f.type === 'password') return `<label class="f" for="${id}">${f.l}<input id="${id}" class="wide" type="${f.type}" ${f.type === 'password' ? 'autocomplete="off" autocapitalize="off" spellcheck="false"' : ''} value="${esc(f.v ?? '')}" placeholder="${esc(f.ph ?? '')}"></label>`;
  if (f.type === 'toggle') return `<label class="f" for="${id}">${f.l}<input id="${id}" type="checkbox" class="sw" ${f.v ? 'checked' : ''}></label>`;
  if (f.type === 'html') return f.html;
  const cv = f.u && UCONV[f.u] && IMP(), v = cv && f.v != null && f.v !== '' ? Math.round(toU(+f.v, f.u) * 10) / 10 : f.v;
  return `<label class="f" for="${id}">${f.l}<span class="row" style="gap:6px"><input id="${id}" type="text" inputmode="decimal" value="${v == null ? '' : esc(String(v).replace('.', DEC))}" placeholder="${esc(f.ph ?? '')}">${f.u ? `<span class="small mute" style="min-width:22px" data-nounit>${cv ? uName(f.u) : f.u}</span>` : ''}</span></label>`;
};
const readField = f => {
  if (f.type === 'html') return undefined;
  const el = $('#f_' + f.id); if (!el) return undefined;
  if (f.type === 'toggle') return el.checked;
  if (['text', 'password', 'select'].includes(f.type)) return el.value.trim();
  if (f.type === 'datetime' || f.type === 'date') { const t = f.type === 'date' ? new Date(el.value + 'T12:00').getTime() : new Date(el.value).getTime(); return isNaN(t) ? Date.now() : t; }
  const v = num(el.value);
  return f.u && UCONV[f.u] && IMP() && v ? fromU(v, f.u) : v;
};
function formSheet({title, fields, onSave, col = 'var(--ind)', extra = '', onDelete, saveLabel = 'Speichern', top = ''}) {
  sheet(`<h2 class="sh">${title}</h2>${top}${fields.map(fieldHtml).join('')}${extra}<button class="btn" style="--c:${col}" id="saveF">${ic('check')}${saveLabel}</button>${onDelete ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="delF">${ic('trash-2')}Löschen</button>` : ''}`);
  $('#saveF').onclick = () => { const v = Object.fromEntries(fields.map(f => [f.id, readField(f)])); if (onSave(v) === false) return; closeSheet(); commit(); };
  if (onDelete) $('#delF').onclick = () => confirmSheet('Wirklich löschen?', 'Löschen', () => { onDelete(); commit(); });
}
const sortBy = k => D[k].sort((a, b) => a.d - b.d);

/* Einrichtung */
const LANGS = [['de', 'Deutsch', '🇩🇪'], ['en', 'English', '🇬🇧'], ['fr', 'Français', '🇫🇷'], ['es', 'Español', '🇪🇸'], ['ru', 'Русский', '🇷🇺'], ['ar', 'العربية', '🇸🇦'], ['zh', '中文', '🇨🇳'], ['ary', 'Darija', '<svg viewBox="0 0 30 20" width="1.3em" height="0.87em" style="border-radius:3px;vertical-align:-0.1em;display:inline-block" aria-hidden="true"><rect width="30" height="9" fill="#c1272d"/><rect y="9" width="30" height="2" fill="#fff"/><rect y="11" width="30" height="9" fill="#00843d"/><path d="M10.6 8.4A4.4 4.4 0 0 0 19.4 8.4A5.3 5.3 0 0 1 10.6 8.4Z" fill="#fcd116"/><g fill="#fff"><polygon points="8.40,4.00 8.68,4.81 9.54,4.83 8.86,5.35 9.11,6.17 8.40,5.68 7.69,6.17 7.94,5.35 7.26,4.83 8.12,4.81"/><polygon points="11.50,2.00 11.78,2.81 12.64,2.83 11.96,3.35 12.21,4.17 11.50,3.68 10.79,4.17 11.04,3.35 10.36,2.83 11.22,2.81"/><polygon points="15.00,1.30 15.28,2.11 16.14,2.13 15.46,2.65 15.71,3.47 15.00,2.98 14.29,3.47 14.54,2.65 13.86,2.13 14.72,2.11"/><polygon points="18.50,2.00 18.78,2.81 19.64,2.83 18.96,3.35 19.21,4.17 18.50,3.68 17.79,4.17 18.04,3.35 17.36,2.83 18.22,2.81"/><polygon points="21.60,4.00 21.88,4.81 22.74,4.83 22.06,5.35 22.31,6.17 21.60,5.68 20.89,6.17 21.14,5.35 20.46,4.83 21.32,4.81"/></g></svg>']];
const AVAILABLE_LANGS = window.__LANGS || ['de'];
const langChosen = () => { try { return !!localStorage.getItem('openreta.lang'); } catch (e) { return true; } };
function setLang(code) { try { localStorage.setItem('openreta.lang', code); } catch (e) {} if (code !== LANG) { save(); location.reload(); return true; } return false; }
const unitGuess = () => { try { return localStorage.getItem(UNITS_KEY) || (/^en-(US|LR|MM)/i.test(navigator.language || '') ? 'imp' : 'met'); } catch (e) { return 'met'; } };
function setUnits(u) { D.settings.units = u; try { localStorage.setItem(UNITS_KEY, u); } catch (e) {} save(); unitWatch(); }
const unitPick = () => { const u = D.settings.units || unitGuess(); return `<div class="small mute" style="font-weight:900;margin:0 0 6px;text-align:center">Maßeinheiten</div><div class="upick" role="group" aria-label="Maßeinheiten">${[['met', 'Metrisch', 'kg, cm, km'], ['imp', 'Imperial', 'lb, in, mi']].map(([k, l, d]) => `<button type="button" data-units="${k}" aria-pressed="${u === k}" data-nounit><b>${l}</b><small>${d}</small></button>`).join('')}</div>`; };
document.addEventListener('click', e => { const b = e.target.closest('[data-units]'); if (!b) return; setUnits(b.dataset.units); document.querySelectorAll('[data-units]').forEach(x => x.setAttribute('aria-pressed', x.dataset.units === b.dataset.units)); Native.vibrate(12); if ($('#obSave')) onboarding(); else if (!sheetOpen()) render(); });
function langSheet(then) {
  if (!D.settings.units) { D.settings.units = unitGuess(); try { localStorage.setItem(UNITS_KEY, D.settings.units); } catch (e) {} }
  sheet(`<div style="display:flex;justify-content:center">${logoSVG(64)}</div><h2 class="sh" style="text-align:center;margin:10px 0 12px">Sprache und Einheiten</h2>
    ${unitPick()}<div class="small mute" style="font-weight:900;margin:14px 0 6px;text-align:center">Sprache</div>
    <div class="langs">${LANGS.filter(l => AVAILABLE_LANGS.includes(l[0])).map(l => `<button data-lang="${l[0]}" aria-pressed="${l[0] === LANG}"><span>${l[2]}</span><b>${l[1]}</b></button>`).join('')}</div>`, {lock: !!then});
  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { if (!setLang(b.dataset.lang)) { closeSheet(); if (then) then(); } });
}
const startOnboarding = () => langChosen() ? onboarding() : langSheet(onboarding);
function onboarding() {
  sheet(`<div style="display:flex;justify-content:center;margin-top:4px">${logoSVG(84)}</div><h2 class="sh" style="text-align:center;margin-bottom:0">Willkommen bei OpenReta</h2><p class="small mute" style="text-align:center;margin:2px 0 10px">Spritzen, Essen, Training und Körper an einem Ort</p>
  <p class="mute" style="margin-top:-6px">Ein paar Angaben, damit Ziele, Startgewichte und Pulszonen zu dir passen. Alles bleibt auf deinem Handy.</p>
  ${unitPick()}<div style="height:12px"></div>
  ${[{id: 'nm', l: 'Vorname (optional)', type: 'text', ph: 'Wie soll die App dich nennen?'}, {id: 'by', l: 'Geburtsjahr', ph: 'z. B. 1994'}, {id: 'sex', l: 'Geschlecht', type: 'select', v: 'm', options: [['m', 'Männlich'], ['w', 'Weiblich']]}, {id: 'h', l: 'Größe', u: 'cm', ph: IMP() ? '70' : '180'}, {id: 'kg', l: 'Gewicht heute', u: 'kg', ph: IMP() ? '200' : '90'}, {id: 'bf', l: 'Körperfett (optional)', u: '%'}, {id: 'mu', l: 'Muskelmasse (optional)', u: 'kg'}, {id: 'goal', l: 'Zielgewicht (optional)', u: 'kg'}].map(fieldHtml).join('')}
  <button class="btn" id="obSave">${ic('check')}Los geht's</button>
  <button class="btn ghost" style="margin-top:10px;--c:var(--mute)" id="obSkip">${ic('skip-forward')}Überspringen, später eintragen</button>
  <button class="btn ghost" style="margin-top:10px" id="obImport">${ic('upload')}Aus Sicherung laden</button>
  <p class="small mute">Die App macht keine Dosisempfehlungen. Werte wie Wirkstoff im Körper sind Schätzungen.</p>`, {lock: true});
  $('#obSave').onclick = () => {
    const by = num($('#f_by').value), sex = $('#f_sex').value, h = fromU(num($('#f_h').value), 'cm'), kg = fromU(num($('#f_kg').value), 'kg'), bf = num($('#f_bf').value), goal = fromU(num($('#f_goal').value), 'kg'), mu = fromU(num($('#f_mu').value), 'kg'), nm = $('#f_nm').value.trim().slice(0, 30);
    if (!kg) { toast('Bitte dein Gewicht eintragen oder auf „Überspringen“ tippen.'); return; }
    D.profile = {name: nm || undefined, birthYear: by || 0, sex, height: h || 0, goalKg: goal || 0};
    D.weights.push({id: uid(), d: Date.now(), kg, bf: bf || undefined, mu: mu || undefined});
    const sg = suggestGoals(kg, h, age(), sex); D.goals.kcal = sg.kcal; D.goals.p = sg.p;
    D.settings.ciAsked = dayKey(Date.now());
    closeSheet(); commit(); Native.askNotify();
    toast(`Tagesziel: ${sg.kcal} kcal und ${sg.p} g Eiweiß. Änderbar in den Einstellungen.`);
    setTimeout(() => consentSheet(welcomeChoice), 350);
  };
  $('#obImport').onclick = importData;
  /* Ohne Angaben starten: nur die Bestätigung (18+, keine Beratung) bleibt Pflicht */
  $('#obSkip').onclick = () => {
    D.profile = {name: $('#f_nm').value.trim().slice(0, 30) || undefined, birthYear: 0, sex: $('#f_sex').value || 'm', height: 0, goalKg: 0, skipped: 1};
    D.settings.ciAsked = dayKey(Date.now());
    closeSheet(); commit(); Native.askNotify();
    setTimeout(() => consentSheet(welcomeChoice), 350);
  };
}

/* Einstellungen */
function settingsSheet() {
  const p = D.profile || {}, s = D.settings, g = D.goals;
  const fields = [
    {type: 'html', html: `<button class="gstart" id="openGuide" style="margin-bottom:6px"><span class="stepico" style="--c:var(--teal);width:46px;height:46px">${ic('graduation-cap')}</span><div><b>Anfänger-Guide</b><span>Mischen, Spritzen, erste Wochen, Warnzeichen</span></div>${ic('chevron-right')}</button><button class="gstart" id="openTour" style="margin-bottom:6px"><span class="stepico" style="--c:var(--ind);width:46px;height:46px">${ic('map')}</span><div><b>App-Tour</b><span>In 6 Karten durch alle Bereiche</span></div>${ic('chevron-right')}</button><button class="gstart" id="openBackup" style="margin-bottom:6px;--teal:#3d9cf0"><span class="stepico" style="--c:var(--fat);width:46px;height:46px">${ic('cloud')}</span><div><b>Daten sichern</b><span>${D.settings.bkLast ? bkWhen(D.settings.bkLast, 'z') : 'Noch nie gesichert'}${Backup.supported() && Backup.status().linked ? ', automatisch an' : ''}</span></div>${ic('chevron-right')}</button><button class="gstart" id="openReport" style="margin-bottom:6px;--teal:#6166f5"><span class="stepico" style="--c:var(--ind);width:46px;height:46px">${ic('file-heart')}</span><div><b>Bericht (PDF)</b><span>Spritzen, Gewicht und Befinden zum Mitnehmen</span></div>${ic('chevron-right')}</button>`},
    {type: 'html', html: `<button class="gstart" id="openLang" style="margin-bottom:6px;--teal:#9d5cf0"><span class="stepico" style="--c:var(--vio);width:46px;height:46px">${ic('languages')}</span><div><b>Sprache und Einheiten</b><span>${LANGS.find(l => l[0] === LANG)?.[2] || ''} ${LANGS.find(l => l[0] === LANG)?.[1] || ''}, ${IMP() ? 'Imperial' : 'Metrisch'}</span></div>${ic('chevron-right')}</button>`},
    {type: 'html', html: '<div class="section-title">Profil</div>'},
    {id: 'nm', l: 'Vorname', type: 'text', v: p.name || ''}, {id: 'by', l: 'Geburtsjahr', v: p.birthYear || ''}, {id: 'sex', l: 'Geschlecht', type: 'select', v: p.sex || 'm', options: [['m', 'Männlich'], ['w', 'Weiblich']]},
    {id: 'h', l: 'Größe', u: 'cm', v: p.height || ''}, {id: 'goal', l: 'Zielgewicht', u: 'kg', v: p.goalKg || ''},
    {type: 'html', html: '<div class="section-title">Tagesziele</div>'},
    {id: 'kcal', l: 'Kalorien', u: 'kcal', v: g.kcal}, {id: 'addSport', l: 'Sportkalorien aufs Ziel rechnen', type: 'toggle', v: D.settings.addSport}, {id: 'stepsKcal', l: 'Schritte aus Health mitzählen', type: 'toggle', v: D.settings.stepsKcal !== false}, {id: 'stepBase', l: 'Alltagsschritte ohne Extra-Kalorien', u: 'Schritte', v: stepBase()}, {id: 'checkin', l: 'Tägliches Check-in beim Öffnen', type: 'toggle', v: D.settings.checkin !== false}, {id: 'photoRemind', l: 'Monatsfoto-Erinnerung', type: 'toggle', v: D.settings.photoRemind !== false}, {id: 'p', l: 'Eiweiß', u: 'g', v: g.p}, {id: 'c', l: 'Kohlenhydrate (0 = auto)', u: 'g', v: g.c}, {id: 'f', l: 'Fett (0 = auto)', u: 'g', v: g.f},
    {type: 'html', html: `<button class="btn ghost" style="--c:var(--ora);margin-bottom:10px" id="goalSuggest">${ic('wand-sparkles')}Vorschlag berechnen</button>`},
    {type: 'html', html: '<div class="section-title">Injektion</div>'},
    {id: 'half', l: multiCmp() || usedCmps()[0] !== 'reta' && usedCmps().length ? 'Halbwertszeit Reta' : 'Halbwertszeit', u: 'Tage', v: s.half}, ...usedCmps().filter(k => k !== 'reta').map(k => ({id: 'half_' + k, l: fmtN('Halbwertszeit {n}', CMPS[k].s), u: 'Tage', v: cmpHalf(k) || '', ph: CMPS[k].short ? 'kurz, keine Kurve' : 'unbekannt'})), {id: 'interval', l: 'Abstand', u: 'Tage', v: s.interval},
    ...(IS_APP ? [{id: 'remind', l: 'Erinnerung', type: 'toggle', v: s.remind}, {id: 'hour', l: 'Uhrzeit der Erinnerung', type: 'select', v: s.remindHour, options: Array.from({length: 18}, (_, i) => [i + 5, `${pad2(i + 5)}:00 Uhr`])}] : [{type: 'html', html: '<p class="small mute">Erinnerungen als Mitteilung gibt es nur in den Apps fürs Handy.</p>'}]),
    {type: 'html', html: '<div class="section-title">Laufen</div>'},
    {id: 'runs', l: 'Läufe pro Woche', v: s.runsPerWeek}, {id: 'rmin', l: 'Minuten pro Lauf', u: 'min', v: s.runMinutes},
    {type: 'html', html: `<div class="section-title">${HCN}</div><div id="hcBox">${hcBoxHtml()}</div>`},
    ...(Upd.supported() ? [{type: 'html', html: '<div class="section-title">App-Updates</div>'}, {id: 'updCheck', l: 'Automatisch nach Updates suchen', type: 'toggle', v: D.settings.updCheck !== false}, {type: 'html', html: `<button class="btn ghost" style="--c:var(--teal);margin-bottom:10px" id="updCheckNow">${ic('refresh-cw')}Jetzt nach Updates suchen</button><p class="small mute" style="margin-top:-2px;margin-bottom:12px">${fmtN('Installiert: {n}', esc(Upd.mine()))}. ${Upd.web() ? 'Beim Öffnen und beim Zurückkehren in die App schaut sie höchstens alle 10 Minuten nach einer neuen Version. Dabei werden keine Daten von dir übertragen.' : 'Beim Öffnen fragt die App höchstens alle 30 Minuten bei GitHub nach einer neuen Version. Dabei werden keine Daten von dir übertragen.'}</p>`}] : []),
    {type: 'html', html: '<div class="section-title">KI für Foto und Chat</div>'},
    ...(WEB ? [{type: 'html', html: '<p class="small mute">Foto, Chat und Barcode-Suche laufen über dein Claude-Konto, ohne Schlüssel. Beim ersten Mal fragt Claude, ob die App das darf.</p>'}] : [{type: 'html', html: `<button class="gstart" id="openApi" style="--teal:${AI.key() ? '#16a896' : '#6166f5'}"><span class="stepico" style="--c:${AI.key() ? 'var(--teal)' : 'var(--ind)'};width:46px;height:46px">${ic(AI.key() ? 'plug-zap' : 'plug')}</span><div><b>KI verbinden (optional)</b><span>${AI.key() ? fmtN('Verbunden mit {n}', AI.name()) : 'Für Foto und Chat, z. B. kostenlos mit Google Gemini'}</span></div>${ic('chevron-right')}</button>`}]),
    ...(WEB ? [] : [{type: 'html', html: `<p class="small mute" style="margin-top:-2px;margin-bottom:12px">Am einfachsten mit Google Gemini: kostenloser Schlüssel über Google AI Studio, bis zu einem Tageslimit. Oder OpenAI bzw. Anthropic Claude mit eigenem Guthaben. Der Schlüssel bleibt nur auf diesem Gerät.</p>`}]),
  ];
  formSheet({title: 'Einstellungen', fields, col: 'var(--ind)', extra: `<div class="section-title">Daten</div>
    <button class="btn" style="--c:var(--ind);margin-bottom:10px" id="openData">${ic('shield-check')}Sichern und wiederherstellen</button>
    <button class="btn ghost" style="--c:var(--pro);margin-bottom:10px" id="wipe">${ic('trash-2')}Alle Daten löschen</button>
    <div class="section-title">Personen</div>
    <button class="btn ghost" style="--c:var(--ind);margin-bottom:10px" id="openPeople">${ic('users')}${multiP() ? fmtN('Personen ({n})', D.people.length) : 'Weitere Person hinzufügen'}</button>
    <div class="section-title">Unterstützen</div>
    <div class="card" style="padding:14px;margin-bottom:10px"><p class="small mute" style="margin:0 0 10px">OpenReta ist kostenlos, ohne Werbung und ohne Abo. Wenn dir die App hilft, kannst du die Entwicklung mit einer kleinen Spende unterstützen. Freiwillig, die App bleibt für alle gleich.</p>
    <button class="btn" style="--c:var(--pro)" id="openKofi">${ic('heart')}Entwicklung auf Ko-fi unterstützen</button></div>
    <button class="btn ghost" style="--c:var(--mute);margin-bottom:18px" id="openAbout">${ic('info')}Über OpenReta, Datenschutz, Lizenzen</button>
    <p class="small mute">Daten liegen nur in der App. Beim Deinstallieren sind sie weg, also ab und zu sichern (z. B. in ${IOS ? 'iCloud Drive' : 'Google Drive'}).</p>`,
  onSave: v => {
    D.profile = {...(D.profile || {}), name: (v.nm || '').slice(0, 30) || undefined, birthYear: v.by || 0, sex: v.sex, height: v.h || 0, goalKg: v.goal || 0};
    Object.assign(D.goals, {kcal: v.kcal || 2000, p: v.p || 0, c: v.c || 0, f: v.f || 0});
    for (const k of usedCmps()) if (k !== 'reta' && v['half_' + k] !== undefined) { if (v['half_' + k]) D.settings['half_' + k] = v['half_' + k]; else delete D.settings['half_' + k]; }
    Object.assign(D.settings, {half: v.half || 6, interval: Math.max(Math.round(v.interval || 7), 1), remind: v.remind ?? D.settings.remind, remindHour: v.hour != null && v.hour !== '' ? +v.hour : D.settings.remindHour, addSport: !!v.addSport, stepsKcal: !!v.stepsKcal, stepBase: v.stepBase != null && v.stepBase !== '' ? Math.max(0, Math.round(v.stepBase)) : 5000, checkin: !!v.checkin, photoRemind: !!v.photoRemind, updCheck: v.updCheck ?? D.settings.updCheck, runsPerWeek: Math.min(Math.max(Math.round(v.runs || 2), 1), 7), runMinutes: v.rmin || 30, apiKey: v.key ?? D.settings.apiKey, model: v.model || D.settings.model || 'claude-sonnet-5-5'});
    reminderKey = '';
    if (v.remind) Native.askNotify();
  }});
  $('#goalSuggest').onclick = () => { const w = lastW(); const sg = suggestGoals(w?.kg, num($('#f_h').value), (() => { const y = num($('#f_by').value), n = new Date().getFullYear(); return y > 1900 && y < n ? n - y : null; })(), $('#f_sex').value); $('#f_kcal').value = sg.kcal; $('#f_p').value = sg.p; toast('Vorschlag: etwa 500 kcal unter deinem geschätzten Bedarf, 1,8 g Eiweiß pro kg.'); };
  $('#hcBox').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'hcConnect') { const st = HC.status(); if ((st.granted || []).length) { try { AndroidApp.healthOpenSettings(); } catch (x) {} } else AndroidApp.healthRequest(); }
    if (b.id === 'hcSync') { b.disabled = true; const r = await hcSyncAll(); toast(r.ok ? `Nach ${HCN} übertragen (${r.msg} Einträge)` : `${HCN}: ` + r.msg); await hcPull(true); b.disabled = false; }
    if (b.id === 'hcOff') { D.settings.health = false; save(); $('#hcBox').innerHTML = hcBoxHtml(); icons(); }
  });
  $('#openKofi').onclick = () => Native.url('https://ko-fi.com/A5X32CL8GO');
  $('#wipe').onclick = () => confirmSheet('Alle Daten löschen? Das kann nicht rückgängig gemacht werden.', 'Alles löschen', () => { for (const p of fullData().photos || []) Photos.del(p.id); Native.cancel(1); Native.cancel(2); for (let n = 0; n < 8; n++) Native.cancel(40 + n); D = defaults(); splitPersons(); reminderKey = ''; commit(); onboarding(); });
  const og = $('#openGuide'); if (og) og.onclick = () => guideSheet();
  const oa = $('#openApi'); if (oa) oa.onclick = () => apiSheet();
  const ot = $('#openTour'); if (ot) ot.onclick = () => tourSheet(0);
  const ol = $('#openLang'); if (ol) ol.onclick = () => langSheet();
  const ob = $('#openBackup'); if (ob) ob.onclick = () => dataSheet();
  const orp = $('#openReport'); if (orp) orp.onclick = () => reportSheet();
  const oab = $('#openAbout'); if (oab) oab.onclick = () => aboutSheet();
}
function importData() { return restorePick(null); }
async function exportCsv() {
  const q = v => { const s = v == null ? '' : String(v); return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const n = v => v == null || v === '' ? '' : String(v).replace('.', ',');
  const dt = ts => `${toDateInput(ts)} ${ftime(ts)}`;
  const parts = [
    ['Injektionen', ['Datum', 'Wirkstoff', 'mg', 'Einheiten', 'Stelle', 'Notiz'], D.inj.map(i => [dt(i.d), CMPS[cmpOf(i)].n, n(i.mg), i.parts ? q(i.parts.map(x => n(x.units)).join(' + ')) : n(i.units), q(siteLabel(i.site)), q(i.note)])],
    ['Entnahmen', ['Datum', 'mg', 'Art', 'Fuer', 'Notiz'], (D.outs || []).map(o => [dt(o.d), n(o.mg), q(OUT_KINDS[o.kind]?.[0] || o.kind), q(o.who), q(o.note)])],
    ['Pausen', ['Datum', 'Art', 'Bis', 'Grund', 'Notiz'], D.skips.map(o => [toDateInput(o.d), o.kind === 'pause' ? 'Pause' : 'Ausgelassen', o.until ? toDateInput(o.until) : '', q(skipReason(o.reason)), q(o.note)])],
    ['Vials', ['Wirkstoff', 'Gemischt', 'mg', 'ml', 'Haltbar bis', 'Status'], D.vials.map(v => [CMPS[cmpOf(v)].n, toDateInput(v.mixed), n(v.total), n(v.water), v.exp ? toDateInput(v.exp) : '', v.active ? 'aktiv' : 'abgeschlossen'])],
    ['Koerper', ['Datum', 'kg', 'Koerperfett %', 'Muskeln kg', 'Wasser %', 'Bauch cm', 'Huefte cm', 'Brust cm', 'Arm cm', 'Oberschenkel cm'], D.weights.map(w => [dt(w.d), n(w.kg), n(w.bf), n(w.mu), n(w.water), n(w.waist), n(w.hip), n(w.chest), n(w.arm), n(w.thigh)])],
    ['Ernaehrung', ['Datum', 'Mahlzeit', 'Lebensmittel', 'g', 'kcal', 'Eiweiss g', 'Kohlenhydrate g', 'Fett g'], D.foods.map(f => [dt(f.d), q(f.meal), q(f.n), n(f.g), n(f.kcal), n(f.p), n(f.c), n(f.f)])],
    ['Befinden', ['Datum', 'Stimmung (1-5)', 'Energie', 'Hunger', 'Schlaf', 'Beschwerden', 'Ruhepuls', 'Notiz'], (D.checks || []).map(c => [dt(c.d), c.mood, c.energy ?? '', c.hunger ?? '', c.sleep ?? '', q(Object.entries(c.sym || {}).map(([k, v]) => (SYMS.find(s => s[0] === k)?.[1] || k) + (v === 2 ? ' stark' : '')).join(', ')), c.rhr ?? '', q(c.note || '')])],
    ['Training', ['Datum', 'Art', 'Titel', 'Minuten', 'km', 'kcal verbrannt'], D.workouts.map(w => [dt(w.d), w.kind === 'lauf' ? 'Lauf' : 'Kraft', q(w.title || ''), n(w.min), n(w.km), burned(w)])],
    ['Saetze', ['Datum', 'Titel', 'Uebung', 'Satz', 'kg', 'Wdh', 'Reserve'], D.workouts.filter(w => w.kind !== 'lauf').flatMap(w => (w.sets || []).map(s => [dt(w.d), q(w.title), q(DATA.ex[s.ex]?.n || s.ex), s.i + 1, n(s.w), s.r, s.rir ?? '']))]
  ];
  const text = '﻿' + parts.map(p => `${p[0]}\n${p[1].join(';')}\n${p[2].map(r => r.join(';')).join('\n')}`).join('\n\n');
  const ok = await Native.save(`OpenReta-Tabelle-${toDateInput(Date.now())}.csv`, 'text/csv', text);
  toast(ok ? 'Tabelle gespeichert' : 'Nicht gespeichert');
}

/* Injektionen und Vial */
function siteButtons(current) {
  return `<div class="small mute" style="font-weight:900;margin:4px 0 6px">Stelle</div><div class="sitegrid" id="sites">${SITE_IDS.map(s => `<button type="button" aria-pressed="${s === current}" data-site="${esc(s)}">${esc(siteLabel(s))}</button>`).join('')}</div>`;
}
function injSheet(item, draft) {
  let cmp = draft ? draft.cmp : item ? cmpOf(item) : cmpOf(activeVial() || lastInj());
  const li = [...D.inj].reverse().find(i => cmpOf(i) === cmp) || lastInj();
  const sel0 = draft ? draft.site : item ? siteId(item.site) : nextSite();
  const fields = [{id: 'd', l: 'Zeitpunkt', type: 'datetime', v: draft ? draft.d : item ? item.d : Date.now()}, {id: 'mg', l: 'Dosis', u: 'mg', v: draft ? draft.mg : item ? item.mg : (li ? li.mg : D.calc.dose)}, {type: 'html', html: `<div class="card" style="padding:12px"><div class="row between"><b>Stelle</b><span class="chip" style="--c:var(--ind)" id="siteSel">${esc(siteLabel(sel0))}</span></div><div id="sites" data-sel="${esc(sel0)}" style="margin-top:6px">${siteMap(sel0, true)}</div><p class="small mute" style="margin:4px 0 0;text-align:center">Antippen zum Wählen. Rot: in den letzten 3 Tagen benutzt.</p></div>`}, {id: 'note', l: 'Notiz', type: 'text', v: draft ? draft.note : item?.note || '', ph: 'optional'}];
  const byId = id => D.vials.find(x => x.id === id);
  let vialOf = item ? byId(item.vial) : vialFor(cmp);
  /* Aufteilen: der Rest aus "from", der Unterschied aus "to" */
  let split = draft?.split ? {from: byId(draft.split.from), to: byId(draft.split.to)} : item?.parts ? {from: byId(item.parts[0].vial), to: byId(item.parts[1].vial)} : null;
  if (split && (!split.from || !split.to)) split = null;
  let noA = false, noB = false, shown = '';
  const avail = v => vialLeft(v) + (item ? injFrom(item, v) : 0);
  const share = mg => { const a = Math.min(Math.max(avail(split.from), 0), mg); return {a, b: Math.max(mg - a, 0)}; };
  const oldRest = () => item || !vialOf ? null : D.vials.filter(o => o !== vialOf && !o.active && cmpOf(o) === cmp && vialLeft(o) > .005 && (o.finished || 0) > Date.now() - 60 * DAY && (o.mixed || 0) <= (vialOf.mixed || 0)).sort((x, y) => (y.finished || 0) - (x.finished || 0))[0] || null;
  const curMg = () => num($('#f_mg').value) || 0;
  const draftNow = () => ({d: readField(fields[0]) || Date.now(), mg: curMg(), site: $('#sites').dataset.sel || '', note: $('#f_note').value.trim(), cmp});
  formSheet({title: item ? 'Injektion ändern' : 'Injektion eintragen', fields, top: `${multiP() ? `<div class="pfor">${pAvatar(pid(), 24)}<span>${fmtN('Für {n}', `<b>${esc(pName())}</b>`)}</span></div>` : ''}${cmpChips(cmp, 'icmp')}<div id="splitBox"></div><p class="small mute" id="unitsHint" style="margin-top:-6px"></p>`,
    onSave: x => {
      if (!x.mg || x.mg <= 0) { toast('Bitte eine Dosis eintragen.'); return false; }
      const site = $('#sites').dataset.sel || '';
      const c = cmp === 'reta' ? undefined : cmp;
      let rec;
      if (split) {
        const {a, b} = share(x.mg);
        if (b < .0005) rec = {vial: split.from.id, units: x.mg / conc(split.from) * 100, parts: undefined};
        else if (a < .0005) rec = {vial: split.to.id, units: x.mg / conc(split.to) * 100, parts: undefined};
        else rec = {vial: split.to.id, units: undefined, parts: [{vial: split.from.id, mg: a, units: a / conc(split.from) * 100}, {vial: split.to.id, mg: b, units: b / conc(split.to) * 100}]};
      } else rec = {vial: vialOf?.id, units: vialOf ? x.mg / conc(vialOf) * 100 : undefined, parts: undefined};
      if (item) Object.assign(item, {d: x.d, mg: x.mg, site, note: x.note, cmp: c, ...rec});
      else D.inj.push({id: uid(), d: x.d, mg: x.mg, site, note: x.note, cmp: c, ...rec});
      if (!rec.parts) for (const k of ['parts', 'units']) if (item && item[k] === undefined) delete item[k];
      if (split && rec.parts) {
        const f = split.from;
        if (f.active && vialLeft(f) <= .005 && split.to.active !== false) { f.active = false; f.finished = Date.now(); }
        if (split.to.active) U.vialSel = split.to.id;
      }
      sortBy('inj');
      if (!item) toast(rec.parts ? fmtN('Eingetragen: {n}. Nächste {m}.', `${fmt(rec.parts[0].mg, 2)} + ${fmt(rec.parts[1].mg, 2)} mg`).replace('{m}', countdown(nextDue())) : `Eingetragen. Nächste ${countdown(nextDue())}.`);
    },
    onDelete: item ? () => { D.inj = D.inj.filter(i => i !== item); } : null});
  const row = (v, mg, label, delay) => `<div class="srow" style="animation-delay:${delay}ms"><span class="sv">${contSVG(v, Math.max(avail(v) - mg, 0) / v.total, 20)}</span><div style="flex:1;min-width:0"><b>${label}</b><div class="small mute">${fmt(mg, 2)} mg, ${fmtN('danach {n} mg drin', fmt(Math.max(avail(v) - mg, 0), 2))}</div></div><div class="su"><b class="num">${fmt(mg / conc(v) * 100)}</b><small>${UNIT}</small></div></div>`;
  const card = (key, col, icon, html) => `<div class="splitcard${shown === key ? '' : ' anim'}" style="--c:${col}">${html.replace('{ICON}', `<span class="sico">${ic(icon)}</span>`)}</div>`;
  const upd = () => {
    const box = $('#splitBox'), h = $('#unitsHint'); if (!box || !h) return;
    const mg = curMg();
    let html = '', key = '';
    if (split) {
      const {a, b} = share(mg);
      key = 'split';
      html = card(key, 'var(--teal)', 'split', `<div class="row" style="gap:10px;margin-bottom:8px">{ICON}<div style="flex:1"><b>Auf zwei Vials aufgeteilt</b><div class="small mute">${fmtN('Eine Injektion mit {n} mg', fmt(mg, 2))}</div></div><button type="button" class="iconbtn" id="splitOff" aria-label="Nicht aufteilen" style="width:36px;height:36px">${ic('x')}</button></div>
        ${row(split.from, a, `1. ${fmtN('Altes {n}', contName(split.from))}`, 60)}<div class="sarrow">${ic('arrow-down')}</div>${row(split.to, b, `2. ${fmtN('Neues {n}', contName(split.to))}`, 160)}
        <p class="small mute" style="margin:8px 2px 0">Die Einheiten sind getrennt gerechnet, weil die Mischung in beiden Vials verschieden sein kann.</p>${[[split.from, a], [split.to, b]].map(([v, m]) => syrNote(m / conc(v) * 100)).filter(Boolean).map(t => `<p class="small" style="margin:6px 2px 0;color:var(--ora);font-weight:800">${esc(t)}</p>`).join('')}`);
      h.textContent = '';
    } else if (vialOf && !noA && avail(vialOf) > .005 && mg - avail(vialOf) > .005) {
      key = 'A';
      html = card(key, 'var(--ora)', 'flask-conical', `<div class="row" style="gap:10px;align-items:flex-start">{ICON}<div style="flex:1"><b>${fmtN('Im Vial sind nur noch {n} mg', fmt(avail(vialOf), 2))}</b><div class="small mute" style="margin-top:2px">${fmtN('Die fehlenden {n} mg aus einem neuen Vial nehmen?', fmt(mg - avail(vialOf), 2))}</div></div></div>
        <div class="sbtns"><button type="button" class="btn" style="--c:var(--teal)" id="splitA">${ic('split')}Aufteilen</button><button type="button" class="btn ghost" style="--c:var(--mute)" id="noA">Nein</button></div>`);
      h.textContent = '';
    } else {
      const o = !noB && oldRest();
      if (o) {
        key = 'B';
        html = card(key, 'var(--vio)', 'history', `<div class="row" style="gap:10px;align-items:flex-start">{ICON}<div style="flex:1"><b>${fmtN('Im alten Vial sind noch {n} mg', fmt(vialLeft(o), 2))}</b><div class="small mute" style="margin-top:2px">Zuerst diesen Rest nehmen und nur den Unterschied aus dem neuen Vial?</div><div class="small mute" style="margin-top:2px;opacity:.8">${fmtN('Gemischt am {n}', fdate(o.mixed))}</div></div></div>
          <div class="sbtns"><button type="button" class="btn" style="--c:var(--teal)" id="splitB" data-v="${o.id}">${ic('split')}Rest zuerst</button><button type="button" class="btn ghost" style="--c:var(--mute)" id="emptyB" data-v="${o.id}">Ist leer</button></div>`);
      }
      if (!vialOf) h.textContent = fmtN('Kein aktives {n}-Vial. Leg eins an, dann zieht die App jede Dosis ab und zeigt die Einheiten.', CMPS[cmp].s);
      else h.textContent = `${fmt(mg / conc(vialOf) * 100)} Einheiten auf der U-100-Spritze (${fmt(mg / conc(vialOf), 3)} ml). Im Vial danach ${fmt(Math.max(avail(vialOf) - mg, 0), 2)} mg.${syrNote(mg / conc(vialOf) * 100) ? ' ' + syrNote(mg / conc(vialOf) * 100) : ''}`;
    }
    if (key !== shown || key === 'split') { box.innerHTML = html; icons(); }
    shown = key;
  };
  $('#splitBox').addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    Native.vibrate(15);
    if (t.id === 'splitOff') { split = null; noA = noB = true; shown = ''; }
    if (t.id === 'noA') noA = true;
    if (t.id === 'splitB') split = {from: byId(t.dataset.v), to: vialOf};
    if (t.id === 'emptyB') { const o = byId(t.dataset.v); o.adj = (o.adj || 0) + vialLeft(o); save(); noB = true; toast('Altes Vial als leer markiert'); }
    if (t.id === 'splitA') { const d = draftNow(), from = vialOf.id; newVialSheet(false, {cmp, from, back: () => injSheet(null, d), after: id => injSheet(null, {...d, split: {from, to: id}})}); return; }
    upd();
  });
  $('#f_mg').addEventListener('input', upd); upd();
  $('#icmp').onclick = e => { if (e.target.closest('[data-cmpnew]')) { const d = draftNow(); customCmpSheet(k => injSheet(item, {...d, cmp: k})); return; } const b = e.target.closest('[data-cmp]'); if (!b) return; cmp = b.dataset.cmp; document.querySelectorAll('#icmp [data-cmp]').forEach(x => x.setAttribute('aria-pressed', x.dataset.cmp === cmp)); vialOf = item && cmpOf(item) === cmp ? byId(item.vial) : vialFor(cmp); split = null; noA = noB = false; if (!item) { const l = [...D.inj].reverse().find(i => cmpOf(i) === cmp); if (l) $('#f_mg').value = fmt(l.mg, 3); } upd(); };
  $('#sites').addEventListener('click', e => { const b = e.target.closest('[data-site]'); if (!b) return; const s = b.dataset.site; $('#sites').dataset.sel = s; $('#sites').innerHTML = siteMap(s, true); $('#siteSel').textContent = siteLabel(s); Native.vibrate(15); });
}
/* Dosis bewusst auslassen oder Pause eintragen */
function skipSheet(item) {
  let kind = item ? item.kind : 'skip';
  const due = nextDue();
  formSheet({title: item ? 'Eintrag ändern' : 'Auslassen oder Pause', col: 'var(--ind)',
    top: `<div class="seg" id="skKind" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:10px"><button data-k="skip">Eine Dosis</button><button data-k="pause">Pause</button></div><p class="small mute" id="skHint" style="margin-top:0"></p>`,
    fields: [{id: 'd', l: 'Datum', type: 'date', v: item ? item.d : (due && due < Date.now() + DAY ? due : Date.now())}, {id: 'until', l: 'Ende (optional)', type: 'date', v: item?.until || Date.now() + 14 * DAY}, {type: 'html', html: `<label class="f" for="f_open">Ohne Enddatum<input id="f_open" type="checkbox" class="sw" ${item && item.kind === 'pause' && !item.until ? 'checked' : ''}></label>`}, {id: 'reason', l: 'Grund', type: 'select', v: item?.reason || (kind === 'skip' ? 'interval' : 'break'), options: [['', 'Keine Angabe'], ...SKIP_REASONS]}, {id: 'note', l: 'Notiz', type: 'text', v: item?.note || '', ph: 'optional'}],
    onSave: x => {
      const open = kind === 'pause' && $('#f_open').checked;
      const until = kind === 'pause' && !open ? atHour(x.until) : undefined;
      if (until && until <= x.d) { toast('Das Ende muss nach dem Beginn liegen.'); return false; }
      const rec = {kind, d: kind === 'pause' ? dayStart(x.d) : x.d, until, reason: x.reason || undefined, note: x.note || undefined};
      if (item) Object.assign(item, rec); else D.skips.push({id: uid(), ...rec});
      sortBy('skips');
      toast(kind === 'skip' ? fmtN('Eingetragen. Nächste {n}.', countdown(nextDue())) : 'Pause eingetragen');
    },
    onDelete: item ? () => { D.skips = D.skips.filter(i => i !== item); } : null});
  const draw = () => {
    document.querySelectorAll('#skKind button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === kind));
    const pause = kind === 'pause', open = $('#f_open').checked;
    $('#f_until').closest('label').style.display = pause && !open ? '' : 'none';
    $('#f_open').closest('label').style.display = pause ? '' : 'none';
    $('#f_d').closest('label').firstChild.textContent = pause ? 'Beginn' : 'Datum';
    $('#skHint').textContent = pause ? 'Für mehrere Tage oder Wochen ohne Spritze. Solange die Pause läuft, gibt es keine Erinnerung und nichts ist „überfällig“. Am Ende erinnert dich die App.' : 'Du lässt eine fällige Dosis bewusst aus, z. B. bei einem Intervall-Plan. Die nächste Fälligkeit verschiebt sich um ein Intervall.';
  };
  $('#skKind').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; kind = b.dataset.k; if (!item) $('#f_reason').value = kind === 'skip' ? 'interval' : 'break'; draw(); };
  $('#f_open').onchange = draw;
  draw();
}
function endPause() {
  const p = activePause(); if (!p) return;
  confirmSheet('Pause heute beenden?', 'Pause beenden', () => { p.until = Date.now(); commit(); toast('Pause beendet. Die nächste Injektion ist jetzt fällig.'); }, 'var(--ind)');
}
/* Wirkstoff-Auswahl: kleine Vial-Gläser nach Gruppen, mit Suche und eigenen Peptiden */
const cmpTile = (k, sel, i) => `<button type="button" class="ctile" data-cmp="${k}" aria-pressed="${k === sel}" aria-label="${esc(CMPS[k].n)}" style="--c:${CMPS[k].c};animation-delay:${Math.min(i, 24) * 22}ms" data-q="${esc((CMPS[k].n + ' ' + CMPS[k].s + ' ' + (CMPS[k].a || '')).toLowerCase())}"><span class="cv">${vialSVG(.62, 14, k)}</span><b>${esc(CMPS[k].s)}</b></button>`;
function cmpPicker(sel) {
  let i = 0;
  return `<div class="cpick"><label class="csearch">${ic('search')}<input type="search" class="cmpq" placeholder="Peptid suchen, z. B. BPC oder Tesa" autocomplete="off" enterkeyhint="search" aria-label="Peptid suchen"></label>
    ${CMP_CATS.map(([c, l]) => { const ks = CMP_KEYS.filter(k => CMPS[k].cat === c); if (!ks.length && c !== 'own') return ''; return `<div class="ccat"><div class="ccath">${l}</div><div class="cgrid">${ks.map(k => cmpTile(k, sel, i++)).join('')}${c === 'own' ? `<button type="button" class="ctile cnew" data-cmpnew="1" style="--c:var(--mute);animation-delay:${Math.min(i, 24) * 22}ms"><span class="cv cplus">${ic('plus')}</span><b>Eigenes</b></button>` : ''}</div></div>`; }).join('')}
    <p class="small mute cnone" hidden>Nichts gefunden. Unter „Eigene“ kannst du es selbst anlegen.</p></div>`;
}
const cmpInfo = k => hasCurve(k) ? fmtN('Halbwertszeit etwa {n} Tage, die App zeichnet eine Spiegel-Kurve.', fmt(cmpHalf(k), 1)) : CMPS[k].short ? 'Wirkt nur Minuten bis Stunden: keine Spiegel-Kurve, aber Tagebuch, Vial-Menge und Einheiten.' : 'Keine verlässlichen Daten zur Halbwertszeit: keine Spiegel-Kurve. In den Einstellungen kannst du selbst eine eintragen.';
/* Beim Eintragen nur die Wirkstoffe, die du nutzt, plus „Andere“ für die ganze Auswahl */
const cmpChips = (sel, id = 'cmpSel') => { const ks = [...new Set([sel, ...usedCmps(), ...activeVials().map(cmpOf)])].filter(k => CMPS[k]); return `<div class="small mute" style="font-weight:900;margin:2px 0 6px">Wirkstoff</div><div class="cchips" id="${id}">${ks.map(k => `<button type="button" data-cmp="${k}" aria-pressed="${k === sel}" style="--c:${CMPS[k].c}">${esc(CMPS[k].s)}</button>`).join('')}<button type="button" data-cmpmore="1" class="cmore">${ic('search')}Andere</button></div>`; };
document.addEventListener('click', e => {
  const m = e.target.closest('[data-cmpmore]'); if (!m) return;
  const box = m.closest('.cchips'), sel = box.querySelector('[aria-pressed=true]')?.dataset.cmp;
  box.classList.remove('cchips'); box.innerHTML = cmpPicker(sel); icons(); box.querySelector('.cmpq')?.focus();
});
document.addEventListener('input', e => {
  if (!e.target.classList?.contains('cmpq')) return;
  const q = e.target.value.trim().toLowerCase().replace(/\s+/g, ' '), pk = e.target.closest('.cpick'); let any = 0;
  pk.querySelectorAll('.ctile[data-cmp]').forEach(t => { const ok = !q || q.split(' ').every(w => t.dataset.q.includes(w)); t.hidden = !ok; if (ok) any++; });
  pk.querySelectorAll('.ccat').forEach(c => { c.hidden = !c.querySelector('.ctile:not([hidden])'); });
  pk.querySelector('.cnone').hidden = !!any;
});
const CUSTOM_COLS = ['#7c5cf0', '#d63f7a', '#e0752c', '#c79a1c', '#2e9e5b', '#0d9f8f', '#2a7fb8', '#5f7fa0'];
function customCmpSheet(after) {
  let col = CUSTOM_COLS.find(c => !(D.settings.cmps || []).some(x => x.c === c)) || CUSTOM_COLS[0];
  formSheet({title: 'Eigenes Peptid', col: 'var(--vio)', saveLabel: 'Anlegen',
    top: '<p class="small mute" style="margin-top:0">Für alles, was nicht in der Liste steht. Ohne Halbwertszeit zeichnet die App keine Kurve, erfasst aber Injektionen, Vial-Menge und Einheiten.</p>',
    fields: [{id: 'nm', l: 'Name', type: 'text', ph: 'z. B. Retatrutide + Cagri'}, {id: 'half', l: 'Halbwertszeit (optional)', u: 'Tage', ph: 'unbekannt'}, {type: 'html', html: `<div class="section-title">Farbe</div><div class="pcols">${CUSTOM_COLS.map(c => `<button type="button" data-ccol="${c}" style="--c:${c}" aria-pressed="${c === col}" aria-label="${c}"></button>`).join('')}</div>`}],
    onSave: v => {
      const n = (v.nm || '').trim().slice(0, 30); if (!n) { toast('Bitte einen Namen eingeben.'); return false; }
      const k = 'c_' + uid().slice(0, 6);
      D.settings.cmps = [...(D.settings.cmps || []), {k, n, c: col, half: v.half > 0 ? v.half : 0}];
      regCustomCmps();
      if (after) setTimeout(() => after(k), 60);
    }});
  document.querySelectorAll('[data-ccol]').forEach(b => b.onclick = () => { col = b.dataset.ccol; document.querySelectorAll('[data-ccol]').forEach(y => y.setAttribute('aria-pressed', y.dataset.ccol === col)); });
}
function newVialSheet(addCmp, opt = {}) {
  let type = D.settings.lastCont === 'pen' ? 'pen' : 'vial';
  const act = activeVials().map(cmpOf);
  let cmp = opt.cmp || (addCmp ? (CMP_KEYS.find(k => !act.includes(k)) || 'reta') : cmpOf(activeVial() || D.inj[D.inj.length - 1]));
  const lastMg = k => D.settings.lastMg?.[k], lastMl = k => D.settings.lastMl?.[k];
  formSheet({title: 'Vial oder Pen anlegen', col: 'var(--vio)', fields: [{id: 'd', l: 'Gemischt am', type: 'date', v: Date.now()}, {id: 'mg', l: 'Wirkstoff im Vial', u: 'mg', v: lastMg(cmp) ?? '', ph: 'z. B. 10, 30 oder 50'}, {id: 'ml', l: 'BAC-Wasser', u: 'ml', v: lastMl(cmp) ?? D.calc.water ?? 2}, {id: 'units', l: 'Füllmenge', u: 'E', v: D.settings.penUnits || 80}, {id: 'exp', l: 'Haltbar bis', type: 'date', v: Date.now() + (D.settings.vialDays || 28) * DAY}, {type: 'html', html: `<p class="small mute" style="margin-top:-4px">Datum laut Packungsbeilage, Hersteller oder Apotheke eintragen. Vorgabe: ${D.settings.vialDays || 28} Tage nach dem Anmischen. Die App erinnert 2 Tage vorher und am Tag selbst.</p>`}],
    top: `${opt.back ? `<div class="splitcard anim" style="--c:var(--teal);margin-bottom:12px"><div class="row" style="gap:10px"><span class="sico">${ic('split')}</span><div style="flex:1"><b>Neues Vial für den Rest</b><div class="small mute">Nach dem Speichern geht es mit deiner Injektion weiter.</div></div></div><button type="button" class="chip preset" style="--c:var(--mute);margin-top:8px" id="nvBack">${ic('arrow-left')}Zurück zur Injektion</button></div>` : ''}<div class="small mute" style="font-weight:900;margin:2px 0 6px">Welches Peptid?</div><div id="cmpSel">${cmpPicker(cmp)}</div><div class="cinfo" id="cmpInfo"></div><div class="row" style="gap:12px;justify-content:center;margin:4px 0 8px;color:var(--ink)" id="vtypes"></div><p class="small mute" id="cmpNote" style="margin-top:-4px"></p>`,
    onSave: x => {
      const pen = type === 'pen', ml = pen ? (x.units || 0) / 100 : x.ml;
      if (!x.mg || !ml) { toast(pen ? 'Bitte Wirkstoff und Füllmenge eintragen.' : 'Bitte Wirkstoff und Wasser eintragen.'); return false; }
      for (const o of D.vials) if (o.active && cmpOf(o) === cmp) { o.active = false; o.finished = Date.now(); }
      const id = uid(), others = activeVials().filter(o => cmpOf(o) !== cmp).length;
      D.vials.push({id, cmp: cmp === 'reta' ? undefined : cmp, type: pen ? 'pen' : undefined, mixed: x.d, total: x.mg, water: ml, adj: 0, active: true, exp: x.exp > x.d ? x.exp : undefined});
      U.vialSel = id;
      if (CMPS[cmp].inc && incCount() > 1 && !D.settings.comboSeen) { D.settings.comboSeen = 1; setTimeout(comboSheet, 300); }
      if (x.exp > x.d) D.settings.vialDays = Math.max(1, Math.round((dayStart(x.exp) - dayStart(x.d)) / DAY));
      D.settings.lastCont = type; if (pen) D.settings.penUnits = x.units; else { D.calc.vial = x.mg; D.calc.water = x.ml; D.settings.lastMl = {...(D.settings.lastMl || {}), [cmp]: x.ml}; }
      D.settings.lastMg = {...(D.settings.lastMg || {}), [cmp]: x.mg};
      if (opt.after) setTimeout(() => opt.after(id), 60);
    }});
  const nb = $('#nvBack'); if (nb) nb.onclick = () => { closeSheet(); opt.back(); };
  const drawTypes = () => { $('#vtypes').innerHTML = `<button class="ctype" data-vtype="vial">${vialSVG(.7, 30, cmp)}<b>Vial</b></button><button class="ctype" data-vtype="pen">${penSVG(.7, 30, cmp)}<b>Pen</b></button>`; document.querySelectorAll('[data-vtype]').forEach(b => b.onclick = () => setType(b.dataset.vtype)); };
  const setCmp = k => {
    cmp = k; document.querySelectorAll('#cmpSel [data-cmp]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cmp === k));
    const old = vialFor(k), other = activeVials().filter(o => cmpOf(o) !== k);
    const ci = $('#cmpInfo'); if (ci) { ci.innerHTML = `${vialSVG(.62, 11, k)}<span><b>${esc(CMPS[k].n)}</b><br>${esc(cmpInfo(k))}</span>`; ci.style.setProperty('--c', CMPS[k].c); ci.classList.remove('pop'); void ci.offsetWidth; ci.classList.add('pop'); }
    if (!mgTouched) { $('#f_mg').value = lastMg(k) != null ? fmt(lastMg(k), 2) : ''; if (lastMl(k) != null) $('#f_ml').value = fmt(lastMl(k), 2); }
    $('#cmpNote').textContent = old ? fmtN('Das bisherige aktive {n} wird damit abgeschlossen.', `${CMPS[k].s}-${isPen(old) ? 'Pen' : 'Vial'}`) : other.length ? 'Kommt als weiterer Wirkstoff neben dein aktives Vial. Beim Eintragen wählst du, woraus du spritzt.' : '';
    drawTypes(); setType(type);
  };
  let mgTouched = false;
  $('#cmpSel').onclick = e => { if (e.target.closest('[data-cmpnew]')) { customCmpSheet(k => newVialSheet(addCmp, {...opt, cmp: k})); return; } const b = e.target.closest('[data-cmp]'); if (b) { setCmp(b.dataset.cmp); Native.vibrate(12); } };
  $('#f_mg').addEventListener('input', () => { mgTouched = true; });
  const setType = t => {
    type = t;
    document.querySelectorAll('[data-vtype]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vtype === t));
    $('#f_ml').closest('label').style.display = t === 'pen' ? 'none' : '';
    $('#f_units').closest('label').style.display = t === 'pen' ? '' : 'none';
    const dl = $('#f_d').closest('label'); dl.firstChild.textContent = t === 'pen' ? 'Angebrochen am' : 'Gemischt am';
  };
  setCmp(cmp);
  $('#f_d').addEventListener('change', () => { const t = new Date($('#f_d').value + 'T12:00').getTime(); if (!isNaN(t)) $('#f_exp').value = toDateInput(t + (D.settings.vialDays || 28) * DAY); });
}
function vialFixSheet() {
  const v = activeVial(); if (!v) return;
  formSheet({title: `${contName(v)} ändern`, col: 'var(--vio)', fields: [{id: 'mixed', l: 'Gemischt am', type: 'date', v: v.mixed}, {id: 'exp', l: 'Haltbar bis', type: 'date', v: v.exp || (v.mixed + (D.settings.vialDays || 28) * DAY)}, {id: 'left', l: 'Tatsächlich noch drin', u: 'mg', v: Math.round(vialLeft(v) * 100) / 100}],
    extra: `<p class="small mute">„Tatsächlich noch drin“ nur ändern, wenn etwas fehlt, das nicht eingetragen ist. Für eine Dosis für jemand anderen oder Verworfenes besser „Entnahme“ nutzen.</p><button class="btn ghost" style="--c:var(--ora);margin-bottom:10px" id="vialDone">${ic('archive')}${contName(v)} ist leer, abschließen</button>`,
    onSave: x => { if (x.left == null) return false; v.mixed = x.mixed; v.exp = x.exp > x.mixed ? x.exp : undefined; const diff = vialLeft(v) - x.left; if (Math.abs(diff) > .0001) v.adj = (v.adj || 0) + diff; expKey = ''; }});
  $('#vialDone').onclick = () => { v.active = false; v.finished = Date.now(); closeSheet(); commit(); };
}
function vialListSheet() {
  const list = [...D.vials].reverse();
  sheet(`<h2 class="sh">Alle Vials und Pens</h2>${list.map(v => { const sh = vialOuts(v).filter(o => o.kind === 'share').reduce((s, o) => s + o.mg, 0); return `<div class="item"><div style="color:var(--ink)">${contSVG(v, vialLeft(v) / v.total, 18)}</div><div style="flex:1"><b>${contName(v)}: ${contSize(v)}</b><div class="small mute">Gemischt ${fdate(v.mixed)}${v.exp ? `, haltbar bis ${fdate(v.exp)}` : ''}${v.active ? ', aktiv' : v.finished ? `, abgeschlossen ${fdate(v.finished)}` : ''}</div><div class="small mute">Du ${fmt(vialOwn(v), 2)} mg${sh ? `, andere ${fmt(sh, 2)} mg` : ''}</div></div><b class="num">${fmt(vialLeft(v), 2)} mg</b></div>`; }).join('')}<button class="btn" style="margin-top:12px" data-close>Fertig</button>`);
}
/* Entnahme: Dosis für jemand anderen, verworfen oder sonstiges. Zieht vom Vial ab, zählt nicht als eigene Injektion. */
function outSheet(item) {
  const v = item ? D.vials.find(x => x.id === item.vial) : activeVial();
  if (!v && !item) { toast('Erst ein Vial anlegen.'); return; }
  const last = [...(D.outs || [])].reverse().find(o => o.kind === 'share');
  let kind = item ? item.kind : 'share';
  const names = [...new Set((D.outs || []).filter(o => o.who).map(o => o.who))].slice(-4);
  const fields = [{id: 'd', l: 'Zeitpunkt', type: 'datetime', v: item ? item.d : Date.now()}, {id: 'mg', l: 'Menge', u: 'mg', v: item ? item.mg : (last ? last.mg : D.calc.dose)},
    {type: 'html', html: `<p class="small mute" id="outHint" style="margin-top:-6px"></p>`},
    {id: 'who', l: 'Für wen', type: 'text', v: item ? item.who || '' : (last?.who || ''), ph: 'z. B. Sam'},
    {type: 'html', html: names.length ? `<div class="chips" id="whoChips" style="margin:-4px 0 10px">${names.map(n => `<button type="button" class="chip preset" style="--c:var(--teal)" data-who="${esc(n)}">${esc(n)}</button>`).join('')}</div>` : ''},
    {id: 'note', l: 'Notiz', type: 'text', v: item?.note || '', ph: 'optional'}];
  formSheet({title: item ? 'Entnahme ändern' : 'Entnahme aus dem Vial', col: 'var(--teal)', fields,
    top: `<div class="seg" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:12px" id="outKind">${Object.entries(OUT_KINDS).map(([k, x]) => `<button type="button" aria-pressed="${k === kind}" data-kind="${k}">${x[0].replace('Für jemand anderen', 'Jemand anderes')}</button>`).join('')}</div>`,
    onSave: x => {
      if (!x.mg || x.mg <= 0) { toast('Bitte eine Menge eintragen.'); return false; }
      const e = {d: x.d, mg: x.mg, kind, who: kind === 'share' ? x.who : '', note: x.note};
      if (item) Object.assign(item, e); else (D.outs = D.outs || []).push({id: uid(), vial: v.id, ...e});
      D.outs.sort((a, b) => a.d - b.d);
      if (!item) toast(`${fmt(x.mg, 2)} mg abgezogen. Im Vial: ${fmt(vialLeft(v), 2)} mg.`);
    },
    onDelete: item ? () => { D.outs = D.outs.filter(o => o !== item); } : null});
  const upd = () => {
    const mg = num($('#f_mg').value) || 0, h = $('#outHint');
    if (h && v) h.textContent = `${fmt(mg / conc(v) * 100)} Einheiten (${fmt(mg / conc(v), 3)} ml). Im Vial danach ${fmt(Math.max(vialLeft(v) - (item ? 0 : mg), 0), 2)} mg.`;
    const who = $('#f_who')?.closest('label'); if (who) who.style.display = kind === 'share' ? '' : 'none';
    const chips = $('#whoChips'); if (chips) chips.style.display = kind === 'share' ? '' : 'none';
  };
  $('#f_mg').addEventListener('input', upd);
  $('#outKind').addEventListener('click', e => { const b = e.target.closest('[data-kind]'); if (!b) return; kind = b.dataset.kind; document.querySelectorAll('#outKind button').forEach(x => x.setAttribute('aria-pressed', x === b)); upd(); });
  $('#whoChips')?.addEventListener('click', e => { const b = e.target.closest('[data-who]'); if (b) $('#f_who').value = b.dataset.who; });
  upd();
}

/* Körper */
function weightSheet(item) {
  const l = lastW();
  const fields = [{id: 'd', l: 'Datum', type: 'datetime', v: item ? item.d : Date.now()}, {id: 'kg', l: 'Gewicht', u: 'kg', v: item ? item.kg : l?.kg}, {id: 'bf', l: 'Körperfett', u: '%', v: item?.bf, ph: 'optional'}, {id: 'mu', l: 'Muskelmasse', u: 'kg', v: item?.mu, ph: 'optional'}, {id: 'water', l: 'Körperwasser', u: '%', v: item?.water, ph: 'optional'},
    {type: 'html', html: '<div class="section-title">Umfänge (optional)</div>'}, {id: 'waist', l: 'Bauch', u: 'cm', v: item?.waist}, {id: 'hip', l: 'Hüfte', u: 'cm', v: item?.hip}, {id: 'chest', l: 'Brust', u: 'cm', v: item?.chest}, {id: 'arm', l: 'Oberarm', u: 'cm', v: item?.arm}, {id: 'thigh', l: 'Oberschenkel', u: 'cm', v: item?.thigh}];
  formSheet({title: item ? 'Messung ändern' : 'Messung eintragen', col: 'var(--teal)', fields,
    onSave: x => {
      if (!x.kg || x.kg < 25 || x.kg > 400) { toast('Bitte ein gültiges Gewicht eintragen.'); return false; }
      const e = {d: x.d, kg: x.kg}; for (const k of ['bf', 'mu', 'water', 'waist', 'hip', 'chest', 'arm', 'thigh']) e[k] = x[k] || undefined;
      let entry = item;
      if (item) { for (const k of Object.keys(e)) item[k] = e[k]; } else { entry = {id: uid(), ...e}; D.weights.push(entry); }
      sortBy('weights');
      if (entry.src !== 'hc') hcPush([hcWeight(entry)]);
    },
    onDelete: item ? () => { D.weights = D.weights.filter(w => w !== item); if (item.src !== 'hc') hcDel('weight', item.id); } : null});
}

/* Ernährung */
const mealNow = ts => { const h = new Date(ts).getHours(); return h < 11 ? 'Frühstück' : h < 15 ? 'Mittagessen' : h < 22 ? 'Abendessen' : 'Snack'; };
const foodTs = () => U.foodDay === 0 ? Date.now() : dayStart(Date.now()) + U.foodDay * DAY + 12 * 3600e3;
const MEALS = ['Frühstück', 'Mittagessen', 'Abendessen', 'Snack'];
function addFood(f, meal) {
  const d = foodTs();
  const entry = {id: uid(), d, meal: meal || mealNow(d), n: f.n || 'Lebensmittel', g: f.g || undefined, kcal: Math.round(f.kcal || 0), p: Math.round((f.p || 0) * 10) / 10, c: Math.round((f.c || 0) * 10) / 10, f: Math.round((f.f || 0) * 10) / 10};
  D.foods.push(entry);
  sortBy('foods');
  hcPush([hcFood(entry)]);
  return entry;
}
const isFav = n => D.favs.some(x => x.n === n);
function toggleFav(f) {
  const i = D.favs.findIndex(x => x.n === f.n);
  if (i >= 0) { D.favs.splice(i, 1); toast('Aus Favoriten entfernt'); } else { D.favs.push({id: uid(), n: f.n, g: f.g, kcal: f.kcal, p: f.p, c: f.c, f: f.f}); toast('Als Favorit gespeichert'); }
}
function foodSheet(item) {
  const fields = [{id: 'n', l: 'Lebensmittel', type: 'text', v: item?.n || '', ph: 'z. B. Skyr'}, {id: 'g', l: 'Menge', u: 'g', v: item?.g, ph: 'optional'}, {id: 'kcal', l: 'Kalorien', u: 'kcal', v: item?.kcal}, {id: 'p', l: 'Eiweiß', u: 'g', v: item?.p}, {id: 'c', l: 'Kohlenhydrate', u: 'g', v: item?.c}, {id: 'f', l: 'Fett', u: 'g', v: item?.f}, {id: 'meal', l: 'Mahlzeit', type: 'select', v: item?.meal || mealNow(foodTs()), options: MEALS.map(m => [m, m])}];
  formSheet({title: item ? 'Eintrag ändern' : 'Manuell eintragen', col: 'var(--teal)', fields,
    extra: `<label class="f" for="f_fav">Als Favorit merken<input id="f_fav" type="checkbox" class="sw" ${item && isFav(item.n) ? 'checked' : ''}></label>`,
    onSave: x => {
      if (!x.n) { toast('Bitte einen Namen eintragen.'); return false; }
      const e = {n: x.n, g: x.g || undefined, kcal: x.kcal || 0, p: x.p || 0, c: x.c || 0, f: x.f || 0};
      if (item) { const was = isFav(item.n); Object.assign(item, e, {meal: x.meal}); hcPush([hcFood(item)]); if ($('#f_fav').checked !== isFav(item.n) || (was && $('#f_fav').checked)) { D.favs = D.favs.filter(z => z.n !== item.n); if ($('#f_fav').checked) D.favs.push({...e}); } }
      else { addFood(e, x.meal); if ($('#f_fav').checked && !isFav(e.n)) D.favs.push({...e}); }
    },
    onDelete: item ? () => { D.foods = D.foods.filter(f => f !== item); hcDel('food', item.id); } : null});
}
function favsSheet() {
  if (!D.favs.length) { sheet(`<h2 class="sh">Favoriten</h2><p class="mute">Noch keine Favoriten. Beim Eintragen „Als Favorit merken“ einschalten oder einen Eintrag antippen und als Favorit speichern.</p><button class="btn" data-close>OK</button>`); return; }
  sheet(`<h2 class="sh">Favoriten</h2><div>${D.favs.map((f, i) => `<div class="item" data-fav="${i}">${tile('star', 'var(--carb)')}<div style="flex:1"><b>${esc(f.n)}</b><div class="small mute">${f.g ? fmt(f.g, 0) + ' g, ' : ''}E ${fmt(f.p, 0)} K ${fmt(f.c, 0)} F ${fmt(f.f, 0)}</div></div><b class="num">${fmt(f.kcal, 0)} kcal</b><button class="iconbtn" data-unfav="${i}" aria-label="Favorit entfernen" style="width:38px;height:38px">${ic('x')}</button></div>`).join('')}</div><p class="small mute">Antippen trägt die Portion ein.</p>`);
  $('#sbg').addEventListener('click', e => {
    const un = e.target.closest('[data-unfav]'); if (un) { D.favs.splice(+un.dataset.unfav, 1); save(); favsSheet(); return; }
    const x = e.target.closest('[data-fav]'); if (!x) return;
    addFood({...D.favs[+x.dataset.fav]}); closeSheet(); commit(); toast('Eingetragen');
  });
}

/* Kamera */
async function startCamera(video) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('Kamera nicht verfügbar');
  const stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: 'environment'}, width: {ideal: 1280}, height: {ideal: 1280}}, audio: false});
  U.stream = stream; video.srcObject = stream; await video.play().catch(() => {});
}
function stopCamera() {
  if (U.scanTimer) { clearInterval(U.scanTimer); U.scanTimer = null; }
  if (U.stream) { U.stream.getTracks().forEach(t => t.stop()); U.stream = null; }
}
function shrink(src, maxSide = 800) {
  const w = src.videoWidth || src.naturalWidth || src.width, h = src.videoHeight || src.naturalHeight || src.height;
  const k = Math.min(1, maxSide / Math.max(w, h)), cv = document.createElement('canvas');
  cv.width = Math.round(w * k); cv.height = Math.round(h * k);
  cv.getContext('2d').drawImage(src, 0, 0, cv.width, cv.height);
  return cv.toDataURL('image/jpeg', .8);
}
const aiReady = () => AI.ready();
function photoSheet() {
  if (!aiReady()) return noKeySheet();
  if (WEB) return webPhotoSheet();
  sheet(`<h2 class="sh">Foto vom Essen</h2><div class="cam"><video playsinline muted></video><div class="msg" id="camMsg">Kamera startet …</div></div>
    <textarea id="photoNote" placeholder="Optional: was ist drauf oder wie viel? z. B. „große Portion, mit Olivenöl“" style="min-height:64px"></textarea>
    <button class="btn" style="--c:var(--ora)" id="snap">${ic('camera')}Foto aufnehmen</button>
    <label class="btn ghost" style="--c:var(--ora);margin-top:10px">${ic('image')}Aus der Galerie<input type="file" accept="image/*" id="pickImg" hidden></label>`);
  const video = $('.cam video');
  startCamera(video).then(() => { const m = $('#camMsg'); if (m) m.textContent = ''; }).catch(() => { const m = $('#camMsg'); if (m) m.textContent = 'Kamera nicht verfügbar. Nimm ein Bild aus der Galerie.'; });
  $('#snap').onclick = () => { if (!U.stream || !video.videoWidth) { toast('Kamera noch nicht bereit'); return; } const img = shrink(video); const note = $('#photoNote').value; stopCamera(); analyze(note, img); };
  $('#pickImg').onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const note = $('#photoNote').value, r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => analyze(note, shrink(im)); im.onerror = () => toast('Bild konnte nicht gelesen werden'); im.src = r.result; };
    r.readAsDataURL(f);
  };
}
function chatSheet() {
  if (!aiReady()) return noKeySheet();
  sheet(`<h2 class="sh">Per Chat eintragen</h2><p class="mute" style="margin-top:-6px">Schreib, was du gegessen hast, gern mit Mengen.</p>
    <textarea id="chatText" placeholder="z. B. 2 Eier, 1 Scheibe Vollkornbrot mit Butter, Kaffee mit Milch"></textarea>
    <button class="btn" style="--c:var(--vio)" id="chatGo">${ic('sparkles')}Nährwerte schätzen</button>`);
  $('#chatText').focus();
  $('#chatGo').onclick = () => { const t = $('#chatText').value.trim(); if (!t) { toast('Bitte etwas eintragen.'); return; } analyze(t, null); };
}
function noKeySheet(ctx) {
  const alt = `<div class="card" style="padding:12px;margin:12px 0"><b>Ohne Schlüssel:</b><p class="small mute" style="margin:4px 0 8px">Frag Claude oder eine andere KI in deren App (z. B. mit deinem Abo) und füg die Antwort hier ein.</p><button class="btn" style="--c:var(--pro)" id="goPaste">${ic('clipboard-paste')}KI-Antwort einfügen</button></div>`;
  if (!WEB) setTimeout(() => { const b = $('#goPaste'); if (b) b.onclick = () => pasteSheet(ctx || 'food'); }, 0);
  if (WEB) { sheet(`<h2 class="sh">KI gerade nicht verfügbar</h2><p class="mute">Foto und Chat nutzen dein Claude-Konto. In dieser Ansicht ist das gerade nicht möglich. Öffne die App angemeldet in Claude und versuch es noch einmal.</p><button class="btn" data-close>OK</button>`); return; }
  sheet(`<h2 class="sh">KI einrichten</h2><p class="mute">Für Foto und Chat braucht die App einen eigenen API-Schlüssel. Den legst du einmal in den Einstellungen ab.</p>
    ${alt}<p class="small mute" style="margin-bottom:4px"><b>Kostenlos mit Google Gemini:</b></p>
    <ol class="small" style="padding-left:20px"><li>Auf aistudio.google.com/apikey mit deinem Google-Konto anmelden.</li><li>„API-Schlüssel erstellen“ tippen und kopieren.</li><li>In der App auf „KI verbinden“ tippen und einfügen.</li></ol>
    <button class="btn" id="goSettings">${ic('plug-zap')}KI verbinden</button><button class="btn ghost" style="margin-top:10px" data-close>Später</button>`);
  $('#goSettings').onclick = () => apiSheet();
}
async function analyze(text, image) {
  sheet(`<h2 class="sh">${image ? 'Foto wird ausgewertet' : 'Wird ausgewertet'}</h2>${image ? `<img src="${image}" alt="" style="width:100%;border-radius:16px;max-height:240px;object-fit:cover">` : ''}<div class="spinner" role="status" aria-label="Lädt"></div><p class="mute" style="text-align:center">Einen Moment …</p>`);
  aiTick();
  const prompt = `Du schätzt Nährwerte für eine Ernährungs-App. ${image ? 'Schau dir das Foto der Mahlzeit an.' : ''}${text ? ` Angaben des Nutzers: ${text}` : ''}
Antworte nur mit JSON, ohne weiteren Text, in diesem Format:
{"items":[{"name":"Hähnchenbrust gebraten","grams":150,"kcal":250,"protein":46,"carbs":0,"fat":7}],"hint":"kurzer Hinweis auf Deutsch, z. B. wie sicher die Schätzung ist"}
Ein Eintrag pro erkennbarer Komponente, Namen auf Deutsch, Werte für die gezeigte oder beschriebene Portion. Wenn nichts Essbares zu sehen ist, gib eine leere Liste und erkläre es im hint.`;
  if (WEB && Cloud.sample) {
    try {
      const parsed = await Cloud.sample.json(prompt + (image ? '\nDas Foto ist angehängt.' : ''), image ? {images: [dataUrlToBlob(image)]} : {});
      const n = v => Math.max(Number(String(v ?? 0).replace(',', '.')) || 0, 0);
      const items = (parsed?.items || []).map(i => ({n: String(i.name || 'Lebensmittel'), g: n(i.grams), kcal: n(i.kcal), p: n(i.protein), c: n(i.carbs), f: n(i.fat)}));
      if (sheetOpen()) resultSheet(items, String(parsed?.hint || ''), image);
    } catch (e) {
      if (sheetOpen()) sheet(`<h2 class="sh">Hat nicht geklappt</h2><p class="mute">${esc(sampleError(e))}</p><button class="btn" data-close>OK</button>`);
    }
    return;
  }
  try {
    const out = await aiText(prompt, image, 1200, {json: true});
    const m = out.match(/\{[\s\S]*\}/); if (!m) throw new Error('Keine Nährwerte erkannt.');
    const parsed = JSON.parse(m[0]);
    const n = v => Math.max(Number(String(v ?? 0).replace(',', '.')) || 0, 0);
    const items = (parsed.items || []).map(i => ({n: String(i.name || 'Lebensmittel'), g: n(i.grams), kcal: n(i.kcal), p: n(i.protein), c: n(i.carbs), f: n(i.fat)}));
    if (!sheetOpen()) return;
    resultSheet(items, parsed.hint || '', image);
  } catch (e) {
    if (!sheetOpen()) return;
    sheet(`<h2 class="sh">Hat nicht geklappt</h2><p class="mute">${esc(e.message === 'Failed to fetch' ? 'Keine Verbindung. Prüf dein Internet.' : e.message)}</p><button class="btn" data-close>OK</button>`);
  }
}
function resultSheet(items, hint, image, after) {
  const row = (it, i) => `<div class="ai-item" data-ai="${i}"><div class="row" style="gap:8px"><input type="checkbox" class="sw" data-k="on" checked aria-label="Übernehmen"><input class="name" data-k="n" value="${esc(it.n)}" aria-label="Name"></div><div class="grid">${[['g', 'g'], ['kcal', 'kcal'], ['p', 'E'], ['c', 'K'], ['f', 'F']].map(([k, l]) => `<label>${l}<input data-k="${k}" inputmode="decimal" value="${fmt(it[k], 1)}"></label>`).join('')}</div></div>`;
  sheet(`<h2 class="sh">Erkannt</h2>${image ? `<img src="${image}" alt="" style="width:100%;border-radius:16px;max-height:180px;object-fit:cover;margin-bottom:10px">` : ''}
    ${items.length ? items.map(row).join('') : '<p class="mute">Nichts Essbares erkannt.</p>'}
    ${hint ? `<p class="small mute">${esc(hint)}</p>` : ''}
    <div id="aiTotal" class="card" style="padding:12px"></div>
    ${fieldHtml({id: 'meal', l: 'Mahlzeit', type: 'select', v: mealNow(foodTs()), options: MEALS.map(m => [m, m])})}
    <button class="btn" style="--c:var(--ora)" id="aiSave" ${items.length ? '' : 'disabled'}>${ic('check')}Eintragen</button>
    <p class="small mute">Werte sind Schätzungen. Du kannst sie vor dem Speichern ändern.</p>`);
  const read = () => [...document.querySelectorAll('[data-ai]')].map(el => { const g = k => el.querySelector(`[data-k=${k}]`); return {on: g('on').checked, n: g('n').value.trim() || 'Lebensmittel', g: num(g('g').value) || 0, kcal: num(g('kcal').value) || 0, p: num(g('p').value) || 0, c: num(g('c').value) || 0, f: num(g('f').value) || 0}; });
  const total = () => { const r = read().filter(x => x.on); const t = $('#aiTotal'); if (t) t.innerHTML = `<div class="row between"><b>Zusammen</b><b class="num">${fmt(sum(r, 'kcal'), 0)} kcal</b></div><div class="chips" style="margin-top:6px">${chip(`Eiweiß ${fmt(sum(r, 'p'), 0)} g`, 'zap', '#ec4c6a')}${chip(`Kohlenh. ${fmt(sum(r, 'c'), 0)} g`, 'wheat', '#f6ad1f')}${chip(`Fett ${fmt(sum(r, 'f'), 0)} g`, 'droplet', '#3d9cf0')}</div>`; icons(); };
  total();
  $('#sbg').addEventListener('input', total); $('#sbg').addEventListener('change', total);
  $('#aiSave').onclick = () => { const meal = $('#f_meal').value, r = read().filter(x => x.on); r.forEach(x => addFood(x, meal)); closeSheet(); commit(); toast(`${r.length} ${r.length === 1 ? 'Eintrag' : 'Einträge'} gespeichert`); if (after) setTimeout(after, 250); };
}
function scanSheet() {
  if (WEB) return webScanSheet();
  sheet(`<h2 class="sh">Barcode scannen</h2><div class="cam"><video playsinline muted></video><div class="frame"></div><div class="msg" id="camMsg">Kamera startet …</div></div>
    <label class="f" for="f_code">Oder Nummer eintippen<span class="row" style="gap:6px"><input id="f_code" type="text" inputmode="numeric" placeholder="4000000000000"><button class="round" id="codeGo" aria-label="Suchen">${ic('search')}</button></span></label>`);
  const video = $('.cam video'), cv = document.createElement('canvas'), ctx = cv.getContext('2d', {willReadFrequently: true});
  let reader = null;
  try {
    const hints = new Map(); hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, [ZXing.BarcodeFormat.EAN_13, ZXing.BarcodeFormat.EAN_8, ZXing.BarcodeFormat.UPC_A, ZXing.BarcodeFormat.UPC_E, ZXing.BarcodeFormat.CODE_128]);
    hints.set(ZXing.DecodeHintType.TRY_HARDER, true);
    reader = new ZXing.MultiFormatReader(); reader.setHints(hints);
  } catch (e) {}
  const native = 'BarcodeDetector' in window ? new BarcodeDetector({formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128']}) : null;
  let busy = false;
  const found = code => { stopCamera(); Native.vibrate(80); lookup(code); };
  startCamera(video).then(() => {
    const m = $('#camMsg'); if (m) m.textContent = 'Barcode in den Rahmen halten';
    U.scanTimer = setInterval(async () => {
      if (busy || !video.videoWidth) return; busy = true;
      try {
        if (native) { const r = await native.detect(video); if (r[0]?.rawValue) { found(r[0].rawValue); return; } }
        if (reader) {
          const vw = video.videoWidth, vh = video.videoHeight, cw = Math.round(vw * .9), ch = Math.round(vh * .4);
          cv.width = cw; cv.height = ch; ctx.drawImage(video, (vw - cw) / 2, (vh - ch) / 2, cw, ch, 0, 0, cw, ch);
          const src = new ZXing.HTMLCanvasElementLuminanceSource(cv), bmp = new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(src));
          try { const r = reader.decode(bmp); if (r) { found(r.getText()); return; } } catch (e) {}
        }
      } catch (e) {} finally { busy = false; }
    }, 250);
  }).catch(() => { const m = $('#camMsg'); if (m) m.textContent = 'Kamera nicht verfügbar. Nummer unten eintippen.'; });
  $('#codeGo').onclick = () => { const c = $('#f_code').value.replace(/\D/g, ''); if (c.length < 6) { toast('Bitte die Nummer unter dem Barcode eintippen.'); return; } stopCamera(); lookup(c); };
}
async function lookup(code) {
  sheet(`<h2 class="sh">Produkt wird gesucht</h2><div class="spinner" role="status" aria-label="Lädt"></div><p class="mute" style="text-align:center">${esc(code)}</p>`);
  if (WEB) return webLookup(code);
  try {
    const res = await xfetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=product_name,product_name_de,brands,nutriments,serving_quantity,quantity`);
    const data = await res.json().catch(() => null);
    if (!sheetOpen()) return;
    if (!data || data.status !== 1 || !data.product) throw new Error('notfound');
    const p = data.product, nu = p.nutriments || {};
    const per = {kcal: nu['energy-kcal_100g'] ?? (nu['energy_100g'] ? nu['energy_100g'] / 4.184 : 0), p: nu.proteins_100g || 0, c: nu.carbohydrates_100g || 0, f: nu.fat_100g || 0};
    const name = [p.product_name_de || p.product_name || 'Produkt', p.brands ? `(${String(p.brands).split(',')[0]})` : ''].filter(Boolean).join(' ');
    portionSheet(name, per, Number(p.serving_quantity) || 100);
  } catch (e) {
    if (!sheetOpen()) return;
    sheet(`<h2 class="sh">Nicht gefunden</h2><p class="mute">Zu ${esc(code)} gibt es keine Nährwerte in Open Food Facts${e.message === 'notfound' ? '' : ' oder es gibt keine Verbindung'}. Du kannst es manuell eintragen.</p><button class="btn" style="--c:var(--teal)" id="toManual">${ic('pencil')}Manuell eintragen</button><button class="btn ghost" style="margin-top:10px" data-close>Schließen</button>`);
    $('#toManual').onclick = () => foodSheet(null);
  }
}
function portionSheet(name, per, grams) {
  sheet(`<h2 class="sh">${esc(name)}</h2><p class="small mute" style="margin-top:-6px">Pro 100 g: ${fmt(per.kcal, 0)} kcal, E ${fmt(per.p)} g, K ${fmt(per.c)} g, F ${fmt(per.f)} g</p>
    ${fieldHtml({id: 'g', l: 'Menge', u: 'g', v: grams})}
    <div class="row" style="gap:6px;margin-bottom:10px">${[50, 100, 150, 200, 250].map(g => `<button class="chip preset" style="--c:var(--ind)" data-gram="${g}">${g} g</button>`).join('')}</div>
    <div class="card" id="portOut" style="padding:12px"></div>
    ${fieldHtml({id: 'meal', l: 'Mahlzeit', type: 'select', v: mealNow(foodTs()), options: MEALS.map(m => [m, m])})}
    <label class="f" for="f_fav">Als Favorit merken<input id="f_fav" type="checkbox" class="sw"></label>
    <button class="btn" style="--c:var(--ind)" id="portSave">${ic('check')}Eintragen</button>`);
  const calc = () => { const g = num($('#f_g').value) || 0, k = g / 100; return {n: name, g, kcal: per.kcal * k, p: per.p * k, c: per.c * k, f: per.f * k}; };
  const upd = () => { const x = calc(); $('#portOut').innerHTML = `<div class="big">${fmt(x.kcal, 0)}<small>kcal</small></div><div class="chips" style="margin-top:6px">${chip(`Eiweiß ${fmt(x.p, 0)} g`, 'zap', '#ec4c6a')}${chip(`Kohlenh. ${fmt(x.c, 0)} g`, 'wheat', '#f6ad1f')}${chip(`Fett ${fmt(x.f, 0)} g`, 'droplet', '#3d9cf0')}</div>`; icons(); };
  $('#f_g').addEventListener('input', upd); upd();
  document.querySelectorAll('[data-gram]').forEach(b => b.onclick = () => { $('#f_g').value = b.dataset.gram; upd(); });
  $('#portSave').onclick = () => { const x = calc(); if (!x.g) { toast('Bitte eine Menge eintragen.'); return; } addFood(x, $('#f_meal').value); if ($('#f_fav').checked && !isFav(x.n)) D.favs.push({n: x.n, g: x.g, kcal: Math.round(x.kcal), p: x.p, c: x.c, f: x.f}); closeSheet(); commit(); toast('Eingetragen'); };
}

/* Training */
function exSheet(id, sets = 3) {
  const e = DATA.ex[id], pl = plannedFor(id, sets), s = suggest(id, sets);
  sheet(`<div style="color:var(--ink)">${figCanvas(id, 230).replace('class="fig"', 'class="fig" style="width:100%;height:230px;display:block"')}</div>
  <h2 style="margin-top:14px;font-size:26px">${esc(e.n)}</h2><div class="mute" style="margin-top:-8px;margin-bottom:12px">${esc(e.eq)}</div>
  <div class="two" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:14px">${[[pl.sets, 'Sätze', 'var(--vio)'], [`${pl.r[0]} bis ${pl.r[1]}`, 'Wdh.', 'var(--teal)'], [pl.rest >= 60 ? fmt(pl.rest / 60) + ' min' : pl.rest + ' s', 'Pause', 'var(--ind)']].map(x => `<div class="card" style="margin:0;padding:10px;text-align:center"><b style="font-size:18px;color:${x[2]}">${x[0]}</b><div class="small mute">${x[1]}</div></div>`).join('')}</div>
  <div class="card"><b style="color:var(--pro)">${ic('weight')} ${s.w ? `Heute: ${fmt(s.w)} kg${perHand(e) ? ' pro Hand' : ''}` : 'Gewicht'}</b><div class="small mute">${esc(s.text)}</div>${plates(id, s.w) ? `<div class="small" style="margin-top:6px;font-weight:800">${ic('disc', 'var(--pro)')} ${plates(id, s.w)}</div>` : ''}</div>
  ${exSettings(id)}
  <div class="card"><h3 style="color:var(--ink);margin-bottom:6px">So geht's</h3>${(e.steps || []).map((x, i) => `<div class="step"><b>${i + 1}</b><span>${esc(x)}</span></div>`).join('')}<div class="small mute">${esc(e.tip)}</div></div>
  <div class="card"><h3 style="color:var(--ora);margin-bottom:6px">Typische Fehler</h3>${(e.mis || []).map(m => `<div class="row" style="margin:6px 0">${ic('circle-x', 'var(--pro)')}<span>${esc(m)}</span></div>`).join('')}</div>
  <a class="btn ghost" style="--c:var(--pro);margin-bottom:10px;text-decoration:none" href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.n + ' richtige Ausführung')}" target="_blank" rel="noopener">${ic('youtube')}Videos auf YouTube</a>
  <button class="btn" data-close style="--c:var(--ind)">Fertig</button>`);
  exSettingsWire(id);
}
/* Pro Übung: was man schon schafft, eigener Gewichtsschritt und Notiz zum Gerät */
function exSettings(id) {
  const e = DATA.ex[id], k = D.train.known?.[id] || {}, u = IMP() ? 'lb' : 'kg';
  return `<div class="card"><h3 style="color:var(--ink);margin-bottom:8px">${ic('sliders-horizontal')} Deine Werte</h3>
    ${e.bw ? '' : `<div class="small mute" style="font-weight:900;margin-bottom:6px">Das schaffe ich schon (sauber)</div>
    <div class="row" style="gap:8px;margin-bottom:10px"><input class="inp" id="exKw" inputmode="decimal" placeholder="${u}${perHand(e) ? '/Hand' : ''}" value="${k.w ? fmt(toU(k.w, 'kg'), 1) : ''}" style="flex:1"><b>×</b><input class="inp" id="exKr" inputmode="numeric" placeholder="${'Wdh.'}" value="${k.r || ''}" style="flex:1"></div>
    <div class="small mute" style="font-weight:900;margin-bottom:6px">${fmtN('Gewichtsschritt an diesem Gerät ({n})', u)}</div>
    <input class="inp" id="exStep" inputmode="decimal" placeholder="${fmt(toU(wStep(e), 'kg'), 2)}" value="${D.train.step?.[id] ? fmt(toU(D.train.step[id], 'kg'), 2) : ''}" style="margin-bottom:10px">`}
    <div class="small mute" style="font-weight:900;margin-bottom:6px">Notiz (z. B. Sitz Stufe 4)</div>
    <input class="inp" id="exNote" maxlength="80" value="${esc(D.train.note?.[id] || '')}">
    <p class="small mute" style="margin:8px 0 0">Wird automatisch gespeichert. Die App rechnet daraus dein Arbeitsgewicht und geht nur nach oben.</p></div>`;
}
function exSettingsWire(id) {
  const T = D.train; T.known ||= {}; T.step ||= {}; T.note ||= {};
  const val = s => { const el = $(s); return el ? num(el.value) : null; };
  const upd = () => {
    const w = val('#exKw'), r = val('#exKr'), st = val('#exStep'), n = ($('#exNote')?.value || '').trim();
    if (w > 0 && r > 0) T.known[id] = {w: fromU(w, 'kg'), r: Math.min(Math.round(r), 30), d: Date.now()}; else if ($('#exKw') && !$('#exKw').value && !$('#exKr').value) delete T.known[id];
    if (st > 0) T.step[id] = fromU(st, 'kg'); else delete T.step[id];
    if (n) T.note[id] = n; else delete T.note[id];
    save(); render();
  };
  ['#exKw', '#exKr', '#exStep', '#exNote'].forEach(s => { const el = $(s); if (el) el.addEventListener('change', upd); });
}
/* Alle Übungen des Plans auf einmal: Gewicht × Wiederholungen, die man schon sauber schafft */
function knownSheet() {
  const ids = [...new Set((D.train.mode === 1 && D.train.pick.length ? [customPlan()] : plan()).flatMap(d => d.ex.map(e => e.id)))].filter(id => !DATA.ex[id].bw);
  const u = IMP() ? 'lb' : 'kg', K = D.train.known || {};
  sheet(`<h2 class="sh">Was schaffst du schon?</h2>
    <p class="mute" style="margin-top:-6px">Trag pro Übung ein Gewicht ein, das du sauber schaffst, und wie oft. Die App rechnet daraus dein Arbeitsgewicht für den Plan. Leer lassen, wenn du es nicht weißt.</p>
    <div class="list">${ids.map(id => { const e = DATA.ex[id], k = K[id] || {}; return `<div style="align-items:center">${figCanvas(id, 44)}<div style="flex:1;min-width:0"><b style="font-size:14px">${esc(e.n)}</b><div class="row" style="gap:6px;margin-top:6px"><input class="inp" data-kw="${id}" inputmode="decimal" placeholder="${u}${perHand(e) ? '/Hand' : ''}" value="${k.w ? fmt(toU(k.w, 'kg'), 1) : ''}" style="flex:1;padding:8px"><b>×</b><input class="inp" data-kr="${id}" inputmode="numeric" placeholder="${'Wdh.'}" value="${k.r || ''}" style="flex:1;padding:8px"></div></div></div>`; }).join('')}</div>
    <p class="small mute">Beispiel: 60 kg × 8 bedeutet, du schaffst 60 kg achtmal sauber. Beim Training passt die App das Gewicht nach oben an, wenn es zu leicht ist.</p>
    <button class="btn" style="--c:var(--pro)" id="knSave">${ic('check')}Speichern</button>
    <button class="btn ghost" style="margin-top:10px" data-close>Abbrechen</button>`);
  $('#knSave').onclick = () => {
    D.train.known ||= {}; let n = 0;
    for (const id of ids) {
      const w = num($(`[data-kw="${id}"]`).value), r = num($(`[data-kr="${id}"]`).value), old = D.train.known[id];
      if (w > 0 && r > 0) { const nw = fromU(w, 'kg'), nr = Math.min(Math.round(r), 30); if (!old || old.w !== nw || old.r !== nr) D.train.known[id] = {w: nw, r: nr, d: Date.now()}; n++; }
      else delete D.train.known[id];
    }
    closeSheet(); commit(); toast(n === 1 ? '1 Übung gespeichert' : fmtN('{n} Übungen gespeichert', n));
  };
}
/* Mein Studio: abhaken, welche Geräte es gibt. Fehlende kommen nicht mehr in den Plan. */
function gymSheet() {
  const lvl = eqOk;
  const ids = Object.keys(DATA.ex).filter(id => MM[id] && lvl(id)), no = new Set(D.train.noEq || []);
  sheet(`<h2 class="sh">Mein Studio</h2>
    <p class="mute" style="margin-top:-6px">Haken weg bei allem, was es in deinem Studio nicht gibt. Der Plan nimmt dann nur Geräte, die du wirklich hast.</p>
    <div class="list">${ids.map(id => `<div><label style="display:flex;align-items:center;gap:12px;flex:1;cursor:pointer">${figCanvas(id, 40)}<div style="flex:1;min-width:0"><b style="font-size:14px">${esc(DATA.ex[id].n)}</b><div class="small mute">${esc(DATA.ex[id].eq)}</div></div><input type="checkbox" data-gym="${id}" ${no.has(id) ? '' : 'checked'} style="width:24px;height:24px;flex:none;accent-color:var(--teal)"></label></div>`).join('')}</div>
    <button class="btn" style="--c:var(--teal);margin-top:12px" id="gymSave">${ic('check')}Speichern</button>
    <button class="btn ghost" style="margin-top:10px" data-close>Abbrechen</button>`);
  $('#gymSave').onclick = () => {
    const keep = (D.train.noEq || []).filter(id => !ids.includes(id));
    D.train.noEq = keep.concat(ids.filter(id => !$(`[data-gym="${id}"]`).checked));
    D.train.dayIndex = D.train.dayIndex % plan().length;
    closeSheet(); commit(); toast('Studio gespeichert');
  };
}
const noEqAdd = id => { D.train.noEq = [...new Set([...(D.train.noEq || []), id])]; };
/* Gerät besetzt: Alternative, später machen oder heute überspringen */
function busySheet(ei) {
  const s = D.session, cur = s.ex[ei], alts = alternatives(cur.id).filter(a => !s.ex.some(x => x.id === a)), last = ei === s.ex.length - 1;
  sheet(`<h2 class="sh">Gerät besetzt?</h2><p class="mute" style="margin-top:-6px">${esc(DATA.ex[cur.id].n)}: Was möchtest du machen?</p>
    ${alts.length ? `<div class="small mute" style="font-weight:900;margin:4px 0 6px">Alternative, gleiche Muskeln</div><div class="list">${alts.slice(0, 4).map(a => `<div role="button" tabindex="0" data-alt="${a}" style="cursor:pointer">${figCanvas(a, 52)}<div style="flex:1"><b>${esc(DATA.ex[a].n)}</b><div class="small mute">${esc(DATA.ex[a].eq)}</div></div>${ic('chevron-right')}</div>`).join('')}</div>` : ''}
    ${last ? '' : `<button class="btn ghost" style="--c:var(--ind);margin-top:10px" id="bzLater">${ic('clock')}Später machen, ans Ende schieben</button>`}
    <button class="btn ghost" style="--c:var(--ora);margin-top:10px" id="bzSkip">${ic('skip-forward')}Heute überspringen</button>
    ${alts.length ? `<button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="bzNoEq">${ic('ban')}Gibt es in meinem Studio nicht</button>` : ''}
    <button class="btn ghost" style="margin-top:10px" data-close>Abbrechen</button>`);
  const ne = $('#bzNoEq'); if (ne) ne.onclick = () => { noEqAdd(cur.id); s.ex[ei] = makeSessionEx(alts[0], cur.sets.length); closeSheet(); commit(); toast(fmtN('Kommt nicht mehr in den Plan. Heute: {n}', DATA.ex[alts[0]].n)); };

  $('#sbg').addEventListener('click', e => { const el = e.target.closest('[data-alt]'); if (!el) return; s.ex[ei] = makeSessionEx(el.dataset.alt, cur.sets.length); closeSheet(); commit(); toast('Übung getauscht'); });
  const later = $('#bzLater'); if (later) later.onclick = () => { s.ex.push(s.ex.splice(ei, 1)[0]); closeSheet(); commit(); toast('Ans Ende geschoben'); };
  $('#bzSkip').onclick = () => { cur.skipped = true; closeSheet(); commit(); };
}
function swapSheet(ei) {
  const cur = D.session.ex[ei], alts = alternatives(cur.id).filter(a => !D.session.ex.some(x => x.id === a));
  if (!alts.length) { toast('Keine passende Alternative frei.'); return; }
  sheet(`<h2 class="sh">Übung tauschen</h2><p class="mute" style="margin-top:-6px">Statt ${esc(DATA.ex[cur.id].n)}, gleiche Muskeln:</p>
    <div class="list">${alts.map(a => `<div role="button" tabindex="0" data-alt="${a}" style="cursor:pointer">${figCanvas(a, 52)}<div style="flex:1"><b>${esc(DATA.ex[a].n)}</b><div class="small mute">${esc(DATA.ex[a].eq)}</div></div></div>`).join('')}</div>
    ${!D.session.custom ? `<label class="f" for="swapKeep" style="margin-top:10px">Auch künftig im Plan<input id="swapKeep" type="checkbox" class="sw"></label>` : ''}
    <button class="btn ghost" style="margin-top:6px" data-close>Abbrechen</button>`);
  $('#sbg').addEventListener('click', e => {
    const el = e.target.closest('[data-alt]'); if (!el) return;
    const a = el.dataset.alt, keep = $('#swapKeep')?.checked;
    if (keep) { const sw = D.train.swaps || (D.train.swaps = {}); const orig = Object.keys(sw).find(k => sw[k] === cur.id) || cur.id; if (orig === a) delete sw[orig]; else sw[orig] = a; planCache = {}; }
    D.session.ex[ei] = makeSessionEx(a, cur.sets.length);
    closeSheet(); commit();
  });
}
/* ---------- Meine Pläne: gespeicherte Pläne und Vorlagen nach Muskelgruppe ---------- */
function libSave(name, ex) {
  const L = D.train.saved = D.train.saved || [], clean = ex.filter(e => DATA.ex[e.id]).map(e => ({id: e.id, sets: e.sets}));
  const old = L.find(x => x.name === name);
  if (old) { old.ex = clean; old.d = Date.now(); return old; }
  const p = {id: uid(), name: String(name).slice(0, 40), ex: clean, d: Date.now()}; L.unshift(p); return p;
}
/* Vorlage für eine Muskelauswahl berechnen, ohne die eigene Auswahl zu verändern */
function presetPlan(pick) { const keep = D.train.pick; D.train.pick = pick.slice(); try { return customBase(); } finally { D.train.pick = keep; } }
/* Der Plan, der gerade angezeigt wird (eigene Auswahl oder nächster Tag im Wochenplan) */
function currentPlan() {
  if (D.train.mode === 1) { const c = D.train.pick.length ? customPlan() : null; return c ? {name: c.title, ex: c.ex} : null; }
  const days = plan(), d = days[D.train.dayIndex % days.length]; return d ? {name: d.t, ex: d.ex} : null;
}
const planSum = ex => `${fmtN('{n} Übungen', ex.length)}, ${fmtN('{n} Sätze', ex.reduce((n, e) => n + e.sets, 0))}`;
function myPlansSheet() {
  const L = D.train.saved || [], cur = currentPlan();
  sheet(`<h2 class="sh">Meine Pläne</h2>
    <p class="mute" style="margin-top:-6px">Gespeicherte Pläne jederzeit starten. Gespeichert wird beim Abschluss eines angepassten Trainings, unter „Dein Fortschritt“ oder hier.</p>
    ${cur && cur.ex.length ? `<div class="card" style="padding:12px"><div class="small mute" style="font-weight:900;margin-bottom:6px">Aktuellen Plan speichern: ${esc(cur.name)}</div><div class="row" style="gap:8px"><input class="inp" id="plName" maxlength="40" value="${esc(cur.name)}" style="flex:1"><button class="btn" style="--c:var(--ind);width:auto;padding:10px 14px" id="plSave">${ic('save')}Speichern</button></div></div>` : ''}
    <div class="section-title">Gespeichert</div>
    ${L.length ? `<div class="list">${L.map(p => `<div class="item" data-lib="${p.id}" role="button" tabindex="0">${tile('clipboard-list', 'var(--ind)')}<div style="flex:1;min-width:0"><b>${esc(p.name)}</b><div class="small mute">${planSum(p.ex)}, ${fdate(p.d)}</div></div>${ic('chevron-right', 'var(--mute)')}</div>`).join('')}</div>` : '<p class="small mute">Noch keine gespeicherten Pläne.</p>'}
    <div class="section-title">Vorlagen nach Muskelgruppe</div>
    <div class="list">${PRESETS.map((pr, i) => { const c = presetPlan(pr[1]); return `<div class="item" data-libpre="${i}" role="button" tabindex="0">${tile('dumbbell', 'var(--vio)')}<div style="flex:1;min-width:0"><b>${esc(pr[0])}</b><div class="small mute">${planSum(c.ex)}, ${fmtN('etwa {n} min', c.min)}</div></div>${ic('chevron-right', 'var(--mute)')}</div>`; }).join('')}</div>
    <p class="small mute">Vorlagen passen sich deiner Ausrüstung, Zeit und Erfahrung an.</p>
    <button class="btn ghost" style="margin-top:10px" data-close>Schließen</button>`);
  const sv = $('#plSave'); if (sv) sv.onclick = () => { const n = ($('#plName').value || '').trim() || cur.name; libSave(n, cur.ex); save(); toast('Plan gespeichert'); myPlansSheet(); };
  document.querySelectorAll('[data-lib]').forEach(el => el.onclick = () => { const p = (D.train.saved || []).find(x => x.id === el.dataset.lib); if (p) planDetail(p, false); });
  document.querySelectorAll('[data-libpre]').forEach(el => el.onclick = () => { const pr = PRESETS[+el.dataset.libpre], c = presetPlan(pr[1]); planDetail({name: pr[0], ex: c.ex, pick: pr[1]}, true); });
}
function planDetail(p, preset) {
  const ex = p.ex.filter(e => DATA.ex[e.id]), off = ex.filter(e => !avail(e.id)).length;
  sheet(`<h2 class="sh">${esc(p.name)}</h2><p class="mute" style="margin-top:-6px">${planSum(ex)}${preset ? '' : `, ${fmtN('gespeichert am {n}', fdate(p.d))}`}</p>
    <div class="list">${ex.map(e => exRow(e.id, e.sets)).join('')}</div>
    ${off ? `<p class="small" style="color:var(--ora);font-weight:800">${fmtN('{n} Übungen passen nicht zu deiner Ausrüstung.', off)}</p>` : ''}
    <button class="btn" style="--c:var(--vio);margin-top:12px" id="plStart">${ic('play')}Training starten</button>
    ${preset ? `<button class="btn ghost" style="--c:var(--ind);margin-top:10px" id="plKeep">${ic('save')}Unter „Meine Pläne“ speichern</button><button class="btn ghost" style="--c:var(--teal);margin-top:10px" id="plPick">${ic('target')}Als eigene Auswahl übernehmen</button>`
      : `<div class="row" style="gap:8px;margin-top:10px"><input class="inp" id="plRen" maxlength="40" value="${esc(p.name)}" style="flex:1"><button class="btn ghost" style="--c:var(--ind);width:auto;padding:10px 14px" id="plRenGo">${ic('pencil')}Umbenennen</button></div>
         <button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="plDel">${ic('trash-2')}Plan löschen</button>`}
    <button class="btn ghost" style="margin-top:10px" id="plBack">${ic('arrow-left')}Zurück</button>`);
  $('#plStart').onclick = () => { if (D.session) { toast('Erst das laufende Training beenden.'); return; } closeSheet(); startSession(0, {title: p.name, ex, libId: preset ? null : p.id}); };
  $('#plBack').onclick = () => myPlansSheet();
  if (preset) {
    $('#plKeep').onclick = () => { libSave(p.name, ex); save(); toast('Unter „Meine Pläne“ gespeichert'); myPlansSheet(); };
    $('#plPick').onclick = () => { D.train.mode = 1; D.train.pick = p.pick.slice(); closeSheet(); commit(); };
  } else {
    $('#plRenGo').onclick = () => { const n = ($('#plRen').value || '').trim(); if (!n) return; p.name = n.slice(0, 40); save(); toast('Umbenannt'); planDetail(p, false); };
    $('#plDel').onclick = () => confirmSheet(fmtN('Plan „{n}“ löschen?', p.name), 'Löschen', () => { D.train.saved = (D.train.saved || []).filter(x => x !== p); commit(); myPlansSheet(); });
  }
}
/* Im Training eine Übung dazunehmen, nach Muskel sortiert */
function addExSheet() {
  const s = D.session; if (!s) return;
  const have = new Set(s.ex.map(e => e.id)), groups = MUSCLES.map(([k, n]) => [n, Object.keys(MM).filter(id => avail(id) && !have.has(id) && primaryOf(id)[0] === k)]).filter(g => g[1].length);
  sheet(`<h2 class="sh">Übung hinzufügen</h2>
    ${groups.map(([n, ids]) => `<div class="section-title">${esc(n)}</div><div class="list">${ids.map(id => `<button class="row" data-addex="${id}" style="width:100%;text-align:left;background:none;border:0;padding:6px 0;gap:10px;align-items:center;color:inherit;font:inherit">${figCanvas(id, 40)}<div style="flex:1"><b style="font-size:14px">${esc(DATA.ex[id].n)}</b><div class="small mute">${esc(DATA.ex[id].eq)}</div></div>${ic('plus')}</button>`).join('')}</div>`).join('')}
    <button class="btn ghost" style="margin-top:12px" data-close>Abbrechen</button>`);
  document.querySelectorAll('[data-addex]').forEach(b => b.onclick = () => { s.ex.push(makeSessionEx(b.dataset.addex, 3)); closeSheet(); commit(); toast(fmtN('{n} hinzugefügt', DATA.ex[b.dataset.addex].n)); setTimeout(() => { const sc = $('#screen'); if (sc) sc.scrollTop = sc.scrollHeight; }, 350); });
}
function finishWorkout() {
  const s = D.session, sets = [];
  /* Wurde der Ablauf geändert? Dann am Ende anbieten, ihn für nächstes Mal zu speichern */
  const now = s.ex.map(e => ({id: e.id, sets: e.sets.length})), changed = s.modKey && s.base && JSON.stringify(now) !== JSON.stringify(s.base);
  U.modPend = changed ? {key: s.modKey, ex: now} : null;
  s.ex.forEach(e => e.sets.forEach((x, i) => { if (x.done) sets.push({ex: e.id, i, w: x.w || 0, r: x.r || 0, rir: x.rir === '' || x.rir == null ? undefined : +x.rir}); }));
  if (s.deload) { D.train.deloadWeek = weekStart(Date.now()); D.train.deloadDone = weekStart(Date.now()) + 7 * DAY; D.train.deloadUntil = 0; }
  const min = Math.max(1, Math.round((Date.now() - s.start) / 60000)), vol = sets.reduce((m, x) => m + x.w * x.r, 0);
  const prev = new Set(D.workouts.filter(w => w.kind === 'kraft').flatMap(w => (w.sets || []).map(x => x.ex)));
  const records = [...new Set(sets.map(x => x.ex))].filter(id => { if (!prev.has(id)) return false; const h = exHistory(id), best = Math.max(...h.map(x => x.rm), 0), now = Math.max(...sets.filter(x => x.ex === id && x.w > 0).map(x => x.r === 1 ? x.w : x.w * (1 + x.r / 30)), 0); return now > best + .01; });
  const wk = {id: uid(), d: s.start, kind: 'kraft', title: s.title, planIndex: s.planIndex, modKey: s.modKey, min, sets, deload: !!s.deload};
  D.workouts.push(wk); hcPush([hcWorkout(wk)]);
  sortBy('workouts');
  if (!s.custom) D.train.dayIndex = (s.planIndex + 1) % plan().length;
  D.session = null; Native.cancel(2);
  commit();
  sheet(`<div style="text-align:center"><svg class="trophy" viewBox="0 0 120 120" width="130" height="130" aria-hidden="true"><circle cx="60" cy="64" r="54" fill="#d79a00"/><circle cx="60" cy="58" r="54" fill="#f6ad1f"/><path d="M38 34h44v14c0 16-10 26-22 26S38 64 38 48z" fill="#fff"/><path d="M38 40H28c0 12 6 18 14 18M82 40h10c0 12-6 18-14 18" stroke="#fff" stroke-width="5" fill="none"/><rect x="54" y="72" width="12" height="12" fill="#fff"/><rect x="44" y="84" width="32" height="8" rx="3" fill="#fff"/></svg>
    <h2>Stark gemacht!</h2><p class="mute" style="margin-top:-6px">${esc(s.title)} abgeschlossen</p>
    <div class="two" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:14px 0">${[[min, 'Minuten', 'var(--ind)'], [sets.length, 'Sätze', 'var(--teal)'], [fmt(burned(wk), 0), 'kcal verbrannt', 'var(--ora)']].map(x => `<div class="card" style="margin:0;padding:10px"><b style="font-size:20px;color:${x[2]}">${x[0]}</b><div class="small mute">${x[1]}</div></div>`).join('')}</div>
    ${records.length ? `<div class="card" style="text-align:left">${head('Neue Bestwerte', 'trophy', '#e2a400')}${records.map(id => `<div class="small" style="font-weight:800">${esc(DATA.ex[id].n)}</div>`).join('')}</div>` : ''}
    ${U.modPend ? `<div class="card" style="text-align:left">${head('Training angepasst', 'pencil', 'var(--ind)')}<p class="small mute" style="margin:0 0 10px">Du hast Übungen oder Sätze geändert. Soll der Plan beim nächsten Mal so aussehen?</p><button class="btn" style="--c:var(--ind)" id="modSave">${ic('save')}Für nächstes Mal speichern</button></div>` : ''}
    <button class="btn" data-close style="--c:var(--teal)">Weiter</button></div>`);
  const ms = $('#modSave'); if (ms) ms.onclick = () => { const p = U.modPend; if (!p) return; if (p.key.startsWith('lib:')) { const lp = (D.train.saved || []).find(x => 'lib:' + x.id === p.key); if (lp) { lp.ex = p.ex; lp.d = Date.now(); } } else { D.train.mods = {...(D.train.mods || {}), [p.key]: p.ex}; libSave(s.title.replace(/ \(leicht\)$/, ''), p.ex); } U.modPend = null; commit(); ms.disabled = true; ms.innerHTML = ic('check') + 'Gespeichert'; toast('Plan gespeichert, auch unter „Meine Pläne“'); };
  confetti();
}
/* Vergleich mit dem Mal davor für eine Übung dieser Einheit */
function wkTrend(w, id, ss) {
  const best = Math.max(0, ...ss.filter(s => s.w > 0 && s.r > 0).map(s => s.r === 1 ? s.w : s.w * (1 + s.r / 30))); if (!best) return '';
  const h = exHistory(id), i = h.findIndex(x => dayKey(x.d) === dayKey(w.d)); if (i <= 0) return `<div class="small" style="color:var(--ind);font-weight:800">Erstes Mal</div>`;
  const pct = (best / h[i - 1].rm - 1) * 100;
  return `<div class="small" style="color:${pct > .5 ? 'var(--teal)' : pct < -.5 ? 'var(--ora)' : 'var(--mute)'};font-weight:800">${pct > .5 ? '+' + fmt(pct, 0) + ' % ' + 'stärker als beim letzten Mal' : pct < -.5 ? fmt(pct, 0) + ' % zum letzten Mal' : 'Wie beim letzten Mal'}</div>`;
}
/* Eine erledigte Einheit als aktuellen Plan übernehmen */
function wkToPlan(w, by) {
  const ex = Object.entries(by).filter(([id]) => DATA.ex[id]).map(([id, ss]) => ({id, sets: Math.max(1, Math.min(10, ss.length))}));
  let key = w.modKey || (w.planIndex >= 0 ? `w${Math.min(Math.max(D.train.days, 2), 6)}:${w.planIndex}` : modKey(true));
  const m = key.match(/^w(\d):(\d+)$/), c = key.match(/^c:([^:]*):(\d+)$/);
  if (m) { D.train.mode = 0; D.train.days = +m[1]; D.train.dayIndex = +m[2]; }
  else if (c) { D.train.mode = 1; if (c[1]) D.train.pick = c[1].split('+'); D.train.cdur = +c[2]; }
  D.train.mods = {...(D.train.mods || {}), [key]: ex};
  libSave(`${w.title || 'Training'} (${fdate(w.d)})`, ex);
  const off = ex.filter(e => !avail(e.id)).length;
  closeSheet(); commit(); toast(off ? fmtN('Plan gespeichert. {n} Übungen passen nicht zu deiner Ausrüstung und werden ausgelassen.', off) : 'Als aktuellen Trainingsplan gespeichert');
}
function workoutSheet(w) {
  const by = {};
  for (const s of w.sets || []) (by[s.ex] = by[s.ex] || []).push(s);
  sheet(`<h2 class="sh">${esc(w.title || 'Krafttraining')}</h2><p class="mute" style="margin-top:-6px">${fdate(w.d)}, ${ftime(w.d)}, ${fmt(w.min, 0)} min</p>
    <label class="f" for="f_wkcal">${ic('flame', 'var(--ora)')} Verbrannt<span class="row" style="gap:6px"><input id="f_wkcal" type="text" inputmode="numeric" value="${w.kcal ?? ''}" placeholder="${burned({...w, kcal: undefined})}"><span class="small mute">kcal</span></span></label>
    <p class="small mute" style="margin-top:-4px">Leer lassen für die Schätzung (${burned({...w, kcal: undefined})} kcal) oder den Wert deiner Uhr eintragen.</p>
    ${Object.entries(by).map(([id, ss]) => { const tr = wkTrend(w, id, ss); return `<div class="card" style="padding:12px;cursor:pointer" data-wkprog="${id}"><div class="row" style="gap:10px;align-items:center">${DATA.ex[id] ? figCanvas(id, 40) : ''}<div style="flex:1;min-width:0"><b>${esc(DATA.ex[id]?.n || id)}</b><div class="small mute">${ss.map(s => `${fmt(s.w)} kg × ${s.r}`).join(', ')}</div>${tr}</div>${ic('chevron-right', 'var(--mute)')}</div></div>`; }).join('') || '<p class="mute">Keine Sätze gespeichert.</p>'}
    ${Object.keys(by).some(id => DATA.ex[id]) ? `<button class="btn" style="--c:var(--ind);margin-bottom:10px" id="wkPlan">${ic('save')}Als aktuellen Trainingsplan speichern</button><p class="small mute" style="margin:-4px 0 12px">Übungen und Satzzahl dieser Einheit werden dein Plan für diesen Trainingstag und als Nächstes dran sein.</p>` : ''}
    <button class="btn ghost" style="--c:var(--pro)" id="wkDel">${ic('trash-2')}Training löschen</button><button class="btn" style="margin-top:10px" data-close>Fertig</button>`);
  $('#f_wkcal').addEventListener('change', () => { const v = num($('#f_wkcal').value); w.kcal = v == null ? undefined : Math.round(v); hcPush([hcWorkout(w)]); save(); render(); });
  document.querySelectorAll('[data-wkprog]').forEach(c => c.onclick = () => { if (DATA.ex[c.dataset.wkprog]) progSheet(c.dataset.wkprog); });
  const wp = $('#wkPlan'); if (wp) wp.onclick = () => wkToPlan(w, by);
  $('#wkDel').onclick = () => confirmSheet('Training löschen?', 'Löschen', () => { D.workouts = D.workouts.filter(x => x !== w); hcDel('workout', w.id); commit(); });
}
function progSheet(id) {
  const h = exHistory(id), e = DATA.ex[id];
  sheet(`<h2 class="sh">${esc(e.n)}</h2><p class="mute" style="margin-top:-6px">Geschätztes Maximum für 1 Wiederholung</p>
    ${h.length >= 2 ? `<div style="color:var(--ink)">${lineChart(h.map(x => [x.d, x.rm]), '#ec4c6a', {h: 150, dots: true})}</div><div class="row between small mute" style="margin-top:6px"><span>${fdate(h[0].d)}</span><span>${fdate(h[h.length - 1].d)}</span></div>` : '<p class="small mute">Ab 2 Trainings siehst du hier die Kurve.</p>'}
    <div class="card" style="margin-top:12px">${h.slice(-8).reverse().map(x => `<div class="row between" style="margin:6px 0"><span>${fdate(x.d)}</span><span class="num"><b>${fmt(x.w)} kg</b> <span class="mute">≈ ${fmt(x.rm)} kg Max</span></span></div>`).join('')}</div>
    <button class="btn" data-close>Fertig</button>`);
}
function runSheet(item, tread) {
  if (item?.gps) return runDetail(item);
  tread = item ? !!item.tread : !!tread;
  formSheet({title: (item ? 'Lauf ändern' : 'Lauf eintragen') + (tread ? ' (Laufband)' : ''), col: 'var(--teal)', fields: [{id: 'd', l: 'Zeitpunkt', type: 'datetime', v: item ? item.d : Date.now()}, {id: 'km', l: 'Distanz', u: 'km', v: item?.km ?? ''}, {id: 'min', l: 'Dauer', u: 'min', v: item?.min ?? D.settings.runMinutes},
    tread ? {id: 'incline', l: 'Steigung am Laufband', u: '%', v: item?.incline, ph: 'z. B. 2'} : {id: 'gain', l: 'Höhenmeter bergauf', u: 'm', v: item?.gain, ph: 'optional'},
    {id: 'hr', l: 'Puls im Schnitt', u: 'bpm', v: item?.hr, ph: 'optional'}, {id: 'kcal', l: 'Verbrannt', u: 'kcal', v: item?.kcal, ph: 'leer = Schätzung'}],
    extra: '<p class="small mute">Die Schätzung nutzt Strecke, Tempo, Steigung bzw. Höhenmeter und dein Gewicht. Ein Wert von deiner Uhr hat Vorrang.</p>',
    onSave: x => {
      if (!x.min) { toast('Bitte die Dauer eintragen.'); return false; }
      const e = {d: x.d, km: x.km || 0, min: x.min, hr: x.hr || undefined, kcal: x.kcal == null ? undefined : Math.round(x.kcal), tread: tread || undefined, incline: tread && x.incline ? x.incline : undefined, gain: !tread && x.gain ? Math.round(x.gain) : undefined};
      let entry = item;
      if (item) Object.assign(item, e); else { entry = {id: uid(), kind: 'lauf', ...e}; D.workouts.push(entry); }
      sortBy('workouts');
      hcPush([hcWorkout(entry)]);
    },
    onDelete: item ? () => { D.workouts = D.workouts.filter(w => w !== item); hcDel('run', item.id); } : null});
}
