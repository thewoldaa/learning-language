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

## Status (Fase 0 selesai, Fase 1 sebagian)

- Mesin v2 (T1–T16): selesai dan diuji manual di browser (semua 11 jenis soal
  pernah dirender & dijawab; antre ulang, XP, streak, migrasi v1→v2 teruji).
- Konten: 12 bahasa, 48 pelajaran, 384 soal, 288 kartu. Pelajaran lama v1
  (2 per bahasa, 6 bahasa) dipertahankan sebagai `*-u1-l1` dan `*-u4-l1`
  (ts: `ts-u6-l1`) dan diperkaya menjadi 6 kartu + 8 soal; pelajaran acuan
  `js-u1-l2` dari spek dipakai apa adanya. Python ditambahkan sebagai bahasa ke-7,
  lalu Java, Kotlin, PHP, Swift, Dart masing-masing 3 pelajaran (Fase 2 dimulai).
- Validator lulus dengan `--min-units=1 --min-lessons=1` karena korpus belum
  8 unit × 3 pelajaran per bahasa seperti target Fase 1 penuh.
- `node tools/check-out.js`: 29 soal `out` lulus di runtime asli
  (node, python, node type-stripping untuk TS, rustc, g++, dotnet) ditambah
  3 soal Java via javac; soal Go/Kotlin/PHP/Swift/Dart tidak dijalankan
  (tidak ada toolchain di mesin pengembangan).

## Lanjutannya

- Lengkapi tiap bahasa menjadi 8 unit × 3 pelajaran sesuai kurikulum spek
  bagian 7 dan 8 (Java, Kotlin, PHP, Swift, Dart untuk Fase 2), lalu jalankan
  `node tools/validate.js` (bawaan) dan `--links` sebelum rilis penuh.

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
- Typo konten diperbaiki: `quotion` ? `quotient` (go-u4-l1), `Kemana` ? `Ke mana`
  (cs-u4-l1).
