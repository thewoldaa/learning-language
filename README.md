# Learning Language

Situs belajar bahasa pemrograman dalam 3 bahasa antarmuka dan materi: ID, EN, JP.
Pelajaran singkat, kartu hafalan, dan latihan interaktif dengan 11 jenis soal:
pilihan ganda (`c`), benar/salah (`tf`), pilih semua yang benar (`ms`), susun token (`o`),
susun baris kode (`p`), isi kosong (`f`), tebak output (`out`), cari baris salah (`bug`),
perbaiki baris (`fix`), pasangkan (`m`), dan tulis sendiri (`w`).
XP, streak harian, antrean ulang soal yang salah, petunjuk bertahap, dan latihan campuran
10 soal dari pelajaran yang sudah selesai. Situs statis tanpa build (GitHub Pages).

## Isi saat ini

12 bahasa (JavaScript, TypeScript, Rust, C++, C#, Go, Python, Java, Kotlin, PHP,
Swift, Dart) · 48 pelajaran · 384 soal · 288 kartu. Rincian per bahasa:

| Bahasa | Pelajaran | Soal | Kartu |
|---|---:|---:|---:|
| JavaScript | 8 | 64 | 48 |
| TypeScript | 4 | 32 | 24 |
| Rust | 3 | 24 | 18 |
| C++ | 4 | 32 | 24 |
| C# | 4 | 32 | 24 |
| Go | 4 | 32 | 24 |
| Python | 6 | 48 | 36 |
| Java | 3 | 24 | 18 |
| Kotlin | 3 | 24 | 18 |
| PHP | 3 | 24 | 18 |
| Swift | 3 | 24 | 18 |
| Dart | 3 | 24 | 18 |

Target penuh Fase 1 menurut spek adalah 24 pelajaran per bahasa (8 unit × 3);
korpus saat ini masih sebagian — struktur datanya sudah v2 penuh sehingga
penambahan pelajaran tinggal mengisi unit berikutnya.

## Struktur

```
index.html          hanya memuat data/core.js lalu app.js (data bahasa dimuat on-demand)
style.css           tampilan + komponen soal baru
app.js              mesin latihan v2 (11 jenis soal, migrasi, campuran)
data/core.js        P(), UI 3 bahasa, LANGS=[], LANGMETA (ringkasan untuk beranda)
data/<id>.js        satu file per bahasa: units[].ls[] berisi pelajaran
tools/validate.js   pemeriksa struktur & konten
tools/check-out.js  menjalankan soal `out` di runtime asli dan membandingkan
docs/decisions.md   keputusan & status
learning-language-expansion-spec.md   spek pembuatan
```

## Ringan

- Beranda tidak memuat data pelajaran sama sekali — hanya `data/core.js` (UI +
  `LANGMETA`: nama, deskripsi, jumlah pelajaran/soal/kartu per bahasa) + `app.js`.
- `data/<id>.js` dimuat lewat `<script>` dinamis saat rute yang butuh bahasa itu
  dibuka (`#/l/<id>`, `#/t/<id>`, `#/p/<id>`, `#/f/<id>`), lalu di-cache di
  memori. Hover kartu bahasa memicu prefetch.
- File data dipadatkan (JSON satu baris): total data 490 KB → 242 KB.

## Hosting di GitHub Pages (sudah aktif)

Repo publik: <https://github.com/thewoldaa/learning-language> →
situs: <https://thewoldaa.github.io/learning-language/>.
Source Pages: branch `main`, folder `/ (root)`.

## Menambah materi

Semua materi ada di `data/<id>.js`. Setiap teks prosa ditulis
`P('id | en | jp')` (hati-hati: teks tidak boleh mengandung ` | ` — pakai kata
atau `-` sebagai gantinya). Satu pelajaran berbentuk:

```js
{id:'js-u2-l3', lvl:1, t:P('...'), x:P('...'), c:'...kode...',
 k:[[P('tanya'), P('jawab')], ...],          // tepat 6 kartu
 src:[['nama','https://...'], ['nama','https://...']],  // minimal 2
 e:[['c', P('...'), [...], 0, P('...')], ...]}           // tepat 8 soal
```

Jenis soal dan bentuknya mengikuti bagian 4.3 spek; minimal 6 jenis berbeda
per pelajaran dan tidak boleh ada 3 jenis sama berturut-turut. `id` pelajaran
stabil dan tidak boleh berubah setelah rilis.

## Validasi

```bash
node tools/validate.js --min-units=1 --min-lessons=1   # korpus saat ini (sebagian)
node tools/check-out.js                               # verifikasi jawaban out
```

Ikon logo bahasa di beranda diambil dari path Simple Icons (CC0) dan ditanam
di `app.js` sebagai `LANGICON`; warnanya `currentColor` sehingga ikut tema.

`--min-units`/`--min-lessons` hanya untuk korpus sebagian; rilis penuh Fase 1
memakai nilai bawaan (8 unit, 3 pelajaran per unit). Butuh runtime asli
(node, python, rustc, g++, dotnet, javac) untuk `check-out.js`; soal Go, Kotlin,
PHP, Swift, dan Dart belum terverifikasi runtime karena toolchain-nya tidak ada
di mesin pengembangan — snippet output bahasa-bahasa itu sengaja dibuat
sesederhana mungkin (print aritmetika/interpolasi).

## Progres dan streak

Disimpan di localStorage browser (kunci `kalcode`, format v2; progres format
lama otomatis dimigrasi). Pindah HP ke PC: tombol "Teleport" > salin kode >
tempel di perangkat lain.
