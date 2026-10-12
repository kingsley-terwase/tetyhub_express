// Static ESM export resolution: finds re-export cycles and unresolved names exactly like a bundler would.
const ts = require('typescript');
const fs = require('fs'), path = require('path');
const SRC = path.join(process.cwd(), 'src'); const info = new Map();
const resolve = (spec, from) => { let b; if (spec.startsWith('@/')) b = path.join(SRC, spec.slice(2)); else if (spec.startsWith('.')) b = path.resolve(path.dirname(from), spec); else return null; for (const e of ['', '.js', '.jsx', '/index.js', '/index.jsx']) { const c = b + e; if (fs.existsSync(c) && fs.statSync(c).isFile()) return c; } return undefined; };
function parse(f) {
  if (info.has(f)) return info.get(f);
  const src = fs.readFileSync(f, 'utf8'); const sf = ts.createSourceFile(f, src, 99, true, ts.ScriptKind.JSX);
  const d = { local: new Set(), named: {}, stars: [], imports: [] };
  const mods = (n) => n.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword);
  for (const st of sf.statements) {
    if (ts.isImportDeclaration(st)) { const c = st.importClause; const names = []; if (c?.name) names.push('default'); c?.namedBindings?.elements?.forEach(e => names.push((e.propertyName ?? e.name).text)); d.imports.push({ spec: st.moduleSpecifier.text, names }); continue; }
    if (ts.isExportDeclaration(st)) { if (st.moduleSpecifier) { const spec = st.moduleSpecifier.text; if (!st.exportClause) d.stars.push(spec); else if (ts.isNamedExports(st.exportClause)) st.exportClause.elements.forEach(e => { d.named[e.name.text] = { spec, orig: (e.propertyName ?? e.name).text }; d.imports.push({ spec, names: [(e.propertyName ?? e.name).text] }); }); else if (ts.isNamespaceExport(st.exportClause)) d.local.add(st.exportClause.name.text); } else st.exportClause?.elements?.forEach(e => d.local.add(e.name.text)); continue; }
    if (ts.isExportAssignment(st)) { d.local.add('default'); continue; }
    if (mods(st)) { if (st.modifiers.some(m => m.kind === ts.SyntaxKind.DefaultKeyword)) d.local.add('default'); else if (ts.isVariableStatement(st)) st.declarationList.declarations.forEach(x => (function b(n) { if (ts.isIdentifier(n)) d.local.add(n.text); else n.elements?.forEach(e => !ts.isOmittedExpression(e) && b(e.name)); })(x.name)); else if (st.name) d.local.add(st.name.text); }
  }
  info.set(f, d); return d;
}
function has(f, name, seen = new Set()) {
  const key = f + '#' + name; if (seen.has(key)) return 'CYCLE'; seen.add(key);
  const d = parse(f); if (d.local.has(name)) return true;
  if (d.named[name]) { const t = resolve(d.named[name].spec, f); if (t === null) return true; if (!t) return false; return has(t, d.named[name].orig, seen); }
  if (name === 'default') return false;
  let cyc = false; for (const s of d.stars) { const t = resolve(s, f); if (!t) continue; const r = has(t, name, seen); if (r === true) return true; if (r === 'CYCLE') cyc = true; }
  return cyc ? 'CYCLE' : false;
}
const files = []; (function w(d) { for (const x of fs.readdirSync(d)) { const p = path.join(d, x); if (fs.statSync(p).isDirectory()) w(p); else if (/\.(jsx?)$/.test(x)) files.push(p); } })(SRC);
const bad = [];
for (const f of files) for (const im of parse(f).imports) { const t = resolve(im.spec, f); if (t === undefined) { bad.push(`${path.relative(SRC, f)} cannot resolve ${im.spec}`); continue; } if (!t) continue; if (t === f) bad.push(`${path.relative(SRC, f)} imports itself via ${im.spec}`); if (!/\.(jsx?)$/.test(t)) continue; for (const n of im.names) { const r = has(t, n); if (r !== true) bad.push(`${path.relative(SRC, f)} -> ${n} from ${im.spec}: ${r === 'CYCLE' ? 'CYCLE' : 'not exported'}`); } }
console.log('ESM problems:', bad.length); bad.slice(0, 25).forEach(b => console.log('  ', b));
