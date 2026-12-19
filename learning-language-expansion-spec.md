# Learning Language — Spesifikasi Perluasan Konten dan Soal (v2)

Dokumen ini ditujukan untuk sistem atau agen yang mengerjakan. Semua yang dibutuhkan ada di sini, jadi tidak perlu bertanya balik. Bila ada keputusan kecil yang tidak tercantum, pilih opsi paling sederhana yang sejalan dengan aturan di bawah, lalu catat di `docs/decisions.md`.

## 0. Ringkasan

Situs Learning Language saat ini punya 6 bahasa pemrograman, 2 pelajaran per bahasa, dan 3 soal per pelajaran (36 soal). Perluas menjadi:

- Fase 0: tambah 8 jenis soal baru dan perbaiki mesin latihan.
- Fase 1: 6 bahasa yang ada menjadi 8 unit x 3 pelajaran = 24 pelajaran per bahasa, 8 soal dan 6 kartu per pelajaran.
- Fase 2: tambah 6 bahasa baru dengan struktur yang sama.

Tetap situs statis (HTML, CSS, JavaScript biasa) untuk GitHub Pages, tetap tiga bahasa tampilan dan materi: ID, EN, JP.

## 1. Kondisi saat ini (v1)

File: `index.html`, `style.css`, `app.js`, `data.js`, `README.md`.

- `data.js` berisi fungsi `P(s)` (memecah `'id | en | jp'` menjadi array tiga elemen), objek `UI` (teks antarmuka), dan array `LANGS` dengan bentuk `{id,n,m,d,doc,ls:[{t,x,c,k,e}]}`.
- Bahasa yang ada: `js`, `ts`, `rs`, `cpp`, `cs`, `go`.
- Jenis soal v1: `c` (pilihan ganda), `o` (susun token), `f` (isi kosong).
- Progres di `localStorage` kunci `kalcode`: `{xp,streak,last,done:{"js0":1},box:{"js0.1":2}}`. Bahasa tampilan di kunci `kc_lang`.
- Rute hash: `#/`, `#/l/<bahasa>`, `#/t/<bahasa>/<i>`, `#/p/<bahasa>/<i>`, `#/f/<bahasa>`.

## 2. Target kuantitas

| Item | v1 | Fase 1 | Fase 2 (tambahan) |
|---|---|---|---|
| Bahasa | 6 | 6 | +6 (total 12) |
| Unit per bahasa | 2 | 8 | 8 |
| Pelajaran per unit | 1 | 3 | 3 |
| Pelajaran per bahasa | 2 | 24 | 24 |
| Soal per pelajaran | 3 | 8 | 8 |
| Kartu per pelajaran | 3 | 6 | 6 |
| Jenis soal | 3 | 11 | 11 |
| Sumber belajar per pelajaran | 0 | minimal 2 | minimal 2 |

Total akhir: 12 bahasa, 288 pelajaran, 2.304 soal, 1.728 kartu. Setelah Fase 1 saja: 144 pelajaran, 1.152 soal, 864 kartu.

Fitur tambahan: antrean ulang soal yang salah, latihan campuran, petunjuk bertahap, sumber belajar per pelajaran, dan migrasi progres lama.

## 3. Aturan mutlak

1. **Tiga bahasa selalu.** Semua teks prosa ditulis `P('id | en | jp')`. Kode, nama fungsi, dan hasil output tidak diterjemahkan.
2. **Kode harus benar-benar jalan.** Setiap potongan kode contoh dan setiap soal `out`, `bug`, `fix`, `w` dijalankan atau dikompilasi di runtime aslinya (node, `tsc`, `rustc`, `g++ -std=c++20`, `dotnet`, `go run`, dan seterusnya). Jawaban soal `out` harus sama persis dengan output nyata.
3. **Nama identifier berbahasa Inggris netral** (`name`, `score`, `age`, `add`, `mul`). Nama contoh "Alya" boleh dipakai.
4. **Tanpa emoji**, tanpa kalimat basa-basi ("Bagus sekali!", "Great job!"). Umpan balik hanya fakta dan alasan.
5. **Tanpa placeholder**: tidak ada `TODO`, `...`, lorem ipsum, atau soal setengah jadi di dalam `data/`.
6. **Satu konsep baru per pelajaran.** Penjelasan 2 sampai 4 kalimat. Satu blok kode contoh maksimal 12 baris.
7. **Soal hanya menguji yang sudah diajarkan** di pelajaran itu atau pelajaran sebelumnya menurut urutan kurikulum. Tidak ada soal jebakan atau trivia.
8. **Jawaban benar harus tunggal dan tidak ambigu.** Untuk soal yang diketik (`f`, `out`, `fix`, `w`) daftarkan semua variasi penulisan yang sah.
9. **Penjelasan (`why`) menjelaskan alasan**, bukan mengulang jawaban. Maksimal 2 kalimat.
10. **Tulis sendiri.** Jangan menyalin teks dokumentasi atau buku. Boleh menyebut nama fungsi dan istilah.
11. **Jangan ubah tampilan** (font, warna, tata letak) selain komponen baru di bagian 5, T12.
12. **Tanpa dependensi baru**, tanpa build step, tanpa framework.
13. **Commit kecil.** Setiap commit harus lolos `node tools/validate.js`.

## 4. Struktur file dan skema data v2

```
index.html
style.css
app.js
data/core.js        // P, UI (3 bahasa), LANGS = []
data/js.js  data/ts.js  data/rs.js  data/cpp.js  data/cs.js  data/go.js
data/py.js  data/java.js  data/kt.js  data/php.js  data/swift.js  data/dart.js   // Fase 2
tools/validate.js   // bagian 11
docs/decisions.md
README.md
```

`index.html` memuat `data/core.js` lebih dulu, lalu semua `data/<id>.js`, lalu `app.js`, semuanya dengan `<script src>` biasa (urutan penting). Hapus `data.js` lama setelah `UI` dipindah ke `data/core.js`. Batas ukuran total `data/*.js` adalah 3 MB; bila terlampaui, pecah per unit atau muat per bahasa saat dibuka.

### 4.1 Bentuk file bahasa

```js
LANGS.push({
  id:'js', n:'JavaScript', m:'JS',
  d:P('Bahasa web. Jalan di browser dan server. | The language of the web. Runs in browsers and on servers. | Web の言語。ブラウザでもサーバーでも動きます。'),
  doc:[['MDN JavaScript','https://developer.mozilla.org/docs/Web/JavaScript'],['javascript.info','https://javascript.info']],
  units:[
    {id:'u1', t:P('Dasar | Basics | 基本'), ls:[ /* tiga objek pelajaran */ ]},
    // u2 sampai u8
  ]
});
```

### 4.2 Bentuk pelajaran

| Field | Isi |
|---|---|
| `id` | `<bahasa>-u<n>-l<n>`, misalnya `js-u1-l2`. Stabil, tidak boleh berubah setelah rilis. |
| `t` | Judul `P()`. |
| `lvl` | 1 (unit 1-2), 2 (unit 3-5), 3 (unit 6-8). |
| `x` | Penjelasan `P()`: konsep, kapan dipakai, satu jebakan umum. 2-4 kalimat. |
| `c` | Contoh kode. Boleh string (satu blok) atau array `[{t:P(), code:'...'}]` (beberapa blok berlabel). |
| `k` | Tepat 6 kartu `[pertanyaan P(), jawaban P() atau string singkat]`: 3 definisi, 2 contoh kode atau hasil, 1 kesalahan umum. |
| `src` | Minimal 2 sumber `[nama, url]`. |
| `e` | Tepat 8 soal (bagian 4.3). |

### 4.3 Sebelas jenis soal

Setiap soal adalah array. Elemen terakhir opsional berupa objek `{hint:P(), distract:[...]}`. `hint` boleh di semua jenis, `distract` hanya untuk `o`.

| Jenis | Bentuk | Perilaku mesin |
|---|---|---|
| `c` pilihan ganda | `['c', q, [3-4 opsi], indeksBenar, why]` | Pilih satu opsi, lalu Periksa. |
| `tf` benar atau salah | `['tf', q, true/false, why]` | Dua tombol besar. |
| `ms` pilih semua yang benar | `['ms', q, [4-5 opsi], [indeksBenar,...], why]` | Opsi bisa dicentang lebih dari satu. Benar hanya bila himpunan pilihan sama persis. |
| `o` susun token | `['o', q, [token urut benar], why, {distract:[...]}?]` | Bank token = token + distract, diacak. Token diketuk untuk dipindah ke baris jawaban dan diketuk lagi untuk dilepas. |
| `p` susun baris kode | `['p', q, [3-8 baris urut benar], why]` | Seperti `o` tetapi satu baris utuh per tombol. Spasi indentasi di awal baris dipertahankan. |
| `f` isi kosong | `['f', q, 'kode dengan ___', jawaban, why]` | Setiap `___` menjadi kolom isian. `jawaban`: string, array string (satu per `___`), atau `{any:[...]}` (beberapa variasi sah). |
| `out` tebak output | `['out', q, kode, jawaban, why]` | Tampilkan kode, pengguna mengetik output satu baris. `jawaban`: string atau `{any:[...]}`. Output multibaris tidak dipakai. |
| `bug` cari baris salah | `['bug', q, kode, nomorBaris, why]` | Kode tampil per baris bernomor yang bisa diketuk. Nomor mulai dari 1. Pertanyaan harus menjelaskan gejala dan menyebut bagian yang tidak boleh diubah, supaya hanya ada satu baris benar. |
| `fix` perbaiki baris | `['fix', q, 'satu baris salah', [jawaban sah], why]` | Kolom isian terisi baris salah. Benar bila hasil edit sama dengan salah satu jawaban sah setelah normalisasi. |
| `m` pasangkan | `['m', q, [[kiri,kanan],...3-5 pasang], why]` | Dua kolom. Kolom kanan diacak. Ketuk satu kiri lalu satu kanan. Pasangan benar terkunci, pasangan salah berkedip merah. Soal dihitung benar pada percobaan pertama hanya bila tidak ada pasangan salah. |
| `w` tulis sendiri | `['w', q, [jawaban sah], why]` | Kolom isian satu baris kosong. Diterima bila cocok dengan salah satu jawaban sah setelah normalisasi. |

Aturan tambahan:

- Opsi, token, baris, dan pasangan yang berupa kode ditulis sebagai string biasa. Yang berupa prosa ditulis `P()`.
- Pertanyaan dan penjelasan selalu `P()`.
- Id statistik soal: `<idPelajaran>.e<indeks>`. Id kartu: `<idPelajaran>.k<indeks>`. Urutan tidak boleh diubah setelah rilis.

### 4.4 Normalisasi jawaban ketikan

Pakai fungsi ini di `app.js` untuk jenis `f`, `out`, `fix`, `w`. Spasi di sekitar tanda baca dan operator diabaikan, tanda kutip ganda dan tunggal dianggap sama, titik koma di akhir diabaikan, huruf besar dan kecil tetap dibedakan.

```js
const norm=s=>String(s).replace(/"/g,"'").replace(/\s+/g,' ').trim()
  .replace(/\s*([()[\]{},;:.=+\-*/%<>!&|?^~])\s*/g,'$1').replace(/;$/,'');
```

Contoh: `console.log( 17%5 )` sama dengan `console.log(17 % 5);`, tetapi `letx=5` tidak sama dengan `let x = 5` karena spasi antar kata tetap dihitung.

### 4.5 Pelajaran lama dipertahankan

Dua pelajaran lama per bahasa dipindah ke id baru. Tiga kartu lama menjadi `k0` sampai `k2`, tiga soal lama menjadi `e0` sampai `e2` (jenis `c`, `o`, `f`). Tambahkan 3 kartu dan 5 soal baru sesudahnya.

| Bahasa | Pelajaran lama 1 | Pelajaran lama 2 |
|---|---|---|
| js | `js-u1-l1` Variabel dan tipe | `js-u4-l1` Fungsi |
| ts | `ts-u1-l1` Anotasi tipe | `ts-u6-l1` Interface |
| rs | `rs-u1-l1` Variabel dan mut | `rs-u4-l1` Fungsi |
| cpp | `cpp-u1-l1` Variabel dan tipe | `cpp-u4-l1` Fungsi |
| cs | `cs-u1-l1` Variabel dan tipe | `cs-u4-l1` Method |
| go | `go-u1-l1` Variabel | `go-u4-l1` Fungsi |

## 5. Perubahan mesin (`app.js`, `style.css`, `data/core.js`)

Kerjakan T1 sampai T16 sebelum menulis konten. Setiap tugas punya kriteria lulus.

**T1. Memuat data v2.** Ganti akses `l.ls` menjadi `l.units[].ls[]`. Buat `lessons(lang)` yang meratakan semua pelajaran berurutan dan `findLesson(id)`. Lulus: beranda dan halaman bahasa tampil dari data v2.

**T2. Migrasi progres.** Jalankan saat memuat `localStorage` dan saat mengimpor kode Sinkron. Progres lama tidak boleh hilang.

```js
const OLD={js:['js-u1-l1','js-u4-l1'],ts:['ts-u1-l1','ts-u6-l1'],rs:['rs-u1-l1','rs-u4-l1'],cpp:['cpp-u1-l1','cpp-u4-l1'],cs:['cs-u1-l1','cs-u4-l1'],go:['go-u1-l1','go-u4-l1']};
function migrate(S){
  if(S.v===2)return S;
  const n={v:2,xp:S.xp||0,streak:S.streak||0,last:S.last||'',done:{},box:{},wrong:{},best:{}};
  for(const id in OLD)OLD[id].forEach((lid,i)=>{if(S.done&&S.done[id+i])n.done[lid]=1});
  for(const k in S.box||{}){const m=k.match(/^([a-z]+)(\d+)\.(\d+)$/);if(m&&OLD[m[1]]&&OLD[m[1]][+m[2]])n.box[`${OLD[m[1]][+m[2]]}.k${m[3]}`]=S.box[k]}
  return n;
}
```

Lulus: mengimpor kode Sinkron dari versi lama menghasilkan pelajaran lama tetap bertanda selesai.

**T3. Rute.** `#/` beranda, `#/l/<bahasa>`, `#/t/<idPelajaran>`, `#/p/<idPelajaran>`, `#/f/<bahasa>` (kartu semua pelajaran), `#/f/<idPelajaran>` (kartu satu pelajaran), `#/r` (latihan campuran semua bahasa), `#/r/<bahasa>`. Rute lama dengan angka (`#/t/js/0`) dialihkan ke `#/l/js`. Hash tak dikenal kembali ke beranda.

**T4. Halaman bahasa.** Tampilkan judul, deskripsi, progres (`prog`), tombol Latihan campuran dan Kartu, lalu daftar unit. Tiap unit punya judul bertuliskan `Unit n`, hitungan selesai, dan tiga baris pelajaran dengan lencana tingkat (`Lv 1` sampai `Lv 3`) serta status Mulai atau Selesai. Pelajaran tidak dikunci. Di bawah, daftar sumber resmi `doc`. Lulus: layar 360 px tanpa scroll horizontal.

**T5. Halaman pelajaran.** Tampilkan penjelasan `x`, semua blok contoh `c` (string atau array berlabel), 6 kartu ringkas, daftar `src` sebagai tautan `target="_blank" rel="noopener"`, dan tombol Mulai latihan.

**T6. Mesin latihan.** Renderer untuk 11 jenis soal sesuai bagian 4.3. Tombol utama berlabel Periksa, lalu berubah menjadi Lanjut. Tekan Enter pada kolom isian memicu tombol utama. Kolom isian dinonaktifkan setelah diperiksa. Setelah diperiksa, bilah umpan balik di bawah menampilkan Benar atau Belum tepat, penjelasan, dan bila salah, jawaban yang benar:

| Jenis | Tampilan jawaban benar saat salah |
|---|---|
| `c` | teks opsi benar |
| `tf` | Benar atau Salah |
| `ms` | semua opsi benar dipisah baris |
| `o` | token dirangkai dengan spasi |
| `p` | baris-baris kode urut |
| `f` | template dengan kolom terisi jawaban |
| `out`, `w`, `fix` | jawaban pertama |
| `bug` | nomor baris dan isinya |
| `m` | semua pasangan |

**T7. Petunjuk.** Bila soal punya `hint`, tampilkan tombol Petunjuk di bawah soal. Ketukan pertama menampilkan teksnya. Memakai petunjuk membuat soal dihitung setara percobaan ulang untuk XP.

**T8. Antrean ulang.** Soal yang salah ditambahkan sekali lagi di akhir antrean (maksimal sekali per soal) dan menambah `S.wrong[idSoal]`. Bilah progres menghitung soal unik yang sudah dijawab benar. Pelajaran selesai bila antrean habis. Tampilkan satu kalimat `retry` di soal pertama yang salah.

**T9. XP dan skor.** Benar pada percobaan pertama tanpa petunjuk: 10 XP. Benar setelah ulang atau dengan petunjuk: 5 XP. Selesai pelajaran: +5 XP. Tanpa kesalahan dan tanpa petunjuk: +10 XP tambahan. Simpan skor terbaik di `S.best[idPelajaran]` (jumlah benar percobaan pertama dari 8). Layar akhir: `first(a,8)`, `gain`, dan `perfect` bila sempurna. Kartu tetap 2 XP. Semua aktivitas ini memperbarui streak seperti sekarang.

**T10. Latihan campuran.** Kumpulkan semua soal dari pelajaran yang sudah selesai (untuk `#/r/<bahasa>` hanya bahasa itu). Bobot tiap soal = `1 + 2*S.wrong[idSoal]`. Ambil 10 soal unik secara berbobot, urutkan agar tidak ada tiga jenis sama berturut-turut bila memungkinkan. Benar: 5 XP. Bila belum ada pelajaran selesai, tampilkan `mixNone` dan nonaktifkan tombol. Soal salah tidak diantre ulang di mode ini, tetapi menambah `S.wrong`.

**T11. Teks antarmuka baru.** Tambahkan ke `data/core.js`, lalu sambungkan ke renderer:

```js
Object.assign(UI,{
 unit:n=>[`Unit ${n}`,`Unit ${n}`,`ユニット${n}`],
 lvl:P('Tingkat | Level | レベル'),
 ex:P('Contoh kode | Code examples | コード例'),
 sources:P('Sumber belajar | Study sources | 学習リソース'),
 hint:P('Petunjuk | Hint | ヒント'),
 tTrue:P('Benar | True | 正しい'),tFalse:P('Salah | False | 誤り'),
 tipMs:P('Pilih semua yang benar. | Select all that apply. | 当てはまるものをすべて選んでください。'),
 tipM:P('Ketuk satu item di kiri, lalu pasangannya di kanan. | Tap an item on the left, then its match on the right. | 左の項目をタップし、次に右の対応する項目をタップしてください。'),
 tipBug:P('Ketuk baris yang bermasalah. | Tap the faulty line. | 問題のある行をタップしてください。'),
 tipFix:P('Perbaiki baris ini, lalu periksa. | Fix this line, then check. | この行を修正して確認してください。'),
 tipW:P('Tulis kodenya sendiri. | Write the code yourself. | 自分でコードを書いてください。'),
 tipP:P('Urutkan baris kode. | Put the code lines in order. | コードの行を正しい順序に並べてください。'),
 tipOut:P('Ketik persis hasil yang tercetak. | Type exactly what gets printed. | 出力される内容をそのまま入力してください。'),
 tipO:P('Ketuk token untuk memasang atau melepas. | Tap tokens to place or remove them. | トークンをタップして配置・取り消しします。'),
 retry:P('Soal yang salah akan muncul lagi di akhir. | Missed questions come back at the end. | 間違えた問題は最後にもう一度出ます。'),
 perfect:P('Tanpa kesalahan. | No mistakes. | ノーミス。'),
 mix:P('Latihan campuran | Mixed practice | ミックス練習'),
 mixD:P('10 soal dari pelajaran yang sudah selesai. | 10 questions from lessons you have finished. | 完了したレッスンから10問。'),
 mixNone:P('Selesaikan satu pelajaran dulu untuk membuka latihan campuran. | Finish one lesson first to unlock mixed practice. | ミックス練習を使うには、まずレッスンを1つ完了してください。'),
 prog:(a,b)=>[`${a} dari ${b} pelajaran`,`${a} of ${b} lessons`,`${b}レッスン中${a}完了`],
 first:(a,b)=>[`${a} dari ${b} benar pada percobaan pertama`,`${a} of ${b} correct on the first try`,`${b}問中${a}問が一発正解`],
 pairBad:P('Pasangan belum tepat. | That pair does not match. | その組み合わせは違います。'),
 pairsOk:P('Semua pasangan benar. | All pairs matched. | すべて正しく組み合わせました。')
});
```

**T12. CSS komponen baru.** Tambahkan di akhir `style.css`, memakai variabel yang sudah ada. Semua target ketuk minimal 44 px.

```css
.tf{display:grid;grid-template-columns:1fr 1fr;gap:.7rem}
.tf .opt{text-align:center;font-family:Geist,"Noto Sans JP",sans-serif;font-size:1rem}
.opt.good{border-color:var(--ac)}.opt.bad{border-color:var(--er)}
.match{display:grid;grid-template-columns:1fr 1fr;gap:.6rem 1rem}
.match .opt{min-height:52px;padding:.7rem .8rem;font-size:.85rem;word-break:break-word}
.match .opt.done{opacity:.35;pointer-events:none}
.codebox{background:var(--sf);border:1px solid var(--ln);border-radius:1.2rem;padding:.6rem;margin:1.2rem 0;overflow-x:auto}
.codeln{display:flex;gap:.8rem;align-items:center;width:100%;min-height:44px;padding:.3rem .8rem;border-radius:.7rem;text-align:left;font:.88rem "Geist Mono",monospace;white-space:pre}
.codeln b{flex:none;width:1.4rem;text-align:right;color:var(--mu);font-weight:400}
.codeln.on{background:var(--bg);outline:1px solid var(--ac)}
.codeln.bad{outline:1px solid var(--er)}
.pl{display:grid;gap:.5rem;margin-bottom:1.2rem}.pl .tk{text-align:left;white-space:pre;border-radius:.7rem}
textarea.in{min-height:5.5rem;padding:.8rem 1rem;resize:vertical}
.hintbtn{min-height:44px;margin-top:1rem;color:var(--ac);font-size:.88rem}
.hinttext{margin-top:.4rem;color:var(--mu);font-size:.9rem}
.unit{margin-top:2.5rem}
.unit h3{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:.4rem;font-size:1rem;letter-spacing:-.02em;color:var(--mu);font-weight:600}
.lvl{padding:.1rem .55rem;border:1px solid var(--ln);border-radius:99px;font:500 .75rem "Geist Mono",monospace;color:var(--mu)}
```

**T13. Pengacakan.** Ganti `sort(()=>Math.random()-.5)` dengan Fisher-Yates.

```js
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
```

**T14. Aksesibilitas.** Bilah umpan balik diberi `aria-live="polite"`. Fokus pindah ke kolom isian saat soal ketik muncul dan ke tombol utama setelah diperiksa. Semua tombol punya teks atau `aria-label`. Kontras teks minimal 4.5:1 (palet sekarang sudah memenuhi).

**T15. Performa.** Tanpa framework. Render ulang hanya satu soal per interaksi. Jangan menganimasikan properti selain `transform` dan `opacity`.

**T16. README.** Perbarui: struktur `data/`, cara menjalankan `node tools/validate.js`, dan cara menambah pelajaran.

Uji mesin sebelum konten: buat `docs/demo-lesson.js` (di luar `data/`) berisi satu pelajaran dengan satu contoh dari tiap 11 jenis soal, muat sementara dari `index.html` untuk uji manual di lebar 360 px dan 1280 px dalam tiga bahasa, lalu keluarkan lagi dari `index.html` sebelum merge.

## 6. Pedagogi dan komposisi soal

Tujuannya agar pengguna benar-benar bisa menulis kodenya sendiri, bukan hanya mengenali jawaban.

- **R1 Variasi.** Minimal 6 jenis soal berbeda per pelajaran. Tiga jenis sama berturut-turut dilarang (diperiksa validator).
- **R2 Urutan kesulitan.** Dua soal pertama mengenali atau mengingat (`c`, `tf`, `ms`, `m`). Bagian tengah menerapkan (`o`, `p`, `f`, `out`). Dua soal terakhir mentransfer (`bug`, `fix`, `w`).
- **R3 Komposisi wajib.** Setiap pelajaran memuat minimal satu soal pengenalan (`c`, `tf`, `ms`), satu soal produksi (`o`, `p`, `f`, `w`), dan satu soal analisis (`out`, `bug`, `fix`). Pelajaran `lvl` 2 dan 3 wajib punya `bug` atau `fix`. Pelajaran `lvl` 3 wajib punya `w` dan `out`.
- **R4 Distribusi per bahasa.** Setelah satu bahasa selesai, hitung proporsi tiap jenis soal. Tidak ada jenis di bawah 6% atau di atas 20% dari total soal bahasa itu. Seimbangkan di pelajaran yang belum ditulis.
- **R5 Petunjuk.** Minimal 3 soal per pelajaran punya `hint`. Petunjuk memberi arah, tidak menyebut jawaban persis.
- **R6 Pengecoh pilihan ganda.** Pengecoh berasal dari salah paham nyata (lupa konversi, selisih satu, salah urutan), bukan opsi yang jelas mustahil. Panjang opsi mirip. Posisi jawaban benar tersebar merata di indeks 0 sampai 3 dalam satu bahasa.
- **R7 Kartu.** 6 kartu per pelajaran: 3 definisi atau istilah, 2 contoh kode atau hasil, 1 kesalahan umum. Jawaban maksimal 2 kalimat.
- **R8 Konteks contoh.** Gunakan tema netral: skor, daftar belanja, nilai siswa, jadwal, suhu. Hindari merek, politik, dan kata kasar.
- **R9 Pengulangan berselang.** Setiap unit sesudah unit 1 punya minimal 2 soal yang memakai konsep dari unit sebelumnya (misalnya soal `out` di unit 4 memakai variabel dan operator unit 1).
- **R10 Penjelasan `x`.** Kalimat 1 konsep, kalimat 2 kapan dipakai, kalimat 3 satu jebakan umum. Kalimat 4 opsional.
- **R11 Tingkat `lvl`.** Unit 1-2 → 1, unit 3-5 → 2, unit 6-8 → 3.

### Glosarium istilah (wajib konsisten)

Bahasa Jepang memakai gaya sopan (です、ます). ID mempertahankan istilah Inggris yang lazim dipakai.

| ID | EN | JP |
|---|---|---|
| variabel | variable | 変数 |
| tipe | type | 型 |
| fungsi | function | 関数 |
| parameter | parameter | 仮引数 |
| argumen | argument | 実引数 |
| nilai kembalian | return value | 戻り値 |
| kondisi | condition | 条件 |
| perulangan | loop | ループ |
| array | array | 配列 |
| string | string | 文字列 |
| bilangan bulat | integer | 整数 |
| bilangan desimal | floating-point number | 浮動小数点数 |
| objek | object | オブジェクト |
| kelas | class | クラス |
| pewarisan | inheritance | 継承 |
| antarmuka | interface | インターフェース |
| kompilasi | compile | コンパイル |
| galat | error | エラー |
| pengecualian | exception | 例外 |
| modul | module | モジュール |
| paket | package | パッケージ |
| pustaka | library | ライブラリ |
| pointer | pointer | ポインタ |
| referensi | reference | 参照 |
| kepemilikan | ownership | 所有権 |
| peminjaman | borrowing | 借用 |
| koleksi | collection | コレクション |
| sisa bagi | remainder | 剰余 |
| pemangkatan | exponentiation | べき乗 |

## 7. Kurikulum Fase 1 (6 bahasa x 8 unit x 3 pelajaran)

Judul ditulis dalam bahasa Indonesia; sistem menerjemahkannya ke EN dan JP. Pelajaran bertanda **(lama)** sudah ada dan hanya diperkaya (bagian 4.5). Urutan pengerjaan per bahasa: js, ts, rs, cpp, cs, go.

Judul unit bersama: U1 Dasar, U2 Kondisi dan logika, U3 Perulangan, U4 Fungsi, U5 Koleksi data dan string, U6 Struktur dan objek, U7 (judul per bahasa), U8 Modul, ekosistem, dan proyek mini.

### JavaScript (`js`)

| Unit | L1 | L2 | L3 |
|---|---|---|---|
| U1 | Variabel dan tipe (lama) | Operator dan konversi tipe (contoh di bagian 10) | String dan template literal |
| U2 | if/else dan perbandingan | Operator logika, truthy dan falsy | switch dan operator ternary |
| U3 | for dan while | for...of dan for...in | break, continue, dan pola loop umum |
| U4 | Fungsi (lama) | Parameter default dan rest | Scope dan closure |
| U5 | Array dasar | Method array: map, filter, reduce | Object dan destructuring |
| U6 | Class dan constructor | Pewarisan dan super | Getter, setter, dan field private |
| U7 Error dan asinkron | try, catch, finally | Promise | async dan await |
| U8 | Modul ES (import dan export) | JSON dan localStorage | Proyek mini: daftar tugas |

### TypeScript (`ts`)

| Unit | L1 | L2 | L3 |
|---|---|---|---|
| U1 | Anotasi tipe (lama) | Tipe dasar: array, tuple, enum | any, unknown, dan inferensi tipe |
| U2 | Union dan type narrowing | Literal type dan discriminated union | Optional chaining dan nullish coalescing |
| U3 | for...of dengan tipe elemen | Object.entries dan keyof | readonly dan iterasi aman |
| U4 | Fungsi bertipe | Parameter opsional dan default | Function type dan overload |
| U5 | Array dan tuple bertipe | Record dan index signature | Utility type: Partial, Pick, Omit |
| U6 | Interface (lama) | Type alias dan intersection | Class dan access modifier |
| U7 Generics dan error | Generics dasar | Generic constraints | Penanganan error dengan unknown |
| U8 | Modul dan tsconfig | File deklarasi .d.ts dan @types | Proyek mini: validasi data API bertipe |

### Rust (`rs`)

| Unit | L1 | L2 | L3 |
|---|---|---|---|
| U1 | Variabel dan mut (lama) | Tipe skalar dan casting | Shadowing dan konstanta |
| U2 | if/else sebagai ekspresi | match | if let dan while let |
| U3 | loop dan break dengan nilai | while dan for dengan range | Iterator dasar |
| U4 | Fungsi (lama) | Ownership dan move | Referensi dan borrowing |
| U5 | Vec | String dan &str | HashMap |
| U6 | struct dan impl | enum dan Option | Trait dasar |
| U7 Error dan lifetime | Result dan operator ? | panic dibanding Result | Lifetime dasar |
| U8 | Modul dan crate | Cargo dan dependensi | Proyek mini: program CLI dengan test |

### C++ (`cpp`)

| Unit | L1 | L2 | L3 |
|---|---|---|---|
| U1 | Variabel dan tipe (lama) | Input dan output dengan cin dan cout | Operator dan casting |
| U2 | if/else dan switch | Operator perbandingan dan logika | bool dan operator ternary |
| U3 | for dan while | do-while dan nested loop | Range-based for |
| U4 | Fungsi (lama) | Parameter referensi dan const | Overloading dan default argument |
| U5 | Array dan std::array | std::vector | std::string dan std::map |
| U6 | struct dan class | Konstruktor, destruktor, dan RAII | Pewarisan dan virtual |
| U7 Memori dan error | Pointer dasar | Smart pointer | Exception |
| U8 | Header dan namespace | Template dasar | STL algorithm dan proyek mini |

### C# (`cs`)

| Unit | L1 | L2 | L3 |
|---|---|---|---|
| U1 | Variabel dan tipe (lama) | Operator dan konversi tipe | String interpolation dan Console I/O |
| U2 | if/else dan switch expression | Operator logika dan pattern matching dasar | null dan operator ?. |
| U3 | for dan foreach | while dan do-while | break, continue, dan nested loop |
| U4 | Method (lama) | Parameter opsional, named, out, dan ref | Lambda dan delegate |
| U5 | Array dan List<T> | Dictionary | LINQ dasar |
| U6 | Class dan properti | Interface dan pewarisan | record dan struct |
| U7 Error dan asinkron | try, catch, finally | async dan Task | using dan IDisposable |
| U8 | Namespace dan proyek | NuGet dan dependensi | Proyek mini: aplikasi console |

### Go (`go`)

| Unit | L1 | L2 | L3 |
|---|---|---|---|
| U1 | Variabel (lama) | Tipe dasar dan konstanta | Konversi tipe dan paket fmt |
| U2 | if dan statement inisialisasi | switch | Operator logika dan perbandingan |
| U3 | for sebagai satu-satunya loop | range | break, continue, dan label |
| U4 | Fungsi (lama) | Variadic dan closure | defer |
| U5 | Array dan slice | map | string dan rune |
| U6 | struct dan method | interface | embedding |
| U7 Error dan konkurensi | Penanganan error | panic dan recover | goroutine dan channel dasar |
| U8 | Package dan module | Testing dengan go test | Proyek mini: HTTP server sederhana |

## 8. Fase 2: bahasa baru

Kerjakan setelah Fase 1 lulus validator. Struktur sama: 8 unit x 3 pelajaran, 8 soal, 6 kartu, `lvl` mengikuti R11. Sebelum menulis konten tiap bahasa, buat `docs/curriculum-<id>.md` berisi 24 judul pelajaran dengan kerangka U1 sampai U6 yang sama seperti bagian 7 (disesuaikan dengan fitur bahasa itu), lalu U7 dan U8 seperti di tabel.

| id | Nama | `m` | U7 | U8 |
|---|---|---|---|---|
| `py` | Python | Py | Exception; context manager dan file; generator dan iterator | Modul dan package; venv dan pip; proyek mini: skrip otomasi file |
| `java` | Java | Jv | Exception; Generics; Stream dan Optional | Package dan import; Maven atau Gradle dasar; proyek mini: aplikasi console |
| `kt` | Kotlin | Kt | Null safety; Exception dan Result; Coroutine dasar | Package dan modul; Gradle dasar; proyek mini: aplikasi console |
| `php` | PHP | PHP | Exception; Namespace dan autoload; Form dan $_POST dengan validasi | Composer; PDO dan database dasar; proyek mini: formulir sederhana |
| `swift` | Swift | Sw | Optional; Error handling; async dan await dasar | Swift Package Manager; Protocol dan extension; proyek mini: program CLI |
| `dart` | Dart | Dt | Null safety; Future dan async/await; Stream dasar | Package dan pub; Testing dengan dart test; proyek mini: program CLI |

Perbarui `OLD` di migrasi hanya untuk 6 bahasa lama; bahasa baru tidak butuh migrasi.

## 9. Sumber belajar

- Tiap pelajaran: `src` minimal 2 sumber, satu dokumentasi resmi dan satu bahan belajar kedua dari domain yang diizinkan di bawah.
- Tiap bahasa: `doc` berisi 2 sampai 4 sumber utama.
- URL harus `https`, mengarah ke halaman topiknya langsung (bukan halaman depan), gratis, dan tanpa login.
- Jalankan `node tools/validate.js --links` sebelum tiap rilis dan perbaiki setiap URL yang tidak membalas 2xx.

| id | Domain yang diizinkan |
|---|---|
| js | developer.mozilla.org, javascript.info, tc39.es, nodejs.org |
| ts | www.typescriptlang.org |
| rs | doc.rust-lang.org, www.rust-lang.org, docs.rs |
| cpp | en.cppreference.com, www.learncpp.com, isocpp.org |
| cs | learn.microsoft.com |
| go | go.dev, pkg.go.dev |
| py | docs.python.org |
| java | docs.oracle.com, dev.java |
| kt | kotlinlang.org |
| php | www.php.net |
| swift | docs.swift.org, www.swift.org |
| dart | dart.dev |

## 10. Pelajaran acuan (standar mutu)

Pelajaran di bawah ini sudah lolos `tools/validate.js` dan memakai delapan jenis soal berbeda. Tiru kedalaman penjelasan, kualitas pengecoh, dan gaya penjelasan jawabannya. Simpan sebagai `js-u1-l2` di `data/js.js`.

```js
{id:'js-u1-l2',
 t:P('Operator dan konversi tipe | Operators and type conversion | 演算子と型変換'),
 lvl:1,
 x:P('Operator aritmatika bekerja pada angka, tetapi + juga menyambung string. JavaScript mengonversi tipe secara otomatis pada beberapa operator, jadi gunakan === dan konversi eksplisit seperti Number() agar hasilnya mudah diprediksi. | Arithmetic operators work on numbers, but + also joins strings. JavaScript converts types automatically for some operators, so use === and explicit conversions like Number() to keep results predictable. | 算術演算子は数値に使いますが、+ は文字列の連結にも使われます。JavaScript は一部の演算子で自動的に型変換するため、=== と Number() のような明示的な変換で結果を予測しやすくしましょう。'),
 c:[
  {t:P('Operator dasar | Basic operators | 基本の演算子'),code:`console.log(7 + 2);   // 9
console.log(7 % 2);   // 1
console.log(2 ** 3);  // 8`},
  {t:P('Konversi tipe | Type conversion | 型変換'),code:`console.log("5" + 3);          // "53"
console.log("5" - 3);          // 2
console.log(Number("5") + 3);  // 8`}],
 k:[
  [P('Hasil ekspresi "5" + 3? | What is the result of "5" + 3? | 式 "5" + 3 の結果は?'),P('"53". Operator + menyambung string jika salah satu sisi berupa string. | "53". The + operator joins strings if either side is a string. | "53"。どちらかが文字列なら + は連結します。')],
  [P('Hasil ekspresi "5" - 3? | What is the result of "5" - 3? | 式 "5" - 3 の結果は?'),P('2. Operator - selalu mengonversi operand ke angka. | 2. The - operator always converts operands to numbers. | 2。- はオペランドを常に数値に変換します。')],
  [P('Fungsi operator %? | What does the % operator do? | % 演算子の役割は?'),P('Menghasilkan sisa bagi (modulo). | Gives the remainder (modulo). | 剰余(モジュロ)を返します。')],
  [P('Fungsi operator **? | What does the ** operator do? | ** 演算子の役割は?'),P('Pemangkatan: 2 ** 3 bernilai 8. | Exponentiation: 2 ** 3 is 8. | べき乗: 2 ** 3 は 8 です。')],
  [P('Hasil Number("abc")? | What does Number("abc") return? | Number("abc") の結果は?'),'NaN'],
  [P('Hasil typeof NaN? | What does typeof NaN return? | typeof NaN の結果は?'),'"number"']],
 src:[['MDN: Expressions and operators','https://developer.mozilla.org/docs/Web/JavaScript/Guide/Expressions_and_operators'],['javascript.info: Type Conversions','https://javascript.info/type-conversions']],
 e:[
  ['c',P('Apa nilai dari ekspresi "5" + 3? | What is the value of the expression "5" + 3? | 式 "5" + 3 の値は?'),['8','"53"','NaN','TypeError'],1,P('Jika salah satu sisi + adalah string, JavaScript menyambung keduanya menjadi string. | If either side of + is a string, JavaScript joins both into a string. | + の片方が文字列なら、JavaScript は両方を連結して文字列にします。')],
  ['tf',P('Benar atau salah: ekspresi "5" - 3 bernilai 2. | True or false: the expression "5" - 3 equals 2. | 正誤: 式 "5" - 3 は 2 になる。'),true,P('Operator - tidak menyambung string, jadi "5" dikonversi ke angka. | The - operator does not join strings, so "5" is converted to a number. | - は文字列を連結しないため、"5" は数値に変換されます。')],
  ['out',P('Apa yang dicetak kode ini? Ketik persis hasilnya. | What does this code print? Type the exact result. | このコードは何を出力しますか? 結果をそのまま入力してください。'),'console.log(7 % 2, 2 ** 3);','1 8',P('% memberi sisa bagi (1), ** memangkatkan (8), dan console.log memisahkan argumen dengan spasi. | % gives the remainder (1), ** raises to a power (8), and console.log separates arguments with a space. | % は余り(1)、** はべき乗(8)で、console.log は引数をスペースで区切って出力します。')],
  ['f',P('Lengkapi agar hasilnya angka 8, bukan string. | Complete it so the result is the number 8, not a string. | 結果が文字列ではなく数値の 8 になるよう補ってください。'),'console.log(___("5") + 3);','Number',P('Number() mengubah string menjadi angka sebelum dijumlahkan. | Number() turns the string into a number before adding. | Number() は足す前に文字列を数値に変換します。'),{hint:P('Nama fungsinya diawali huruf kapital. | The function name starts with a capital letter. | 関数名は大文字で始まります。')}],
  ['bug',P('Nilai a berasal dari input dan selalu string. Hasil seharusnya 13, tetapi tercetak 103. Ketuk baris yang perlu diperbaiki. | Value a comes from input and is always a string. The result should be 13 but prints 103. Tap the line that needs fixing. | a は入力由来で常に文字列です。結果は 13 になるはずが 103 と出力されます。修正が必要な行をタップしてください。'),`const a = "10";
const b = 3;
const total = a + b;
console.log(total);`,3,P('a berisi string sehingga + menyambung. Ganti menjadi Number(a) + b. | a holds a string, so + joins. Change it to Number(a) + b. | a は文字列なので + は連結になります。Number(a) + b に直しましょう。')],
  ['o',P('Susun baris yang mengubah teks "42" menjadi angka dan menyimpannya di n. | Build the line that converts the text "42" to a number and stores it in n. | 文字列 "42" を数値に変換して n に格納する行を作ってください。'),['const','n','=','Number("42")',';'],P('Number("42") menghasilkan angka 42. | Number("42") gives the number 42. | Number("42") は数値の 42 を返します。'),{distract:['String("42")']}],
  ['m',P('Pasangkan setiap ekspresi dengan hasilnya. | Match each expression with its result. | 各式を結果と組み合わせてください。'),[['"5" + 3','"53"'],['"5" - 3','2'],['7 % 2','1'],['2 ** 3','8']],P('Hanya + yang menyambung string; operator lain mengonversi ke angka. | Only + joins strings; the other operators convert to numbers. | 文字列を連結するのは + だけで、他の演算子は数値に変換します。')],
  ['w',P('Tulis satu baris yang mencetak sisa bagi 17 dengan 5. | Write one line that prints the remainder of 17 divided by 5. | 17 を 5 で割った余りを出力する1行を書いてください。'),['console.log(17 % 5);'],P('Operator % menghasilkan sisa bagi, yaitu 2. | The % operator gives the remainder, which is 2. | % 演算子は余りの 2 を返します。'),{hint:P('Gunakan console.log dan operator modulo. | Use console.log and the modulo operator. | console.log と剰余演算子を使います。')}]
 ]}
```

## 11. Validator

Simpan sebagai `tools/validate.js`. Skrip memuat semua file di `data/` dan memeriksa struktur, jumlah, jenis soal, kelengkapan tiga bahasa, aksara Jepang, emoji, domain sumber, dan pola tiga soal sama berturut-turut. Dengan `--links` skrip juga membuka setiap URL sumber. Jalankan sebelum setiap commit; kode keluar 1 berarti ada masalah.

```js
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
```

Catatan: opsi `--min-units` dan `--min-lessons` hanya untuk menguji data sebagian. Rilis memakai nilai bawaan (8 unit, 3 pelajaran).

## 12. Alur kerja dan definisi selesai

1. Buat branch `content-v2`.
2. **Fase 0:** kerjakan T1 sampai T16 dan uji dengan `docs/demo-lesson.js`.
3. **Fase 1:** per bahasa, per unit: tulis 3 pelajaran, jalankan semua kode di runtime aslinya, jalankan validator, periksa terjemahan JP dengan glosarium bagian 6, lalu commit (misalnya `feat(js): unit 2`).
4. **Fase 2:** ulangi untuk 6 bahasa baru.
5. Perbarui README dan hapus `data.js` lama.

Bahasa dianggap selesai bila seluruh daftar ini benar:

- [ ] `node tools/validate.js` lulus tanpa masalah dan `--links` lulus.
- [ ] 24 pelajaran, 192 soal, 144 kartu.
- [ ] Setiap kode contoh dan jawaban `out` sudah dijalankan di runtime asli.
- [ ] Distribusi jenis soal memenuhi R4.
- [ ] Terjemahan JP dibaca ulang dan istilahnya sesuai glosarium.
- [ ] Uji manual pada lebar 360 px dan 1280 px dalam ID, EN, JP: tidak ada teks terpotong, tidak ada scroll horizontal, semua jenis soal bisa dijawab dengan sentuhan dan dengan keyboard.
- [ ] Mengimpor kode Sinkron versi lama tetap mempertahankan progres.

## 13. Prompt siap salin untuk agen

```
Kerjakan proyek "Learning Language" sesuai dokumen learning-language-expansion-spec.md.
Urutan: Fase 0 (mesin, T1-T16), Fase 1 (6 bahasa x 24 pelajaran), Fase 2 (6 bahasa baru).
Patuhi bagian 3 (aturan mutlak) tanpa pengecualian. Setiap potongan kode dan setiap jawaban soal
harus dijalankan di runtime aslinya sebelum ditulis ke data. Semua teks prosa tiga bahasa (id, en, jp)
dengan format P('id | en | jp') dan glosarium bagian 6. Jalankan node tools/validate.js sebelum setiap commit.
Jangan mengubah tampilan di luar komponen yang disebut di T12. Jangan menambah dependensi atau build step.
Berhenti setelah tiap bahasa selesai dan laporkan: jumlah pelajaran, soal, kartu, distribusi jenis soal,
dan hasil validator. Tiru kualitas pelajaran acuan di bagian 10.
```
