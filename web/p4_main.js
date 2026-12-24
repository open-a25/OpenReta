
/* ---------- Steuerung ---------- */
const TABS = [['home', 'Übersicht', 'layout-grid'], ['inj', 'Injektion', 'syringe'], ['train', 'Training', 'dumbbell'], ['body', 'Körper', 'scale'], ['food', 'Ernährung', 'utensils']];
function icons() { try { window.lucide && lucide.createIcons(); } catch (e) {} }
/* Zurück aus einer anderen App (z. B. KI): Safari zeigt die Seite manchmal weiß, weil Karten mit content-visibility
   nicht neu gezeichnet werden. Dann alles sichtbar schalten, neu zeichnen und bei leerer Seite neu laden. */
const IOSWEB = !IS_APP && (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
if (IOSWEB) document.documentElement.classList.add('nocv');
function wakeUp() {
  const scr = $('#screen');
  if (!scr) { location.reload(); return; }
  document.documentElement.classList.add('nocv');
  U.tabCache = {}; U.reuse = false;
  try { render(); } catch (e) { console.error(e); }
  if (!IOSWEB) setTimeout(() => document.documentElement.classList.remove('nocv'), 400);
}
window.addEventListener('pageshow', e => { if (e.persisted) wakeUp(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(wakeUp, 60); });
function render() {
  tabBar();
  const scr = $('#screen'), top = scr.scrollTop;
  const build = () => {
    let html;
    try { html = WEB && (Cloud.state === 'loading' || Cloud.state === 'slow') ? cloudBanner() : cloudBanner() + (D.session ? '' : personBar() + (U.tab === 'home' ? updBanner() + bkNudge() : '')) + (D.session ? sessionView() : {home, inj, train, body, food}[U.tab]()); }
    catch (e) { console.error(e); html = `<section class="card"><b>Hier ist etwas schiefgelaufen.</b><p class="small mute">${esc(e.message)}</p></section>`; }
    return html;
  };
  /* Karten außerhalb des Bildschirms rechnet der Browser erst, wenn man hinscrollt (content-visibility).
     Damit beim Neuzeichnen nichts springt, merkt sich die App die echte Höhe jeder Karte pro Bereich. */
  const key = D.session ? 'session' : U.tab, HS = U.cardH || (U.cardH = {}), TC = U.tabCache || (U.tabCache = {});
  if (U.lastKey === key && scr.children.length) HS[key] = [...scr.children].map(c => Math.round(c.getBoundingClientRect().height));
  /* Beim Tabwechsel wird die alte Ansicht beiseitegelegt. Hat sich seither nichts geändert, kommt sie beim Zurückwechseln
     sofort wieder, ohne alles neu zu bauen. Nach jeder Änderung oder spätestens nach einer Minute wird neu gezeichnet. */
  if (U.lastKey && U.lastKey !== key && U.lastKey !== 'session' && scr.firstChild) {
    const f = document.createDocumentFragment(); while (scr.firstChild) f.appendChild(scr.firstChild);
    TC[U.lastKey] = {f, v: U.dver, t: Date.now(), lang: LANG};
  }
  const c = U.reuse && TC[key], ok = c && c.v === U.dver && Date.now() - c.t < 60e3 && c.lang === LANG;
  U.reuse = false;
  if (ok) { scr.textContent = ''; scr.appendChild(c.f); delete TC[key]; } else scr.innerHTML = build();
  const hs = HS[key]; if (hs) [...scr.children].forEach((c, i) => { if (hs[i] > 0) c.style.containIntrinsicSize = `auto ${hs[i]}px`; });
  U.lastKey = key;
  scr.scrollTop = top;
  restBar();
  icons();
  hydratePhotos(scr);
}
/* Tab-Leiste nur einmal bauen. Danach wandert nur die farbige Markierung weich zum aktiven Tab. */
function tabBar() {
  const tb = $('#tabbar'), sig = TABS.map(t => t[1]).join('|');
  if (tb.dataset.sig !== sig) {
    tb.innerHTML = `<span class="tabpill" aria-hidden="true"></span>` + TABS.map(t => `<button data-tab="${t[0]}">${ic(t[2])}<span>${t[1]}</span></button>`).join('');
    tb.dataset.sig = sig; tb.classList.add('nopill');
    requestAnimationFrame(() => requestAnimationFrame(() => tb.classList.remove('nopill')));
  }
  tb.style.display = D.session ? 'none' : '';
  const i = TABS.findIndex(t => t[0] === U.tab);
  tb.querySelectorAll('button[data-tab]').forEach(b => b.setAttribute('aria-current', String(b.dataset.tab === U.tab && !D.session)));
  tb.style.setProperty('--ti', Math.max(i, 0));
}
const REDUCED = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
function restBar() {
  const old = $('#restbar');
  /* Balken nicht bei jedem Neuzeichnen ersetzen, sonst geht ein Tipp verloren, der gerade läuft (z. B. wenn ein Eingabefeld beim Tippen den Fokus verliert) */
  if (old && D.session?.rest) { tick(); return; }
  if (old) old.remove();
  if (!D.session?.rest) return;
  const div = document.createElement('div');
  div.className = 'rest'; div.id = 'restbar';
  div.innerHTML = `<span class="ico" style="background:var(--ind)">${ic('timer')}</span><div style="flex:1"><div class="small mute" id="restLabel">Pause</div><div class="t" id="restT">0:00</div></div><button style="background:var(--soft)" id="rest30">+30 s</button><button style="background:var(--ind);color:#fff" id="restSkip">Weiter</button>`;
  /* Eigene Handler direkt am Balken: auf dem iPhone kam der Tipp über die Seite nicht immer an */
  const act = (e, id) => { e.preventDefault(); e.stopPropagation(); if (!D.session) return; if (id === 'rest30') { setRest(Math.max(D.session.rest || 0, Date.now()) + 30000); tick(); toast('+30 s'); } else { setRest(null); const o = $('#restbar'); if (o) o.remove(); } };
  for (const id of ['rest30', 'restSkip']) { const b = div.querySelector('#' + id); b.addEventListener('click', e => act(e, id)); }
  document.body.appendChild(div);
  tick();
}
function setRest(end) {
  D.session.rest = end; D.session.restBuzz = false;
  if (end) Native.schedule(2, end, 'Pause vorbei', 'Weiter mit dem nächsten Satz.'); else Native.cancel(2);
  save();
}
function tick() {
  const s = D.session; if (!s) return;
  const c = $('#clock'); if (c) { const sec = Math.floor((Date.now() - s.start) / 1000), h = Math.floor(sec / 3600); c.textContent = `${h ? h + ':' : ''}${pad2(Math.floor(sec / 60) % 60)}:${pad2(sec % 60)}`; }
  if (s.rest) {
    const left = Math.max(Math.ceil((s.rest - Date.now()) / 1000), 0), t = $('#restT'), l = $('#restLabel');
    if (t) t.textContent = left ? `${Math.floor(left / 60)}:${pad2(left % 60)}` : 'Nächster Satz';
    if (l) l.textContent = left ? 'Pause' : 'Pause vorbei';
    if (!left && !s.restBuzz) { s.restBuzz = true; Native.vibrate(400); }
  }
}

document.addEventListener('click', e => { if (e.target.closest('[data-histall]')) { U.histAll = true; render(); } });
document.addEventListener('click', e => {
  if (e.target.closest('#overlay')) return;
  const el = e.target.closest('[data-opt],[data-eqt],[data-dosecmp],[data-rmex],[data-modreset],[data-pick],[data-preset],[data-tab],[data-sub],[data-ex],[data-day],[data-metric],[data-vial],[data-water],[data-ck],[data-badge],[data-add],[data-injedit],[data-wedit],[data-fedit],[data-fday],[data-swap],[data-addset],[data-delset],[data-prog],[data-wk],[data-run],[data-posegal],[data-outedit],[data-skipedit],[data-runper],[data-busy],[data-unskip],[data-vsel],[data-act],[data-aedit],[data-cicard],[data-pmonth],button[id]');
  if (!el) return;
  const d = el.dataset;
  if (d.tab) {
    if (D.session) return;
    if (U.tab === d.tab) { $('#screen').scrollTo({top: 0, behavior: 'smooth'}); return; }
    const from = TABS.findIndex(t => t[0] === U.tab), to = TABS.findIndex(t => t[0] === d.tab);
    U.tab = d.tab;
    const swap = () => { U.reuse = true; const scr = $('#screen'); scr.scrollTop = 0; render(); scr.scrollTop = 0; };
    /* Moderner Übergang: alter Inhalt gleitet leicht zur Seite und blendet aus, neuer kommt aus der Tipp-Richtung weich herein */
    document.documentElement.dataset.dir = to > from ? 'fwd' : 'back';
    if (document.startViewTransition && !REDUCED() && !U.vt) {
      tabBar();
      try { U.vt = document.startViewTransition(swap); U.vt.finished.finally(() => { U.vt = null; }); } catch (e) { U.vt = null; swap(); }
    } else {
      if (U.vt) { try { U.vt.skipTransition(); } catch (e) {} }
      tabBar();
      const go = ++U.tabGo || (U.tabGo = 1);
      requestAnimationFrame(() => setTimeout(() => { if (go !== U.tabGo) return; swap(); const scr = $('#screen'); scr.classList.remove('tabin'); void scr.offsetWidth; scr.classList.add('tabin'); }, 0));
    }
    return;
  }
  if (d.sub) { U.sub = d.sub; render(); return; }
  if (d.ex) { exSheet(d.ex, +(d.sets || 3)); return; }
  if (d.day) { startSession(+d.day); return; }
  if (d.pick) { D.train.pick = D.train.pick.includes(d.pick) ? D.train.pick.filter(k => k !== d.pick) : [...D.train.pick, d.pick]; commit(); return; }
  if (d.preset) { D.train.pick = PRESETS[+d.preset][1].slice(); commit(); return; }
  if (d.eqt) { const e = eqs().slice(), i = e.indexOf(d.eqt); if (i >= 0) { if (e.length === 1) { toast('Mindestens eine Ausrüstung muss an sein.'); return; } e.splice(i, 1); } else e.push(d.eqt); D.train.eq = ['m', 'd', 'b'].filter(k => e.includes(k)); D.train.dayIndex = D.train.dayIndex % plan().length; commit(); return; }
  if (d.opt) { const [k, v] = d.opt.split(':'); D.train[k] = +v; if (k !== 'mode') D.train.dayIndex = D.train.dayIndex % plan().length; commit(); return; }
  if (d.metric) { U.bodyMetric = d.metric; render(); return; }
  if (d.vial) { D.calc.vial = +d.vial; commit(); return; }
  if (d.water) { D.calc.water = Math.max(.5, Math.min(10, D.calc.water + +d.water)); commit(); return; }
  if (d.fday) { U.foodDay = Math.min(U.foodDay + +d.fday, 0); render(); return; }
  if (d.badge) { const b = badges()[+d.badge]; sheet(`<div style="text-align:center"><div class="badges" style="justify-content:center"><span class="badge ${b.done ? '' : 'lock'}" style="--c:${b.col};width:auto"><span style="width:84px;height:84px">${ic(b.done ? b.icon : 'lock')}</span></span></div><h2 class="sh">${esc(b.name)}</h2><p class="mute">${esc(b.desc)}</p>${b.done ? chip('Geschafft', 'check', 'var(--teal)') : `<div style="margin:0 20px">${bar(b.have / b.need, b.col)}</div><p class="small mute">${fmt(Math.min(b.have, b.need))} von ${b.need}</p>`}<button class="btn" data-close style="margin-top:14px">Schön</button></div>`); return; }
  if (d.injedit) { const it = D.inj.find(x => x.id === d.injedit); if (it) injSheet(it); return; }
  if (d.wedit) { const it = D.weights.find(x => x.id === d.wedit); if (it) weightSheet(it); return; }
  if (d.fedit) { const it = D.foods.find(x => x.id === d.fedit); if (it) foodSheet(it); return; }
  if (d.prog) { progSheet(d.prog); return; }
  if (d.wk) { const w = D.workouts.find(x => x.id === d.wk); if (w) workoutSheet(w); return; }
  if (d.pmonth) { photoMonthSheet(d.pmonth); return; }
  if (d.cicard) { checkHistorySheet(); return; }
  if (d.act) { actSheet(null, ACTS[+d.act]); return; }
  if (d.aedit) { const w = D.workouts.find(x => x.id === d.aedit); if (w) actSheet(w); return; }
  if (d.run) { const w = D.workouts.find(x => x.id === d.run); if (w) runSheet(w); return; }
  if (d.swap) { swapSheet(+d.swap); return; }
  if (d.busy) { busySheet(+d.busy); return; }
  if (d.rmex) { const s = D.session, i = +d.rmex; if (s && s.ex[i] && !s.ex[i].sets.some(x => x.done)) { const n = DATA.ex[s.ex[i].id].n; s.ex.splice(i, 1); commit(); toast(fmtN('{n} entfernt', n)); } return; }
  if (d.dosecmp) { U.doseCmp = d.dosecmp; render(); return; }
  if (d.modreset) { if (D.train.mods) delete D.train.mods[d.modreset]; commit(); toast('Original-Plan wiederhergestellt'); return; }
  if (d.unskip) { D.session.ex[+d.unskip].skipped = false; commit(); return; }
  if (d.posegal) { poseGallery(d.posegal); return; }
  if (d.vsel) { U.vialSel = d.vsel; render(); return; }
  if (d.runper) { U.runPer = d.runper; render(); return; }
  if (d.skipedit) { const it = D.skips.find(x => x.id === d.skipedit); if (it) skipSheet(it); return; }
  if (d.outedit) { const it = (D.outs || []).find(x => x.id === d.outedit); if (it) outSheet(it); return; }
  if (d.addset) { const ex = D.session.ex[+d.addset], last = ex.sets[ex.sets.length - 1]; ex.sets.push({w: last.w, r: last.r, done: false}); commit(); return; }
  if (d.delset) { const ex = D.session.ex[+d.delset]; if (ex.sets.length > 1) ex.sets.pop(); commit(); return; }
  if (d.ck) {
    const [ei, si] = d.ck.split('-').map(Number), st = D.session.ex[ei].sets[si];
    st.done = !st.done;
    if (st.done) { Native.vibrate(30); setRest(Date.now() + restSec(D.session.ex[ei].id) * 1000); bumpUp(ei, si); }
    commit(); return;
  }
  if (d.add) {
    if (d.add === 'manual') return foodSheet(null);
    if (d.add === 'favs') return favsSheet();
    if (d.add === 'photo') return photoSheet();
    if (d.add === 'chat') return chatSheet();
    if (d.add === 'paste') return pasteSheet('food');
    if (d.add === 'scan') return scanSheet();
    return;
  }
  switch (el.id) {
    case 'openSettings': return settingsSheet();
    case 'addInj': return injSheet(null);
    case 'addSkip': return skipSheet(null);
    case 'endPause': return endPause();
    case 'newVial': return newVialSheet();
    case 'addCmp': return newVialSheet(true);
    case 'comboInfo': return comboSheet();
    case 'vialFix': return vialFixSheet();
    case 'vialList': return vialListSheet();
    case 'vialOut': return outSheet(null);
    case 'addW': return weightSheet(null);
    case 'addRun': return runSheet(null);
    case 'addTread': return runSheet(null, true);
    case 'runGo': return runGo();
    case 'runGoalsEdit': return runGoalsSheet();
    case 'runAll': return runHistorySheet();
    case 'actChat': return actChatSheet();
    case 'guideBtn': return guideSheet();
    case 'calBtn': return calendarSheet();
    case 'aiHintGo': return apiSheet();
    case 'aiHintOff': D.settings.aiHintOff = true; return commit();
    case 'ciOpen': return checkinSheet(false);
    case 'guideInj': return stepSheet(0);
    case 'actPaste': return pasteSheet('sport');
    case 'startW': return startSession(D.train.dayIndex);
    case 'addEx': return addExSheet();
    case 'myPlans': return myPlansSheet();
    case 'wkAll': U.wkAll = true; return render();
    case 'doseTog': U.doseOff = !U.doseOff; return render();
    case 'knownBtn': case 'knownBtn2': return knownSheet();
    case 'gymBtn': return gymSheet();
    case 'startC': return startSession(0, customPlan());
    case 'addPhoto': return photoCaptureSheet('Vorne');
    case 'cmpPhoto': return compareSheet();
    case 'deloadSkip': D.train.deloadDone = weekStart(Date.now()) + 7 * DAY; D.train.deloadUntil = 0; D.train.deloadWeek = 0; return commit();
    case 'deloadNow': D.train.deloadUntil = weekStart(Date.now()) + 7 * DAY; return commit();
    case 'resetSwaps': D.train.swaps = {}; planCache = {}; return commit();
    case 'quitW': return confirmSheet('Training abbrechen? Die Sätze werden nicht gespeichert.', 'Abbrechen', () => { D.session = null; Native.cancel(2); commit(); });
    case 'finishW': {
      const s = D.session, done = s.ex.some(e => e.sets.some(x => x.done));
      if (done) return finishWorkout();
      sheet(`<h2 class="sh">Noch kein Satz abgehakt</h2><p class="mute" style="margin-top:-6px">Tipp nach jedem Satz auf den Haken, dann zählt die App mit. Hast du schon trainiert, kannst du alle Sätze auf einmal als geschafft speichern.</p>
        <button class="btn" style="--c:var(--teal)" id="finAll">${ic('check-check')}Alle Sätze als geschafft speichern</button><button class="btn ghost" style="margin-top:10px" data-close>Weiter trainieren</button>`);
      $('#finAll').onclick = () => { s.ex.forEach(e => { if (!e.skipped) e.sets.forEach(x => x.done = true); }); closeSheet(); finishWorkout(); };
      return;
    }
    case 'rest30': return;
    case 'restSkip': return;
  }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('input', e => {
  const t = e.target, v = num(t.value);
  if (t.id === 'cdose' || t.id === 'cvial' || t.id === 'cpen') { if (t.id === 'cdose') D.calc.dose = v || 0; else if (t.id === 'cpen') { D.calc.pen = v || 0; const pp = $('#penPer'); if (pp) pp.textContent = `${fmt(penMg() / penU(), 3)} mg/E`; } else D.calc.vial = v || 0; save(); const o = $('#calcOut'); if (o && (calcMode() === 'pen' ? penMg() > 0 : D.calc.vial > 0 && D.calc.water > 0)) { o.innerHTML = calcOut(false); icons(); } }
  if (t.dataset.w && D.session) { const [a, b] = t.dataset.w.split('-').map(Number); D.session.ex[a].sets[b].w = fromU(v ?? 0, 'kg'); save(); }
  if (t.dataset.rir && D.session) { const [a, b] = t.dataset.rir.split('-').map(Number); D.session.ex[a].sets[b].rir = t.value === '' ? '' : Math.max(0, Math.min(10, Math.round(v ?? 0))); save(); }
  if (t.dataset.r && D.session) { const [a, b] = t.dataset.r.split('-').map(Number); D.session.ex[a].sets[b].r = Math.round(v ?? 0); save(); }
});
document.addEventListener('focusin', e => { if (e.target.matches('input,textarea')) setTimeout(() => { try { e.target.scrollIntoView({block: 'center', behavior: 'smooth'}); } catch (x) {} }, 300); });

window.__back = () => {
  if (sheetOpen()) { if (U.sheetLocked) return true; closeSheet(); return true; }
  if (D.session) { $('#quitW')?.click(); return true; }
  if (U.tab !== 'home') { U.tab = 'home'; render(); $('#screen').scrollTop = 0; return true; }
  return false;
};
window.__resume = () => { if (!sheetOpen()) render(); else updRefresh(); updAuto(false); setTimeout(maybeCheckin, 600); if (HC.on() && Date.now() - (D.hc.last || 0) > 15 * 60e3) hcPull(false); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { stopCamera(); save(); } });

render();
setInterval(tick, 500);
setInterval(() => { try { runTick(); } catch (e) { console.error(e); } }, 1000);
setTimeout(() => { if (D.profile && !D.settings.consent && !window.__noCheckin) consentSheet(); }, 500);
setTimeout(maybeCheckin, 900); setInterval(() => { try { maybeCheckin(); } catch (e) {} }, 3000);
try { const sh = IS_APP && !IOS && AndroidApp.takeShared ? AndroidApp.takeShared() : null; if (sh) setTimeout(() => window.__shared(sh), 400); } catch (e) {}
RunGPS.poll(); if (RunGPS.st?.active) { U.runOpen = true; runLive(); } else if (RunGPS.st?.start && RunGPS.pts.length) { U.runSummaryShown = true; setTimeout(runSummary, 300); }
requestAnimationFrame(figLoop);
if (WEB) cloudInit(); else if (!D.profile) startOnboarding();
syncReminder(); syncExpReminder(); syncPhotoReminder();
if (HC.on()) setTimeout(() => hcPull(false), 800);
setTimeout(() => updAuto(false), 2500);
/* Web-App vom Homescreen wird oft nur fortgesetzt statt neu gestartet: dann auch nach Updates schauen */
if (Upd.web()) document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') updAuto(false); });
/* Rechner: Spritze oder Pen */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-cmode]'); if (!b) return;
  D.calc.mode = b.dataset.cmode; if (D.calc.mode === 'pen' && !(+D.calc.pen > 0)) D.calc.pen = penMg();
  save(); Native.vibrate(15); U.tabCache = {}; render();
});
/* Spritzengröße wählen (Rechner) */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-syr]'); if (!b) return;
  D.settings.syr = +b.dataset.syr; save(); Native.vibrate(15);
  const o = $('#calcOut'); if (o && D.calc.vial > 0 && D.calc.water > 0) { o.innerHTML = calcOut(true); icons(); }
  document.querySelectorAll('[data-syr]').forEach(x => x.setAttribute('aria-pressed', x.dataset.syr === b.dataset.syr));
});
unitWatch();
