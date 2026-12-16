/* ---------- Anfänger-Guide: kurz, sortiert, ohne Dosisempfehlungen ---------- */
/* Grundlage: Beginner's Guide 2026 aus r/Retatrutide (Studien TRIUMPH-1 u. a.), vereinfacht. */
const skinSVG = () => `<svg viewBox="0 0 320 150" style="width:100%;height:auto;display:block" role="img" aria-label="Spritzwinkel: kurze Nadel senkrecht, lange Nadel schräg in der Hautfalte">
  <rect x="0" y="40" width="320" height="10" rx="2" fill="#f2b8a0"/><rect x="0" y="50" width="320" height="58" fill="#f9dc8c"/><rect x="0" y="108" width="320" height="42" fill="#e58a8a"/>
  <text x="6" y="47" font-size="9" font-weight="800" fill="#7a3d2a">Haut</text><text x="6" y="82" font-size="11" font-weight="900" fill="#8a6a10">Fett: hier soll es hin</text><text x="6" y="134" font-size="11" font-weight="900" fill="#fff">Muskel: nicht hier</text>
  <g><rect x="96" y="2" width="14" height="26" rx="3" fill="#6166f5"/><rect x="101" y="28" width="4" height="40" fill="#555"/><circle cx="103" cy="70" r="5" fill="#9d5cf0" opacity=".8"/>
  <text x="103" y="-2" text-anchor="middle" font-size="0">.</text><text x="118" y="18" font-size="10" font-weight="900" fill="currentColor">4 mm: senkrecht</text></g>
  <path d="M180 40 Q215 6 250 40" fill="#f2b8a0" stroke="#e29a80" stroke-width="2"/><path d="M186 40 Q215 14 244 40 Z" fill="#f9dc8c"/>
  <g transform="rotate(45 228 52)"><rect x="221" y="-8" width="14" height="30" rx="3" fill="#6166f5"/><rect x="226" y="22" width="4" height="36" fill="#555"/></g>
  <circle cx="212" cy="68" r="5" fill="#9d5cf0" opacity=".8"/>
  <text x="250" y="18" font-size="10" font-weight="900" fill="currentColor">8 bis 13 mm:</text><text x="250" y="30" font-size="10" font-weight="900" fill="currentColor">Hautfalte, 45°</text>
</svg>`;
const gSteps = list => `<ol class="gsteps">${list.map(x => `<li><span>${x}</span></li>`).join('')}</ol>`;
const gList = (list, icon = 'check', col = 'var(--teal)') => `<ul class="glist">${list.map(x => `<li>${ic(icon, col)}<span>${x}</span></li>`).join('')}</ul>`;
const gBox = (txt, col = 'var(--ind)', icon = 'info') => `<div class="gbox" style="--c:${col}">${ic(icon)}<span>${txt}</span></div>`;

const GUIDE = [
  ['shield-alert', 'var(--pro)', 'Bevor du startest', 'Was du über Retatrutide wissen musst', () => `
    ${gBox('Retatrutide ist <b>nicht zugelassen</b>. Was du kaufst, ist ungeprüft: Menge, Reinheit oder sogar der Wirkstoff können anders sein (manchmal ist es Tirzepatid oder nur Füllstoff).', 'var(--pro)', 'triangle-alert')}
    ${gList(['Fertig gefüllte Pens und Spritzen: Du weißt nicht, was und wie viel drin ist, womit und wann es gemischt wurde.', 'Warnzeichen für Betrug: jemand schreibt dich an, Zusatzgebühren (Zoll, Versicherung, „Kaution“), Zeitdruck, Angebote, die zu leicht wirken.', 'Sag deinem Arzt und Apotheker, dass du es nimmst. Sie können nur berücksichtigen, was sie wissen.', 'Infos aus Social Media ersetzen keine Studien. Im Zweifel nachlesen oder ärztlich fragen.'], 'circle-alert', 'var(--pro)')}`],
  ['shopping-basket', 'var(--ind)', 'Was du brauchst', 'Einkaufsliste vor dem ersten Mal', () => `
    ${gList(['<b>Insulinspritzen U-100</b> (100 Einheiten = 1 ml), am besten mit dünner, kurzer Nadel', '<b>Bakteriostatisches Wasser</b> (BAC-Wasser) zum Mischen', '<b>Alkoholtupfer</b>, viele', '<b>Abwurfbehälter</b> für benutzte Nadeln', 'Optional: <b>0,22-µm-Spritzenfilter</b> und ein leeres steriles Vial'], 'package-check', 'var(--ind)')}
    ${gBox('Normales steriles Wasser hat keinen Konservierungsstoff. Für ein Vial, das du mehrmals ansticht, deshalb BAC-Wasser nehmen.')}`],
  ['flask-conical', 'var(--vio)', 'Pulver mischen', 'Pulver und BAC-Wasser richtig zusammenbringen', () => `
    ${SCENES.mix()}
    ${gSteps(['Hände waschen, Platz sauber machen.', 'Beide Stopfen (Pulver und BAC-Wasser) mit Alkohol abwischen, kurz trocknen lassen.', 'Gewünschte Menge BAC-Wasser aufziehen.', 'Langsam an der Glaswand ins Pulver-Vial laufen lassen, nicht direkt aufs Pulver spritzen.', '<b>Nicht schütteln</b>, nur sanft schwenken oder stehen lassen, bis alles klar ist.', 'Datum aufs Vial schreiben und in der App als neues Vial anlegen.'])}
    ${gBox('<b>Wie viel Wasser, ist egal für die Wirkstoffmenge.</b> 10 mg bleiben 10 mg. Mehr Wasser heißt nur: mehr Einheiten pro Dosis (leichter genau abzumessen). Weniger Wasser: weniger Flüssigkeit pro Spritze. Wichtig ist nur, dass du die Menge in der App einträgst.', 'var(--teal)', 'droplets')}`],
  ['calculator', 'var(--vio)', 'Einheiten sind nicht mg', 'Die wichtigste Rechnung, einfach erklärt', () => `
    ${SCENES.units()}
    ${gBox('Einheiten messen <b>Flüssigkeit</b>, nicht Wirkstoff. 20 Einheiten können je nach Mischung 1, 2 oder 4 mg sein. Sag deshalb immer mg, nicht Einheiten.', 'var(--ora)', 'triangle-alert')}
    <div class="gcalc"><div><b>1</b><span>mg ÷ ml Wasser</span><em>= mg pro ml</em></div><div><b>2</b><span>Dosis ÷ mg pro ml</span><em>= ml</em></div><div><b>3</b><span>ml × 100</span><em>= Einheiten</em></div></div>
    <p class="small mute" style="margin:8px 0">Rechenbeispiel, keine Dosisempfehlung: 10 mg in 2 ml = 5 mg/ml. 1 mg ÷ 5 = 0,2 ml = 20 Einheiten.</p>
    ${gBox('Das macht der <b>Reta-Rechner</b> und jede Injektion in der App automatisch. Zur Kontrolle rückwärts rechnen: Einheiten ÷ 100 × mg/ml = deine Dosis.', 'var(--teal)', 'sparkles')}
    <button class="btn ghost" style="--c:var(--vio);margin-top:10px" id="gCalc">${ic('calculator')}Zum Reta-Rechner</button>`],
  ['eye', 'var(--teal)', 'Klar oder trüb?', 'Woran du ein gutes Vial erkennst', () => `
    ${SCENES.clear()}
    <p class="small mute" style="margin:4px 0 8px">Klar und farblos ist gut. Kurz Bläschen oder leicht trüb ist ok, wenn es nach ein paar Minuten klar wird. Bleibt es trüb, mit Flocken, Punkten oder Farbe: wegwerfen.</p>
    ${gList(['Aus dem Kühlschrank trüb? 15 bis 30 Minuten bei Raumtemperatur stehen lassen, sanft schwenken. Nicht erhitzen, nicht schütteln.', 'Erst aufziehen, wenn es klar ist.', 'Ein Filter rettet kein trübes Vial. Klar heißt auch nicht automatisch sauber.', 'Nach dem Einfrieren trüb: wegwerfen.'])}`],
  ['refrigerator', 'var(--fat)', 'Aufbewahren', 'Kühlschrank ja, Gefrierfach nein', () => `
    ${SCENES.fridge()}
    ${gList(['<b>Gemischt:</b> Kühlschrank, 2 bis 8 °C, dunkel, nicht in der Tür. Hält dort meist Wochen bis Monate.', '<b>Nicht einfrieren</b>, wenn es gemischt ist. Das hat in Tests mehr Wirkstoff gekostet.', '<b>Pulver</b> (noch nicht gemischt) ist am stabilsten: kühl, trocken, dunkel.', 'Vor jedem Aufziehen den Stopfen abwischen und <b>jedes Mal eine neue Nadel</b> nehmen.', 'Senkrecht und langsam durch den Stopfen stechen, jedes Mal an einer anderen Stelle. Sonst können Gummistückchen ins Vial gelangen.'], 'check', 'var(--fat)')}
    ${gBox('Trag beim Anlegen ein „Haltbar bis“-Datum ein. Die App erinnert dich rechtzeitig.', 'var(--teal)', 'calendar-clock')}`],
  ['syringe', 'var(--ind)', 'Richtig spritzen', 'Unter die Haut, ins Fett, nicht in den Muskel', () => `
    ${SCENES.pinch()}
    <div class="card" style="padding:10px;margin:0 0 10px;color:var(--ink)">${skinSVG()}</div>
    ${gSteps(['Stelle wählen: <b>Bauch</b> (mind. 5 cm Abstand zum Nabel), <b>Oberschenkel</b> vorne oder außen, <b>Oberarm</b> hinten.', 'Stelle mit Alkohol abwischen, trocknen lassen.', '<b>Hautfalte</b> zwischen Daumen und Zeigefinger nehmen, damit nur Fett gegriffen wird.', '<b>4-mm-Nadel:</b> senkrecht ganz einstechen. Am angenehmsten.<br><b>8- bis 13-mm-Nadel:</b> geht auch, dann in der Hautfalte schräg (etwa 45°) einstechen, damit sie im Fett bleibt.', 'Langsam drücken, Nadel etwa 5 bis 10 Sekunden drin lassen.', 'Herausziehen, Falte loslassen, nicht reiben. Nadel sofort in den Abwurfbehälter.'])}
    ${gBox('Stelle jede Woche wechseln. Die <b>Spritzstellen-Karte</b> in der App zeigt dir, welche Stelle frei ist.', 'var(--teal)', 'map-pin')}
    ${gList(['Nadel nie zweimal benutzen, nie teilen.', 'Nicht in Narben, blaue Flecken oder gerötete Stellen spritzen.'], 'circle-alert', 'var(--ora)')}`],
  ['calendar-heart', 'var(--carb)', 'Die ersten Wochen', 'Was normal ist und was hilft', () => `
    ${gList(['<b>Wann merke ich was?</b> Ganz unterschiedlich: manche sofort, manche erst nach Wochen. Entscheidend ist dein Gewicht über mehrere Wochen, nicht das Gefühl.', 'Nebenwirkungen heißen nicht, dass es wirkt. Keine Nebenwirkungen heißen nicht, dass es nicht wirkt.', 'Am häufigsten: Übelkeit, Durchfall, Verstopfung, Erbrechen, weniger Appetit, Schwindel, Müdigkeit. Meist mild und am stärksten nach einer Steigerung.', '<b>Höherer Ruhepuls ist zu erwarten</b>, am stärksten um Woche 20, danach wird es weniger.'], 'info', 'var(--carb)')}
    <div class="section-title" style="margin-top:12px">Das hilft</div>
    ${gList(['Kleine Portionen, langsam essen, beim ersten Sattsein aufhören.', 'Alle 3 bis 4 Stunden etwas essen, auch ohne Hunger.', 'Viel trinken, Elektrolyte bei Durchfall oder Erbrechen.', 'Bei Übelkeit: fettarm und mild. Bei Sodbrennen: nach dem Essen etwa 3 Stunden nicht hinlegen.', 'Bei Verstopfung: erst trinken, dann langsam Ballaststoffe (Haferflocken, Kiwi, Pflaumen), täglich gehen.', 'Langsam aufstehen, wenn dir schwindelig wird.'])}
    ${gBox('<b>Genug essen, nicht weniger.</b> In der Studie galten als Untergrenze pro Tag etwa 800 kcal, 60 g Eiweiß, 50 g Kohlenhydrate, 15 g Fett und knapp 2 Liter Flüssigkeit. Das sind Mindestwerte, keine Ziele.', 'var(--ora)', 'utensils')}`],
  ['trending-up', 'var(--ind)', 'Dosis: klein anfangen', 'Langsam steigern, jeder reagiert anders', () => `
    ${gList(['<b>Niedrig starten.</b> In den Studien wurde mit einer kleinen Dosis begonnen und dann etwa alle 4 Wochen in kleinen Schritten erhöht. Die Community auf Reddit rät genauso: klein anfangen, langsam steigern.', '<b>Erst steigern, wenn du die Dosis gut verträgst.</b> Nebenwirkungen sind meist direkt nach einer Steigerung am stärksten.', '<b>Mehr ist nicht besser.</b> Wenn Appetit und Gewicht sich gut entwickeln, bleiben viele länger auf derselben Dosis. Zu schnelles Abnehmen kostet Muskeln.', '<b>Jeder reagiert anders.</b> Gewicht, Alter, Vorerkrankungen und Medikamente spielen mit. Was bei anderen klappt, muss bei dir nicht passen. Es ist deine Entscheidung, am besten ärztlich begleitet.'], 'info', 'var(--ind)')}
    ${gBox('Die App nennt bewusst keine mg-Werte. Sie hilft dir aber, deine Reaktion zu sehen: Dosis im Verlauf, Wirkstoffkurve, Gewichtstempo und Check-in zeigen, wie es dir nach einer Steigerung geht.', 'var(--teal)', 'chart-line')}`],
  ['layers', 'var(--teal)', 'Reta, Tirz und Sema', 'Unterschiede, Wechsel und Kombinieren', () => `
    <div class="cmpinfo">${[['sema', 'Semaglutid', 'z. B. Ozempic, Wegovy', 'Wirkt über GLP-1. Zugelassen und verschreibungspflichtig. Halbwertszeit etwa 7 Tage, einmal pro Woche.'], ['tirz', 'Tirzepatid', 'z. B. Mounjaro', 'Wirkt über GLP-1 und GIP. Zugelassen und verschreibungspflichtig. Halbwertszeit etwa 5 Tage, einmal pro Woche.'], ['reta', 'Retatrutide', 'noch ohne Handelsnamen', 'Wirkt über GLP-1, GIP und Glukagon. Noch nicht zugelassen, nur in Studien. Halbwertszeit etwa 6 Tage, einmal pro Woche.']].map(x => `<div class="cmpcard" style="--c:${CMPS[x[0]].c}"><div class="row" style="gap:8px">${vialSVG(.65, 14, x[0])}<div><b>${x[1]}</b><div class="small mute">${x[2]}</div></div></div><p class="small" style="margin:6px 0 0">${x[3]}</p></div>`).join('')}</div>
    <div class="section-title" style="margin-top:12px">Wechseln</div>
    ${gList(['Am häufigsten ist der Wechsel, z. B. von Sema oder Tirz auf Reta. Meist ersetzt der neue Wirkstoff den alten am nächsten fälligen Tag, statt beides zu nehmen.', 'Reta wirkt stärker. Deshalb beim Wechsel wieder niedrig anfangen und langsam steigern, nicht einfach „die gleiche Dosis“ nehmen.', 'In der App ein Vial mit dem neuen Wirkstoff anlegen. Die Kurve zeigt dann, wie der alte Wirkstoff ausläuft.'], 'repeat', 'var(--teal)')}
    <div class="section-title" style="margin-top:12px">Kombinieren</div>
    ${gBox('Manche nehmen zwei Wirkstoffe gleichzeitig. Dazu gibt es <b>keine Studien</b>. Alle drei wirken über GLP-1, Wirkung und Nebenwirkungen addieren sich: mehr Übelkeit und Erbrechen, Flüssigkeitsmangel, höheres Risiko für Bauchspeicheldrüse und Gallenblase, schnellerer Muskelverlust.', 'var(--ora)', 'triangle-alert')}
    ${gList(['<b>Nie im selben Vial oder in derselben Spritze mischen.</b> Ob die Wirkstoffe zusammen stabil bleiben, ist unklar, und du weißt nicht mehr, wie viel du von was spritzt.', 'Getrennt aufziehen, an zwei verschiedenen Stellen spritzen.', 'Die Wirkungen zählen zusammen. Kommt ein zweiter Wirkstoff dazu, niedrig beginnen und nicht beide gleichzeitig steigern.', 'Mit Ärztin oder Arzt besprechen und die Warnzeichen unter „Sofort zum Arzt“ besonders ernst nehmen.'], 'info', 'var(--ora)')}
    ${gBox('In der App: Plus neben dem aktiven Vial tippen und den zweiten Wirkstoff anlegen. Jeder bekommt eine eigene Farbe, eine eigene Kurve und eine Legende, beim Eintragen wählst du, was du gespritzt hast.', 'var(--teal)', 'plus')}`],
  ['siren', 'var(--pro)', 'Sofort zum Arzt', 'Diese Zeichen nie aussitzen', () => `
    ${gList(['<b>Starke Bauchschmerzen</b>, vor allem bis in den Rücken (mögliche Bauchspeicheldrüsenentzündung)', '<b>Erbrechen</b>, das nicht aufhört, du kannst nichts trinken, oder du wirst ohnmächtig', '<b>Allergische Reaktion:</b> Schwellung von Gesicht oder Hals, Atemnot, Nesselsucht', '<b>Knoten am Hals</b>, Schluckbeschwerden oder anhaltende Heiserkeit', '<b>Ruhepuls dauerhaft über 100</b>, Herzstolpern, Brustschmerz oder Herzrasen mit Schwindel', 'Spritzstelle wird <b>immer röter, heiß</b> oder du bekommst Fieber', 'Durchfall länger als 2 Tage, dunkler Urin, starker Schwindel (zu wenig Flüssigkeit)'], 'phone', 'var(--pro)')}`],
  ['wine', 'var(--vio)', 'Alkohol und Medikamente', 'Was du beachten solltest', () => `
    ${gList(['<b>Alkohol wirkt verzögert.</b> Nicht nachtrinken, weil du noch nichts merkst.', 'Wenig gegessen plus Alkohol ist riskant (Unterzucker, Übersäuerung). Alkohol entzieht außerdem Wasser und belastet die Bauchspeicheldrüse.', '<b>Tabletten</b> können langsamer oder schwächer wirken, weil der Magen langsamer leert, vor allem nach Start oder Steigerung.', '<b>Pille:</b> Bei Tirzepatid wird empfohlen, nach Start und jeder Steigerung 4 Wochen zusätzlich zu verhüten. Frag deinen Arzt.', 'Blutdruck-, Diabetes- und Entwässerungsmittel müssen beim Abnehmen oft angepasst werden. Mit dem Arzt besprechen.'], 'info', 'var(--vio)')}`],
  ['dumbbell', 'var(--vio)', 'Muskeln schützen', 'Warum Training Pflicht ist', () => `
    ${gBox('Beim schnellen Abnehmen kann ein großer Teil (in Studien 15 bis 30 %) aus Muskeln statt Fett kommen. Reta schützt die Muskeln nicht von allein.', 'var(--ora)', 'triangle-alert')}
    ${gList(['<b>Krafttraining 3 bis 4 Mal pro Woche</b>. Die App plant es dir im Bereich Training.', '<b>Genug Eiweiß</b>, auch wenn der Appetit fehlt. Die App zeigt dein Eiweißziel bei Ernährung.', 'Körperfett und Muskeln regelmäßig messen. Die App warnt dich, wenn du zu viel Muskeln verlierst.'])}
    <button class="btn ghost" style="--c:var(--vio);margin-top:10px" id="gTrain">${ic('dumbbell')}Zum Training</button>`],
  ['pause', 'var(--mute)', 'Pausen und Absetzen', 'Was bekannt ist', () => `
    ${gList(['In den Studien wurde jede Woche ohne Pausen gespritzt.', 'Bei ähnlichen Mitteln kam nach dem Absetzen ein großer Teil des Gewichts zurück. Für Retatrutide gibt es dazu noch keine Daten.', 'Etwa 4 Wochen nach der letzten Spritze ist kaum noch Wirkstoff im Körper.', 'Nach einer längeren Pause ist der Magen wieder empfindlicher. Den Neustart besser ärztlich besprechen, nicht einfach wie vorher weitermachen.'], 'info', 'var(--mute)')}`]
];
const comboSheet = () => guideSheet(GUIDE.findIndex(g => g[0] === 'layers'));
function guideSheet(open) {
  sheet(`<div style="display:flex;justify-content:center">${logoSVG(56)}</div>
    <h2 class="sh" style="text-align:center;margin-bottom:2px">Anfänger-Guide</h2>
    <p class="small mute" style="text-align:center;margin:0 0 12px">Das Wichtigste kurz erklärt. Tipp auf ein Thema.</p>
    <button class="gstart" id="gSteps"><span class="stepico" style="--c:var(--teal);width:52px;height:52px">${ic('list-ordered')}</span><div><b>Schritt für Schritt</b><span>Vom Pulver bis zur Spritze, in 11 einfachen Schritten</span></div>${ic('chevron-right')}</button>
    <button class="gstart" id="gPen" style="--teal:#6166f5"><span class="stepico" style="--c:var(--ind);width:52px;height:52px">${ic('pen-line')}</span><div><b>Pen abfüllen</b><span>Einfacher im Alltag und auf Reisen, in 7 Schritten</span></div>${ic('chevron-right')}</button>
    <div class="guide">${GUIDE.map((g, i) => `<details ${open === i ? 'open' : ''} data-gi="${i}"><summary>${tile(g[0], g[1])}<div><b>${g[2]}</b><span>${g[3]}</span></div>${ic('chevron-down')}</summary><div class="gbody">${g[4]()}</div></details>`).join('')}</div>
    <p class="small mute" style="margin-top:12px">Allgemeine Infos, keine ärztliche Beratung und keine Dosisempfehlung. Zusammengefasst aus dem Beginner's Guide 2026 der Reta-Community auf Reddit, der sich auf die Studien TRIUMPH-1 und andere stützt.</p>
    <button class="btn" data-close>Fertig</button>`);
  const wire = () => {
    const c = $('#gCalc'); if (c) c.onclick = () => { closeSheet(); U.tab = 'inj'; render(); setTimeout(() => { $('#calcOut')?.closest('.card')?.scrollIntoView({behavior: 'smooth'}); }, 50); };
    const t = $('#gTrain'); if (t) t.onclick = () => { closeSheet(); U.tab = 'train'; U.sub = 'kraft'; render(); };
  };
  if (open != null && open >= 0) setTimeout(() => document.querySelector(`.guide [data-gi="${open}"]`)?.scrollIntoView({block: 'start'}), 80);
  document.querySelectorAll('.guide details').forEach(d => d.addEventListener('toggle', () => { if (d.open) { document.querySelectorAll('.guide details').forEach(o => { if (o !== d) o.open = false; }); setTimeout(() => d.scrollIntoView({block: 'start', behavior: 'smooth'}), 30); } wire(); }));
  wire();
  $('#gSteps').onclick = () => stepSheet(0);
  $('#gPen').onclick = () => stepSheet(0, true);
}

/* Schritt für Schritt: vom Pulver bis zur Spritze, eine Karte pro Schritt */
const syrSVG = units => { const u = Math.max(0, Math.min(units || 0, 100)), x = 40 + u * 2.4; return `<svg viewBox="0 0 320 70" style="width:100%;height:auto;display:block" role="img" aria-label="Spritze bis ${Math.round(u)} Einheiten gefüllt">
  <rect x="8" y="30" width="32" height="10" rx="2" fill="#9a9aa6"/><rect x="40" y="20" width="240" height="30" rx="6" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
  <rect x="41" y="21" width="${x - 41}" height="28" rx="5" fill="#9d5cf0" opacity=".75"/><rect x="${x - 3}" y="18" width="6" height="34" rx="2" fill="#3a3d58"/><rect x="${x}" y="31" width="${300 - x}" height="8" fill="#3a3d58" opacity=".7"/><rect x="298" y="20" width="10" height="30" rx="3" fill="#3a3d58"/>
  ${[0, 20, 40, 60, 80, 100].map(n => `<line x1="${40 + n * 2.4}" x2="${40 + n * 2.4}" y1="50" y2="58" stroke="currentColor" stroke-opacity=".5" stroke-width="1.5"/><text x="${40 + n * 2.4}" y="68" text-anchor="middle" font-size="9" font-weight="800" fill="currentColor" opacity=".7">${n}</text>`).join('')}
  <rect x="0" y="33" width="10" height="4" fill="#bbb"/></svg>`; };
function stepData() {
  const v = activeVial(), dose = D.inj.length ? D.inj[D.inj.length - 1].mg : D.calc.dose;
  const k = v ? conc(v) : (D.calc.vial && D.calc.water ? D.calc.vial / D.calc.water : 0);
  const units = k && dose ? dose / k * 100 : null;
  return [
    ['hand', 'var(--teal)', 'Vorbereiten', 'Hände gründlich waschen und alles auf einen sauberen Platz legen: Vial mit Pulver, BAC-Wasser, Spritzen, Alkoholtupfer, Abwurfbehälter.', '', 'prep'],
    ['spray-can', 'var(--teal)', 'Desinfizieren', 'Plastikkappen abnehmen. Beide Gummistopfen mit einem Alkoholtupfer abwischen und kurz trocknen lassen.', gBox('Den Stopfen danach nicht mehr mit den Fingern berühren.', 'var(--teal)', 'hand'), 'swab'],
    ['droplets', 'var(--fat)', 'BAC-Wasser aufziehen', 'Neue Spritze nehmen, Stopfen des BAC-Wassers durchstechen und die gewünschte Menge aufziehen.', gBox('Die Menge ist für den Wirkstoff egal. Mehr Wasser heißt nur mehr Einheiten pro Dosis. Nimm einfach die Menge, die du in der App einträgst.', 'var(--fat)', 'info'), 'drawBac'],
    ['flask-conical', 'var(--vio)', 'Ins Pulver geben', 'In das Pulver-Vial stechen und das Wasser <b>langsam an der Glaswand</b> herunterlaufen lassen, nicht direkt aufs Pulver spritzen.', '', 'mix'],
    ['rotate-cw', 'var(--vio)', 'Sanft schwenken', 'Vial vorsichtig zwischen den Fingern rollen oder leicht schwenken, bis sich alles gelöst hat. <b>Nicht kräftig schütteln</b>, das kann den Wirkstoff schädigen.', gBox('Erst weitermachen, wenn die Flüssigkeit klar ist. Bleibt sie trüb oder hat Flocken: nicht benutzen.', 'var(--ora)', 'eye'), 'swirl'],
    ['notebook-pen', 'var(--ind)', 'In der App eintragen', 'Unter Injektion „Neu“ tippen und Wirkstoff, Wassermenge und Haltbarkeit eintragen. Die App rechnet ab jetzt alle Einheiten für dich aus. Datum aufs Vial schreiben, ab in den Kühlschrank.', `<button class="btn ghost" style="--c:var(--ind)" id="stVial">${ic('flask-conical')}Vial anlegen</button>`, 'app'],
    ['syringe', 'var(--ind)', 'Dosis aufziehen', 'Stopfen wieder abwischen, <b>neue Spritze</b> nehmen. Etwas Luft aufziehen, in das Vial drücken, dann Vial umdrehen und bis zur richtigen Markierung aufziehen. Luftblasen nach oben klopfen und herausdrücken.', `${units != null ? gBox(`Mit deinem Vial und deiner letzten Dosis (${fmt(dose, 2)} mg) sind das <b>${fmt(units, 1)} Einheiten</b>.`, 'var(--ind)', 'calculator') : gBox('Wie viele Einheiten es sind, zeigt dir der Reta-Rechner in der App.', 'var(--ind)', 'calculator')}`, 'dose', units],
    ['map-pin', 'var(--teal)', 'Stelle wählen', 'Bauch (mindestens 5 cm um den Nabel frei lassen), Oberschenkel vorne oder außen, Oberarm hinten. Jedes Mal eine andere Stelle, die App zeigt dir, welche frei ist. Stelle mit Alkohol abwischen und trocknen lassen.', '', 'sites'],
    ['pointer', 'var(--teal)', 'Hautfalte und Einstechen', 'Mit Daumen und Zeigefinger eine <b>Hautfalte</b> greifen, so hast du nur Fett zwischen den Fingern.', `${gList(['<b>4-mm-Nadel:</b> senkrecht ganz einstechen.', '<b>Längere Nadel (8 bis 13 mm):</b> schräg, etwa <b>45°</b>, in die Hautfalte. So bleibt sie im Fett und trifft nicht den Muskel.'])}`, 'pinch'],
    ['timer', 'var(--ora)', 'Spritzen', 'Kolben <b>langsam</b> ganz herunterdrücken. Nadel noch etwa 5 bis 10 Sekunden drin lassen, damit nichts zurückläuft. Dann gerade herausziehen und die Falte loslassen. Nicht reiben.', '', 'inject'],
    ['party-popper', 'var(--teal)', 'Fertig', 'Nadel sofort in den Abwurfbehälter, Vial zurück in den Kühlschrank. Zum Schluss die Injektion in der App eintragen, dann zieht sie die Menge vom Vial ab und erinnert dich an die nächste.', `<button class="btn" style="--c:var(--teal)" id="stInj">${ic('plus')}Injektion eintragen</button>`, 'done']
  ];
}
function stepSheet(i = 0, pen = false) {
  const st = pen ? penStepData() : stepData(), s = st[i], n = st.length;
  sheet(`<div class="row between" style="margin-bottom:6px"><button class="round" id="stBack" aria-label="Zurück">${ic('arrow-left')}</button><span class="small mute" style="font-weight:900">Schritt ${i + 1} von ${n}</span><button class="round" data-close aria-label="Schließen">${ic('x')}</button></div>
    <div class="bar" style="--c:var(--teal);margin-bottom:16px"><i style="width:${(i + 1) / n * 100}%"></i></div>
    ${s[5] ? SCENES[s[5]](s[6]) : ''}
    <div class="row" style="gap:12px;align-items:center;margin:12px 0 6px"><span class="stepico" style="--c:${s[1]};width:46px;height:46px;border-radius:15px">${ic(s[0])}</span><h2 class="sh" style="margin:0">${s[2]}</h2></div>
    <p style="font-size:17px;line-height:1.45;margin:0 0 12px">${s[3]}</p>${s[4]}
    <div class="row" style="gap:10px;margin-top:16px">${i > 0 ? `<button class="btn ghost" style="--c:var(--ind)" id="stPrev">${ic('chevron-left')}Zurück</button>` : ''}${i < n - 1 ? `<button class="btn" style="--c:var(--teal)" id="stNext">Weiter${ic('chevron-right')}</button>` : `<button class="btn" style="--c:var(--ind)" data-close>${ic('check')}Geschafft</button>`}</div>`, {lock: true});
  $('#stBack').onclick = () => i > 0 ? stepSheet(i - 1, pen) : guideSheet();
  const p = $('#stPrev'), nx = $('#stNext'), v = $('#stVial'), inj = $('#stInj');
  if (p) p.onclick = () => stepSheet(i - 1, pen);
  if (nx) nx.onclick = () => { stepSheet(i + 1, pen); $('#sbg .sheet')?.scrollTo(0, 0); };
  if (v) v.onclick = newVialSheet;
  if (inj) inj.onclick = () => { closeSheet(); U.tab = 'inj'; render(); injSheet(null); };
}

/* ---------- Kleine animierte Szenen für den Guide ---------- */
let scn = 0;
const sid = () => 'sc' + (++scn);
const GLASS = 'M14 14 V20 Q2 20 2 28 V70 Q2 76 9 76 H31 Q38 76 38 70 V28 Q38 20 26 20 V14 Z';
const bubble = (cx, y0, y1, r, dur, delay) => `<circle cx="${cx}" cy="${y0}" r="${r}" fill="#fff" opacity="0"><animate attributeName="cy" values="${y0};${y1}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.85;.7;0" keyTimes="0;.2;.8;1" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></circle>`;
/* Vial 40 × 76 in eigenen Koordinaten */
function miniVial({level = .6, col = '#9d5cf0', bubbles = true, cloudy = false, specks = false, powder = false, rise = null, label = '', inverted = false} = {}) {
  const id = sid(), top = 76 - 48 * level;
  if (inverted) return `<defs><clipPath id="${id}"><path d="${GLASS}"/></clipPath></defs><rect x="6" y="0" width="28" height="8" rx="3" fill="#6166f5"/><rect x="8" y="8" width="24" height="6" fill="#c9c9d4"/><path d="${GLASS}" fill="currentColor" fill-opacity=".06"/><g clip-path="url(#${id})"><rect x="0" y="12" width="40" height="${10 + 48 * level}" fill="${col}" opacity=".85"/></g><rect x="31" y="30" width="3" height="34" rx="1.5" fill="#fff" opacity=".5"/><path d="${GLASS}" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.6"/>`;
  const liquid = rise ? `<rect x="0" y="${76 - 48 * rise[0]}" width="40" height="${48 * rise[0]}" fill="${col}" opacity=".85"><animate attributeName="y" values="${76 - 48 * rise[0]};${76 - 48 * rise[1]};${76 - 48 * rise[1]}" keyTimes="0;.7;1" dur="${rise[2]}s" repeatCount="indefinite"/><animate attributeName="height" values="${48 * rise[0]};${48 * rise[1]};${48 * rise[1]}" keyTimes="0;.7;1" dur="${rise[2]}s" repeatCount="indefinite"/></rect>`
    : level > 0 ? `<rect x="0" y="${top}" width="40" height="${76 - top}" fill="${col}" opacity=".85"/><path d="M0 ${top} Q10 ${top - 2.5} 20 ${top} T40 ${top} V${top + 3} H0Z" fill="#fff" opacity=".35"><animateTransform attributeName="transform" type="translate" values="-6 0;6 0;-6 0" dur="2.6s" repeatCount="indefinite"/></path>` : '';
  return `<defs><clipPath id="${id}"><path d="${GLASS}"/></clipPath></defs>
    <rect x="6" y="0" width="28" height="8" rx="3" fill="#6166f5"/><rect x="8" y="8" width="24" height="6" fill="#c9c9d4"/>
    <path d="${GLASS}" fill="currentColor" fill-opacity=".06"/>
    <g clip-path="url(#${id})">
      ${powder ? `<path d="M4 76 Q8 64 20 63 Q32 64 36 76 Z" fill="#f4f1ea" stroke="#ddd6c8" stroke-width="1">${powder === 'fade' ? `<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.3;.75;1" dur="4s" repeatCount="indefinite"/>` : ''}</path>` : ''}
      ${liquid}
      ${cloudy ? `<rect x="0" y="${top}" width="40" height="${76 - top}" fill="#d9d4c7" opacity=".75"/>` : ''}
      ${specks ? [[12, 50], [26, 58], [18, 66], [30, 46], [9, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#555"/>`).join('') : ''}
      ${bubbles && level > .08 ? bubble(13, 72, top + 3, 1.6, 2.2, 0) + bubble(22, 73, top + 3, 2.1, 2.8, .7) + bubble(29, 72, top + 3, 1.4, 2.4, 1.4) : ''}
    </g>
    <rect x="6" y="30" width="3" height="34" rx="1.5" fill="#fff" opacity=".5"/>
    <path d="${GLASS}" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.6"/>
    ${label ? `<rect x="5" y="40" width="30" height="16" rx="3" fill="#fff" opacity=".9"/><text x="20" y="51" text-anchor="middle" font-size="8" font-weight="900" fill="#3a3d58">${label}</text>` : ''}`;
}
const bacBottle = () => miniVial({level: .8, col: '#bfe3ff', bubbles: false, label: 'BAC'});
/* Spritze waagerecht, Nadel links: Länge 120 */
function miniSyringe({fill = .3, anim = null, needle = 26, col = '#9d5cf0'} = {}) {
  const w = 86, f = 86 * fill;
  const liq = anim ? `<rect x="${needle + 4}" y="2" height="16" fill="${col}" opacity=".85" width="${86 * anim[0]}"><animate attributeName="width" values="${86 * anim[0]};${86 * anim[1]};${86 * anim[1]}" keyTimes="0;.6;1" dur="${anim[2]}s" repeatCount="indefinite"/></rect>` : `<rect x="${needle + 4}" y="2" width="${f}" height="16" fill="${col}" opacity=".85"/>`;
  const plX = anim ? `<animateTransform attributeName="transform" type="translate" values="${86 * anim[0]} 0;${86 * anim[1]} 0;${86 * anim[1]} 0" keyTimes="0;.6;1" dur="${anim[2]}s" repeatCount="indefinite"/>` : '';
  return `<rect x="0" y="9" width="${needle}" height="2" fill="#8a8a96"/><rect x="${needle}" y="5" width="5" height="10" rx="1" fill="#c9c9d4"/>
    <rect x="${needle + 4}" y="1" width="${w}" height="18" rx="3" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>${liq}
    ${[0, .25, .5, .75, 1].map(m => `<line x1="${needle + 4 + w * m}" x2="${needle + 4 + w * m}" y1="15" y2="19" stroke="currentColor" stroke-opacity=".45" stroke-width="1"/>`).join('')}
    <g transform="translate(${anim ? 0 : f} 0)">${plX}<rect x="${needle + 2}" y="2" width="5" height="16" rx="1" fill="#3a3d58"/><rect x="${needle + 7}" y="8" width="${w + 8}" height="4" fill="#3a3d58" opacity=".75"/><rect x="${needle + w + 14}" y="1" width="5" height="18" rx="2" fill="#3a3d58"/></g>`;
}
const scene = (inner, h = 150) => `<div class="scene"><svg viewBox="0 0 280 ${h}" style="width:100%;height:auto;display:block;color:var(--ink)" role="img" aria-hidden="true">${inner}</svg></div>`;
const swab = () => `<rect x="-14" y="-5" width="28" height="10" rx="4" fill="#fff" stroke="#bfe3ff" stroke-width="2"/><rect x="-6" y="-3" width="12" height="6" rx="2" fill="#6ec6ff" opacity=".6"/>`;
const sparkle = (x, y, d) => `<path d="M${x} ${y - 6}L${x + 1.5} ${y - 1.5}L${x + 6} ${y}L${x + 1.5} ${y + 1.5}L${x} ${y + 6}L${x - 1.5} ${y + 1.5}L${x - 6} ${y}L${x - 1.5} ${y - 1.5}Z" fill="#f6ad1f" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.6s" begin="${d}s" repeatCount="indefinite"/></path>`;

const SCENES = {
  prep: () => scene(`
    <g transform="translate(26 40)"><g class="pop" style="animation-delay:0s">${miniVial({level: 0, powder: true, bubbles: false})}</g></g>
    <g transform="translate(78 40)"><g class="pop" style="animation-delay:.25s">${bacBottle()}</g></g>
    <g transform="translate(132 52) scale(.95)"><g class="pop" style="animation-delay:.5s">${miniSyringe({fill: 0})}</g></g>
    <g transform="translate(150 104)"><g class="pop" style="animation-delay:.75s">${swab()}</g></g><g transform="translate(188 104)"><g class="pop" style="animation-delay:.85s">${swab()}</g></g>
    <g transform="translate(222 82)"><g class="pop" style="animation-delay:1s"><rect x="0" y="6" width="40" height="34" rx="5" fill="#f6ad1f"/><rect x="-2" y="0" width="44" height="9" rx="3" fill="#e2a400"/><path d="M13 30 l7 -8 l7 8 m-7 -8 v14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>
    <text x="140" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="currentColor" opacity=".6">Alles bereitlegen</text>`),
  swab: () => scene(`
    <g transform="translate(112 18) scale(1.4)">${miniVial({level: 0, powder: true, bubbles: false})}</g>
    <g><animateTransform attributeName="transform" type="translate" values="124 22;156 22;124 22" dur="1.1s" repeatCount="indefinite"/>${swab()}</g>
    ${sparkle(110, 28, 0)}${sparkle(178, 30, .6)}${sparkle(146, 18, 1.1)}
    <text x="140" y="146" text-anchor="middle" font-size="11" font-weight="900" fill="currentColor" opacity=".6">Stopfen abwischen, trocknen lassen</text>`),
  drawBac: () => scene(`
    <g transform="translate(120 6) rotate(180 20 38)">${miniVial({level: .7, col: '#9fd3ff', inverted: true})}</g>
    <g transform="translate(150 76) rotate(90)">${miniSyringe({anim: [0, .55, 3.2], needle: 22, col: '#9fd3ff'})}</g>
    <text x="40" y="70" font-size="11" font-weight="900" fill="currentColor" opacity=".6">Flasche</text><text x="40" y="84" font-size="11" font-weight="900" fill="currentColor" opacity=".6">umdrehen,</text><text x="40" y="98" font-size="11" font-weight="900" fill="currentColor" opacity=".6">aufziehen</text>`, 210),
  mix: () => scene(`
    <g transform="translate(112 50) scale(1.45)">${miniVial({powder: 'fade', bubbles: false, rise: [0, .55, 4], col: '#9d5cf0'})}</g>
    <g transform="translate(136 56) rotate(-50)"><g transform="translate(0 -10)">${miniSyringe({anim: [.5, 0, 4], needle: 26, col: '#9fd3ff'})}</g></g>
    <path d="M128 84 Q118 110 122 156" stroke="#bfe3ff" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="6 8"><animate attributeName="stroke-dashoffset" values="28;0" dur=".7s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.55;.65;1" dur="4s" repeatCount="indefinite"/></path>
    <text x="210" y="96" font-size="11" font-weight="900" fill="currentColor" opacity=".6">an der</text><text x="210" y="110" font-size="11" font-weight="900" fill="currentColor" opacity=".6">Glaswand</text>`, 170),
  swirl: () => scene(`
    <g transform="translate(140 108)"><g class="rock"><g transform="translate(-30 -100) scale(1.5)">${miniVial({level: .55})}</g></g></g>
    <path d="M70 120 A70 26 0 0 0 210 120" fill="none" stroke="var(--vio)" stroke-width="3" stroke-dasharray="4 6" opacity=".5"/>
    <text x="40" y="40" font-size="11" font-weight="900" fill="var(--teal)">sanft</text><text x="40" y="54" font-size="11" font-weight="900" fill="var(--teal)">schwenken</text>
    <text x="205" y="40" font-size="11" font-weight="900" fill="var(--pro)">nicht</text><text x="205" y="54" font-size="11" font-weight="900" fill="var(--pro)">schütteln</text>`, 160),
  app: () => scene(`
    <rect x="100" y="12" width="80" height="128" rx="14" fill="var(--card)" stroke="currentColor" stroke-opacity=".3" stroke-width="2"/>
    <g transform="translate(120 34)">${miniVial({level: .55})}</g>
    <rect x="114" y="118" width="52" height="10" rx="5" fill="var(--teal)" opacity=".9"/>
    <g class="pop" style="animation-delay:.6s"><circle cx="176" cy="26" r="15" fill="var(--teal)"/><path d="M169 26 l5 5 l9 -10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g transform="translate(36 50)"><rect width="44" height="40" rx="6" fill="var(--soft)" stroke="currentColor" stroke-opacity=".3"/><rect width="44" height="11" rx="5" fill="var(--pro)"/><text x="22" y="32" text-anchor="middle" font-size="13" font-weight="900" fill="currentColor">16</text></g>`),
  dose: units => scene(`
    <g transform="translate(120 6) rotate(180 20 38)">${miniVial({level: .55, inverted: true})}</g>
    <g transform="translate(150 76) rotate(90)">${miniSyringe({anim: [0, Math.min(Math.max((units || 20) / 100, .08), 1), 3.6], needle: 22})}</g>
    <g class="pop" style="animation-delay:2.2s"><rect x="186" y="130" width="64" height="26" rx="13" fill="var(--ind)"/><text x="218" y="147" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">${fmt(units || 20, 0)} E</text></g>
    <text x="30" y="150" font-size="11" font-weight="900" fill="currentColor" opacity=".6">Luftblasen</text><text x="30" y="164" font-size="11" font-weight="900" fill="currentColor" opacity=".6">wegklopfen</text>`, 210),
  sites: () => scene(`
    <g transform="translate(140 8)" fill="currentColor" fill-opacity=".1" stroke="currentColor" stroke-opacity=".3" stroke-width="2">
      <circle cx="0" cy="14" r="12"/><path d="M-22 30 Q0 24 22 30 L26 82 Q0 90 -26 82 Z"/><path d="M-22 32 L-36 76 L-30 78 L-18 44"/><path d="M22 32 L36 76 L30 78 L18 44"/><path d="M-24 82 L-20 134 L-6 134 L-2 88"/><path d="M24 82 L20 134 L6 134 L2 88"/></g>
    ${[[128, 66], [152, 66], [127, 106], [153, 106], [107, 58], [173, 58]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" fill="var(--teal)"><animate attributeName="r" values="4;8;4" dur="1.8s" begin="${i * .3}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;.4;1" dur="1.8s" begin="${i * .3}s" repeatCount="indefinite"/></circle>`).join('')}
    <circle cx="140" cy="68" r="3" fill="var(--pro)"/><circle cx="140" cy="68" r="9" fill="none" stroke="var(--pro)" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="20" y="66" font-size="11" font-weight="900" fill="var(--teal)">Bauch</text><text x="20" y="106" font-size="11" font-weight="900" fill="var(--teal)">Oberschenkel</text><text x="196" y="56" font-size="11" font-weight="900" fill="var(--teal)">Oberarm</text><text x="196" y="70" font-size="10" font-weight="800" fill="currentColor" opacity=".55">hinten</text>`),
  pinch: () => scene(`
    <rect x="0" y="62" width="280" height="9" fill="#f2b8a0"/><rect x="0" y="71" width="280" height="44" fill="#f9dc8c"/><rect x="0" y="115" width="280" height="35" fill="#e58a8a"/>
    <path d="M100 62 Q140 22 180 62 Z" fill="#f9dc8c"/><path d="M100 62 Q140 22 180 62" fill="none" stroke="#f2b8a0" stroke-width="9"/>
    <g><animateTransform attributeName="transform" type="translate" values="-14 0;0 0;0 0" keyTimes="0;.35;1" dur="4s" repeatCount="indefinite"/><rect x="62" y="30" width="40" height="22" rx="11" fill="#e8b49a" stroke="#c98d73" stroke-width="2"/></g>
    <g><animateTransform attributeName="transform" type="translate" values="14 0;0 0;0 0" keyTimes="0;.35;1" dur="4s" repeatCount="indefinite"/><rect x="178" y="30" width="40" height="22" rx="11" fill="#e8b49a" stroke="#c98d73" stroke-width="2"/></g>
    <g transform="translate(140 52) rotate(-135)"><g><animateTransform attributeName="transform" type="translate" values="-70 0;-70 0;-6 0;-6 0" keyTimes="0;.4;.65;1" dur="4s" repeatCount="indefinite"/><g transform="translate(0 -10)">${miniSyringe({fill: .25, needle: 30})}</g></g></g>
    <text x="8" y="92" font-size="11" font-weight="900" fill="#8a6a10">Fett</text><text x="8" y="136" font-size="11" font-weight="900" fill="#fff">Muskel</text>
    <text x="196" y="22" font-size="11" font-weight="900" fill="currentColor" opacity=".65">etwa 45°</text>`),
  inject: () => scene(`
    <rect x="0" y="40" width="280" height="9" fill="#f2b8a0"/><rect x="0" y="49" width="280" height="62" fill="#f9dc8c"/><rect x="0" y="111" width="280" height="39" fill="#e58a8a"/>
    <circle cx="146" cy="78" r="2" fill="#9d5cf0" opacity=".8"><animate attributeName="r" values="2;13;13;2" keyTimes="0;.55;.9;1" dur="5s" repeatCount="indefinite"/></circle>
    <g transform="translate(146 78) rotate(-135)"><g transform="translate(-4 -10)">${miniSyringe({anim: [.5, 0, 5], needle: 30})}</g></g>
    <g transform="translate(236 30)"><circle r="20" fill="var(--card)" stroke="var(--line)" stroke-width="4"/><circle r="20" fill="none" stroke="var(--ora)" stroke-width="4" stroke-dasharray="125.7" transform="rotate(-90)"><animate attributeName="stroke-dashoffset" values="125.7;0" dur="5s" repeatCount="indefinite"/></circle><text y="5" text-anchor="middle" font-size="12" font-weight="900" fill="currentColor">10 s</text></g>
    <text x="10" y="26" font-size="11" font-weight="900" fill="currentColor" opacity=".65">langsam drücken, kurz warten</text>`),
  done: () => scene(`
    <g transform="translate(60 74)"><rect x="0" y="10" width="54" height="56" rx="6" fill="#f6ad1f"/><rect x="-3" y="2" width="60" height="11" rx="3" fill="#e2a400"/><path d="M18 40 l9 -10 l9 10 m-9 -10 v20" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>
    <g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 52;0 52" keyTimes="0;.25;.6;1" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;1;1;0;0" keyTimes="0;.25;.55;.62;1" dur="3s" repeatCount="indefinite"/><g transform="translate(93 82) rotate(-90) scale(.6)">${miniSyringe({fill: 0, needle: 22})}</g></g>
    <g transform="translate(160 24)"><rect width="78" height="116" rx="8" fill="var(--card)" stroke="currentColor" stroke-opacity=".3" stroke-width="2"/><line x1="0" x2="78" y1="40" y2="40" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/><rect x="66" y="12" width="4" height="18" rx="2" fill="currentColor" opacity=".3"/><rect x="66" y="50" width="4" height="26" rx="2" fill="currentColor" opacity=".3"/>
      <g transform="translate(24 54) scale(.7)">${miniVial({level: .45})}</g><text x="39" y="30" text-anchor="middle" font-size="10" font-weight="900" fill="var(--fat)">2 bis 8 °C</text></g>
    <g class="pop" style="animation-delay:.8s"><circle cx="246" cy="26" r="16" fill="var(--teal)"/><path d="M238 26 l6 6 l10 -11" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`),
  clear: () => scene(`
    ${[['Klar', 'var(--teal)', {level: .6, col: '#cfd8ff', bubbles: false}], ['Kurz Bläschen', 'var(--carb)', {level: .6, col: '#cfd8ff'}], ['Trüb, Flocken', 'var(--pro)', {level: .6, col: '#cfd8ff', bubbles: false, cloudy: true, specks: true}]].map(([l, c, o], i) => `<g transform="translate(${34 + i * 82} 18)">${miniVial(o)}</g><text x="${54 + i * 82}" y="118" text-anchor="middle" font-size="11" font-weight="900" fill="${c}">${l}</text><g transform="translate(${54 + i * 82} 136)"><circle r="9" fill="${c}"/>${i === 2 ? '<path d="M-4 -4 l8 8 m0 -8 l-8 8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' : '<path d="M-4 0 l3 3 l5 -6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>'}</g>`).join('')}`, 150),
  fridge: () => scene(`
    <g transform="translate(46 14)"><rect width="84" height="124" rx="10" fill="var(--card)" stroke="currentColor" stroke-opacity=".3" stroke-width="2"/><line x1="0" x2="84" y1="42" y2="42" stroke="currentColor" stroke-opacity=".25" stroke-width="2"/><g transform="translate(24 56) scale(.8)">${miniVial({level: .5})}</g><text x="42" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="var(--fat)">2 bis 8 °C</text></g>
    <g transform="translate(186 40)"><g stroke="var(--fat)" stroke-width="3" stroke-linecap="round"><line x1="0" y1="-24" x2="0" y2="24"/><line x1="-21" y1="-12" x2="21" y2="12"/><line x1="-21" y1="12" x2="21" y2="-12"/></g><circle r="30" fill="none" stroke="var(--pro)" stroke-width="4"/><line x1="-21" y1="21" x2="21" y2="-21" stroke="var(--pro)" stroke-width="4"/></g>
    <text x="186" y="94" text-anchor="middle" font-size="11" font-weight="900" fill="var(--pro)">gemischt nicht</text><text x="186" y="108" text-anchor="middle" font-size="11" font-weight="900" fill="var(--pro)">einfrieren</text>`),
  units: () => scene(`
    <g transform="translate(70 40) scale(1.4)">${miniSyringe({anim: [0, .2, 3], needle: 20})}</g>
    <g class="pop" style="animation-delay:1.6s"><rect x="78" y="88" width="124" height="28" rx="14" fill="var(--vio)"/><text x="140" y="107" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">20 E = 0,2 ml</text></g>
    <text x="140" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="currentColor" opacity=".6">bei 5 mg/ml sind das 1 mg</text>`)
};

/* ---------- Erster Start: neu oder erfahren, kurze Tour ---------- */
function afterWelcome() {
  if (HC.supported() && HC.status().available) confirmSheet(`Mit ${HCN} verbinden? Dann landen Messungen deiner Waage automatisch hier, und Gewicht, Essen und Training gehen nach ${HCN}.`, 'Verbinden', () => AndroidApp.healthRequest(), 'var(--teal)');
}
function welcomeChoice() {
  sheet(`<div style="display:flex;justify-content:center;margin-top:4px">${logoSVG(72)}</div>
    <h2 class="sh" style="text-align:center;margin:10px 0 4px">Wie gut kennst du dich aus?</h2>
    <p class="small mute" style="text-align:center;margin:0 0 14px">Damit die App dich passend abholt. Den Guide findest du später jederzeit oben auf der Startseite.</p>
    <button class="choice" id="wcNew" style="--c:var(--teal)"><span class="stepico" style="--c:var(--teal);width:52px;height:52px">${ic('sprout')}</span><div><b>Ich bin neu</b><span>Ich habe noch keine Ahnung. Zeig mir die App und erklär mir alles Schritt für Schritt.</span></div></button>
    <button class="choice" id="wcPro" style="--c:var(--ind)"><span class="stepico" style="--c:var(--ind);width:52px;height:52px">${ic('rocket')}</span><div><b>Ich weiß, was ich mache</b><span>Direkt los. Eine kurze Tour durch die App gibt es auf Wunsch.</span></div></button>`, {lock: true});
  $('#wcNew').onclick = () => { D.settings.level = 'new'; save(); tourSheet(0, () => { guideSheet(); }); };
  $('#wcPro').onclick = () => { D.settings.level = 'pro'; save(); sheet(`<h2 class="sh" style="text-align:center">Kurze Tour?</h2><p class="mute" style="text-align:center">In 6 Karten siehst du, wo was ist.</p><button class="btn" style="--c:var(--ind)" id="wcTour">${ic('play')}Tour ansehen</button><button class="btn ghost" style="margin-top:10px" id="wcSkip">Nein danke, los geht's</button>`, {lock: true}); $('#wcTour').onclick = () => tourSheet(0, afterWelcome); $('#wcSkip').onclick = () => { closeSheet(); afterWelcome(); }; };
}
const TOUR = [
  ['home', 'var(--ind)', 'Übersicht', 'Deine Tagesziele, nächste Spritze, Essen, Gewicht und Training auf einen Blick. Oben findest du den Anfänger-Guide und den Kalender.', () => `<div style="display:flex;justify-content:center;gap:14px;align-items:center">${logoSVG(70)}<span class="streak" style="font-size:22px">${ic('flame')}7</span></div>`],
  ['syringe', 'var(--ind)', 'Injektion', 'Spritze eintragen, Spritzstelle wählen, und die App zeigt, wann die nächste dran ist. Dazu Vial oder Pen mit Restmenge und der Reta-Rechner für die Einheiten.', () => `<div style="display:flex;justify-content:center;gap:24px;color:var(--ink)">${vialSVG(.7, 40)}${penSVG(.55, 40)}</div>`],
  ['utensils', 'var(--ora)', 'Ernährung', 'Essen per Foto, Barcode, Chat oder einfach die Antwort einer KI einfügen. Kalorien und Eiweiß siehst du sofort, Sportkalorien kommen aufs Ziel drauf.', () => `<div class="tourtiles">${[['camera', 'var(--ora)', 'Foto'], ['scan-barcode', 'var(--ind)', 'Scan'], ['message-circle', 'var(--vio)', 'Chat'], ['clipboard-paste', 'var(--pro)', 'KI-Antwort']].map(x => `<span style="--c:${x[1]}">${ic(x[0])}<b>${x[2]}</b></span>`).join('')}</div>`],
  ['dumbbell', 'var(--vio)', 'Training', 'Wähle Muskelgruppen und Zeit, die App baut dir ein Training mit Übungen, Sätzen, Wiederholungen und Startgewichten. Dazu GPS-Laufen und andere Sportarten.', () => `<div style="display:flex;justify-content:center">${muscleFig(['ruecken', 'bizeps'], 110)}</div>`],
  ['scale', 'var(--teal)', 'Körper', 'Gewicht, Körperfett, Muskeln, Umfänge und Fortschrittsfotos. Die App warnt dich, wenn du zu schnell abnimmst oder Muskeln verlierst.', () => `<div style="color:var(--ink);max-width:260px;margin:0 auto">${lineChart([[0, 92], [1, 91.2], [2, 90.1], [3, 89.6], [4, 88.4], [5, 87.9]], '#16a896', {h: 90, dots: true})}</div>`],
  ['heart-handshake', 'var(--pro)', 'Check-in und Flamme', 'Einmal am Tag fragt die App kurz, wie es dir geht. Jeder Tag mit einem Eintrag lässt deine Flamme wachsen. Im Kalender siehst du später alles wieder.', () => `<div class="bigflame up" style="width:90px;height:90px">${ic('flame')}</div>`]
];
function tourSheet(i, done) {
  const t = TOUR[i], n = TOUR.length;
  sheet(`<div class="row between" style="margin-bottom:6px"><span class="small mute" style="font-weight:900">Tour ${i + 1} von ${n}</span><button class="chip preset" style="--c:var(--mute)" id="tSkip">Überspringen</button></div>
    <div class="tourdots">${TOUR.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
    <div class="scene" style="padding:18px 10px;min-height:130px;display:grid;place-items:center">${t[4]()}</div>
    <div class="row" style="gap:12px;align-items:center;margin:14px 0 6px"><span class="stepico" style="--c:${t[1]};width:46px;height:46px;border-radius:15px">${ic(t[0])}</span><h2 class="sh" style="margin:0">${t[2]}</h2></div>
    <p style="font-size:17px;line-height:1.45;margin:0">${t[3]}</p>
    <div class="row" style="gap:10px;margin-top:18px">${i > 0 ? `<button class="btn ghost" style="--c:var(--ind)" id="tPrev">${ic('chevron-left')}Zurück</button>` : ''}<button class="btn" style="--c:var(--teal)" id="tNext">${i < n - 1 ? `Weiter${ic('chevron-right')}` : `${ic('check')}Los geht's`}</button></div>`, {lock: true});
  const end = () => { closeSheet(); if (done) done(); };
  $('#tSkip').onclick = end;
  const p = $('#tPrev'); if (p) p.onclick = () => tourSheet(i - 1, done);
  $('#tNext').onclick = () => i < n - 1 ? tourSheet(i + 1, done) : end();
}

/* ---------- Pen abfüllen ---------- */
/* Pen senkrecht, Nadel oben: lokale Größe 26 × 150 */
function penShape({level = .7, col = '#9d5cf0', dial = null, cart = true, needle = false} = {}) {
  const id = sid(), top = 12, bottom = 68, ly = bottom - (bottom - top) * level;
  return `<defs><clipPath id="${id}"><rect x="5" y="${top}" width="16" height="${bottom - top}" rx="3"/></clipPath></defs>
    ${needle ? `<rect x="12" y="-14" width="2" height="16" fill="#8a8a96"/><rect x="8" y="0" width="10" height="7" rx="2" fill="#c9c9d4"/>` : `<rect x="9" y="2" width="8" height="6" rx="2" fill="#c9c9d4"/>`}
    <rect x="3" y="8" width="20" height="64" rx="5" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>
    ${cart ? `<g clip-path="url(#${id})"><rect x="5" y="${ly}" width="16" height="${bottom - ly}" fill="${col}" opacity=".85"/>${level > .1 ? bubble(10, bottom - 2, ly + 3, 1.3, 2.2, 0) + bubble(16, bottom - 2, ly + 3, 1, 2.7, .9) : ''}<rect x="5" y="${bottom - 5}" width="16" height="5" fill="#3a3d58"/></g>` : ''}
    <rect x="0" y="70" width="26" height="62" rx="6" fill="#6166f5"/><rect x="5" y="84" width="16" height="13" rx="3" fill="#fff" opacity=".93"/>
    ${dial != null ? `<text x="13" y="94" text-anchor="middle" font-size="8.5" font-weight="900" fill="#3a3d58">${dial}</text>` : ''}
    <rect x="2" y="130" width="22" height="18" rx="4" fill="#c9c9d4"/>${[6, 10, 14, 18].map(x => `<rect x="${x}" y="133" width="1.6" height="12" rx=".8" fill="#000" opacity=".2"/>`).join('')}`;
}
const cartridge = (level, rise) => { const id = sid(); return `<defs><clipPath id="${id}"><rect x="0" y="8" width="20" height="62" rx="4"/></clipPath></defs><rect x="4" y="0" width="12" height="9" rx="2" fill="#c9c9d4"/><rect x="0" y="8" width="20" height="62" rx="4" fill="currentColor" fill-opacity=".06" stroke="currentColor" stroke-opacity=".4" stroke-width="1.5"/>
  <g clip-path="url(#${id})">${rise ? `<rect x="0" width="20" fill="#9d5cf0" opacity=".85" y="${64 - 54 * rise[0]}" height="${54 * rise[0]}"><animate attributeName="y" values="${64 - 54 * rise[0]};${64 - 54 * rise[1]};${64 - 54 * rise[1]}" keyTimes="0;.65;1" dur="${rise[2]}s" repeatCount="indefinite"/><animate attributeName="height" values="${54 * rise[0]};${54 * rise[1]};${54 * rise[1]}" keyTimes="0;.65;1" dur="${rise[2]}s" repeatCount="indefinite"/></rect>` : `<rect x="0" y="${64 - 54 * level}" width="20" height="${54 * level}" fill="#9d5cf0" opacity=".85"/>`}<rect x="0" y="64" width="20" height="6" fill="#3a3d58"/></g>`; };
Object.assign(SCENES, {
  penWhy: () => scene(`
    <g transform="translate(70 8)">${penShape({level: .75, dial: 0})}</g>
    <g transform="translate(150 46)"><rect x="0" y="12" width="90" height="64" rx="10" fill="#f6ad1f"/><rect x="30" y="0" width="30" height="16" rx="5" fill="none" stroke="#e2a400" stroke-width="5"/><rect x="0" y="36" width="90" height="6" fill="#e2a400"/><g class="pop" style="animation-delay:.4s"><circle cx="84" cy="14" r="13" fill="var(--teal)"/><path d="M78 14 l4 4 l8 -9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>
    <text x="196" y="138" text-anchor="middle" font-size="11" font-weight="900" fill="currentColor" opacity=".65">praktisch unterwegs</text>`),
  cartFill: () => scene(`
    <g transform="translate(40 50) scale(1.2)">${miniVial({level: .65})}</g>
    <g transform="translate(170 92)">${cartridge(0, [.05, .85, 4])}</g>
    <g transform="translate(180 96) rotate(-90) scale(.75)"><g transform="translate(0 -10)">${miniSyringe({anim: [.6, 0, 4], needle: 22})}</g></g>
    <path d="M92 70 Q120 18 160 30" fill="none" stroke="var(--vio)" stroke-width="2.5" stroke-dasharray="4 6" opacity=".6"><animate attributeName="stroke-dashoffset" values="20;0" dur="1s" repeatCount="indefinite"/></path>
    <text x="40" y="160" font-size="11" font-weight="900" fill="currentColor" opacity=".65">aus dem Vial</text><text x="180" y="178" text-anchor="middle" font-size="11" font-weight="900" fill="currentColor" opacity=".65">in die Kartusche</text>`, 184),
  penLoad: () => scene(`
    <g transform="translate(127 10)"><g><animateTransform attributeName="transform" type="translate" values="0 -40;0 -40;0 0;0 0" keyTimes="0;.15;.55;1" dur="3s" repeatCount="indefinite"/><g transform="translate(3 4)">${cartridge(.8)}</g></g></g>
    <g transform="translate(124 0)">${penShape({cart: false, dial: 0})}</g>
    <text x="40" y="60" font-size="11" font-weight="900" fill="currentColor" opacity=".65">Kartusche</text><text x="40" y="74" font-size="11" font-weight="900" fill="currentColor" opacity=".65">einsetzen,</text><text x="40" y="88" font-size="11" font-weight="900" fill="currentColor" opacity=".65">Pen zudrehen</text>`, 160),
  penPrime: () => scene(`
    <g transform="translate(127 26)">${penShape({level: .75, dial: 2, needle: true})}</g>
    ${[0, .5, 1].map(dl => `<circle cx="140" cy="10" r="2.5" fill="#9d5cf0"><animate attributeName="cy" values="12;-4" dur="1.5s" begin="${dl}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.5s" begin="${dl}s" repeatCount="indefinite"/></circle>`).join('')}
    <text x="30" y="70" font-size="11" font-weight="900" fill="currentColor" opacity=".65">Nadel nach oben,</text><text x="30" y="84" font-size="11" font-weight="900" fill="currentColor" opacity=".65">2 Einheiten</text><text x="30" y="98" font-size="11" font-weight="900" fill="currentColor" opacity=".65">abgeben, bis ein</text><text x="30" y="112" font-size="11" font-weight="900" fill="currentColor" opacity=".65">Tropfen kommt</text>`, 180),
  penDial: units => scene(`
    <g transform="translate(127 10)">${penShape({level: .7, needle: true})}</g>
    ${[0, Math.round((units || 20) / 3), Math.round((units || 20) * 2 / 3), Math.round(units || 20)].map((v, i) => `<text x="140" y="104" text-anchor="middle" font-size="8.5" font-weight="900" fill="#3a3d58" opacity="0">${v}<animate attributeName="opacity" values="${[0, 1, 2, 3].map(k => k === i ? 1 : 0).join(';')}" keyTimes="0;.25;.5;.75" calcMode="discrete" dur="3s" repeatCount="indefinite"/></text>`).join('')}
    <g class="pop" style="animation-delay:1.5s"><rect x="186" y="80" width="70" height="26" rx="13" fill="var(--ind)"/><text x="221" y="97" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">${fmt(units || 20, 0)} E</text></g>
    <text x="30" y="86" font-size="11" font-weight="900" fill="currentColor" opacity=".65">Dosis</text><text x="30" y="100" font-size="11" font-weight="900" fill="currentColor" opacity=".65">einstellen</text>`, 180)
});
function penStepData() {
  const v = activeVial(), dose = D.inj.length ? D.inj[D.inj.length - 1].mg : D.calc.dose, k = v ? conc(v) : 0, units = k && dose ? dose / k * 100 : null;
  return [
    ['pen-line', 'var(--ind)', 'Warum ein Pen?', 'Ein Pen ist im Alltag einfacher: Dosis per Klick einstellen statt Spritze aufziehen, nur die kleine Nadel wechseln, und er passt in jede Tasche. <b>Ideal zum Reisen</b>, gekühlt in einer kleinen Kühltasche.', gBox('Du brauchst einen wiederbefüllbaren Pen, passende leere Kartuschen (meist 3 ml) und Pen-Nadeln.', 'var(--ind)', 'package-check'), 'penWhy'],
    ['spray-can', 'var(--teal)', 'Sauber arbeiten', 'Hände waschen. Stopfen vom Vial und von der leeren Kartusche mit Alkohol abwischen und trocknen lassen.', '', 'swab'],
    ['syringe', 'var(--vio)', 'Lösung umfüllen', 'Mit einer neuen Spritze die gemischte Lösung aus dem Vial aufziehen. Dann durch den Stopfen der Kartusche stechen und <b>langsam</b> hineindrücken. Nicht überfüllen, oben etwas Luft lassen.', gBox('Gleiche Konzentration wie im Vial: Die mg pro Einheit bleiben gleich. Trag den Pen in der App mit seiner Füllmenge ein.', 'var(--teal)', 'calculator'), 'cartFill'],
    ['rotate-cw', 'var(--ind)', 'Kartusche einsetzen', 'Kartusche in den Pen setzen und das Gehäuse zudrehen, bis es fest sitzt. Datum notieren, ab in den Kühlschrank.', '', 'penLoad'],
    ['droplet', 'var(--vio)', 'Nadel und Probeschuss', 'Neue Pen-Nadel aufschrauben. Pen mit der Nadel nach oben halten, 2 Einheiten einstellen und abgeben, bis ein Tropfen an der Spitze erscheint. So ist keine Luft mehr in der Nadel.', gBox('Vor jeder Injektion wiederholen. Die 2 Einheiten zählen nicht zur Dosis.', 'var(--ora)', 'info'), 'penPrime'],
    ['circle-dot', 'var(--ind)', 'Dosis einstellen', 'Am Drehknopf die Einheiten einstellen. Jeder Klick ist meist 1 Einheit.', units != null ? gBox(`Mit deinem ${contName(v)} und deiner letzten Dosis (${fmt(dose, 2)} mg) sind das <b>${fmt(units, 1)} Einheiten</b>.`, 'var(--ind)', 'calculator') : gBox('Wie viele Einheiten es sind, zeigt der Reta-Rechner.', 'var(--ind)', 'calculator'), 'penDial', units],
    ['syringe', 'var(--teal)', 'Spritzen', 'Hautfalte nehmen, Pen-Nadel senkrecht einstechen, Knopf ganz drücken und <b>10 Sekunden</b> gedrückt halten. Dann herausziehen, Nadel abschrauben und entsorgen.', '', 'inject']
  ];
}
