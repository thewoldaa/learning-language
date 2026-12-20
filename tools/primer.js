// tools/primer.js — "Dasar banget": anatomi program minimal per bahasa.
// Setiap baris kode contoh dijelaskan artinya (buat apa), plus aturan dasar dan cara menjalankan.
// Bentuk: { prog, lines: [[potongan kode, [id, en, jp]], ...], rules: [[id,en,jp],...], run: [id,en,jp] }

const P = (id, en, jp) => [id, en, jp];

const PRIMER = {
  js: {
    prog: 'console.log("Halo, Alya!");',
    lines: [
      ['console.log', P('Perintah untuk menampilkan nilai ke layar (konsol). Tulis apa yang mau ditampilkan di dalam tanda kurung.', 'The command that prints a value to the screen (the console). Write what you want to show inside the parentheses.', '値を画面（コンソール）に出力する命令です。見せたいものを括弧の中に書きます。')],
      ['"Halo, Alya!"', P('Teks (string) ditulis di antara tanda kutip dua. Tanpa kutip, Alya dianggap nama variabel.', 'Text (a string) is written between double quotes. Without quotes, Alya is read as a variable name.', '文字列はダブルクォートで囲んで書きます。クォートが無いと Alya は変数名とみなされます。')],
      [';', P('Titik koma menutup satu pernyataan. Lupa titik koma = error.', 'The semicolon ends one statement. Forgetting it is an error.', 'セミコロンは1つの文の終わりです。忘れるとエラーになります。')],
      ['let / const', P('Cara membuat variabel: let untuk nilai yang berubah, const untuk nilai tetap.', 'How to make a variable: let for a value that changes, const for a fixed value.', '変数の作り方：変わる値は let、変わらない値は const。')],
    ],
    rules: [
      P('JavaScript dijalankan di browser atau dengan node nama-file.js. Tidak ada langkah kompilasi.', 'JavaScript runs in the browser or with node file-name.js. There is no compile step.', 'JavaScript はブラウザ、または node ファイル名.js で実行します。コンパイルは不要です。'),
      P('Huruf besar-kecil dibedakan: console.log benar, Console.Log salah.', 'Case matters: console.log is right, Console.Log is wrong.', '大文字小文字は区別されます：console.log は正しく、Console.Log は誤りです。'),
      P('Komentar ditulis setelah // dan tidak dijalankan.', 'A comment starts with // and is not run.', 'コメントは // の後に書き、実行されません。'),
    ],
    run: P('Simpan sebagai file .js lalu jalankan: node file.js — atau tempel di console browser (F12).', 'Save as a .js file then run: node file.js — or paste it in the browser console (F12).', '.js ファイルに保存して node file.js で実行します。またはブラウザのコンソール（F12）に貼り付けます。'),
  },
  ts: {
    prog: 'let nama: string = "Alya";\nconsole.log(nama);',
    lines: [
      ['let', P('Kata kunci untuk membuat variabel yang nilainya boleh diganti.', 'The keyword that declares a variable whose value can change.', '値を変えられる変数を宣言するキーワードです。')],
      ['nama', P('Nama variabel — bebas, asal bukan kata kunci bahasa.', 'The variable name — anything you like, as long as it is not a language keyword.', '変数の名前。言語のキーワードでなければ自由です。')],
      [': string', P('Anotasi tipe: variabel ini hanya boleh berisi teks. Ini yang ditambahkan TypeScript.', 'A type annotation: this variable may hold text only. This is what TypeScript adds.', '型注釈：この変数は文字列だけを入れられます。これが TypeScript の追加点です。')],
      ['= "Alya"', P('Nilai awal yang disimpan ke variabel.', 'The starting value stored in the variable.', '変数に入れる最初の値です。')],
      ['console.log(nama)', P('Menampilkan isi variabel nama ke layar.', 'Prints the content of the variable nama to the screen.', '変数 nama の中身を画面に出力します。')],
      [';', P('Titik koma menutup satu pernyataan.', 'The semicolon ends one statement.', 'セミコロンは1つの文の終わりです。')],
    ],
    rules: [
      P('TypeScript harus dikompilasi ke JavaScript dulu: tsc file.ts lalu node file.js (atau npx ts-node file.ts).', 'TypeScript must be compiled to JavaScript first: tsc file.ts then node file.js (or npx ts-node file.ts).', 'TypeScript はまず JavaScript にコンパイルします：tsc file.ts の後 node file.js（または npx ts-node file.ts）。'),
      P('Tipe dicek saat kompilasi, bukan saat berjalan.', 'Types are checked at compile time, not at run time.', '型はコンパイル時にチェックされ、実行時にはチェックされません。'),
      P('Semua JavaScript valid adalah TypeScript valid; tipe boleh ditulis di mana pun.', 'All valid JavaScript is valid TypeScript; types may be written anywhere.', '有効な JavaScript はすべて有効な TypeScript です。型はどこにでも書けます。'),
    ],
    run: P('Kompilasi dulu: tsc file.ts — lalu jalankan hasilnya: node file.js.', 'Compile first: tsc file.ts — then run the result: node file.js.', 'まずコンパイル：tsc file.ts。そのあと結果を実行：node file.js。'),
  },
  rs: {
    prog: 'fn main() {\n    println!("Halo, Alya!");\n}',
    lines: [
      ['fn main()', P('Fungsi utama: program Rust mulai dijalankan dari sini.', 'The main function: the Rust program starts running here.', 'メイン関数：Rust のプログラムはここから実行されます。')],
      ['println!', P('Makro untuk mencetak ke layar. Tanda ! menandakan ini makro, bukan fungsi biasa.', 'The macro that prints to the screen. The ! marks it as a macro, not a normal function.', '画面に出力するマクロです。! は通常の関数ではなくマクロである印です。')],
      ['{}', P('Tempat nilai yang disisipkan ke dalam teks. Contoh: println!("{}", x).', 'A placeholder where a value is inserted. Example: println!("{}", x).', '値が差し込まれる場所です。例：println!("{}", x)。')],
      ['"Halo, Alya!"', P('Teks (string) ditulis di antara tanda kutip dua.', 'Text (a string) is written between double quotes.', '文字列はダブルクォートで囲んで書きます。')],
      ['{ ... }', P('Kurung kurawal membungkus isi fungsi (blok).', 'Curly braces wrap the body of the function (a block).', '波括弧は関数の中身（ブロック）を囲みます。')],
      [';', P('Titik koma menutup satu pernyataan.', 'The semicolon ends one statement.', 'セミコロンは1つの文の終わりです。')],
    ],
    rules: [
      P('Variabel tidak bisa diubah kecuali ditandai mut: let x = 5; lalu let mut y = 1;.', 'A variable cannot change unless marked mut: let x = 5; then let mut y = 1;.', 'mut を付けないと変数は変更できません：let x = 5; のあと let mut y = 1;。'),
      P('Kompilasi dengan rustc file.rs lalu jalankan ./file (Windows: file.exe).', 'Compile with rustc file.rs then run ./file (Windows: file.exe).', 'rustc file.rs でコンパイルし、./file（Windows は file.exe）を実行します。'),
      P('Rust memaksa kamu memikirkan kepemilikan nilai; compiler memberi pesan yang sangat jelas kalau salah.', 'Rust makes you think about value ownership; the compiler gives very clear messages when you get it wrong.', 'Rust は値の所有権を考えさせます。間違えるとコンパイラがとても分かりやすいメッセージを出します。'),
    ],
    run: P('Simpan sebagai main.rs lalu jalankan: rustc main.rs — kemudian ./main.', 'Save as main.rs then run: rustc main.rs — then ./main.', 'main.rs として保存して rustc main.rs、その後 ./main を実行します。'),
  },
  cpp: {
    prog: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 17;\n    cout << "Umur: " << age << endl;\n    return 0;\n}',
    lines: [
      ['#include <iostream>', P('Menyisipkan header iostream: di dalamnya ada cout (tulis ke layar) dan cin (baca ketikan). Tanpa baris ini, cout tidak dikenal compiler.', 'Includes the iostream header: it holds cout (write to the screen) and cin (read typing). Without it the compiler does not know cout.', 'iostream ヘッダを取り込みます。中に cout（画面へ出力）と cin（入力読み取り）があります。この行が無いと cout は分かりません。')],
      ['using namespace std;', P('Membuka ruang nama std, sehingga cukup menulis cout, string, vector tanpa awalan std::. Tanpa baris ini tulis std::cout. Ini pilihan penulisan, bukan keharusan.', 'Opens the std namespace so you can write cout, string, vector without the std:: prefix. Without this line write std::cout. It is a style choice, not a must.', 'std 名前空間を開き、std:: を付けずに cout・string・vector と書けるようにします。この行が無い場合は std::cout と書きます。必須ではありません。')],
      ['int main()', P('Fungsi utama, tempat program mulai. int di depan berarti fungsi ini mengembalikan bilangan bulat: 0 artinya selesai sukses.', 'The main function, where the program starts. The int in front means the function returns an integer: 0 means it finished successfully.', 'メイン関数で、プログラムの開始点です。前の int はこの関数が整数を返すという意味：0 は成功です。')],
      ['int age = 17;', P('int = tipe bilangan bulat (tanpa desimal). Membuat variabel bernama age yang berisi 17. Contoh tipe lain: double (desimal), bool (true/false), string (teks).', 'int = the integer type (no decimals). Makes a variable named age holding 17. Other types: double (decimal), bool (true/false), string (text).', 'int は整数型（小数なし）。age という変数を作り 17 を入れます。他の型：double（小数）、bool（true/false）、string（文字列）。')],
      ['cout << "Umur: " << age << endl;', P('cout menulis ke layar; operator << mengalirkan nilai satu per satu ke cout. endl pindah baris sekaligus membersihkan buffer; "\\n" hanya pindah baris.', 'cout writes to the screen; the << operator streams values one by one into cout. endl moves to a new line and flushes the buffer; "\\n" only moves to a new line.', 'cout は画面に書き込みます。<< 演算子が値を1つずつ cout へ流します。endl は改行してバッファも片付けます。"\\n" は改行だけです。')],
      ['return 0;', P('Mengakhiri fungsi main dan memberi tahu sistem: program selesai tanpa masalah.', 'Ends the main function and tells the system: the program finished without problems.', 'main 関数を終わり、システムに「問題なく終了」と伝えます。')],
      ['{ }  dan ;', P('Kurung kurawal membungkus blok (isi fungsi, isi if). Titik koma menutup setiap pernyataan — lupa ; adalah error paling sering.', 'Curly braces wrap a block (function body, if body). Every statement ends with a semicolon — a missing ; is the most common error.', '波括弧はブロック（関数や if の中身）を囲みます。文はすべてセミコロンで終わります。; の忘れは最も多いエラーです。')],
    ],
    rules: [
      P('Kompilasi dengan g++ file.cpp -o program lalu jalankan ./program (Windows: program.exe).', 'Compile with g++ file.cpp -o program then run ./program (Windows: program.exe).', 'g++ file.cpp -o program でコンパイルし、./program（Windows は program.exe）を実行します。'),
      P('C++ membedakan huruf besar-kecil: Age dan age adalah dua nama berbeda.', 'C++ is case-sensitive: Age and age are two different names.', 'C++ は大文字小文字を区別します：Age と age は別の名前です。'),
      P('Komentar: // untuk satu baris, /* ... */ untuk banyak baris.', 'Comments: // for one line, /* ... */ for many lines.', 'コメント：1行は //、複数行は /* ... */。'),
    ],
    run: P('Simpan sebagai main.cpp lalu jalankan: g++ main.cpp -o main — kemudian ./main (Windows: main.exe).', 'Save as main.cpp then run: g++ main.cpp -o main — then ./main (Windows: main.exe).', 'main.cpp として保存し、g++ main.cpp -o main、その後 ./main（Windows は main.exe）を実行します。'),
  },
  cs: {
    prog: 'using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Halo, Alya!");\n    }\n}',
    lines: [
      ['using System;', P('Membawa ruang nama System supaya bisa memakai Console tanpa menulis System.Console.', 'Brings the System namespace so you can use Console without writing System.Console.', 'System 名前空間を取り込み、System.Console と書かずに Console を使えるようにします。')],
      ['class Program', P('Kelas adalah wadah kode. Nama kelas bebas; file boleh bernama apa saja.', 'A class is a container for code. The class name is up to you; the file name can be anything.', 'クラスはコードの入れ物です。クラス名は自由で、ファイル名も何でも構いません。')],
      ['static void Main()', P('Fungsi utama: program mulai dari sini. static = milik kelas, void = tidak mengembalikan nilai.', 'The main function: the program starts here. static = belongs to the class, void = returns nothing.', 'メイン関数：ここからプログラムが始まります。static はクラスに属する、void は値を返さないという意味です。')],
      ['Console.WriteLine(...)', P('Menulis satu baris ke layar lalu pindah baris.', 'Writes one line to the screen then moves to a new line.', '画面に1行書き込んで改行します。')],
      ['int age = 17;', P('int = bilangan bulat. Jenis lain: double (desimal), string (teks), bool (true/false), var (tipe ditebak).', 'int = integer. Others: double (decimal), string (text), bool (true/false), var (type inferred).', 'int は整数。他に double（小数）、string（文字列）、bool（true/false）、var（型推測）があります。')],
      ['{ } dan ;', P('Kurung kurawal membungkus blok; setiap pernyataan diakhiri titik koma.', 'Curly braces wrap a block; every statement ends with a semicolon.', '波括弧はブロックを囲み、各文はセミコロンで終わります。')],
    ],
    rules: [
      P('Butuh .NET SDK. Buat proyek: dotnet new console — lalu jalankan: dotnet run.', 'Needs the .NET SDK. Create a project: dotnet new console — then run: dotnet run.', '.NET SDK が必要です。dotnet new console でプロジェクトを作り、dotnet run で実行します。'),
      P('C# membedakan huruf besar-kecil: Console.WriteLine (huruf besar semua di awal kata).', 'C# is case-sensitive: Console.WriteLine (capital letters at the start of each word).', 'C# は大文字小文字を区別します：Console.WriteLine（各語の先頭は大文字）。'),
      P('Komentar: // satu baris, /* ... */ banyak baris.', 'Comments: // one line, /* ... */ many lines.', 'コメント：1行は //、複数行は /* ... */。'),
    ],
    run: P('Buat proyek baru dengan dotnet new console, tempel kode di Program.cs, lalu jalankan dotnet run.', 'Make a new project with dotnet new console, paste the code in Program.cs, then run dotnet run.', 'dotnet new console で新しいプロジェクトを作り、Program.cs にコードを貼り、dotnet run で実行します。'),
  },
  go: {
    prog: 'package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Halo, Alya!")\n}',
    lines: [
      ['package main', P('Setiap file Go dimulai dengan nama paket. Paket main adalah program yang bisa dijalankan.', 'Every Go file starts with a package name. Package main is a runnable program.', 'Go のファイルは必ずパッケージ名から始まります。main パッケージは実行できるプログラムです。')],
      ['import "fmt"', P('Mengambil paket fmt: di dalamnya ada Println untuk mencetak.', 'Brings in the fmt package: it holds Println for printing.', 'fmt パッケージを取り込みます。中に Println があります。')],
      ['func main()', P('Fungsi utama: program mulai dijalankan di sini.', 'The main function: the program starts running here.', 'メイン関数：ここからプログラムが実行されます。')],
      ['fmt.Println(...)', P('Mencetak nilai ke layar lalu pindah baris. fmt = nama paket, Println = nama fungsinya.', 'Prints values to the screen then a new line. fmt = package name, Println = function name.', '値を画面に出力して改行します。fmt はパッケージ名、Println は関数名です。')],
      [':=', P('Deklarasi variabel singkat: nama := nilai. Tipenya ditebak dari nilai di kanan.', 'Short variable declaration: name := value. The type is inferred from the right side.', '短い変数宣言：名前 := 値。型は右の値から推測されます。')],
      ['var age int = 17', P('Deklarasi lengkap: var, nama, tipe, nilai. int = bilangan bulat.', 'The full declaration: var, name, type, value. int = integer.', '完全な宣言：var、名前、型、値。int は整数です。')],
    ],
    rules: [
      P('Jalankan dengan: go run file.go — atau kompilasi: go build file.go.', 'Run with: go run file.go — or compile: go build file.go.', 'go run file.go で実行、または go build file.go でコンパイルします。'),
      P('Kurung kurawal wajib di baris yang sama dengan func/if/for (aturan penempatan kurung Go).', 'The opening brace must be on the same line as func/if/for (Go brace rule).', '波括弧は func・if・for と同じ行に書く必要があります（Go の括弧ルール）。'),
      P('Go memakai tab untuk indentasi dan menolak import atau variabel yang tidak dipakai.', 'Go uses tabs for indentation and rejects unused imports or variables.', 'Go はタブでインデントし、使わない import や変数はエラーになります。'),
    ],
    run: P('Simpan sebagai main.go lalu jalankan: go run main.go.', 'Save as main.go then run: go run main.go.', 'main.go として保存して go run main.go で実行します。'),
  },
  py: {
    prog: 'nama = "Alya"\nage = 17\nprint(nama, age)',
    lines: [
      ['nama = "Alya"', P('Assignment: membuat variabel nama lalu mengisinya dengan teks "Alya". Tanpa kata kunci tipe.', 'Assignment: makes a variable nama and fills it with the text "Alya". No type keyword.', '代入：変数 nama を作り、文字列 "Alya" を入れます。型のキーワードは不要です。')],
      ['print(...)', P('Fungsi untuk menampilkan nilai ke layar. Beberapa nilai dipisah koma.', 'The function that prints a value to the screen. Several values are separated by commas.', '値を画面に出力する関数です。複数の値はカンマで区切ります。')],
      ['age = 17', P('Angka tanpa kutip. type(age) menunjukkan tipenya: <class \'int\'>.', 'A number without quotes. type(age) shows its type: <class \'int\'>.', 'クォートの無い数値です。type(age) で型が <class \'int\'> と分かります。')],
      ['# komentar', P('Komentar dimulai dengan # dan tidak dijalankan.', 'A comment starts with # and is not run.', 'コメントは # で始まり、実行されません。')],
      [':  (titik dua)', P('Blok di Python dibuka dengan titik dua lalu baris di bawahnya diindentasi 4 spasi.', 'A block in Python opens with a colon, then the lines below are indented by 4 spaces.', 'Python のブロックはコロンで始まり、次の行を4スペース字下げします。')],
    ],
    rules: [
      P('Indentasi adalah bagian sintaks: satu blok harus sejajar. Salah indentasi = error.', 'Indentation is part of the syntax: a block must line up. Wrong indentation is an error.', 'インデントは構文の一部です。ブロックは揃える必要があり、ずれるとエラーです。'),
      P('Tidak ada titik koma dan tidak ada kurung kurawal.', 'No semicolons and no curly braces.', 'セミコロンも波括弧もありません。'),
      P('Jalankan dengan: python file.py', 'Run with: python file.py', 'python file.py で実行します。'),
    ],
    run: P('Simpan sebagai file .py lalu jalankan: python file.py', 'Save as a .py file then run: python file.py', '.py ファイルに保存して python file.py で実行します。'),
  },
  java: {
    prog: 'public class Main {\n    public static void main(String[] args) {\n        int age = 17;\n        System.out.println("Umur: " + age);\n    }\n}',
    lines: [
      ['public class Main', P('Kelas bernama Main. Nama kelas harus sama dengan nama file: Main.java. public = bisa dipakai dari mana saja.', 'A class named Main. The class name must match the file name: Main.java. public = usable from anywhere.', 'Main というクラス。クラス名はファイル名 Main.java と一致する必要があります。public はどこからでも使えるという意味です。')],
      ['public static void main(String[] args)', P('Fungsi utama: Java selalu mulai dari sini. Tulis persis seperti ini (huruf kecil semua).', 'The main function: Java always starts here. Write it exactly like this (all lowercase).', 'メイン関数：Java は必ずここから始まります。この通りに書きます（すべて小文字）。')],
      ['int age = 17;', P('int = bilangan bulat. Setiap variabel wajib punya tipe: int, double, boolean, String.', 'int = integer. Every variable must have a type: int, double, boolean, String.', 'int は整数。変数には必ず型が必要です：int、double、boolean、String。')],
      ['System.out.println(...)', P('Mencetak satu baris ke layar. System = kelas sistem, out = aliran keluaran, println = cetak + pindah baris.', 'Prints one line to the screen. System = the system class, out = the output stream, println = print + new line.', '画面に1行出力します。System はシステムのクラス、out は出力ストリーム、println は出力と改行です。')],
      ['"Umur: " + age', P('Tanda + menggabungkan teks dengan nilai lain menjadi satu teks.', 'The + sign joins text with another value into one text.', '+ は文字列と他の値を1つの文字列に繋ぎます。')],
      ['{ } dan ;', P('Kurung kurawal membungkus blok; setiap pernyataan diakhiri titik koma.', 'Curly braces wrap a block; every statement ends with a semicolon.', '波括弧はブロックを囲み、各文はセミコロンで終わります。')],
    ],
    rules: [
      P('Kompilasi: javac Main.java — lalu jalankan: java Main (tanpa .java).', 'Compile: javac Main.java — then run: java Main (no .java).', 'コンパイル：javac Main.java、実行：java Main（.java は付けません）。'),
      P('Nama file harus sama persis dengan nama kelas public.', 'The file name must match the public class name exactly.', 'ファイル名は public クラス名と完全に一致する必要があります。'),
      P('Java membedakan huruf besar-kecil: String (bukan string), System (bukan system).', 'Java is case-sensitive: String (not string), System (not system).', 'Java は大文字小文字を区別します：String（string ではない）、System（system ではない）。'),
    ],
    run: P('Simpan sebagai Main.java lalu jalankan: javac Main.java — kemudian java Main.', 'Save as Main.java then run: javac Main.java — then java Main.', 'Main.java として保存し、javac Main.java、その後 java Main を実行します。'),
  },
  kt: {
    prog: 'fun main() {\n    val name = "Alya"\n    var age = 17\n    println("Halo, $name! Umur $age")\n}',
    lines: [
      ['fun main()', P('Fungsi utama: program Kotlin mulai dijalankan di sini. fun = kata kunci untuk fungsi.', 'The main function: the Kotlin program starts here. fun = the keyword for a function.', 'メイン関数：Kotlin のプログラムはここから実行されます。fun は関数のキーワードです。')],
      ['val name = "Alya"', P('val = variabel yang tidak bisa di-assign ulang (seperti const). Tipe ditebak dari nilai.', 'val = a variable that cannot be reassigned (like const). The type is inferred from the value.', 'val は再代入できない変数（const のようなもの）。型は値から推測されます。')],
      ['var age = 17', P('var = variabel yang nilainya boleh berubah.', 'var = a variable whose value can change.', 'var は値を変えられる変数です。')],
      ['println(...)', P('Mencetak nilai ke layar lalu pindah baris.', 'Prints a value to the screen then a new line.', '値を画面に出力して改行します。')],
      ['$name', P('Di dalam tanda kutip, $nama menyisipkan isi variabel ke teks. Untuk ekspresi pakai ${nama + 1}.', 'Inside quotes, $name inserts the value of the variable into the text. For an expression use ${name + 1}.', 'クォートの中で $name は変数の値をテキストに差し込みます。式は ${name + 1} と書きます。')],
    ],
    rules: [
      P('Kompilasi: kotlinc file.kt -include-runtime -d file.jar — lalu java -jar file.jar. Atau pakai playground Kotlin.', 'Compile: kotlinc file.kt -include-runtime -d file.jar — then java -jar file.jar. Or use the Kotlin playground.', 'コンパイル：kotlinc file.kt -include-runtime -d file.jar、その後 java -jar file.jar。または Kotlin プレイグラウンドを使います。'),
      P('Kotlin membedakan val (tetap) dan var (berubah) — pilih val dulu kalau bisa.', 'Kotlin separates val (fixed) and var (changeable) — pick val first when you can.', 'Kotlin は val（固定）と var（変更可）を分けます。できれば val を選びましょう。'),
      P('Titik koma boleh ditulis boleh tidak; baris baru sudah cukup.', 'Semicolons are optional; a new line is enough.', 'セミコロンは書いても書かなくても大丈夫。改行で十分です。'),
    ],
    run: P('Simpan sebagai file .kt lalu kompilasi dengan kotlinc, atau tempel di play.kotlinlang.org.', 'Save as a .kt file then compile with kotlinc, or paste it at play.kotlinlang.org.', '.kt ファイルに保存して kotlinc でコンパイル、または play.kotlinlang.org に貼り付けます。'),
  },
  php: {
    prog: '<?php\n$name = "Alya";\n$age = 17;\necho "Halo, $name! Umur $age";',
    lines: [
      ['<?php', P('Tag pembuka kode PHP. Semua kode PHP ditulis setelah tag ini.', 'The opening tag for PHP code. All PHP code goes after this tag.', 'PHP コードの開始タグです。PHP のコードはこの後に書きます。')],
      ['$name = "Alya";', P('Setiap variabel PHP diawali tanda $. Tanda $ adalah bagian dari nama variabel, bukan operator.', 'Every PHP variable starts with $. The $ is part of the variable name, not an operator.', 'PHP の変数はすべて $ で始まります。$ は変数名の一部で、演算子ではありません。')],
      ['echo ...', P('Perintah untuk menampilkan nilai ke layar. Bisa juga print.', 'The command that prints a value to the screen. print also works.', '値を画面に出力する命令です。print も使えます。')],
      ['"Halo, $name!"', P('Di dalam kutip dua, $name diganti isi variabel. Di kutip satu tidak (ditulis apa adanya).', 'Inside double quotes $name becomes the variable value. In single quotes it does not (printed as-is).', 'ダブルクォートの中では $name が変数の値に置き換わります。シングルクォートではそのまま出ます。')],
      [';', P('Setiap pernyataan diakhiri titik koma.', 'Every statement ends with a semicolon.', '各文はセミコロンで終わります。')],
    ],
    rules: [
      P('Jalankan dengan: php file.php — atau taruh di server web (XAMPP) lalu buka di browser.', 'Run with: php file.php — or put it on a web server (XAMPP) and open it in the browser.', 'php file.php で実行、またはウェブサーバ（XAMPP）に置いてブラウザで開きます。'),
      P('Nama variabel membedakan huruf besar-kecil: $name dan $Name berbeda.', 'Variable names are case-sensitive: $name and $Name differ.', '変数名は大文字小文字を区別します：$name と $Name は別です。'),
      P('Komentar: // atau # untuk satu baris, /* ... */ untuk banyak baris.', 'Comments: // or # for one line, /* ... */ for many lines.', 'コメント：1行は // または #、複数行は /* ... */。'),
    ],
    run: P('Simpan sebagai file .php lalu jalankan: php file.php.', 'Save as a .php file then run: php file.php.', '.php ファイルに保存して php file.php で実行します。'),
  },
  swift: {
    prog: 'let name = "Alya"\nvar age = 17\nprint("Halo, \\(name)! Umur \\(age)")',
    lines: [
      ['let name = "Alya"', P('let = konstanta: nilainya tidak bisa diubah setelah diisi.', 'let = a constant: its value cannot change after it is set.', 'let は定数：一度入れると値を変えられません。')],
      ['var age = 17', P('var = variabel yang nilainya boleh diubah.', 'var = a variable whose value can change.', 'var は値を変えられる変数です。')],
      ['print(...)', P('Mencetak nilai ke layar.', 'Prints a value to the screen.', '値を画面に出力します。')],
      ['\\(name)', P('Di dalam teks, \\(nama) menyisipkan isi variabel. Ini disebut string interpolation.', 'Inside text, \\(name) inserts the value of the variable. This is string interpolation.', 'テキストの中で \\(name) は変数の値を差し込みます。文字列補間と呼ばれます。')],
      ['import Foundation', P('Mengambil pustaka dasar Apple untuk banyak alat bantu (misal sqrt).', 'Brings in Apple basic library for many helpers (e.g. sqrt).', 'Apple の基本ライブラリを取り込みます（sqrt などの道具）。')],
    ],
    rules: [
      P('Kompilasi: swiftc file.swift -o file — lalu ./file. Atau jalankan langsung: swift file.swift.', 'Compile: swiftc file.swift -o file — then ./file. Or run directly: swift file.swift.', 'コンパイル：swiftc file.swift -o file、その後 ./file。直接 swift file.swift でも動きます。'),
      P('Tipe biasanya ditebak dari nilai awal; tulis eksplisit kalau perlu: let age: Int = 17.', 'The type is usually inferred from the value; write it explicitly when needed: let age: Int = 17.', '型は普通、値から推測されます。必要なら明示：let age: Int = 17。'),
      P('Tanda seru (!) membuka Optional yang pasti berisi; tanda tanya (?) untuk yang mungkin kosong (nil).', 'The exclamation mark (!) unwraps an Optional that surely has a value; the question mark (?) for one that may be nil.', '! は値が必ずある Optional を開きます。? は nil かもしれない場合です。'),
    ],
    run: P('Simpan sebagai main.swift lalu jalankan: swift main.swift — atau kompilasi dengan swiftc.', 'Save as main.swift then run: swift main.swift — or compile with swiftc.', 'main.swift として保存して swift main.swift で実行、または swiftc でコンパイルします。'),
  },
  dart: {
    prog: 'void main() {\n  var name = "Alya";\n  final age = 17;\n  print("Halo, $name! Umur $age");\n}',
    lines: [
      ['void main()', P('Fungsi utama: program Dart mulai dijalankan di sini. void = tidak mengembalikan nilai.', 'The main function: the Dart program starts here. void = returns nothing.', 'メイン関数：Dart のプログラムはここから実行されます。void は値を返さないという意味です。')],
      ['var name = "Alya";', P('var = variabel yang tipenya ditebak dari nilai awal, nilainya boleh diubah.', 'var = a variable whose type is inferred from the value, and the value can change.', 'var は値から型を推測する変数で、値を変えられます。')],
      ['final age = 17;', P('final = hanya bisa diisi sekali (setelah itu tetap). const = nilai tetap sejak kompilasi.', 'final = can be set only once (then fixed). const = fixed from compile time.', 'final は一度しか代入できません。const はコンパイル時から値が決まります。')],
      ['print(...)', P('Mencetak nilai ke layar.', 'Prints a value to the screen.', '値を画面に出力します。')],
      ['$name', P('Di dalam tanda kutip, $name menyisipkan isi variabel; ${nama + 1} untuk ekspresi.', 'Inside quotes, $name inserts the value of the variable; ${name + 1} for an expression.', 'クォートの中で $name は変数の値を差し込みます。式は ${name + 1}。')],
      [';', P('Setiap pernyataan diakhiri titik koma.', 'Every statement ends with a semicolon.', '各文はセミコロンで終わります。')],
    ],
    rules: [
      P('Jalankan: dart file.dart — atau dart run file.dart.', 'Run: dart file.dart — or dart run file.dart.', 'dart file.dart、または dart run file.dart で実行します。'),
      P('Dart membedakan int (bulat), double (desimal), String (teks), bool (true/false).', 'Dart separates int (whole), double (decimal), String (text), bool (true/false).', 'Dart は int（整数）、double（小数）、String（文字列）、bool（true/false）を分けます。'),
      P('Komentar: // satu baris, /* ... */ banyak baris.', 'Comments: // one line, /* ... */ many lines.', 'コメント：1行は //、複数行は /* ... */。'),
    ],
    run: P('Simpan sebagai main.dart lalu jalankan: dart main.dart.', 'Save as main.dart then run: dart main.dart.', 'main.dart として保存して dart main.dart で実行します。'),
  },
};

module.exports = PRIMER;
