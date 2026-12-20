const fs = require('fs'), vm = require('vm'), { execFileSync } = require('child_process'), os = require('os'), path = require('path');
const ctx = vm.createContext({ console });
vm.runInContext(fs.readFileSync('data/core.js', 'utf8'), ctx);
for (const f of ['js', 'ts', 'rs', 'cpp', 'cs', 'go', 'py', 'java', 'kt', 'php', 'swift', 'dart']) vm.runInContext(fs.readFileSync(`data/${f}.js`, 'utf8'), ctx);
const LANGS = vm.runInContext('LANGS', ctx);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'llcheck-'));
let pass = 0, fail = 0; const fails = [];
function cmp(id, got, want) {
  got = String(got).replace(/\r\n/g, '\n').replace(/\n$/, '');
  want = String(want).replace(/\n$/, '');
  if (got === want) pass++; else { fail++; fails.push(`${id}: got ${JSON.stringify(got)} want ${JSON.stringify(want)}`); }
}
async function runJs(code) {
  const lines = [];
  const sandbox = { console: { log: (...a) => lines.push(a.map(x => x === undefined ? 'undefined' : String(x)).join(' ')) } };
  vm.runInNewContext(code, sandbox);
  await new Promise(r => setTimeout(r, 80)); // beri kesempatan microtask (Promise/async) selesai
  return lines.join('\n');
}
function expOf(e) { return typeof e[3] === 'string' ? e[3] : e[3].any[0]; }
(async () => {
for (const l of LANGS) for (const u of l.units) for (const x of u.ls) for (let i = 0; i < x.e.length; i++) {
  const e = x.e[i]; if (e[0] !== 'out') continue;
  const id = `${x.id}.e${i}`;
  try {
    if (l.id === 'js') cmp(id, await runJs(e[2]), expOf(e));
    else if (l.id === 'py') { const f = path.join(tmp, 's.py'); fs.writeFileSync(f, e[2]); cmp(id, execFileSync('python', [f], { encoding: 'utf8' }), expOf(e)); }
    else if (l.id === 'ts') { const f = path.join(tmp, 's.ts'); fs.writeFileSync(f, e[2]); cmp(id, execFileSync('node', [f], { encoding: 'utf8' }), expOf(e)); }
    else if (l.id === 'rs') { const f = path.join(tmp, 's.rs'), exe = path.join(tmp, 's.exe'); fs.writeFileSync(f, e[2]); execFileSync('rustc', [f, '-o', exe]); cmp(id, execFileSync(exe, [], { encoding: 'utf8' }), expOf(e)); }
    else if (l.id === 'cpp') { const f = path.join(tmp, 's.cpp'), exe = path.join(tmp, 's2.exe'); fs.writeFileSync(f, e[2]); execFileSync('g++', ['-std=c++20', f, '-o', exe]); cmp(id, execFileSync(exe, [], { encoding: 'utf8' }), expOf(e)); }
    else if (l.id === 'java') { const f = path.join(tmp, 'Main.java'); fs.writeFileSync(f, e[2]); execFileSync('javac', [f]); cmp(id, execFileSync('java', ['-cp', tmp, 'Main'], { encoding: 'utf8' }), expOf(e)); }
    else if (l.id === 'cs') {
      const dir = path.join(tmp, 'csapp'); if (!fs.existsSync(dir)) { fs.mkdirSync(dir); execFileSync('dotnet', ['new', 'console', '-o', dir, '-n', 'csapp', '--force'], { stdio: 'ignore' }); }
      fs.writeFileSync(path.join(dir, 'Program.cs'), e[2]);
      cmp(id, execFileSync('dotnet', ['run', '--project', dir], { encoding: 'utf8' }), expOf(e));
    } else if (l.id === 'go') { console.log('SKIP go (runtime tidak ada):', id); }
    else if (['kt', 'php', 'swift', 'dart'].includes(l.id)) { console.log('SKIP ' + l.id + ' (runtime tidak ada di mesin ini):', id); }
  } catch (err) { fail++; fails.push(`${id}: ERROR ${String(err.message).slice(0, 200)}`); }
}
console.log(`pass ${pass} fail ${fail}`);
fails.forEach(f => console.log(' -', f));
})();
