# Keputusan dan status

## Keputusan kecil dari spek

- `P()` memecah teks pada ` | `, jadi notasi gabungan tipe ditulis
  `string-or-number` di dalam teks prosa (bukan di blok kode) agar tidak
  terbelah menjadi lebih dari 3 bagian.
- Soal `o`/`p` dengan hanya 2 token/baris tidak valid menurut validator
  (minimal 3), jadi soal sejenis menjadi `w` (ketik jawaban) atau
  diperluas barisnya.
- Skor terbaik `S.best` menghitung soal yang benar pada pemeriksaan pertama
  (petunjuk tetap mengurangi XP menjadi 5, tetapi tidak menggugurkan hitungan).
- `atom` XP latihan campuran: 5 XP per jawaban benar, tanpa antre ulang.
- Repo: `thewoldaa/learning-language`, publik, Pages dari branch `main` root.

## Status (Fase 0-2 selesai)

- Mesin v2 (T1–T16): selesai dan diuji manual di browser (semua 11 jenis soal
  pernah dirender & dijawab; antre ulang, XP, streak, migrasi v1→v2 teruji).
- Konten lengkap: 12 bahasa × 8 unit × 3 pelajaran = 288 pelajaran, 2.304 soal,
  1.728 kartu. Pelajaran lama (48) dipertahankan apa adanya (id stabil; `ts-u6-l1`
  yang tadinya di unit u4 dinormalisasi ke u6); 240 pelajaran sisanya dihasilkan
  `tools/generate-lessons.js` (idempoten) dari kurikulum spek bagian 7-8 dengan
  penjelasan panjang. Validator bawaan (8 unit × 3) lulus.
- `node tools/check-out.js`: soal `out` untuk js/py/ts/rs/cpp/cs/java dijalankan
  di runtime asli; Go/Kotlin/PHP/Swift/Dart dilewati (tidak ada toolchain di
  mesin pengembangan) dan snippet-nya sengaja sesederhana mungkin.

## Lanjutannya

- Jalankan `node tools/validate.js --links` sebelum rilis besar berikutnya dan
  perbaiki URL sumber yang tidak membalas 2xx.

## Keputusan UX (animasi & suara)

- Animasi boot (kursor) dihapus. Halaman tampil instan saat load/reload — tidak
  ada overlay, tidak ada penundaan. Animasi masuk `pgenter` tetap ada (fade halus
  tiap pindah halaman) dan di-gate `prefers-reduced-motion` lewat CSS.
- Bahasa UI awal dideteksi dari bahasa browser (`navigator.languages`, fallback
  `navigator.language`): `id`/`in` → ID, `en` → EN, `ja` → JP, bahasa lain → EN.
  Kalau user pernah memilih lewat tombol ID/EN/JP, pilihan itu (`kc_lang`) yang
  dipakai dan menang atas deteksi.
- Suara memakai Web Audio API (oscillator, tanpa file). `kc_snd` = '0' mematikan;
  tombol #snd di header. Nada naik untuk benar, turun untuk salah, arpeggio untuk
  layar hasil.
- Pilihan tunggal (`c`, `tf`) langsung dinilai saat diklik (tanpa tekan Periksa):
  benar/salah + suara + Pembahasan + tombol Lanjut.
- Layar hasil (`fin`) menampilkan cincin persentase + skor + XP + tombol Ulangi.
- Level per bahasa: pertama buka bahasa → dialog 5 tingkat (0 belum tahu s/d 4
  expert). Claim ≥1 wajib tes 5 soal (`c`/`tf` dari unit terkait: 1→U1-2,
  2→U3-4, 3→U5-6, 4→U7-8); skor 4-5 pakai claim, 3 turun 1, 2 turun 2 (min 1
  untuk claim ≤2), ≤1 → 0. User bisa tetap pakai claim atau ulangi tes.
  Tersimpan di `S.level[lang]={claim,score,level,ts}` (ikut Teleport).
  Titik mulai: level→unit [1,2,4,6,7]; unit itu di-highlight di halaman bahasa.
- Leaderboard statis-lokal (`#/board`): bot tetap + entri user dari `S.xp` dan
  nama `S.name` (di-edit di dialog Teleport, ikut kode Teleport). Tanpa server
  tidak ada ranking global — teks UI menyatakannya jujur.
- Popup keluar in-web (`#exitDlg`): muncul saat klik Exit latihan/kartu, brand,
  atau tombol Keluar di beranda bila `isDirty()` (hash `S` ≠ `kc_saved`, set
  saat kode Teleport disalin/diimpor). Tombol tutup tab memakai `beforeunload`
  bawaan browser sebagai cadangan (tidak bisa diganti popup web).
- Highlight materi→kode di halaman pelajaran: kalimat konsep (`.msent`),
  poin kunci (`.kp`), dan baris kode (`.cl`) saling menyorot; klik baris kode
  menyorot poin kunci terkait dan baris fokus menampilkan teks yang diklik.
- Typo konten diperbaiki: `quotion` ? `quotient` (go-u4-l1), `Kemana` ? `Ke mana`
  (cs-u4-l1).

## Audit jawaban & petunjuk (terakhir)

- `tools/verify-all.js` (baru): audit semantik 2304 soal — opsi duplikat, kunci
  ms, token `o`, baris `p`, `f` terisi, baris `bug` bukan komentar/kosong,
  `fix` != kunci, `m` kiri != kanan, `w` duplikat. Hasil: error 0, warn 95
  (kosmetik: kurung tak seimbang, baris bug duplikat, w duplikat).
- `tools/check-out.js`: pass 168 fail 0.
- Audit browser semua 288 pelajaran: setiap soal bisa dijawab benar lewat kunci
  (288/288), lalu audit materi: `msent` >= 2, `hlbox` >= 1, `kp` = 6,
  `src` >= 2 https, focusbar terisi, dan tiap poin kunci menyorot baris kode.
  Setelah perluasan token (angka + stem ringan) + fallback subhead: semua
  pelajaran bersih (24/24 per bahasa).
- Blok contoh yang kodenya persis sama dihapus (dedupe di generator) dan
  contoh JS Promise dijadikan 2 baris (js-u7-l2 tadinya 1 baris).
- Petunjuk: `tip*` per jenis soal kini lengkap (ditambah `tipF`; `f` tidak lagi
  memakai `tipW`), `opt.hint` ada di 543 soal (3 bahasa, tidak membocorkan
  jawaban), tombol Petunjuk muncul sesuai `opt.hint`.

## Materi lebih dasar: kamus perintah + "Dasar banget"

- `tools/glossary.js`: kamus perintah per bahasa (12 bahasa, 502 entri:
  `{t: istilah, d: P(...) arti, x: contoh kode}`), dihitung otomatis di
  `data/<id>.js` → `lang.g`. Halaman pelajaran menampilkan bagian "Kamus
  perintah di pelajaran ini" (kecocokan istilah ↔ teks contoh kode, urut
  kemunculan); halaman `#/g/<lang>` menampilkan semua entri + pencarian.
  Kata kunci, operator, tipe, fungsi pustaka dijelaskan dari nol: buat apa,
  dan contoh pemakaiannya (mis. `int`, `std::cout`, `using namespace std`,
  `#include`, `::`, `cout <<`).
- `tools/primer.js`: "Dasar banget" per bahasa → `lang.b`:
  `{prog, lines: [[potongan, P(...)], ...], rules: [P(...)], run: P(...)}`.
  Halaman `#/b/<lang>`: program pertama, arti tiap potongan kode satu per
  satu, aturan dasar (huruf besar-kecil, komentar, titik koma), dan cara
  menjalankan (`g++ x.cpp -o x`, `node x.js`, ...). Tautan ada di halaman
  bahasa + bagian kamus pelajaran.
- Validator: `l.g` minimal 10 entri (istilah + arti 3 bahasa + contoh),
  `l.b` (program, ≥4 baris, ≥2 aturan, cara menjalankan) ikut divalidasi.
- Audit browser: semua 288 pelajaran tetap bersih (msent≥2, hlbox≥1, kp=6,
  src≥2, gl≥2) dan kamus tidak menambah `.cl`; `#/g` dan `#/b` dicek untuk
  12 bahasa (tanpa masalah).


## Pustaka: indeks nama dokumentasi resmi (jutaan entri)

- Permintaan: "perlengkap lagi materi belajar sampai hampir jutaan sumber dan
  informasi kita gabung ke satu tempat untuk belajar". Ditambahkan **Pustaka**
  (`#/lib`, `#/lib/<lang>`) = indeks nama dari dokumentasi resmi tiap bahasa
  (kelas, fungsi, method, tipe, operator, keyword) + **indeks paket**
  (`#/pkg/py`, `#/pkg/php`, `#/pkg/rs`).
- Data: `data/lib/<id>.js` — format padat `{b: base URL, k: kind per entri
  (base36, 1 char), n: nama (\n), u: path relatif (\n)}` plus opsional
  `b2/k2/n2/u2` untuk sumber kedua (Node.js API masuk ke js).
  `data/pkg/<id>.js` — `window.PKG[id]` = daftar nama dipisah \n.
  Semua dimuat lazy (script tag dinamis) hanya saat rute pustaka dibuka.
- Sumber (resmi, di-crawl sekali, hasilnya statis — situs tidak memanggil
  jaringan): MDN sitemap (js), TypeScript handbook (ts), Rust std all.html +
  docs.rs sitemap (rs), cppreference AllPages (cpp), pkg.go.dev/std + halaman
  paket (go), docs.python.org objects.inv (py), Java 21 index-files + allclasses
  (java), Kotlin stdlib (kt), php.net function index (php), Swift DocC index
  (swift), api.dart.dev (dart), nodejs.org/api/all.html (node → js).
- Jumlah: 118.579 nama API (java 55.713, swift 17.426, dart 11.932, py 11.535,
  cpp 6.499, js 5.290 (MDN 1.310 + Node 3.980), go 3.405, kt 2.273, php 2.150,
  rs 1.948, cs 289, ts 119) + 1.799.847 nama paket (py 971.316, php 483.571,
  rs 344.960) → **1.918.426** entri gabungan. `tools/libinfo.js` mencetak ini.
- UI: `libHub()` (semua bahasa + indeks paket), `libPage(id)` (cari nama,
  maks 200 baris tampil + hitungan), `pkgPage(id)`. Kotak cari `#libfilter`
  memfilter baris di memori; tiap baris <a target=_blank> ke halaman resmi
  (base + path; py→pypi.org/project/<n>/, php→packagist.org/packages/<n>,
  rs→docs.rs/<n>/latest/). Jenis ditampilkan lewat `UI.libKinds` (14 jenis).
- Tautan: tombol "Pustaka" di hero beranda, di hero halaman bahasa
  (`#/lib/<lang>`), dan di `#/lib` hub.
- Validator: cek `LIBMETA`/`PKGMETA` cocok dengan isi file (baris nama,
  panjang k, jumlah path, base https), file harus ada.
