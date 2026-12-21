// Learning Language v2 — mesin latihan 11 jenis soal, migrasi progres, latihan campuran.
const $ = s => document.querySelector(s), app = $('#app'), K = 'kalcode', CODES = ['id', 'en', 'jp'];
const LEN = { c: 5, tf: 4, ms: 5, o: 4, p: 4, f: 5, out: 5, bug: 5, fix: 5, m: 4, w: 4 };
const OLD = { js: ['js-u1-l1', 'js-u4-l1'], ts: ['ts-u1-l1', 'ts-u6-l1'], rs: ['rs-u1-l1', 'rs-u4-l1'], cpp: ['cpp-u1-l1', 'cpp-u4-l1'], cs: ['cs-u1-l1', 'cs-u4-l1'], go: ['go-u1-l1', 'go-u4-l1'] };

function defState(o) {
  o.tot = (o.tot && typeof o.tot === 'object') ? o.tot : { ok: 0, cards: 0 };
  if (typeof o.tot.ok !== 'number') o.tot.ok = 0;
  if (typeof o.tot.cards !== 'number') o.tot.cards = 0;
  o.perfect = (o.perfect && typeof o.perfect === 'object') ? o.perfect : {};
  o.days = (o.days && typeof o.days === 'object') ? o.days : {};
  o.today = (o.today && typeof o.today === 'object') ? o.today : { d: '', q: 0, ok: 0, c: 0, l: 0 };
  if (typeof o.goal !== 'number' || !o.goal) o.goal = 20;
  o.ach = (o.ach && typeof o.ach === 'object') ? o.ach : {};
  o.notes = (o.notes && typeof o.notes === 'object') ? o.notes : {};
  o.bm = (o.bm && typeof o.bm === 'object') ? o.bm : {};
  o.certs = (o.certs && typeof o.certs === 'object') ? o.certs : {};
  if (typeof o.maxStreak !== 'number') o.maxStreak = o.streak || 0;
  if (typeof o.lastLang !== 'string') o.lastLang = '';
  o.qt = (o.qt && typeof o.qt === 'object') ? o.qt : {};
  o.exam = (o.exam && typeof o.exam === 'object') ? o.exam : {};
  o.daily = (o.daily && typeof o.daily === 'object') ? o.daily : {};
  o.hist = Array.isArray(o.hist) ? o.hist.slice(-60) : [];
  return o;
}
function migrate(S) {
  if (!S || typeof S !== 'object') S = {};
  if (S.v === 2) return defState({ xp: S.xp || 0, streak: S.streak || 0, last: S.last || '', done: S.done || {}, box: S.box || {}, wrong: S.wrong || {}, best: S.best || {}, name: typeof S.name === 'string' ? S.name : '', level: (S.level && typeof S.level === 'object') ? S.level : {}, tot: S.tot, perfect: S.perfect, days: S.days, today: S.today, goal: S.goal, ach: S.ach, notes: S.notes, bm: S.bm, certs: S.certs, maxStreak: S.maxStreak, lastLang: S.lastLang, qt: S.qt, exam: S.exam, daily: S.daily, hist: S.hist, v: 2 });
  const n = { v: 2, xp: S.xp || 0, streak: S.streak || 0, last: S.last || '', done: {}, box: {}, wrong: {}, best: {}, name: '', level: {} };
  for (const id in OLD) OLD[id].forEach((lid, i) => { if (S.done && S.done[id + i]) n.done[lid] = 1; });
  for (const k in S.box || {}) { const m = k.match(/^([a-z]+)(\d+)\.(\d+)$/); if (m && OLD[m[1]] && OLD[m[1]][+m[2]]) n.box[`${OLD[m[1]][+m[2]]}.k${m[3]}`] = S.box[k]; }
  return defState(n);
}
let S = migrate(JSON.parse(localStorage.getItem(K) || 'null'));
save0();
function save0() { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} }

// Bahasa UI: pilihan user (kc_lang) → kalau belum pernah pilih, deteksi dari bahasa browser.
function detectLang() {
  const saved = localStorage.getItem('kc_lang');
  if (CODES.includes(saved)) return CODES.indexOf(saved);
  const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
  for (const raw of list) {
    const c = String(raw || '').toLowerCase();
    if (c.startsWith('id') || c.startsWith('in')) return 0; // 'in' = kode lama bahasa Indonesia
    if (c.startsWith('en')) return 1;
    if (c.startsWith('ja')) return 2;
  }
  return 1; // bahasa lain → Inggris
}
let LI = detectLang();
const T = x => Array.isArray(x) ? (x[LI] ?? x[0]) : x;
const u = (k, ...a) => { const v = UI[k]; return T(typeof v == 'function' ? v(...a) : v); };
const save = save0;
// --- progres, level per bahasa, dan status tersimpan untuk popup keluar ---
function stateHash() { const s = JSON.stringify(S); let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return String(h); }
function exportCode() { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); }
function hasProgress() { return S.xp > 0 || Object.keys(S.done).length > 0; }
function isDirty() { return hasProgress() && localStorage.getItem('kc_saved') !== stateHash(); }
function markSaved() { try { localStorage.setItem('kc_saved', stateHash()); } catch (e) {} }
const START_UNIT = [1, 2, 4, 6, 7];
const lvlName = n => u('lvl' + Math.max(0, Math.min(4, n | 0)));
function myLevel(langId) { const l = S.level && S.level[langId]; return l && typeof l.level === 'number' ? l.level : null; }
const day = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return day(d); };
const alive = () => S.last === day() || S.last === ago(1);
const tick = () => { const t = day(); if (S.last === t) return; S.streak = S.last === ago(1) ? S.streak + 1 : 1; S.last = t; if (S.streak > (S.maxStreak || 0)) S.maxStreak = S.streak; };
// ---------- Sistem belajar: level XP, target harian, misi, pencapaian ----------
const XP_LV = [0, 150, 500, 1200, 3000];
function xpLevel(xp) { let n = 1; for (let i = 0; i < XP_LV.length; i++) if (xp >= XP_LV[i]) n = i + 1; return n; }
function xpNext(xp) { const n = xpLevel(xp); return n >= 5 ? 0 : XP_LV[n]; }
function ensureToday() { const t = day(); if (!S.today || S.today.d !== t) S.today = { d: t, q: 0, ok: 0, c: 0, l: 0 }; return S.today; }
function bumpDay(n) { const t = day(); S.days[t] = (S.days[t] || 0) + n; }
function langCount() { const st = new Set(); for (const k of Object.keys(S.done)) { const l = langOfLesson(k); if (l) st.add(l); } return st.size; }
const achDefs = [
  ['first', () => Object.keys(S.done).length >= 1],
  ['ten', () => Object.keys(S.done).length >= 10],
  ['fifty', () => Object.keys(S.done).length >= 50],
  ['hundred', () => Object.keys(S.done).length >= 100],
  ['all', () => Object.keys(S.done).length >= 288],
  ['st3', () => Math.max(S.maxStreak || 0, alive() ? S.streak : 0) >= 3],
  ['st7', () => Math.max(S.maxStreak || 0, alive() ? S.streak : 0) >= 7],
  ['st30', () => Math.max(S.maxStreak || 0, alive() ? S.streak : 0) >= 30],
  ['perfect', () => Object.keys(S.perfect).length >= 1],
  ['xp100', () => S.xp >= 100],
  ['xp1000', () => S.xp >= 1000],
  ['xp5000', () => S.xp >= 5000],
  ['poly2', () => langCount() >= 2],
  ['poly5', () => langCount() >= 5],
  ['poly12', () => langCount() >= 12],
  ['finisher', () => LANGMETA.some(m => doneCountMeta(m) >= m.lc)],
  ['card100', () => (S.tot.cards || 0) >= 100],
  ['right100', () => (S.tot.ok || 0) >= 100],
  ['note', () => Object.keys(S.notes).length >= 1],
  ['bm', () => Object.keys(S.bm).length >= 1],
  ['exam', () => LANGMETA.some(m => S.exam[m.id] && S.exam[m.id].best >= 70)],
  ['exam90', () => LANGMETA.some(m => S.exam[m.id] && S.exam[m.id].best >= 90)],
  ['daily', () => !!(S.daily && S.daily.d === day() && S.daily.ok >= 5)],
];
function checkAch() {
  const got = [];
  for (const [id, f] of achDefs) {
    if (S.ach[id]) continue;
    let ok = false; try { ok = !!f(); } catch (e) { }
    if (ok) { S.ach[id] = day(); got.push(id); }
  }
  for (const m of LANGMETA) if (!S.certs[m.id] && doneCountMeta(m) >= m.lc) S.certs[m.id] = day();
  return got;
}
let toastT = null;
function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600);
}
function achGot(list) { if (list.length) save(); for (const id of list) toast(u('achGot', T(UI['ach_' + id] || id))); }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const code = s => `<pre><code>${esc(s)}</code></pre>`;
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).replace(/"/g, "'").replace(/\s+/g, ' ').trim()
  .replace(/\s*([()[\]{},;:.=+\-*/%<>!&|?^~])\s*/g, '$1').replace(/;$/, '');
// Ikon logo bahasa (path SVG 24x24 dari Simple Icons, CC0). Diwarnai lewat currentColor.
const LANGICON={js:'M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z',ts:'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z',rs:'M23.8346 11.7033l-1.0073-.6236a13.7268 13.7268 0 00-.0283-.2936l.8656-.8069a.3483.3483 0 00-.1154-.578l-1.1066-.414a8.4958 8.4958 0 00-.087-.2856l.6904-.9587a.3462.3462 0 00-.2257-.5446l-1.1663-.1894a9.3574 9.3574 0 00-.1407-.2622l.49-1.0761a.3437.3437 0 00-.0274-.3361.3486.3486 0 00-.3006-.154l-1.1845.0416a6.7444 6.7444 0 00-.1873-.2268l.2723-1.153a.3472.3472 0 00-.417-.4172l-1.1532.2724a14.0183 14.0183 0 00-.2278-.1873l.0415-1.1845a.3442.3442 0 00-.49-.328l-1.076.491c-.0872-.0476-.1742-.0952-.2623-.1407l-.1903-1.1673A.3483.3483 0 0016.256.955l-.9597.6905a8.4867 8.4867 0 00-.2855-.086l-.414-1.1066a.3483.3483 0 00-.5781-.1154l-.8069.8666a9.2936 9.2936 0 00-.2936-.0284L12.2946.1683a.3462.3462 0 00-.5892 0l-.6236 1.0073a13.7383 13.7383 0 00-.2936.0284L9.9803.3374a.3462.3462 0 00-.578.1154l-.4141 1.1065c-.0962.0274-.1903.0567-.2855.086L7.744.955a.3483.3483 0 00-.5447.2258L7.009 2.348a9.3574 9.3574 0 00-.2622.1407l-1.0762-.491a.3462.3462 0 00-.49.328l.0416 1.1845a7.9826 7.9826 0 00-.2278.1873L3.8413 3.425a.3472.3472 0 00-.4171.4171l.2713 1.1531c-.0628.075-.1255.1509-.1863.2268l-1.1845-.0415a.3462.3462 0 00-.328.49l.491 1.0761a9.167 9.167 0 00-.1407.2622l-1.1662.1894a.3483.3483 0 00-.2258.5446l.6904.9587a13.303 13.303 0 00-.087.2855l-1.1065.414a.3483.3483 0 00-.1155.5781l.8656.807a9.2936 9.2936 0 00-.0283.2935l-1.0073.6236a.3442.3442 0 000 .5892l1.0073.6236c.008.0982.0182.1964.0283.2936l-.8656.8079a.3462.3462 0 00.1155.578l1.1065.4141c.0273.0962.0567.1914.087.2855l-.6904.9587a.3452.3452 0 00.2268.5447l1.1662.1893c.0456.088.0922.1751.1408.2622l-.491 1.0762a.3462.3462 0 00.328.49l1.1834-.0415c.0618.0769.1235.1528.1873.2277l-.2713 1.1541a.3462.3462 0 00.4171.4161l1.153-.2713c.075.0638.151.1255.2279.1863l-.0415 1.1845a.3442.3442 0 00.49.327l1.0761-.49c.087.0486.1741.0951.2622.1407l.1903 1.1662a.3483.3483 0 00.5447.2268l.9587-.6904a9.299 9.299 0 00.2855.087l.414 1.1066a.3452.3452 0 00.5781.1154l.8079-.8656c.0972.0111.1954.0203.2936.0294l.6236 1.0073a.3472.3472 0 00.5892 0l.6236-1.0073c.0982-.0091.1964-.0183.2936-.0294l.8069.8656a.3483.3483 0 00.578-.1154l.4141-1.1066a8.4626 8.4626 0 00.2855-.087l.9587.6904a.3452.3452 0 00.5447-.2268l.1903-1.1662c.088-.0456.1751-.0931.2622-.1407l1.0762.49a.3472.3472 0 00.49-.327l-.0415-1.1845a6.7267 6.7267 0 00.2267-.1863l1.1531.2713a.3472.3472 0 00.4171-.416l-.2713-1.1542c.0628-.0749.1255-.1508.1863-.2278l1.1845.0415a.3442.3442 0 00.328-.49l-.49-1.076c.0475-.0872.0951-.1742.1407-.2623l1.1662-.1893a.3483.3483 0 00.2258-.5447l-.6904-.9587.087-.2855 1.1066-.414a.3462.3462 0 00.1154-.5781l-.8656-.8079c.0101-.0972.0202-.1954.0283-.2936l1.0073-.6236a.3442.3442 0 000-.5892zm-6.7413 8.3551a.7138.7138 0 01.2986-1.396.714.714 0 11-.2997 1.396zm-.3422-2.3142a.649.649 0 00-.7715.5l-.3573 1.6685c-1.1035.501-2.3285.7795-3.6193.7795a8.7368 8.7368 0 01-3.6951-.814l-.3574-1.6684a.648.648 0 00-.7714-.499l-1.473.3158a8.7216 8.7216 0 01-.7613-.898h7.1676c.081 0 .1356-.0141.1356-.088v-2.536c0-.074-.0536-.0881-.1356-.0881h-2.0966v-1.6077h2.2677c.2065 0 1.1065.0587 1.394 1.2088.0901.3533.2875 1.5044.4232 1.8729.1346.413.6833 1.2381 1.2685 1.2381h3.5716a.7492.7492 0 00.1296-.0131 8.7874 8.7874 0 01-.8119.9526zM6.8369 20.024a.714.714 0 11-.2997-1.396.714.714 0 01.2997 1.396zM4.1177 8.9972a.7137.7137 0 11-1.304.5791.7137.7137 0 011.304-.579zm-.8352 1.9813l1.5347-.6824a.65.65 0 00.33-.8585l-.3158-.7147h1.2432v5.6025H3.5669a8.7753 8.7753 0 01-.2834-3.348zm6.7343-.5437V8.7836h2.9601c.153 0 1.0792.1772 1.0792.8697 0 .575-.7107.7815-1.2948.7815zm10.7574 1.4862c0 .2187-.008.4363-.0243.651h-.9c-.09 0-.1265.0586-.1265.1477v.413c0 .973-.5487 1.1846-1.0296 1.2382-.4576.0517-.9648-.1913-1.0275-.4717-.2704-1.5186-.7198-1.8436-1.4305-2.4034.8817-.5599 1.799-1.386 1.799-2.4915 0-1.1936-.819-1.9458-1.3769-2.3153-.7825-.5163-1.6491-.6195-1.883-.6195H5.4682a8.7651 8.7651 0 014.907-2.7699l1.0974 1.151a.648.648 0 00.9182.0213l1.227-1.1743a8.7753 8.7753 0 016.0044 4.2762l-.8403 1.8982a.652.652 0 00.33.8585l1.6178.7188c.0283.2875.0425.577.0425.8717zm-9.3006-9.5993a.7128.7128 0 11.984 1.0316.7137.7137 0 01-.984-1.0316zm8.3389 6.71a.7107.7107 0 01.9395-.3625.7137.7137 0 11-.9405.3635z',cpp:'M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.11c-3.92 0-7.109-3.19-7.109-7.11 0-3.92 3.19-7.11 7.11-7.11a7.133 7.133 0 016.156 3.553l-3.076 1.78a3.567 3.567 0 00-3.08-1.78A3.56 3.56 0 008.444 12 3.56 3.56 0 0012 15.555a3.57 3.57 0 003.08-1.778l3.078 1.78A7.135 7.135 0 0112 19.11zm7.11-6.715h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z',cs:'M1.194 7.543v8.913c0 1.103.588 2.122 1.544 2.674l7.718 4.456a3.086 3.086 0 0 0 3.088 0l7.718-4.456a3.087 3.087 0 0 0 1.544-2.674V7.543a3.084 3.084 0 0 0-1.544-2.673L13.544.414a3.086 3.086 0 0 0-3.088 0L2.738 4.87a3.085 3.085 0 0 0-1.544 2.673Zm5.403 2.914v3.087a.77.77 0 0 0 .772.772.773.773 0 0 0 .772-.772.773.773 0 0 1 1.317-.546.775.775 0 0 1 .226.546 2.314 2.314 0 1 1-4.631 0v-3.087c0-.615.244-1.203.679-1.637a2.312 2.312 0 0 1 3.274 0c.434.434.678 1.023.678 1.637a.769.769 0 0 1-.226.545.767.767 0 0 1-1.091 0 .77.77 0 0 1-.226-.545.77.77 0 0 0-.772-.772.771.771 0 0 0-.772.772Zm12.35 3.087a.77.77 0 0 1-.772.772h-.772v.772a.773.773 0 0 1-1.544 0v-.772h-1.544v.772a.773.773 0 0 1-1.317.546.775.775 0 0 1-.226-.546v-.772H12a.771.771 0 1 1 0-1.544h.772v-1.543H12a.77.77 0 1 1 0-1.544h.772v-.772a.773.773 0 0 1 1.317-.546.775.775 0 0 1 .226.546v.772h1.544v-.772a.773.773 0 0 1 1.544 0v.772h.772a.772.772 0 0 1 0 1.544h-.772v1.543h.772a.776.776 0 0 1 .772.772Zm-3.088-2.315h-1.544v1.543h1.544v-1.543Z',go:'M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514-.176.046-.187.058-.34-.117-.174-.199-.303-.327-.548-.444-.737-.362-1.45-.257-2.115.175-.795.514-1.204 1.274-1.192 2.22.011.935.654 1.706 1.577 1.835.795.105 1.46-.175 1.987-.77.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35.152-.362.432-.97.596-1.274a.315.315 0 01.292-.187h4.253c-.023.316-.023.631-.07.947a4.983 4.983 0 01-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986-1.145.152-2.209-.07-3.143-.77-.865-.655-1.356-1.52-1.484-2.595-.152-1.274.222-2.419.993-3.424.83-1.086 1.928-1.776 3.272-2.02 1.098-.2 2.15-.07 3.096.571.62.41 1.063.97 1.356 1.648.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.665 3.665 0 01-1.262-2.255c-.21-1.32.152-2.489.947-3.529.853-1.122 1.881-1.706 3.272-1.95 1.192-.21 2.314-.095 3.33.595.923.63 1.496 1.484 1.648 2.605.198 1.578-.257 2.863-1.344 3.962-.771.783-1.718 1.273-2.805 1.495-.315.06-.63.07-.934.106zm2.78-4.72c-.011-.153-.011-.27-.034-.387-.21-1.157-1.274-1.81-2.384-1.554-1.087.245-1.788.935-2.045 2.033-.21.912.234 1.835 1.075 2.21.643.28 1.285.244 1.905-.07.923-.48 1.425-1.228 1.484-2.233z',py:'M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z',java:'M11.915 0 11.7.215C9.515 2.4 7.47 6.39 6.046 10.483c-1.064 1.024-3.633 2.81-3.711 3.551-.093.87 1.746 2.611 1.55 3.235-.198.625-1.304 1.408-1.014 1.939.1.188.823.011 1.277-.491a13.389 13.389 0 0 0-.017 2.14c.076.906.27 1.668.643 2.232.372.563.956.911 1.667.911.397 0 .727-.114 1.024-.264.298-.149.571-.33.91-.5.68-.34 1.634-.666 3.53-.604 1.903.062 2.872.39 3.559.704.687.314 1.15.664 1.925.664.767 0 1.395-.336 1.807-.9.412-.563.631-1.33.72-2.24.06-.623.055-1.32 0-2.066.454.45 1.117.604 1.213.424.29-.53-.816-1.314-1.013-1.937-.198-.624 1.642-2.366 1.549-3.236-.08-.748-2.707-2.568-3.748-3.586C16.428 6.374 14.308 2.394 12.13.215zm.175 6.038a2.95 2.95 0 0 1 2.943 2.942 2.95 2.95 0 0 1-2.943 2.943A2.95 2.95 0 0 1 9.148 8.98a2.95 2.95 0 0 1 2.942-2.942zM8.685 7.983a3.515 3.515 0 0 0-.145.997c0 1.951 1.6 3.55 3.55 3.55 1.95 0 3.55-1.598 3.55-3.55 0-.329-.046-.648-.132-.951.334.095.64.208.915.336a42.699 42.699 0 0 1 2.042 5.829c.678 2.545 1.01 4.92.846 6.607-.082.844-.29 1.51-.606 1.94-.315.431-.713.651-1.315.651-.593 0-.932-.27-1.673-.61-.741-.338-1.825-.694-3.792-.758-1.974-.064-3.073.293-3.821.669-.375.188-.659.373-.911.5s-.466.2-.752.2c-.53 0-.876-.209-1.16-.64-.285-.43-.474-1.101-.545-1.948-.141-1.693.176-4.069.823-6.614a43.155 43.155 0 0 1 1.934-5.783c.348-.167.749-.31 1.192-.425zm-3.382 4.362a.216.216 0 0 1 .13.031c-.166.56-.323 1.116-.463 1.665a33.849 33.849 0 0 0-.547 2.555 3.9 3.9 0 0 0-.2-.39c-.58-1.012-.914-1.642-1.16-2.08.315-.24 1.679-1.755 2.24-1.781zm13.394.01c.562.027 1.926 1.543 2.24 1.783-.246.438-.58 1.068-1.16 2.08a4.428 4.428 0 0 0-.163.309 32.354 32.354 0 0 0-.562-2.49 40.579 40.579 0 0 0-.482-1.652.216.216 0 0 1 .127-.03z',kt:'M24 24H0V0h24L12 12Z',php:'M7.01 10.207h-.944l-.515 2.648h.838c.556 0 .97-.105 1.242-.314.272-.21.455-.559.55-1.049.092-.47.05-.802-.124-.995-.175-.193-.523-.29-1.047-.29zM12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12c0-3.486-5.373-6.312-12-6.312zm-3.26 7.451c-.261.25-.575.438-.917.551-.336.108-.765.164-1.285.164H5.357l-.327 1.681H3.652l1.23-6.326h2.65c.797 0 1.378.209 1.744.628.366.418.476 1.002.33 1.752a2.836 2.836 0 0 1-.305.847c-.143.255-.33.49-.561.703zm4.024.715l.543-2.799c.063-.318.039-.536-.068-.651-.107-.116-.336-.174-.687-.174H11.46l-.704 3.625H9.388l1.23-6.327h1.367l-.327 1.682h1.218c.767 0 1.295.134 1.586.401s.378.7.263 1.299l-.572 2.944h-1.389zm7.597-2.265a2.782 2.782 0 0 1-.305.847c-.143.255-.33.49-.561.703a2.44 2.44 0 0 1-.917.551c-.336.108-.765.164-1.286.164h-1.18l-.327 1.682h-1.378l1.23-6.326h2.649c.797 0 1.378.209 1.744.628.366.417.477 1.001.331 1.751zM17.766 10.207h-.943l-.516 2.648h.838c.557 0 .971-.105 1.242-.314.272-.21.455-.559.551-1.049.092-.47.049-.802-.125-.995s-.524-.29-1.047-.29z',swift:'M7.508 0c-.287 0-.573 0-.86.002-.241.002-.483.003-.724.01-.132.003-.263.009-.395.015A9.154 9.154 0 0 0 4.348.15 5.492 5.492 0 0 0 2.85.645 5.04 5.04 0 0 0 .645 2.848c-.245.48-.4.972-.495 1.5-.093.52-.122 1.05-.136 1.576a35.2 35.2 0 0 0-.012.724C0 6.935 0 7.221 0 7.508v8.984c0 .287 0 .575.002.862.002.24.005.481.012.722.014.526.043 1.057.136 1.576.095.528.25 1.02.495 1.5a5.03 5.03 0 0 0 2.205 2.203c.48.244.97.4 1.498.495.52.093 1.05.124 1.576.138.241.007.483.009.724.01.287.002.573.002.86.002h8.984c.287 0 .573 0 .86-.002.241-.001.483-.003.724-.01a10.523 10.523 0 0 0 1.578-.138 5.322 5.322 0 0 0 1.498-.495 5.035 5.035 0 0 0 2.203-2.203c.245-.48.4-.972.495-1.5.093-.52.124-1.05.138-1.576.007-.241.009-.481.01-.722.002-.287.002-.575.002-.862V7.508c0-.287 0-.573-.002-.86a33.662 33.662 0 0 0-.01-.724 10.5 10.5 0 0 0-.138-1.576 5.328 5.328 0 0 0-.495-1.5A5.039 5.039 0 0 0 21.152.645 5.32 5.32 0 0 0 19.654.15a10.493 10.493 0 0 0-1.578-.138 34.98 34.98 0 0 0-.722-.01C17.067 0 16.779 0 16.492 0H7.508zm6.035 3.41c4.114 2.47 6.545 7.162 5.549 11.131-.024.093-.05.181-.076.272l.002.001c2.062 2.538 1.5 5.258 1.236 4.745-1.072-2.086-3.066-1.568-4.088-1.043a6.803 6.803 0 0 1-.281.158l-.02.012-.002.002c-2.115 1.123-4.957 1.205-7.812-.022a12.568 12.568 0 0 1-5.64-4.838c.649.48 1.35.902 2.097 1.252 3.019 1.414 6.051 1.311 8.197-.002C9.651 12.73 7.101 9.67 5.146 7.191a10.628 10.628 0 0 1-1.005-1.384c2.34 2.142 6.038 4.83 7.365 5.576C8.69 8.408 6.208 4.743 6.324 4.86c4.436 4.47 8.528 6.996 8.528 6.996.154.085.27.154.36.213.085-.215.16-.437.224-.668.708-2.588-.09-5.548-1.893-7.992z',dart:'M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895zm.679.679v11.787c.002.543.021 1.024.498 1.508L10.204 23h8.533v-4.263L4.784 4.784zm12.055-.678c-.899-.896-1.809-1.78-2.74-2.643-.302-.267-.567-.468-1.07-.462-.37.014-.87.195-.87.195L6.341 4.105l10.498.001z'};
const langIcon = l => '<svg class="lic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (LANGICON[l.id] || '') + '"/></svg>';
const get = id => LANGS.find(x => x.id == id);
const lessonsOf = l => (l.units || []).flatMap(un => (un.ls || []).map(x => ({ ...x, __unit: un })));
const langOfLesson = id => { const m = /^([a-z]+)-u\d+-l\d+$/.exec(String(id || '')); return m ? m[1] : null; };
const LANGLOAD = {};
function loadLang(id) {
  if (!id || !LANGMETA.some(x => x.id === id)) return Promise.resolve(null);
  if (get(id)) return Promise.resolve(get(id));
  if (LANGLOAD[id]) return LANGLOAD[id];
  LANGLOAD[id] = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = 'data/' + id + '.js'; s.async = true;
    s.onload = () => { const l = get(id); l ? res(l) : rej(new Error('data ' + id + ' kosong')); };
    s.onerror = () => { LANGLOAD[id] = null; rej(new Error('gagal memuat data ' + id)); };
    document.head.appendChild(s);
  });
  return LANGLOAD[id];
}
function findLesson(id) {
  for (const l of LANGS) { const f = lessonsOf(l).find(x => x.id === id); if (f) return { lesson: f, lang: l }; }
  return null;
}
const doneCountMeta = m => Object.keys(S.done).filter(k => k.startsWith(m.id + '-')).length;
const FLAME = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.61a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 011.925-1.545 3.75 3.75 0 013.255 1.717z"/></svg>';
const SND_ON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM18.584 5.106a.75.75 0 011.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 11-1.06-1.06 8.25 8.25 0 000-11.668.75.75 0 010-1.06z"/><path d="M15.932 7.757a.75.75 0 011.061 0 6 6 0 010 8.486.75.75 0 01-1.06-1.06 4.5 4.5 0 000-6.366.75.75 0 010-1.06z"/></svg>';
const SND_OFF = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 001.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06zM17.78 9.22a.75.75 0 10-1.06 1.06L18.44 12l-1.72 1.72a.75.75 0 001.06 1.06l1.72-1.72 1.72 1.72a.75.75 0 101.06-1.06L20.56 12l1.72-1.72a.75.75 0 00-1.06-1.06l-1.72 1.72-1.72-1.72z"/></svg>';
// Sound effect sederhana lewat Web Audio (tanpa file). Default nyala; bisa dimatikan lewat tombol.
let AC = null;
const sndOn = () => localStorage.getItem('kc_snd') !== '0';
function beep(seq) {
  if (!sndOn()) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    let t = AC.currentTime;
    for (const [freq, dur, type, vol] of seq) {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol || .12, t + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + dur + .02); t += dur * .85;
    }
  } catch (e) { }
}
const sfxOk = () => beep([[660, .12, 'sine', .11], [880, .18, 'sine', .11]]);
const sfxNo = () => beep([[220, .16, 'square', .07], [160, .22, 'square', .07]]);
const sfxFin = () => beep([[523, .12], [659, .12], [784, .12], [1046, .25]]);
const sfxTap = () => beep([[520, .05, 'sine', .05]]);
const TROPHY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.453 7.453 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52a6.003 6.003 0 017.952 7.048M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-7.951 7.048m0 0a6.726 6.726 0 01-2.749 1.35m0 0a13.764 13.764 0 01-3.63 1.5m0 0a13.729 13.729 0 01-4.729 1.15m0 0a11.638 11.638 0 01-1.838-.123"/></svg>';
function applySnd() { const b = $('#snd'); if (!b) return; b.innerHTML = (sndOn() ? SND_ON : SND_OFF) + '<span>' + esc(u(sndOn() ? 'sndOn' : 'sndOff')) + '</span>'; b.setAttribute('aria-pressed', String(sndOn())); }
const chip = () => $('#chip').innerHTML = FLAME + '<span>' + esc(u('days', alive() ? S.streak : 0)) + '</span>';
const MEICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>';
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
  applyTheme(); applySnd();
  const bl = $('#boardLink'); if (bl) bl.innerHTML = TROPHY + '<span>' + esc(u('board')) + '</span>';
  const ml = $('#meLink'); if (ml) ml.innerHTML = MEICON + '<span>' + esc(u('meNav')) + '</span>';
  document.documentElement.lang = ['id', 'en', 'ja'][LI]; document.title = u('title');
  document.querySelectorAll('[data-k]').forEach(e => e.textContent = u(e.dataset.k));
  document.querySelectorAll('#seg button').forEach(b => b.classList.toggle('on', b.dataset.l == CODES[LI]));
}

function home() {
  const totalLessons = LANGMETA.reduce((a, m) => a + m.lc, 0);
  const totalQ = LANGMETA.reduce((a, m) => a + m.q, 0);
  const totalCards = LANGMETA.reduce((a, m) => a + m.k, 0);
  const anyDone = Object.keys(S.done).length > 0;
  const cont = anyDone ? continueInfo() : null;
  const td = ensureToday();
  const gw = S.goal || 20;
  app.innerHTML = `<section class="hero"><p class="eyebrow">${u('tag')}</p><h1>${u('h1a')}<span>${u('h1b')}</span></h1><p class="lead">${u('lead')}</p>
  <div class="herocta">${anyDone ? `<a class="btn" href="#/r">${u('mix')}</a>` : `<span class="hintpill">${u('mixNone')}</span>`}<a class="ghost-btn" href="#/daily">${u('dailyTitle')}</a><a class="ghost-btn" href="#/build">${u('buildTitle')}</a><a class="ghost-btn" href="#/board">${u('board')}</a><a class="ghost-btn" href="#/lib">${u('libTitle')}</a><button class="ghost-btn" id="homeExit">${u('exit')}</button></div></section>
  ${anyDone ? `<section class="today card"><div class="todayhead"><h2>${u('todayTitle')}</h2><a class="ghost-btn" href="#/me">${u('meTitle')}</a></div>
    <div class="goaltxt"><b>${u('goalToday', td.q, gw)}</b>${td.q >= gw ? ` <span class="goalok">${u('goalReach')}</span>` : ''}</div>
    <div class="track"><div style="transform:scaleX(${Math.min(100, Math.round(td.q / gw * 100)) / 100})"></div></div>
    ${questList()}
    <div class="todaynav"><a class="ghost-btn" href="#/rev">${u('revTitle')}</a><a class="ghost-btn" href="#/notes">${u('notesTitle')}</a><a class="ghost-btn" href="#/find">${u('findTitle')}</a><a class="ghost-btn" href="#/cert">${u('certTitle')}</a><a class="ghost-btn" href="#/path">${u('pathTitle')}</a><a class="ghost-btn" href="#/exam">${u('examTitle')}</a><a class="ghost-btn" href="#/daily">${u('dailyTitle')}</a><a class="ghost-btn" href="#/build">${u('buildTitle')}</a>${cont ? `<a class="ghost-btn" href="#/l/${cont.id}">${u('continueLearn')} · ${cont.n}</a>` : ''}</div></section>` : ''}
  <aside class="statgrid">
    <div class="statcard"><span>${u('streak')}</span><b class="orn flame">${FLAME}${alive() ? S.streak : 0}</b><em>${u('days', alive() ? S.streak : 0)}</em></div>
    <div class="statcard"><span>XP</span><b>${S.xp}</b><em>${esc(u('prog', Object.keys(S.done).length, totalLessons))}</em></div>
    <div class="statcard"><span>${u('done')}</span><b>${Object.keys(S.done).length}/${totalLessons}</b><em>${totalQ} ${LI == 0 ? 'soal' : LI == 1 ? 'questions' : '問題'}</em></div>
    <div class="statcard"><span>${u('cardsH')}</span><b>${totalCards}</b><em>${LI == 0 ? 'kartu hafalan' : LI == 1 ? 'flashcards' : 'カード'}</em></div>
  </aside>
  <h2 class="h2">${u('pick')}</h2><ul class="langs">${LANGMETA.map((m, j) => { const lv = myLevel(m.id); return `<li style="--i:${j}"><a href="#/l/${m.id}"><i class="licbox" title="${m.n}" aria-label="${m.n}">${langIcon(m)}</i><div><b>${m.n}</b><span>${T(m.d)}</span>${lv != null ? `<span class="lvlbadge">${esc(lvlName(lv))}</span>` : ''}</div><em>${doneCountMeta(m)}/${m.lc}</em></a></li>`; }).join('')}</ul>`;
  const he = $('#homeExit'); if (he) he.onclick = () => askExit('#/');
}

function langPage(id) {
  const l = get(id); if (!l) return home();
  const ls = lessonsOf(l), dc = doneCount(l), hasDone = dc > 0;
  const lv = myLevel(l.id);
  const startU = START_UNIT[lv == null ? 0 : lv];
  const firstStart = ls.find(x => x.id === `${l.id}-u${startU}-l1`);
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${l.n}</b></nav>
  <div class="pills"><span class="pill">${l.n}</span><span class="pill soft">${u('prog', dc, ls.length)}</span>${lv != null ? `<span class="pill">${esc(lvlName(lv))}</span><span class="pill soft">${u('lvlStartAt', startU)}</span>` : ''}${hasDone ? `<span class="pill soft">${u('mixD')}</span>` : ''}</div>
  <header class="lh"><i class="licbox">${langIcon(l)}</i><div><h1>${l.n}</h1><p class="lead">${T(l.d)}</p></div></header>
  <div class="herocta">${lv != null && firstStart ? `<a class="btn" href="#/t/${firstStart.id}">${u('begin')} · U${startU}</a>` : ''}${hasDone ? `<a class="btn" href="#/r/${l.id}">${u('mix')}</a>` : `<span class="hintpill">${u('mixNone')}</span>`} <a class="ghost-btn" href="#/f/${l.id}">${u('cardsH')}</a> <a class="ghost-btn" href="#/path/${l.id}">${u('pathTitle')}</a> <a class="ghost-btn" href="#/exam/${l.id}">${u('examTitle')}</a> <a class="ghost-btn" href="#/g/${l.id}">${u('glosTitle')}</a> <a class="ghost-btn" href="#/b/${l.id}">${u('primerTitle')}</a> <a class="ghost-btn" href="#/lib/${l.id}">${u('libTitle')}</a> <button class="ghost-btn" id="lvlBtn">${u('lvlChange')}</button></div>
  ${(l.units || []).map(un => {
    const uDone = un.ls.filter(x => S.done[x.id]).length;
    const uNo = parseInt(un.id.replace('u', ''), 10);
    const isStart = lv != null && uNo === startU;
    return `<section class="unit card${isStart ? ' recstart' : ''}"><h3><span>${u('unit', un.id.replace('u', ''))} — ${T(un.t)}</span><span>${isStart ? `<span class="pill">${u('startHere')}</span> ` : ''}<span class="unitcount">${uDone}/${un.ls.length}</span></span></h3><ol class="rows">${un.ls.map((x, i) => `<li><a href="#/t/${x.id}"><span class="no">${i + 1}</span><b>${T(x.t)}</b><span class="lvl">Lv ${x.lvl || 1}</span><em class="${S.done[x.id] ? 'st-done' : 'st-new'}">${S.done[x.id] ? u('fin') : u('start')}</em></a></li>`).join('')}</ol></section>`;
  }).join('')}
  <h2 class="h2">${u('src')}</h2><ul class="src card">${(l.doc || []).map(d => `<li><a href="${esc(d[1])}" target="_blank" rel="noopener">${esc(d[0])}</a></li>`).join('')}</ul>`;
  const lb = $('#lvlBtn'); if (lb) lb.onclick = () => openLevel(l.id);
}

function codeBlockHtml(codeStr, bi) {
  const lines = String(codeStr).split('\n');
  return `<div class="codebox hlbox" data-bi="${bi}"><pre><code>${lines.map((ln, i) => `<span class="cl" data-bi="${bi}" data-li="${i}">${esc(ln) || ' '}</span>`).join('')}</code></pre></div>`;
}
// Cocokkan nama perintah di teks kode: kata utuh untuk nama biasa, potongan teks untuk simbol.
const termHit = (text, t) => {
  if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(t)) return new RegExp('(^|[^A-Za-z0-9_$])' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z0-9_$])').test(text);
  return text.includes(t);
};
function glossList(gs) {
  return `<dl class="glos">${gs.map(g => `<div class="gl"><dt><code>${esc(g.t)}</code></dt><dd><p>${esc(T(g.d))}</p><pre class="gex"><code>${esc(g.x)}</code></pre></dd></div>`).join('')}</dl>`;
}
// Perintah yang dipakai di pelajaran ini: cocokkan dengan teks contoh kode pelajaran.
// Urutkan sesuai kemunculan pertamanya di kode supaya terbaca dari atas ke bawah.
function lessonGloss(l, x) {
  const gs = l.g || [];
  if (!gs.length) return [];
  const cd = typeof x.c === 'string' ? x.c : (x.c || []).map(b => b.code).join('\n');
  const t = (x.t || []).join(' ');
  const hit = gs.filter(g => termHit(cd, g.t) || termHit(t, g.t));
  const pos = g => { const i = cd.indexOf(g.t); return i < 0 ? 1e6 : i; };
  return hit.sort((a, b) => pos(a) - pos(b));
}
function glossPage(id) {
  const l = get(id); if (!l) return home();
  const gs = l.g || [];
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><a href="#/l/${l.id}">${l.n}</a><span>/</span><b>${u('glosTitle')}</b></nav>
  <header class="lh"><i class="licbox">${langIcon(l)}</i><div><h1>${u('glosTitle')} · ${l.n}</h1><p class="lead">${u('glosLead')}</p></div></header>
  <p class="pill soft">${u('glosCount', gs.length)}</p>
  <input class="in" id="gfilter" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${u('glosSearch')}" aria-label="${u('glosSearch')}">
  <div id="gloswrap">${glossList(gs)}</div>
  <p class="hint" id="gnone" hidden>${u('glosNone')}</p>`;
  const fi = $('#gfilter');
  if (fi) fi.oninput = () => {
    const q = fi.value.trim().toLowerCase();
    const rows = [...app.querySelectorAll('.gl')];
    let n = 0;
    rows.forEach(r => { const on = !q || r.textContent.toLowerCase().includes(q); r.hidden = !on; if (on) n++; });
    const nn = $('#gnone'); if (nn) nn.hidden = n > 0;
  };
}
// Halaman "Dasar banget": program pertama + arti tiap potongan kode + aturan + cara menjalankan.
function primerPage(id) {
  const l = get(id); if (!l) return home();
  const b = l.b;
  if (!b) return langPage(id);
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><a href="#/l/${l.id}">${l.n}</a><span>/</span><b>${u('primerTitle')}</b></nav>
  <header class="lh"><i class="licbox">${langIcon(l)}</i><div><h1>${u('primerTitle')} · ${l.n}</h1><p class="lead">${u('primerLead')}</p></div></header>
  <article class="doc">
  <section class="mcard"><h2><span class="mnum">1</span>${u('primerProg')}</h2>${codeBlockHtml(b.prog, 0)}</section>
  <section class="mcard"><h2><span class="mnum">2</span>${u('primerLines')}</h2><dl class="glos">${b.lines.map(([code, d]) => `<div class="gl"><dt><code>${esc(code)}</code></dt><dd><p>${esc(T(d))}</p></dd></div>`).join('')}</dl></section>
  <section class="mcard"><h2><span class="mnum">3</span>${u('primerRules')}</h2><ul class="prrules">${b.rules.map(r => `<li>${esc(T(r))}</li>`).join('')}</ul></section>
  <section class="mcard"><h2><span class="mnum">4</span>${u('primerRun')}</h2><p>${esc(T(b.run))}</p></section>
  </article>
  <p class="glosmore"><a class="ghost-btn" href="#/g/${l.id}">${u('glosOpen')}</a> <a class="ghost-btn" href="#/l/${l.id}">${l.n}</a></p>`;
}
// ---------- Pustaka: indeks nama dari dokumentasi resmi (data/lib, data/pkg) ----------
const LIBLOAD = {}, PKGLOAD = {};
function loadScriptOnce(src) {
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src; s.async = true;
    s.onload = () => res(true);
    s.onerror = () => rej(new Error('gagal memuat ' + src));
    document.head.appendChild(s);
  });
}
function loadLib(id) {
  if (window.LIB && window.LIB[id]) return Promise.resolve(window.LIB[id]);
  if (!LIBLOAD[id]) LIBLOAD[id] = loadScriptOnce('data/lib/' + id + '.js').then(() => window.LIB[id]);
  return LIBLOAD[id];
}
function loadPkg(id) {
  if (window.PKG && window.PKG[id]) return Promise.resolve(window.PKG[id]);
  if (!PKGLOAD[id]) PKGLOAD[id] = loadScriptOnce('data/pkg/' + id + '.js').then(() => window.PKG[id]);
  return PKGLOAD[id];
}
function libDecode(o) {
  const rows = [];
  const add = (ns, ks, us, b) => { const n = ns.split('\n'), uu = us.split('\n'); for (let i = 0; i < n.length; i++) rows.push([n[i], parseInt(ks[i] || '0', 36), b + uu[i]]); };
  add(o.n, o.k, o.u, o.b);
  if (o.n2) add(o.n2, o.k2, o.u2, o.b2);
  return rows;
}
function libSearchBox(listId) {
  const fi = $('#libfilter'), box = $('#liblist'), cnt = $('#libcount'), none = $('#libnone');
  const all = window.__libRows || [];
  const kinds = (UI.libKinds || []).map(k => T(k));
  const LIMIT = 200;
  const draw = q => {
    q = (q || '').trim().toLowerCase();
    const hit = q ? all.filter(r => r[0].toLowerCase().includes(q)) : all;
    box.innerHTML = hit.slice(0, LIMIT).map(r => `<a class="librow" href="${esc(r[2])}" target="_blank" rel="noopener"><span class="libkind">${esc(kinds[r[1]] || '')}</span><code>${esc(r[0])}</code></a>`).join('');
    cnt.textContent = u('libShow', Math.min(hit.length, LIMIT), hit.length);
    none.hidden = hit.length > 0;
  };
  if (fi) fi.oninput = () => draw(fi.value);
  draw('');
  return draw;
}
function libHub() {
  const pkgN = { py: 'Python', php: 'PHP', rs: 'Rust' };
  const libTot = Object.keys(LIBMETA).reduce((a, k) => a + (LIBMETA[k] || 0), 0);
  const pkgTot = Object.keys(PKGMETA).reduce((a, k) => a + (PKGMETA[k] || 0), 0);
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('libTitle')}</b></nav>
  <header class="lh"><div><h1>${u('libTitle')}</h1><p class="lead">${u('libLead')}</p></div></header>
  <p class="pill soft">${u('libCount', libTot)}</p>
  <ul class="langs libhub">${LANGMETA.map(m => `<li><a href="#/lib/${m.id}"><i class="licbox">${langIcon(m)}</i><div><b>${m.n}</b><span>${u('libCount', LIBMETA[m.id] || 0)}</span></div></a></li>`).join('')}</ul>
  <h2 class="h2">${u('libPkgTitle')}</h2><p class="hint" style="text-align:left">${u('libPkgLead')}</p>
  <p class="pill soft">${u('libPkgCount', pkgTot)}</p>
  <ul class="langs libhub">${Object.keys(PKGMETA).map(id => { const m = LANGMETA.find(x => x.id === id) || { n: pkgN[id] || id, id }; return `<li><a href="#/pkg/${id}"><i class="licbox">${langIcon(m)}</i><div><b>${m.n}</b><span>${u('libPkgCount', PKGMETA[id])}</span></div></a></li>`; }).join('')}</ul>`;
}
async function libPage(id) {
  const l = get(id) || LANGMETA.find(m => m.id === id); if (!l || !LIBMETA[id]) return home();
  app.innerHTML = `<p class="hint" style="text-align:left">${u('loading')}</p>`;
  try { await loadLib(id); } catch (e) { app.innerHTML = `<p class="hint">${u('loading')}</p>`; return; }
  window.__libRows = libDecode(window.LIB[id]);
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><a href="#/l/${l.id}">${l.n}</a><span>/</span><b>${u('libTitle')}</b></nav>
  <header class="lh"><i class="licbox">${langIcon(l)}</i><div><h1>${u('libTitle')} · ${l.n}</h1><p class="lead">${u('libLead')}</p></div></header>
  <p class="pill soft">${u('libCount', window.__libRows.length)}</p>
  <input class="in" id="libfilter" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${u('libSearch')}" aria-label="${u('libSearch')}">
  <p class="hint" id="libcount" style="text-align:left"></p>
  <div id="liblist" class="liblist"></div>
  <p class="hint" id="libnone" hidden>${u('libNone')}</p>
  <p class="glosmore"><a class="ghost-btn" href="#/lib">${u('libAll')}</a> <a class="ghost-btn" href="#/l/${l.id}">${l.n}</a></p>`;
  libSearchBox();
}
async function pkgPage(id) {
  if (!PKGMETA[id]) return home();
  app.innerHTML = `<p class="hint" style="text-align:left">${u('loading')}</p>`;
  try { await loadPkg(id); } catch (e) { app.innerHTML = `<p class="hint">${u('loading')}</p>`; return; }
  const names = window.PKG[id].split('\n');
  const urlFor = n => id === 'py' ? 'https://pypi.org/project/' + encodeURIComponent(n) + '/' : id === 'php' ? 'https://packagist.org/packages/' + n : 'https://docs.rs/' + n + '/latest/';
  window.__libRows = names.map(n => [n, 13, urlFor(n)]);
  const m = LANGMETA.find(x => x.id === id) || { n: id, id };
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><a href="#/lib">${u('libTitle')}</a><span>/</span><b>${u('libPkgTitle')}</b></nav>
  <header class="lh"><i class="licbox">${langIcon(m)}</i><div><h1>${u('libPkgTitle')} · ${m.n}</h1><p class="lead">${u('libPkgLead')}</p></div></header>
  <p class="pill soft">${u('libPkgCount', names.length)}</p>
  <input class="in" id="libfilter" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${u('libPkgSearch')}" aria-label="${u('libPkgSearch')}">
  <p class="hint" id="libcount" style="text-align:left"></p>
  <div id="liblist" class="liblist"></div>
  <p class="hint" id="libnone" hidden>${u('libNone')}</p>
  <p class="glosmore"><a class="ghost-btn" href="#/lib">${u('libAll')}</a></p>`;
  libSearchBox();
}
function lessonPage(id) {
  const f = findLesson(id); if (!f) return home();
  const { lesson: x, lang: l } = f;
  const isStr = typeof x.c === 'string';
  const nb = isStr ? 1 : (x.c || []).length;
  const lineCounts = isStr ? [x.c.split('\n').length] : (x.c || []).map(b => String(b.code).split('\n').length);
  const blocks = isStr ? codeBlockHtml(x.c, 0)
    : (x.c || []).map((b, bi) => `<p class="subhead" data-bi="${bi}">${esc(T(b.t))}</p>${codeBlockHtml(b.code, bi)}`).join('');
  const unitNo = (x.id.match(/-u(\d+)-/) || [])[1] || '';
  const sents = String(T(x.x)).split(/(?<=[.!?。])\s+/).filter(Boolean);
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><a href="#/l/${l.id}">${l.n}</a><span>/</span><b>${T(x.t)}</b></nav>
  <div class="pills"><span class="pill">${l.n} · ${u('unit', unitNo)}</span><span class="pill soft">Lv ${x.lvl || 1}</span><span class="pill ${S.done[x.id] ? 'pill-ok' : 'soft'}">${S.done[x.id] ? u('fin') : u('start')}</span><button class="pill soft bmbtn" id="bmBtn" aria-pressed="${S.bm[x.id] ? 'true' : 'false'}">${S.bm[x.id] ? u('bmToggleOn') : u('bmToggle')}</button></div>
  <article class="doc">
  <h1>${T(x.t)}</h1>
  <section class="mcard"><h2><span class="mnum">1</span>${u('matConcept')}</h2><p class="material">${sents.map((s, i) => `<button type="button" class="msent" data-si="${i}">${esc(s)}</button>`).join(' ')}</p></section>
  <section class="mcard"><h2><span class="mnum">2</span>${u('matExample')}</h2><p class="hint focusbar" id="focusbar">${u('focusHint')}</p>${blocks}</section>
  <section class="mcard"><h2><span class="mnum">3</span>${u('matKey')}</h2><dl class="keypoints">${(x.k || []).map((k, i) => `<div class="kp" data-ki="${i}" role="button" tabindex="0"><dt>${esc(T(k[0]))}</dt><dd>${esc(T(k[1]))}</dd></div>`).join('')}</dl></section>
  <section class="mcard"><h2><span class="mnum">4</span>${u('glosIn')}</h2><p class="hint" style="text-align:left;margin:.2rem 0 .8rem">${u('glosLead')}</p>${(() => { const lg = lessonGloss(l, x); return lg.length ? glossList(lg) : `<p class="hint">${u('glosEmpty')}</p>`; })()}<p class="glosmore"><a class="ghost-btn" href="#/g/${l.id}">${u('glosOpen')}</a> <a class="ghost-btn" href="#/b/${l.id}">${u('primerOpen')}</a></p></section>
  <section class="mcard"><h2><span class="mnum">5</span>${u('sources')}</h2><ul class="src">${(x.src || []).map(s => `<li><a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul></section>
  <section class="mcard"><h2><span class="mnum">6</span>${u('noteFor')}</h2><textarea class="in notein" id="noteIn" rows="3" placeholder="${u('notePh')}" aria-label="${u('noteFor')}">${esc(S.notes[x.id] || '')}</textarea><p class="glosmore"><button class="ghost-btn" id="noteSave">${u('noteSave')}</button> <span class="hint" id="noteMsg" style="margin-left:.6rem"></span></p></section>
  <section class="ready card-cta"><div><h2>${u('siapLatihan')}</h2><p>${u('siapText')}</p><p class="ready-meta">${(x.e || []).length} ${LI == 0 ? 'soal' : LI == 1 ? 'questions' : '問題'} · ${(x.k || []).length} ${u('cardsH')}</p></div><div class="readybtns"><a class="btn" href="#/p/${x.id}">${u('begin')}</a><a class="ghost-btn" href="#/f/${x.id}">${u('cardsH')}</a></div></section>
  </article>`;
  const bmB = $('#bmBtn');
  if (bmB) bmB.onclick = () => { if (S.bm[x.id]) delete S.bm[x.id]; else S.bm[x.id] = day(); save(); sfxTap(); bmB.textContent = S.bm[x.id] ? u('bmToggleOn') : u('bmToggle'); bmB.setAttribute('aria-pressed', String(!!S.bm[x.id])); achGot(checkAch()); };
  const nsv = $('#noteSave');
  if (nsv) nsv.onclick = () => { const v = ($('#noteIn').value || '').trim(); if (v) S.notes[x.id] = v; else delete S.notes[x.id]; save(); $('#noteMsg').textContent = u('noteSaved'); sfxTap(); achGot(checkAch()); };
  // Klik materi / poin kunci / baris kode → perjelas bagian kode yang dibahas.
  // Pemetaan semantik: baris kode yang kata kuncinya paling cocok dengan teks yang diklik.
  const bar = $('#focusbar');
  const clearHl = () => app.querySelectorAll('.hl').forEach(el => el.classList.remove('hl'));
  const setBar = t => { if (bar) bar.textContent = t; };
  function hlCode(bi, li) {
    const box = app.querySelector(`.hlbox[data-bi="${bi}"]`);
    if (!box) return;
    box.classList.add('hl');
    if (li != null) { const ln = box.querySelector(`.cl[data-li="${li}"]`); if (ln) ln.classList.add('hl'); }
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  const STOP = new Set('yang dan atau untuk dengan dari pada dalam adalah ini itu tidak akan bisa bila ketika saat setiap sebuah suatu the and for with from that this will can when each'.split(' '));
  const stem = w => w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w;
  const toks = s => new Set((String(s).toLowerCase().match(/[a-z0-9_]+/g) || [])
    .filter(w => (w.length >= 2 || /^\d+$/.test(w)) && !STOP.has(w)).map(stem));
  const codeLines = [...app.querySelectorAll('.cl')].map(el => ({ el, bi: +el.dataset.bi, li: +el.dataset.li, tk: toks(el.textContent || '') }));
  const heads = [...app.querySelectorAll('.subhead')].map(el => ({ el, bi: +el.dataset.bi, tk: toks(el.textContent || '') }));
  function scoreParts(partTokens, lineTk) {
    let sc = 0;
    for (const p of partTokens) for (const t of p.tk) if (lineTk.has(t)) sc += p.w;
    return sc;
  }
  function bestHit(parts) {
    let best = null, bs = 0;
    for (const ln of codeLines) {
      const sc = scoreParts(parts, ln.tk);
      if (sc > bs) { bs = sc; best = ln; }
    }
    if (best) return { bi: best.bi, li: best.li };
    // fallback: blok yang judul subhead-nya paling cocok (sorot bloknya saja, tanpa baris)
    let bb = null, bh = 0;
    for (const h of heads) { const sc = scoreParts(parts, h.tk); if (sc > bh) { bh = sc; bb = h; } }
    if (bb) return { bi: bb.bi, li: null };
    return null;
  }
  app.querySelectorAll('.msent').forEach(btn => btn.onclick = () => {
    const si = +btn.dataset.si;
    clearHl(); btn.classList.add('hl');
    const hit = bestHit([{ tk: toks(sents[si] || ''), w: 1 }]);
    if (hit) hlCode(hit.bi, hit.li); else hlCode(0, null);
    setBar(sents[si]);
  });
  app.querySelectorAll('.kp').forEach(kp => {
    const act = () => {
      clearHl(); kp.classList.add('hl');
      const dt = kp.querySelector('dt'), dd = kp.querySelector('dd');
      const hit = bestHit([
        { tk: toks(dt ? dt.textContent : ''), w: 1 },
        { tk: toks(dd ? dd.textContent : ''), w: 2 },
      ]);
      if (hit) hlCode(hit.bi, hit.li); else hlCode(0, null);
      setBar(dt ? dt.textContent : '');
    };
    kp.onclick = act;
    kp.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); act(); } };
  });
  app.querySelectorAll('.cl').forEach(ln => ln.onclick = () => {
    const bi = +ln.dataset.bi, li = +ln.dataset.li;
    clearHl(); hlCode(bi, li); ln.classList.add('hl');
    const ttk = toks(ln.textContent || '');
    let bestK = null, bs = 0;
    app.querySelectorAll('.kp').forEach(k => {
      const dt = k.querySelector('dt'), dd = k.querySelector('dd');
      const sc = scoreParts([
        { tk: toks(dt ? dt.textContent : ''), w: 1 },
        { tk: toks(dd ? dd.textContent : ''), w: 2 },
      ], ttk);
      // scoreParts menghitung dari sisi teks; di sini ttk adalah himpunan baris, jadi pakai irisan langsung:
      if (sc > bs) { bs = sc; bestK = k; }
    });
    if (bestK && bs > 0) bestK.classList.add('hl');
    setBar((ln.textContent || '').trim());
    sfxTap();
  });
  app.querySelectorAll('.subhead').forEach(sh => sh.onclick = () => {
    clearHl(); hlCode(+sh.dataset.bi, null); setBar(sh.textContent);
  });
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
const tipFor = t => ({ ms: 'tipMs', m: 'tipM', bug: 'tipBug', fix: 'tipFix', w: 'tipW', p: 'tipP', out: 'tipOut', o: 'tipO', f: 'tipF' }[t]);

let examTimerId = null;
let examCleanup = null;
let pkKeyHandler = null;
const examLeftStr = ms => { const t = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };

function runPractice(items, mode, meta) {
  // items: [{e, qid, lid, isRetry}]
  let queue = [...items], pos = 0, gained = 0, firstOk = 0;
  const totalUnique = mode === 'lesson' ? new Set(items.map(i => i.qid)).size : items.length;
  const stats = {}, correctUnique = new Set(), requeued = new Set();
  let anyWrong = false, anyHint = false, showRetryOnce = false;
  let cur = null, done = false, right = false;
  let sel = -1, tfSel = null, msSel = new Set(), tk = [], pool = [], vals = [], single = '', bugSel = 0;
  let mLeft = -1, mMatched = new Set(), mMistakes = 0, mBad = null, mRightOrder = [], hintShown = false;
  const isExam = mode === 'exam';
  const isDaily = mode === 'daily';
  const examStart = Date.now();
  let examEnd = isExam ? examStart + 15 * 60000 : 0;
  const examWrong = [];
  let finished = false;
  let examTick = null, examTimeUpFlag = false;
  if (isExam) {
    examTick = setInterval(() => {
      if (finished) return;
      const el = document.getElementById('examClock');
      if (el) el.textContent = u('examTime') + ' ' + examLeftStr(examEnd - Date.now());
      if (Date.now() >= examEnd) { examTimeUpFlag = true; clearInterval(examTick); examTick = null; fin(); }
    }, 500);
    examTimerId = examTick;
    examCleanup = () => { if (examTick) { clearInterval(examTick); examTick = null; } examTimerId = null; };
  }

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
    if (e[0] === 'fix') b += `${code(e[2])}<textarea class="in" id="fi" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${u('ph')}" ${done ? 'disabled' : ''} aria-label="${u('ph')}">${esc(single)}</textarea>`;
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
    if (opt.hint && !done && !isExam) b += hintShown ? `<p class="hinttext">${esc(T(opt.hint))}</p>` : `<button class="hintbtn" id="hintb">${u('hint')}</button>`;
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
      if (!isExam) {
        const choiceType = ['c', 'tf', 'ms', 'm'].includes(e[0]);
        whyPanel = `<div class="why ${right ? 'good' : 'bad'}" aria-live="polite"><p><b>${u('pembahasan')}</b> ${esc(T(e[LEN[e[0]] - 1]))}</p>${(!right && !choiceType) ? `<p class="anslabel">${u('ans')}</p><pre class="anscode">${esc(correctDisplay(e))}</pre>` : ''}${(!right && choiceType && e[0] === 'm') ? `<p class="anslabel">${u('ans')}</p><pre class="anscode">${esc(correctDisplay(e))}</pre>` : ''}</div>`;
      }
    }
    const backHref = mode === 'lesson' ? `#/t/${meta.lessonId}` : isExam ? `#/exam/${meta.langId}` : isDaily ? '#/daily' : mode === 'custom' ? '#/build' : (meta.langId ? `#/l/${meta.langId}` : `#/`);
    const qNo = mode === 'lesson' ? new Set(queue.slice(0, pos + 1).map(i => i.qid)).size : pos + 1;
    const qTotal = mode === 'lesson' ? totalUnique : queue.length;
    const statusTxt = done ? `<span class="qstatus ${right ? 'ok' : 'bad'}">${right ? u('benar') : u('kurang')}</span>` : '';
    const examTxt = isExam ? `<span class="pill" id="examClock">${u('examTime')} ${examLeftStr(examEnd - Date.now())}</span>` : '';
    app.innerHTML = `<div class="pbar"><a href="${backHref}" id="exitLink">${u('exit')}</a><div class="track"><div style="transform:scaleX(${frac})"></div></div></div>
    <section class="qa qcard"><div class="qhead"><span class="pill soft">${u('soalDari', Math.min(qNo, qTotal), qTotal)}</span>${examTxt}${statusTxt}</div><h2>${esc(T(e[1]))}</h2>${body(e)}${whyPanel}</section>
    <footer class="bar ${done ? (right ? 'good' : 'bad') : ''}" aria-live="polite"><div>${msg}</div><button class="btn" id="go">${done ? u('next') : u('check')}</button></footer>`;

    app.querySelectorAll('[data-j]').forEach(x => x.onclick = () => {
      if (done) return; const j = +x.dataset.j;
      if (e[0] === 'c' || e[0] === 'tf') {
        // pilihan tunggal: langsung dinilai (benar/salah + suara + tombol Lanjut)
        if (e[0] === 'c') sel = j; else tfSel = j === 1;
        $('#go').click();
        return;
      }
      if (e[0] === 'ms') msSel.has(j) ? msSel.delete(j) : msSel.add(j);
      draw();
    });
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
    const xl = $('#exitLink'); if (xl) xl.onclick = ev => { if (isDirty()) { ev.preventDefault(); askExit(backHref); } };
    // Pintasan papan tombol: 1–4 memilih jawaban (c/tf), Enter = Periksa/Lanjut.
    if (pkKeyHandler) removeEventListener('keydown', pkKeyHandler);
    pkKeyHandler = ev => {
      const tgt = ev.target && ev.target.tagName;
      if (tgt === 'INPUT' || tgt === 'TEXTAREA' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (ev.key === 'Enter') { const g = document.getElementById('go'); if (g) { ev.preventDefault(); g.click(); } return; }
      if (done) return;
      if (e[0] === 'c' || e[0] === 'tf') {
        const n = parseInt(ev.key, 10);
        if (!(n >= 1 && n <= 4)) return;
        const opts = [...app.querySelectorAll('.opt[data-j]')];
        if (n <= opts.length) { ev.preventDefault(); opts[n - 1].click(); }
      } else if (e[0] === 'ms') {
        const n = parseInt(ev.key, 10);
        if (!(n >= 1 && n <= 5)) return;
        const opts = [...app.querySelectorAll('.opt[data-j]')];
        if (n <= opts.length) { ev.preventDefault(); opts[n - 1].click(); }
      }
    };
    addEventListener('keydown', pkKeyHandler);
    $('#go').onclick = () => {
      if (done) { pos++; initState(queue[pos] || {}); if (pos < queue.length) draw(); else fin(); return; }
      if (!canCheck(e)) { draw(); return; }
      right = checkRight(e); done = true;
      right ? sfxOk() : sfxNo();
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
      if (isExam && !right) examWrong.push({ q: T(cur.e[1]), a: correctDisplay(cur.e) });
      // statistik harian + pencapaian
      if (!st.counted) {
        st.counted = true;
        const td = ensureToday(); td.q++;
        if (right) { td.ok++; S.tot.ok = (S.tot.ok || 0) + 1; }
        const qt = S.qt[cur.e[0]] || (S.qt[cur.e[0]] = { n: 0, ok: 0 });
        qt.n++; if (right) qt.ok++;
        bumpDay(1);
        achGot(checkAch());
      }
      st.tried = true; tick(); save(); chip(); draw(); $('#go') && $('#go').focus();
    };
  }

  function fin() {
    if (finished) return;
    finished = true;
    if (examTick) { clearInterval(examTick); examTick = null; }
    if (pkKeyHandler) { removeEventListener('keydown', pkKeyHandler); pkKeyHandler = null; }
    tick(); sfxFin();
    const total = mode === 'lesson' ? totalUnique : items.length;
    const pct = total ? Math.round(firstOk / total * 100) : 0;
    if (total) { S.hist.push({ m: mode, l: meta.langId || '', ok: firstOk, n: total, pct, d: day(), ts: Date.now() }); if (S.hist.length > 60) S.hist = S.hist.slice(-60); }
    if (isExam) {
      const passed = pct >= 70;
      const usedMs = Math.min(examEnd - examStart, Date.now() - examStart);
      const usedS = Math.max(0, Math.round(usedMs / 1000));
      const prev = S.exam[meta.langId] || { best: 0, tries: 0 };
      S.exam[meta.langId] = { best: Math.max(prev.best || 0, pct), tries: (prev.tries || 0) + 1, last: pct, ts: Date.now() };
      save(); chip();
      achGot(checkAch());
      const wrongList = examWrong.length ? `<section class="mcard"><h2>${u('examReview')}</h2><ol class="exwrong">${examWrong.map((w, i) => `<li><p>${esc(w.q)}</p><pre class="anscode">${esc(w.a)}</pre></li>`).join('')}</ol></section>` : '';
      app.innerHTML = `<section class="fin"><p class="eyebrow">${u('examTitle')} · ${esc(meta.langName || '')}</p>
        <div class="scorewrap"><div class="ring" style="--p:${pct}"><b>${pct}%</b><span>${u('persen')}</span></div>
        <div class="scoreside"><p class="eyebrow">${u('hasil')}</p><h1>${esc(u('examScoreLine', firstOk, total))}</h1>
        <p class="lead"><b class="${passed ? 'exok' : 'exbad'}">${passed ? u('examPass') : u('examFail')}</b> · ${esc(u('examUsed', Math.floor(usedS / 60), usedS % 60))}</p>
        <p class="lead">${passed ? u('examPassNote') : u('examFailNote')}</p>${examTimeUpFlag ? `<p class="lead">${u('examTimeUp')}</p>` : ''}</div></div>
        ${wrongList}
        <div style="margin-top:2rem"><a class="btn" href="#/exam/${meta.langId}">${u('examAgain')}</a> <a class="ghost-btn" href="#/exam">${u('examAll')}</a> <a class="ghost-btn" href="#/l/${meta.langId}">${esc(meta.langName || '')}</a></div></section>`;
      return;
    }
    const ring = `<div class="scorewrap"><div class="ring" style="--p:${pct}"><b>${pct}%</b><span>${u('persen')}</span></div>
      <div class="scoreside"><p class="eyebrow">${u('hasil')}</p><h1>${u('score', firstOk, total)}</h1><p class="lead">${u('first', firstOk, total)}</p><p class="lead">${u('gain', gained, S.streak)}</p></div></div>`;
    if (isDaily) {
      const prev = S.daily && S.daily.d === day() ? S.daily : null;
      S.daily = { d: day(), lang: meta.langId, ok: Math.max(prev ? prev.ok : 0, firstOk), n: total, ts: Date.now() };
      save(); chip(); achGot(checkAch());
      app.innerHTML = `<section class="fin"><p class="eyebrow">${u('dailyTitle')} · ${esc(meta.langName || '')}</p>
        <div class="scorewrap"><div class="ring" style="--p:${pct}"><b>${pct}%</b><span>${u('persen')}</span></div>
        <div class="scoreside"><p class="eyebrow">${u('hasil')}</p><h1>${esc(u('dailyScore', firstOk, total))}</h1><p class="lead">${u('dailyDoneMsg')}</p></div></div>
        <div style="margin-top:2rem"><a class="btn" href="#/daily">${u('dailyTitle')}</a> <a class="ghost-btn" href="#/">${u('all')}</a></div></section>`;
      return;
    }
    if (mode === 'lesson') {
      const bonus = 5 + ((!anyWrong && !anyHint) ? 10 : 0);
      gained += bonus; S.xp += bonus;
      S.done[meta.lessonId] = 1;
      S.best[meta.lessonId] = Math.max(S.best[meta.lessonId] || 0, firstOk);
      const perfect = !anyWrong && !anyHint;
      if (perfect) S.perfect[meta.lessonId] = 1;
      const td = ensureToday(); td.l = (td.l || 0) + 1;
      save(); chip();
      achGot(checkAch());
      app.innerHTML = `<section class="fin">${ring}${perfect ? `<p class="lead perfect">${u('perfect')}</p>` : ''}${goalBar()}<div style="margin-top:2rem"><a class="btn" href="#/t/${meta.lessonId}">${u('back', meta.langName || '')}</a><a class="ghost-btn" href="#/f/${meta.lessonId}">${u('rev')}</a> <a class="ghost-btn" href="#/r/${meta.langId || ''}">${u('mix')}</a> <button class="ghost-btn" id="again">${u('ulangi')}</button></div></section>`;
      $('#again').onclick = () => lessonPractice(meta.lessonId);
    } else {
      save(); chip();
      achGot(checkAch());
      app.innerHTML = `<section class="fin">${ring}${goalBar()}<div style="margin-top:2rem"><a class="btn" href="#/">${u('all')}</a>${meta.langId ? `<a class="ghost-btn" href="#/l/${meta.langId}">${u('back', meta.langName || '')}</a>` : ''}${mode === 'custom' ? ` <a class="ghost-btn" href="#/build">${u('buildTitle')}</a>` : ''}</div></section>`;
    }
  }
  if (queue.length) { initState(queue[0]); draw(); } else fin();
}

// Bilah target harian (dipakai di layar hasil + beranda + profil).
function goalBar() {
  const td = ensureToday();
  const g = S.goal || 20, pct = Math.min(100, Math.round(td.q / g * 100));
  return `<div class="goalbar"><div class="goaltxt"><b>${u('goalToday', td.q, g)}</b>${td.q >= g ? ` <span class="goalok">${u('goalReach')}</span>` : ''}</div><div class="track"><div style="transform:scaleX(${pct / 100})"></div></div></div>`;
}

function lessonPractice(id) {
  const f = findLesson(id); if (!f) return home();
  const { lesson: x, lang: l } = f;
  S.lastLang = l.id; save();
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
  if (param === 'due') {
    titleBack = '#/rev';
    cards = dueCards().map(c => ({ k: c.k, key: c.key }));
    if (!cards.length) { app.innerHTML = `<a class="back" href="#/rev">${u('revTitle')}</a><section class="fin"><p class="eyebrow">${u('revTitle')}</p><h1>${u('revCards', 0)}</h1><p class="lead">${u('revNone')}</p></section>`; return; }
  } else if (lg) {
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
    app.innerHTML = `<div class="pbar"><a href="${titleBack}" id="exitLink">${u('exit')}</a><div class="track"><div style="transform:scaleX(${cards.length ? n / cards.length : 0})"></div></div></div>
    <div class="fcscene"><button class="fc3d" id="fc" aria-label="${u('q')}">
      <span class="fcface ffront"><span class="fclabel">${u('q')}</span><p>${esc(T(c.k[0]))}</p><span class="fctap">${u('flip')}</span></span>
      <span class="fcface fback"><span class="fclabel">${u('a')}</span><p>${esc(T(c.k[1]))}</p></span>
    </button></div>
    <div class="two" id="grade" hidden><button class="ghost-btn" data-r="0">${u('forgot')}</button><button class="btn" data-r="1">${u('know')}</button></div>
    <p class="hint" id="fchint">${u('flip')}</p>`;
    $('#fc').onclick = flipCard;
    const xl2 = $('#exitLink'); if (xl2) xl2.onclick = ev => { if (isDirty()) { ev.preventDefault(); askExit(titleBack); } };
    app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
      S.box[c.key] = +b.dataset.r ? Math.min(3, (S.box[c.key] || 0) + 1) : 0;
      S.xp += 2; tick(); save(); chip();
      S.tot.cards = (S.tot.cards || 0) + 1; ensureToday().c = (ensureToday().c || 0) + 1; bumpDay(1);
      achGot(checkAch());
      n++; flip = false; draw();
    });
  }
  draw();
}

// ---------- leaderboard lokal (nama dari Teleport) ----------
const BOTS = [['Alya', 2850, 38, 12], ['Bimo', 2400, 33, 9], ['Citra', 2100, 29, 15], ['Dimas', 1750, 24, 7], ['Eka', 1400, 19, 21], ['Fajar', 1050, 14, 5], ['Gita', 760, 10, 8], ['Hadi', 430, 6, 3]];
function boardPage() {
  const totalL = LANGMETA.reduce((a, m) => a + m.lc, 0);
  const myName = (S.name || '').trim() || u('you');
  const rows = BOTS.map(b => ({ name: b[0], xp: b[1], done: b[2], streak: b[3], me: false }));
  rows.push({ name: myName, xp: S.xp || 0, done: Object.keys(S.done).length, streak: alive() ? S.streak : 0, me: true });
  rows.sort((a, b) => b.xp - a.xp || b.done - a.done);
  const myRank = rows.findIndex(r => r.me) + 1;
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('board')}</b></nav>
  <p class="eyebrow">${u('board')}</p><h1>${u('board')}</h1><p class="lead">${u('boardNote')}</p>
  <p class="hint" style="text-align:left">${u('you')}: #${myRank} · ${S.xp} XP</p>
  <div class="boardlist card">${rows.map((e, i) => `<div class="brow${e.me ? ' me' : ''}${i < 3 ? ' top' : ''}"><span class="brank">${i + 1}</span><div class="bmain"><b>${esc(e.name)}${e.me ? ` <em>(${u('you')})</em>` : ''}</b><span>${u('prog', e.done, totalL)} · ${e.streak} ${u('streak')}</span></div><b class="bxp">${e.xp} XP</b></div>`).join('')}</div>
  <div style="margin-top:1.5rem"><button class="btn" id="boardName">${u('pname')}</button> <a class="ghost-btn" href="#/">${u('all')}</a></div>`;
  const bn = $('#boardName'); if (bn) bn.onclick = () => $('#sync').click();
}

// ---------- Sistem belajar & ekosistem: profil, target harian, misi, ulasan, catatan, cari, sertifikat ----------
const langOfQid = q => langOfLesson(String(q).split('.')[0]);
function heatHtml() {
  const W = 12, cells = [];
  const now = new Date();
  for (let i = W * 7 - 1; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i); const k = day(d); cells.push([k, S.days[k] || 0]); }
  const max = Math.max(1, ...cells.map(c => c[1]));
  return `<div class="heat">${cells.map(([k, v]) => `<span class="hc c${v ? Math.min(4, Math.ceil(v / max * 4)) : 0}" title="${k} · ${v}"></span>`).join('')}</div>`;
}
function questState() {
  const td = ensureToday();
  return [
    [u('quest1'), (td.ok || 0) >= 5, td.ok || 0, 5],
    [u('quest2'), (td.l || 0) >= 1, td.l || 0, 1],
    [u('quest3'), (td.c || 0) >= 10, td.c || 0, 10],
  ];
}
function questList() {
  const qs = questState();
  return `<ul class="quests">${qs.map(q => `<li class="${q[1] ? 'on' : ''}"><span class="qbox">${q[1] ? '✓' : ''}</span><span class="qtext">${esc(q[0])}</span><em>${Math.min(q[2], q[3])}/${q[3]}</em></li>`).join('')}</ul>`;
}
function questHtml() {
  const qs = questState();
  return `<section class="mcard"><h2>${u('questTitle')}</h2>${questList()}${qs.every(q => q[1]) ? `<p class="hint" style="text-align:left">${u('questsAll')}</p>` : ''}</section>`;
}
function achHtml() {
  const got = Object.keys(S.ach).length;
  return `<section class="mcard"><h2>${u('achTitle')}</h2><p class="hint" style="text-align:left">${esc(u('meAchCount', got, achDefs.length))}</p>
  <ul class="achgrid">${achDefs.map(([id]) => { const on = !!S.ach[id]; return `<li class="achitem${on ? ' on' : ''}"><b>${esc(u('ach_' + id))}</b><span>${esc(u('ach_' + id + '_d'))}</span>${on ? `<em>${esc(S.ach[id])}</em>` : `<em>${u('meAchLocked')}</em>`}</li>`; }).join('')}</ul></section>`;
}
function mePage() {
  const totalLessons = LANGMETA.reduce((a, m) => a + m.lc, 0);
  const doneN = Object.keys(S.done).length;
  const lv = xpLevel(S.xp), nx = xpNext(S.xp);
  const lo = XP_LV[lv - 1], hi = nx || XP_LV[XP_LV.length - 1];
  const pct = nx ? Math.max(0, Math.min(100, Math.round((S.xp - lo) / (hi - lo) * 100))) : 100;
  const st = alive() ? S.streak : 0;
  const langsWith = LANGMETA.filter(m => doneCountMeta(m) > 0);
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('meTitle')}</b></nav>
  <header class="lh"><div><h1>${u('meTitle')}</h1><p class="lead">${u('meLead')}</p></div></header>
  <div class="xpcard card"><div class="xphead"><span class="pill">${esc(u('xpLvName', lv))}</span><b>${S.xp} XP</b></div>
    <div class="track"><div style="transform:scaleX(${pct / 100})"></div></div>
    <p class="hint" style="text-align:left">${nx ? esc(u('xpToNext', Math.max(0, nx - S.xp), u('xpLvName', lv + 1))) : esc(u('xpMax'))}</p></div>
  <aside class="statgrid">
    <div class="statcard"><span>${u('streak')}</span><b class="orn flame">${FLAME}${st}</b><em>${esc(u('meStreakBest'))}: ${S.maxStreak || 0}</em></div>
    <div class="statcard"><span>${u('done')}</span><b>${doneN}/${totalLessons}</b><em>${esc(u('prog', doneN, totalLessons))}</em></div>
    <div class="statcard"><span>${u('meAch')}</span><b>${Object.keys(S.ach).length}/${achDefs.length}</b><em>${esc(u('meAchCount', Object.keys(S.ach).length, achDefs.length))}</em></div>
    <div class="statcard"><span>XP</span><b>${S.xp}</b><em>${esc(u('xpLvName', lv))}</em></div>
  </aside>
  <section class="mcard"><h2>${u('goalTitle')}</h2><p class="hint" style="text-align:left">${u('goalLead')}</p>${goalBar()}
    <div class="goalset">${[10, 20, 30, 50].map(n => `<button class="ghost-btn${S.goal === n ? ' on' : ''}" data-goal="${n}">${n}</button>`).join('')}</div></section>
  ${questHtml()}
  <section class="mcard"><h2>${u('meHeat')}</h2><p class="hint" style="text-align:left">${u('meHeatHint')}</p>${heatHtml()}
    <p class="heathint"><span>${u('heatLess')}</span><i class="hc c0"></i><i class="hc c1"></i><i class="hc c2"></i><i class="hc c3"></i><i class="hc c4"></i><span>${u('heatMore')}</span></p></section>
  <h2 class="h2">${u('meLangs')}</h2>
  <ul class="langs">${(langsWith.length ? langsWith : LANGMETA).slice(0, 12).map(m => { const dc = doneCountMeta(m); return `<li><a href="#/l/${m.id}"><i class="licbox">${langIcon(m)}</i><div><b>${m.n}</b><span>${esc(u('prog', dc, m.lc))}</span><div class="track"><div style="transform:scaleX(${dc / m.lc})"></div></div></div><em>${dc}/${m.lc}</em></a></li>`; }).join('')}</ul>
  ${achHtml()}
  ${qtHtml()}
  <p class="glosmore"><a class="ghost-btn" href="#/rev">${u('revTitle')}</a> <a class="ghost-btn" href="#/notes">${u('notesTitle')}</a> <a class="ghost-btn" href="#/find">${u('findTitle')}</a> <a class="ghost-btn" href="#/cert">${u('certTitle')}</a> <a class="ghost-btn" href="#/path">${u('pathTitle')}</a> <a class="ghost-btn" href="#/exam">${u('examTitle')}</a> <a class="ghost-btn" href="#/daily">${u('dailyTitle')}</a> <a class="ghost-btn" href="#/build">${u('buildTitle')}</a> <a class="ghost-btn" href="#/hist">${u('histTitle')}</a> <a class="ghost-btn" href="#/stats">${u('statsTitle')}</a> <a class="ghost-btn" href="#/set">${u('setTitle')}</a></p>`;
  app.querySelectorAll('[data-goal]').forEach(b => b.onclick = () => { S.goal = +b.dataset.goal; save(); sfxTap(); mePage(); });
}
function wrongItems(limit) {
  const out = [];
  for (const qid of Object.keys(S.wrong)) {
    if (!S.wrong[qid]) continue;
    const m = /^(.*)\.e(\d+)$/.exec(qid); if (!m) continue;
    const f = findLesson(m[1]); if (!f) continue;
    const e = (f.lesson.e || [])[+m[2]]; if (!e) continue;
    out.push({ e, qid, lid: m[1], w: S.wrong[qid] });
  }
  out.sort((a, b) => b.w - a.w);
  return out.slice(0, limit || 20).map(({ e, qid, lid }) => ({ e, qid, lid }));
}
function dueCards() {
  const out = [];
  for (const key of Object.keys(S.box)) {
    if ((S.box[key] || 0) >= 2) continue;
    const m = /^(.*)\.k(\d+)$/.exec(key); if (!m) continue;
    const f = findLesson(m[1]); if (!f) continue;
    const k = (f.lesson.k || [])[+m[2]]; if (!k) continue;
    out.push({ k, key, lesson: f.lesson });
  }
  return out;
}
function revPage() {
  const wi = wrongItems(20), dc = dueCards();
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('revTitle')}</b></nav>
  <header class="lh"><div><h1>${u('revTitle')}</h1><p class="lead">${u('revLead')}</p></div></header>
  <section class="mcard"><h2>${u('revWrong')}</h2><p class="pill soft">${esc(u('revQs', wi.length))}</p>
    ${wi.length ? `<button class="btn" id="revQsBtn">${u('revStartQs')}</button>` : `<p class="hint" style="text-align:left">${u('revNone')}</p>`}</section>
  <section class="mcard"><h2>${u('revCardsDue')}</h2><p class="pill soft">${esc(u('revCards', dc.length))}</p>
    ${dc.length ? `<a class="btn" href="#/f/due">${u('revStartCards')}</a>` : `<p class="hint" style="text-align:left">${u('revNone')}</p>`}</section>
  <p class="glosmore"><a class="ghost-btn" href="#/me">${u('meTitle')}</a> <a class="ghost-btn" href="#/notes">${u('notesTitle')}</a></p>`;
  const b = $('#revQsBtn'); if (b) b.onclick = () => runPractice(wi, 'mixed', { langId: '', langName: '' });
}
function notesPage() {
  const nids = Object.keys(S.notes).filter(k => String(S.notes[k] || '').trim());
  const bids = Object.keys(S.bm);
  const row = id => { const f = findLesson(id); const t = f ? T(f.lesson.t) : id; const l = f ? f.lang.n : ''; return { t, l, href: '#/t/' + id }; };
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('notesTitle')}</b></nav>
  <header class="lh"><div><h1>${u('notesTitle')}</h1><p class="lead">${u('notesLead')}</p></div></header>
  <h2 class="h2">${u('notesTitle')}</h2>
  ${nids.length ? `<ul class="notelist">${nids.map(id => { const r = row(id); return `<li class="card noterow"><div><a href="${r.href}"><b>${esc(r.t)}</b></a><span>${esc(r.l)}</span><p>${esc(S.notes[id])}</p></div><button class="ghost-btn" data-del="${esc(id)}">${u('noteDel')}</button></li>`; }).join('')}</ul>` : `<p class="hint" style="text-align:left">${u('noteEmpty')}</p>`}
  <h2 class="h2">${u('bmAdd')}</h2>
  ${bids.length ? `<ul class="notelist">${bids.map(id => { const r = row(id); return `<li class="card noterow"><div><a href="${r.href}"><b>${esc(r.t)}</b></a><span>${esc(r.l)}</span></div><button class="ghost-btn" data-delb="${esc(id)}">${u('noteDel')}</button></li>`; }).join('')}</ul>` : `<p class="hint" style="text-align:left">${u('bmNone')}</p>`}
  <p class="glosmore"><a class="ghost-btn" href="#/me">${u('meTitle')}</a></p>`;
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { delete S.notes[b.dataset.del]; save(); notesPage(); });
  app.querySelectorAll('[data-delb]').forEach(b => b.onclick = () => { delete S.bm[b.dataset.delb]; save(); notesPage(); });
}
function findPage() {
  const idx = [];
  for (const l of LANGS) {
    for (const x of lessonsOf(l)) {
      idx.push({ k: 'findLesson', s: T(x.t), sub: l.n, href: '#/t/' + x.id });
      (x.k || []).forEach(k => idx.push({ k: 'findCard', s: T(k[0]), sub: l.n + ' · ' + T(x.t), href: '#/t/' + x.id }));
    }
    (l.g || []).forEach(g => idx.push({ k: 'findTerm', s: g.t, sub: l.n, href: '#/g/' + l.id }));
  }
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('findTitle')}</b></nav>
  <header class="lh"><div><h1>${u('findTitle')}</h1><p class="lead">${u('findLead')}</p></div></header>
  <input class="in" id="findIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${u('findPh')}" aria-label="${u('findPh')}">
  <p class="hint" id="findcount" style="text-align:left">${u('findHint')}</p>
  <div id="findlist" class="liblist"></div>
  <p class="hint" id="findnone" hidden>${u('findNone')}</p>`;
  const fi = $('#findIn'), box = $('#findlist'), cnt = $('#findcount'), none = $('#findnone');
  const draw = () => {
    const q = fi.value.trim().toLowerCase();
    if (q.length < 2) { box.innerHTML = ''; cnt.textContent = u('findHint'); none.hidden = true; return; }
    const hit = idx.filter(r => r.s.toLowerCase().includes(q));
    box.innerHTML = hit.slice(0, 100).map(r => `<a class="librow" href="${r.href}"><span class="libkind">${esc(u(r.k))}</span><code>${esc(r.s)}</code><span class="findsub">${esc(r.sub)}</span></a>`).join('');
    cnt.textContent = u('findCount', hit.length);
    none.hidden = hit.length > 0;
  };
  fi.oninput = draw;
  fi.focus();
}
function certPage(id) {
  const done = LANGMETA.filter(m => (S.certs[m.id] || doneCountMeta(m) >= m.lc));
  if (id) {
    const m = LANGMETA.find(x => x.id === id);
    if (!m || !(S.certs[id] || doneCountMeta(m) >= m.lc)) { location.hash = '#/cert'; return; }
    const name = (S.name || '').trim() || u('you');
    app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><a href="#/cert">${u('certTitle')}</a><span>/</span><b>${m.n}</b></nav>
    <section class="cert card"><p class="eyebrow">Learning Language</p><h1>${u('certTitle')}</h1><p class="certbody">${esc(u('certBody', name, m.n))}</p>
      <p class="certmeta">${u('certDate')}: ${esc(S.certs[id] || day())}</p><p class="certseal">${langIcon(m)}</p></section>
    <div class="certbtns"><button class="btn" id="certPrint">${u('certPrint')}</button> <a class="ghost-btn" href="#/cert">${u('certTitle')}</a></div>`;
    const pb = $('#certPrint'); if (pb) pb.onclick = () => window.print();
    return;
  }
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('certTitle')}</b></nav>
  <header class="lh"><div><h1>${u('certTitle')}</h1><p class="lead">${u('certLead')}</p></div></header>
  ${done.length ? `<ul class="langs">${done.map(m => `<li><a href="#/cert/${m.id}"><i class="licbox">${langIcon(m)}</i><div><b>${m.n}</b><span>${u('certOpen')}</span></div></a></li>`).join('')}</ul>` : `<p class="hint" style="text-align:left">${u('certNone')}</p>`}`;
}
function continueInfo() {
  const ids = [S.lastLang].concat(Object.keys(S.done).map(langOfLesson));
  const id = ids.find(x => x && LANGMETA.some(m => m.id === x));
  if (!id) return null;
  const m = LANGMETA.find(x => x.id === id);
  return { id, n: m.n, d: doneCountMeta(m), lc: m.lc };
}
// Jalur belajar: urutan pelajaran 1 bahasa + "berikutnya" (pelajaran belum selesai pertama).
function nextLessonOf(l) {
  for (const un of (l.units || [])) for (const x of un.ls) if (!S.done[x.id]) return { lesson: x, unit: un };
  return null;
}
function pathHub() {
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('pathTitle')}</b></nav>
  <header class="lh"><div><h1>${u('pathTitle')}</h1><p class="lead">${u('pathLead')}</p></div></header>
  <ul class="langs">${LANGMETA.map(m => { const dc = doneCountMeta(m); return `<li><a href="#/path/${m.id}"><i class="licbox">${langIcon(m)}</i><div><b>${m.n}</b><span>${esc(u('pathTotal', dc, m.lc))}</span><div class="track"><div style="transform:scaleX(${dc / m.lc})"></div></div></div><em>${dc}/${m.lc}</em></a></li>`; }).join('')}</ul>
  <p class="glosmore"><a class="ghost-btn" href="#/me">${u('meTitle')}</a></p>`;
}
function pathPage(id) {
  if (!id) return pathHub();
  const l = get(id); if (!l) return home();
  const nx = nextLessonOf(l);
  const dc = doneCount(l);
  const seq = lessonsOf(l);
  let seen = 0;
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><a href="#/l/${l.id}">${l.n}</a><span>/</span><b>${u('pathTitle')}</b></nav>
  <header class="lh"><i class="licbox">${langIcon(l)}</i><div><h1>${u('pathTitle')} · ${l.n}</h1><p class="lead">${u('pathLead')}</p></div></header>
  <p class="pill soft">${esc(u('pathTotal', dc, seq.length))}</p>
  ${nx ? `<section class="today card"><div class="todayhead"><h2>${u('pathNext')}</h2><a class="ghost-btn" href="#/t/${nx.lesson.id}">${u('pathGo')}</a></div>
    <p class="lead" style="margin-top:.4rem"><b>${esc(T(nx.lesson.t))}</b> · ${u('unit', String(nx.unit.id).replace('u', ''))}</p></section>` : `<section class="today card"><p class="lead">${u('pathNone')}</p></section>`}
  <ol class="pathlist">${seq.map((x, i) => {
    const done = !!S.done[x.id];
    const isNext = nx && nx.lesson.id === x.id;
    return `<li class="pathrow${done ? ' done' : ''}${isNext ? ' next' : ''}"><a href="#/t/${x.id}"><span class="pnum">${i + 1}</span><b>${esc(T(x.t))}</b><span class="plvl">Lv ${x.lvl || 1}</span><em>${done ? u('fin') : isNext ? u('pathNext') : u('start')}</em></a></li>`;
  }).join('')}</ol>
  <p class="glosmore"><a class="ghost-btn" href="#/l/${l.id}">${l.n}</a> <a class="ghost-btn" href="#/path">${u('pathTitle')}</a></p>`;
}
// Penguasaan jenis soal (akurasi per tipe dari S.qt).
function qtHtml() {
  const order = ['c', 'tf', 'ms', 'o', 'p', 'f', 'out', 'bug', 'fix', 'm', 'w'];
  const rows = order.map((t, i) => { const q = S.qt[t]; if (!q || !q.n) return null; const pct = Math.round(q.ok / q.n * 100); return { t, i, n: q.n, ok: q.ok, pct }; }).filter(Boolean);
  if (!rows.length) return `<section class="mcard"><h2>${u('qtTitle')}</h2><p class="hint" style="text-align:left">${u('qtNone')}</p></section>`;
  return `<section class="mcard"><h2>${u('qtTitle')}</h2><p class="hint" style="text-align:left">${u('qtLead')}</p>
  <ul class="qtlist">${rows.map(r => `<li><div class="qthead"><b>${esc(T(UI.qtTypes[r.i]))}</b><em>${esc(u('qtRow', r.n, r.ok, r.pct))}</em></div><div class="track"><div style="transform:scaleX(${r.pct / 100})"></div></div></li>`).join('')}</ul></section>`;
}

// ---------- mode Ujian: 20 soal campuran, 15 menit, lulus >= 70% ----------
function examItems(langId) {
  const l = get(langId); if (!l) return [];
  const pool = [];
  for (const x of lessonsOf(l)) (x.e || []).forEach((e, i) => pool.push({ e, qid: `${x.id}.e${i}`, lid: x.id }));
  const picked = [], rest = shuf(pool);
  let guard = 0;
  while (picked.length < Math.min(20, rest.length) && rest.length && guard++ < 5000) {
    const it = rest.shift(); if (!it) break;
    if (picked.length >= 2 && picked[picked.length - 1].e[0] === it.e[0] && picked[picked.length - 2].e[0] === it.e[0] && guard < 4900) { rest.push(it); continue; }
    picked.push(it);
  }
  return picked;
}
function examHub() {
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('examTitle')}</b></nav>
  <header class="lh"><div><h1>${u('examTitle')}</h1><p class="lead">${u('examLead')}</p></div></header>
  <p class="hint" style="text-align:left">${u('examPick')}</p>
  <ul class="langs">${LANGMETA.map(m => { const ex = S.exam[m.id]; return `<li><a href="#/exam/${m.id}"><i class="licbox">${langIcon(m)}</i><div><b>${m.n}</b><span>${ex && ex.best ? esc(u('examBestLine', ex.best)) : u('examNone')}</span></div><em>${ex && ex.tries ? esc(u('examTries', ex.tries)) : ''}</em></a></li>`; }).join('')}</ul>
  <p class="glosmore"><a class="ghost-btn" href="#/me">${u('meTitle')}</a></p>`;
}
function examPage(id) {
  if (!id) return examHub();
  const l = get(id); if (!l) return home();
  const ex = S.exam[id];
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><a href="#/l/${l.id}">${l.n}</a><span>/</span><b>${u('examTitle')}</b></nav>
  <header class="lh"><i class="licbox">${langIcon(l)}</i><div><h1>${u('examTitle')} · ${l.n}</h1><p class="lead">${u('examLead')}</p></div></header>
  ${ex && ex.best ? `<p class="pill soft">${esc(u('examBestLine', ex.best))} · ${esc(u('examTries', ex.tries || 0))}</p>` : `<p class="pill soft">${u('examNone')}</p>`}
  <section class="mcard"><h2>${u('examTitle')}</h2>
    <ul class="exrules"><li>${u('examRule1')}</li><li>${u('examRule2')}</li><li>${u('examRule3')}</li><li>${u('examRule4')}</li></ul>
    <p class="glosmore"><button class="btn" id="examStartBtn">${u('examStart')}</button></p></section>
  <p class="glosmore"><a class="ghost-btn" href="#/exam">${u('examAll')}</a> <a class="ghost-btn" href="#/l/${l.id}">${l.n}</a></p>`;
  const b = $('#examStartBtn'); if (b) b.onclick = () => { const it = examItems(id); if (it.length) runPractice(it, 'exam', { langId: id, langName: l.n }); };
}

// ---------- Tantangan harian: 10 soal dari bahasa yang dipilih dari tanggal ----------
function dhash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function dailyLang() { return LANGMETA[dhash('ll-daily-' + day()) % LANGMETA.length]; }
function dailyItems(langId) {
  const l = get(langId); if (!l) return [];
  const pool = [];
  for (const x of lessonsOf(l)) (x.e || []).forEach((e, i) => pool.push({ e, qid: `${x.id}.e${i}`, lid: x.id }));
  // PRNG berbenih tanggal → urutan sama untuk semua orang di hari yang sama
  let seed = dhash('ll-q-' + day() + '-' + langId) || 1;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const picked = [];
  for (const it of pool) {
    if (picked.length >= 10) break;
    if (picked.length >= 2 && picked[picked.length - 1].e[0] === it.e[0] && picked[picked.length - 2].e[0] === it.e[0]) continue;
    picked.push(it);
  }
  return picked;
}
function dailyPage() {
  const m = dailyLang();
  const d = S.daily && S.daily.d === day() ? S.daily : null;
  const done = !!(d && d.ok >= 5);
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('dailyTitle')}</b></nav>
  <header class="lh"><i class="licbox">${langIcon(m)}</i><div><h1>${u('dailyTitle')}</h1><p class="lead">${u('dailyLead')}</p></div></header>
  <p class="pill soft">${u('dailyPick')}: ${m.n}</p>
  <section class="mcard"><h2>${u('dailyTitle')}</h2>
    <p class="hint" style="text-align:left">${u('dailyRule')}</p>
    <p class="lead">${d ? esc(u('dailyScore', d.ok, d.n || 10)) : u('dailyNone')}${done ? ` <b class="exok">${u('dailyDone')}</b>` : ''}</p>
    <p class="glosmore"><button class="btn" id="dailyGo">${d ? u('dailyAgain') : u('dailyStart')}</button> <a class="ghost-btn" href="#/l/${m.id}">${m.n}</a></p></section>
  <p class="glosmore"><a class="ghost-btn" href="#/me">${u('meTitle')}</a> <a class="ghost-btn" href="#/path">${u('pathTitle')}</a></p>`;
  const b = $('#dailyGo'); if (b) b.onclick = () => { const it = dailyItems(m.id); if (it.length) runPractice(it, 'daily', { langId: m.id, langName: m.n }); };
}

// ---------- Latihan kustom (#/build): pilih bahasa, jenis soal, cakupan unit, jumlah ----------
const QT_ORDER = ['c', 'tf', 'ms', 'o', 'p', 'f', 'out', 'bug', 'fix', 'm', 'w'];
let bdState = null;
function bdLangId() {
  const ids = LANGMETA.map(m => m.id);
  if (bdState) return bdState.lang;
  return (S.lastLang && ids.includes(S.lastLang)) ? S.lastLang : ids[0];
}
function bdPool(l, types, unit) {
  const out = [];
  for (const x of lessonsOf(l)) {
    if (unit && !new RegExp('-u' + unit + '-').test(x.id)) continue;
    (x.e || []).forEach((e, i) => { if (types.has(e[0])) out.push({ e, qid: `${x.id}.e${i}`, lid: x.id }); });
  }
  return out;
}
function buildPage() {
  const ids = LANGMETA.map(m => m.id);
  if (!bdState) bdState = { lang: bdLangId(), types: new Set(QT_ORDER), unit: '', n: 10 };
  const l = get(bdState.lang) || get(bdLangId());
  if (!l) return home();
  const pool = bdPool(l, bdState.types, bdState.unit);
  const ready = Math.min(bdState.n, pool.length);
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('buildTitle')}</b></nav>
  <header class="lh"><div><h1>${u('buildTitle')}</h1><p class="lead">${u('buildLead')}</p></div></header>
  <section class="mcard"><h2>${u('buildTitle')}</h2>
    <p class="bdrow"><label for="bdLang">${u('buildLang')}</label>
      <select class="in bdsel" id="bdLang">${LANGMETA.map(m => `<option value="${m.id}"${m.id === l.id ? ' selected' : ''}>${esc(m.n)}</option>`).join('')}</select></p>
    <p class="bdrow"><label>${u('buildTypes')}</label></p>
    <div class="bdtypes">${QT_ORDER.map((t, i) => `<label class="bdtype"><input type="checkbox" data-t="${t}"${bdState.types.has(t) ? ' checked' : ''}> <span>${esc(T(UI.qtTypes[i]))}</span></label>`).join('')}</div>
    <p class="glosmore"><button class="ghost-btn" id="bdAll">${u('buildAll')}</button> <button class="ghost-btn" id="bdClear">${u('buildClear')}</button></p>
    <p class="bdrow"><label for="bdUnit">${u('buildScope')}</label>
      <select class="in bdsel" id="bdUnit"><option value="">${u('buildAllUnits')}</option>${(l.units || []).map(un => `<option value="${un.id.replace('u', '')}"${bdState.unit === un.id.replace('u', '') ? ' selected' : ''}>${u('unit', un.id.replace('u', ''))} — ${esc(T(un.t))}</option>`).join('')}</select></p>
    <p class="bdrow"><label for="bdCount">${u('buildCount')}</label>
      <select class="in bdsel" id="bdCount">${[5, 10, 15, 20, 30].map(n => `<option value="${n}"${bdState.n === n ? ' selected' : ''}>${n}</option>`).join('')}</select></p>
    <p class="hint" id="bdCountTxt" style="text-align:left">${ready ? esc(u('buildReady', ready)) : esc(u('buildPick'))}</p>
    <p class="glosmore"><button class="btn" id="bdGo">${u('buildGo')}</button></p>
    <p class="hint" style="text-align:left">${u('keysHint')}</p></section>
  <p class="glosmore"><a class="ghost-btn" href="#/hist">${u('histTitle')}</a> <a class="ghost-btn" href="#/me">${u('meTitle')}</a></p>`;
  const $l = $('#bdLang');
  if ($l) $l.onchange = () => { bdState.lang = $l.value; bdState.unit = ''; route(); };
  const $u = $('#bdUnit'); if ($u) $u.onchange = () => { bdState.unit = $u.value; buildPage(); };
  const $c = $('#bdCount'); if ($c) $c.onchange = () => { bdState.n = +$c.value; buildPage(); };
  app.querySelectorAll('.bdtype input').forEach(cb => cb.onchange = () => {
    if (cb.checked) bdState.types.add(cb.dataset.t); else bdState.types.delete(cb.dataset.t);
    buildPage();
  });
  const ba = $('#bdAll'); if (ba) ba.onclick = () => { bdState.types = new Set(QT_ORDER); buildPage(); };
  const bc = $('#bdClear'); if (bc) bc.onclick = () => { bdState.types = new Set(); buildPage(); };
  const go = $('#bdGo'); if (go) go.onclick = () => {
    const items = shuf(bdPool(l, bdState.types, bdState.unit)).slice(0, bdState.n);
    if (!items.length) { const t = $('#bdCountTxt'); if (t) t.textContent = u('buildNone'); return; }
    runPractice(items, 'custom', { langId: l.id, langName: l.n });
  };
}

// ---------- Riwayat sesi (#/hist) ----------
function histPage() {
  const hs = (S.hist || []).slice().reverse();
  const modeName = m => m === 'lesson' ? u('les') : m === 'exam' ? u('examTitle') : m === 'daily' ? u('dailyTitle') : m === 'custom' ? u('buildTitle') : u('mix');
  const lname = id => { const m = LANGMETA.find(x => x.id === id); return m ? m.n : ''; };
  const row = h => {
    const dt = new Date(h.ts || Date.now());
    const hm = String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0');
    const ok = h.pct >= 70;
    return `<li class="histrow"><span class="hwhen">${esc(h.d || '')} ${hm}</span><b>${esc(modeName(h.m))}</b><span class="hname">${esc(lname(h.l))}</span><em class="${ok ? 'exok' : ''}">${h.ok}/${h.n} · ${h.pct}%</em></li>`;
  };
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('histTitle')}</b></nav>
  <header class="lh"><div><h1>${u('histTitle')}</h1><p class="lead">${u('histLead')}</p></div></header>
  ${hs.length ? `<p class="pill soft">${esc(u('histCount', hs.length))}</p><ul class="histlist">${hs.map(row).join('')}</ul><p class="glosmore"><button class="ghost-btn" id="histClearBtn">${u('histClear')}</button></p>`
    : `<p class="hint" style="text-align:left">${u('histEmpty')}</p>`}
  <p class="glosmore"><a class="ghost-btn" href="#/build">${u('buildTitle')}</a> <a class="ghost-btn" href="#/stats">${u('statsTitle')}</a> <a class="ghost-btn" href="#/me">${u('meTitle')}</a></p>`;
  const hc = $('#histClearBtn'); if (hc) hc.onclick = () => { S.hist = []; save(); histPage(); };
}

// ---------- Statistik (#/stats): ringkasan dari S.hist + S.exam + S.days ----------
function statsPage() {
  const hs = S.hist || [];
  const n = hs.length;
  const qs = hs.reduce((a, h) => a + (h.n || 0), 0);
  const avg = n ? Math.round(hs.reduce((a, h) => a + (h.pct || 0), 0) / n) : 0;
  const best = n ? hs.reduce((a, h) => (h.pct || 0) > (a.pct || 0) ? h : a, hs[0]) : null;
  const modeName = m => m === 'lesson' ? u('les') : m === 'exam' ? u('examTitle') : m === 'daily' ? u('dailyTitle') : m === 'custom' ? u('buildTitle') : u('mix');
  const byMode = {};
  for (const h of hs) { const k = h.m || 'mixed'; const o = byMode[k] || (byMode[k] = { n: 0, q: 0, pct: 0 }); o.n++; o.q += h.n || 0; o.pct += h.pct || 0; }
  const byLang = {};
  for (const h of hs) { if (!h.l) continue; const o = byLang[h.l] || (byLang[h.l] = { n: 0, q: 0, pct: 0 }); o.n++; o.q += h.n || 0; o.pct += h.pct || 0; }
  const lname = id => { const m = LANGMETA.find(x => x.id === id); return m ? m.n : id; };
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = ago(i); days.push([d, S.days[d] || 0]); }
  const dmax = Math.max(1, ...days.map(x => x[1]));
  const exams = LANGMETA.filter(m => S.exam[m.id] && S.exam[m.id].best).sort((a, b) => S.exam[b.id].best - S.exam[a.id].best).slice(0, 12);
  const bar = (label, n2, pct2) => `<li><div class="qthead"><b>${esc(label)}</b><em>${esc(u('statsSess', n2))} · ${pct2}%</em></div><div class="track"><div style="transform:scaleX(${Math.min(100, pct2) / 100})"></div></div></li>`;
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('statsTitle')}</b></nav>
  <header class="lh"><div><h1>${u('statsTitle')}</h1><p class="lead">${u('statsLead')}</p></div></header>
  ${n ? `<aside class="statgrid">
    <div class="statcard"><span>${u('statsSessions')}</span><b>${n}</b><em>${esc(u('statsSess', n))}</em></div>
    <div class="statcard"><span>${u('statsQs')}</span><b>${qs}</b><em>${esc(u('statsAvgOf', avg))}</em></div>
    <div class="statcard"><span>${u('statsAvg')}</span><b>${avg}%</b><em>${esc(u('statsAvgOf', avg))}</em></div>
    <div class="statcard"><span>${u('statsBest')}</span><b>${best ? best.pct + '%' : '—'}</b><em>${best ? esc(modeName(best.m)) + ' · ' + esc(lname(best.l) || '') : ''}</em></div>
  </aside>
  <section class="mcard"><h2>${u('statsByMode')}</h2><ul class="qtlist">${Object.keys(byMode).sort((a, b) => byMode[b].n - byMode[a].n).map(k => bar(modeName(k), byMode[k].n, Math.round(byMode[k].pct / byMode[k].n))).join('')}</ul></section>
  <section class="mcard"><h2>${u('statsByLang')}</h2><ul class="qtlist">${Object.keys(byLang).sort((a, b) => byLang[b].n - byLang[a].n).map(k => bar(lname(k), byLang[k].n, Math.round(byLang[k].pct / byLang[k].n))).join('')}</ul></section>` : `<p class="hint" style="text-align:left">${u('statsEmpty')}</p>`}
  <section class="mcard"><h2>${u('statsDays')}</h2><div class="days7">${days.map(([d, v]) => `<div class="d7col"><span class="d7n">${v}</span><i class="d7bar" style="height:${Math.round(v / dmax * 100)}%"></i><em>${esc(d.slice(5))}</em></div>`).join('')}</div></section>
  <section class="mcard"><h2>${u('statsExam')}</h2>${exams.length ? `<ul class="qtlist">${exams.map(m => `<li><div class="qthead"><b>${esc(m.n)}</b><em>${esc(u('examTries', S.exam[m.id].tries || 1))} · ${S.exam[m.id].best}%</em></div><div class="track"><div style="transform:scaleX(${Math.min(100, S.exam[m.id].best) / 100})"></div></div></li>`).join('')}</ul>` : `<p class="hint" style="text-align:left">${u('statsNone')}</p>`}</section>
  <p class="glosmore"><a class="ghost-btn" href="#/hist">${u('histTitle')}</a> <a class="ghost-btn" href="#/me">${u('meTitle')}</a> <a class="ghost-btn" href="#/set">${u('setTitle')}</a></p>`;
}

// ---------- Pengaturan (#/set): tema, bahasa UI, suara, target harian, nama, reset ----------
function setPage() {
  const pref = localStorage.getItem('kc_theme') || 'system';
  const snd = sndOn();
  const lv = xpLevel(S.xp);
  const doneN = Object.keys(S.done).length;
  app.innerHTML = `<nav class="crumbs"><a href="#/">${u('all')}</a><span>/</span><b>${u('setTitle')}</b></nav>
  <header class="lh"><div><h1>${u('setTitle')}</h1><p class="lead">${u('setLead')}</p></div></header>
  <section class="mcard"><h2>${u('setLook')}</h2>
    <p class="setrow"><b>${u('setTheme')}</b><span class="seg setseg">${[['light', 'thLight'], ['dark', 'thDark'], ['system', 'thAuto']].map(([k, lab]) => `<button data-setth="${k}" class="${pref === k ? 'on' : ''}" aria-pressed="${pref === k}">${u(lab)}</button>`).join('')}</span></p>
    <p class="setrow"><b>${u('setLang')}</b><span class="seg setseg">${CODES.map((c, i) => `<button data-setl="${c}" class="${LI === i ? 'on' : ''}" aria-pressed="${LI === i}">${c.toUpperCase()}</button>`).join('')}</span></p>
    <p class="setrow"><b>${u('setSound')}</b><button class="ghost-btn" id="setSnd" aria-pressed="${snd}">${u(snd ? 'sndOn' : 'sndOff')}</button></p>
  </section>
  <section class="mcard"><h2>${u('setLearn')}</h2>
    <p class="setrow"><b>${u('goalTitle')}</b><span class="goalset">${[10, 20, 30, 50].map(n => `<button class="ghost-btn${S.goal === n ? ' on' : ''}" data-setgoal="${n}">${n}</button>`).join('')}</span></p>
    <p class="setrow"><b>${u('pname')}</b><span class="setname"><input class="in" id="setName" maxlength="24" autocomplete="off" value="${esc(S.name || '')}"><button class="ghost-btn" id="setNameBtn">${u('saveName')}</button></span></p>
    <p class="hint" id="setMsg" style="text-align:left"></p>
  </section>
  <section class="mcard"><h2>${u('setData')}</h2><p class="hint" style="text-align:left">${u('setDataLead')}</p>
    <p class="setrow"><b>${u('setYou')}</b><span class="hint">${S.xp} XP · ${esc(u('xpLvName', lv))} · ${esc(u('prog', doneN, LANGMETA.reduce((a, m) => a + m.lc, 0)))}</span></p>
    <p class="glosmore"><button class="ghost-btn" id="setSync">${u('sync')}</button><button class="ghost-btn" id="setResetBtn">${u('setReset')}</button></p>
    <div id="setResetBox" hidden><p class="hint" style="text-align:left">${u('setResetQ')}</p><p class="glosmore"><button class="btn" id="setResetYes">${u('setResetYes')}</button> <button class="ghost-btn" id="setResetNo">${u('setResetNo')}</button></p></div>
  </section>
  <section class="mcard"><h2>${u('setAbout')}</h2><p class="hint" style="text-align:left">${u('setAboutText')}</p></section>
  <p class="glosmore"><a class="ghost-btn" href="#/me">${u('meTitle')}</a> <a class="ghost-btn" href="#/hist">${u('histTitle')}</a> <a class="ghost-btn" href="#/stats">${u('statsTitle')}</a> <a class="ghost-btn" href="#/build">${u('buildTitle')}</a></p>`;
  app.querySelectorAll('[data-setth]').forEach(b => b.onclick = () => { localStorage.setItem('kc_theme', b.dataset.setth); applyTheme(); setPage(); });
  app.querySelectorAll('[data-setl]').forEach(b => b.onclick = () => { LI = CODES.indexOf(b.dataset.setl); localStorage.setItem('kc_lang', b.dataset.setl); route(); });
  app.querySelectorAll('[data-setgoal]').forEach(b => b.onclick = () => { S.goal = +b.dataset.setgoal; save(); sfxTap(); setPage(); });
  const sb = $('#setSnd'); if (sb) sb.onclick = () => { localStorage.setItem('kc_snd', sndOn() ? '0' : '1'); applySnd(); if (sndOn()) sfxTap(); setPage(); };
  const nb = $('#setNameBtn'); if (nb) nb.onclick = () => { S.name = ($('#setName').value || '').trim().slice(0, 24); save(); $('#setMsg').textContent = u('nameSaved'); sfxTap(); };
  const sy = $('#setSync'); if (sy) sy.onclick = () => $('#sync').click();
  const rb = $('#setResetBtn'); if (rb) rb.onclick = () => { const b = $('#setResetBox'); if (b) b.hidden = false; };
  const rn = $('#setResetNo'); if (rn) rn.onclick = () => { const b = $('#setResetBox'); if (b) b.hidden = true; };
  const ry = $('#setResetYes'); if (ry) ry.onclick = () => {
    const nm = S.name || '';
    S = migrate(null); S.name = nm; save(); markSaved();
    $('#setMsg').textContent = u('setResetDone'); setPage(); $('#setMsg').textContent = u('setResetDone');
  };
}

// ---------- popup keluar (simpan kode Teleport dulu) ----------
let pendingLeave = null;
function askExit(href) {
  pendingLeave = href;
  const t = $('#ex2'); if (t) t.value = exportCode();
  const d = $('#exitDlg'); if (d && !d.open) d.showModal();
}
function leaveTo() {
  const p = pendingLeave; pendingLeave = null;
  const d = $('#exitDlg'); if (d && d.open) d.close();
  if (p && location.hash !== p) location.hash = p;
}

// ---------- level per bahasa + placement test 5 soal ----------
let lvlState = null;
function pickPlacement(langId, claim) {
  const l = get(langId); if (!l) return [];
  const ranges = { 1: [1, 2], 2: [3, 4], 3: [5, 6], 4: [7, 8] };
  const grab = units => {
    const out = [];
    for (const un of units) {
      const u = (l.units || []).find(x => x.id === 'u' + un);
      if (!u) continue;
      for (const les of u.ls) (les.e || []).forEach((e, i) => { if (e[0] === 'c' || e[0] === 'tf') out.push({ e, qid: `${les.id}.e${i}` }); });
    }
    return out;
  };
  let cands = grab(ranges[claim] || [1, 2]);
  if (cands.length < 5) cands = cands.concat(grab([1, 2, 3, 4, 5, 6, 7, 8]));
  const picked = [], used = new Set();
  const step = Math.max(1, Math.floor(cands.length / 5));
  for (let k = 0; k < 5 && picked.length < 5; k++) {
    let idx = Math.min(k * step, cands.length - 1);
    while (used.has(idx) && idx < cands.length - 1) idx++;
    if (used.has(idx)) break;
    used.add(idx); picked.push(cands[idx]);
  }
  return picked;
}
function openLevel(langId) {
  const l = get(langId) || LANGMETA.find(m => m.id === langId);
  if (!l) return;
  lvlState = { lang: langId, claim: null, items: [], idx: 0, score: 0, answered: false };
  $('#lvlTitle').textContent = u('lvlQ', l.n);
  $('#lvlSub').textContent = u('lvlSub');
  $('#lvlTest').hidden = true; $('#lvlResult').hidden = true;
  $('#lvlSkip').hidden = true; $('#lvlGo').hidden = true;
  const opts = $('#lvlOpts');
  opts.innerHTML = [0, 1, 2, 3, 4].map(n => `<button class="opt" data-claim="${n}"><span class="lb">${n + 1}</span><span><b>${esc(lvlName(n))}</b><small>${u('lvlStartAt', START_UNIT[n])}</small></span></button>`).join('');
  opts.querySelectorAll('[data-claim]').forEach(b => b.onclick = () => {
    if (!lvlState) return;
    lvlState.claim = +b.dataset.claim;
    opts.querySelectorAll('.opt').forEach(x => x.classList.toggle('on', x === b));
    const go = $('#lvlGo');
    go.hidden = false;
    go.textContent = lvlState.claim === 0 ? `${u('begin')} · U${START_UNIT[0]}` : u('lvlTestGo');
    $('#lvlSkip').hidden = lvlState.claim === 0;
    sfxTap();
  });
  const d = $('#lvlDlg');
  if (!d.open) d.showModal();
}
function finishLevel(langId, claim, score, level) {
  S.level = S.level || {};
  S.level[langId] = { claim, score, level, ts: Date.now() };
  save();
  const d = $('#lvlDlg'); if (d.open) d.close();
  lvlState = null;
  sfxOk();
  if (get(langId)) langPage(langId); else route();
}
function startPlacement() {
  if (!lvlState) return;
  const items = pickPlacement(lvlState.lang, lvlState.claim);
  if (items.length < 5) { finishLevel(lvlState.lang, lvlState.claim, -1, lvlState.claim); return; }
  lvlState.items = items; lvlState.idx = 0; lvlState.score = 0;
  $('#lvlOpts').innerHTML = ''; $('#lvlResult').hidden = true;
  $('#lvlSkip').hidden = true; $('#lvlGo').hidden = true;
  $('#lvlTest').hidden = false;
  renderPlacementQ();
}
function renderPlacementQ() {
  const st = lvlState; if (!st) return;
  const it = st.items[st.idx]; if (!it) return finishPlacement();
  const e = it.e;
  st.answered = false;
  $('#lvlProg').textContent = u('soalDari', st.idx + 1, 5) + ' · ' + lvlName(st.claim);
  $('#lvlQ').textContent = T(e[1]);
  $('#lvlWhy').textContent = '';
  $('#lvlNext').hidden = true;
  const box = $('#lvlAns');
  let opts;
  if (e[0] === 'tf') opts = [{ t: u('tTrue'), j: 1 }, { t: u('tFalse'), j: 0 }];
  else opts = e[2].map((o, j) => ({ t: T(o), j }));
  box.innerHTML = opts.map((o, oi) => `<button class="opt" data-pa="${o.j}"><span class="lb">${e[0] === 'tf' ? (o.j === 1 ? '✓' : '✕') : 'ABCD'[oi]}</span><span>${esc(o.t)}</span></button>`).join('');
  box.querySelectorAll('[data-pa]').forEach(b => b.onclick = () => {
    if (st.answered || !lvlState) return;
    st.answered = true;
    const j = +b.dataset.pa;
    const right = e[0] === 'tf' ? ((j === 1) === e[2]) : j === e[3];
    const corrJ = e[0] === 'tf' ? (e[2] ? 1 : 0) : e[3];
    box.querySelectorAll('[data-pa]').forEach(x => {
      if (+x.dataset.pa === corrJ) x.classList.add('good');
      else if (x === b) x.classList.add('bad');
    });
    if (right) { st.score++; sfxOk(); } else sfxNo();
    $('#lvlWhy').textContent = `${u('pembahasan')} ${T(e[LEN[e[0]] - 1])}`;
    const nx = $('#lvlNext');
    nx.hidden = false;
    nx.textContent = st.idx >= 4 ? u('hasil') : u('next');
  });
}
function finishPlacement() {
  const st = lvlState; if (!st) return;
  const claim = st.claim, score = st.score;
  let rec;
  if (score >= 4) rec = claim;
  else if (score === 3) rec = claim <= 1 ? 1 : claim - 1;
  else if (score === 2) rec = claim <= 2 ? 1 : claim - 2;
  else rec = 0;
  rec = Math.max(0, Math.min(4, rec));
  sfxFin();
  $('#lvlTest').hidden = true;
  const res = $('#lvlResult');
  res.hidden = false;
  res.innerHTML = `<div class="scorewrap"><div class="ring" style="--p:${score * 20}"><b>${score}/5</b><span>${u('persen')}</span></div>
    <div class="scoreside"><p class="lead">${u('lvlScore', score, 5)}</p><p class="lead">${u('lvlClaimed', lvlName(claim))}</p><p class="lead"><b>${u('lvlRec', lvlName(rec))}</b></p></div></div>
    <div style="margin-top:1.2rem"><button class="btn" id="lvlUseTest">${u('lvlUseTest')}</button> <button class="ghost-btn" id="lvlUseClaim">${u('lvlUseClaim')}</button> <button class="ghost-btn" id="lvlAgainB">${u('lvlAgain')}</button></div>`;
  $('#lvlUseTest').onclick = () => finishLevel(st.lang, claim, score, rec);
  $('#lvlUseClaim').onclick = () => finishLevel(st.lang, claim, score, claim);
  $('#lvlAgainB').onclick = () => openLevel(st.lang);
}

let routeSeq = 0;
async function route() {
  const seq = ++routeSeq;
  if (fcKeyHandler) { removeEventListener('keydown', fcKeyHandler); fcKeyHandler = null; }
  if (pkKeyHandler) { removeEventListener('keydown', pkKeyHandler); pkKeyHandler = null; }
  if (examCleanup) { examCleanup(); examCleanup = null; }
  const parts = location.hash.replace(/^#/, '').split('/').filter(Boolean); // ['l','js'] dst
  statics(); chip();
  if (hasProgress()) { const g0 = checkAch(); if (g0.length) save(); }
  app.classList.remove('pgenter'); void app.offsetWidth; // ulang animasi masuk tiap pindah halaman
  try {
    if (!parts.length) { scrollTo(0, 0); return home(); }
    const [r, a, b] = parts;
    if (r === 't' && b !== undefined) { location.hash = a ? `#/l/${a}` : '#/'; return; } // rute lama numerik
    if (r === 'p' && b !== undefined) { location.hash = a ? `#/l/${a}` : '#/'; return; }
    // muat data bahasa yang dibutuhkan (lazy, hanya saat rute membutuhkannya)
    let need = null;
    if (r === 'l') need = a;
    else if (r === 'g' || r === 'b') need = a;
    else if (r === 'lib' && a) need = a;
    else if (r === 't' || r === 'p') need = langOfLesson(a);
    else if (r === 'f') need = LANGMETA.some(m => m.id === a) ? a : langOfLesson(a);
    else if (r === 'r') need = a || null; // null = semua bahasa yang sudah punya progres
    else if (r === 'path' && a) need = a;
    else if (r === 'exam' && a) need = a;
    else if (r === 'daily') need = dailyLang().id;
    else if (r === 'build') need = (bdState && bdState.lang) || (S.lastLang && LANGMETA.some(m => m.id === S.lastLang) ? S.lastLang : LANGMETA[0].id);
    let needs = [];
    if (need) needs = [need];
    else if (r === 'r') needs = [...new Set(Object.keys(S.done).map(langOfLesson).filter(Boolean))];
    else if (r === 'rev') needs = [...new Set([...Object.keys(S.wrong).map(langOfQid), ...Object.keys(S.box).map(k => langOfLesson(String(k).split('.')[0]))].filter(Boolean))];
    else if (r === 'notes') needs = [...new Set([...Object.keys(S.notes), ...Object.keys(S.bm)].map(langOfLesson).filter(Boolean))];
    else if (r === 'find') needs = LANGMETA.map(m => m.id);
    else if (r === 'f' && a === 'due') needs = [...new Set(Object.keys(S.box).map(k => langOfLesson(String(k).split('.')[0])).filter(Boolean))];
    if (needs.length && needs.some(id => !get(id))) {
      app.innerHTML = `<p class="hint" style="text-align:left">${u('loading')}</p>`;
      await Promise.all(needs.map(id => loadLang(id).catch(() => null)));
      if (seq !== routeSeq) return;
    }
    scrollTo(0, 0);
    if (r === 'board') return boardPage();
    if (r === 'me') return mePage();
    if (r === 'rev') return revPage();
    if (r === 'notes') return notesPage();
    if (r === 'find') return findPage();
    if (r === 'cert') return certPage(a);
    if (r === 'path') return pathPage(a);
    if (r === 'exam') return examPage(a);
    if (r === 'daily') return dailyPage();
    if (r === 'build') return buildPage();
    if (r === 'hist') return histPage();
    if (r === 'set') return setPage();
    if (r === 'stats') return statsPage();
    if (r === 'l') {
      const res = langPage(a);
      const l = get(a);
      if (l && myLevel(a) == null && !$('#lvlDlg').open) openLevel(a);
      return res;
    }
    if (r === 't') return lessonPage(a);
    if (r === 'g') return glossPage(a);
    if (r === 'b') return primerPage(a);
    if (r === 'lib') return a ? libPage(a) : libHub();
    if (r === 'pkg') return pkgPage(a);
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
$('#snd').onclick = () => { localStorage.setItem('kc_snd', sndOn() ? '0' : '1'); applySnd(); if (sndOn()) sfxTap(); };
$('#sync').onclick = () => { $('#pname').value = S.name || ''; $('#ex').value = exportCode(); $('#msg').textContent = ''; $('#dlg').showModal(); };
$('#sname').onclick = () => { S.name = ($('#pname').value || '').trim().slice(0, 24); save(); $('#ex').value = exportCode(); $('#msg').textContent = u('nameSaved'); sfxTap(); if (location.hash.startsWith('#/board')) boardPage(); };
$('#cp').onclick = () => {
  const doneCopy = () => { markSaved(); $('#msg').textContent = u('copied'); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText($('#ex').value).then(doneCopy, () => { $('#ex').select(); doneCopy(); });
  else { $('#ex').select(); doneCopy(); }
};
$('#imp').onclick = () => {
  try {
    const v = JSON.parse(decodeURIComponent(escape(atob($('#im').value.trim()))));
    if (typeof v.xp != 'number') throw 0;
    S = migrate(v); save(); markSaved(); $('#dlg').close(); route();
  } catch (e) { $('#msg').textContent = u('bad'); }
};
$('#lvlGo').onclick = () => { if (!lvlState || lvlState.claim == null) return; if (lvlState.claim === 0) finishLevel(lvlState.lang, 0, -1, 0); else startPlacement(); };
$('#lvlSkip').onclick = () => { if (lvlState && lvlState.claim != null) finishLevel(lvlState.lang, lvlState.claim, -1, lvlState.claim); };
$('#lvlClose').onclick = () => { lvlState = null; $('#lvlDlg').close(); };
$('#lvlNext').onclick = () => { if (!lvlState) return; lvlState.idx++; if (lvlState.idx >= 5) finishPlacement(); else renderPlacementQ(); };
$('#exitCopy').onclick = async () => {
  try { await navigator.clipboard.writeText($('#ex2').value); } catch (e) { }
  markSaved(); sfxOk(); leaveTo();
};
$('#exitStay').onclick = () => { pendingLeave = null; $('#exitDlg').close(); };
$('#exitGo').onclick = () => leaveTo();
const brandEl = document.querySelector('.brand');
if (brandEl) brandEl.addEventListener('click', ev => { if (isDirty()) { ev.preventDefault(); askExit('#/'); } });
addEventListener('beforeunload', ev => { if (isDirty()) { ev.preventDefault(); ev.returnValue = ''; } });
addEventListener('hashchange', route); route();
// prefetch: arahkan kursor ke kartu bahasa → muat datanya lebih awal
document.addEventListener('mouseover', e => {
  const a = e.target.closest && e.target.closest('a[href^="#/l/"]');
  if (a) loadLang(a.getAttribute('href').slice(4)).catch(() => {});
}, { passive: true });
