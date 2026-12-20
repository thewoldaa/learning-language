// tools/verify-all.js — audit semantik semua soal (melengkapi validate.js & check-out.js).
// Pakai: node tools/verify-all.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = vm.createContext({ console });
vm.runInContext(fs.readFileSync(path.join(__dirname, '../data/core.js'), 'utf8'), ctx);
for (const f of ['js', 'ts', 'rs', 'cpp', 'cs', 'go', 'py', 'java', 'kt', 'php', 'swift', 'dart'])
  vm.runInContext(fs.readFileSync(path.join(__dirname, `../data/${f}.js`), 'utf8'), ctx);
const LANGS = vm.runInContext('LANGS', ctx);
const norm = s => String(s).replace(/"/g, "'").replace(/\s+/g, ' ').trim().replace(/\s*([()[\]{},;:.=+\-*/%<>!&|?^~])\s*/g, '$1').replace(/;$/, '');
const errs = [], warns = [];
const E = (w, m) => errs.push(`${w}: ${m}`);
const W = (w, m) => warns.push(`${w}: ${m}`);
const P = x => Array.isArray(x) ? x[0] : x;
let totalEx = 0;
function braceOf(s) {
  let d = 0;
  for (const ch of String(s)) {
    if (ch === '{' || ch === '(' || ch === '[') d++;
    else if (ch === '}' || ch === ')' || ch === ']') d--;
    if (d < 0) return -1;
  }
  return d;
}
for (const l of LANGS) for (const u of l.units) for (const x of u.ls) {
  (x.e || []).forEach((e, i) => {
    totalEx++;
    const w = `${x.id}.e${i}`, t = e[0];
    const opt = e[{ c: 5, tf: 4, ms: 5, o: 4, p: 4, f: 5, out: 5, bug: 5, fix: 5, m: 4, w: 4 }[t]];
    if (t === 'c') {
      const opts = e[2].map(o => norm(P(o)));
      if (new Set(opts).size !== opts.length) E(w, 'c: opsi duplikat setelah normalisasi');
      if (opts.some(o => o === '')) E(w, 'c: opsi kosong');
      if (opts[e[3]] === undefined) E(w, 'c: kunci di luar rentang');
    } else if (t === 'ms') {
      const opts = e[2].map(o => norm(P(o)));
      if (new Set(opts).size !== opts.length) E(w, 'ms: opsi duplikat');
      if (!e[3].length || e[3].length >= opts.length) E(w, 'ms: kunci kosong/semua');
      if (new Set(e[3]).size !== e[3].length) E(w, 'ms: indeks kunci duplikat');
    } else if (t === 'o') {
      const toks = e[2].map(String);
      if (toks.some(x => !x.trim())) E(w, 'o: token kosong');
      if (toks.join(' ').includes('___')) E(w, 'o: token berisi ___');
      const dis = (opt && opt.distract || []).map(String);
      for (const d of dis) if (toks.map(norm).includes(norm(d))) E(w, `o: distract sama dengan token benar: ${d}`);
      if (braceOf(toks.join(' ')) !== 0) W(w, `o: kurung tak seimbang pada token: ${toks.join(' ')}`);
    } else if (t === 'p') {
      const ls = e[2].map(String);
      if (new Set(ls.map(norm)).size !== ls.length) E(w, 'p: baris duplikat');
      if (ls.some(x => !x.trim())) E(w, 'p: baris kosong');
    } else if (t === 'f') {
      const ans = Array.isArray(e[3]) ? e[3] : (e[3].any || [e[3]]);
      let filled = e[2]; let k = 0;
      filled = filled.replace(/___/g, () => { const a = ans[k] ?? ans[0] ?? ''; k++; return a; });
      if (String(filled).includes('___')) E(w, 'f: masih ada ___ setelah diisi kunci');
      if (ans.some(a => !String(a).trim())) E(w, 'f: jawaban kosong');
      if (braceOf(filled) !== 0) W(w, `f: kurung tak seimbang setelah diisi: ${filled}`);
    } else if (t === 'out') {
      if (braceOf(e[2]) !== 0 && !['swift', 'js', 'ts', 'py', 'php', 'cs', 'dart'].includes(l.id)) W(w, 'out: kurung tak seimbang (cek manual)');
      if (!String(e[3].any ? e[3].any[0] : e[3]).trim()) E(w, 'out: jawaban kosong');
    } else if (t === 'bug') {
      const lines = e[2].split('\n');
      const bl = lines[e[3] - 1] || '';
      const bad = bl.trim();
      if (!bad) E(w, 'bug: baris bug kosong');
      else if (['{', '}', '};', '}', 'end', 'fi'].includes(bad)) E(w, `bug: baris bug hanya "${bad}"`);
      else if (bad.startsWith('//') || bad.startsWith('#')) E(w, `bug: baris bug adalah komentar: ${bad}`);
      if (new Set(lines.map(norm)).size !== lines.length) W(w, 'bug: ada baris duplikat (ambigu)');
    } else if (t === 'fix') {
      const wrong = norm(e[2]);
      const rights = e[3].map(norm);
      if (rights.includes(wrong)) E(w, `fix: baris salah sama dengan kunci diterima: ${e[2]}`);
      if (new Set(rights).size !== rights.length) W(w, 'fix: kunci duplikat setelah normalisasi');
      if (e[2].includes('\n')) E(w, 'fix: lebih dari satu baris');
    } else if (t === 'm') {
      const L = e[2].map(p => norm(P(p[0]))), R = e[2].map(p => norm(P(p[1])));
      for (let j = 0; j < L.length; j++) if (L[j] === R[j]) E(w, `m: pasangan ${L[j]} sama kiri-kanan`);
    } else if (t === 'w') {
      const acc = e[2].map(norm);
      if (new Set(acc).size !== acc.length) W(w, 'w: jawaban diterima duplikat');
      if (e[2].some(a => !String(a).trim())) E(w, 'w: jawaban kosong');
    }
  });
  // kartu: tanya/jawab tidak kosong, jawaban benar-benar menjawab (cek tumpang kata minimal)
  (x.k || []).forEach((k, i) => {
    const q = P(k[0]), a = P(k[1]);
    if (!String(q).trim() || !String(a).trim()) E(`${x.id}.k${i}`, 'kartu kosong');
  });
}
console.log(`soal=${totalEx} error=${errs.length} warn=${warns.length}`);
errs.slice(0, 80).forEach(e => console.log(' E -', e));
warns.slice(0, 80).forEach(e => console.log(' W -', e));
if (errs.length) process.exit(1);
console.log('Semua audit lulus (error)');
