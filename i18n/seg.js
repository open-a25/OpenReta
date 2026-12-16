/* Zerlegt einen String in Tag-Teile und Text-Teile. Text-Teile werden übersetzt, Tags bleiben, außer Attributen für Bedienhilfen. */
const ATTR = /\b(aria-label|placeholder|title|alt)="([^"$]*)"/g;
function parts(s) {
  const out = [], re = /<[^>]*>/g; let last = 0, m;
  const pushText = t => {
    // angefangener Tag am Anfang (Rest eines Tags aus dem vorigen Template-Teil)
    const gt = t.indexOf('>'), lt = t.indexOf('<');
    if (gt >= 0 && (lt < 0 || gt < lt)) { out.push({tag: true, v: t.slice(0, gt + 1)}); t = t.slice(gt + 1); }
    const lt2 = t.lastIndexOf('<');
    if (lt2 >= 0 && t.indexOf('>', lt2) < 0) { out.push({tag: false, v: t.slice(0, lt2)}); out.push({tag: true, v: t.slice(lt2)}); return; }
    out.push({tag: false, v: t});
  };
  while ((m = re.exec(s))) { if (m.index > last) pushText(s.slice(last, m.index)); out.push({tag: true, v: m[0]}); last = m.index + m[0].length; }
  if (last < s.length) pushText(s.slice(last));
  return out;
}
const norm = t => t.replace(/\s+/g, ' ').trim();
function looksText(t) {
  if (t.length < 2 || !/[A-Za-zÄÖÜäöüß]{2}/.test(t)) return false;
  if (/^[a-z0-9_\-:.#\[\]=()'" ,>*+~^$|\/]+$/.test(t)) return false;
  if (/^(var\(|#[0-9a-f]{3,8}\b|rgba?\(|https?:|M[\d.-]|translate|rotate|scale|data:|0 0 )/i.test(t)) return false;
  if (/[{};]/.test(t) && /[a-z-]+\s*:\s*[^ ]/.test(t) && !/[äöüß]/.test(t)) return false;
  if (/^[A-Z_]+$/.test(t) || /^[a-z]+[A-Z][A-Za-z]*$/.test(t)) return false;
  if (/^(sk-ant-|claude-|application\/|image\/|text\/)/.test(t)) return false;
  return true;
}
function texts(s) { const r = []; for (const p of parts(s)) { if (p.tag) { for (const m of p.v.matchAll(ATTR)) if (looksText(norm(m[2]))) r.push(norm(m[2])); } else { const t = norm(p.v); if (looksText(t)) r.push(t); } } return r; }
function translate(s, dict) {
  let changed = false;
  const res = parts(s).map(p => {
    if (p.tag) return p.v.replace(ATTR, (all, a, v) => { const k = norm(v); if (dict[k] != null) { changed = true; return `${a}="${dict[k].replace(/"/g, '&quot;')}"`; } return all; });
    const k = norm(p.v); if (!k || dict[k] == null) return p.v;
    changed = true; const lead = p.v.match(/^\s*/)[0], trail = p.v.match(/\s*$/)[0];
    return lead + dict[k] + trail;
  }).join('');
  return changed ? res : null;
}
module.exports = {parts, texts, translate, looksText, norm};
