const fs = require('fs'), acorn = require('acorn'), walk = require('acorn-walk'), {texts} = require('./seg');
const src = fs.readFileSync(process.argv[2], 'utf8');
const ast = acorn.parse(src, {ecmaVersion: 2022, sourceType: 'script', allowReturnOutsideFunction: true});
const out = new Set();
walk.full(ast, n => {
  if (n.type === 'Literal' && typeof n.value === 'string') texts(n.value).forEach(t => out.add(t));
  if (n.type === 'TemplateLiteral') n.quasis.forEach(q => texts(q.value.cooked).forEach(t => out.add(t)));
});
fs.writeFileSync(process.argv[3], JSON.stringify([...out], null, 0));
console.log(out.size, [...out].reduce((a, s) => a + s.length, 0));
