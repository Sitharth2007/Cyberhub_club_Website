// Scans src/ for JSX components that are used but not defined/imported,
// imports of files that don't exist, and named/default import mismatches.
// Run from the project folder:  node check-undefined.mjs
import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'src';
const EXTS = ['', '.jsx', '.js', '.json', '/index.jsx', '/index.js'];
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(jsx|js)$/.test(e.name)) files.push(p);
  }
})(ROOT);

const blank = (s) => s.replace(/[^\n]/g, ' ');
const strip = (src) =>
  src
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/(^|[^:'"`\\])(\/\/.*)$/gm, (m, a, b) => a + blank(b));

const resolveFile = (from, spec) => {
  const base = path.resolve(path.dirname(from), spec);
  for (const ext of EXTS) {
    const p = base + ext;
    if (fs.existsSync(p) && fs.statSync(p).isFile()) return p;
  }
  return null;
};

const hasDefault = (code) => /export\s+default\b/.test(code) || /export\s*\{[^}]*\bas\s+default\b/.test(code);
const hasNamed = (code, name) =>
  new RegExp(`export\\s+(?:async\\s+)?(?:function\\*?|const|let|var|class)\\s+${name}\\b`).test(code) ||
  new RegExp(`export\\s*\\{[^}]*\\b${name}\\b[^}]*\\}`).test(code) ||
  /export\s+\*\s+from/.test(code);

let problems = 0;
const report = (f, line, msg) => {
  problems++;
  console.log(`${f}:${line}  ${msg}`);
};

for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  const code = strip(src);
  const lineOf = (i) => code.slice(0, i).split('\n').length;
  const defined = new Set(['Fragment']);

  for (const m of code.matchAll(/import\s+([^;]*?)\s+from\s+['"]([^'"]+)['"]/g)) {
    const clause = m[1];
    const spec = m[2];
    const def = clause.match(/^([A-Za-z_$][\w$]*)/);
    if (def) defined.add(def[1]);
    const ns = clause.match(/\*\s+as\s+([A-Za-z_$][\w$]*)/);
    if (ns) defined.add(ns[1]);
    const named = clause.match(/\{([^}]*)\}/);
    const namedList = [];
    if (named)
      for (const part of named[1].split(',')) {
        const t = part.trim();
        if (!t) continue;
        const [orig, alias] = t.split(/\s+as\s+/);
        defined.add((alias || orig).trim());
        namedList.push(orig.trim());
      }
    if (spec.startsWith('.') && !/\.(css|json|svg|png|jpe?g|webp)$/.test(spec)) {
      const target = resolveFile(f, spec);
      if (!target) {
        report(f, lineOf(m.index), `IMPORT FILE NOT FOUND: '${spec}'`);
      } else if (/\.(jsx|js)$/.test(target)) {
        const tcode = strip(fs.readFileSync(target, 'utf8'));
        if (def && !clause.startsWith('{') && !ns && !hasDefault(tcode))
          report(f, lineOf(m.index), `'${def[1]}' is imported as DEFAULT from '${spec}' but that file has no default export`);
        for (const n of namedList)
          if (!hasNamed(tcode, n))
            report(f, lineOf(m.index), `'${n}' is imported as NAMED from '${spec}' but that file does not export it`);
      }
    }
  }

  for (const m of code.matchAll(/\b(?:function|class|const|let|var)\s+([A-Za-z_$][\w$]*)/g)) defined.add(m[1]);
  for (const m of code.matchAll(/\b(?:const|let|var)\s+\{([^}]*)\}/g))
    for (const part of m[1].split(',')) {
      const n = part.split(':').pop().split('=')[0].trim();
      if (n) defined.add(n);
    }
  for (const m of code.matchAll(/\b[\w$]+\s*:\s*([A-Z][\w$]*)\s*(?=[,}=])/g)) defined.add(m[1]);

  const seen = new Set();
  for (const m of code.matchAll(/<([A-Z][A-Za-z0-9_$]*)/g)) {
    const name = m[1];
    if (defined.has(name) || seen.has(name)) continue;
    seen.add(name);
    report(f, lineOf(m.index), `<${name}> is used but not defined or imported`);
  }
}

console.log(problems ? `\n${problems} problem(s) found.` : '\nNo problems found.');
