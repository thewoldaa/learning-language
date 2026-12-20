// tools/generate-lessons.js — generator authoring: melengkapi kurikulum 8 unit x 3 pelajaran semua bahasa.
// Pakai: node tools/generate-lessons.js   (idempoten: pelajaran yang sudah ada dipertahankan apa adanya)
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..');
const GLOSS = require('./glossary.js');
const PRIMER = require('./primer.js');
const ctx = vm.createContext({ console });
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/core.js'), 'utf8'), ctx);
for (const f of ['js', 'ts', 'rs', 'cpp', 'cs', 'go', 'py', 'java', 'kt', 'php', 'swift', 'dart'])
  vm.runInContext(fs.readFileSync(path.join(ROOT, `data/${f}.js`), 'utf8'), ctx);
const LANGS = vm.runInContext('LANGS', ctx);
const P3 = (a, b, c) => [a, b, c];

// ---------- helper sintaks per bahasa ----------
const semi = id => (id === 'py' || id === 'go') ? '' : ';';
const vr = (id, n) => id === 'php' ? '$' + n : n;
function printE(id, e) {
  switch (id) {
    case 'js': case 'ts': return `console.log(${e});`;
    case 'py': return `print(${e})`;
    case 'rs': return `println!("{}", ${e});`;
    case 'cpp': return `std::cout << ${e} << "\\n";`;
    case 'cs': return `Console.WriteLine(${e});`;
    case 'go': return `fmt.Println(${e})`;
    case 'java': return `System.out.println(${e});`;
    case 'kt': return `println(${e})`;
    case 'php': return `echo ${e};`;
    case 'swift': return `print(${e})`;
    case 'dart': return `print(${e});`;
  }
}
function decl(id, name, lit, kind, mut) {
  const v = vr(id, name), s = semi(id);
  switch (id) {
    case 'js': return `let ${name} = ${lit};`;
    case 'ts': { const t = { int: 'number', float: 'number', str: 'string', bool: 'boolean' }[kind]; return `let ${name}: ${t} = ${lit};`; }
    case 'rs': return `let ${mut ? 'mut ' : ''}${name} = ${lit};`;
    case 'cpp': { const t = { int: 'int', float: 'double', str: 'std::string', bool: 'bool' }[kind]; return `${t} ${name} = ${lit};`; }
    case 'cs': { const t = { int: 'int', float: 'double', str: 'string', bool: 'bool' }[kind]; return `${t} ${name} = ${lit};`; }
    case 'go': return `${name} := ${lit}`;
    case 'py': return `${name} = ${kind === 'bool' ? (lit === 'true' ? 'True' : lit === 'false' ? 'False' : lit) : lit}`;
    case 'java': { const t = { int: 'int', float: 'double', str: 'String', bool: 'boolean' }[kind]; return `${t} ${name} = ${lit};`; }
    case 'kt': return `var ${name} = ${lit}`;
    case 'php': return `$${name} = ${lit};`;
    case 'swift': return `var ${name} = ${lit}`;
    case 'dart': { const t = { int: 'int', float: 'double', str: 'String', bool: 'bool' }[kind]; return `${t} ${name} = ${lit};`; }
  }
}
const assign = (id, n, e) => `${vr(id, n)} = ${e}${semi(id)}`;
const addAssign = (id, n, e) => `${vr(id, n)} += ${e}${semi(id)}`;
const concat = (id, a, b) => id === 'php' ? `${a} . ${b}` : id === 'rs' ? `format!("{}{}", ${a}, ${b})` : `${a} + ${b}`;
const lenE = (id, coll) => {
  switch (id) {
    case 'js': case 'ts': case 'dart': case 'java': return `${coll}.length`;
    case 'rs': case 'cpp': case 'kt': return id === 'kt' ? `${coll}.size` : id === 'rs' ? `${coll}.len()` : `${coll}.size()`;
    case 'cs': return `${coll}.Length`;
    case 'go': case 'py': return `len(${coll})`;
    case 'php': return `count($${coll})`;
    case 'swift': return `${coll}.count`;
  }
};
const idxE = (id, coll, i) => id === 'php' ? `$${coll}[${i}]` : `${coll}[${i}]`;
function collDecl(id, name, elems) {
  const v = vr(id, name);
  switch (id) {
    case 'js': case 'ts': case 'py': case 'swift': case 'dart': return `${id === 'dart' ? 'var' : id === 'swift' ? 'let' : id === 'py' ? '' : 'let'} ${name} = [${elems}]${semi(id)}`.replace(' =', ' =').trimStart();
    case 'rs': return `let ${name} = vec![${elems}];`;
    case 'cpp': return `std::vector<int> ${name} = {${elems}};`;
    case 'cs': return `int[] ${name} = {${elems}};`;
    case 'go': return `${name} := []int{${elems}}`;
    case 'java': return `int[] ${name} = {${elems}};`;
    case 'kt': return `val ${name} = listOf(${elems})`;
    case 'php': return `$${name} = [${elems}];`;
  }
}
function collStrDecl(id, name, elems) {
  const items = elems.map(x => `"${x}"`).join(', ');
  switch (id) {
    case 'rs': return `let ${name} = vec![${items}];`;
    case 'cpp': return `std::vector<std::string> ${name} = {${items}};`;
    case 'cs': return `string[] ${name} = {${items}};`;
    case 'go': return `${name} := []string{${items}}`;
    case 'java': return `String[] ${name} = {${items}};`;
    case 'kt': return `val ${name} = listOf(${items})`;
    case 'php': return `$${name} = [${items}];`;
    case 'dart': return `var ${name} = <String>[${items}];`;
    case 'ts': return `let ${name}: string[] = [${items}];`;
    default: return decl(id, name, `[${items}]`, 'str');
  }
}
const ind = (lines, n = 4) => lines.map(l => l === '' ? '' : ' '.repeat(n) + l);
function ifLines(id, cond, thenLines, elseLines) {
  if (id === 'py') {
    const out = [`if ${cond}:`, ...ind(thenLines, 4)];
    if (elseLines) out.push('else:', ...ind(elseLines, 4));
    return out;
  }
  const c = id === 'rs' ? cond : `(${cond})`;
  const out = [`if ${c} {`, ...ind(thenLines, 4), '}'];
  if (elseLines) out.push('else {', ...ind(elseLines, 4), '}');
  return out;
}
function forCount(id, v, from, toIncl, bodyLines) {
  const V = vr(id, v);
  let h;
  switch (id) {
    case 'js': case 'ts': h = `for (let ${v} = ${from}; ${v} <= ${toIncl}; ${v}++) {`; break;
    case 'rs': h = `for ${v} in ${from}..=${toIncl} {`; break;
    case 'cpp': case 'cs': case 'java': h = `for (int ${v} = ${from}; ${v} <= ${toIncl}; ${v}++) {`; break;
    case 'go': h = `for ${v} := ${from}; ${v} <= ${toIncl}; ${v}++ {`; break;
    case 'py': h = `for ${v} in range(${from}, ${toIncl + 1}):`; break;
    case 'kt': h = `for (${v} in ${from}..${toIncl}) {`; break;
    case 'php': h = `for ($${v} = ${from}; $${v} <= ${toIncl}; $${v}++) {`; break;
    case 'swift': h = `for ${v} in ${from}...${toIncl} {`; break;
    case 'dart': h = `for (var ${v} = ${from}; ${v} <= ${toIncl}; ${v}++) {`; break;
  }
  return [h, ...ind(bodyLines, 4), ...(id === 'py' ? [] : ['}'])];
}
function foreachLines(id, coll, v, bodyLines) {
  const V = vr(id, v);
  let h;
  switch (id) {
    case 'js': case 'ts': h = `for (const ${v} of ${coll}) {`; break;
    case 'rs': h = `for ${v} in ${coll}.iter() {`; break;
    case 'cpp': h = `for (int ${v} : ${coll}) {`; break;
    case 'cs': h = `foreach (int ${v} in ${coll}) {`; break;
    case 'go': h = `for _, ${v} := range ${coll} {`; break;
    case 'py': h = `for ${v} in ${coll}:`; break;
    case 'java': h = `for (int ${v} : ${coll}) {`; break;
    case 'kt': h = `for (${v} in ${coll}) {`; break;
    case 'php': h = `foreach ($${coll} as $${v}) {`; break;
    case 'swift': h = `for ${v} in ${coll} {`; break;
    case 'dart': h = `for (final ${v} in ${coll}) {`; break;
  }
  return [h, ...ind(bodyLines, 4), ...(id === 'py' ? [] : ['}'])];
}
function funcAdd(id) {
  switch (id) {
    case 'js': return `function add(a, b) { return a + b; }`;
    case 'ts': return `function add(a: number, b: number): number { return a + b; }`;
    case 'rs': return `fn add(a: i32, b: i32) -> i32 { a + b }`;
    case 'cpp': return `int add(int a, int b) { return a + b; }`;
    case 'cs': return `int Add(int a, int b) { return a + b; }`;
    case 'go': return `func add(a, b int) int { return a + b }`;
    case 'py': return `def add(a, b):\n    return a + b`;
    case 'java': return `static int add(int a, int b) { return a + b; }`;
    case 'kt': return `fun add(a: Int, b: Int): Int { return a + b }`;
    case 'php': return `function add($a, $b) { return $a + $b; }`;
    case 'swift': return `func add(_ a: Int, _ b: Int) -> Int { return a + b }`;
    case 'dart': return `int add(int a, int b) { return a + b; }`;
  }
}
const callAdd = id => id === 'cs' ? 'Add(2, 3)' : 'add(2, 3)';
// Bungkus body menjadi program utuh. pre = baris di luar main (fungsi/tipe), imports = khusus java.
function wrapProg(id, body, pre = [], imports = []) {
  const B = ind(body, 4), P = pre.join('\n');
  switch (id) {
    case 'js': case 'ts': case 'py': case 'swift': case 'cs': return [...pre, ...body].join('\n');
    case 'php': return `<?php\n${[...pre, ...body].join('\n')}`;
    case 'rs': return `${P ? P + '\n' : ''}fn main() {\n${B.join('\n')}\n}`;
    case 'cpp': return `#include <iostream>\n#include <string>\n#include <vector>\n#include <map>\n${P ? P + '\n' : ''}int main() {\n${B.join('\n')}\n}`;
    case 'go': return `package main\n\nimport "fmt"\n${P ? '\n' + P + '\n' : ''}\nfunc main() {\n${B.join('\n')}\n}`;
    case 'java': return `${imports.length ? imports.join('\n') + '\n' : ''}public class Main {\n${P ? ind(P.split('\n')).join('\n') + '\n' : ''}    public static void main(String[] args) {\n${B.join('\n')}\n    }\n}`;
    case 'kt': return `${P ? P + '\n' : ''}fun main() {\n${B.join('\n')}\n}`;
    case 'dart': return `${P ? P + '\n' : ''}void main() {\n${B.join('\n')}\n}`;
  }
}
// Fragmen pelajaran: java/cpp sebagai program utuh, lainnyaboleh fragmen seperti pelajaran lama.
function frag(id, body, pre = [], imports = []) {
  if (id === 'java' || id === 'cpp') return wrapProg(id, body, pre, imports);
  return [...pre, ...body].join('\n');
}

// ---------- istilah per bahasa (untuk soal m) ----------
const MEAN = {
  print: P3('mencetak nilai ke layar', 'prints a value to the screen', '画面に値を出力する'),
  decl: P3('mendeklarasikan variabel baru', 'declares a new variable', '新しい変数を宣言する'),
  loop: P3('mengulang blok kode', 'repeats a block of code', 'コードブロックを繰り返す'),
  cond: P3('memilih cabang berdasarkan kondisi', 'chooses a branch based on a condition', '条件によって分岐を選ぶ'),
  fn: P3('mendefinisikan fungsi', 'defines a function', '関数を定義する'),
  ret: P3('mengembalikan nilai dari fungsi', 'returns a value from a function', '関数から値を返す'),
  arr: P3('menyimpan beberapa nilai dalam satu nama', 'stores several values under one name', '複数の値を1つの名前で保持する'),
  cls: P3('mendefinisikan tipe data buatan sendiri', 'defines a custom data type', '独自の型を定義する'),
};
const TERMS = {
  js: [['console.log', 'print'], ['let', 'decl'], ['const', 'decl'], ['for', 'loop'], ['if', 'cond'], ['function', 'fn'], ['return', 'ret'], ['class', 'cls']],
  ts: [['console.log', 'print'], ['let', 'decl'], ['for', 'loop'], ['if', 'cond'], ['function', 'fn'], ['return', 'ret'], ['interface', 'cls'], ['type', 'cls']],
  rs: [['println!', 'print'], ['let', 'decl'], ['let mut', 'decl'], ['for', 'loop'], ['if', 'cond'], ['fn', 'fn'], ['struct', 'cls'], ['impl', 'cls']],
  cpp: [['std::cout', 'print'], ['int', 'decl'], ['for', 'loop'], ['if', 'cond'], ['return', 'ret'], ['class', 'cls'], ['struct', 'cls'], ['auto', 'decl']],
  cs: [['Console.WriteLine', 'print'], ['int', 'decl'], ['for', 'loop'], ['if', 'cond'], ['return', 'ret'], ['class', 'cls'], ['foreach', 'loop'], ['var', 'decl']],
  go: [['fmt.Println', 'print'], [':=', 'decl'], ['var', 'decl'], ['for', 'loop'], ['if', 'cond'], ['func', 'fn'], ['return', 'ret'], ['type', 'cls']],
  py: [['print', 'print'], ['=', 'decl'], ['for', 'loop'], ['if', 'cond'], ['def', 'fn'], ['return', 'ret'], ['class', 'cls'], ['range', 'loop']],
  java: [['System.out.println', 'print'], ['int', 'decl'], ['for', 'loop'], ['if', 'cond'], ['return', 'ret'], ['class', 'cls'], ['static', 'fn'], ['String', 'decl']],
  kt: [['println', 'print'], ['var', 'decl'], ['val', 'decl'], ['for', 'loop'], ['if', 'cond'], ['fun', 'fn'], ['return', 'ret'], ['class', 'cls']],
  php: [['echo', 'print'], ['$var', 'decl'], ['for', 'loop'], ['if', 'cond'], ['function', 'fn'], ['return', 'ret'], ['class', 'cls'], ['foreach', 'loop']],
  swift: [['print', 'print'], ['var', 'decl'], ['let', 'decl'], ['for', 'loop'], ['if', 'cond'], ['func', 'fn'], ['return', 'ret'], ['class', 'cls']],
  dart: [['print', 'print'], ['var', 'decl'], ['final', 'decl'], ['for', 'loop'], ['if', 'cond'], ['return', 'ret'], ['class', 'cls'], ['int', 'fn']],
};
const SRC = {
  js: [['MDN JavaScript', 'https://developer.mozilla.org/docs/Web/JavaScript'], ['javascript.info', 'https://javascript.info']],
  ts: [['TypeScript Handbook', 'https://www.typescriptlang.org/docs/handbook/intro.html'], ['TypeScript Docs', 'https://www.typescriptlang.org/docs/']],
  rs: [['The Rust Book', 'https://doc.rust-lang.org/book/'], ['Rust std docs', 'https://doc.rust-lang.org/std/']],
  cpp: [['cppreference', 'https://en.cppreference.com/w/cpp/language'], ['LearnCpp', 'https://www.learncpp.com/']],
  cs: [['Microsoft C# Docs', 'https://learn.microsoft.com/en-us/dotnet/csharp/'], ['.NET Docs', 'https://learn.microsoft.com/en-us/dotnet/']],
  go: [['Go Documentation', 'https://go.dev/doc/'], ['pkg.go.dev', 'https://pkg.go.dev/std']],
  py: [['Python Tutorial', 'https://docs.python.org/3/tutorial/'], ['Python Docs: Built-in Types', 'https://docs.python.org/3/library/stdtypes.html']],
  java: [['Java Tutorials', 'https://docs.oracle.com/javase/tutorial/'], ['Dev.java', 'https://dev.java/learn/']],
  kt: [['Kotlin Docs', 'https://kotlinlang.org/docs/getting-started.html'], ['Kotlin Basic Syntax', 'https://kotlinlang.org/docs/basic-syntax.html']],
  php: [['PHP Manual', 'https://www.php.net/manual/en/langref.php'], ['PHP Arrays', 'https://www.php.net/manual/en/book.array.php']],
  swift: [['Swift Book', 'https://docs.swift.org/swift-book/'], ['Swift.org Documentation', 'https://www.swift.org/documentation/']],
  dart: [['Dart Language Tour', 'https://dart.dev/guides/language/language-tour'], ['Dart Language', 'https://dart.dev/language']],
};
const UNIT_T = {
  1: P3('Dasar', 'Basics', '基本'),
  2: P3('Kondisi dan logika', 'Conditions and logic', '条件と論理'),
  3: P3('Perulangan', 'Loops', '繰り返し'),
  4: P3('Fungsi', 'Functions', '関数'),
  5: P3('Koleksi data dan string', 'Data collections and strings', 'データ集合と文字列'),
  6: P3('Struktur dan objek', 'Structures and objects', '構造体とオブジェクト'),
  8: P3('Modul, ekosistem, dan proyek mini', 'Modules, ecosystem, and a mini project', 'モジュール、エコシステム、ミニプロジェクト'),
};
const U7_T = {
  js: P3('Error dan asinkron', 'Errors and async', 'エラーと非同期'),
  ts: P3('Generics dan error', 'Generics and errors', 'ジェネリクスとエラー'),
  rs: P3('Error dan lifetime', 'Errors and lifetimes', 'エラーとライフタイム'),
  cpp: P3('Memori dan error', 'Memory and errors', 'メモリとエラー'),
  cs: P3('Error dan asinkron', 'Errors and async', 'エラーと非同期'),
  go: P3('Error dan konkurensi', 'Errors and concurrency', 'エラーと並行処理'),
  py: P3('Exception, file, dan generator', 'Exceptions, files, and generators', '例外、ファイル、ジェネレータ'),
  java: P3('Exception, generics, dan stream', 'Exceptions, generics, and streams', '例外、ジェネリクス、ストリーム'),
  kt: P3('Null safety, exception, dan coroutine', 'Null safety, exceptions, and coroutines', 'ヌル安全性、例外、コルーチン'),
  php: P3('Exception, namespace, dan form', 'Exceptions, namespaces, and forms', '例外、名前空間、フォーム'),
  swift: P3('Optional, error, dan async', 'Optionals, errors, and async', 'オプショナル、エラー、非同期'),
  dart: P3('Null safety, async, dan stream', 'Null safety, async, and streams', 'ヌル安全性、非同期、ストリーム'),
};
// ---------- metadata 24 slot kurikulum ----------
const SLOT = [
  { u: 1, i: 1, t: P3('Variabel dan tipe data', 'Variables and data types', '変数とデータ型'),
    def: P3('Variabel memberi nama pada nilai yang disimpan agar bisa dipakai lagi kapan saja tanpa mengetik nilainya berulang kali. Tipe nilai menentukan operasi apa yang masuk akal untuk nilai itu, misalnya angka bisa dihitung, teks bisa digabung atau diiris, dan nilai benar atau salah bisa dipakai untuk memilih cabang.', 'A variable gives a name to a stored value so it can be reused without retyping it. The type of a value decides which operations make sense, so numbers can be calculated, text can be joined or sliced, and true/false values can choose a branch.', '変数は保存した値に名前を付け、繰り返し入力せずに再利用できるようにします。値の型によって使える操作が決まります。数値は計算でき、文字列は連結や切り取りができ、真偽値は分岐の選択に使えます。'),
    when: P3('Pakai variabel setiap kali nilai yang sama dibutuhkan lebih dari sekali, nilainya akan berubah selama program berjalan, atau hasil hitungan perlu disimpan untuk langkah berikutnya.', 'Use a variable whenever the same value is needed more than once, its value will change while the program runs, or a computed result must be kept for the next step.', '同じ値が複数回必要になる場合、実行中に値が変わる場合、計算結果を次のステップのために保持する場合に変数を使います。'),
    trap: P3('Kesalahan umum: memakai nama yang belum pernah dideklarasikan, atau mengira nilai yang seharusnya tetap bisa diubah seenaknya.', 'Common mistake: using a name that was never declared, or assuming a fixed value can be changed freely.', 'よくある間違い: 宣言していない名前を使うことや、固定すべき値を自由に変えられると思い込むことです。') },
  { u: 1, i: 2, t: P3('Operator dan konversi tipe', 'Operators and type conversion', '演算子と型変換'),
    def: P3('Operator adalah tanda yang meminta program melakukan satu pekerjaan pada satu atau dua nilai, misalnya menjumlahkan, membandingkan, atau menggabungkan teks. Konversi tipe mengubah nilai dari satu jenis ke jenis lain, misalnya teks angka menjadi angka sungguhan, supaya operasi berikutnya bekerja dengan cara yang benar.', 'An operator is a symbol that asks the program to do one job on one or two values, such as adding, comparing, or joining text. Type conversion changes a value from one kind to another, for example numeric text into a real number, so the next operation works the right way.', '演算子は1つまたは2つの値に対して加算、比較、文字列の連結などの作業をプログラムに指示する記号です。型変換は値をある種類から別の種類へ変えます。たとえば数値の文字列を実際の数値に変え、次の操作が正しく働くようにします。'),
    when: P3('Pakai operator untuk menghitung dan membandingkan, dan pakai konversi eksplisit setiap kali nilai datang dari teks, misalnya dari input pengguna.', 'Use operators to calculate and compare, and use explicit conversion whenever a value arrives as text, for example from user input.', '計算と比較に演算子を使い、値がテキストで来る場合、たとえばユーザー入力では明示的な変換を使います。'),
    trap: P3('Kesalahan umum: mengira semua bahasa memperlakukan tanda tambah pada teks dan angka dengan cara yang sama.', 'Common mistake: assuming every language treats a plus sign on text and numbers the same way.', 'よくある間違い: テキストと数値に対するプラス記号をすべての言語が同じように扱うと思い込むことです。') },
  { u: 1, i: 3, t: P3('String, template, dan penggabungan teks', 'Strings, templates, and joining text', '文字列、テンプレート、テキストの連結'),
    def: P3('String menyimpan urutan karakter seperti nama, pesan, dan label. Penggabungan menyatukan dua teks menjadi satu teks yang lebih panjang, sedangkan template menyisipkan nilai variabel langsung di dalam teks tanpa perlu menyambung potongan-potongan kecil satu per satu.', 'A string stores a sequence of characters such as a name, a message, or a label. Concatenation joins two texts into one longer text, while a template inserts a variable value directly inside the text without joining small pieces one by one.', '文字列は名前、メッセージ、ラベルなどの文字の並びを保存します。連結は2つのテキストを1つの長いテキストにし、テンプレートは小さな断片を1つずつ繋がずに変数の値をテキストへ直接差し込みます。'),
    when: P3('Pakai string untuk semua teks tampilan, dan pakai template ketika pesanmu mencampur kata tetap dengan nilai yang berubah seperti nama atau angka.', 'Use strings for all display text, and use a template when your message mixes fixed words with changing values such as a name or a number.', '表示するすべてのテキストに文字列を使い、メッセージに名前や数値のような変わる値が混ざる場合はテンプレートを使います。'),
    trap: P3('Kesalahan umum: menulis tanda kurung atau nama variabel di dalam teks biasa tanpa memakai mekanisme template bahasa ini, sehingga teksnya tercetak apa adanya.', 'Common mistake: writing brackets or a variable name inside plain text without using this language template mechanism, so the text is printed as-is.', 'よくある間違い: この言語のテンプレート機構を使わずに通常のテキストの中へ括弧や変数名を書くことで、そのまま出力されてしまうことです。') },
  { u: 2, i: 1, t: P3('if, else, dan perbandingan', 'if, else, and comparisons', 'if、else、比較'),
    def: P3('Kondisi adalah pertanyaan benar atau salah yang program jawab memakai perbandingan seperti lebih besar, lebih kecil, sama, atau tidak sama. Blok if berjalan hanya ketika jawabannya benar, sedangkan else adalah pilihan terakhir ketika semua kondisi sebelumnya salah.', 'A condition is a true-or-false question the program answers with comparisons such as greater than, less than, equal, or not equal. An if block runs only when the answer is true, while else is the last choice when every earlier condition is false.', '条件はより大きい、より小さい、等しい、等しくないなどの比較でプログラムが正誤を答える質問です。ifブロックは答えが正しいときだけ実行され、elseはそれまでの条件がすべて誤りだったときの最後の選択です。'),
    when: P3('Pakai if dan else setiap kali program harus memilih perilaku berbeda berdasarkan nilai, misalnya lulus atau tidak, cukup umur atau belum, dan stok tersedia atau habis.', 'Use if and else whenever the program must pick different behavior based on a value, such as passed or failed, old enough or not, and stock available or empty.', '合格かどうか、年齢が十分かどうか、在庫があるかどうかなど、値によって動作を変える必要があるたびに if と else を使います。'),
    trap: P3('Kesalahan umum: memakai satu tanda sama dengan untuk membandingkan, padahal tanda itu mengisi nilai dan perbandingan memakai tanda yang berbeda.', 'Common mistake: using a single equals sign to compare, when that sign assigns a value and comparison uses a different sign.', 'よくある間違い: 代入に使う記号1つで比較しようとすることです。比較には別の記号を使います。') },
  { u: 2, i: 2, t: P3('Operator logika dan nilai kebenaran', 'Logical operators and truthiness', '論理演算子と真偽値'),
    def: P3('Operator logika menggabungkan beberapa kondisi menjadi satu keputusan. Operator DAN menuntut semua syarat benar, operator ATAU cukup satu syarat benar, dan operator TIDAK membalik nilai kebenaran dari benar menjadi salah atau sebaliknya.', 'Logical operators combine several conditions into one decision. The AND operator requires every condition to be true, the OR operator is satisfied by a single true condition, and the NOT operator flips truth from true to false or back.', '論理演算子は複数の条件を1つの判断に組み合わせます。AND はすべての条件が正しいことを要求し、OR は条件が1つ正しいだけで満たされ、NOT は真偽値を正しいから誤りへ、またはその逆へ反転させます。'),
    when: P3('Pakai DAN ketika semua syarat harus terpenuhi bersamaan, dan pakai ATAU ketika salah satu jalan keluar saja sudah cukup untuk menjalankan blok.', 'Use AND when every requirement must hold at the same time, and use OR when any single way out is enough to run the block.', 'すべての条件が同時に満たされなければならない場合は AND を使い、出口が1つでもあればブロックを実行してよい場合は OR を使います。'),
    trap: P3('Kesalahan umum: memakai ATAU padahal maksudnya semua syarat harus benar, sehingga blok tetap berjalan padahal satu syarat gagal.', 'Common mistake: using OR when every requirement must be true, so the block still runs even though one requirement failed.', 'よくある間違い: すべての条件が正しくなければならないのに OR を使い、1つの条件が満たされなくてもブロックが実行されてしまうことです。') },
  { u: 2, i: 3, t: P3('switch, pilihan bertingkat, dan ternary', 'switch, tiered choices, and ternary', 'switch、段階的な選択、切り替え'),
    def: P3('Ketika pilihanmu lebih dari dua dan semuanya berasal dari satu nilai yang sama, bentuk pilihan bertingkat membaca nilai itu sekali lalu melompat ke cabang yang cocok. Bentuk pilihan singkat dalam satu baris cocok untuk memilih satu nilai dari dua kemungkinan.', 'When you have more than two choices and all of them come from one value, a tiered choice form reads that value once and jumps to the matching branch. The short one-line choice form fits picking one value from two possibilities.', '選択肢が2つより多く、すべて同じ値から来る場合、段階的な選択形式はその値を1回読んで対応する分岐へ移ります。1行の短い選択形式は2つの可能性から値を1つ選ぶのに向いています。'),
    when: P3('Pakai pilihan bertingkat untuk kategori seperti nilai huruf atau menu, dan pakai bentuk satu baris hanya untuk memilih di antara dua nilai.', 'Use a tiered choice for categories such as letter grades or menus, and use the one-line form only to pick between two values.', '成績のようなカテゴリやメニューには段階的な選択を使い、1行形式は2つの値の間を選ぶときだけに使います。'),
    trap: P3('Kesalahan umum: memeriksa nilai yang sama berulang kali dengan rantai kondisi panjang padahal satu pilihan bertingkat sudah cukup dan lebih mudah dibaca.', 'Common mistake: checking the same value over and over with a long condition chain when one tiered choice is enough and easier to read.', 'よくある間違い: 段階的な選択1つで十分で読みやすいのに、長い条件の連鎖で同じ値を繰り返し調べることです。') },
  { u: 3, i: 1, t: P3('Perulangan for dan while', 'for and while loops', 'for と while の繰り返し'),
    def: P3('Perulangan menjalankan blok yang sama berkali-kali tanpa menulis ulang kodenya. For cocok ketika jumlah ulangan sudah diketahui di awal, sedangkan while cocok ketika ulangan berhenti bergantung pada kondisi yang berubah selama berjalan.', 'A loop runs the same block many times without rewriting the code. For fits when the number of repetitions is known up front, while while fits when repetitions stop based on a condition that changes during the run.', '繰り返しは同じブロックを何度も実行しますが、コードを書き直す必要はありません。回数が最初から分かる場合は for が向き、途中で変わる条件に左右される場合は while が向いています。'),
    when: P3('Pakai for untuk urutan yang jumlahnya tetap seperti menghitung 1 sampai 10, dan pakai while untuk menunggu kondisi seperti membaca sampai selesai atau mencoba sampai berhasil.', 'Use for for sequences with a fixed count such as counting 1 to 10, and use while to wait for a condition such as reading until done or trying until success.', '1 から 10 を数えるような回数が決まった並びには for を使い、完了するまで読む、成功するまで試すような条件待ちには while を使います。'),
    trap: P3('Kesalahan umum: lupa memperbarui variabel penghitung di dalam while, sehingga kondisi tidak pernah berubah dan program berputar selamanya.', 'Common mistake: forgetting to update the counter variable inside a while loop, so the condition never changes and the program spins forever.', 'よくある間違い: while の中でカウンタ変数を更新し忘れ、条件が変わらずプログラムが永久に回り続けることです。') },
  { u: 3, i: 2, t: P3('Iterasi koleksi satu per satu', 'Iterating a collection one by one', 'コレクションを1つずつ辿る'),
    def: P3('Iterasi koleksi mengunjungi setiap elemen daftar satu per satu dari awal sampai akhir tanpa kita menulis nomor indeks secara manual. Di setiap langkah, variabel sementara memegang elemen yang sedang dikunjungi sehingga badan loop bisa menghitung, mencetak, atau memeriksa elemen itu.', 'Collection iteration visits every element of a list one by one from start to finish without writing indices by hand. At each step a temporary variable holds the element being visited so the loop body can count, print, or check that element.', 'コレクションの反復は、インデックスを手書きせずにリストの各要素を最初から最後まで1つずつ訪れます。各ステップで一時変数が現在訪れている要素を持ち、ループ本体はその要素を数えたり出力したり検査したりできます。'),
    when: P3('Pakai iterasi koleksi setiap kali harus memproses semua isi daftar, misalnya menjumlahkan semua harga, mencetak semua nama, atau mencari satu nilai tertentu.', 'Use collection iteration whenever you must process everything in a list, such as summing all prices, printing all names, or searching for one value.', 'すべての価格を合計する、すべての名前を表示する、特定の値を探すなど、リストのすべてを処理するときにコレクションの反復を使います。'),
    trap: P3('Kesalahan umum: mengira urutan kunjungan berubah secara acak, padahal iterasi daftar selalu mengikuti urutan indeks dari awal ke akhir.', 'Common mistake: assuming visit order is random, when list iteration always follows index order from start to finish.', 'よくある間違い: 訪問順がランダムだと思い込むことです。リストの反復は常に開始から終了までインデックス順に従います。') },
  { u: 3, i: 3, t: P3('break, continue, dan pola loop', 'break, continue, and loop patterns', 'break、continue、ループのパターン'),
    def: P3('Break menghentikan loop sama sekali dan program lanjut ke baris setelah loop, sedangkan continue melewati sisa badan loop untuk satu putaran ini lalu lanjut ke putaran berikutnya. Pola loop yang sehat selalu punya jalan keluar yang jelas dan variabel pengumpul yang diperbarui di setiap putaran.', 'Break stops the loop entirely and the program continues after it, while continue skips the rest of the loop body for this round and moves to the next round. A healthy loop pattern always has a clear exit and an accumulator updated every round.', 'break はループを完全に止めて後ろの行へ進み、continue はこの回りの残りを飛ばして次の回りへ移ります。健全なループパターンには常に明確な出口と、毎回更新される累計変数があります。'),
    when: P3('Pakai break ketika pencarian sudah menemukan yang dicari atau batas sudah terlampaui, dan pakai continue untuk melewati elemen yang tidak perlu diproses pada putaran itu.', 'Use break when a search has found its target or a limit is passed, and use continue to skip elements that do not need processing in that round.', '探し物が見つかった場合や上限を超えた場合は break を使い、その回りで処理不要な要素を飛ばす場合は continue を使います。'),
    trap: P3('Kesalahan umum: meletakkan break di tempat yang salah sehingga loop berhenti pada putaran pertama sebelum elemen penting sempat diproses.', 'Common mistake: placing break in the wrong spot so the loop stops on the first round before important elements are processed.', 'よくある間違い: break の位置を誤り、重要な要素を処理する前に最初の回りでループが止まってしまうことです。') },
  { u: 4, i: 1, t: P3('Fungsi dan nilai kembali', 'Functions and return values', '関数と戻り値'),
    def: P3('Fungsi adalah blok kode bernama yang bisa dipanggil berkali-kali dengan data berbeda. Parameter adalah tempat data masuk, badan fungsi mengerjakan hitungan, dan return mengirim hasilnya kembali ke pemanggil supaya bisa dipakai dalam ekspresi.', 'A function is a named block of code that can be called many times with different data. Parameters are where data enters, the body does the work, and return sends the result back to the caller so it can be used in an expression.', '関数は名前付きのコードブロックで、異なるデータで何度も呼び出せます。パラメータはデータの入口であり、本体が計算を行い、return は結果を呼び出し元へ返します。'),
    when: P3('Pakai fungsi setiap kali langkah yang sama akan dipakai lebih dari sekali, atau ketika sebuah hitungan layak diberi nama sendiri agar program mudah dibaca.', 'Use a function whenever the same step will be used more than once, or when a calculation deserves its own name so the program stays readable.', '同じ手順を複数回使う場合や、計算に名前を付けてプログラムを読みやすくしたい場合に関数を使います。'),
    trap: P3('Kesalahan umum: menulis print di dalam fungsi padahal pemanggil membutuhkan nilainya untuk dihitung lebih lanjut, sehingga fungsi tidak mengembalikan apa pun.', 'Common mistake: printing inside the function when the caller needs the value for further calculation, so the function returns nothing.', 'よくある間違い: 呼び出し元が後の計算のために値を必要としているのに、関数の中で出力してしまい、何も返さないことです。') },
  { u: 4, i: 2, t: P3('Parameter lanjutan', 'Advanced parameters', '発展的なパラメータ'),
    def: P3('Parameter lanjutan membuat fungsi lebih lentur tanpa menulis ulang fungsinya. Nilai bawaan dipakai ketika pemanggil tidak mengirim argumen, argumen bernama membuat panggilan panjang lebih jelas, dan daftar argumen variabel menerima berapa pun banyaknya nilai sebagai satu kumpulan.', 'Advanced parameters make a function more flexible without rewriting it. A default value is used when the caller sends no argument, named arguments make long calls clearer, and a variable argument list accepts any number of values as one collection.', '発展的なパラメータは関数を書き直さずに柔軟にします。呼び出し元が引数を送らないときはデフォルト値が使われ、名前付き引数は長い呼び出しを明確にし、可変引数リストは任意の数の値を1つの集合として受け取ります。'),
    when: P3('Pakai nilai bawaan untuk kasus yang paling sering terjadi, dan pakai argumen variabel ketika jumlah data dari pemanggil memang tidak tetap.', 'Use default values for the most common case, and use variable arguments when the amount of caller data is genuinely not fixed.', '最もよくあるケースにはデフォルト値を使い、呼び出し元のデータ量が本当に固定でない場合は可変引数を使います。'),
    trap: P3('Kesalahan umum: mengirim argumen terlalu banyak atau terlalu sedikit, sehingga nilai masuk ke parameter yang salah dan hasilnya bergeser.', 'Common mistake: sending too many or too few arguments, so values land in the wrong parameters and the result shifts.', 'よくある間違い: 引数を多すぎたり少なすぎたり送り、値が間違ったパラメータに入って結果がずれることです。') },
  { u: 4, i: 3, t: P3('Scope, closure, dan kepemilikan nilai', 'Scope, closures, and value ownership', 'スコープ、クロージャ、値の所有権'),
    def: P3('Scope menentukan nama mana saja yang bisa dilihat dari suatu titik kode. Closure adalah fungsi yang tetap mengingat variabel di sekitar tempat ia dibuat meskipun blok induknya sudah selesai. Pada bahasa tertentu, aturan kepemilikan menentukan kapan sebuah nilai boleh dipindahkan, dipinjam, atau dipakai dua kali.', 'Scope decides which names are visible from a point in the code. A closure is a function that still remembers variables around where it was created even after the outer block finished. In some languages, ownership rules decide when a value may be moved, borrowed, or used twice.', 'スコープはコードのどの地点からどの名前が見えるかを決めます。クロージャは外側のブロックが終わった後も作成された場所の周りの変数を覚えている関数です。一部の言語では所有権ルールが値の移動、借用、再利用を決めます。'),
    when: P3('Pakai variabel lokal untuk data sementara di dalam blok atau fungsi, dan pakai closure ketika fungsi mini perlu mengingat nilai penghitung atau batas dari lingkungannya.', 'Use local variables for temporary data inside a block or function, and use a closure when a small function must remember a counter or limit from its surroundings.', 'ブロックや関数の中の一時データにはローカル変数を使い、小さな関数が周囲のカウンタや上限を覚える必要がある場合はクロージャを使います。'),
    trap: P3('Kesalahan umum: mengira variabel yang dibuat di dalam blok masih bisa dibaca dari luar blok setelah bloknya selesai.', 'Common mistake: assuming a variable made inside a block can still be read outside the block after it finished.', 'よくある間違い: ブロックの中で作った変数をブロックの後も外から読めると思うことです。') },
  { u: 5, i: 1, t: P3('Koleksi dasar: daftar, slice, dan array', 'Basic collections: lists, slices, and arrays', '基本的なコレクション: リスト、スライス、配列'),
    def: P3('Koleksi menyimpan banyak nilai dalam satu nama dengan urutan yang tetap. Setiap elemen bisa diambil lewat nomor posisinya mulai dari nol, dan panjang koleksi memberi tahu berapa banyak elemen yang tersimpan saat itu.', 'A collection stores many values under one name in a fixed order. Each element can be read by its position number starting from zero, and the length tells how many elements are stored right now.', 'コレクションは多くの値を1つの名前で決まった順序のまま保存します。各要素は0から始まる位置番号で取り出せ、その長さで現在何個の要素が保存されているか分かります。'),
    when: P3('Pakai koleksi setiap kali data datang sebagai kelompok, misalnya daftar harga, daftar nama siswa, atau hasil pengukuran yang urutannya penting.', 'Use a collection whenever data arrives as a group, such as a price list, a class roster, or ordered measurements where order matters.', '価格の一覧、生徒の名簿、順序が重要な測定結果など、データが集団として来るたびにコレクションを使います。'),
    trap: P3('Kesalahan umum: mengakses indeks yang sama dengan panjang daftar, padahal indeks terakhir selalu satu lebih kecil dari panjangnya.', 'Common mistake: accessing the index equal to the length, when the last index is always one smaller than the length.', 'よくある間違い: 長さと同じインデックスにアクセスすることです。最後のインデックスは常に長さより1小さくなっています。') },
  { u: 5, i: 2, t: P3('Method dan operasi pada koleksi', 'Collection methods and operations', 'コレクションのメソッドと操作'),
    def: P3('Method koleksi adalah operasi siap pakai untuk menambah, mengambil, menyaring, atau meringkas isi daftar tanpa menulis loop manual setiap kali. Setiap method menerima data daftar lalu mengembalikan hasil baru, dan daftar asal biasanya tetap tidak berubah.', 'Collection methods are ready-made operations to add, pick, filter, or summarize a list without writing a manual loop every time. Each method takes the list data and returns a new result, and the original list usually stays unchanged.', 'コレクションのメソッドは、毎回手動ループを書かずにリストへ追加、抽出、絞り込み、集計を行う準備済みの操作です。各メソッドはリストのデータを受け取り新しい結果を返し、元のリストは通常変わりません。'),
    when: P3('Pakai method koleksi untuk pekerjaan yang sangat sering muncul, seperti menggandakan setiap angka, menyaring nilai lulus, atau menjumlahkan semuanya menjadi satu angka.', 'Use collection methods for very common jobs such as doubling every number, filtering passing values, or summing everything into one number.', 'すべての数を2倍にする、合格した値を絞る、すべてを1つの数に合計するなど、非常によくある作業にコレクションのメソッドを使います。'),
    trap: P3('Kesalahan umum: mengira method yang mengubah daftar tidak berdampak apa pun, padahal beberapa method mengubah daftar asal secara langsung.', 'Common mistake: assuming a list-changing method has no effect, when some methods modify the original list directly.', 'よくある間違い: リストを変更するメソッドは何もしないと思い込むことです。一部のメソッドは元のリストを直接変更します。') },
  { u: 5, i: 3, t: P3('Objek, kamus, dan map', 'Objects, dictionaries, and maps', 'オブジェクト、辞書、マップ'),
    def: P3('Objek dan kamus menyimpan pasangan nama dan nilai, misalnya nama siswa dipasangkan dengan skornya. Berbeda dengan daftar yang memakai nomor urut, kamus memakai kunci teks atau nilai lain untuk menemukan data secara langsung.', 'Objects and dictionaries store name-and-value pairs, for example a student name paired with a score. Unlike a list that uses position numbers, a dictionary uses a text key or another value to find data directly.', 'オブジェクトと辞書は名前と値のペアを保存します。たとえば生徒の名前とその点数を組み合わせます。番号を使うリストと違い、辞書はテキストキーなどの値でデータを直接探します。'),
    when: P3('Pakai kamus ketika kamu tahu kuncinya dan ingin mengambil nilainya secara langsung, misalnya mencari harga dari nama barang atau skor dari nama siswa.', 'Use a dictionary when you know the key and want its value directly, such as looking up a price by item name or a score by student name.', 'キーが分かっていて商品名から価格や生徒名から点数のように値を直接求めたい場合に辞書を使います。'),
    trap: P3('Kesalahan umum: membaca kunci yang belum pernah dimasukkan, sehingga hasilnya kosong atau error padahal kuncinya hanya salah ketik.', 'Common mistake: reading a key that was never inserted, so the result is empty or an error when the key was merely mistyped.', 'よくある間違い: 入力したことのないキーを読むことです。キーのタイプミスで結果が空になったりエラーになったりします。') },
  { u: 6, i: 1, t: P3('Struktur data buatan sendiri', 'Custom data structures', '独自のデータ構造'),
    def: P3('Struktur data buatan sendiri mengelompokkan beberapa field yang selalu bersama, misalnya nama dan skor milik satu siswa. Dengan satu tipe buatan, data yang berhubungan tidak lagi berpencar sebagai variabel-variabel lepas yang mudah tertukar.', 'A custom data structure groups fields that always belong together, such as a student name and score. With one custom type, related data no longer sprawls as loose variables that are easy to mix up.', '独自のデータ構造は、生徒の名前と点数のように常に一緒に属するフィールドをまとめます。カスタム型を1つ使うことで、関連データが混同しやすい独立した変数として散らばらなくなります。'),
    when: P3('Pakai struktur buatan ketika dua nilai atau lebih selalu bepergian bersama dan kamu ingin membuatnya sebagai satu kesatuan yang utuh.', 'Use a custom structure when two or more values always travel together and you want them as one complete unit.', '2つ以上の値が常に一緒に扱われ、それらを1つの完全な単位にしたい場合はカスタム構造体を使います。'),
    trap: P3('Kesalahan umum: membuat variabel-variabel lepas untuk data yang seharusnya satu kesatuan, lalu tertukar antara nama dan skor saat memanggil fungsi.', 'Common mistake: making loose variables for data that should be one unit, then mixing up name and score when calling a function.', 'よくある間違い: 1単位であるべきデータを独立した変数で作り、関数を呼ぶときに名前と点数を混同することです。') },
  { u: 6, i: 2, t: P3('Pewarisan, interface, dan trait', 'Inheritance, interfaces, and traits', '継承、インターフェース、トレイト'),
    def: P3('Pewarisan dan interface membiarkan banyak tipe berbagi perilaku yang sama tanpa menulis ulang kodenya. Tipe turunan menambahkan perilaku khusus sendiri, sedangkan interface atau trait hanya menetapkan kewajiban yang harus dipenuhi setiap tipe.', 'Inheritance and interfaces let many types share the same behavior without rewriting the code. A derived type adds its own special behavior, while an interface or trait only sets the obligations every type must fulfill.', '継承とインターフェースにより、多くの型がコードを書き直さずに同じ振る舞いを共有できます。派生型は独自の特殊な振る舞いを加え、インターフェースやトレイトは各型が満たすべき義務だけを定めます。'),
    when: P3('Pakai pewarisan atau interface ketika beberapa tipe harus bisa diperlakukan dengan cara yang sama oleh kode pemanggil, misalnya semua bentuk bisa digambar atau semua pekerja bisa dibayar.', 'Use inheritance or an interface when several types must be handled the same way by calling code, such as all shapes can be drawn or all workers can be paid.', 'すべての図形を描く、すべての作業者に支払うなど、複数の型を呼び出しコードで同じように扱う必要がある場合に継承やインターフェースを使います。'),
    trap: P3('Kesalahan umum: meniru seluruh isi tipe induk padahal hanya satu perilaku kecil yang perlu diganti, sehingga duplikasi kode menumpuk.', 'Common mistake: copying all of a parent type when only one small behavior needs replacing, so duplicated code piles up.', 'よくある間違い: 置き換える必要があるのは小さな振る舞い1つなのに、親型の内容を全部複製してコードの重複が積み重なることです。') },
  { u: 6, i: 3, t: P3('Enkapsulasi: getter, setter, dan field privat', 'Encapsulation: getters, setters, and private fields', 'カプセル化: ゲッター、セッター、プライベートフィールド'),
    def: P3('Enkapsulasi menyembunyikan data di dalam tipe dan hanya membuka akses lewat getter dan setter yang terkontrol. Dengan begitu aturan nilai, misalnya skor tidak boleh negatif, selalu diperiksa di satu tempat sebelum nilai masuk atau keluar.', 'Encapsulation hides data inside a type and only opens access through controlled getters and setters. That way value rules, such as a score never going negative, are always checked in one place before values enter or leave.', 'カプセル化はデータを型の中に隠し、制御されたゲッターとセッターを通してだけアクセスを開きます。こうして点数が負にならないといった値のルールを、値が出入りする前に常に1か所で検査できます。'),
    when: P3('Pakai enkapsulasi ketika nilai punya aturan yang harus dijaga, misalnya skor dalam rentang tertentu, saldo tidak minus, atau nama tidak boleh kosong.', 'Use encapsulation when a value has rules to guard, such as a score within a range, a non-negative balance, or a non-empty name.', '点数が一定範囲内であること、残高がマイナスにならないこと、名前が空でないことなど、値を守るルールがある場合にカプセル化を使います。'),
    trap: P3('Kesalahan umum: membuka semua field secara bebas sehingga kode lain bisa mengubah nilai tanpa melewati pemeriksaan sama sekali.', 'Common mistake: leaving all fields wide open so other code can change values without passing any checks.', 'よくある間違い: すべてのフィールドを自由に開いておき、他のコードが検査を通さずに値を変更できてしまうことです。') },
  { u: 7, i: 1, t: P3('Menangani error dan nilai kosong', 'Handling errors and empty values', 'エラーと空の値の扱い'),
    def: P3('Program yang baik mengantisipasi kegagalan seperti pembagian dengan nol, data kosong, atau nilai yang tidak ditemukan. Penanganan error memberi pilihan cadangan yang jelas, dan tipe hasil seperti Optional atau Result membuat kemungkinan gagal terlihat langsung di cara nilai itu ditulis.', 'Good programs anticipate failure such as division by zero, empty data, or a missing value. Error handling provides a clear fallback, and result types such as Optional or Result make the chance of failure visible right in how the value is written.', '良いプログラムはゼロ除算、空データ、見つからない値などの失敗を想定します。エラー処理は明確な代替手段を用意し、Optional や Result のような結果型は失敗の可能性を値の書き方そのものに表します。'),
    when: P3('Pakai penanganan error setiap kali nilai datang dari luar kendalimu, misalnya input pengguna, file, jaringan, atau pembagian yang penyebutnya bisa nol.', 'Use error handling whenever a value comes from outside your control, such as user input, files, the network, or a division whose denominator can be zero.', '値が自分の管理外から来る場合、たとえばユーザー入力、ファイル、ネットワーク、分母がゼロになり得る除算の場合にエラー処理を使います。'),
    trap: P3('Kesalahan umum: membiarkan error meledak tanpa rencana cadangan, sehingga program berhenti padahal data alternatif sudah tersedia.', 'Common mistake: letting an error explode with no fallback plan, so the program stops even though alternative data was available.', 'よくある間違い: 代替案なしにエラーを爆発させ、代わりのデータがあったのにプログラムが止まってしまうことです。') },
  { u: 7, i: 2, t: P3('Topik lanjutan bahasa', 'Advanced language topics', '言語の発展トピック'),
    def: P3('Pada tingkat ini kamu belajar fitur khas bahasamu yang tidak punya padanan persis di bahasa lain. Fitur itu lahir dari masalah nyata bahasa tersebut, misalnya cara aman berbagi pekerjaan, cara menunda hasil, atau cara menjaga kepemilikan nilai, dan semuanya tetap mengikuti pola umum yang sudah kamu pelajari.', 'At this level you learn signature features of your language that have no exact equivalent elsewhere. Those features were born from real problems in that language, such as safely sharing work, delaying a result, or guarding value ownership, and they still follow the general patterns you already learned.', 'このレベルでは、他の言語に正確な対応物のない言語固有の機能を学びます。その機能は仕事の安全な共有、結果の遅延、値の所有権保護など、その言語の現実の問題から生まれたもので、これまで学んだ一般的なパターンに従います。'),
    when: P3('Pelajari fitur khas bahasa ini ketika pola umum mulai terasa sempit, misalnya pekerjaan harus berjalan bersamaan, hasil baru datang nanti, atau tipe data perlu digeneralisasi.', 'Learn your language signature features when general patterns start feeling cramped, such as work that must run side by side, results that arrive later, or data types that need generalizing.', '作業を並行に走らせる必要がある、結果が後で届く、データ型を一般化する必要があるなど、一般的なパターンが狭く感じられる場合に言語固有の機能を学びます。'),
    trap: P3('Kesalahan umum: memakai fitur lanjutan sebelum paham pola dasarnya, sehingga kode terlihat canggih tetapi tidak bisa dijelaskan baris per baris.', 'Common mistake: using advanced features before understanding the basic patterns, so code looks fancy but cannot be explained line by line.', 'よくある間違い: 基本パターンを理解する前に発展機能を使い、コードは派手に見えるのに行ごとに説明できないことです。') },
  { u: 7, i: 3, t: P3('Topik lanjutan bahasa bagian dua', 'Advanced language topics, part two', '言語の発展トピックその2'),
    def: P3('Bagian kedua topik lanjutan mendalami satu kemampuan khas bahasamu sampai bisa dipakai untuk pekerjaan nyata. Kamu akan melihat cara fitur itu bekerja dari dalam, kapan ia lebih baik daripada cara biasa, dan jebakan yang hanya muncul ketika fitur itu dipakai dalam program yang lebih besar.', 'The second advanced part deepens one signature ability of your language until it works for real jobs. You will see how the feature works inside, when it beats the plain approach, and traps that only appear when the feature is used in larger programs.', '発展トピックの後半では、言語の代表的な能力を実際の仕事で使えるまで深めます。その機能が内側でどう働くか、通常の方法より優れるのはいつか、大きなプログラムで使ったときにだけ現れる罠が見えてきます。'),
    when: P3('Dalami bagian ini ketika kamu sudah nyaman membaca program utuh dan ingin menambah satu alat kuat yang khas untuk bahasa pilihanmu.', 'Dive into this part when you already read whole programs comfortably and want to add one powerful tool specific to your chosen language.', 'プログラム全体を読むことに慣れ、選んだ言語に固有の強力な道具を1つ加えたいときにこの部分を深めます。'),
    trap: P3('Kesalahan umum: mencampur fitur lanjutan baru dengan konsep yang belum dipelajari pada saat yang sama, sehingga sumber masalahnya sulit diisolasi.', 'Common mistake: mixing a new advanced feature with not-yet-learned concepts at the same time, making the source of a problem hard to isolate.', 'よくある間違い: 新しい発展機能とまだ学んでいない概念を同時に混ぜ、問題の原因を切り分けにくくすることです。') },
  { u: 8, i: 1, t: P3('Modul dan pemakaian ulang kode', 'Modules and code reuse', 'モジュールとコードの再利用'),
    def: P3('Modul membagi program menjadi berkas-berkas kecil yang masing-masing punya tanggung jawab jelas. Satu berkas mengekspor fungsi atau data yang dibutuhkan berkas lain, dan import menghubungkannya, sehingga kode yang sudah teruji bisa dipakai ulang tanpa disalin.', 'Modules split a program into small files that each have a clear responsibility. One file exports functions or data another file needs, and import connects them, so tested code can be reused without copying.', 'モジュールはプログラムを責任が明確な小さなファイルに分けます。1つのファイルは別のファイルが必要な関数やデータをエクスポートし、インポートがそれらを接続します。テスト済みのコードをコピーせずに再利用できます。'),
    when: P3('Pakai modul ketika program mulai tumbuh dan satu berkas berisi terlalu banyak hal, atau ketika sekelompok fungsi akan dipakai oleh banyak berkas lain.', 'Use modules when a program starts growing and one file holds too many things, or when a group of functions will be used by many other files.', 'プログラムが大きくなり1つのファイルに詰め込みすぎた場合や、一群の関数を多くのファイルで使う場合にモジュールを使います。'),
    trap: P3('Kesalahan umum: memakai nama yang sama untuk dua hal berbeda dalam satu modul sehingga import mengambil yang salah.', 'Common mistake: using the same name for two different things in one module so an import picks the wrong one.', 'よくある間違い: 1つのモジュールで異なる2つのものに同じ名前を使い、インポートが間違った方を選んでしまうことです。') },
  { u: 8, i: 2, t: P3('Alat proyek, dependensi, dan pengujian', 'Project tools, dependencies, and testing', 'プロジェクトツール、依存関係、テスト'),
    def: P3('Alat proyek menyelesaikan pekerjaan di sekitar kode, seperti memasang pustaka dari luar, menjalankan banyak berkas sekaligus, dan menguji perilaku program secara otomatis. Pengujian yang baik memeriksa hasil yang bisa diprediksi pada contoh kecil sebelum kode dipakai untuk data besar.', 'Project tools handle work around the code, such as installing outside libraries, running many files at once, and testing program behavior automatically. Good tests check predictable results on small examples before the code faces big data.', 'プロジェクトツールは外部ライブラリのインストール、多くのファイルの同時実行、プログラムの振る舞いの自動テストなど、コード周辺の作業を担います。良いテストは大きなデータに使う前に小さな例で予測できる結果を検査します。'),
    when: P3('Pakai alat proyek dan pengujian sejak program punya lebih dari satu berkas, dan setiap kali kamu mengubah kode yang sudah benar supaya kesalahan lama tidak kembali diam-diam.', 'Use project tools and tests as soon as a program has more than one file, and every time you change working code so old mistakes do not sneak back.', 'プログラムが複数のファイルを持った時点からプロジェクトツールとテストを使い、正しく動くコードを変更するたびに古い間違いの再発を防ぎます。'),
    trap: P3('Kesalahan umum: hanya menguji program dengan data yang selalu berhasil, sehingga jalur error tidak pernah dijalankan sama sekali.', 'Common mistake: testing only with data that always succeeds, so the error path is never exercised at all.', 'よくある間違い: 常に成功するデータだけでテストし、エラーの道筋がまったく実行されないことです。') },
  { u: 8, i: 3, t: P3('Proyek mini: merangkai semuanya', 'Mini project: putting it all together', 'ミニプロジェクト: すべてを組み合わせる'),
    def: P3('Proyek mini merangkai semua yang sudah dipelajari menjadi satu program kecil yang utuh. Kamu akan menggabungkan variabel, kondisi, perulangan, fungsi, dan koleksi untuk menyelesaikan satu tugas nyata dari awal sampai akhir, lalu memeriksa hasilnya langkah demi langkah.', 'A mini project weaves everything you learned into one complete small program. You will combine variables, conditions, loops, functions, and collections to finish one real task from start to end, then check the result step by step.', 'ミニプロジェクトは学んだすべてを1つの完結した小さなプログラムに織り込みます。変数、条件、繰り返し、関数、コレクションを組み合わせて現実の課題を最初から最後まで完了し、結果を一歩ずつ確認します。'),
    when: P3('Kerjakan proyek mini ketika pelajaran-pelajaran terpisah sudah bisa kamu baca, karena proyeklah yang mengubah pengetahuan menjadi kemampuan memakai bahasa ini.', 'Do the mini project when you can already read separate lessons, because the project is what turns knowledge into the ability to use this language.', '個別のレッスンを読めるようになったらミニプロジェクトに取り組みます。プロジェクトこそが知識を使える力へ変えるからです。'),
    trap: P3('Kesalahan umum: mencoba menyelesaikan proyek sekaligus tanpa memeriksa bagian kecilnya, sehingga sulit menemukan baris mana yang pertama kali menghasilkan nilai salah.', 'Common mistake: trying to finish the project all at once without checking small parts, making it hard to find the first line that produced a wrong value.', 'よくある間違い: 小さな部分を確認せずにプロジェクトを一気に終わらせようとし、最初に間違った値を出した行を探しにくくなることです。') },
];
const SLOT_TITLE_OVERRIDE = {
  js: { 19: P3('try, catch, dan finally', 'try, catch, and finally', 'try catch finally の使い方'), 20: P3('Promise', 'Promises', 'プロミス'), 21: P3('async dan await', 'async and await', 'async と await'), 22: P3('Modul ES import dan export', 'ES modules: import and export', 'ESモジュール: import と export'), 23: P3('JSON dan localStorage', 'JSON and localStorage', 'JSON と localStorage'), 24: P3('Proyek mini: daftar tugas', 'Mini project: a task list', 'ミニプロジェクト: タスク一覧') },
  ts: { 19: P3('Generics dasar', 'Basic generics', '基本ジェネリクス'), 20: P3('Batasan generik', 'Generic constraints', 'ジェネリクスの制約'), 21: P3('Menangani error dengan unknown', 'Handling errors with unknown', 'unknown でエラーを扱う'), 22: P3('Modul dan tsconfig', 'Modules and tsconfig', 'モジュールと tsconfig'), 23: P3('File deklarasi .d.ts', 'Declaration files .d.ts', '宣言ファイル .d.ts'), 24: P3('Proyek validasi data API bertipe', 'Typed API validation project', '型付き API データ検証プロジェクト') },
  rs: { 19: P3('Result dan operator ?', 'Result and the ? operator', 'Result と ? 演算子'), 20: P3('panic dibanding Result', 'panic versus Result', 'panic と Result の比較'), 21: P3('Lifetime dasar', 'Basic lifetimes', '基本ライフタイム'), 22: P3('Modul dan crate', 'Modules and crates', 'モジュールとクレート'), 23: P3('Cargo dan dependensi', 'Cargo and dependencies', 'Cargo と依存関係'), 24: P3('Proyek CLI dengan test', 'CLI project with tests', 'テスト付き CLI プロジェクト') },
  cpp: { 19: P3('Pointer dasar', 'Basic pointers', '基本ポインタ'), 20: P3('Smart pointer', 'Smart pointers', 'スマートポインタ'), 21: P3('Exception', 'Exceptions', '例外'), 22: P3('Header dan namespace', 'Headers and namespaces', 'ヘッダと名前空間'), 23: P3('Template dasar', 'Basic templates', '基本テンプレート'), 24: P3('Algoritma STL dan proyek mini', 'STL algorithms and a mini project', 'STL アルゴリズムとミニプロジェクト') },
  cs: { 19: P3('try, catch, dan finally', 'try, catch, and finally', 'try catch finally の使い方'), 20: P3('async dan Task', 'async and Task', 'async と Task'), 21: P3('using dan IDisposable', 'using and IDisposable', 'using と IDisposable'), 22: P3('Namespace dan proyek', 'Namespaces and projects', '名前空間とプロジェクト'), 23: P3('NuGet dan dependensi', 'NuGet and dependencies', 'NuGet と依存関係'), 24: P3('Proyek aplikasi console', 'Console app project', 'コンソールアプリプロジェクト') },
  go: { 19: P3('Penanganan error', 'Error handling', 'エラー処理'), 20: P3('panic dan recover', 'panic and recover', 'panic と recover'), 21: P3('Goroutine dan channel dasar', 'Basic goroutines and channels', '基本ゴルーチンとチャンネル'), 22: P3('Package dan module', 'Packages and modules', 'パッケージとモジュール'), 23: P3('Testing dengan go test', 'Testing with go test', 'go test のテスト'), 24: P3('Proyek server HTTP sederhana', 'Simple HTTP server project', 'シンプルな HTTP サーバープロジェクト') },
  py: { 19: P3('Exception', 'Exceptions', '例外'), 20: P3('Context manager dan file', 'Context managers and files', 'コンテキストマネージャとファイル'), 21: P3('Generator dan iterator', 'Generators and iterators', 'ジェネレータとイテレータ'), 22: P3('Modul dan package', 'Modules and packages', 'モジュールとパッケージ'), 23: P3('venv dan pip', 'venv and pip', 'venv と pip'), 24: P3('Proyek skrip otomasi file', 'File automation script project', 'ファイル自動化スクリプトプロジェクト') },
  java: { 19: P3('Exception', 'Exceptions', '例外'), 20: P3('Generics', 'Generics', 'ジェネリクス'), 21: P3('Stream dan Optional', 'Streams and Optional', 'ストリームと Optional'), 22: P3('Package dan import', 'Packages and imports', 'パッケージとインポート'), 23: P3('Maven atau Gradle dasar', 'Basic Maven or Gradle', '基本 Maven か Gradle'), 24: P3('Proyek aplikasi console', 'Console app project', 'コンソールアプリプロジェクト') },
  kt: { 19: P3('Null safety', 'Null safety', 'ヌル安全性'), 20: P3('Exception dan Result', 'Exceptions and Result', '例外と Result'), 21: P3('Coroutine dasar', 'Basic coroutines', '基本コルーチン'), 22: P3('Package dan modul', 'Packages and modules', 'パッケージとモジュール'), 23: P3('Gradle dasar', 'Basic Gradle', '基本 Gradle'), 24: P3('Proyek aplikasi console', 'Console app project', 'コンソールアプリプロジェクト') },
  php: { 19: P3('Exception', 'Exceptions', '例外'), 20: P3('Namespace dan autoload', 'Namespaces and autoload', '名前空間とオートロード'), 21: P3('Form dan validasi', 'Forms and validation', 'フォームと検証'), 22: P3('Composer', 'Composer', 'Composer の使い方'), 23: P3('PDO dan database dasar', 'PDO and basic databases', 'PDO と基本データベース'), 24: P3('Proyek formulir sederhana', 'Simple form project', 'シンプルなフォームプロジェクト') },
  swift: { 19: P3('Optional', 'Optionals', 'オプショナル'), 20: P3('Penanganan error', 'Error handling', 'エラー処理'), 21: P3('async dan await dasar', 'Basic async and await', '基本 async と await'), 22: P3('Swift Package Manager', 'Swift Package Manager', 'Swift Package Manager の使い方'), 23: P3('Protocol dan extension', 'Protocols and extensions', 'プロトコルと拡張'), 24: P3('Proyek program CLI', 'CLI program project', 'CLI プログラムプロジェクト') },
  dart: { 19: P3('Null safety', 'Null safety', 'ヌル安全性'), 20: P3('Future dan async/await', 'Futures and async/await', 'Future と async/await'), 21: P3('Stream dasar', 'Basic streams', '基本ストリーム'), 22: P3('Package dan pub', 'Packages and pub', 'パッケージと pub'), 23: P3('Testing dengan dart test', 'Testing with dart test', 'dart test のテスト'), 24: P3('Proyek program CLI', 'CLI program project', 'CLI プログラムプロジェクト') },
};
// ---------- generator kode per slot ----------
// Tiap fungsi menerima (id, seed) dan mengembalikan potongan untuk builder.
function core1(id, s) { // variabel & tipe
  const age = 15 + (s % 5) * 2; // 15,17,19,21,23
  const body = [decl(id, 'age', age, 'int'), decl(id, 'name', '"Alya"', 'str'), decl(id, 'score', 0, 'int', true), addAssign(id, 'score', 10), printE(id, vr(id, 'score'))];
  const outBody = [decl(id, 'age', age, 'int'), printE(id, `${vr(id, 'age')} + 1`)];
  const line2 = id === 'rs' ? `println!("{} {}", ${vr(id, 'name')}, ${vr(id, 'age')});`
    : id === 'php' ? `echo $${'name'} . " " . $${'age'};`
    : id === 'cpp' ? `std::cout << ${vr(id, 'name')} << " " << ${vr(id, 'age')} << "\\n";`
    : id === 'go' ? `fmt.Println(${vr(id, 'name')}, ${vr(id, 'age')})`
    : id === 'swift' ? `print(${vr(id, 'name')}, ${vr(id, 'age')})`
    : id === 'dart' ? `print("$${'name'} $${'age'}");`
    : printE(id, concat(id, vr(id, 'name'), concat(id, '" "', vr(id, 'age'))));
  return {
    blocks: [{ t: P3('Deklarasi variabel', 'Variable declarations', '変数の宣言'), code: frag(id, body) },
      { t: P3('Membaca nilai variabel', 'Reading variable values', '変数の値を読む'), code: frag(id, [decl(id, 'name', '"Alya"', 'str'), decl(id, 'age', age, 'int'), line2]) }],
    outCode: wrapProg(id, outBody), outAns: String(age + 1),
    exprQ: [`Jika age = ${age}, berapa hasil age + 1?`, `If age = ${age}, what is age + 1?`, `age = ${age} のとき、age + 1 の結果は?`],
    exprAns: String(age + 1), exprWrong: [String(age), String(age + 2)],
    fillTpl: id === 'go' ? '___ := 17' : id === 'py' ? '___ = 17' : id === 'php' ? '$___ = 17;' : `___ ${id === 'kt' || id === 'swift' ? 'age = 17' : id === 'rs' ? 'age = 17;' : id === 'dart' ? 'age = 17;' : 'age = 17;'}`,
    fillAns: id === 'js' ? { any: ['let', 'const'] } : id === 'ts' ? 'let' : id === 'rs' ? 'let' : id === 'cpp' || id === 'cs' || id === 'java' ? 'int' : id === 'go' ? 'age' : id === 'py' ? 'age' : id === 'kt' ? 'var' : id === 'php' ? 'age' : id === 'swift' ? 'var' : 'int',
    bugLines: [decl(id, 'age', age, 'int'), decl(id, 'total', `${vr(id, 'age')} + ${vr(id, 'name')}`, 'int'), printE(id, vr(id, 'total'))], bugLine: 2,
    fixWrong: printE(id, vr(id, 'age')), fixRight: [printE(id, vr(id, 'name'))],
    tokens: null, writeExpr: vr(id, 'name'),
    msOpts: [decl(id, 'age', age, 'int'), printE(id, vr(id, 'age')), `let total = ${vr(id, 'age')} + "x";`, assign(id, 'age', '"17"')],
    msGood: [0, 1],
  };
}
function core2(id, s) { // operator & konversi
  const a = 6 + (s % 4), b = 2 + (s % 3);
  const sum = a + b, mod = a % b;
  const body = [decl(id, 'a', a, 'int'), decl(id, 'b', b, 'int'), printE(id, `${vr(id, 'a')} + ${vr(id, 'b')}`), printE(id, `${vr(id, 'a')} % ${vr(id, 'b')}`)];
  const outBody = [decl(id, 'a', a, 'int'), decl(id, 'b', b, 'int'), printE(id, `${vr(id, 'a')} % ${vr(id, 'b')}`)];
  return {
    blocks: [{ t: P3('Operator hitung', 'Arithmetic operators', '計算演算子'), code: frag(id, body) },
      { t: P3('Sisa bagi dan presedensi', 'Remainder and precedence', '余りと優先順位'), code: frag(id, [printE(id, `${a} + ${b} * 2`)]) }],
    outCode: wrapProg(id, outBody), outAns: String(mod),
    exprQ: [`Berapa hasil ${a} % ${b}?`, `What is ${a} % ${b}?`, `${a} % ${b} の答えは?`],
    exprAns: String(mod), exprWrong: [String(sum), String(a - b)],
    fillTpl: printE(id, `${vr(id, 'a')} ___ ${vr(id, 'b')}`),
    fillAns: '%',
    bugLines: [decl(id, 'a', a, 'int'), decl(id, 'b', 0, 'int'), printE(id, `${vr(id, 'a')} / ${vr(id, 'b')}`)], bugLine: 3,
    fixWrong: printE(id, `${a} / 0`), fixRight: [printE(id, `${a} / ${b}`)],
    writeExpr: `${a} % ${b}`,
    msOpts: [`${a} + ${b}`, `${a} % ${b}`, `${a} / 0 aman`, `${a} * ${b}`], msGood: [0, 1, 3],
  };
}
function core3(id, s) { // string & template
  const name = 'Alya';
  const concatBody = id === 'rs'
    ? [decl(id, 'name', '"Alya"', 'str'), 'let msg = format!("Halo, {}!", name);', 'println!("{}", msg);']
    : [decl(id, 'name', '"Alya"', 'str'), printE(id, concat(id, '"Halo, "', concat(id, vr(id, 'name'), '"!"')))];
  const tmplLine = { js: 'console.log(`Halo, ${name}!`);', ts: 'console.log(`Halo, ${name}!`);', py: 'print(f"Halo, {name}!")', rs: 'println!("Halo, {}!", name);', cpp: 'std::cout << "Halo, " << name << "!\\n";', cs: 'Console.WriteLine($"Halo, {name}!");', go: 'fmt.Println("Halo, " + name + "!")', java: 'System.out.println("Halo, " + name + "!");', kt: 'println("Halo, $name!")', php: 'echo "Halo, $name!";', swift: 'print("Halo, \\(name)!")', dart: 'print("Halo, $name!");' }[id];
  const block2 = [decl(id, 'name', '"Alya"', 'str'), tmplLine];
  const outBody = id === 'rs' ? [decl(id, 'name', '"Alya"', 'str'), 'println!("Halo, {}!", name);']
    : id === 'php' ? [decl(id, 'name', '"Alya"', 'str'), 'echo "Halo, $name!";']
    : [decl(id, 'name', '"Alya"', 'str'), printE(id, concat(id, '"Halo, "', concat(id, vr(id, 'name'), '"!"')))];
  return {
    blocks: [{ t: P3('Menggabungkan string', 'Joining strings', '文字列の連結'), code: frag(id, concatBody) },
      { t: P3('Template string', 'String templates', '文字列テンプレート'), code: frag(id, block2) }],
    outCode: wrapProg(id, outBody), outAns: 'Halo, Alya!',
    exprQ: [P3('Jika name = "Alya", apa hasil "Halo, " + name + "!"?', 'If name = "Alya", what is "Halo, " + name + "!"?', 'name = "Alya" のとき、"Halo, " + name + "!" の結果は?')].flat(),
    exprAns: 'Halo, Alya!', exprWrong: ['Halo, name!', 'Halo, Alya'],
    fillTpl: id === 'py' ? 'print(f"Halo, {___}!")' : id === 'rs' ? 'println!("Halo, {}!", ___);' : id === 'php' ? 'echo "Halo, $___!";' : `print("Halo, " + ___ + "!")`,
    fillAns: id === 'php' ? 'name' : 'name',
    bugLines: [decl(id, 'name', '"Alya"', 'str'), printE(id, '"Halo, name!"')], bugLine: 2,
    fixWrong: printE(id, '"Halo, name!"'), fixRight: [printE(id, concat(id, '"Halo, "', concat(id, vr(id, 'name'), '"!"')))],
    writeExpr: vr(id, 'name'),
    msOpts: [printE(id, vr(id, 'name')), decl(id, 'name', '"Alya"', 'str'), printE(id, '"Alya"'), 'name'], msGood: [0, 1],
  };
}
function core4(id, s) { // if else
  const age = 16 + (s % 4) * 2; // 16..22 even offsets
  const label = age >= 18 ? 'adult' : 'minor';
  const body = [decl(id, 'age', age, 'int'), ...ifLines(id, `${vr(id, 'age')} >= 18`, [printE(id, '"adult"')], [printE(id, '"minor"')])];
  return {
    blocks: [{ t: P3('if dan else', 'if and else', 'if と else'), code: frag(id, body) },
      { t: P3('Satu cabang saja', 'One branch only', '1つの分岐だけ'), code: frag(id, ifLines(id, `${vr(id, 'age')} >= 18`, [printE(id, '"adult"')])) }],
    outCode: wrapProg(id, body), outAns: label,
    exprQ: [`Jika age = ${age}, cabang mana yang berjalan pada age >= 18?`, `If age = ${age}, which branch runs for age >= 18?`, `age = ${age} のとき、age >= 18 ではどの分岐が実行されますか?`],
    exprAns: label, exprWrong: [label === 'adult' ? 'minor' : 'adult', 'tidak ada cabang'],
    fillTpl: id === 'py' ? '___ age >= 18:' : id === 'rs' ? 'if age ___ 18 {' : id === 'go' ? 'if age ___ 18 {' : `if (${vr(id, 'age')} ___ 18) {`,
    fillAns: id === 'py' ? 'if' : '>=',
    bugLines: [decl(id, 'age', age, 'int'), ...ifLines(id, `${vr(id, 'age')} = 18`, [printE(id, '"adult"')], [printE(id, '"minor"')])], bugLine: 2,
    fixWrong: id === 'py' ? 'if age = 18:' : id === 'rs' ? 'if age = 18 {' : `if (${vr(id, 'age')} = 18) {`,
    fixRight: [id === 'py' ? 'if age >= 18:' : id === 'rs' ? 'if age >= 18 {' : `if (${vr(id, 'age')} >= 18) {`],
    writeExpr: '"adult"',
    msOpts: [`age >= 18`, `age = 18`, `age == 18`, `age < 18`], msGood: [0, 2, 3],
  };
}
function core5(id, s) { // logika
  const OR = id === 'py' ? 'or' : '||', AND = id === 'py' ? 'and' : '&&';
  const NOT = id === 'py' ? 'not ' : '!';
  const A = vr(id, 'age'), T = vr(id, 'hasTicket');
  const body = [decl(id, 'age', 15, 'int'), decl(id, 'hasTicket', 'false', 'bool'),
    ...ifLines(id, `${A} >= 18 ${OR} ${T}`, [printE(id, '"enter"')], [printE(id, '"wait"')])];
  const body2 = [decl(id, 'age', 20, 'int'), decl(id, 'hasTicket', 'true', 'bool'),
    ...ifLines(id, `${A} >= 18 ${AND} ${T}`, [printE(id, '"enter"')])];
  return {
    blocks: [{ t: P3('Operator ATAU', 'The OR operator', 'OR 演算子'), code: frag(id, body) },
      { t: P3('Operator DAN', 'The AND operator', 'AND 演算子'), code: frag(id, body2) }],
    outCode: wrapProg(id, body), outAns: 'wait',
    exprQ: [`age = 15, hasTicket = false. Berapa hasil age >= 18 || hasTicket?`, `age = 15, hasTicket = false. What is age >= 18 || hasTicket?`, `age = 15、hasTicket = false のとき、age >= 18 || hasTicket の結果は?`],
    exprAns: 'wait', exprWrong: ['enter', 'error'],
    fillTpl: id === 'py' ? 'if age >= 18 ___ hasTicket:' : id === 'php' ? 'if ($age >= 18 ___ $hasTicket) {' : `if (${A} >= 18 ___ ${T}) {`,
    fillAns: OR,
    bugLines: [decl(id, 'age', 15, 'int'), decl(id, 'hasTicket', 'true', 'bool'), ...ifLines(id, `${A} >= 18 ${AND} ${T}`, [printE(id, '"enter"')], [printE(id, '"wait"')])], bugLine: 3,
    fixWrong: `${A} >= 18 ${AND} ${T}`, fixRight: [`${A} >= 18 ${OR} ${T}`],
    writeExpr: 'true',
    msOpts: [`age >= 18 ${AND} hasTicket`, `age >= 18 ${OR} hasTicket`, `${NOT}hasTicket`, `${NOT}(age >= 18)`], msGood: [0, 1, 2, 3],
  };
}
function core6(id, s) { // switch / kategori
  const score = [55, 72, 88, 95, 40][s % 5];
  const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'D';
  const native = {
    js: `switch (score) {\n  case 95: console.log("A"); break;\n  default: console.log("lainnya");\n}`,
    ts: `switch (score) {\n  case 95: console.log("A"); break;\n  default: console.log("lainnya");\n}`,
    py: `if score >= 90:\n    print("A")\nelse:\n    print("lainnya")`,
    rs: `match score {\n    90..=100 => println!("A"),\n    _ => println!("lainnya"),\n}`,
    cpp: `switch (score) {\n  case 90: std::cout << "A\\n"; break;\n  default: std::cout << "lainnya\\n";\n}`,
    cs: `switch (score) {\n  case >= 90: Console.WriteLine("A"); break;\n  default: Console.WriteLine("lainnya");\n}`,
    go: `switch {\ncase score >= 90:\n    fmt.Println("A")\ndefault:\n    fmt.Println("lainnya")\n}`,
    java: `switch (score) {\n  case 90, 100 -> System.out.println("A");\n  default -> System.out.println("lainnya");\n}`,
    kt: `when (score) {\n    in 90..100 -> println("A")\n    else -> println("lainnya")\n}`,
    php: `switch ($score) {\n  case 90:\n    echo "A";\n    break;\n  default:\n    echo "lainnya";\n}`,
    swift: `switch score {\ncase 90...100: print("A")\ndefault: print("lainnya")\n}`,
    dart: `switch (score) {\n  case >= 90: print("A"); break;\n  default: print("lainnya");\n}`,
  }[id];
  const tier = (cond, label, rest) => ifLines(id, cond, [printE(id, `"${label}"`)], rest);
  const t70 = tier(`${vr(id, 'score')} >= 70`, 'C', [printE(id, '"D"')]);
  const t80 = tier(`${vr(id, 'score')} >= 80`, 'B', t70);
  const body = [decl(id, 'score', score, 'int'), ...tier(`${vr(id, 'score')} >= 90`, 'A', t80)];
  return {
    blocks: [{ t: P3('Kategori bertingkat', 'Tiered categories', '段階的なカテゴリ'), code: frag(id, body) },
      { t: P3('Bentuk switch atau yang sepadan', 'Switch form or its equivalent', 'switch 形式または同等の形'), code: frag(id, [decl(id, 'score', 95, 'int'), ...native.split('\n')]) }],
    outCode: wrapProg(id, body), outAns: grade,
    exprQ: [`score = ${score}. Kategori mana yang termasuk "A" bila batasnya 90?`, `score = ${score}. Which category applies with an A-grade cutoff of 90?`, `score = ${score} のとき、A の基準が 90 ならどの区分ですか?`],
    exprAns: grade, exprWrong: [...new Set(['A', 'B', 'C', 'D'].filter(g => g !== grade))].slice(0, 2),
    fillTpl: id === 'py' ? 'if score ___ 90:' : id === 'rs' ? 'match ___ {' : 'switch ___ {',
    fillAns: id === 'py' ? '>=' : 'score',
    bugLines: [decl(id, 'score', score, 'int'), ...ifLines(id, `${vr(id, 'score')} > 90`, [printE(id, '"A"')], [printE(id, '"B"')])], bugLine: 2,
    fixWrong: `${vr(id, 'score')} > 90`, fixRight: [`${vr(id, 'score')} >= 90`],
    writeExpr: '"A"',
    msOpts: [`score >= 90`, `score === 90`, `score < 90`, `score == 90`], msGood: [0, 1, 2, 3],
  };
}
function core7(id, s) { // for/while
  const body = [decl(id, 'total', 0, 'int', true),
    ...forCount(id, 'i', 1, 4, [addAssign(id, 'total', vr(id, 'i'), 0)]),
    printE(id, vr(id, 'total'))];
  // fix addAssign call: helper sudah benar di bawah ini diganti manual
  body[2] = id === 'php' ? '$total += $i;' : id === 'py' ? '    total += i' : '    total += i;';
  if (id === 'go' || id === 'py') body[2] = '    total += i';
  const whileBody = [decl(id, 'n', 0, 'int', true),
    id === 'py' ? 'while n < 3:' : 'while (n < 3) {',
    ...(id === 'py' ? ['    print(n)', '    n += 1'] : [printE(id, 'n'), addAssign(id, 'n', 1), '}'])];
  const outBody = [decl(id, 'total', 0, 'int', true), ...forCount(id, 'i', 1, 4, [id === 'php' ? '$total += $i;' : 'total += i' + semi(id)]), printE(id, vr(id, 'total'))];
  return {
    blocks: [{ t: P3('Loop for terhitung', 'Counted for loop', '回数が決まった for ループ'), code: frag(id, body) },
      { t: P3('Loop while berkondisi', 'Condition-driven while loop', '条件で動く while ループ'), code: frag(id, whileBody) }],
    outCode: wrapProg(id, outBody), outAns: '10',
    exprQ: [`Berapa kali badan loop for (i = 1; i <= 4; i++) berjalan?`, `How many times does the body of for (i = 1; i <= 4; i++) run?`, `for (i = 1; i <= 4; i++) の本体は何回実行されますか?`],
    exprAns: '4', exprWrong: ['3', '10'],
    fillTpl: id === 'py' ? 'for i in ___(1, 5):' : id === 'go' ? 'for i := 1; i ___ 4; i++ {' : id === 'rs' ? 'for i in 1..___ {' : id === 'kt' ? 'for (i in 1..___) {' : id === 'swift' ? 'for i in 1..___ {' : id === 'php' ? 'for ($i = 1; $i ___ 4; $i++) {' : `for (let i = 1; i ___ 4; i++) {`,
    fillAns: id === 'py' ? 'range' : id === 'rs' ? '5' : id === 'kt' ? '4' : id === 'swift' ? '<5' : '<=',
    bugLines: [decl(id, 'total', 0, 'int', true), ...forCount(id, 'i', 1, 4, ['total += i' + semi(id)]), printE(id, vr(id, 'total'))], bugLine: 2,
    fixWrong: `${vr(id, 'total')} = ${vr(id, 'i')}`, fixRight: [addAssign(id, 'total', vr(id, 'i'))],
    writeExpr: vr(id, 'total'),
    msOpts: ['for i = 1..4', 'i <= 4', 'i < 4 (sampai 3)', 'total = i'], msGood: [0, 1],
  };
}
function core8(id, s) { // iterasi koleksi
  const elems = [10, 20, 30];
  const coll = id === 'php' ? '$scores' : 'scores';
  const body = [collDecl(id, 'scores', elems.join(', ')), decl(id, 'total', 0, 'int', true),
    ...foreachLines(id, 'scores', 'x', [id === 'php' ? '$total += $x;' : addAssign(id, 'total', 'x')]),
    printE(id, vr(id, 'total'))];
  const body2 = [collDecl(id, 'scores', elems.join(', ')), printE(id, lenE(id, coll))];
  return {
    blocks: [{ t: P3('Menjumlahkan isi daftar', 'Summing a list', 'リストの合計'), code: frag(id, body) },
      { t: P3('Panjang daftar', 'List length', 'リストの長さ'), code: frag(id, body2) }],
    outCode: wrapProg(id, body), outAns: '60',
    exprQ: [`scores = [10, 20, 30]. Berapa elemennya?`, `scores = [10, 20, 30]. How many elements?`, `scores = [10, 20, 30] の要素は何個ですか?`],
    exprAns: '3', exprWrong: ['60', '30'],
    fillTpl: { py: 'for x in ___:', php: 'foreach ($scores as ___) {', js: 'for (const x of ___) {', ts: 'for (const x of ___) {', rs: 'for x in ___.iter() {', cpp: 'for (int x : ___) {', cs: 'foreach (int x in ___) {', go: 'for _, x := range ___ {', java: 'for (int x : ___) {', kt: 'for (x in ___) {', swift: 'for x in ___ {', dart: 'for (final x in ___) {' }[id],
    fillAns: 'scores',
    bugLines: [collDecl(id, 'scores', elems.join(', ')), printE(id, idxE(id, 'scores', 99))], bugLine: 2,
    fixWrong: printE(id, idxE(id, 'scores', 99)), fixRight: [printE(id, idxE(id, 'scores', 0))],
    writeExpr: lenE(id, coll),
    msOpts: [printE(id, lenE(id, coll)), idxE(id, 'scores', 0), idxE(id, 'scores', 3), lenE(id, coll) + ' + 1'], msGood: [0, 1],
  };
}
function core9(id, s) { // break / continue
  const loopWith = (kw, val, from, to) => {
    const L = forCount(id, 'i', from, to, []);
    const cond = id === 'py' ? [`    if i == ${val}:`, `        ${kw}`] : id === 'rs' ? [`    if i == ${val} { ${kw}; }`] : [`    if (${vr(id, 'i')} == ${val}) { ${kw}; }`];
    const tot = id === 'php' ? '    $total += $i;' : '    total += i' + semi(id);
    const at = id === 'py' ? L.length : L.length - 1;
    L.splice(at, 0, ...cond, tot);
    return L;
  };
  const loopLines = loopWith('break', 4, 1, 10);
  const contBody = [decl(id, 'total', 0, 'int', true), ...loopWith('continue', 2, 1, 4), printE(id, vr(id, 'total'))];
  return {
    blocks: [{ t: P3('break menghentikan loop', 'break stops the loop', 'break でループを止める'), code: frag(id, [decl(id, 'total', 0, 'int', true), ...loopLines, printE(id, vr(id, 'total'))]) },
      { t: P3('continue melewati satu putaran', 'continue skips one round', 'continue で1回を飛ばす'), code: frag(id, contBody) }],
    outCode: wrapProg(id, [decl(id, 'total', 0, 'int', true), ...loopLines, printE(id, vr(id, 'total'))]), outAns: '6',
    exprQ: [`Loop 1..10 berhenti saat i == 4, total sebelumnya 1+2+3. Berapa total akhirnya?`, `A loop 1..10 stops at i == 4, with a prior total of 1+2+3. What is the final total?`, `1..10 のループは i == 4 で止まり、それまでの合計は 1+2+3 です。最終合計は?`],
    exprAns: '6', exprWrong: ['10', '55'],
    fillTpl: id === 'py' ? 'if i == 4:\n    ___' : `if (i == 4) { ___; }`,
    fillAns: 'break',
    bugLines: [decl(id, 'total', 0, 'int', true), ...loopWith('break', 5, 1, 10), printE(id, vr(id, 'total'))], bugLine: 3,
    fixWrong: 'break;', fixRight: ['continue' + semi(id)],
    writeExpr: '6',
    msOpts: ['break', 'continue', 'return', 'exit'], msGood: [0, 1],
  };
}
function core10(id, s) { // fungsi dasar
  const a = 2 + (s % 3), b = 3;
  const body = [funcAdd(id), printE(id, callAdd(id).replace('2, 3', `${a}, ${b}`))];
  return {
    blocks: [{ t: P3('Mendefinisikan fungsi', 'Defining a function', '関数の定義'), code: frag(id, [funcAdd(id)]) },
      { t: P3('Memanggil fungsi', 'Calling a function', '関数の呼び出し'), code: frag(id, body) }],
    outCode: wrapProg(id, [printE(id, callAdd(id).replace('2, 3', `${a}, ${b}`))], [funcAdd(id)]), outAns: String(a + b),
    exprQ: [`add(2, 3) mengembalikan apa?`, `What does add(2, 3) return?`, `add(2, 3) の戻り値は?`],
    exprAns: '5', exprWrong: ['6', '23'],
    fillTpl: { js: 'function add(a, b) { ___ a + b; }', ts: 'function add(a: number, b: number): number { ___ a + b; }', py: 'def add(a, b):\n    ___ a + b', rs: 'fn add(a: i32, b: i32) -> i32 { ___ a + b }', cpp: 'int add(int a, int b) { ___ a + b; }', cs: 'int Add(int a, int b) { ___ a + b; }', go: 'func add(a, b int) int {\n    ___ a + b\n}', java: 'static int add(int a, int b) { ___ a + b; }', kt: 'fun add(a: Int, b: Int): Int { ___ a + b }', php: 'function add($a, $b) { ___ $a + $b; }', swift: 'func add(_ a: Int, _ b: Int) -> Int { ___ a + b }', dart: 'int add(int a, int b) { ___ a + b; }' }[id],
    fillAns: 'return',
    bugLines: [funcAdd(id), printE(id, callAdd(id).replace(/add|Add/, id === 'cs' ? 'Addd' : 'addd'))], bugLine: 2,
    fixWrong: printE(id, callAdd(id).replace(/add|Add/, id === 'cs' ? 'Addd' : 'addd')), fixRight: [printE(id, callAdd(id))],
    writeExpr: callAdd(id),
    msOpts: [funcAdd(id), printE(id, callAdd(id)), 'return add(1, 1)', callAdd(id)], msGood: [0, 1],
  };
}
function core11(id, s) { // parameter lanjutan
  const defs = {
    js: { frag: `function add(a, b = 10) { return a + b; }\nconsole.log(add(2));`, out: wrapProg('js', [printE('js', 'add(2)')], ['function add(a, b = 10) { return a + b; }']), ans: '12' },
    ts: { frag: `function add(a: number, b = 10): number { return a + b; }\nconsole.log(add(2));`, out: wrapProg('ts', [printE('ts', 'add(2)')], ['function add(a: number, b = 10): number { return a + b; }']), ans: '12' },
    py: { frag: `def add(a, b=10):\n    return a + b\nprint(add(2))`, out: wrapProg('py', [printE('py', 'add(2)')], ['def add(a, b=10):\n    return a + b']), ans: '12' },
    rs: { frag: `let name = String::from("Alya");\nlet copy = name;\nprintln!("{}", copy);`, out: wrapProg('rs', ['let name = String::from("Alya");', 'let copy = name;', 'println!("{}", copy);']), ans: 'Alya' },
    cpp: { frag: `int add(int a, int b = 10) { return a + b; }\nstd::cout << add(2) << "\\n";`, out: wrapProg('cpp', [printE('cpp', 'add(2)')], ['int add(int a, int b = 10) { return a + b; }']), ans: '12' },
    cs: { frag: `int Add(int a, int b = 10) { return a + b; }\nConsole.WriteLine(Add(2));`, out: wrapProg('cs', [printE('cs', 'Add(2)')], ['int Add(int a, int b = 10) { return a + b; }']), ans: '12' },
    go: { frag: `func add(nums ...int) int {\n    total := 0\n    for _, n := range nums {\n        total += n\n    }\n    return total\n}\nfmt.Println(add(1, 2, 3))`, out: wrapProg('go', [printE('go', 'add(1, 2, 3)')], ['func add(nums ...int) int {\n    total := 0\n    for _, n := range nums {\n        total += n\n    }\n    return total\n}']), ans: '6' },
    java: { frag: `static int add(int a) { return add(a, 10); }\nstatic int add(int a, int b) { return a + b; }`, out: wrapProg('java', [printE('java', 'add(2)')], [], []), ans: '12' },
    kt: { frag: `fun add(a: Int, b: Int = 10): Int { return a + b }\nprintln(add(2))`, out: wrapProg('kt', [printE('kt', 'add(2)')], ['fun add(a: Int, b: Int = 10): Int { return a + b }']), ans: '12' },
    php: { frag: `function add($a, $b = 10) { return $a + $b; }\necho add(2);`, out: wrapProg('php', [printE('php', 'add(2)')], ['function add($a, $b = 10) { return $a + $b; }']), ans: '12' },
    swift: { frag: `func add(_ a: Int, b: Int = 10) -> Int { return a + b }\nprint(add(2))`, out: wrapProg('swift', [printE('swift', 'add(2)')], ['func add(_ a: Int, b: Int = 10) -> Int { return a + b }']), ans: '12' },
    dart: { frag: `int add(int a, [int b = 10]) { return a + b; }\nprint(add(2));`, out: wrapProg('dart', [printE('dart', 'add(2)')], ['int add(int a, [int b = 10]) { return a + b; }']), ans: '12' },
  };
  // Java: butuh kedua overload di dalam class
  if (id === 'java') {
    defs.java.frag = wrapProg('java', [printE('java', 'add(2)')], ['static int add(int a) { return add(a, 10); }', 'static int add(int a, int b) { return a + b; }']);
    defs.java.out = wrapProg('java', [printE('java', 'add(2)')], ['static int add(int a) { return add(a, 10); }', 'static int add(int a, int b) { return a + b; }']);
  }
  const d = defs[id];
  const second = {
    js: 'function add(a, ...rest) { return a + rest.length; }\nconsole.log(add(1, 2, 3));',
    ts: 'function add(a: number, ...rest: number[]): number { return a + rest.length; }',
    py: 'def add(a, *rest):\n    return a + len(rest)\nprint(add(1, 2, 3))',
    rs: 'let mut total = 0;\nlet nums = vec![1, 2, 3];\nfor n in nums.iter() {\n    total += n;\n}\nprintln!("{}", total);',
    cpp: 'int add(int a, int b = 10) { return a + b; }\nstd::cout << add(2, 5) << "\\n";',
    cs: 'int Add(int a, int b = 10) { return a + b; }\nConsole.WriteLine(Add(2, 5));',
    go: 'func add(nums ...int) int {\n    total := 0\n    for _, n := range nums {\n        total += n\n    }\n    return total\n}\nfmt.Println(add(1, 2, 3))',
    java: wrapProg('java', [printE('java', 'add(1, 2, 3)')], ['static int add(int... nums) { int t = 0; for (int n : nums) { t += n; } return t; }']),
    kt: 'fun add(vararg rest: Int): Int { return rest.size }\nprintln(add(1, 2, 3))',
    php: 'function add(...$nums) { return count($nums); }\necho add(1, 2, 3);',
    swift: 'func add(_ nums: Int...) -> Int { return nums.count }\nprint(add(1, 2, 3))',
    dart: 'int add(int a, [int b = 10]) { return a + b; }\nprint(add(2, 5));',
  }[id];
  return {
    blocks: [{ t: P3('Nilai bawaan dan argumen tambahan', 'Defaults and extra arguments', 'デフォルト値と追加の引数'), code: d.frag },
      { t: P3('Argumen variabel', 'Variable arguments', '可変引数'), code: second }],
    outCode: d.out, outAns: d.ans,
    exprQ: [`add(2) dengan nilai bawaan b = 10 menghasilkan apa?`, `add(2) with default b = 10 returns what?`, `b のデフォルト値が 10 の add(2) の結果は?`],
    exprAns: d.ans === 'Alya' ? 'Alya' : '12', exprWrong: d.ans === 'Alya' ? ['error', 'copy'] : ['2', '10'],
    fillTpl: id === 'py' ? 'def add(a, b=___):' : id === 'go' ? 'func add(nums ...___) int {' : 'function add(a, b = ___)',
    fillAns: id === 'go' ? 'int' : '10',
    bugLines: [d.frag.split('\n')[0], printE(id, id === 'cs' ? 'Add(2, 5, 9)' : 'add(2, 5, 9)')], bugLine: 1,
    fixWrong: printE(id, 'add(2, 5, 9)'), fixRight: [printE(id, id === 'cs' ? 'Add(2)' : 'add(2)')],
    writeExpr: callAdd(id),
    msOpts: [d.frag.split('\n')[0], printE(id, 'add(2)'), 'add()', 'add(1, 2, 3, 4)'], msGood: [0, 1],
  };
}
function core12(id, s) { // scope & closure
  const custom = {
    js: { frag: `let x = 1;\n{\n  let x = 2;\n  console.log(x);\n}\nconsole.log(x);`, out: wrapProg('js', ['let x = 1;', '{', '  let x = 2;', '  console.log(x);', '}']), ans: '2' },
    ts: { frag: `let x = 1;\n{\n  let x = 2;\n  console.log(x);\n}\nconsole.log(x);`, out: wrapProg('ts', ['let x: number = 1;', '{', '  let x = 2;', '  console.log(x);', '}']), ans: '2' },
    py: { frag: `x = 1\ndef f():\n    x = 2\n    print(x)\nf()\nprint(x)`, out: wrapProg('py', ['x = 1', 'def f():', '    x = 2', '    print(x)', 'f()']), ans: '2' },
    rs: { frag: `let name = String::from("Alya");\nlet copy = name;\nprintln!("{}", copy);`, out: wrapProg('rs', ['let name = String::from("Alya");', 'let copy = name;', 'println!("{}", copy);']), ans: 'Alya' },
    cpp: { frag: `int x = 1;\nint& r = x;\nr = 2;\nstd::cout << x << "\\n";`, out: wrapProg('cpp', ['int x = 1;', 'int& r = x;', 'r = 2;', printE('cpp', 'x')]), ans: '2' },
    cs: { frag: `int x = 1;\nFunc<int> inc = () => ++x;\nConsole.WriteLine(inc());`, out: wrapProg('cs', ['int x = 1;', 'Func<int> inc = () => ++x;', 'Console.WriteLine(inc());']), ans: '2' },
    go: { frag: `x := 1\ninc := func() int {\n    x++\n    return x\n}\nfmt.Println(inc())`, out: wrapProg('go', ['x := 1', 'inc := func() int { x++; return x }', 'fmt.Println(inc())']), ans: '2' },
    java: { frag: `int x = 1;\n{\n    int x2 = 2;\n    System.out.println(x2);\n}\nSystem.out.println(x);`, out: wrapProg('java', ['int x = 1;', '{', '    int y = 2;', '    System.out.println(y);', '}']), ans: '2' },
    kt: { frag: `var x = 1\nval inc = { x++; x }\nprintln(inc())`, out: wrapProg('kt', ['var x = 1', 'val inc = { x++; x }', 'println(inc())']), ans: '2' },
    php: { frag: `$x = 1;\n$inc = function () use (&$x) { $x++; return $x; };\necho $inc();`, out: wrapProg('php', ['$x = 1;', '$inc = function () use (&$x) { $x++; return $x; };', 'echo $inc();']), ans: '2' },
    swift: { frag: `var x = 1\nlet inc = { () -> Int in\n    x += 1\n    return x\n}\nprint(inc())`, out: wrapProg('swift', ['var x = 1', 'let inc = { () -> Int in x += 1; return x }', 'print(inc())']), ans: '2' },
    dart: { frag: `var x = 1;\nint inc() {\n  x++;\n  return x;\n}\nprint(inc());`, out: wrapProg('dart', ['var x = 1;', 'int inc() { x++; return x; }', 'print(inc());']), ans: '2' },
  }[id];
  return {
    blocks: [{ t: P3('Variabel di dalam blok dan fungsi', 'Variables inside blocks and functions', 'ブロックと関数の中の変数'), code: custom.frag },
      { t: P3('Fungsi yang mengingat lingkungannya', 'Functions that remember their surroundings', '周囲を覚える関数'), code: custom.out }],
    outCode: custom.out, outAns: custom.ans,
    exprQ: [`Blok dalam menetapkan x = 2. Apa yang tercetak dari dalam blok?`, `The inner block sets x = 2. What prints from inside the block?`, `内側のブロックが x = 2 と設定します。ブロックの中から出力されるのは?`],
    exprAns: custom.ans, exprWrong: custom.ans === '2' ? ['1', 'error'] : ['error', 'copy'],
    fillTpl: id === 'py' ? 'def f():\n    ___ = 2' : id === 'rs' ? 'let ___ = name;' : '{ let ___ = 2; }',
    fillAns: id === 'py' ? 'x' : id === 'rs' ? 'copy' : 'x',
    ...(() => { const b = buggyOut(custom.out, custom.ans, custom.ans === '2' ? '999' : 'Bimo'); return { bugLines: b.lines.slice(0, 10), bugLine: Math.min(b.line, 10) }; })(),
    fixWrong: printE(id, vr(id, 'z')), fixRight: [custom.out.split('\n').filter(l => l.includes('print') || l.includes('echo') || l.includes('println') || l.includes('cout') || l.includes('WriteLine'))[0] || printE(id, vr(id, 'x'))],
    writeExpr: vr(id, 'x'),
    msOpts: [custom.frag.split('\n')[0], printE(id, vr(id, 'x')), '{ let x = 2; }', 'x'], msGood: [0, 1],
  };
}
function core13(id, s) { // koleksi dasar
  const elems = [10, 20, 30];
  const coll = 'scores';
  const second = [collDecl(id, coll, elems.join(', ')), printE(id, idxE(id, coll, 0)), printE(id, lenE(id, coll))];
  return {
    blocks: [{ t: P3('Membuat daftar', 'Creating a list', 'リストを作る'), code: frag(id, [collDecl(id, coll, elems.join(', '))]) },
      { t: P3('Indeks dan panjang', 'Index and length', 'インデックスと長さ'), code: frag(id, second) }],
    outCode: wrapProg(id, [collDecl(id, coll, elems.join(', ')), printE(id, lenE(id, coll))]), outAns: '3',
    exprQ: [`scores = [10, 20, 30]. Apa isi scores[0]?`, `scores = [10, 20, 30]. What is scores[0]?`, `scores = [10, 20, 30] のとき、scores[0] は?`],
    exprAns: '10', exprWrong: ['20', '30'],
    fillTpl: id === 'php' ? '$scores = [10, 20, ___];' : id === 'rs' ? 'let scores = vec![10, 20, ___];' : id === 'go' ? 'scores := []int{10, 20, ___}' : 'let scores = [10, 20, ___];',
    fillAns: '30',
    bugLines: [collDecl(id, coll, elems.join(', ')), printE(id, idxE(id, coll, 3))], bugLine: 2,
    fixWrong: printE(id, idxE(id, coll, 3)), fixRight: [printE(id, idxE(id, coll, 2))],
    writeExpr: idxE(id, coll, 0),
    msOpts: [collDecl(id, coll, elems.join(', ')), printE(id, idxE(id, coll, 0)), printE(id, idxE(id, coll, 3)), printE(id, lenE(id, coll))], msGood: [0, 1, 3],
  };
}
function core14(id, s) { // method koleksi
  const elems = [10, 20, 30];
  const method = {
    js: 'const doubled = scores.map(x => x * 2);\nconsole.log(doubled[0]);',
    ts: 'const doubled: number[] = scores.map(x => x * 2);\nconsole.log(doubled[0]);',
    py: 'doubled = [x * 2 for x in scores]\nprint(doubled[0])',
    rs: 'let doubled: Vec<i32> = scores.iter().map(|x| x * 2).collect();\nprintln!("{}", doubled[0]);',
    cpp: 'std::vector<int> doubled;\nfor (int x : scores) {\n    doubled.push_back(x * 2);\n}\nstd::cout << doubled[0] << "\\n";',
    cs: 'var doubled = scores.Select(x => x * 2).ToArray();\nConsole.WriteLine(doubled[0]);',
    go: 'doubled := make([]int, len(scores))\nfor i, x := range scores {\n    doubled[i] = x * 2\n}\nfmt.Println(doubled[0])',
    java: 'var doubled = java.util.Arrays.stream(scores).map(x -> x * 2).toArray();\nSystem.out.println(doubled[0]);',
    kt: 'val doubled = scores.map { it * 2 }\nprintln(doubled[0])',
    php: '$doubled = array_map(fn($x) => $x * 2, $scores);\necho $doubled[0];',
    swift: 'let doubled = scores.map { $0 * 2 }\nprint(doubled[0])',
    dart: 'var doubled = scores.map((x) => x * 2).toList();\nprint(doubled[0]);',
  }[id];
  return {
    blocks: [{ t: P3('Mengubah setiap elemen', 'Transforming every element', '各要素を変換する'), code: frag(id, [collDecl(id, 'scores', elems.join(', ')), ...method.split('\n')]) },
      { t: P3('Hasil method dipakai lagi', 'Method results used again', 'メソッドの結果を再利用する'), code: frag(id, [collDecl(id, 'scores', elems.join(', ')), printE(id, `${idxE(id, 'scores', 0)} * 2`)]) }],
    outCode: wrapProg(id, [collDecl(id, 'scores', elems.join(', ')), printE(id, `${idxE(id, 'scores', 0)} * 2`)]), outAns: '20',
    exprQ: [`scores = [10, 20, 30]. Berapa elemen pertama setelah digandakan?`, `scores = [10, 20, 30]. What is the first element after doubling?`, `scores = [10, 20, 30] のとき、2倍した後の最初の要素は?`],
    exprAns: '20', exprWrong: ['10', '60'],
    fillTpl: id === 'py' ? 'doubled = [x ___ 2 for x in scores]' : printE(id, `${idxE(id, 'scores', 0)} ___ 2`),
    fillAns: '*',
    bugLines: [collDecl(id, 'scores', elems.join(', ')), printE(id, `${idxE(id, 'scores', 0)} + 2`)], bugLine: 2,
    fixWrong: printE(id, `${idxE(id, 'scores', 0)} + 2`), fixRight: [printE(id, `${idxE(id, 'scores', 0)} * 2`)],
    writeExpr: `${idxE(id, 'scores', 0)} * 2`,
    msOpts: [printE(id, `${idxE(id, 'scores', 0)} * 2`), printE(id, lenE(id, 'scores')), printE(id, idxE(id, 'scores', 9)), 'scores'], msGood: [0, 1],
  };
}
function core15(id, s) { // objek/map
  const custom = {
    js: { frag: `const user = { name: "Alya", score: 90 };\nconsole.log(user.score);`, out: 'const user = { name: "Alya", score: 90 };\nconsole.log(user.score);' },
    ts: { frag: `const user: { name: string; score: number } = { name: "Alya", score: 90 };\nconsole.log(user.score);`, out: 'const user: { name: string; score: number } = { name: "Alya", score: 90 };\nconsole.log(user.score);' },
    py: { frag: `user = {"name": "Alya", "score": 90}\nprint(user["score"])`, out: 'user = {"name": "Alya", "score": 90}\nprint(user["score"])' },
    rs: { frag: `let mut scores = std::collections::HashMap::new();\nscores.insert("Alya", 90);\nprintln!("{}", scores["Alya"]);`, out: 'use std::collections::HashMap;\nfn main() {\n    let mut scores = HashMap::new();\n    scores.insert("Alya", 90);\n    println!("{}", scores["Alya"]);\n}' },
    cpp: { frag: `std::map<std::string, int> scores = {{"Alya", 90}};\nstd::cout << scores["Alya"] << "\\n";`, out: '#include <iostream>\n#include <string>\n#include <map>\nint main() {\n    std::map<std::string, int> scores = {{"Alya", 90}};\n    std::cout << scores["Alya"] << "\\n";\n}' },
    cs: { frag: `var scores = new Dictionary<string, int> { {"Alya", 90} };\nConsole.WriteLine(scores["Alya"]);`, out: 'var scores = new Dictionary<string, int> { {"Alya", 90} };\nConsole.WriteLine(scores["Alya"]);' },
    go: { frag: `scores := map[string]int{"Alya": 90}\nfmt.Println(scores["Alya"])`, out: wrapProg('go', ['scores := map[string]int{"Alya": 90}', 'fmt.Println(scores["Alya"])']) },
    java: { frag: `var scores = Map.of("Alya", 90);\nSystem.out.println(scores.get("Alya"));`, out: 'import java.util.Map;\npublic class Main {\n    public static void main(String[] args) {\n        var scores = Map.of("Alya", 90);\n        System.out.println(scores.get("Alya"));\n    }\n}' },
    kt: { frag: `val scores = mapOf("Alya" to 90)\nprintln(scores["Alya"])`, out: 'val scores = mapOf("Alya" to 90)\nprintln(scores["Alya"])' },
    php: { frag: `$scores = ["Alya" => 90];\necho $scores["Alya"];`, out: '<?php\n$scores = ["Alya" => 90];\necho $scores["Alya"];' },
    swift: { frag: `let scores = ["Alya": 90]\nprint(scores["Alya"]!)`, out: 'let scores = ["Alya": 90]\nprint(scores["Alya"]!)' },
    dart: { frag: `var scores = {"Alya": 90};\nprint(scores["Alya"]);`, out: 'var scores = {"Alya": 90};\nprint(scores["Alya"]);' },
  }[id];
  const keyAccess = { js: 'user.score', ts: 'user.score', py: 'user["score"]', rs: 'scores["Alya"]', cpp: 'scores["Alya"]', cs: 'scores["Alya"]', go: 'scores["Alya"]', java: 'scores.get("Alya")', kt: 'scores["Alya"]', php: '$scores["Alya"]', swift: 'scores["Alya"]!', dart: 'scores["Alya"]' }[id];
  return {
    blocks: [{ t: P3('Membuat kamus', 'Creating a dictionary', '辞書を作る'), code: custom.frag },
      { t: P3('Mengambil nilai lewat kunci', 'Reading a value by key', 'キーで値を取る'), code: custom.out }],
    outCode: custom.out, outAns: '90',
    exprQ: [`scores["Alya"] setelah dimasukkan 90 menghasilkan apa?`, `scores["Alya"] after inserting 90 gives what?`, `90 を入れた後の scores["Alya"] は?`],
    exprAns: '90', exprWrong: ['Alya', '0'],
    fillTpl: id === 'py' ? 'print(user[___])' : id === 'java' ? 'scores.get(___)' : id === 'js' || id === 'ts' ? 'console.log(user.___)' : 'scores[___]',
    fillAns: id === 'py' || id === 'java' ? '"score"' : id === 'js' || id === 'ts' ? 'score' : '"Alya"',
    ...(() => { const b = buggyOut(custom.out, '90', '99'); return { bugLines: b.lines.slice(0, 10), bugLine: Math.min(b.line, 10) }; })(),
    fixWrong: printE(id, keyAccess.includes('Alya') ? keyAccess.replace(/Alya/g, 'Bimo') : keyAccess.replace(/score/g, 'socre')), fixRight: [printE(id, keyAccess)],
    writeExpr: keyAccess,
    msOpts: [printE(id, keyAccess), '"Alya"', '90', keyAccess], msGood: [0],
  };
}
const CLS = {
  js: {
    plain: { frag: `class User {\n  constructor(score) {\n    this.score = score;\n  }\n}\nconst u = new User(90);\nconsole.log(u.score);`, out: `class User {\n  constructor(score) {\n    this.score = score;\n  }\n}\nconst u = new User(90);\nconsole.log(u.score);`, get: 'u.score' },
    inherit: { frag: `class User {\n  label() { return "basic"; }\n}\nclass ProUser extends User {\n  label() { return "pro"; }\n}\nconsole.log(new ProUser().label());`, out: `class User {\n  label() { return "basic"; }\n}\nclass ProUser extends User {\n  label() { return "pro"; }\n}\nconsole.log(new ProUser().label());`, get: 'new ProUser().label()' },
    getter: { frag: `class User {\n  #score = 90;\n  get score() { return this.#score; }\n}\nconsole.log(new User().score);`, out: `class User {\n  #score = 90;\n  get score() { return this.#score; }\n}\nconsole.log(new User().score);`, get: 'new User().score' },
  },
  ts: {
    plain: { frag: `class User {\n  constructor(public score: number) {}\n}\nconst u = new User(90);\nconsole.log(u.score);`, out: `class User {\n  constructor(public score: number) {}\n}\nconst u = new User(90);\nconsole.log(u.score);`, get: 'u.score' },
    inherit: { frag: `class User {\n  label(): string { return "basic"; }\n}\nclass ProUser extends User {\n  label(): string { return "pro"; }\n}\nconsole.log(new ProUser().label());`, out: `class User {\n  label(): string { return "basic"; }\n}\nclass ProUser extends User {\n  label(): string { return "pro"; }\n}\nconsole.log(new ProUser().label());`, get: 'new ProUser().label()' },
    getter: { frag: `class User {\n  private scoreValue = 90;\n  get score(): number { return this.scoreValue; }\n}\nconsole.log(new User().score);`, out: `class User {\n  private scoreValue = 90;\n  get score(): number { return this.scoreValue; }\n}\nconsole.log(new User().score);`, get: 'new User().score' },
  },
  py: {
    plain: { frag: `class User:\n    def __init__(self, score):\n        self.score = score\n\nu = User(90)\nprint(u.score)`, out: `class User:\n    def __init__(self, score):\n        self.score = score\n\nu = User(90)\nprint(u.score)`, get: 'u.score' },
    inherit: { frag: `class User:\n    def label(self):\n        return "basic"\n\nclass ProUser(User):\n    def label(self):\n        return "pro"\n\nprint(ProUser().label())`, out: `class User:\n    def label(self):\n        return "basic"\n\nclass ProUser(User):\n    def label(self):\n        return "pro"\n\nprint(ProUser().label())`, get: 'ProUser().label()' },
    getter: { frag: `class User:\n    def __init__(self):\n        self._score = 90\n    def get_score(self):\n        return self._score\n\nprint(User().get_score())`, out: `class User:\n    def __init__(self):\n        self._score = 90\n    def get_score(self):\n        return self._score\n\nprint(User().get_score())`, get: 'User().get_score()' },
  },
  rs: {
    plain: { frag: `struct User {\n    score: i32,\n}\nfn main() {\n    let u = User { score: 90 };\n    println!("{}", u.score);\n}`, out: `struct User {\n    score: i32,\n}\nfn main() {\n    let u = User { score: 90 };\n    println!("{}", u.score);\n}`, get: 'u.score' },
    inherit: { frag: `trait Label {\n    fn label(&self) -> &str;\n}\nstruct ProUser;\nimpl Label for ProUser {\n    fn label(&self) -> &str { "pro" }\n}\nfn main() {\n    println!("{}", ProUser.label());\n}`, out: `trait Label {\n    fn label(&self) -> &str;\n}\nstruct ProUser;\nimpl Label for ProUser {\n    fn label(&self) -> &str { "pro" }\n}\nfn main() {\n    println!("{}", ProUser.label());\n}`, get: 'ProUser.label()' },
    getter: { frag: `struct User {\n    score: i32,\n}\nimpl User {\n    fn get_score(&self) -> i32 { self.score }\n}\nfn main() {\n    let u = User { score: 90 };\n    println!("{}", u.get_score());\n}`, out: `struct User {\n    score: i32,\n}\nimpl User {\n    fn get_score(&self) -> i32 { self.score }\n}\nfn main() {\n    let u = User { score: 90 };\n    println!("{}", u.get_score());\n}`, get: 'u.get_score()' },
  },
  cpp: {
    plain: { frag: `struct User {\n    int score;\n};\nint main() {\n    User u{90};\n    std::cout << u.score << "\\n";\n}`, out: `#include <iostream>\nstruct User {\n    int score;\n};\nint main() {\n    User u{90};\n    std::cout << u.score << "\\n";\n}`, get: 'u.score' },
    inherit: { frag: `struct User {\n    virtual const char* label() { return "basic"; }\n};\nstruct ProUser : User {\n    const char* label() override { return "pro"; }\n};\nint main() {\n    ProUser u;\n    std::cout << u.label() << "\\n";\n}`, out: `#include <iostream>\nstruct User {\n    virtual const char* label() { return "basic"; }\n};\nstruct ProUser : User {\n    const char* label() override { return "pro"; }\n};\nint main() {\n    ProUser u;\n    std::cout << u.label() << "\\n";\n}`, get: 'u.label()' },
    getter: { frag: `struct User {\n    int score = 90;\n    int getScore() { return score; }\n};\nint main() {\n    User u;\n    std::cout << u.getScore() << "\\n";\n}`, out: `#include <iostream>\nstruct User {\n    int score = 90;\n    int getScore() { return score; }\n};\nint main() {\n    User u;\n    std::cout << u.getScore() << "\\n";\n}`, get: 'u.getScore()' },
  },
  cs: {
    plain: { frag: `var u = new User(90);\nConsole.WriteLine(u.Score);\n\nclass User {\n    public int Score;\n    public User(int score) { Score = score; }\n}`, out: `var u = new User(90);\nConsole.WriteLine(u.Score);\n\nclass User {\n    public int Score;\n    public User(int score) { Score = score; }\n}`, get: 'u.Score' },
    inherit: { frag: `Console.WriteLine(new ProUser().Label());\n\nclass User {\n    public virtual string Label() { return "basic"; }\n}\nclass ProUser : User {\n    public override string Label() { return "pro"; }\n}`, out: `Console.WriteLine(new ProUser().Label());\n\nclass User {\n    public virtual string Label() { return "basic"; }\n}\nclass ProUser : User {\n    public override string Label() { return "pro"; }\n}`, get: 'new ProUser().Label()' },
    getter: { frag: `Console.WriteLine(new User().Score);\n\nclass User {\n    private int scoreValue = 90;\n    public int Score { get { return scoreValue; } }\n}`, out: `Console.WriteLine(new User().Score);\n\nclass User {\n    private int scoreValue = 90;\n    public int Score { get { return scoreValue; } }\n}`, get: 'new User().Score' },
  },
  go: {
    plain: { frag: `type User struct {\n    Score int\n}\n\nu := User{Score: 90}\nfmt.Println(u.Score)`, out: `package main\n\nimport "fmt"\n\ntype User struct {\n    Score int\n}\n\nfunc main() {\n    u := User{Score: 90}\n    fmt.Println(u.Score)\n}`, get: 'u.Score' },
    inherit: { frag: `type Labeler interface {\n    Label() string\n}\ntype ProUser struct{}\n\nfunc (ProUser) Label() string { return "pro" }\n\nvar item Labeler = ProUser{}\nfmt.Println(item.Label())`, out: `package main\n\nimport "fmt"\n\ntype Labeler interface {\n    Label() string\n}\ntype ProUser struct{}\n\nfunc (ProUser) Label() string { return "pro" }\n\nfunc main() {\n    var item Labeler = ProUser{}\n    fmt.Println(item.Label())\n}`, get: 'item.Label()' },
    getter: { frag: `type User struct {\n    score int\n}\n\nfunc (u User) GetScore() int { return u.score }\n\nu := User{score: 90}\nfmt.Println(u.GetScore())`, out: `package main\n\nimport "fmt"\n\ntype User struct {\n    score int\n}\n\nfunc (u User) GetScore() int { return u.score }\n\nfunc main() {\n    u := User{score: 90}\n    fmt.Println(u.GetScore())\n}`, get: 'u.GetScore()' },
  },
  java: {
    plain: { frag: `public class Main {\n    static class User {\n        int score;\n        User(int score) { this.score = score; }\n    }\n    public static void main(String[] args) {\n        User u = new User(90);\n        System.out.println(u.score);\n    }\n}`, out: `public class Main {\n    static class User {\n        int score;\n        User(int score) { this.score = score; }\n    }\n    public static void main(String[] args) {\n        User u = new User(90);\n        System.out.println(u.score);\n    }\n}`, get: 'u.score' },
    inherit: { frag: `public class Main {\n    static class User {\n        String label() { return "basic"; }\n    }\n    static class ProUser extends User {\n        @Override String label() { return "pro"; }\n    }\n    public static void main(String[] args) {\n        System.out.println(new ProUser().label());\n    }\n}`, out: `public class Main {\n    static class User {\n        String label() { return "basic"; }\n    }\n    static class ProUser extends User {\n        @Override String label() { return "pro"; }\n    }\n    public static void main(String[] args) {\n        System.out.println(new ProUser().label());\n    }\n}`, get: 'new ProUser().label()' },
    getter: { frag: `public class Main {\n    static class User {\n        private int score = 90;\n        int getScore() { return score; }\n    }\n    public static void main(String[] args) {\n        System.out.println(new User().getScore());\n    }\n}`, out: `public class Main {\n    static class User {\n        private int score = 90;\n        int getScore() { return score; }\n    }\n    public static void main(String[] args) {\n        System.out.println(new User().getScore());\n    }\n}`, get: 'new User().getScore()' },
  },
  kt: {
    plain: { frag: `class User(val score: Int)\n\nval u = User(90)\nprintln(u.score)`, out: `class User(val score: Int)\n\nfun main() {\n    val u = User(90)\n    println(u.score)\n}`, get: 'u.score' },
    inherit: { frag: `open class User {\n    open fun label(): String = "basic"\n}\nclass ProUser : User() {\n    override fun label(): String = "pro"\n}\n\nprintln(ProUser().label())`, out: `open class User {\n    open fun label(): String = "basic"\n}\nclass ProUser : User() {\n    override fun label(): String = "pro"\n}\n\nfun main() {\n    println(ProUser().label())\n}`, get: 'ProUser().label()' },
    getter: { frag: `class User {\n    private var scoreValue: Int = 90\n    fun getScore(): Int = scoreValue\n}\n\nprintln(User().getScore())`, out: `class User {\n    private var scoreValue: Int = 90\n    fun getScore(): Int = scoreValue\n}\n\nfun main() {\n    println(User().getScore())\n}`, get: 'User().getScore()' },
  },
  php: {
    plain: { frag: `class User {\n    public $score;\n    function __construct($score) { $this->score = $score; }\n}\n$u = new User(90);\necho $u->score;`, out: `<?php\nclass User {\n    public $score;\n    function __construct($score) { $this->score = $score; }\n}\n$u = new User(90);\necho $u->score;`, get: '$u->score' },
    inherit: { frag: `class User {\n    function label() { return "basic"; }\n}\nclass ProUser extends User {\n    function label() { return "pro"; }\n}\necho (new ProUser())->label();`, out: `<?php\nclass User {\n    function label() { return "basic"; }\n}\nclass ProUser extends User {\n    function label() { return "pro"; }\n}\necho (new ProUser())->label();`, get: '(new ProUser())->label()' },
    getter: { frag: `class User {\n    private $score = 90;\n    function getScore() { return $this->score; }\n}\necho (new User())->getScore();`, out: `<?php\nclass User {\n    private $score = 90;\n    function getScore() { return $this->score; }\n}\necho (new User())->getScore();`, get: '(new User())->getScore()' },
  },
  swift: {
    plain: { frag: `class User {\n    var score: Int\n    init(score: Int) { self.score = score }\n}\nlet u = User(score: 90)\nprint(u.score)`, out: `class User {\n    var score: Int\n    init(score: Int) { self.score = score }\n}\nlet u = User(score: 90)\nprint(u.score)`, get: 'u.score' },
    inherit: { frag: `class User {\n    func label() -> String { return "basic" }\n}\nclass ProUser: User {\n    override func label() -> String { return "pro" }\n}\nprint(ProUser().label())`, out: `class User {\n    func label() -> String { return "basic" }\n}\nclass ProUser: User {\n    override func label() -> String { return "pro" }\n}\nprint(ProUser().label())`, get: 'ProUser().label()' },
    getter: { frag: `class User {\n    private var scoreValue = 90\n    var score: Int { return scoreValue }\n}\nprint(User().score)`, out: `class User {\n    private var scoreValue = 90\n    var score: Int { return scoreValue }\n}\nprint(User().score)`, get: 'User().score' },
  },
  dart: {
    plain: { frag: `class User {\n  int score;\n  User(this.score);\n}\nvoid main() {\n  var u = User(90);\n  print(u.score);\n}`, out: `class User {\n  int score;\n  User(this.score);\n}\nvoid main() {\n  var u = User(90);\n  print(u.score);\n}`, get: 'u.score' },
    inherit: { frag: `class User {\n  String label() => "basic";\n}\nclass ProUser extends User {\n  @override\n  String label() => "pro";\n}\nvoid main() {\n  print(ProUser().label());\n}`, out: `class User {\n  String label() => "basic";\n}\nclass ProUser extends User {\n  @override\n  String label() => "pro";\n}\nvoid main() {\n  print(ProUser().label());\n}`, get: 'ProUser().label()' },
    getter: { frag: `class User {\n  int _score = 90;\n  int get score => _score;\n}\nvoid main() {\n  print(User().score);\n}`, out: `class User {\n  int _score = 90;\n  int get score => _score;\n}\nvoid main() {\n  print(User().score);\n}`, get: 'User().score' },
  },
};
function clsCore(mode, ans, exprQ) {
  return (id, s) => {
    const c = CLS[id][mode];
    return {
      blocks: [{ t: P3('Struktur dan contoh pakai', 'Structure and usage example', '構造と使用例'), code: c.frag },
        { t: P3('Membaca hasilnya', 'Reading the result', '結果を読む'), code: c.frag }],
      outCode: c.out, outAns: ans,
      exprQ, exprAns: ans, exprWrong: ans === '90' ? ['0', 'pro'] : ['basic', '90'],
      fillTpl: id === 'py' ? 'class User:\n    def __init__(self, score):\n        self.___ = score' : id === 'php' ? 'echo $u->___;' : 'u.___',
      fillAns: mode === 'getter' ? (id === 'java' || id === 'cpp' || id === 'go' || id === 'rs' || id === 'py' ? 'getScore()' : 'score') : mode === 'inherit' ? 'label()' : 'score',
      ...(() => { const b = buggyOut(c.frag, ans, ans === '90' ? '0' : 'basic'); return { bugLines: b.lines.slice(0, 10), bugLine: Math.min(b.line, 10) }; })(),
      fixWrong: printE(id, 'missing'), fixRight: [printE(id, c.get)],
      writeExpr: c.get,
      msOpts: [c.get, '90', 'pro', 'basic'], msGood: mode === 'getter' ? [0] : mode === 'inherit' ? [0] : [0],
    };
  };
}
const core16 = clsCore('plain', '90', [`u.score pada User(90) bernilai apa?`, `What is u.score for User(90)?`, `User(90) の u.score はいくつですか?`]);
const core17 = clsCore('inherit', 'pro', [`ProUser().label() mengembalikan apa?`, `What does ProUser().label() return?`, `ProUser().label() の戻り値は?`]);
const core18 = clsCore('getter', '90', [`new User().score lewat getter bernilai apa?`, `What does new User().score return through the getter?`, `new User().score のゲッターの戻り値は?`]);
// ---------- slot 19-21: program utuh per bahasa (f=fragmen, o=out, a=jawaban) ----------
const ADV = {
  js: {
    19: { f: `try {\n  throw new Error("gagal");\n} catch {\n  console.log(0);\n}`, o: `try {\n  throw new Error("gagal");\n} catch {\n  console.log(0);\n}`, a: '0', q: P3('throw lalu ditangkap catch mencetak apa?', 'A throw caught by catch prints what?', 'throw して catch で受けると何が出力されますか?'), ft: '___ {\n  console.log(0);\n}', fa: 'catch' },
    20: { f: `const p = Promise.resolve(42);\np.then((v) => console.log(v));`, o: `Promise.resolve(42).then((v) => console.log(v));`, a: '42', q: P3('Promise.resolve(42) menghasilkan nilai apa?', 'What value does Promise.resolve(42) produce?', 'Promise.resolve(42) の値は何ですか?'), ft: '___(42).then((v) => console.log(v));', fa: 'Promise.resolve' },
    21: { f: `async function main() {\n  const v = await Promise.resolve(7);\n  console.log(v);\n}\nmain();`, o: `async function main() {\n  const v = await Promise.resolve(7);\n  console.log(v);\n}\nmain();`, a: '7', q: P3('await Promise.resolve(7) bernilai apa?', 'What is await Promise.resolve(7)?', 'await Promise.resolve(7) の値は?'), ft: '___ function main() {\n  const v = await Promise.resolve(7);\n}', fa: 'async' },
  },
  ts: {
    19: { f: `function id<T>(x: T): T { return x; }\nconsole.log(id(42));`, o: `function id<T>(x: T): T { return x; }\nconsole.log(id(42));`, a: '42', q: P3('id(42) dengan generik mengembalikan apa?', 'What does generic id(42) return?', 'ジェネリックな id(42) の戻り値は?'), ft: 'function id<___>(x: T): T { return x; }', fa: 'T' },
    20: { f: `function len<T extends { length: number }>(x: T): number {\n  return x.length;\n}\nconsole.log(len("halo"));`, o: `function len<T extends { length: number }>(x: T): number {\n  return x.length;\n}\nconsole.log(len("halo"));`, a: '4', q: P3('len("halo") dengan batasan generik bernilai apa?', 'What is len("halo") with a generic constraint?', '制約付きジェネリックの len("halo") は?'), ft: 'function len<T ___ { length: number }>(x: T): number { return x.length; }', fa: 'extends' },
    21: { f: `function show(v: unknown) {\n  if (typeof v === "number") {\n    console.log(v);\n  } else {\n    console.log(0);\n  }\n}\nshow("x");`, o: `function show(v: unknown) {\n  if (typeof v === "number") {\n    console.log(v);\n  } else {\n    console.log(0);\n  }\n}\nshow("x");`, a: '0', q: P3('show("x") pada cabang selain number mencetak apa?', 'What does show("x") print on the non-number branch?', 'number でない分岐の show("x") は何を出力しますか?'), ft: 'function show(v: ___) { console.log(0); }', fa: 'unknown' },
  },
  rs: {
    19: { f: `let r: Result<i32, &str> = Err("gagal");\nprintln!("{}", r.unwrap_or(0));`, o: `fn main() {\n    let r: Result<i32, &str> = Err("gagal");\n    println!("{}", r.unwrap_or(0));\n}`, a: '0', q: P3('Err yang memakai unwrap_or(0) mencetak apa?', 'What does Err with unwrap_or(0) print?', 'unwrap_or(0) を使う Err は何を出力しますか?'), ft: 'println!("{}", r.___(0));', fa: 'unwrap_or' },
    20: { f: `let r: Result<i32, &str> = Err("gagal");\nprintln!("{}", r.unwrap_or(0));\n// panic!("gagal") akan menghentikan program`, o: `fn main() {\n    let r: Result<i32, &str> = Err("gagal");\n    println!("{}", r.unwrap_or(0));\n}`, a: '0', q: P3('Result Err dengan unwrap_or(0) mencetak apa?', 'What does an Err result with unwrap_or(0) print?', 'unwrap_or(0) を使う Err の結果は何を出力しますか?'), ft: 'let r: ___<i32, &str> = Err("gagal");', fa: 'Result' },
    21: { f: `fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() > b.len() { a } else { b }\n}\nprintln!("{}", longest("halo", "hi").len());`, o: `fn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() > b.len() { a } else { b }\n}\nfn main() {\n    println!("{}", longest("halo", "hi").len());\n}`, a: '4', br: ['"halo"', '"h"'], q: P3('longest("halo", "hi") memilih yang lebih panjang, berapa panjangnya?', 'longest("halo", "hi") picks the longer one, what is its length?', 'longest("halo", "hi") が長い方を選ぶとき、その長さは?'), ft: "fn longest<___>(a: &'a str, b: &'a str) -> &'a str { a }", fa: "'a" },
  },
  cpp: {
    19: { f: `int x = 90;\nint* p = &x;\nstd::cout << *p << "\\n";`, o: `#include <iostream>\nint main() {\n    int x = 90;\n    int* p = &x;\n    std::cout << *p << "\\n";\n}`, a: '90', q: P3('*p pada alamat x yang bernilai 90 mencetak apa?', 'What does *p print when x is 90?', 'x が 90 のとき *p は何を出力しますか?'), ft: 'int* p = ___;', fa: '&x' },
    20: { f: `auto p = std::make_unique<int>(90);\nstd::cout << *p << "\\n";`, o: `#include <iostream>\n#include <memory>\nint main() {\n    auto p = std::make_unique<int>(90);\n    std::cout << *p << "\\n";\n}`, a: '90', q: P3('unique_ptr berisi 90, *p mencetak apa?', 'A unique_ptr holding 90, what does *p print?', '90 を持つ unique_ptr の *p は何を出力しますか?'), ft: 'auto p = std::___<int>(90);', fa: 'make_unique' },
    21: { f: `try {\n    throw std::runtime_error("gagal");\n} catch (...) {\n    std::cout << "err\\n";\n}`, o: `#include <iostream>\n#include <stdexcept>\nint main() {\n    try {\n        throw std::runtime_error("gagal");\n    } catch (...) {\n        std::cout << "err\\n";\n    }\n}`, a: 'err', q: P3('runtime_error yang ditangkap catch mencetak apa?', 'What does a caught runtime_error print?', '捕捉された runtime_error は何を出力しますか?'), ft: '___ {\n    throw std::runtime_error("gagal");\n} catch (...) {}', fa: 'try' },
  },
  cs: {
    19: { f: `int z = 0;\ntry {\n    Console.WriteLine(1 / z);\n} catch {\n    Console.WriteLine(0);\n}`, o: `int z = 0;\ntry {\n    Console.WriteLine(1 / z);\n} catch {\n    Console.WriteLine(0);\n}`, a: '0', q: P3('pembagian dengan nol yang ditangkap mencetak apa?', 'What does a caught division by zero print?', '捕捉されたゼロ除算は何を出力しますか?'), ft: 'int z = 0;\n___ {\n    Console.WriteLine(1 / z);\n} catch { Console.WriteLine(0); }', fa: 'try' },
    20: { f: `var t = Task.FromResult(42);\nConsole.WriteLine(await t);`, o: `var t = Task.FromResult(42);\nConsole.WriteLine(await t);`, a: '42', q: P3('await Task.FromResult(42) bernilai apa?', 'What is await Task.FromResult(42)?', 'await Task.FromResult(42) の値は?'), ft: 'var t = Task.___(42);', fa: 'FromResult' },
    21: { f: `using var w = new StringWriter();\nw.Write("ok");\nConsole.WriteLine(w.ToString());`, o: `using var w = new StringWriter();\nw.Write("ok");\nConsole.WriteLine(w.ToString());`, a: 'ok', q: P3('StringWriter yang ditulis "ok" lalu dibaca mencetak apa?', 'A StringWriter written with "ok" then read prints what?', '"ok" と書き込んで読んだ StringWriter は何を出力しますか?'), ft: '___ var w = new StringWriter();', fa: 'using' },
  },
  go: {
    19: { f: `_, err := strconv.Atoi("x")\nif err != nil {\n    fmt.Println(0)\n}`, o: `package main\n\nimport (\n    "fmt"\n    "strconv"\n)\n\nfunc main() {\n    _, err := strconv.Atoi("x")\n    if err != nil {\n        fmt.Println(0)\n    }\n}`, a: '0', q: P3('Atoi("x") gagal, cabang err mencetak apa?', 'Atoi("x") fails, what does the error branch print?', 'Atoi("x") が失敗すると、エラー分岐は何を出力しますか?'), ft: '_, ___ := strconv.Atoi("x")', fa: 'err' },
    20: { f: `defer func() {\n    if recover() != nil {\n        fmt.Println("aman")\n    }\n}()\npanic("gagal")`, o: `package main\n\nimport "fmt"\n\nfunc main() {\n    defer func() {\n        if recover() != nil {\n            fmt.Println("aman")\n        }\n    }()\n    panic("gagal")\n}`, a: 'aman', q: P3('panic yang di-recover mencetak apa?', 'What does a recovered panic print?', 'recover された panic は何を出力しますか?'), ft: 'if ___() != nil {\n    fmt.Println("aman")\n}', fa: 'recover' },
    21: { f: `ch := make(chan int, 1)\ngo func() { ch <- 42 }()\nfmt.Println(<-ch)`, o: `package main\n\nimport "fmt"\n\nfunc main() {\n    ch := make(chan int, 1)\n    go func() { ch <- 42 }()\n    fmt.Println(<-ch)\n}`, a: '42', q: P3('nilai 42 dari goroutine lewat channel tercetak apa?', 'What is printed from the goroutine value 42 via channel?', 'チャンネル経由のゴルーチンの値 42 は何と出力されますか?'), ft: 'ch := make(___ int, 1)', fa: 'chan' },
  },
  py: {
    19: { f: `try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print(0)`, o: `try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print(0)`, a: '0', q: P3('pembagian dengan nol yang ditangkap mencetak apa?', 'What does a caught division by zero print?', '捕捉されたゼロ除算は何を出力しますか?'), ft: '___:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print(0)', fa: 'try' },
    20: { f: `import io\nwith io.StringIO("halo") as f:\n    print(f.read())`, o: `import io\nwith io.StringIO("halo") as f:\n    print(f.read())`, a: 'halo', q: P3('StringIO lewat with membaca apa?', 'What does StringIO read through with?', 'with を通した StringIO は何を読みますか?'), ft: '___ io.StringIO("halo") as f:', fa: 'with' },
    21: { f: `def gen():\n    yield 1\n    yield 2\nprint(sum(gen()))`, o: `def gen():\n    yield 1\n    yield 2\nprint(sum(gen()))`, a: '3', q: P3('sum dari generator 1 lalu 2 bernilai apa?', 'What is the sum of the generator yielding 1 then 2?', 'まず 1、次に 2 を yield するジェネレータの合計は?'), ft: 'def gen():\n    ___ 1\n    yield 2', fa: 'yield' },
  },
  java: {
    19: { f: `int z = 0;\ntry {\n    System.out.println(1 / z);\n} catch (ArithmeticException e) {\n    System.out.println(0);\n}`, o: `public class Main {\n    public static void main(String[] args) {\n        int z = 0;\n        try {\n            System.out.println(1 / z);\n        } catch (ArithmeticException e) {\n            System.out.println(0);\n        }\n    }\n}`, a: '0', q: P3('pembagian dengan nol yang ditangkap mencetak apa?', 'What does a caught division by zero print?', '捕捉されたゼロ除算は何を出力しますか?'), ft: 'int z = 0;\n___ {\n    System.out.println(1 / z);\n} catch (ArithmeticException e) { System.out.println(0); }', fa: 'try' },
    20: { f: `static <T> T id(T x) { return x; }\nSystem.out.println(id(42));`, o: `public class Main {\n    static <T> T id(T x) { return x; }\n    public static void main(String[] args) {\n        System.out.println(id(42));\n    }\n}`, a: '42', q: P3('id(42) dengan generik mengembalikan apa?', 'What does generic id(42) return?', 'ジェネリックな id(42) の戻り値は?'), ft: 'static <___> T id(T x) { return x; }', fa: 'T' },
    21: { f: `var r = java.util.Optional.of(42);\nSystem.out.println(r.orElse(0));`, o: `public class Main {\n    public static void main(String[] args) {\n        var r = java.util.Optional.of(42);\n        System.out.println(r.orElse(0));\n    }\n}`, a: '42', q: P3('Optional.of(42) dengan orElse(0) mencetak apa?', 'What does Optional.of(42) with orElse(0) print?', 'orElse(0) を使う Optional.of(42) は何を出力しますか?'), ft: 'var r = java.util.Optional.___(42);', fa: 'of' },
  },
  kt: {
    19: { f: `val name: String? = null\nprintln(name?.length ?: 0)`, o: `fun main() {\n    val name: String? = null\n    println(name?.length ?: 0)\n}`, a: '0', q: P3('name null dengan ?. dan ?: mencetak apa?', 'What does a null name with ?. and ?: print?', '?. と ?: を使う null の name は何を出力しますか?'), ft: 'println(name?.length ___ 0)', fa: '?:' },
    20: { f: `val r = runCatching { 42 }\nprintln(r.getOrDefault(0))`, o: `fun main() {\n    val r = runCatching { 42 }\n    println(r.getOrDefault(0))\n}`, a: '42', br: ['{ 42 }', '{ 0 }'], q: P3('runCatching berisi 42, getOrDefault(0) mencetak apa?', 'runCatching holding 42, what does getOrDefault(0) print?', '42 を持つ runCatching の getOrDefault(0) は何を出力しますか?'), ft: 'val r = ___(0);', fa: 'runCatching' },
    21: { f: `import kotlinx.coroutines.*\nfun main() = runBlocking {\n    val v = async { 7 }\n    println(v.await())\n}`, o: `import kotlinx.coroutines.*\nfun main() = runBlocking {\n    val v = async { 7 }\n    println(v.await())\n}`, a: '7', q: P3('async yang mengembalikan 7 lalu di-await mencetak apa?', 'An async returning 7 then awaited prints what?', '7 を返す async を await すると何が出力されますか?'), ft: 'val v = async { ___ }', fa: '7' },
  },
  php: {
    19: { f: `try {\n    throw new Exception("gagal");\n} catch (Exception $e) {\n    echo 0;\n}`, o: `<?php\ntry {\n    throw new Exception("gagal");\n} catch (Exception $e) {\n    echo 0;\n}`, a: '0', q: P3('Exception yang ditangkap mencetak apa?', 'What does a caught Exception print?', '捕捉された Exception は何を出力しますか?'), ft: '___ {\n    throw new Exception("gagal");\n} catch (Exception $e) { echo 0; }', fa: 'try' },
    20: { f: `namespace App;\nfunction hello() { return "halo"; }\necho hello();`, o: `<?php\nnamespace App;\nfunction hello() { return "halo"; }\necho hello();`, a: 'halo', q: P3('fungsi hello() dalam namespace App mengembalikan apa?', 'What does hello() inside namespace App return?', 'namespace App の中の hello() の戻り値は?'), ft: '___ App;\nfunction hello() { return "halo"; }', fa: 'namespace' },
    21: { f: `function ok($v) { return $v !== ""; }\necho ok("Alya") ? 1 : 0;`, o: `<?php\nfunction ok($v) { return $v !== ""; }\necho ok("Alya") ? 1 : 0;`, a: '1', q: P3('validasi ok("Alya") menghasilkan apa?', 'What does validation ok("Alya") produce?', '検証 ok("Alya") の結果は?'), ft: 'function ok($v) { return $v ___ ""; }', fa: '!==' },
  },
  swift: {
    19: { f: `let name: String? = nil\nprint(name?.count ?? 0)`, o: `let name: String? = nil\nprint(name?.count ?? 0)`, a: '0', q: P3('name nil dengan ?. dan ?? mencetak apa?', 'What does a nil name with ?. and ?? print?', '?. と ?? を使う nil の name は何を出力しますか?'), ft: 'print(name?.count ___ 0)', fa: '??' },
    20: { f: `enum E: Error { case bad }\nfunc f() throws -> Int { throw E.bad }\ndo {\n    _ = try f()\n} catch {\n    print(0)\n}`, o: `enum E: Error { case bad }\nfunc f() throws -> Int { throw E.bad }\ndo {\n    _ = try f()\n} catch {\n    print(0)\n}`, a: '0', q: P3('error yang dilempar lalu ditangkap mencetak apa?', 'What does a thrown then caught error print?', '投げられて捕捉されたエラーは何を出力しますか?'), ft: 'func f() ___ -> Int { throw E.bad }', fa: 'throws' },
    21: { f: `func f() async -> Int { return 7 }\nlet v = await f()\nprint(v)`, o: `func f() async -> Int { return 7 }\nlet v = await f()\nprint(v)`, a: '7', q: P3('await fungsi async yang mengembalikan 7 mencetak apa?', 'What does awaiting an async function returning 7 print?', '7 を返す async 関数を await すると何が出力されますか?'), ft: 'func f() ___ -> Int { return 7 }', fa: 'async' },
  },
  dart: {
    19: { f: `String? name = null;\nprint(name?.length ?? 0);`, o: `void main() {\n  String? name = null;\n  print(name?.length ?? 0);\n}`, a: '0', q: P3('name null dengan ?. dan ?? mencetak apa?', 'What does a null name with ?. and ?? print?', '?. と ?? を使う null の name は何を出力しますか?'), ft: 'print(name?.length ___ 0);', fa: '??' },
    20: { f: `Future<void> main() async {\n  var v = await Future.value(42);\n  print(v);\n}`, o: `Future<void> main() async {\n  var v = await Future.value(42);\n  print(v);\n}`, a: '42', q: P3('await Future.value(42) bernilai apa?', 'What is await Future.value(42)?', 'await Future.value(42) の値は?'), ft: 'var v = await Future.___(42);', fa: 'value' },
    21: { f: `Future<void> main() async {\n  var total = 0;\n  await for (final n in Stream.fromIterable([1, 2, 3])) {\n    total += n;\n  }\n  print(total);\n}`, o: `Future<void> main() async {\n  var total = 0;\n  await for (final n in Stream.fromIterable([1, 2, 3])) {\n    total += n;\n  }\n  print(total);\n}`, a: '6', br: ['[1, 2, 3]', '[1, 2]'], q: P3('Stream dari [1, 2, 3] dijumlahkan menghasilkan apa?', 'What does summing the stream of [1, 2, 3] give?', '[1, 2, 3] のストリームの合計は?'), ft: 'await for (final n in Stream.___([1, 2, 3])) { total += n; }', fa: 'fromIterable' },
  },
};
function advCore(slot) {
  return (id, s) => {
    const a = ADV[id][slot];
    const wrongVal = /^-?\d+$/.test(a.a) ? '999' : 'salah';
    let bug;
    if (a.br) {
      const lines = a.o.split('\n');
      const idx = lines.findIndex(l => l.includes(a.br[0]));
      if (idx >= 0) lines[idx] = lines[idx].replace(a.br[0], a.br[1]);
      bug = { lines, line: (idx >= 0 ? idx : 0) + 1 };
    } else {
      bug = buggyOut(a.o, a.a, wrongVal);
    }
    const lines = a.o.split('\n');
    const pIdx = lines.findIndex(l => /println|print|echo|cout|WriteLine|System\.out|fmt\.Println/.test(l));
    const writeExpr = /^-?\d+$/.test(a.a) ? a.a : `"${a.a}"`;
    return {
      blocks: [{ t: P3('Contoh pola utama', 'Main pattern example', '基本パターンの例'), code: a.f || a.o },
        { t: P3('Program contohnya', 'Example program', '例のプログラム'), code: a.o }],
      outCode: a.o, outAns: a.a,
      exprQ: a.q, exprAns: a.a, exprWrong: a.a === '0' ? ['1', 'error'] : ['0', '999'],
      fillTpl: a.ft, fillAns: a.fa,
      bugLines: bug.lines.slice(0, 10), bugLine: Math.min(bug.line, 10),
      fixWrong: bug.lines[Math.min(bug.line, 10) - 1] || printE(id, '999'), fixRight: [pIdx >= 0 ? lines[pIdx] : printE(id, writeExpr)],
      writeExpr,
      msOpts: [(a.f || a.o).split('\n')[0], printE(id, writeExpr), wrongVal, a.a], msGood: [0, 1],
    };
  };
}
const core19 = advCore(19), core20 = advCore(20), core21 = advCore(21);
const IMPORT_FRAG = {
  js: `import { add } from './math.js';\nexport const total = add(2, 3);`,
  ts: `import { add } from './math.js';\nexport const total: number = add(2, 3);`,
  py: `import math\nprint(math.sqrt(16))`,
  rs: `mod math;\nuse crate::math::add;\nprintln!("{}", add(2, 3));`,
  cpp: `#include <cmath>\nstd::cout << std::sqrt(16) << "\\n";`,
  cs: `using System;\nConsole.WriteLine(Math.Sqrt(16));`,
  go: `import "math"\nfmt.Println(math.Sqrt(16))`,
  java: `import static java.lang.Math.sqrt;\nSystem.out.println(sqrt(16));`,
  kt: `import kotlin.math.sqrt\nprintln(sqrt(16.0))`,
  php: `require 'helpers.php';\necho helper();`,
  swift: `import Foundation\nprint(sqrt(16.0))`,
  dart: `import 'dart:math';\nprint(sqrt(16));`,
};
function core22(id, s) {
  const fill = {
    js: [`import { add } ___ './math.js';`, 'from'], ts: [`import { add } ___ './math.js';`, 'from'],
    py: [`___ math`, 'import'], rs: [`use crate::math::___;`, 'add'],
    cpp: [`#___ <cmath>`, 'include'], cs: [`using ___;`, 'System'],
    go: [`import "___"`, 'math'], java: [`import static java.lang.Math.___;`, 'sqrt'],
    kt: [`import kotlin.math.___`, 'sqrt'], php: [`require '___';`, 'helpers.php'],
    swift: [`import ___`, 'Foundation'], dart: [`import 'dart:___';`, 'math'],
  }[id];
  return {
    blocks: [{ t: P3('Menghubungkan modul', 'Connecting modules', 'モジュールの接続'), code: IMPORT_FRAG[id] },
      { t: P3('Memakai fungsi dari modul', 'Using a function from a module', 'モジュールの関数を使う'), code: frag(id, [funcAdd(id), printE(id, callAdd(id))]) }],
    outCode: wrapProg(id, [printE(id, callAdd(id))], [funcAdd(id)]), outAns: '5',
    exprQ: [`add(2, 3) dari modul mengembalikan apa?`, `What does add(2, 3) from the module return?`, `モジュールの add(2, 3) の戻り値は?`],
    exprAns: '5', exprWrong: ['6', '23'],
    fillTpl: fill[0], fillAns: fill[1],
    bugLines: [IMPORT_FRAG[id].split('\n')[0], printE(id, 'addd(2, 3)')], bugLine: 2,
    fixWrong: printE(id, id === 'cs' ? 'Addd(2, 3)' : 'addd(2, 3)'), fixRight: [printE(id, callAdd(id))],
    writeExpr: callAdd(id),
    msOpts: [IMPORT_FRAG[id].split('\n')[0], printE(id, callAdd(id)), 'copy function here', 'add(2, 3)'], msGood: [0, 1],
  };
}
const TEST_FRAG = {
  js: `test("add works", () => {\n  console.assert(add(2, 3) === 5);\n});`,
  ts: `test("add works", () => {\n  expect(add(2, 3)).toBe(5);\n});`,
  py: `def test_add():\n    assert add(2, 3) == 5`,
  rs: `#\[test]\nfn it_adds() {\n    assert_eq!(add(2, 3), 5);\n}`,
  cpp: `assert(add(2, 3) == 5);`,
  cs: `Assert.Equal(5, Add(2, 3));`,
  go: `func TestAdd(t *testing.T) {\n    if add(2, 3) != 5 {\n        t.Fatal("salah")\n    }\n}`,
  java: `assert add(2, 3) == 5;`,
  kt: `check(add(2, 3) == 5)`,
  php: `assert(add(2, 3) === 5);`,
  swift: `XCTAssertEqual(add(2, 3), 5)`,
  dart: `expect(add(2, 3), 5);`,
};
function core23(id, s) {
  if (id === 'rs') TEST_FRAG.rs = '#[test]\nfn it_adds() {\n    assert_eq!(add(2, 3), 5);\n}';
  const fill = {
    js: [`console.assert(2 + 2 ___ 4);`, '==='], ts: [`expect(2 + 2).toBe(___);`, '4'],
    py: [`assert 2 + 2 ___ 4`, '=='], rs: [`assert_eq!(2 + 2, ___);`, '4'],
    cpp: [`assert(2 + 2 ___ 4);`, '=='], cs: [`Debug.Assert(2 + 2 ___ 4);`, '=='],
    go: [`fmt.Println(2 + 2 ___ 4)`, '=='], java: [`assert 2 + 2 ___ 4;`, '=='],
    kt: [`check(2 + 2 ___ 4)`, '=='], php: [`assert(2 + 2 ___ 4);`, '=='],
    swift: [`precondition(2 + 2 ___ 4)`, '=='], dart: [`expect(2 + 2, ___);`, '4'],
  }[id];
  const body = [decl(id, 'x', 4, 'int'), ...ifLines(id, `${vr(id, 'x')} + 2 == 6`, [printE(id, '"OK"')], [printE(id, '"FAIL"')])];
  return {
    blocks: [{ t: P3('Test otomatis', 'Automated tests', '自動テスト'), code: TEST_FRAG[id] },
      { t: P3('Memeriksa suatu kondisi', 'Checking a condition', '条件の検査'), code: frag(id, [funcAdd(id), printE(id, callAdd(id))]) }],
    outCode: wrapProg(id, body), outAns: 'OK',
    exprQ: [`2 + 2 == 4 bernilai benar sehingga cabang mana yang tercetak?`, `2 + 2 == 4 is true, so which branch prints?`, `2 + 2 == 4 は正しいので、どの分岐が出力されますか?`],
    exprAns: 'OK', exprWrong: ['FAIL', '4'],
    fillTpl: fill[0], fillAns: fill[1],
    bugLines: ifLines(id, '2 + 2 == 5', [printE(id, '"OK"')], [printE(id, '"FAIL"')]), bugLine: 1,
    fixWrong: '2 + 2 == 5', fixRight: ['2 + 2 == 4'],
    writeExpr: '"OK"',
    msOpts: [TEST_FRAG[id].split('\n')[0], printE(id, '"OK"'), '2 + 2 == 5', 'OK'], msGood: [0, 1],
  };
}
function core24(id, s) {
  const elems = ['belajar', 'latihan', 'ulangi'];
  const coll = 'tasks';
  const lenTpl = printE(id, lenE(id, coll)).replace(/tasks/g, '___').replace(/\$___/g, '$___');
  return {
    blocks: [{ t: P3('Menyimpan daftar tugas', 'Storing a task list', 'タスクリストの保存'), code: frag(id, [collStrDecl(id, coll, elems), printE(id, lenE(id, coll))]) },
      { t: P3('Tugas pertama dan jumlahnya', 'First task and its count', '最初のタスクと個数'), code: frag(id, [collStrDecl(id, coll, elems), printE(id, idxE(id, coll, 0))]) }],
    outCode: wrapProg(id, [collStrDecl(id, coll, elems), printE(id, lenE(id, coll))]), outAns: '3',
    exprQ: [`tasks berisi 3 tugas. Berapa panjang tasks?`, `tasks holds 3 tasks. What is the length of tasks?`, `tasks にはタスクが3つあります。その長さは?`],
    exprAns: '3', exprWrong: ['2', 'belajar'],
    fillTpl: lenTpl, fillAns: 'tasks',
    bugLines: [collStrDecl(id, coll, elems), printE(id, idxE(id, coll, 9))], bugLine: 2,
    fixWrong: printE(id, idxE(id, coll, 9)), fixRight: [printE(id, idxE(id, coll, 0))],
    writeExpr: idxE(id, coll, 0),
    msOpts: [collStrDecl(id, coll, elems), printE(id, lenE(id, coll)), printE(id, idxE(id, coll, 0)), printE(id, idxE(id, coll, 9))], msGood: [0, 1, 2],
  };
}
const CORES = [core1, core2, core3, core4, core5, core6, core7, core8, core9, core10, core11, core12, core13, core14, core15, core16, core17, core18, core19, core20, core21, core22, core23, core24];
// ---------- builder pelajaran ----------
function buggyOut(code, ans, wrong) {
  const lines = String(code).split('\n');
  const isPrint = l => /println|print|echo|cout|WriteLine|System\.out|fmt\.Println/.test(l);
  let idx = lines.findIndex(l => isPrint(l) && l.includes(ans));
  if (idx >= 0) { lines[idx] = lines[idx].replace(ans, wrong); return { lines, line: idx + 1 }; }
  idx = lines.findIndex(l => l.includes(ans));
  if (idx >= 0) { lines[idx] = lines[idx].replace(ans, wrong); return { lines, line: idx + 1 }; }
  idx = lines.findIndex(isPrint);
  if (idx < 0) idx = 0;
  // literal angka pertama pada baris cetak diganti
  if (/\d/.test(lines[idx])) { lines[idx] = lines[idx].replace(/\d+/, '999'); return { lines, line: idx + 1 }; }
  // literal string pertama pada baris cetak diganti isinya
  const sm = lines[idx].match(/"[^"]+"/);
  if (sm) { lines[idx] = lines[idx].replace(sm[0], '"x"'); return { lines, line: idx + 1 }; }
  // baris terakhir sebelum cetak yang memuat angka
  for (let j = idx - 1; j >= 0; j--) {
    if (/\d/.test(lines[j])) { lines[j] = lines[j].replace(/\d+/, '999'); return { lines, line: j + 1 }; }
  }
  lines[idx] = lines[idx] + ' // ' + wrong;
  return { lines, line: idx + 1 };
}
function ansCard(ans) {
  const words = String(ans).trim().split(/\s+/).length;
  if (words <= 3 && !String(ans).includes('\n')) return ans;
  return P3(`Hasilnya ${ans}.`, `The result is ${ans}.`, `結果は ${ans} です。`);
}
function longX(slot, id, langName, term) {
  const def = slot.def, when = slot.when, trap = slot.trap;
  return [
    `${def[0]} ${when[0]} Cara membaca contoh dalam pelajaran ini: lihat data awalnya, ikuti urutan baris dari atas ke bawah, lalu catat nilai setiap variabel sebelum berpindah baris. Di ${langName}, pola ini ditulis antara lain dengan ${term}. ${trap[0]} Jika hasil hitunganmu berbeda dari contoh, jangan mengganti banyak baris sekaligus; kecilkan angkanya, hitung ulang dengan tangan, lalu cocokkan baris mana yang pertama memberi nilai berbeda. Setelah paham, ubah satu nilai pada contoh dan prediksi hasilnya sebelum menjalankan kode, karena memprediksi sebelum menjalankan adalah cara tercepat menemukan salah tafsir.`,
    `${def[1]} ${when[1]} To read the examples in this lesson: look at the starting data, follow the lines from top to bottom, and note each variable value before moving to the next line. In ${langName}, this pattern is written among others with ${term}. ${trap[1]} If your count differs from the example, do not change many lines at once; shrink the numbers, recount by hand, and find the first line giving a different value. Once you understand it, change one value in the example and predict the result before running the code, because predicting before running is the fastest way to spot a misreading.`,
    `${def[2]} ${when[2]} このレッスンの例を読むときは、初期データを見て、行を上から下へ順に追い、次の行へ進む前に各変数の値をメモします。${langName} ではこのパターンは ${term} などで書かれます。${trap[2]} 計算結果が例と違ったら、多くの行を一度に変えず、数を小さくして手で数え直し、最初に違う値が出る行を特定します。理解できたら例の値を1つ変え、コードを実行する前に結果を予測します。実行前に予測することが読み違いを見つける一番速い方法です。`,
  ];
}
function expandExtra(slot, id, langName) {
  return [
    `Baca contohnya dari atas ke bawah: perhatikan nilai awal tiap variabel, lalu ikuti perubahan nilainya di setiap baris. ${slot.trap[0]} Kalau kamu bisa menjelaskan contoh ini tanpa melihat jawabannya, kamu sudah menguasai dasar dari topik ini dan siap melanjutkan ke soal latihan.`,
    `Read the example from top to bottom: watch the starting value of each variable, then follow how it changes line by line. ${slot.trap[1]} If you can explain this example without looking at the answer, you have mastered the basics of this topic and are ready for the practice questions.`,
    `例を上から下へ読みます。各変数の初期値を見て、行ごとにどう変わるか追います。${slot.trap[2]} 答えを見ずにこの例を説明できれば、このトピックの基礎は身についていて、練習問題へ進む準備ができています。`,
  ];
}
function termPairs(id, slotNum) {
  const terms = TERMS[id], out = [], seen = new Set();
  let k = 0, guard = 0;
  while (out.length < 4 && guard++ < 20) {
    const [kw, key] = terms[(slotNum + k) % terms.length]; k++;
    const meaning = MEAN[key];
    const sig = kw + '|' + meaning[1];
    const rsig = JSON.stringify(meaning);
    if (seen.has(sig) || seen.has('R:' + rsig)) continue;
    seen.add(sig); seen.add('R:' + rsig);
    out.push([kw, meaning]);
  }
  return out;
}
function tokenLine(core, id) {
  const cands = [];
  if (typeof core.fillAns === 'string') cands.push(core.fillTpl.replace('___', core.fillAns));
  cands.push(printE(id, id === 'py' ? core.writeExpr.replace(/\btrue\b/g, 'True').replace(/\bfalse\b/g, 'False') : core.writeExpr));
  for (const b of core.blocks) cands.push(...b.code.split('\n'));
  const bal = s => { let d = 0; for (const ch of s) { if ('([{'.includes(ch)) d++; else if (')]}'.includes(ch)) d--; } return d === 0; };
  for (const pass of [true, false]) {
    for (const c of cands) {
      if (!c || /"[^"]*\s[^"]*"/.test(c)) continue;
      if (pass && !bal(c)) continue;
      const toks = c.trim().split(/\s+/).filter(Boolean);
      if (toks.length >= 3 && toks.length <= 8) return toks;
    }
  }
  return printE(id, core.writeExpr).split(' ').filter(Boolean).concat([';', core.writeExpr]).slice(0, 6);
}
function orderLines(core, id) {
  const pools = [];
  for (const b of core.blocks) pools.push(b.code.split('\n').filter(x => x.trim() !== ''));
  pools.push((core.outCode || '').split('\n').filter(x => x.trim() !== ''));
  pools.push([...core.bugLines]);
  const uniq = ls => { const seen = new Set(), o = []; for (const l of ls) { const k = l.trim(); if (!seen.has(k)) { seen.add(k); o.push(l); } } return o; };
  for (const ls0 of pools) { const ls = uniq(ls0); if (ls.length >= 3) return ls.slice(0, Math.min(4, ls.length)); }
  return uniq(pools[pools.length - 1]);
}
function buildExercises(core, slot, id, seed, langName) {
  const normG = s => String(s).replace(/"/g, "'").replace(/\s+/g, ' ').trim().replace(/\s*([()[\]{},;:.=+\-*/%<>!&|?^~])\s*/g, '$1').replace(/;$/, '');
  const outAns = core.outAns;
  const whyOut = P3(`Programnya mencetak ${outAns}, yaitu hasil menjalankan baris-barisnya dengan nilai pada contoh.`, `The program prints ${outAns}, the result of running its lines with the example values.`, `プログラムは ${outAns} を出力します。これは例の値で各行を実行した結果です。`);
  const hintOut = P3('Perhatikan nilai variabel sebelum baris yang mencetak.', 'Watch the variable values before the printing line.', '出力する行の前に変数の値を確認してください。');
  const hintW = P3('Bungkus ekspresinya dengan perintah cetak bahasa ini.', 'Wrap the expression with this language print command.', '式をこの言語の出力コマンドで囲んでください。');
  const mk = {
    c() {
      const opts = [...core.exprWrong];
      const pos = seed % (opts.length + 1);
      opts.splice(pos, 0, core.exprAns);
      return ['c', core.exprQ, opts, pos, P3(`Jawaban yang benar adalah ${core.exprAns}, sesuai nilai pada contoh.`, `The correct answer is ${core.exprAns}, matching the values in the example.`, `例の値に合う正解は ${core.exprAns} です。`)];
    },
    tf() {
      const useTrue = seed % 2 === 0;
      const shown = useTrue ? core.exprAns : (core.exprWrong[0] ?? '999');
      const q = P3(`Hasil pola pada contoh ini adalah ${shown}.`, `The result of the pattern in this example is ${shown}.`, `この例のパターンの結果は ${shown} です。`);
      return ['tf', q, useTrue, P3(`Hasil sebenarnya adalah ${core.exprAns}.`, `The actual result is ${core.exprAns}.`, `実際の結果は ${core.exprAns} です。`)];
    },
    out() { return ['out', P3('Apa yang dicetak kode ini? Ketik persis hasilnya.', 'What does this code print? Type the exact result.', 'このコードは何を出力しますか? 結果をそのまま入力してください。'), core.outCode, core.outAns, whyOut, { hint: hintOut }]; },
    f() {
      const a = core.fillAns;
      const disp = Array.isArray(a) ? (a.any || []).join('/') : a;
      return ['f', P3('Lengkapi bagian kosong pada kode berikut.', 'Complete the blank part in the code below.', '次のコードの空欄を補ってください。'), core.fillTpl, a, P3(`Bagian yang hilang adalah ${disp}.`, `The missing part is ${disp}.`, `欠けている部分は ${disp} です。`)];
    },
    bug() {
      let bl = [...core.bugLines].slice(0, 10);
      const line = Math.min(core.bugLine, bl.length || 1);
      while (bl.length < 3) bl.push(id === 'py' ? '# latihan' : '// latihan');
      return ['bug', P3(`Kode ini seharusnya menghasilkan ${outAns} tetapi hasilnya berbeda. Ketuk baris yang menyebabkan perbedaan itu.`, `This code should produce ${outAns} but produces something else. Tap the line causing the difference.`, `このコードは ${outAns} を出すはずですが異なる結果になります。その原因の行をタップしてください。`), bl.join('\n'), line, P3(`Baris ${line} adalah penyebab hasil yang berbeda.`, `Line ${line} causes the different result.`, `${line} 行目が異なる結果の原因です。`)];
    },
    o() {
      const toks = tokenLine(core, id);
      return ['o', P3('Susun token menjadi satu baris kode yang benar.', 'Arrange the tokens into one correct line of code.', 'トークンを並べて正しいコードの1行にしてください。'), toks, P3(`Urutan tokennya membentuk baris: ${toks.join(' ')}.`, `The token order forms the line: ${toks.join(' ')}.`, `トークンの順序で次の行になります: ${toks.join(' ')}。`)];
    },
    p() {
      const ls = orderLines(core, id);
      if (ls.length < 3) return mk.o();
      return ['p', P3('Susun baris kode dalam urutan yang benar.', 'Put the code lines in the correct order.', 'コードの行を正しい順序に並べてください。'), ls, P3(`Urutan yang benar dimulai dari baris pertama contoh.`, `The correct order starts with the first line of the example.`, `正しい順序は例の最初の行から始まります。`)];
    },
    ms() {
      let opts = [...core.msOpts], good = [...core.msGood];
      // normalisasi: unik, minimal 2 benar, tidak semua benar
      const seen = new Map(), no = [], ng = [];
      opts.forEach((o, i) => { if (!seen.has(o)) { seen.set(o, no.length); no.push(o); if (good.includes(i)) ng.push(no.length - 1); } });
      opts = no; good = ng;
      if (good.length < 2) {
        const extra = printE(id, /^-?\d+$/.test(core.exprAns) ? core.exprAns : `"${core.exprAns}"`);
        if (!opts.includes(extra)) { good.push(opts.length); opts.push(extra); }
      }
      if (good.length >= opts.length) opts.push(printE(id, '999'));
      return ['ms', P3('Pilih semua baris atau pernyataan yang benar tentang contoh pada pelajaran ini.', 'Select all lines or statements that are true about the example in this lesson.', 'このレッスンの例について正しい行や文をすべて選んでください。'), opts, good.sort((x, y) => x - y), P3(`Baris yang benar adalah yang memakai nilai contoh dengan cara yang dijelaskan pada materi.`, `The correct lines use the example values in the way explained in the material.`, `正しい行は、資料で説明されたとおり例の値を正しく使う行です。`)];
    },
    fix() {
      return ['fix', P3('Perbaiki satu baris kode ini, lalu ketik versi yang benar.', 'Fix this one line of code, then type the corrected version.', 'この1行のコードを修正し、正しいバージョンを入力してください。'), core.fixWrong, core.fixRight, P3(`Versi benarnya adalah: ${core.fixRight[0]}.`, `The corrected version is: ${core.fixRight[0]}.`, `正しいバージョンは次のとおりです: ${core.fixRight[0]}。`)];
    },
    m() {
      const pairs = core.matchPairs || termPairs(id, seed);
      return ['m', P3('Pasangkan istilah atau kata kunci dengan artinya.', 'Match each term or keyword with its meaning.', '用語やキーワードを意味と対応させてください。'), pairs, P3(`Setiap istilah berpasangan dengan arti yang tepat pada materi.`, `Each term pairs with its exact meaning from the material.`, `各用語は資料にある正しい意味と対応します。`)];
    },
    w() {
      const wx = id === 'py' ? core.writeExpr.replace(/\btrue\b/g, 'True').replace(/\bfalse\b/g, 'False') : core.writeExpr;
      const line = printE(id, wx);
      const acc = [line];
      if (line.endsWith(';') && normG(line.slice(0, -1)) !== normG(line)) acc.push(line.slice(0, -1));
      return ['w', P3(`Tulis satu baris kode yang mencetak ${wx}.`, `Write one line of code that prints ${wx}.`, `${wx} を出力する1行のコードを書いてください。`), acc, P3(`Baris yang diterima adalah: ${line}.`, `An accepted line is: ${line}.`, `受け付けられる行は次のとおりです: ${line}。`), { hint: hintW }];
    },
  };
  const set = seed % 2 === 0 ? ['c', 'tf', 'out', 'f', 'bug', 'o', 'm', 'w'] : ['out', 'c', 'p', 'ms', 'fix', 'tf', 'w', 'f'];
  return set.map(t => mk[t]());
}
function buildLesson(id, langName, slotNum, seed) {
  const slot = SLOT[slotNum - 1];
  const u = slot.u, i = slot.i;
  const core = CORES[slotNum - 1](id, seed);
  const title = (SLOT_TITLE_OVERRIDE[id] && SLOT_TITLE_OVERRIDE[id][slotNum]) || slot.t;
  const term = TERMS[id][slotNum % TERMS[id].length][0];
  const lvl = u <= 2 ? 1 : u <= 5 ? 2 : 3;
  const cards = [
    [P3(`Apa itu ${title[0]}?`, `What is ${title[1]}?`, `${title[2]} とは何ですか?`), slot.def],
    [P3('Pada contoh pertama di pelajaran ini, apa hasil akhirnya?', 'In the first example of this lesson, what is the final result?', 'このレッスンの最初の例の最終結果は?'), ansCard(core.outAns)],
    [P3(`Kata kunci atau bentuk khas apa yang dipakai ${langName} pada pelajaran ini?`, `Which keyword or form does ${langName} use in this lesson?`, `このレッスンで ${langName} が使うキーワードや形式は?`), term],
    [P3('Kesalahan apa yang paling sering terjadi pada topik ini?', 'What is the most common mistake in this topic?', 'このトピックで最も多い間違いは?'), slot.trap],
    [P3('Kapan topik ini sebaiknya dipakai?', 'When should this topic be used?', 'このトピックはいつ使うべきですか?'), slot.when],
    [core.exprQ, ansCard(core.exprAns)],
  ];
  // Buang blok contoh yang isinya persis sama (beberapa template memakai kode yang sama dua kali).
  let blocks = core.blocks || [];
  if (blocks.length > 1) {
    const seen = new Set();
    blocks = blocks.filter(b => { const k = String(b.code); if (seen.has(k)) return false; seen.add(k); return true; });
  }
  return {
    id: `${id}-u${u}-l${i}`,
    t: title,
    lvl,
    x: longX(slot, id, langName, term),
    c: blocks,
    k: cards,
    src: SRC[id].map(s => [...s]),
    e: buildExercises(core, slot, id, seed, langName),
  };
}
function expandExisting(les, id, langName) {
  if (!les.x || !Array.isArray(les.x) || (les.x[0] || '').length >= 200) return;
  const m = /-u(\d+)-l(\d+)$/.exec(les.id);
  if (!m) return;
  const slot = SLOT[(+m[1] - 1) * 3 + (+m[2] - 1)];
  if (!slot) return;
  const ex = expandExtra(slot, id, langName);
  les.x = les.x.map((s, k) => `${s} ${ex[k]}`);
}

// ---------- main ----------
const ORIGINAL = new Set(('js-u1-l1 js-u1-l2 js-u1-l3 js-u2-l1 js-u2-l2 js-u3-l1 js-u4-l1 js-u5-l1 ts-u1-l1 ts-u1-l2 ts-u2-l1 ts-u6-l1 rs-u1-l1 rs-u4-l1 rs-u5-l1 cpp-u1-l1 cpp-u1-l2 cpp-u4-l1 cpp-u5-l2 cs-u1-l1 cs-u1-l2 cs-u4-l1 cs-u5-l1 go-u1-l1 go-u1-l2 go-u4-l1 go-u5-l2 py-u1-l1 py-u1-l2 py-u1-l3 py-u3-l1 py-u3-l2 py-u4-l1 java-u1-l1 java-u1-l2 java-u4-l1 kt-u1-l1 kt-u1-l2 kt-u4-l1 php-u1-l1 php-u1-l2 php-u4-l1 swift-u1-l1 swift-u1-l2 swift-u4-l1 dart-u1-l1 dart-u1-l2 dart-u4-l1').split(' '));
let counter = 0;
for (const lang of LANGS) {
  // normalisasi: pelajaran lama yang unit-nya tidak cocok dengan id dipindah ke unit yang benar
  {
    const stray = [];
    for (const un of lang.units) {
      const keep = [];
      for (const x of un.ls) {
        const m = /-u(\d+)-l\d+$/.exec(x.id);
        if (m && +m[1] !== parseInt(un.id.slice(1), 10)) stray.push(x); else keep.push(x);
      }
      un.ls = keep;
    }
    for (const x of stray) {
      const un = 'u' + /-u(\d+)-l\d+$/.exec(x.id)[1];
      let tgt = lang.units.find(u => u.id === un);
      if (!tgt) { tgt = { id: un, t: UNIT_T[parseInt(un.slice(1), 10)] || U7_T[lang.id], ls: [] }; lang.units.push(tgt); }
      if (!tgt.ls.some(y => y.id === x.id)) tgt.ls.push(x);
    }
    lang.units = lang.units.filter(u => u.ls.length);
  }
  // perbaikan soal lama yang cacat (audit verify-all): kunci harus berbeda dari baris salah
  {
    const all = lang.units.flatMap(u => u.ls);
    const cpp1 = all.find(x => x.id === 'cpp-u1-l1');
    if (cpp1 && cpp1.e && cpp1.e[7] && cpp1.e[7][0] === 'fix') {
      cpp1.e[7][2] = 'std::cout << Age;';
      cpp1.e[7][3] = ['std::cout << age;'];
      cpp1.e[7][4] = P3('Variabelnya ditulis age dengan huruf kecil. Age dengan huruf besar tidak dikenal compiler, jadi barisnya gagal kompilasi.', 'The variable is lowercase age. Capital Age is unknown to the compiler, so the line fails to compile.', '変数は小文字の age です。大文字の Age はコンパイラに知られていないためコンパイルに失敗します。');
      cpp1.e[7][5] = { hint: P3('Periksa huruf besar-kecil nama variabelnya.', 'Check the case of the variable name.', '変数名の大文字小文字を確認してください。') };
    }
    const ts21 = all.find(x => x.id === 'ts-u2-l1');
    if (ts21 && ts21.e && ts21.e[3] && ts21.e[3][0] === 'p') {
      ts21.e[3][2] = ['function f(v: string | number) {', '  if (typeof v === "string") return v.length;', '  return v + 1;', '}'];
      delete ts21.e[3][5];
    }
  }
  // buang pelajaran hasil generate sebelumnya (bukan 48 pelajaran asli) agar selalu dibangun ulang dari template terbaru
  for (const un of lang.units) un.ls = un.ls.filter(x => ORIGINAL.has(x.id));
  lang.units = lang.units.filter(u => u.ls.length);
  const byId = {};
  for (const un of lang.units || []) for (const x of un.ls) byId[x.id] = x;
  for (let slotNum = 1; slotNum <= 24; slotNum++) {
    const slot = SLOT[slotNum - 1];
    const lid = `${lang.id}-u${slot.u}-l${slot.i}`;
    if (byId[lid]) { expandExisting(byId[lid], lang.id, lang.n); continue; }
    const les = buildLesson(lang.id, lang.n, slotNum, counter++);
    let un = lang.units.find(x => x.id === 'u' + slot.u);
    if (!un) { un = { id: 'u' + slot.u, t: slot.u === 7 ? U7_T[lang.id] : UNIT_T[slot.u], ls: [] }; lang.units.push(un); }
    un.ls.push(les);
  }
  lang.units.sort((a, b) => parseInt(a.id.slice(1)) - parseInt(b.id.slice(1)));
  for (const un of lang.units) un.ls.sort((a, b) => parseInt(a.id.split('-l')[1]) - parseInt(b.id.split('-l')[1]));
}
for (const lang of LANGS) {
  const totalL = lang.units.reduce((a, u) => a + u.ls.length, 0);
  const totalQ = lang.units.reduce((a, u) => a + u.ls.reduce((b, x) => b + (x.e || []).length, 0), 0);
  const totalK = lang.units.reduce((a, u) => a + u.ls.reduce((b, x) => b + (x.k || []).length, 0), 0);
  console.log(lang.id, 'lessons', totalL, 'questions', totalQ, 'cards', totalK);
  lang.g = (GLOSS[lang.id] || []).map(([term, desc, ex]) => ({ t: term, d: desc, x: ex }));
  lang.b = PRIMER[lang.id] || null;
  fs.writeFileSync(path.join(ROOT, `data/${lang.id}.js`), `// ${lang.n}\nLANGS.push(${JSON.stringify(lang)});\n`);
}
// perbarui LANGMETA di core.js
{
  const meta = LANGS.map(l => ({
    id: l.id, n: l.n, m: l.m, d: l.d,
    lc: l.units.reduce((a, u) => a + u.ls.length, 0),
    q: l.units.reduce((a, u) => a + u.ls.reduce((b, x) => b + (x.e || []).length, 0), 0),
    k: l.units.reduce((a, u) => a + u.ls.reduce((b, x) => b + (x.k || []).length, 0), 0),
  }));
  const cp = path.join(ROOT, 'data/core.js');
  let s = fs.readFileSync(cp, 'utf8');
  const next = `const LANGMETA=${JSON.stringify(meta)};`;
  if (/const LANGMETA=\[.*\];/s.test(s)) s = s.replace(/const LANGMETA=\[.*\];/s, next);
  else s += '\n' + next + '\n';
  fs.writeFileSync(cp, s);
  console.log('LANGMETA updated');
}
