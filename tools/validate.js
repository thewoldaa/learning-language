#!/usr/bin/env node
// tools/validate.js — pemeriksa konten Learning Language v2.
// Pakai:  node tools/validate.js           (cek struktur dan isi)
//         node tools/validate.js --links   (cek juga semua URL sumber; perlu internet, Node 18+)
//         --min-units=N --min-lessons=N    (hanya untuk pengujian; bawaan 8 dan 3)
const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=path.join(__dirname,'..','data');
const ctx=vm.createContext({console});
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort((a,b)=>a==='core.js'?-1:b==='core.js'?1:a.localeCompare(b));
for(const f of files)vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});
const L=vm.runInContext('LANGS',ctx);

const arg=(n,d)=>{const m=process.argv.find(a=>a.startsWith('--'+n+'='));return m?+m.split('=')[1]:d};
const MINU=arg('min-units',8),MINL=arg('min-lessons',3);
const errs=[],err=(w,m)=>errs.push(`${w}: ${m}`);
const isP=x=>Array.isArray(x)&&x.length===3&&x.every(s=>typeof s==='string'&&s.trim()!=='');
const JP=/[\u3040-\u30ff\u4e00-\u9fff]/,EMO=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const need=(w,x,what)=>{if(!isP(x))err(w,`${what} harus P('id | en | jp') lengkap`);else if(!JP.test(x[2]))err(w,`${what}: bagian jp tidak berisi aksara Jepang`)};
const short=x=>typeof x==='string'&&x.trim().split(/\s+/).length<=3;
const TYPES=['c','tf','ms','o','p','f','out','bug','fix','m','w'];
const LEN={c:5,tf:4,ms:5,o:4,p:4,f:5,out:5,bug:5,fix:5,m:4,w:4}; // panjang tanpa elemen opsional; penjelasan = LEN-1
const ALLOW={js:['developer.mozilla.org','javascript.info','tc39.es','nodejs.org'],ts:['www.typescriptlang.org','typescriptlang.org'],rs:['doc.rust-lang.org','www.rust-lang.org','docs.rs'],cpp:['en.cppreference.com','www.learncpp.com','isocpp.org'],cs:['learn.microsoft.com'],go:['go.dev','pkg.go.dev'],py:['docs.python.org'],java:['docs.oracle.com','dev.java'],kt:['kotlinlang.org'],php:['www.php.net'],swift:['docs.swift.org','www.swift.org'],dart:['dart.dev']};
const urlOk=(w,id,u)=>{try{const x=new URL(u);if(x.protocol!=='https:')err(w,'URL harus https: '+u);else if(ALLOW[id]&&!ALLOW[id].includes(x.hostname))err(w,`domain tidak diizinkan untuk ${id}: ${x.hostname}`)}catch(e){err(w,'URL tidak valid: '+u)}};
const optsOk=(w,a)=>a.forEach(o=>{if(Array.isArray(o)&&!isP(o))err(w,'pilihan berbentuk prosa harus P() lengkap')});

function chk(w,e){
  const t=e[0];
  if(!TYPES.includes(t))return err(w,'jenis soal tidak dikenal: '+t);
  need(w,e[1],'pertanyaan');need(w,e[LEN[t]-1],'penjelasan');
  const opt=e[LEN[t]];
  if(opt!==undefined){if(typeof opt!=='object'||opt===null||Array.isArray(opt))err(w,'elemen opsional harus objek {hint,distract}');else if(opt.hint)need(w,opt.hint,'hint')}
  if(e.length>LEN[t]+1)err(w,'terlalu banyak elemen');
  const a=e[2];
  switch(t){
    case 'c':
      if(!Array.isArray(a)||a.length<3||a.length>4)return err(w,'c: butuh 3-4 pilihan');
      optsOk(w,a);
      if(new Set(a.map(o=>JSON.stringify(o))).size!==a.length)err(w,'c: pilihan duplikat');
      if(!Number.isInteger(e[3])||e[3]<0||e[3]>=a.length)err(w,'c: indeks jawaban tidak valid');break;
    case 'tf':if(typeof a!=='boolean')err(w,'tf: jawaban harus true atau false');break;
    case 'ms':
      if(!Array.isArray(a)||a.length<4||a.length>5)return err(w,'ms: butuh 4-5 pilihan');
      optsOk(w,a);
      if(!Array.isArray(e[3])||e[3].length<2||e[3].length>=a.length||e[3].some(i=>!Number.isInteger(i)||i<0||i>=a.length))err(w,'ms: indeks jawaban tidak valid');break;
    case 'o':
      if(!Array.isArray(a)||a.length<3||a.length>10)err(w,'o: butuh 3-10 token');
      if(opt&&opt.distract&&(!Array.isArray(opt.distract)||opt.distract.length>3))err(w,'o: distract maksimal 3');break;
    case 'p':if(!Array.isArray(a)||a.length<3||a.length>8)err(w,'p: butuh 3-8 baris');break;
    case 'f':{
      if(typeof a!=='string'||!a.includes('___'))return err(w,'f: template harus berisi ___');
      const n=a.split('___').length-1,ans=e[3];
      if(Array.isArray(ans)){if(ans.length!==n)err(w,`f: ${n} kotak kosong tetapi ${ans.length} jawaban`)}
      else if(n!==1)err(w,'f: lebih dari satu ___ butuh jawaban berupa array');
      else if(!(typeof ans==='string'&&ans)&&!(ans&&Array.isArray(ans.any)&&ans.any.length))err(w,'f: jawaban tidak valid');
      break}
    case 'out':
      if(typeof a!=='string'||!a.trim())err(w,'out: kode kosong');
      if(!(typeof e[3]==='string'&&e[3].length)&&!(e[3]&&Array.isArray(e[3].any)&&e[3].any.length))err(w,'out: jawaban tidak valid');break;
    case 'bug':{
      if(typeof a!=='string')return err(w,'bug: kode harus string');
      const n=a.split('\n').length;if(n<3||n>10)err(w,'bug: kode harus 3-10 baris');
      if(!Number.isInteger(e[3])||e[3]<1||e[3]>n)err(w,'bug: nomor baris di luar rentang (mulai dari 1)');break}
    case 'fix':
      if(typeof a!=='string'||a.includes('\n'))err(w,'fix: kode salah harus satu baris');
      if(!Array.isArray(e[3])||!e[3].length||e[3].some(s=>typeof s!=='string'||!s.trim()))err(w,'fix: butuh array jawaban benar');break;
    case 'm':
      if(!Array.isArray(a)||a.length<3||a.length>5||a.some(p=>!Array.isArray(p)||p.length!==2))return err(w,'m: butuh 3-5 pasangan [kiri,kanan]');
      a.forEach(p=>optsOk(w,p));
      if(new Set(a.map(p=>JSON.stringify(p[0]))).size!==a.length||new Set(a.map(p=>JSON.stringify(p[1]))).size!==a.length)err(w,'m: sisi kiri dan kanan harus unik');break;
    case 'w':if(!Array.isArray(a)||!a.length||a.some(s=>typeof s!=='string'||!s.trim()))err(w,'w: butuh array jawaban yang diterima');break;
  }
}

const ids=new Set(),total={units:0,lessons:0,ex:0,cards:0};
for(const l of L){
  if(!/^[a-z0-9]+$/.test(l.id))err(l.id,'id bahasa tidak valid');
  need(l.id,l.d,'deskripsi');
  if(!Array.isArray(l.doc)||l.doc.length<2)err(l.id,'doc minimal 2 sumber');else l.doc.forEach(d=>urlOk(l.id,l.id,d[1]));
  if(!Array.isArray(l.units)||l.units.length<MINU){err(l.id,`minimal ${MINU} unit`);continue}
  for(const u of l.units){
    const uw=l.id+'/'+u.id;total.units++;
    need(uw,u.t,'judul unit');
    if(!Array.isArray(u.ls)||u.ls.length<MINL)err(uw,`minimal ${MINL} pelajaran per unit`);
    for(const x of u.ls||[]){
      const w=x.id;total.lessons++;
      if(ids.has(w))err(w,'id pelajaran ganda');ids.add(w);
      if(!new RegExp(`^${l.id}-u\\d+-l\\d+$`).test(String(w)))err(w,'format id harus <bahasa>-u<n>-l<n>');
      need(w,x.t,'judul');need(w,x.x,'penjelasan');
      if(![1,2,3].includes(x.lvl))err(w,'lvl harus 1, 2, atau 3');
      if(typeof x.c==='string'){if(!x.c.trim())err(w,'contoh kode kosong')}
      else if(!Array.isArray(x.c)||!x.c.length||x.c.some(c=>!c||!c.code||!isP(c.t)))err(w,'c harus string atau array {t:P(),code}');
      if(!Array.isArray(x.k)||x.k.length<6)err(w,'minimal 6 kartu');
      (x.k||[]).forEach((k,i)=>{total.cards++;need(`${w}.k${i}`,k[0],'pertanyaan kartu');if(!isP(k[1])&&!short(k[1]))err(`${w}.k${i}`,'jawaban kartu: pakai P() kecuali singkat (maks 3 kata)')});
      if(!Array.isArray(x.src)||x.src.length<2)err(w,'minimal 2 sumber (src)');else x.src.forEach(s=>urlOk(w,l.id,s[1]));
      if(!Array.isArray(x.e)||x.e.length!==8){err(w,'harus tepat 8 soal');continue}
      total.ex+=8;
      if(new Set(x.e.map(e=>e[0])).size<6)err(w,'minimal 6 jenis soal berbeda per pelajaran');
      for(let i=2;i<8;i++)if(x.e[i][0]===x.e[i-1][0]&&x.e[i-1][0]===x.e[i-2][0])err(w,`soal ${i-1}-${i+1}: tiga jenis sama berturut-turut`);
      x.e.forEach((e,i)=>chk(`${w}.e${i}`,e));
    }
  }
}
if(EMO.test(JSON.stringify(L)))err('global','ditemukan emoji; dilarang');
// kamus perintah (l.g) dan "Dasar banget" (l.b): teks 3 bahasa, contoh tidak kosong
for(const l of L){
  if(l.g!==undefined){
    if(!Array.isArray(l.g)||l.g.length<10)err(l.id,'kamus perintah minimal 10 entri');
    else l.g.forEach((g,i)=>{if(!g||typeof g.t!=='string'||!g.t.trim())err(l.id,`kamus ${i}: istilah kosong`);need(l.id+'/g'+i,g.d,'arti kamus');if(typeof g.x!=='string'||!g.x.trim())err(l.id,`kamus ${i}: contoh kosong`)});
  }
  if(l.b){
    if(typeof l.b.prog!=='string'||!l.b.prog.trim())err(l.id,'primer: program kosong');
    if(!Array.isArray(l.b.lines)||l.b.lines.length<4)err(l.id,'primer: minimal 4 baris dijelaskan');
    else l.b.lines.forEach((p,i)=>{if(!Array.isArray(p)||typeof p[0]!=='string'||!p[0].trim())err(l.id,`primer baris ${i}: potongan kosong`);need(l.id+'/b'+i,p[1],'arti potongan primer')});
    if(!Array.isArray(l.b.rules)||l.b.rules.length<2)err(l.id,'primer: minimal 2 aturan');else l.b.rules.forEach((r,i)=>need(l.id+'/br'+i,r,'aturan primer'));
    need(l.id+'/brun',l.b.run,'cara menjalankan primer');
  }
}

// pustaka (data/lib, data/pkg): jumlah nama harus cocok dengan LIBMETA / PKGMETA
try{
  const libmeta=vm.runInContext('typeof LIBMETA!=="undefined"?LIBMETA:null',ctx);
  const pkgmeta=vm.runInContext('typeof PKGMETA!=="undefined"?PKGMETA:null',ctx);
  if(!libmeta||typeof libmeta!=='object')err('global','LIBMETA tidak ada');
  else for(const id of Object.keys(libmeta)){
    const f=path.join(dir,'lib',id+'.js');
    if(!fs.existsSync(f)){err(id,'data/lib/'+id+'.js tidak ada');continue}
    const c2=vm.createContext({window:{}});
    try{vm.runInContext(fs.readFileSync(f,'utf8'),c2,{filename:'lib/'+id+'.js'})}catch(e){err(id,'data/lib/'+id+'.js error: '+e.message);continue}
    const o=c2.window.LIB&&c2.window.LIB[id];
    if(!o||typeof o.n!=='string'||!o.u||!o.k)err(id,'data/lib/'+id+'.js bentuk salah');
    else{
      let n=o.n.split('\n').length,u2=o.u.split('\n').length;
      if(o.n2){ n+=o.n2.split('\n').length; if(o.u2.split('\n').length!==o.n2.split('\n').length)err(id,'data/lib/'+id+': u2 tidak cocok'); if(o.k2.length!==o.n2.split('\n').length)err(id,'data/lib/'+id+': k2 tidak cocok'); }
      if(n!==libmeta[id])err(id,`LIBMETA ${libmeta[id]} != baris nama ${n}`);
      if(u2!==o.n.split('\n').length)err(id,`data/lib/${id}: jumlah path ${u2} != nama ${o.n.split('\n').length}`);
      if(o.k.length!==o.n.split('\n').length)err(id,`data/lib/${id}: panjang k ${o.k.length} != nama ${o.n.split('\n').length}`);
      if(o.b&&!/^https:\/\//.test(o.b))err(id,'data/lib/'+id+': base bukan https');
    }
  }
  if(!pkgmeta||typeof pkgmeta!=='object')err('global','PKGMETA tidak ada');
  else for(const id of Object.keys(pkgmeta)){
    const f=path.join(dir,'pkg',id+'.js');
    if(!fs.existsSync(f)){err(id,'data/pkg/'+id+'.js tidak ada');continue}
    const c3=vm.createContext({window:{}});
    try{vm.runInContext(fs.readFileSync(f,'utf8'),c3,{filename:'pkg/'+id+'.js'})}catch(e){err(id,'data/pkg/'+id+'.js error: '+e.message);continue}
    const t=c3.window.PKG&&c3.window.PKG[id];
    if(typeof t!=='string')err(id,'data/pkg/'+id+'.js bukan string');
    else{
      const n=t.split('\n').length;
      if(n!==pkgmeta[id])err(id,`PKGMETA ${pkgmeta[id]} != ${n}`);
      if(t.includes('\r'))err(id,'data/pkg/'+id+': ada CR');
    }
  }
}catch(e){err('global','pustaka: '+e.message)}

// UI: semua string 3 bahasa harus lengkap (3 bagian, jp berisi aksara Jepang), tanpa emoji
try{
  const UIv=vm.runInContext('UI',ctx);
  for(const k of Object.keys(UIv)){
    const v=UIv[k];
    if(typeof v==='function'){
      let r; try{r=v(1,2,3)}catch(e){err('UI.'+k,'fungsi gagal dipanggil: '+e.message);continue}
      if(!isP(r))err('UI.'+k,'fungsi harus mengembalikan 3 string');else if(!JP.test(r[2]))err('UI.'+k,'bagian jp tanpa aksara Jepang');
    } else if(Array.isArray(v)&&v.length&&Array.isArray(v[0])){
      v.forEach((p,i)=>{if(!isP(p))err('UI.'+k+'['+i+']','harus P() lengkap');else if(!JP.test(p[2]))err('UI.'+k+'['+i+']','bagian jp tanpa aksara Jepang')});
    } else if(!isP(v))err('UI.'+k,'harus P() lengkap');
    else if(!JP.test(v[2]))err('UI.'+k,'bagian jp tanpa aksara Jepang');
    if(EMO.test(JSON.stringify(v)))err('UI.'+k,'ditemukan emoji');
  }
}catch(e){err('global','UI: '+e.message)}

// app.js: setiap kunci u('...') yang literal harus ada di UI (kecuali prefiks dinamis)
try{
  const appSrc=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
  const UIv=vm.runInContext('UI',ctx);
  const seen=new Set();
  for(const m of appSrc.matchAll(/\bu\('([A-Za-z0-9_]+)'/g)) seen.add(m[1]);
  for(const k of seen){ if(k==='ach_')continue; if(!(k in UIv))err('app.js',`u('${k}') tidak ada di UI`); }
}catch(e){err('global','app.js UI: '+e.message)}

(async()=>{
  if(process.argv.includes('--links')){
    const urls=new Set();
    L.forEach(l=>{(l.doc||[]).forEach(d=>urls.add(d[1]));(l.units||[]).forEach(u=>(u.ls||[]).forEach(x=>(x.src||[]).forEach(s=>urls.add(s[1]))))});
    for(const u of urls){try{const r=await fetch(u,{redirect:'follow'});if(!r.ok)err(u,'HTTP '+r.status)}catch(e){err(u,'gagal diakses: '+e.message)}}
  }
  console.log(`Bahasa ${L.length} | unit ${total.units} | pelajaran ${total.lessons} | soal ${total.ex} | kartu ${total.cards}`);
  if(errs.length){console.log(`\n${errs.length} masalah:`);errs.forEach(e=>console.log(' - '+e));process.exit(1)}
  console.log('Semua pemeriksaan lulus.');
})();
