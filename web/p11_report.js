/* ---------- Dateien als Binärdaten speichern (PDF) ---------- */
function saveB64(name, mime, b64) {
  return new Promise(async resolve => {
    if (IS_APP && AndroidApp.saveBase64) { window.__onSaved = ok => resolve(!!ok); AndroidApp.saveBase64(name, mime, b64); return; }
    const bin = atob(b64), arr = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    const blob = new Blob([arr], {type: mime});
    if (Cloud.downloads) { try { await Cloud.downloads.save({filename: name, data: blob}); return resolve(true); } catch (e) { if (e && e.code === 'declined') return resolve(false); } }
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); resolve(true); } catch (e) { resolve(false); }
  });
}

/* ---------- Cloud-Sicherung: Google Drive (Android) oder iCloud Drive (iPhone) ---------- */
const backupJson = () => JSON.stringify({...fullData(), session: null, _app: 'OpenReta', _saved: Date.now()});
const Backup = {
  supported: () => IS_APP && typeof AndroidApp.backupStatus === 'function',
  status() { try { return JSON.parse(AndroidApp.backupStatus()); } catch (e) { return {linked: false}; } },
  where: () => IOS ? 'iCloud Drive' : 'Google Drive',
  hash: () => { const s = backupJson().replace(/"_saved":\d+/, ''); let h = 0; for (let i = 0; i < s.length; i += 7) h = (h * 31 + s.charCodeAt(i)) | 0; return h + ':' + s.length; },
  write(manual) {
    return new Promise(resolve => {
      if (!this.supported() || !this.status().linked) return resolve(false);
      const h = this.hash();
      if (!manual && D.settings.bkHash === h) return resolve(true);
      window.__backupDone = ok => { if (ok) { D.settings.bkLast = Date.now(); D.settings.bkHash = h; D.settings.bkSnooze = 0; save(); } else if (manual) toast('Sichern ging nicht. Ist der Speicher erreichbar?'); resolve(!!ok); };
      bkPayload(bkWithPhotos()).then(j => AndroidApp.backupWrite(j), () => AndroidApp.backupWrite(backupJson()));
    });
  },
  auto() { if (this.supported() && this.status().linked && Date.now() - (D.settings.bkLast || 0) > 20 * 60e3) this.write(false); }
};
function backupSheet() {
  if (!Backup.supported()) {
    sheet(`<div style="text-align:center"><span class="stepico" style="--c:var(--fat)">${ic('cloud')}</span></div><h2 class="sh" style="text-align:center;margin:10px 0 4px">Cloud-Sicherung</h2>
      <p class="mute" style="text-align:center">${WEB ? 'In der Web-App liegen deine Daten schon in deinem Claude-Konto und sind überall gleich, wo du dich anmeldest.' : 'Hier kannst du deine Daten als Datei sichern und wieder laden.'}</p>
      <button class="btn" id="bkExp">${ic('download')}Sicherung als Datei</button><button class="btn ghost" style="margin-top:10px" id="bkImp">${ic('upload')}Aus Datei laden</button><button class="btn ghost" style="margin-top:10px" data-close>Fertig</button>`);
    $('#bkExp').onclick = () => Native.save(`OpenReta-Sicherung-${toDateInput(Date.now())}.json`, 'application/json', backupJson()).then(ok => toast(ok ? 'Sicherung gespeichert' : 'Nicht gespeichert'));
    $('#bkImp').onclick = importData;
    return;
  }
  const st = Backup.status(), w = Backup.where();
  sheet(`<div style="text-align:center"><span class="stepico" style="--c:${st.linked ? 'var(--teal)' : 'var(--fat)'}">${ic(st.linked ? 'circle-check' : 'cloud-upload')}</span></div>
    <h2 class="sh" style="text-align:center;margin:10px 0 2px">${st.linked ? 'Automatisch gesichert' : `Mit ${w} sichern`}</h2>
    <p class="small mute" style="text-align:center;margin:0 0 12px">${st.linked ? `${esc(st.name || w)}${D.settings.bkLast ? `<br>Zuletzt: ${fdate(D.settings.bkLast)}, ${ftime(D.settings.bkLast)}` : ''}` : 'Deine Daten bleiben bei dir. Die App legt eine Sicherungsdatei in deinem eigenen Speicher ab und hält sie automatisch aktuell.'}</p>
    ${st.linked ? `${gBox('Die App aktualisiert die Datei, wenn du sie schließt oder wechselst. Auf einem neuen Handy: App installieren, beim Start „Aus Sicherung laden“ und die Datei wählen.', 'var(--teal)', 'refresh-cw')}
      <button class="btn" style="--c:var(--teal)" id="bkNow">${ic('cloud-upload')}Jetzt sichern</button>
      <button class="btn ghost" style="--c:var(--fat);margin-top:10px" id="bkRestore">${ic('cloud-download')}Aus der Cloud wiederherstellen</button>
      <button class="btn ghost" style="--c:var(--pro);margin-top:10px" id="bkOff">${ic('cloud-off')}Verbindung trennen</button>`
    : `<ol class="gsteps"><li><span>Auf „Verbinden“ tippen.</span></li><li><span>${IOS ? 'Im Fenster <b>iCloud Drive</b> wählen, einen Ordner aussuchen und „Sichern“ tippen.' : 'Im Fenster links oben das Menü öffnen, <b>Google Drive</b> wählen, einen Ordner aussuchen und „Speichern“ tippen.'}</span></li><li><span>Fertig. Ab jetzt sichert die App automatisch.</span></li></ol>
      <button class="btn" style="--c:var(--fat)" id="bkLink">${ic('cloud-upload')}Mit ${w} verbinden</button>
      <button class="btn ghost" style="--c:var(--fat);margin-top:10px" id="bkImp">${ic('upload')}Vorhandene Sicherung laden</button>`}
    <p class="small mute">Fotos sind nicht in der automatischen Sicherung, weil sie groß sind. Die sicherst du in den Einstellungen mit „Sicherung mit Fotos“.</p>
    <button class="btn ghost" data-close>Fertig</button>`);
  const link = $('#bkLink'); if (link) link.onclick = () => { window.__backupLinked = (ok, name) => { if (ok) { D.settings.bkLast = Date.now(); D.settings.bkHash = Backup.hash(); save(); toast(`Verbunden: ${name || w}`); Native.vibrate(40); } else toast('Nicht verbunden'); if (sheetOpen()) backupSheet(); }; AndroidApp.backupLink('OpenReta-Sicherung.json', backupJson()); };
  const now = $('#bkNow'); if (now) now.onclick = async () => { if (await Backup.write(true)) { toast('Gesichert'); backupSheet(); } };
  const rs = $('#bkRestore'); if (rs) rs.onclick = () => confirmSheet('Daten aus der Cloud-Sicherung laden? Was nur auf diesem Handy ist und noch nicht gesichert wurde, wird ersetzt.', 'Laden', () => { window.__onFile = t => { if (!t) { toast('Sicherung nicht lesbar'); return; } try { D = normalize(JSON.parse(t)); splitPersons(); regCustomCmps(); reminderKey = ''; D.settings.bkHash = Backup.hash(); save(); render(); toast('Wiederhergestellt'); } catch (e) { toast('Die Datei passt nicht.'); } }; AndroidApp.backupRead(); }, 'var(--fat)');
  const off = $('#bkOff'); if (off) off.onclick = () => confirmSheet('Verbindung trennen? Die Datei in der Cloud bleibt erhalten, wird aber nicht mehr aktualisiert.', 'Trennen', () => { AndroidApp.backupUnlink(); toast('Getrennt'); });
  const imp = $('#bkImp'); if (imp) imp.onclick = importData;
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { try { Backup.auto(); } catch (e) {} } });

/* ---------- Verlaufsbericht als PDF ---------- */
function reportSheet() {
  let range = 90;
  const draw = () => {
    sheet(`<div style="text-align:center"><span class="stepico" style="--c:var(--ind)">${ic('file-heart')}</span></div>
      <h2 class="sh" style="text-align:center;margin:10px 0 2px">Verlaufsbericht</h2>
      <p class="small mute" style="text-align:center;margin:0 0 12px">Ein PDF mit deinen Einträgen, zum Mitnehmen, Mailen oder Drucken.</p>
      <div class="section-title">Zeitraum</div>
      <div class="seg" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[[28, '4 Wochen'], [90, '3 Monate'], [182, '6 Monate'], [0, 'Alles']].map(r => `<button aria-pressed="${range === r[0]}" data-rr="${r[0]}">${r[1]}</button>`).join('')}</div>
      <div class="section-title">Enthalten</div>
      ${[['rInj', 'Injektionen und Wirkstoffkurve', true], ['rW', 'Gewicht, Körperfett, Muskeln, Bauch', true], ['rCi', 'Befinden, Beschwerden, Ruhepuls', true], ['rFood', 'Ernährung im Schnitt', true], ['rSport', 'Training und Laufen', true], ['rNotes', 'Notizen aus dem Check-in', false]].map(x => fieldHtml({id: x[0], l: x[1], type: 'toggle', v: x[2]})).join('')}
      ${gBox('Im Bericht steht, dass die Daten selbst erfasst sind und der Wirkstoff nicht zugelassen ist. So kann die Ärztin oder der Arzt alles richtig einordnen.', 'var(--ind)', 'info')}
      <button class="btn" style="--c:var(--ind)" id="rGo">${ic('file-down')}PDF erstellen</button><button class="btn ghost" style="margin-top:10px" data-close>Abbrechen</button>`);
    document.querySelectorAll('[data-rr]').forEach(b => b.onclick = () => { range = +b.dataset.rr; document.querySelectorAll('[data-rr]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#rGo').onclick = async () => {
      const opt = Object.fromEntries(['rInj', 'rW', 'rCi', 'rFood', 'rSport', 'rNotes'].map(k => [k, $('#f_' + k).checked]));
      const btn = $('#rGo'); btn.disabled = true; btn.textContent = 'Wird erstellt …';
      try {
        const b64 = buildReport(range, opt);
        const ok = await saveB64(`OpenReta-Bericht-${toDateInput(Date.now())}.pdf`, 'application/pdf', b64);
        if (sheetOpen()) closeSheet(); toast(ok ? 'Bericht gespeichert' : 'Nicht gespeichert');
      } catch (e) { console.error(e); toast('Bericht ging nicht: ' + e.message); btn.disabled = false; btn.textContent = 'PDF erstellen'; }
    };
  };
  draw();
}
function buildReport(days, opt) {
  const {jsPDF} = window.jspdf, doc = new jsPDF({unit: 'mm', format: 'a4'});
  const W = 210, M = 16, CW = W - 2 * M, now = Date.now(), from = days ? dayStart(now - days * DAY) : Math.min(...[...D.inj, ...D.weights, ...D.foods, ...D.workouts, ...(D.checks || [])].map(x => x.d), now);
  const inR = x => x.d >= from && x.d <= now + DAY, p = D.profile || {};
  const IND = [97, 102, 245], TEAL = [22, 168, 150], ORA = [248, 131, 47], PRO = [236, 76, 106], INK = [23, 24, 44], MUTE = [106, 109, 134], LINE = [227, 229, 242];
  let y = 0, page = 1;
  const d = ts => new Date(ts).toLocaleDateString(LOC, {day: '2-digit', month: '2-digit', year: 'numeric'});
  const n = (v, k = 1) => v == null || v === '' || isNaN(v) ? '' : Number(v).toLocaleString(LOC, {maximumFractionDigits: k});
  const color = (c, what = 'text') => what === 'text' ? doc.setTextColor(...c) : what === 'fill' ? doc.setFillColor(...c) : doc.setDrawColor(...c);
  const footer = () => { doc.setFontSize(8); color(MUTE); doc.text(`OpenReta Bericht, ${p.name ? p.name + ', ' : ''}erstellt am ${d(now)}`, M, 290); doc.text(`Seite ${page}`, W - M, 290, {align: 'right'}); };
  const need = h => { if (y + h > 280) { footer(); doc.addPage(); page++; y = 18; } };
  const h1 = (t, c = IND) => { need(16); y += 4; color(c, 'fill'); doc.roundedRect(M, y - 4.5, 3, 6.5, 1, 1, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(13); color(INK); doc.text(t, M + 6, y + .5); y += 8; doc.setFont('helvetica', 'normal'); };
  const para = (t, size = 9.5, c = INK) => { doc.setFontSize(size); color(c); const lines = doc.splitTextToSize(t, CW); need(lines.length * size * .42 + 2); doc.text(lines, M, y); y += lines.length * size * .42 + 2; };
  const kv = items => { const cw = CW / items.length; need(16); items.forEach(([l, v], i) => { const x = M + i * cw; color([244, 245, 252], 'fill'); doc.roundedRect(x, y, cw - 3, 14, 2, 2, 'F'); doc.setFontSize(7.5); color(MUTE); doc.text(l, x + 3, y + 5); doc.setFont('helvetica', 'bold'); doc.setFontSize(11); color(INK); doc.text(String(v || '–'), x + 3, y + 11); doc.setFont('helvetica', 'normal'); }); y += 18; };
  const table = (head, rows, widths) => {
    const tw = widths.reduce((a, b) => a + b, 0), sc = CW / tw, ws = widths.map(w => w * sc);
    const row = (cells, bold, fill) => { need(7); if (fill) { color(fill, 'fill'); doc.rect(M, y - 4.2, CW, 6.2, 'F'); } doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(8.5); color(bold ? MUTE : INK); let x = M; cells.forEach((c, i) => { const t = doc.splitTextToSize(String(c ?? ''), ws[i] - 2)[0] || ''; doc.text(t, x + 1.5, y); x += ws[i]; }); y += 6.2; };
    row(head, true, [244, 245, 252]); rows.forEach((r, i) => row(r, false, i % 2 ? [250, 250, 254] : null)); doc.setFont('helvetica', 'normal'); y += 2;
  };
  const chart = (pts, c, label, opts = {}) => {
    if (pts.length < 2) return; need(48); const H = 36, x0 = M, x1 = M + CW, y0 = y, y1 = y + H;
    const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]); let mn = Math.min(...ys), mx = Math.max(...ys); if (opts.zero) mn = 0; const pad = (mx - mn) * .12 || 1; mn -= opts.zero ? 0 : pad; mx += pad;
    const X = v => x0 + (v - xs[0]) / ((xs[xs.length - 1] - xs[0]) || 1) * (x1 - x0), Y = v => y1 - (v - mn) / (mx - mn) * H;
    color(LINE, 'draw'); doc.setLineWidth(.2); for (let k = 0; k <= 3; k++) { const yy = y0 + H * k / 3; doc.line(x0, yy, x1, yy); doc.setFontSize(7); color(MUTE); doc.text(n(mx - (mx - mn) * k / 3, 1), x1 + 1, yy + 1); }
    color(c, 'draw'); doc.setLineWidth(.7);
    if (opts.bars) pts.forEach(q => { color(c, 'fill'); const bx = X(q[0]); doc.rect(bx - .9, Y(q[1]), 1.8, y1 - Y(q[1]), 'F'); });
    else { for (let k = 1; k < pts.length; k++) doc.line(X(pts[k - 1][0]), Y(pts[k - 1][1]), X(pts[k][0]), Y(pts[k][1])); color(c, 'fill'); pts.forEach(q => doc.circle(X(q[0]), Y(q[1]), .7, 'F')); }
    doc.setFontSize(7); color(MUTE); doc.text(d(xs[0]), x0, y1 + 4); doc.text(d(xs[xs.length - 1]), x1, y1 + 4, {align: 'right'}); doc.text(label, (x0 + x1) / 2, y1 + 4, {align: 'center'}); y = y1 + 9;
  };

  /* Kopf */
  color(IND, 'fill'); doc.rect(0, 0, W, 30, 'F'); color([168, 85, 247], 'fill'); doc.rect(0, 27, W, 3, 'F');
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(20); doc.text('Verlaufsbericht', M, 14);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text(`${p.name ? p.name + ', ' : ''}Zeitraum ${d(from)} bis ${d(now)}`, M, 22);
  y = 38;
  para('Selbst erfasste Daten aus der App OpenReta. Es handelt sich nicht um Messwerte einer Praxis. Der Wirkstoff Retatrutide ist nicht zugelassen. Wirkstoffmengen im Körper sind Schätzungen aus einem Rechenmodell.', 8.5, MUTE);
  const lw = lastW(), a = age(), bmi = lw && p.height ? lw.kg / (p.height / 100) ** 2 : null;
  h1('Profil'); kv([['Alter', a ? `${a} Jahre` : ''], ['Geschlecht', p.sex === 'w' ? 'weiblich' : 'männlich'], ['Größe', p.height ? `${p.height} cm` : ''], ['BMI aktuell', bmi ? n(bmi) : '']]);

  if (opt.rInj) {
    const inj = D.inj.filter(inR);
    h1('Injektionen', IND);
    if (!inj.length) para('Keine Injektionen im Zeitraum.', 9, MUTE);
    else {
      const wk = Math.max((now - from) / (7 * DAY), 1), ks = CMP_KEYS.filter(k => inj.some(i => cmpOf(i) === k)), multi = ks.length > 1;
      const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
      for (const k of ks) {
        const ik = inj.filter(i => cmpOf(i) === k), total = sum(ik, 'mg'), col = multi ? rgb(CMPS[k].c) : IND;
        if (multi || k !== 'reta') para(CMPS[k].n, 11, col);
        kv([['Anzahl', ik.length], ['Gesamt', `${n(total, 2)} mg`], ['Pro Woche im Schnitt', `${n(total / wk, 2)} mg`], ['Letzte', d(ik[ik.length - 1].d)]]);
        chart(ik.map(i => [i.d, i.mg]), col, 'Dosis je Injektion (mg)', {bars: true, zero: true});
        if (hasCurve(k)) { const curve = []; for (let t = from; t <= now; t += Math.max(DAY / 2, (now - from) / 120)) curve.push([t, level(t, k)]); chart(curve, multi ? col : [157, 92, 240], 'Geschätzte Menge im Körper (mg)', {zero: true}); }
      }
      if (multi) table(['Datum', 'Uhrzeit', 'Wirkstoff', 'Dosis', 'Einheiten', 'Stelle', 'Notiz'], inj.slice().reverse().map(i => [d(i.d), ftime(i.d), CMPS[cmpOf(i)].s, `${n(i.mg, 2)} mg`, i.parts ? i.parts.map(x => n(x.units)).join(' + ') : i.units ? n(i.units) : '', siteLabel(i.site), i.note || '']), [20, 12, 14, 16, 14, 26, 36]);
      else table(['Datum', 'Uhrzeit', 'Dosis', 'Einheiten', 'Stelle', 'Notiz'], inj.slice().reverse().map(i => [d(i.d), ftime(i.d), `${n(i.mg, 2)} mg`, i.parts ? i.parts.map(x => n(x.units)).join(' + ') : i.units ? n(i.units) : '', siteLabel(i.site), i.note || '']), [22, 14, 16, 16, 30, 40]);
    }
    const sk = D.skips.filter(x => (x.until || now) >= from && x.d <= now);
    if (sk.length) table(['Ausgelassen oder Pause', 'Bis', 'Grund', 'Notiz'], sk.slice().reverse().map(x => [`${d(x.d)}, ${x.kind === 'pause' ? 'Pause' : 'Ausgelassen'}`, x.until ? d(x.until) : x.kind === 'pause' ? 'offen' : '', skipReason(x.reason), x.note || '']), [44, 22, 32, 40]);
  }
  if (opt.rW) {
    const ws = D.weights.filter(inR);
    h1('Gewicht und Körper', TEAL);
    if (!ws.length) para('Keine Messungen im Zeitraum.', 9, MUTE);
    else {
      const f = ws[0], l = ws[ws.length - 1], wk = Math.max((l.d - f.d) / (7 * DAY), 1), ch = l.kg - f.kg;
      kv([['Start', `${n(f.kg)} kg`], ['Aktuell', `${n(l.kg)} kg`], ['Veränderung', `${ch > 0 ? '+' : ''}${n(ch)} kg (${ch > 0 ? '+' : ''}${n(ch / f.kg * 100)} %)`], ['Pro Woche', `${n(ch / wk, 2)} kg`]]);
      chart(ws.map(x => [x.d, x.kg]), TEAL, 'Gewicht (kg)');
      if (ws.filter(x => x.bf).length >= 2) chart(ws.filter(x => x.bf).map(x => [x.d, x.bf]), ORA, 'Körperfett (%)');
      table(['Datum', 'Gewicht', 'Körperfett', 'Muskeln', 'Bauch', 'Hüfte'], ws.slice().reverse().slice(0, 30).map(x => [d(x.d), `${n(x.kg)} kg`, x.bf ? `${n(x.bf)} %` : '', x.mu ? `${n(x.mu)} kg` : '', x.waist ? `${n(x.waist)} cm` : '', x.hip ? `${n(x.hip)} cm` : '']), [24, 20, 20, 20, 18, 18]);
    }
  }
  if (opt.rCi) {
    const cs = (D.checks || []).filter(inR);
    h1('Befinden und Beschwerden', PRO);
    if (!cs.length) para('Keine Check-ins im Zeitraum.', 9, MUTE);
    else {
      const avg = k => { const v = cs.map(c => c[k]).filter(Boolean); return v.length ? n(sum(v.map(x => ({x})), 'x') / v.length) : '–'; };
      const rh = cs.filter(c => c.rhr);
      kv([['Check-ins', cs.length], ['Stimmung (1 bis 5)', avg('mood')], ['Energie (1 bis 5)', avg('energy')], ['Ruhepuls im Schnitt', rh.length ? `${n(sum(rh, 'rhr') / rh.length, 0)} bpm` : '–']]);
      const fr = SYMS.map(([k, l]) => [l, cs.filter(c => c.sym?.[k]).length, cs.filter(c => c.sym?.[k] === 2).length]).filter(x => x[1]).sort((a2, b) => b[1] - a2[1]);
      if (fr.length) table(['Beschwerde', 'Tage', 'davon stark', 'Anteil der Check-ins'], fr.map(x => [x[0], x[1], x[2], `${n(x[1] / cs.length * 100, 0)} %`]), [40, 16, 20, 30]);
      else para('Keine Beschwerden eingetragen.', 9, MUTE);
      if (rh.length >= 2) chart(rh.map(c => [c.d, c.rhr]), PRO, 'Ruhepuls (bpm)');
      if (opt.rNotes) { const notes = cs.filter(c => c.note); if (notes.length) table(['Datum', 'Notiz'], notes.slice().reverse().map(c => [d(c.d), c.note]), [22, 100]); }
    }
  }
  if (opt.rFood) {
    const fs = D.foods.filter(inR), fd = [...new Set(fs.map(x => dayKey(x.d)))];
    h1('Ernährung', ORA);
    if (!fd.length) para('Keine Mahlzeiten im Zeitraum.', 9, MUTE);
    else kv([['Tage mit Einträgen', fd.length], ['kcal pro Tag', n(sum(fs, 'kcal') / fd.length, 0)], ['Eiweiß pro Tag', `${n(sum(fs, 'p') / fd.length, 0)} g`], ['Fett pro Tag', `${n(sum(fs, 'f') / fd.length, 0)} g`]]);
  }
  if (opt.rSport) {
    const wo = D.workouts.filter(inR), wk = Math.max((now - from) / (7 * DAY), 1);
    h1('Training', [157, 92, 240]);
    if (!wo.length) para('Kein Training im Zeitraum.', 9, MUTE);
    else {
      const kr = wo.filter(w => w.kind === 'kraft'), lf = wo.filter(w => w.kind === 'lauf'), ak = wo.filter(w => w.kind === 'akt');
      kv([['Krafttrainings', `${kr.length} (${n(kr.length / wk)} pro Woche)`], ['Läufe', `${lf.length}, ${n(sum(lf, 'km'))} km`], ['Andere', ak.length], ['Verbrannt', `${n(wo.reduce((s2, w) => s2 + burned(w), 0), 0)} kcal`]]);
    }
  }
  footer();
  return doc.output('datauristring').split(',')[1];
}

/* ---------- Über OpenReta: Hinweise, Datenschutz, Lizenzen ---------- */
const APP_VERSION = '1.25';
function aboutSheet() {
  sheet(`<div style="display:flex;justify-content:center">${logoSVG(64)}</div>
    <h2 class="sh" style="text-align:center;margin:8px 0 0">OpenReta</h2><p class="small mute" style="text-align:center;margin:0 0 12px">Version ${APP_VERSION}. Kostenlos, ohne Werbung, von Nutzern für Nutzer.</p>
    <div class="guide">
      <details open><summary>${tile('shield-alert', 'var(--pro)')}<div><b>Wichtiger Hinweis</b><span>Keine Medizin, keine Beratung</span></div>${ic('chevron-down')}</summary><div class="gbody">${gList(['OpenReta ist ein privates Hilfsmittel zum Aufschreiben. Es ist <b>kein Medizinprodukt</b> und ersetzt keine ärztliche Beratung.', 'Die App gibt <b>keine Dosisempfehlungen</b>. Werte wie „Menge im Körper“ oder Kalorien sind Schätzungen.', 'Retatrutide ist <b>nicht zugelassen</b>. Die Nutzung erfolgt auf eigene Verantwortung. Sprich mit einer Ärztin oder einem Arzt.', 'Nur für Erwachsene ab 18 Jahren.', 'Für Fehler in Berechnungen oder Inhalten wird keine Haftung übernommen.'], 'info', 'var(--pro)')}</div></details>
      <details><summary>${tile('lock', 'var(--teal)')}<div><b>Datenschutz</b><span>Deine Daten bleiben bei dir</span></div>${ic('chevron-down')}</summary><div class="gbody">${gList(['Alle Einträge liegen <b>nur auf deinem Gerät</b>. Es gibt keinen OpenReta-Server und kein Konto.', 'Cloud-Sicherung: Wenn du sie einschaltest, legt die App eine Datei in <b>deinem</b> Google Drive oder iCloud Drive ab.', 'KI (Foto, Chat): Nur wenn du einen eigenen API-Schlüssel einträgst, gehen Text oder Foto direkt an Google (Gemini), OpenAI oder Anthropic (Claude). Im kostenlosen Gemini-Tarif darf Google die Eingaben zur Verbesserung seiner Produkte nutzen.', 'Barcode-Suche: Die Nummer des Produkts geht an Open Food Facts.', 'Karte im Laufbereich: Nur wenn du sie einschaltest, lädt die App Kartenbilder von OpenStreetMap für die Gegend deiner Strecke.', 'App-Updates (Android): Beim Öffnen fragt die App höchstens alle 30 Minuten bei GitHub nach einer neuen Version. Dabei wird nichts von dir übertragen. Abschaltbar in den Einstellungen.', 'Health Connect und Apple Health nur, wenn du es erlaubst.', 'Löschen: Einstellungen, ganz unten „Alle Daten löschen“.'], 'check', 'var(--teal)')}</div></details>
      <details><summary>${tile('github', 'var(--ind)')}<div><b>Open Source</b><span>Offener Code, mitmachen erwünscht</span></div>${ic('chevron-down')}</summary><div class="gbody"><p class="small" style="margin:0 0 6px">Nicht kommerzielles Projekt ohne Gewinnabsicht. Der Code ist offen unter GPL-3.0. Fehler, Ideen und Übersetzungen gern auf GitHub.</p><p class="small" style="margin:0"><b>github.com/open-a25/OpenReta</b></p></div></details>
      <details><summary>${tile('book-open', 'var(--vio)')}<div><b>Lizenzen</b><span>Verwendete freie Software</span></div>${ic('chevron-down')}</summary><div class="gbody">${gList(['<b>Lucide Icons</b>, ISC-Lizenz, Copyright Lucide Contributors', '<b>Nunito</b> (Schrift), SIL Open Font License 1.1, Copyright The Nunito Project Authors', '<b>ZXing</b> (Barcode), Apache License 2.0', '<b>jsPDF</b> (PDF), MIT-Lizenz, Copyright James Hall und yWorks GmbH', '<b>Open Food Facts</b> (Produktdaten), Open Database License (ODbL)', 'Medizinische Inhalte im Anfänger-Guide zusammengefasst aus dem Beginner’s Guide 2026 der Community r/Retatrutide und den dort genannten Studien (u. a. TRIUMPH-1).'], 'check', 'var(--vio)')}</div></details>
    </div>
    <button class="btn" style="margin-top:10px" data-close>Fertig</button>`);
}


/* 18+ und Hinweis bestätigen, einmal */
function consentSheet(then) {
  sheet(`<div style="display:flex;justify-content:center">${logoSVG(64)}</div>
    <h2 class="sh" style="text-align:center;margin:10px 0 4px">Kurz vorab</h2>
    ${gList(['OpenReta ist ein Tagebuch zum Aufschreiben, <b>keine medizinische Beratung</b> und kein Medizinprodukt.', 'Die App gibt <b>keine Dosisempfehlungen</b>. Berechnungen sind Schätzungen.', 'Retatrutide ist nicht zugelassen. Die Nutzung erfolgt auf eigene Verantwortung, am besten ärztlich begleitet.', 'Deine Daten bleiben auf deinem Gerät.'], 'info', 'var(--ind)')}
    <label class="f" for="f_c18" style="margin-top:8px"><span>Ich bin mindestens <b>18 Jahre</b> alt und habe die Hinweise gelesen.</span><input id="f_c18" type="checkbox" class="sw"></label>
    <button class="btn" style="--c:var(--teal)" id="c18Ok" disabled>${ic('check')}Verstanden</button>
    <button class="btn ghost" style="margin-top:10px" id="c18Info">${ic('info')}Mehr zu Datenschutz und Lizenzen</button>`, {lock: true});
  $('#f_c18').onchange = () => { $('#c18Ok').disabled = !$('#f_c18').checked; };
  $('#c18Ok').onclick = () => { D.settings.consent = Date.now(); save(); closeSheet(); if (then) then(); };
  $('#c18Info').onclick = () => { aboutSheet(); const b = $('.sheet [data-close]'); if (b) b.onclick = e => { e.stopPropagation(); consentSheet(then); }; };
}

/* ---------- App-Update: Android-APK von GitHub installieren, Web-App (z. B. Safari-Homescreen) frisch laden ---------- */
const UPD_API = 'https://api.github.com/repos/open-a25/OpenReta/releases/latest';
const UPD_KEY = 'reta.upd';
const Upd = {
  web: () => !IS_APP && !WEB && /^https?:$/.test(location.protocol),
  supported() { return this.web() || (IS_APP && !IOS && typeof AndroidApp.updateInstall === 'function'); },
  st: (() => { try { return JSON.parse(localStorage.getItem('reta.upd') || '{}') || {}; } catch (e) { return {}; } })(),
  phase: '', pct: 0, err: '',
  keep() { try { localStorage.setItem(UPD_KEY, JSON.stringify(this.st)); } catch (e) {} },
  mine() { if (this.web()) return APP_VERSION; try { return AndroidApp.appVersion() || APP_VERSION; } catch (e) { return APP_VERSION; } },
  newer(a, b) { const x = String(a).replace(/^v/i, '').split('.').map(Number), y = String(b).replace(/^v/i, '').split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0; } return false; },
  avail() { return this.supported() && this.st.ver && this.st.url && this.newer(this.st.ver, this.mine()) ? this.st : null; },
  async check(force) {
    if (!this.supported() || (!force && D.settings.updCheck === false)) return null;
    if (!force && Date.now() - (this.st.at || 0) < (this.web() ? 10 : 30) * 60e3) return this.avail();
    if (this.web()) {
      /* Web-App: kleine Versionsdatei vom selben Server, am Cache vorbei */
      const res = await fetch('version.json?t=' + Date.now(), {cache: 'no-store'});
      if (!res.ok) { this.st.at = Date.now() - 5 * 60e3; this.keep(); throw new Error('HTTP ' + res.status); }
      const j = await res.json(), was = this.st.ver;
      this.st = {...this.st, at: Date.now(), ver: String(j.v || ''), url: 'web', size: 0, notes: String(j.notes || '').slice(0, 1500), page: ''};
      if (was !== this.st.ver) this.st.later = '';
      this.keep();
      return this.avail();
    }
    const res = await xfetch(UPD_API, {headers: {accept: 'application/vnd.github+json'}});
    if (!res.ok) { this.st.at = Date.now() - 20 * 60e3; this.keep(); throw new Error('HTTP ' + res.status); }
    const j = await res.json(), apk = (j.assets || []).find(a => /\.apk$/i.test(a.name || ''));
    const was = this.st.ver;
    this.st = {...this.st, at: Date.now(), ver: String(j.tag_name || '').replace(/^v/i, ''), url: apk ? apk.browser_download_url : '', size: apk ? apk.size : 0, notes: String(j.body || '').slice(0, 1500), page: j.html_url || ''};
    if (was !== this.st.ver) this.st.later = '';
    this.keep();
    return this.avail();
  },
};
function updBanner() {
  const u = Upd.avail();
  if (!u || (u.later === u.ver && Date.now() - (u.laterAt || 0) < 24 * 3600e3)) return '';
  return `<div class="gbox" style="--c:var(--teal);margin:0 0 12px">${ic('download')}<span><b>${fmtN('Update auf Version {n} verfügbar', esc(u.ver))}</b> Deine Daten bleiben erhalten.<br><span class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="chip preset" style="--c:var(--teal)" id="updOpen">${ic('refresh-cw')}Jetzt aktualisieren</button><button class="chip preset" style="--c:var(--mute)" id="updLater">Später</button></span></span></div>`;
}
/* Web-App neu laden: Seite und App-Datei frisch vom Server holen, dann neu starten. Daten im Browser bleiben. */
async function updWebGo(btn) {
  save(); if (btn) { btn.disabled = true; btn.innerHTML = ic('loader') + 'Wird geladen …'; }
  const L = document.documentElement.lang || 'de', v = Upd.st.ver || APP_VERSION, base = location.href.split('#')[0].split('?')[0];
  await Promise.all([base, './', 'index.html', `app.${L}.js?v=${encodeURIComponent(v)}`, `app.${L}.js`].map(u => fetch(u, {cache: 'reload'}).catch(() => null)));
  try { localStorage.setItem('openreta.webv', v); } catch (e) {}
  location.reload();
}
function updBody() {
  const u = Upd.avail();
  if (Upd.web()) {
    if (!u) return `<p class="small mute">${Upd.err ? esc(Upd.err) : fmtN('Du hast die neueste Version ({n}).', esc(Upd.mine()))}</p><button class="btn" data-close>Fertig</button><button class="btn ghost" style="--c:var(--teal);margin-top:10px" id="updWeb">${ic('rotate-ccw')}Trotzdem neu laden</button>`;
    return `<p class="small mute" style="margin-top:0">${fmtN('Installiert: {n}', esc(Upd.mine()))}. ${fmtN('Neu: {n}', esc(u.ver))}.</p>
    ${u.notes ? `<details class="small" style="margin-bottom:12px"><summary><b>Was ist neu</b></summary><div style="white-space:pre-wrap;margin-top:6px">${esc(u.notes)}</div></details>` : ''}
    <button class="btn" style="--c:var(--teal)" id="updWeb">${ic('download')}Jetzt aktualisieren</button>
    <p class="small mute" style="margin-bottom:0">Die App lädt sich neu. Deine Daten bleiben auf diesem Gerät erhalten.</p>`;
  }
  if (!u) return `<p class="small mute">${Upd.err ? esc(Upd.err) : fmtN('Du hast die neueste Version ({n}).', esc(Upd.mine()))}</p><button class="btn" data-close>Fertig</button>`;
  const size = u.size ? ` (${fmt(u.size / 1048576, 1)} MB)` : '';
  if (Upd.phase === 'load' || Upd.phase === 'install') return `<p><b>${Upd.phase === 'install' ? 'Wird an Android übergeben …' : 'Wird heruntergeladen …'}</b></p>${bar(Math.max(Upd.pct, 0) / 100, 'var(--teal)')}<p class="small mute" style="margin-top:8px">${Upd.pct >= 0 ? Upd.pct + ' %' : ''} Bitte die App solange offen lassen.</p>`;
  if (Upd.phase === 'confirm') return `<div class="gbox" style="--c:var(--teal)">${ic('hand')}<span>Tippe im Fenster von Android auf „Aktualisieren“ oder „Installieren“. Danach schließt sich OpenReta kurz, öffne die App einfach wieder.</span></div><button class="btn ghost" style="margin-top:12px" id="updGo">${ic('rotate-ccw')}Nochmal versuchen</button>`;
  const allowed = (() => { try { return AndroidApp.updateCanInstall(); } catch (e) { return true; } })();
  return `<p class="small mute" style="margin-top:0">${fmtN('Installiert: {n}', esc(Upd.mine()))}. ${fmtN('Neu: {n}', esc(u.ver))}${size}.</p>
    ${Upd.phase === 'fail' ? `<div class="gbox" style="--c:var(--pro);margin-bottom:12px">${ic('triangle-alert')}<span>${esc(Upd.err)}</span></div>` : ''}
    ${u.notes ? `<details class="small" style="margin-bottom:12px"><summary><b>Was ist neu</b></summary><div style="white-space:pre-wrap;margin-top:6px">${esc(u.notes)}</div></details>` : ''}
    ${allowed ? '' : `<div class="gbox" style="--c:var(--ora);margin-bottom:12px">${ic('shield-check')}<span>Android fragt einmalig, ob OpenReta Updates installieren darf. Tippe auf <b>Erlauben</b>, schalte <b>Aus dieser Quelle zulassen</b> ein und kehre dann hierher zurück.</span></div><button class="btn ghost" style="--c:var(--ora);margin-bottom:10px" id="updAllow">${ic('settings')}Erlauben</button>`}
    <button class="btn" style="--c:var(--teal)" id="updGo" ${allowed ? '' : 'disabled'}>${ic('download')}Herunterladen und installieren</button>
    <p class="small mute" style="margin-bottom:0">Die Datei kommt direkt von GitHub. Android installiert sie nur, wenn sie vom selben Entwickler signiert ist wie deine App. Deine Daten bleiben erhalten, eine Sicherung vorher schadet trotzdem nicht.</p>`;
}
function updSheet() {
  sheet(`<h2 class="sh">${ic('refresh-cw')}App-Update</h2><div id="updBox">${updBody()}</div>`);
  updWire();
}
function updRefresh() { const b = $('#updBox'); if (!b) return; b.innerHTML = updBody(); icons(); updWire(); }
function updWire() {
  const w = $('#updWeb'); if (w) w.onclick = () => updWebGo(w);
  const a = $('#updAllow'); if (a) a.onclick = () => AndroidApp.updateOpenSettings();
  const g = $('#updGo'); if (g) g.onclick = () => { save(); Upd.phase = 'load'; Upd.pct = 0; Upd.err = ''; updRefresh(); AndroidApp.updateInstall(Upd.avail().url); };
}
window.__upd = (what, v) => {
  if (what === 'progress') { Upd.phase = 'load'; Upd.pct = v; }
  else if (what === 'install') { Upd.phase = 'install'; Upd.pct = 100; }
  else if (what === 'confirm') Upd.phase = 'confirm';
  else if (what === 'done') { Upd.phase = ''; toast('Update installiert'); }
  else if (what === 'fail') { Upd.phase = 'fail'; Upd.err = {net: 'Download fehlgeschlagen. Prüfe die Internetverbindung und versuche es erneut.', aborted: 'Update abgebrochen. Du kannst es jederzeit wieder starten.', sign: 'Android hat das Update abgelehnt, weil die Signatur nicht passt. Lade die APK dann einmal von GitHub und installiere sie von Hand.', url: 'Die Download-Adresse ist ungültig.', start: 'Das Installationsfenster von Android ließ sich nicht öffnen.'}[v] || 'Android konnte das Update nicht installieren. Lade die APK notfalls von GitHub und installiere sie von Hand.'; }
  updRefresh();
};
async function updAuto(force) {
  try { const had = !!Upd.avail(); const u = await Upd.check(force); if (!!u !== had && !sheetOpen()) render(); return u; }
  catch (e) { if (force) Upd.err = 'Keine Verbindung zu GitHub. Später nochmal versuchen.'; return null; }
}
document.addEventListener('click', e => {
  const t = e.target.closest('#updOpen,#updLater,#updCheckNow');
  if (!t) return;
  if (t.id === 'updOpen') updSheet();
  if (t.id === 'updLater') { Upd.st.later = Upd.st.ver; Upd.st.laterAt = Date.now(); Upd.keep(); render(); }
  if (t.id === 'updCheckNow') { t.disabled = true; Upd.err = ''; updAuto(true).then(() => { t.disabled = false; updSheet(); }); }
});

/* ---------- Daten sichern und wiederherstellen: ein Ort, wenige Tipps ---------- */
/* Immer derselbe Name, damit Drive, iCloud oder Dateien die alte Sicherung ersetzen statt neue anzuhäufen */
const bkName = () => 'OpenReta-Sicherung.json';
const bkWithPhotos = () => D.settings.bkPhotos !== false && (fullData().photos || []).length > 0;
const bkCounts = x => [[(x.inj || []).length, '{n} Injektion', '{n} Injektionen'], [(x.foods || []).length, '{n} Mahlzeit', '{n} Mahlzeiten'], [(x.weights || []).length, '{n} Messung', '{n} Messungen'], [(x.workouts || []).length, '{n} Training', '{n} Trainings'], [(x.vials || []).length, '{n} Vial', '{n} Vials'], [x.photosData ? Object.keys(x.photosData).length : (x.photos || []).length, '{n} Foto', '{n} Fotos']].filter(c => c[0]);
const bkCountText = x => bkCounts(x).map(([n, one, many]) => fmtN(n === 1 ? one : many, n)).join(', ') || 'Noch keine Einträge';
const bkAgo = t => Math.floor((dayStart(Date.now()) - dayStart(t)) / DAY);
const bkWhen = (t, pre) => { const d = bkAgo(t); return d <= 0 ? (pre === 'z' ? 'Zuletzt gesichert heute' : 'Letzte Sicherung heute') : d === 1 ? (pre === 'z' ? 'Zuletzt gesichert gestern' : 'Letzte Sicherung gestern') : fmtN(pre === 'z' ? 'Zuletzt gesichert {n}' : 'Letzte Sicherung {n}', fmtN('vor {n} Tagen', d)); };
async function bkPayload(withPhotos) {
  const out = {...fullData(), session: null, _app: 'OpenReta', _saved: Date.now(), _ver: APP_VERSION};
  if (withPhotos) {
    const pd = {};
    for (const p of out.photos || []) { let u = await Photos.get(p.id).catch(() => null); if (u && !u.startsWith('data:')) u = await fetch(u).then(r => r.blob()).then(blobToDataUrl).catch(() => null); if (u) pd[p.id] = u; }
    if (Object.keys(pd).length) out.photosData = pd;
  }
  return JSON.stringify(out);
}
/* Über das Teilen-Menü weitergeben: Android mit „In Drive speichern“, iPhone mit „In Dateien sichern“ (iCloud) */
async function shareText(name, text) {
  if (IS_APP && typeof AndroidApp.shareFile === 'function') return new Promise(r => { window.__onShared = ok => r(!!ok); AndroidApp.shareFile(name, 'application/json', text); });
  try { const f = new File([text], name, {type: 'application/json'}); if (navigator.canShare && navigator.canShare({files: [f]})) { await navigator.share({files: [f], title: name}); return true; } } catch (e) { if (e && e.name === 'AbortError') return null; }
  return Native.save(name, 'application/json', text);
}
const bkMark = () => { D.settings.bkLast = Date.now(); D.settings.bkSnooze = 0; save(); };
function dataSheet() {
  const nPh = fullData().photos?.length || 0, last = D.settings.bkLast, old = !last || Date.now() - last > 7 * DAY;
  const cloud = IOS ? 'iCloud' : IS_APP ? 'Google Drive' : 'Cloud';
  const auto = Backup.supported() ? Backup.status() : null;
  let undo = null; try { undo = JSON.parse(localStorage.getItem('reta.undo') || 'null'); } catch (e) {}
  sheet(`<h2 class="sh">${ic('shield-check')}Daten sichern</h2>
    <div class="bkstat" style="--c:${old ? 'var(--ora)' : 'var(--teal)'}">${ic(old ? 'triangle-alert' : 'circle-check')}<div><b>${last ? bkWhen(last, 'z') : 'Noch nie gesichert'}</b><div class="small mute">${esc(bkCountText(fullData()))}</div></div></div>
    <div class="section-title">Sichern</div>
    ${auto ? (auto.linked
      ? `<button class="bkbig" id="bkNow" style="--c:var(--teal)"><span class="stepico" style="--c:var(--teal)">${ic('cloud-upload')}</span><div><b>Jetzt sichern</b><span>${esc(auto.name || Backup.where())}. Immer dieselbe Datei, sie wird jedes Mal überschrieben und beim Schließen der App aktuell gehalten.</span></div>${ic('chevron-right')}</button>`
      : `<button class="bkbig" id="bkSetup" style="--c:var(--ind)"><span class="stepico" style="--c:var(--ind)">${ic('cloud-upload')}</span><div><b>Sicherung einrichten</b><span>Einmal einen Ort wählen, zum Beispiel Google Drive oder Downloads. Danach überschreibt die App immer dieselbe Datei und hält sie beim Schließen aktuell.</span></div>${ic('chevron-right')}</button>`)
    : `<button class="bkbig" id="bkShare" style="--c:var(--ind)"><span class="stepico" style="--c:var(--ind)">${ic('cloud-upload')}</span><div><b>${fmtN('In {n} speichern', cloud)}</b><span>${IOS ? 'Im Teilen-Menü „In Dateien sichern“ und dann iCloud Drive wählen.' : IS_APP ? 'Im Teilen-Menü „Drive“ antippen und speichern. Geht auch mit Dropbox, E-Mail oder WhatsApp an dich selbst.' : 'Öffnet das Teilen-Menü deines Geräts.'}</span></div>${ic('chevron-right')}</button>
    <button class="bkbig" id="bkLocal" style="--c:var(--teal)"><span class="stepico" style="--c:var(--teal)">${ic('smartphone')}</span><div><b>Auf dem Handy speichern</b><span>Als Datei, zum Beispiel im Ordner „Downloads“.</span></div>${ic('chevron-right')}</button>`}
    ${nPh ? `<label class="f" for="bkPh">${fmtN('Fotos mitsichern ({n})', nPh)}<input id="bkPh" type="checkbox" class="sw" ${D.settings.bkPhotos !== false ? 'checked' : ''}></label>` : ''}
    ${auto && auto.linked ? `<button class="bkrow" id="bkMove">${ic('folder-cog')}<span>Anderen Speicherort wählen</span>${ic('chevron-right')}</button>` : ''}
    ${auto ? `<button class="bkrow" id="bkShare">${ic('send')}<span>Kopie verschicken (E-Mail, WhatsApp)</span>${ic('chevron-right')}</button>` : ''}
    ${auto && auto.linked ? `<button class="bkrow" id="bkOff">${ic('cloud-off')}<span>Verbindung trennen</span>${ic('chevron-right')}</button>` : ''}
    <div class="section-title">Wiederherstellen</div>
    <div id="bkRestoreBox"><button class="btn" style="--c:var(--fat)" id="bkLoad">${ic('folder-open')}Sicherung laden</button>
    <p class="small mute" style="margin:6px 2px 0">Datei aus Drive, iCloud, Downloads oder E-Mail auswählen. Du siehst vorher, was drin ist.</p></div>
    ${undo ? `<button class="btn ghost" style="--c:var(--mute);margin-top:10px" id="bkUndo">${ic('undo-2')}${fmtN('Laden rückgängig machen (Stand {n})', `${fdate(undo.at)}, ${ftime(undo.at)}`)}</button>` : ''}
    <div class="section-title">Mehr</div>
    <button class="bkrow" id="bkCsv">${ic('table')}<span>Tabelle für Excel (CSV)</span>${ic('chevron-right')}</button>
    <button class="btn ghost" style="margin-top:12px" data-close>Fertig</button>`);
  const withPh = () => !!$('#bkPh')?.checked;
  const ph = $('#bkPh'); if (ph) ph.onchange = () => { D.settings.bkPhotos = ph.checked; save(); };
  const bkLinkNow = async () => { if (withPh()) toast('Fotos werden gesammelt …'); const j = await bkPayload(withPh()); window.__backupLinked = (ok, name) => { if (ok) { D.settings.bkHash = Backup.hash(); bkMark(); toast(fmtN('Verbunden mit {n}', name || Backup.where())); Native.vibrate(40); } else toast('Nicht gespeichert'); if (sheetOpen()) dataSheet(); }; AndroidApp.backupLink(bkName(), j); };
  const setup = $('#bkSetup'); if (setup) setup.onclick = bkLinkNow;
  const mv = $('#bkMove'); if (mv) mv.onclick = bkLinkNow;
  const nw = $('#bkNow'); if (nw) nw.onclick = async () => { if (withPh()) toast('Fotos werden gesammelt …'); if (await Backup.write(true)) { toast('Gesichert'); Native.vibrate(30); dataSheet(); } };
  const off = $('#bkOff'); if (off) off.onclick = () => confirmSheet('Verbindung trennen? Die Datei in der Cloud bleibt erhalten, wird aber nicht mehr aktualisiert.', 'Trennen', () => { AndroidApp.backupUnlink(); toast('Getrennt'); dataSheet(); });
  $('#bkShare').onclick = async () => { if (withPh()) toast('Fotos werden gesammelt …'); const ok = await shareText(bkName(), await bkPayload(withPh())); if (ok) { bkMark(); toast('Sicherung übergeben. Speicher sie im Menü ab.'); dataSheet(); } else if (ok === false) toast('Teilen ging nicht. Versuch „Auf dem Handy speichern“.'); };
  const loc = $('#bkLocal'); if (loc) loc.onclick = async () => { if (withPh()) toast('Fotos werden gesammelt …'); const ok = await Native.save(bkName(), 'application/json', await bkPayload(withPh())); if (ok) { bkMark(); toast('Sicherung gespeichert'); dataSheet(); } else toast('Nicht gespeichert'); };
  $('#bkLoad').onclick = () => restorePick($('#bkRestoreBox'));
  const u = $('#bkUndo'); if (u) u.onclick = () => confirmSheet('Den Stand von vor dem Laden zurückholen?', 'Zurückholen', () => { try { applyBackup(JSON.parse(undo.json), false); localStorage.removeItem('reta.undo'); toast('Alter Stand zurückgeholt'); } catch (e) { toast('Das ging nicht.'); } }, 'var(--teal)');
  $('#bkCsv').onclick = exportCsv;
}
/* Datei wählen, Inhalt zeigen, dann mit einem Tipp übernehmen */
async function restorePick(box) {
  const text = await Native.open(); if (!text) return;
  let x; try { x = JSON.parse(text); } catch (e) { toast('Das ist keine gültige Sicherung.'); return; }
  if (!x || typeof x !== 'object' || !('inj' in x || 'weights' in x || 'foods' in x)) { toast('Das ist keine Sicherung dieser App.'); return; }
  const when = x._saved || Math.max(0, ...['inj', 'foods', 'weights', 'checks'].flatMap(k => (x[k] || []).map(i => i.d || 0)));
  const target = box || (() => { sheet(`<h2 class="sh">${ic('folder-open')}Sicherung laden</h2><div id="bkRestoreBox"></div><button class="btn ghost" style="margin-top:10px" id="bkCancel">Abbrechen</button>`, {lock: !D.profile}); $('#bkCancel').onclick = () => { closeSheet(); if (!D.profile) onboarding(); }; return $('#bkRestoreBox'); })();
  const hasData = D.inj.length + D.foods.length + D.weights.length + (HIDDEN.inj || []).length > 0;
  target.innerHTML = `<div class="bkprev">${ic('file-check')}<div><b>${when ? fmtN('Sicherung vom {n}', `${fdate(when)}, ${ftime(when)}`) : 'Sicherung'}</b><div class="small mute">${esc(bkCountText(x))}</div></div></div>
    ${hasData ? `<p class="small mute" style="margin:8px 2px">Ersetzt die Daten auf diesem Handy. Der jetzige Stand wird vorher zwischengespeichert, du kannst das Laden also rückgängig machen.</p>` : ''}
    <button class="btn" style="--c:var(--teal)" id="bkApply">${ic('check')}Jetzt wiederherstellen</button>`;
  icons();
  $('#bkApply').onclick = () => { applyBackup(x, hasData); closeSheet(); toast('Sicherung geladen'); };
}
async function applyBackup(x, keepUndo) {
  if (keepUndo) { try { localStorage.setItem('reta.undo', JSON.stringify({at: Date.now(), json: JSON.stringify({...fullData(), session: null})})); } catch (e) { try { localStorage.removeItem('reta.undo'); } catch (e2) {} } }
  const pd = x.photosData; delete x.photosData;
  D = normalize(x); splitPersons(); regCustomCmps(); D.session = null; reminderKey = ''; planCache = {}; customCache = {};
  if (D.settings.units) { try { localStorage.setItem(UNITS_KEY, D.settings.units); } catch (e) {} unitWatch(); }
  if (pd) { for (const [id, url] of Object.entries(pd)) { try { const extra = await Photos.save(id, url); const meta = [...(D.photos || []), ...(HIDDEN.photos || [])].find(p => p.id === id); if (meta) { delete meta.asset; Object.assign(meta, extra || {}); } photoCache[id] = Promise.resolve(url); } catch (e) {} } }
  commit();
}
/* Kleine Erinnerung auf der Übersicht, wenn lange nicht gesichert wurde */
function bkNudge() {
  const n = D.inj.length + D.foods.length + D.weights.length;
  if (n < 10 || (Backup.supported() && Backup.status().linked)) return '';
  const last = D.settings.bkLast || 0;
  if (Date.now() - last < 7 * DAY || Date.now() - (D.settings.bkSnooze || 0) < 3 * DAY) return '';
  return `<div class="gbox" style="--c:var(--fat);margin:0 0 12px">${ic('shield-alert')}<span><b>${last ? bkWhen(last, 'l') : 'Deine Daten sind noch nicht gesichert'}</b> Alles liegt nur auf diesem Handy. Eine Sicherung dauert zwei Tipps.<br><span class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="chip preset" style="--c:var(--fat)" id="bkNudgeGo">${ic('cloud-upload')}Jetzt sichern</button><button class="chip preset" style="--c:var(--mute)" id="bkNudgeLater">Später</button></span></span></div>`;
}
document.addEventListener('click', e => {
  const t = e.target.closest('#bkNudgeGo,#bkNudgeLater,#openData'); if (!t) return;
  if (t.id === 'bkNudgeLater') { D.settings.bkSnooze = Date.now(); save(); render(); } else dataSheet();
});
