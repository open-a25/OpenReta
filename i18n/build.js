/* node build.js <app.js> <lang> <dict.json> <out.js> [fallbackDict.json]  (fallback wird für den Arztbericht genutzt) */
const fs = require('fs'), acorn = require('acorn'), walk = require('acorn-walk'), {translate} = require('./seg');
const [, , inFile, lang, dictFile, outFile, fbFile] = process.argv;
const src = fs.readFileSync(inFile, 'utf8'), dict = JSON.parse(fs.readFileSync(dictFile, 'utf8')), fb = fbFile ? JSON.parse(fs.readFileSync(fbFile, 'utf8')) : null;
const ast = acorn.parse(src, {ecmaVersion: 2022, sourceType: 'script', allowReturnOutsideFunction: true});
const edits = [];
const fbRanges = [];
walk.full(ast, n => { if (fb && n.type === 'FunctionDeclaration' && n.id && n.id.name === 'buildReport') fbRanges.push([n.start, n.end]); });
const dictFor = pos => fbRanges.some(([a, b]) => pos >= a && pos < b) ? fb : dict;
walk.full(ast, n => {
  if (n.type === 'Literal' && typeof n.value === 'string') {
    const t = translate(n.value, dictFor(n.start)); if (t != null) edits.push([n.start, n.end, JSON.stringify(t)]);
  }
  if (n.type === 'TemplateElement') {
    const t = translate(n.value.cooked, dictFor(n.start));
    if (t != null) edits.push([n.start, n.end, t.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')]);
  }
});
edits.sort((a, b) => b[0] - a[0]);
let out = src;
for (const [a, b, t] of edits) out = out.slice(0, a) + t + out.slice(b);
out = out.split("'__LANG__'").join(`'${lang}'`);
fs.writeFileSync(outFile, out);
console.log(lang, 'edits', edits.length);
