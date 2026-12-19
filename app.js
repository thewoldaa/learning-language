// Learning Language v2 — mesin latihan 11 jenis soal, migrasi progres, latihan campuran.
const $ = s => document.querySelector(s), app = $('#app'), K = 'kalcode', CODES = ['id', 'en', 'jp'];
const LEN = { c: 5, tf: 4, ms: 5, o: 4, p: 4, f: 5, out: 5, bug: 5, fix: 5, m: 4, w: 4 };
const OLD = { js: ['js-u1-l1', 'js-u4-l1'], ts: ['ts-u1-l1', 'ts-u6-l1'], rs: ['rs-u1-l1', 'rs-u4-l1'], cpp: ['cpp-u1-l1', 'cpp-u4-l1'], cs: ['cs-u1-l1', 'cs-u4-l1'], go: ['go-u1-l1', 'go-u4-l1'] };

function migrate(S) {
  if (!S || typeof S !== 'object') S = {};
  if (S.v === 2) return { xp: S.xp || 0, streak: S.streak || 0, last: S.last || '', done: S.done || {}, box: S.box || {}, wrong: S.wrong || {}, best: S.best || {}, v: 2 };
  const n = { v: 2, xp: S.xp || 0, streak: S.streak || 0, last: S.last || '', done: {}, box: {}, wrong: {}, best: {} };
  for (const id in OLD) OLD[id].forEach((lid, i) => { if (S.done && S.done[id + i]) n.done[lid] = 1; });
  for (const k in S.box || {}) { const m = k.match(/^([a-z]+)(\d+)\.(\d+)$/); if (m && OLD[m[1]] && OLD[m[1]][+m[2]]) n.box[`${OLD[m[1]][+m[2]]}.k${m[3]}`] = S.box[k]; }
  return n;
}
let S = migrate(JSON.parse(localStorage.getItem(K) || 'null'));
save0();
function save0() { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} }

let LI = Math.max(0, CODES.indexOf(localStorage.getItem('kc_lang') || (navigator.language || '').slice(0, 2).replace('ja', 'jp')));
const T = x => Array.isArray(x) ? (x[LI] ?? x[0]) : x;
const u = (k, ...a) => { const v = UI[k]; return T(typeof v == 'function' ? v(...a) : v); };
const save = save0;
const day = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return day(d); };
const alive = () => S.last === day() || S.last === ago(1);
const tick = () => { const t = day(); if (S.last === t) return; S.streak = S.last === ago(1) ? S.streak + 1 : 1; S.last = t; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const code = s => `<pre><code>${esc(s)}</code></pre>`;
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).replace(/"/g, "'").replace(/\s+/g, ' ').trim()
  .replace(/\s*([()[\]{},;:.=+\-*/%<>!&|?^~])\s*/g, '$1').replace(/;$/, '');
const get = id => LANGS.find(x => x.id == id);
const lessonsOf = l => (l.units || []).flatMap(un => (un.ls || []).map(x => ({ ...x, __unit: un })));
function findLesson(id) {
  for (const l of LANGS) { const f = lessonsOf(l).find(x => x.id === id); if (f) return { lesson: f, lang: l }; }
  return null;
}
const FLAME = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.61a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 011.925-1.545 3.75 3.75 0 013.255 1.717z"/></svg>';
const chip = () => $('#chip').innerHTML = FLAME + '<span>' + esc(u('days', alive() ? S.streak : 0)) + '</span>';
const optOf = e => e[LEN[e[0]]] || {};
const doneCount = l => lessonsOf(l).filter(x => S.done[x.id]).length;

const themeMQ = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const pref = localStorage.getItem('kc_theme') || 'system';
  const dark = pref === 'dark' || (pref === 'system' && themeMQ.matches);
  const r = document.documentElement;
  r.dataset.theme = dark ? 'dark' : 'light'; r.dataset.themepref = pref;
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = dark ? '#161514' : '#FAFAF7';
  document.querySelectorAll('[data-th]').forEach(b => { const on = b.dataset.th === pref; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
}
function statics() {
  applyTheme();
  document.documentElement.lang = ['id', 'en', 'ja'][LI]; document.title = u('title');
  document.querySelectorAll('[data-k]').forEach(e => e.textContent = u(e.dataset.k));
  document.querySelectorAll('#seg button').forEach(b => b.classList.toggle('on', b.dataset.l == CODES[LI]));
}

function home() {
  const totalLessons = LANGS.reduce((a, l) => a + lessonsOf(l).length, 0);
  const totalQ = LANGS.reduce((a, l) => a + lessonsOf(l).reduce((s, x) => s + (x.e ? x.e.length : 0), 0), 0);
  const totalCards = LANGS.reduce((a, l) => a + lessonsOf(l).reduce((s, x) => s + (x.k ? x.k.length : 0), 0), 0);
  const anyDone = Object.keys(S.done).length > 0;
  app.innerHTML = `<section class="hero"><p class="eyebrow">${u('tag')}</p><h1>${u('h1a')}<span>${u('h1b')}</span></h1><p class="lead">${u('lead')}</p>
  <div class="herocta">${anyDone ? `<a class="btn" href="#/r">${u('mix')}</a>` : `<span class="hintpill">${u('mixNone')}</span>`}</div></section>
  <aside class="statgrid">
    <div class="statcard"><span>${u('streak')}</span><b class="orn flame">${FLAME}${alive() ? S.streak : 0}</b><em>${u('days', alive() ? S.streak : 0)}</em></div>
    <div class="statcard"><span>XP</span><b>${S.xp}</b><em>${esc(u('prog', Object.keys(S.done).length, totalLessons))}</em></div>
    <div class="statcard"><span>${u('done')}</span><b>${Object.keys(S.done).length}/${totalLessons}</b><em>${totalQ} ${LI == 0 ? 'soal' : LI == 1 ? 'questions' : '問題'}</em></div>
    <div class="statcard"><span>${u('cardsH')}</span><b>${totalCards}</b><em>${LI == 0 ? 'kartu hafalan' : LI == 1 ? 'flashcards' : 'カード'}</em></div>
  </aside>
  <h2 class="h2">${u('pick')}</h2><ul class="langs">${LANGS.map((l, j) => `<li style="--i:${j}"><a href="#/l/${l.id}"><i>${l.m}</i><div><b>${l.n}</b><span>${T(l.d)}</span></div><em>${doneCount(l)}/${lessonsOf(l).length}</em></a></li>`).join('')}</ul>`;
}

function langPage(id) {
  const l = get(id); if (!l) return home();
  const ls = lessonsOf(l), dc = doneCount(l), hasDone = dc > 0;
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${l.n}</b></nav>
  <div class="pills"><span class="pill">${l.n}</span><span class="pill soft">${u('prog', dc, ls.length)}</span>${hasDone ? `<span class="pill soft">${u('mixD')}</span>` : ''}</div>
  <header class="lh"><i>${l.m}</i><div><h1>${l.n}</h1><p class="lead">${T(l.d)}</p></div></header>
  <div class="herocta">${hasDone ? `<a class="btn" href="#/r/${l.id}">${u('mix')}</a>` : `<span class="hintpill">${u('mixNone')}</span>`} <a class="ghost-btn" href="#/f/${l.id}">${u('cardsH')}</a></div>
  ${(l.units || []).map(un => {
    const uDone = un.ls.filter(x => S.done[x.id]).length;
    return `<section class="unit card"><h3><span>${u('unit', un.id.replace('u', ''))} — ${T(un.t)}</span><span class="unitcount">${uDone}/${un.ls.length}</span></h3><ol class="rows">${un.ls.map((x, i) => `<li><a href="#/t/${x.id}"><span class="no">${i + 1}</span><b>${T(x.t)}</b><span class="lvl">Lv ${x.lvl || 1}</span><em class="${S.done[x.id] ? 'st-done' : 'st-new'}">${S.done[x.id] ? u('fin') : u('start')}</em></a></li>`).join('')}</ol></section>`;
  }).join('')}
  <h2 class="h2">${u('src')}</h2><ul class="src card">${(l.doc || []).map(d => `<li><a href="${esc(d[1])}" target="_blank" rel="noopener">${esc(d[0])}</a></li>`).join('')}</ul>`;
}

function lessonPage(id) {
  const f = findLesson(id); if (!f) return home();
  const { lesson: x, lang: l } = f;
  const blocks = typeof x.c === 'string' ? code(x.c)
    : (x.c || []).map(b => `<p class="subhead">${esc(T(b.t))}</p>${code(b.code)}`).join('');
  const unitNo = (x.id.match(/-u(\d+)-/) || [])[1] || '';
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><a href="#/l/${l.id}">${l.n}</a><span>/</span><b>${T(x.t)}</b></nav>
  <div class="pills"><span class="pill">${l.n} · ${u('unit', unitNo)}</span><span class="pill soft">Lv ${x.lvl || 1}</span><span class="pill ${S.done[x.id] ? 'pill-ok' : 'soft'}">${S.done[x.id] ? u('fin') : u('start')}</span></div>
  <article class="doc">
  <h1>${T(x.t)}</h1>
  <section class="mcard"><h2><span class="mnum">1</span>${u('matConcept')}</h2><p class="material">${esc(T(x.x))}</p></section>
  <section class="mcard"><h2><span class="mnum">2</span>${u('matExample')}</h2>${blocks}</section>
  <section class="mcard"><h2><span class="mnum">3</span>${u('matKey')}</h2><dl class="keypoints">${(x.k || []).map(k => `<div><dt>${esc(T(k[0]))}</dt><dd>${esc(T(k[1]))}</dd></div>`).join('')}</dl></section>
  <section class="mcard"><h2><span class="mnum">4</span>${u('sources')}</h2><ul class="src">${(x.src || []).map(s => `<li><a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul></section>
  <section class="ready card-cta"><div><h2>${u('siapLatihan')}</h2><p>${u('siapText')}</p><p class="ready-meta">${(x.e || []).length} ${LI == 0 ? 'soal' : LI == 1 ? 'questions' : '問題'} · ${(x.k || []).length} ${u('cardsH')}</p></div><div class="readybtns"><a class="btn" href="#/p/${x.id}">${u('begin')}</a><a class="ghost-btn" href="#/f/${x.id}">${u('cardsH')}</a></div></section>
  </article>`;
}

function correctDisplay(e) {
  switch (e[0]) {
    case 'c': return T(e[2][e[3]]);
    case 'tf': return e[2] ? u('tTrue') : u('tFalse');
    case 'ms': return e[3].map(i => T(e[2][i])).join('\n');
    case 'o': return e[2].join(' ');
    case 'p': return e[2].join('\n');
    case 'f': { let v = Array.isArray(e[3]) ? e[3] : (e[3] && e[3].any ? [e[3].any[0]] : [e[3]]); let i = 0; return e[2].replace(/___/g, () => v[i++] ?? '___'); }
    case 'out': return typeof e[3] === 'string' ? e[3] : e[3].any[0];
    case 'fix': return e[3][0];
    case 'w': return e[2][0];
    case 'bug': return `${e[3]}. ${e[2].split('\n')[e[3] - 1]}`;
    case 'm': return e[2].map(p => `${T(p[0])} → ${T(p[1])}`).join('\n');
  }
  return '';
}
const tipFor = t => ({ ms: 'tipMs', m: 'tipM', bug: 'tipBug', fix: 'tipFix', w: 'tipW', p: 'tipP', out: 'tipOut', o: 'tipO', f: 'tipW' }[t]);

function runPractice(items, mode, meta) {
  // items: [{e, qid, lid, isRetry}]
  let queue = [...items], pos = 0, gained = 0, firstOk = 0;
  const totalUnique = mode === 'lesson' ? new Set(items.map(i => i.qid)).size : items.length;
  const stats = {}, correctUnique = new Set(), requeued = new Set();
  let anyWrong = false, anyHint = false, showRetryOnce = false;
  let cur = null, done = false, right = false;
  let sel = -1, tfSel = null, msSel = new Set(), tk = [], pool = [], vals = [], single = '', bugSel = 0;
  let mLeft = -1, mMatched = new Set(), mMistakes = 0, mBad = null, mRightOrder = [], hintShown = false;

  function initState(item) {
    const e = item.e; done = false; right = false; hintShown = false;
    sel = -1; tfSel = null; msSel = new Set(); tk = []; single = ''; bugSel = 0;
    mLeft = -1; mMatched = new Set(); mMistakes = 0; mBad = null;
    if (e[0] === 'o') { const toks = e[2].map(t => String(t)); const dis = (optOf(e).distract || []).map(String); pool = shuf([...toks, ...dis].map((t, j) => ({ t, j }))); }
    if (e[0] === 'p') { pool = shuf(e[2].map((t, j) => ({ t: String(t), j }))); }
    if (e[0] === 'f') { const n = e[2].split('___').length - 1; vals = Array(n).fill(''); }
    if (e[0] === 'm') { mRightOrder = shuf(e[2].map((_, j) => j)); }
  }

  function checkRight(e) {
    switch (e[0]) {
      case 'c': return sel >= 0 && sel === e[3];
      case 'tf': return tfSel !== null && tfSel === e[2];
      case 'ms': return msSel.size === (e[3] || []).length && (e[3] || []).every(i => msSel.has(i));
      case 'o': return tk.map(j => pool[j].t).join(' ') === e[2].join(' ');
      case 'p': return tk.map(j => pool[j].t).join('\n') === e[2].join('\n');
      case 'f': {
        if (vals.some(v => !String(v).trim())) return false;
        if (Array.isArray(e[3])) return e[3].every((a, i) => norm(vals[i]) === norm(a));
        if (e[3] && e[3].any) return e[3].any.some(a => norm(a) === norm(vals[0]));
        return norm(vals[0]) === norm(e[3]);
      }
      case 'out': { const a = typeof e[3] === 'string' ? [e[3]] : e[3].any; return a.some(x => norm(x) === norm(single)); }
      case 'w': return e[2].some(x => norm(x) === norm(single));
      case 'fix': return e[3].some(x => norm(x) === norm(single));
      case 'bug': return bugSel === e[3];
      case 'm': return mMatched.size === e[2].length && mMistakes === 0;
    }
    return false;
  }
  function canCheck(e) {
    switch (e[0]) {
      case 'c': return sel >= 0;
      case 'tf': return tfSel !== null;
      case 'ms': return msSel.size > 0;
      case 'o': case 'p': return tk.length > 0;
      case 'f': return vals.length > 0 && vals.every(v => String(v).trim());
      case 'out': case 'w': case 'fix': return !!String(single).trim();
      case 'bug': return bugSel >= 1;
      case 'm': return mMatched.size === e[2].length;
    }
    return true;
  }

  function body(e) {
    const tip = tipFor(e[0]);
    let b = tip ? `<p class="hint" style="text-align:left;margin:.2rem 0 1rem">${u(tip)}</p>` : '';
    if (e[0] === 'c' || e[0] === 'tf') {
      const opts = e[0] === 'c' ? e[2].map((o, j) => ({ t: T(o), j })) : [{ t: u('tTrue'), j: 1 }, { t: u('tFalse'), j: 0 }];
      b += `<div class="${e[0] === 'tf' ? 'tf opts' : 'opts'}">${opts.map((o, oi) => {
        const on = e[0] === 'c' ? sel === o.j : tfSel === o.j;
        let cls = 'opt' + (on ? ' on' : '');
        if (done) { const cor = e[0] === 'c' ? o.j === e[3] : o.j === (e[2] ? 1 : 0); if (cor) cls += ' good'; else if (on) cls += ' bad'; }
        const badge = e[0] === 'tf' ? (o.j === 1 ? '✓' : '✕') : 'ABCD'[oi];
        return `<button class="${cls}" data-j="${o.j}"><span class="lb">${badge}</span><span>${esc(o.t)}</span></button>`;
      }).join('')}</div>`;
    }
    if (e[0] === 'ms') {
      b += `<div class="opts">${e[2].map((o, j) => {
        let cls = 'opt' + (msSel.has(j) ? ' on' : '');
        if (done) { if (e[3].includes(j)) cls += ' good'; else if (msSel.has(j)) cls += ' bad'; }
        return `<button class="${cls}" data-j="${j}"><span class="lb">${'ABCDE'[j]}</span><span>${esc(T(o))}</span></button>`;
      }).join('')}</div>`;
    }
    if (e[0] === 'o' || e[0] === 'p') {
      const placed = tk.map(j => pool[j].t);
      // untuk 'p', slot menampilkan baris-baris utuh
      b += e[0] === 'p'
        ? `<div class="pl">${tk.length ? tk.map(j => `<button class="tk" data-r="${j}">${esc(pool[j].t)}</button>`).join('') : `<p class="hint" style="text-align:left">…</p>`}</div><div class="bank">${pool.map((t, j) => tk.includes(j) ? `<span class="tk ghost">${esc(t.t)}</span>` : `<button class="tk" data-a="${j}">${esc(t.t)}</button>`).join('')}</div>`
        : `<div class="slot">${tk.map(j => `<button class="tk" data-r="${j}">${esc(pool[j].t)}</button>`).join('')}${tk.length ? '' : ''}</div><div class="bank">${pool.map((t, j) => tk.includes(j) ? `<span class="tk ghost">${esc(t.t)}</span>` : `<button class="tk" data-a="${j}">${esc(t.t)}</button>`).join('')}</div>`;
    }
    if (e[0] === 'f') {
      const parts = e[2].split('___');
      b += `<div class="codebox"><code class="fcode">${parts.map((p, i) => esc(p) + (i < parts.length - 1 ? `<input class="fblank" data-i="${i}" value="${esc(vals[i] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" ${done ? 'disabled' : ''} aria-label="blank ${i + 1}">` : '')).join('')}</code></div>`;
    }
    if (e[0] === 'out') b += `${code(e[2])}<textarea class="in" id="fi" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${u('ph')}" ${done ? 'disabled' : ''} aria-label="${u('ph')}">${esc(single)}</textarea>`;
    if (e[0] === 'w') b += `<textarea class="in" id="fi" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${u('ph')}" ${done ? 'disabled' : ''} aria-label="${u('ph')}">${esc(single)}</textarea>`;
    if (e[0] === 'fix') b += `${code(e[2])}<p class="hint" style="text-align:left">${u('tipFix')}</p><textarea class="in" id="fi" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${u('ph')}" ${done ? 'disabled' : ''} aria-label="${u('ph')}">${esc(single)}</textarea>`;
    if (e[0] === 'bug') {
      b += `<div class="codebox">${e[2].split('\n').map((ln, i) => {
        let cls = 'codeln' + (bugSel === i + 1 ? ' on' : '');
        if (done) { if (i + 1 === e[3]) cls += ' good'; else if (bugSel === i + 1) cls += ' bad'; }
        return `<button class="${cls}" data-b="${i + 1}"><b>${i + 1}</b><span>${esc(ln)}</span></button>`;
      }).join('')}</div>`;
    }
    if (e[0] === 'm') {
      b += `<div class="match"><div>${e[2].map((p, i) => `<button class="opt${mLeft === i ? ' on' : ''}${mMatched.has(i) ? ' done' : ''}${done && mMatched.has(i) ? ' good' : ''}${mBad && mBad[0] === i ? ' bad' : ''}" data-l="${i}">${esc(T(p[0]))}</button>`).join('')}</div><div>${mRightOrder.map(j => `<button class="opt${mRightOrder.indexOf(j) === (mBad ? mBad[1] : -1) && mBad ? ' bad' : ''}${mMatched.has(j) ? ' done' : ''}${done && mMatched.has(j) ? ' good' : ''}" data-r2="${j}">${esc(T(e[2][j][1]))}</button>`).join('')}</div></div>${mBad ? `<p class="hint" style="text-align:left;color:var(--er)">${u('pairBad')}</p>` : ''}${done && right ? `<p class="hint" style="text-align:left;color:var(--grn)">${u('pairsOk')}</p>` : ''}`;
    }
    const opt = optOf(e);
    if (opt.hint && !done) b += hintShown ? `<p class="hinttext">${esc(T(opt.hint))}</p>` : `<button class="hintbtn" id="hintb">${u('hint')}</button>`;
    return b;
  }

  function draw() {
    if (pos >= queue.length) return fin();
    cur = queue[pos]; const e = cur.e;
    const progUniq = mode === 'lesson' ? correctUnique.size : pos;
    const frac = mode === 'lesson' ? (totalUnique ? progUniq / totalUnique : 0) : (queue.length ? pos / queue.length : 0);
    let msg = '', whyPanel = '';
    if (done) {
      msg = `${right ? u('ok') : u('no')}`;
      if (showRetryOnce && !right && mode === 'lesson') msg += ` ${u('retry')}`;
      const choiceType = ['c', 'tf', 'ms', 'm'].includes(e[0]);
      whyPanel = `<div class="why ${right ? 'good' : 'bad'}" aria-live="polite"><p><b>${u('pembahasan')}</b> ${esc(T(e[LEN[e[0]] - 1]))}</p>${(!right && !choiceType) ? `<p class="anslabel">${u('ans')}</p><pre class="anscode">${esc(correctDisplay(e))}</pre>` : ''}${(!right && choiceType && e[0] === 'm') ? `<p class="anslabel">${u('ans')}</p><pre class="anscode">${esc(correctDisplay(e))}</pre>` : ''}</div>`;
    }
    const backHref = mode === 'lesson' ? `#/t/${meta.lessonId}` : (meta.langId ? `#/l/${meta.langId}` : `#/`);
    const qNo = mode === 'lesson' ? new Set(queue.slice(0, pos + 1).map(i => i.qid)).size : pos + 1;
    const qTotal = mode === 'lesson' ? totalUnique : queue.length;
    const statusTxt = done ? `<span class="qstatus ${right ? 'ok' : 'bad'}">${right ? u('benar') : u('kurang')}</span>` : '';
    app.innerHTML = `<div class="pbar"><a href="${backHref}">${u('exit')}</a><div class="track"><div style="transform:scaleX(${frac})"></div></div></div>
    <section class="qa qcard"><div class="qhead"><span class="pill soft">${u('soalDari', Math.min(qNo, qTotal), qTotal)}</span>${statusTxt}</div><h2>${esc(T(e[1]))}</h2>${body(e)}${whyPanel}</section>
    <footer class="bar ${done ? (right ? 'good' : 'bad') : ''}" aria-live="polite"><div>${msg}</div><button class="btn" id="go">${done ? u('next') : u('check')}</button></footer>`;

    app.querySelectorAll('[data-j]').forEach(x => x.onclick = () => { if (done) return; const j = +x.dataset.j; if (e[0] === 'c') sel = j; else if (e[0] === 'tf') tfSel = j === 1; else if (e[0] === 'ms') msSel.has(j) ? msSel.delete(j) : msSel.add(j); draw(); });
    app.querySelectorAll('[data-a]').forEach(x => x.onclick = () => { if (!done) { tk.push(+x.dataset.a); draw(); } });
    app.querySelectorAll('[data-r]').forEach(x => x.onclick = () => { if (!done) { tk = tk.filter(j => j != +x.dataset.r); draw(); } });
    app.querySelectorAll('[data-b]').forEach(x => x.onclick = () => { if (!done) { bugSel = +x.dataset.b; draw(); } });
    app.querySelectorAll('[data-l]').forEach(x => x.onclick = () => { if (done || mMatched.has(+x.dataset.l)) return; mLeft = +x.dataset.l; mBad = null; draw(); });
    app.querySelectorAll('[data-r2]').forEach(x => x.onclick = () => {
      if (done || mLeft < 0 || mMatched.has(+x.dataset.r2)) return;
      const r = +x.dataset.r2;
      if (r === mLeft) { mMatched.add(r); mLeft = -1; mBad = null; }
      else { mMistakes++; mBad = [mLeft, mRightOrder.indexOf(r)]; }
      draw();
    });
    const hb = $('#hintb'); if (hb) hb.onclick = () => { hintShown = true; anyHint = true; draw(); };
    app.querySelectorAll('.fblank').forEach(inp => { inp.oninput = () => vals[+inp.dataset.i] = inp.value; inp.onkeydown = ev => ev.key === 'Enter' && $('#go').click(); });
    const fi = $('#fi');
    if (fi) { fi.oninput = () => single = fi.value; fi.onkeydown = ev => ev.key === 'Enter' && !ev.shiftKey && $('#go').click(); if (!done) fi.focus(); }
    $('#go').onclick = () => {
      if (done) { pos++; initState(queue[pos] || {}); if (pos < queue.length) draw(); else fin(); return; }
      if (!canCheck(e)) { draw(); return; }
      right = checkRight(e); done = true;
      const st = stats[cur.qid] || (stats[cur.qid] = { tried: false });
      if (mode === 'lesson') {
        if (right) {
          let xp = 10;
          if (st.tried || hintShown) xp = 5;
          if (!st.tried) firstOk++;
          gained += xp; S.xp += xp; correctUnique.add(cur.qid);
        } else {
          anyWrong = true; S.wrong[cur.qid] = (S.wrong[cur.qid] || 0) + 1;
          if (!requeued.has(cur.qid) && !cur.isRetry) { requeued.add(cur.qid); queue.push({ ...cur, isRetry: true }); showRetryOnce = true; }
        }
      } else {
        if (right) { gained += 5; S.xp += 5; if (!st.tried) firstOk++; }
        else { anyWrong = true; S.wrong[cur.qid] = (S.wrong[cur.qid] || 0) + 1; }
      }
      st.tried = true; tick(); save(); chip(); draw(); $('#go') && $('#go').focus();
    };
  }

  function fin() {
    tick();
    if (mode === 'lesson') {
      const bonus = 5 + ((!anyWrong && !anyHint) ? 10 : 0);
      gained += bonus; S.xp += bonus;
      S.done[meta.lessonId] = 1;
      S.best[meta.lessonId] = Math.max(S.best[meta.lessonId] || 0, firstOk);
      save(); chip();
      const perfect = !anyWrong && !anyHint;
      app.innerHTML = `<section class="fin"><p class="eyebrow">${u('fin')}</p><h1>${u('score', firstOk, totalUnique)}</h1><p class="lead">${u('first', firstOk, totalUnique)}</p><p class="lead">${u('gain', gained, S.streak)}${perfect ? ' ' + u('perfect') : ''}</p><div style="margin-top:2rem"><a class="btn" href="#/t/${meta.lessonId}">${u('back', meta.langName || '')}</a><a class="ghost-btn" href="#/f/${meta.lessonId}">${u('rev')}</a> <a class="ghost-btn" href="#/r/${meta.langId || ''}">${u('mix')}</a></div></section>`;
    } else {
      save(); chip();
      app.innerHTML = `<section class="fin"><p class="eyebrow">${u('mix')}</p><h1>${u('score', firstOk, items.length)}</h1><p class="lead">${u('gain', gained, S.streak)}</p><div style="margin-top:2rem"><a class="btn" href="#/">${u('all')}</a>${meta.langId ? `<a class="ghost-btn" href="#/l/${meta.langId}">${u('back', meta.langName || '')}</a>` : ''}</div></section>`;
    }
  }
  if (queue.length) { initState(queue[0]); draw(); } else fin();
}

function lessonPractice(id) {
  const f = findLesson(id); if (!f) return home();
  const { lesson: x, lang: l } = f;
  const items = (x.e || []).map((e, i) => ({ e, qid: `${x.id}.e${i}`, lid: x.id }));
  runPractice(items, 'lesson', { lessonId: x.id, langId: l.id, langName: l.n });
}

function mixedItems(langId) {
  const pool = [];
  for (const l of LANGS) {
    if (langId && l.id !== langId) continue;
    for (const x of lessonsOf(l)) {
      if (!S.done[x.id]) continue;
      (x.e || []).forEach((e, i) => pool.push({ e, qid: `${x.id}.e${i}`, lid: x.id }));
    }
  }
  if (!pool.length) return [];
  const picked = [], rest = [...pool];
  while (picked.length < Math.min(10, pool.length) && rest.length) {
    const weights = rest.map(it => 1 + 2 * (S.wrong[it.qid] || 0));
    const tot = weights.reduce((a, b) => a + b, 0); let r = Math.random() * tot, idx = 0;
    for (let i = 0; i < rest.length; i++) { r -= weights[i]; if (r <= 0) { idx = i; break; } }
    picked.push(rest.splice(idx, 1)[0]);
  }
  // hindari 3 jenis sama berturut-turut bila memungkinkan
  const out = [];
  while (picked.length) {
    let idx = picked.findIndex(it => !(out.length >= 2 && out[out.length - 1].e[0] === it.e[0] && out[out.length - 2].e[0] === it.e[0]));
    if (idx < 0) idx = 0;
    out.push(picked.splice(idx, 1)[0]);
  }
  return out;
}
function mixedPage(langId) {
  const items = mixedItems(langId || null);
  const l = langId ? get(langId) : null;
  if (!items.length) {
    app.innerHTML = `<a class="back" href="${l ? '#/l/' + l.id : '#/'}">${l ? l.n : u('all')}</a><section class="fin"><p class="eyebrow">${u('mix')}</p><h1>${u('mixD')}</h1><p class="lead">${u('mixNone')}</p></section>`;
    return;
  }
  runPractice(items, 'mixed', { langId: langId || '', langName: l ? l.n : '' });
}

let fcKeyHandler = null;
function cardsPage(param) {
  let cards = [], titleBack = '#/', langObj = null;
  const lg = get(param);
  if (lg) {
    langObj = lg; titleBack = `#/l/${lg.id}`;
    cards = lessonsOf(lg).flatMap(x => (x.k || []).map((k, ci) => ({ k, key: `${x.id}.k${ci}` })));
  } else {
    const f = findLesson(param); if (!f) return home();
    langObj = f.lang; titleBack = `#/t/${f.lesson.id}`;
    cards = (f.lesson.k || []).map((k, ci) => ({ k, key: `${f.lesson.id}.k${ci}` }));
  }
  cards.sort((a, b) => (S.box[a.key] || 0) - (S.box[b.key] || 0));
  let n = 0, flip = false;
  function flipCard() {
    if (flip) return; flip = true;
    const el = $('#fc'); if (el) { el.classList.add('flipped'); el.setAttribute('aria-label', u('a')); }
    const g = $('#grade'); if (g) g.hidden = false;
    const h = $('#fchint'); if (h) h.hidden = true;
  }
  if (fcKeyHandler) removeEventListener('keydown', fcKeyHandler);
  fcKeyHandler = ev => { if (ev.code === 'Space' && !ev.repeat && !flip) { ev.preventDefault(); flipCard(); } };
  addEventListener('keydown', fcKeyHandler);
  function draw() {
    if (n >= cards.length) {
      if (fcKeyHandler) { removeEventListener('keydown', fcKeyHandler); fcKeyHandler = null; }
      app.innerHTML = `<section class="fin"><p class="eyebrow">${u('sess')}</p><h1>${u('revd', cards.length)}</h1><p class="lead">${u('note')}</p><div style="margin-top:2rem"><a class="btn" href="${titleBack}">${u('back', langObj ? langObj.n : '')}</a></div></section>`; return;
    }
    const c = cards[n];
    app.innerHTML = `<div class="pbar"><a href="${titleBack}">${u('exit')}</a><div class="track"><div style="transform:scaleX(${cards.length ? n / cards.length : 0})"></div></div></div>
    <div class="fcscene"><button class="fc3d" id="fc" aria-label="${u('q')}">
      <span class="fcface ffront"><span class="fclabel">${u('q')}</span><p>${esc(T(c.k[0]))}</p><span class="fctap">${u('flip')}</span></span>
      <span class="fcface fback"><span class="fclabel">${u('a')}</span><p>${esc(T(c.k[1]))}</p></span>
    </button></div>
    <div class="two" id="grade" hidden><button class="ghost-btn" data-r="0">${u('forgot')}</button><button class="btn" data-r="1">${u('know')}</button></div>
    <p class="hint" id="fchint">${u('flip')}</p>`;
    $('#fc').onclick = flipCard;
    app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
      S.box[c.key] = +b.dataset.r ? Math.min(3, (S.box[c.key] || 0) + 1) : 0;
      S.xp += 2; tick(); save(); chip(); n++; flip = false; draw();
    });
  }
  draw();
}

function route() {
  if (fcKeyHandler) { removeEventListener('keydown', fcKeyHandler); fcKeyHandler = null; }
  const parts = location.hash.replace(/^#/, '').split('/').filter(Boolean); // ['l','js'] dst
  statics(); chip();
  app.classList.remove('pgenter'); void app.offsetWidth; // ulang animasi masuk tiap pindah halaman
  try {
    if (!parts.length) { scrollTo(0, 0); return home(); }
    const [r, a, b] = parts;
    if (r === 't' && b !== undefined) { location.hash = a ? `#/l/${a}` : '#/'; return; } // rute lama numerik
    if (r === 'p' && b !== undefined) { location.hash = a ? `#/l/${a}` : '#/'; return; }
    scrollTo(0, 0);
    if (r === 'l') return langPage(a);
    if (r === 't') return lessonPage(a);
    if (r === 'p') return lessonPractice(a);
    if (r === 'f') return cardsPage(a);
    if (r === 'r') return mixedPage(a || null);
    return home();
  } catch (e) { console.error(e); return home(); }
  finally { app.classList.add('pgenter'); clearTimeout(route._t); route._t = setTimeout(() => app.classList.remove('pgenter'), 700); }
}
document.querySelectorAll('#seg button').forEach(b => b.onclick = () => { LI = CODES.indexOf(b.dataset.l); localStorage.setItem('kc_lang', b.dataset.l); route(); });
document.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { localStorage.setItem('kc_theme', b.dataset.th); applyTheme(); });
if (themeMQ.addEventListener) themeMQ.addEventListener('change', () => { if ((localStorage.getItem('kc_theme') || 'system') === 'system') applyTheme(); });
applyTheme();
$('#sync').onclick = () => { $('#ex').value = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); $('#msg').textContent = ''; $('#dlg').showModal(); };
$('#cp').onclick = () => { navigator.clipboard.writeText($('#ex').value); $('#msg').textContent = u('copied'); };
$('#imp').onclick = () => {
  try {
    const v = JSON.parse(decodeURIComponent(escape(atob($('#im').value.trim()))));
    if (typeof v.xp != 'number') throw 0;
    S = migrate(v); save(); $('#dlg').close(); route();
  } catch (e) { $('#msg').textContent = u('bad'); }
};
addEventListener('hashchange', route); route();
