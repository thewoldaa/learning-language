// C# — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'cs',
  n: 'C#',
  m: 'C#',
  d: [
    'Bahasa .NET untuk desktop, web, dan game Unity.',
    'The .NET language for desktop, web, and Unity games.',
    'デスクトップ、Web、Unity ゲーム向けの .NET 言語。'
  ],
  doc: [
    [
      'C# Docs',
      'https://learn.microsoft.com/dotnet/csharp/'
    ],
    [
      'C# Types',
      'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/'
    ]
  ],
  units: [
    {
      id: 'u1',
      t: [
        'Dasar',
        'Basics',
        '基礎'
      ],
      ls: [
        {
          id: 'cs-u1-l1',
          t: [
            'Variabel dan tipe',
            'Variables and types',
            '変数と型'
          ],
          lvl: 1,
          x: [
            'C# bertipe statis dan mendukung var. Pernyataan diakhiri titik koma.',
            'C# is statically typed and supports var. Statements end with a semicolon.',
            'C# は静的型付けで var が使えます。文はセミコロンで終わります。'
          ],
          c: 'int age = 17;\nstring name = "Alya";\nvar score = 9.5; // double',
          k: [
            [
              [
                'Fungsi var?',
                'What does var do?',
                'var の役割は?'
              ],
              [
                'Compiler menyimpulkan tipe, tetap statis.',
                'The compiler infers the type; it stays static.',
                'コンパイラが型を推論します。型は静的のままです。'
              ]
            ],
            [
              [
                'Tipe teks?',
                'The text type?',
                '文字列の型は?'
              ],
              'string'
            ],
            [
              [
                'Tipe desimal bawaan?',
                'Default decimal type?',
                '小数の標準の型は?'
              ],
              'double'
            ],
            [
              [
                'Hasil age + 1 untuk int age = 17?',
                'What is age + 1 for int age = 17?',
                'int age = 17 のとき age + 1 は?'
              ],
              '18'
            ],
            [
              [
                'Kata kunci string untuk teks di C#?',
                'Keyword for text in C#?',
                'C# で文字列のキーワードは?'
              ],
              'string'
            ],
            [
              [
                'Kesalahan umum: string ke int langsung',
                'Common mistake: string straight into int',
                '文字列をそのまま int に入れる間違い'
              ],
              [
                'int age = "17"; gagal kompilasi. Ubah dengan konversi seperti int.Parse("17").',
                'int age = "17"; fails to compile. Convert with int.Parse("17").',
                'int age = "17"; はコンパイルに失敗します。int.Parse("17") のように変換します。'
              ]
            ]
          ],
          src: [
            [
              'C# Docs',
              'https://learn.microsoft.com/dotnet/csharp/'
            ],
            [
              'C# fundamentals: Types',
              'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/'
            ],
            [
              'C# language reference',
              'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa tipe dari var x = 5;?',
                'What is the type of var x = 5;?',
                'var x = 5; の型は?'
              ],
              [
                'int',
                'string',
                'double'
              ],
              0,
              [
                'Literal 5 adalah int.',
                'The literal 5 is an int.',
                'リテラル 5 は int です。'
              ]
            ],
            [
              'o',
              [
                'Susun deklarasi name bertipe string.',
                'Build the declaration of name as string.',
                'string 型の name の宣言を作ってください。'
              ],
              [
                'string',
                'name',
                '=',
                '"Alya"',
                ';'
              ],
              [
                'Tipe, nama, nilai.',
                'Type, name, value.',
                '型、名前、値。'
              ]
            ],
            [
              'f',
              [
                'Tipe bilangan bulat.',
                'The integer type.',
                '整数の型。'
              ],
              '___ age = 17;',
              'int',
              [
                'int untuk bilangan bulat.',
                'int is for whole numbers.',
                'int は整数用です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: var membuat variabel tanpa tipe sama sekali.',
                'True or false: var creates a variable with no type at all.',
                '正誤: var は型のない変数を作る。'
              ],
              false,
              [
                'var tetap bertipe; tipenya disimpulkan dari nilai awal agar tidak berubah.',
                'var is still typed; its type is inferred from the initial value so it never changes.',
                'var にも型はあり、初期値から推測されて途中で変わることはありません。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'int age = 17;\nConsole.WriteLine(age + 1);',
              '18',
              [
                'age + 1 adalah 18 dan dicetak.',
                'age + 1 is 18 and is printed.',
                'age + 1 は18で、出力されます。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang tipe C#? Pilih semua.',
                'Which statements about C# types are true? Select all.',
                'C# の型について正しい文をすべて選んでください。'
              ],
              [
                [
                  'int untuk bilangan bulat.',
                  'int is for integers.',
                  'int は整数用です。'
                ],
                [
                  'var menyimpulkan tipe dari nilai awal.',
                  'var infers the type from the initial value.',
                  'var は初期値から型を推測します。'
                ],
                [
                  'Pernyataan selalu diakhiri koma.',
                  'Statements always end with a comma.',
                  '文は常にカンマで終わります。'
                ],
                [
                  'string menyimpan teks.',
                  'string stores text.',
                  'string は文字列を保持します。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'Pernyataan C# diakhiri titik koma, bukan koma.',
                'C# statements end with a semicolon, not a comma.',
                'C# の文はカンマではなくセミコロンで終わります。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan tipe dengan contoh nilainya.',
                'Match each type with an example value.',
                '各型を値の例と組み合わせてください。'
              ],
              [
                [
                  'int',
                  '17'
                ],
                [
                  'string',
                  '"Alya"'
                ],
                [
                  'var',
                  [
                    'tipe dari nilai awal, misalnya double 9.5',
                    'type from the initial value, e.g. double 9.5',
                    '初期値の型、例は double 9.5'
                  ]
                ],
                [
                  'bool',
                  'true'
                ]
              ],
              [
                'int angka bulat, string teks, var mengikuti nilai awal, bool true/false.',
                'int is a whole number, string is text, var follows the initial value, bool is true/false.',
                'int は整数、string は文字列、var は初期値に従い、bool は true/false です。'
              ]
            ],
            [
              'fix',
              [
                'Perbaiki baris ini agar age menjadi angka 17.',
                'Fix this line so age becomes the number 17.',
                'age が数値17になるよう修正してください。'
              ],
              'int age = "17";',
              [
                'int age = 17;'
              ],
              [
                'Tipe int menuntut nilai angka tanpa tanda kutip.',
                'The int type requires a numeric value without quotes.',
                'int 型にはクォートのない数値が必要です。'
              ],
              {
                hint: [
                  'Hapus tanda kutip di sekitar 17.',
                  'Remove the quotes around 17.',
                  '17 のクォートを外します。'
                ]
              }
            ]
          ]
        },
        {
          id: 'cs-u1-l2',
          lvl: 1,
          t: [
            'Operator dan konversi tipe',
            'Operators and type conversion',
            '演算子と型変換'
          ],
          x: [
            'Operator aritmatika int menghasilkan int, jadi pembagian 7 / 2 bernilai 3. Konversi implisit aman dari int ke double, sedangkan sebaliknya butuh cast atau metode Parse. Jebakan umum: atribusi string "42" ke int gagal kompilasi karena string bukan int.',
            'Integer arithmetic yields int, so 7 / 2 equals 3. Implicit conversion from int to double is safe, while the reverse needs a cast or a Parse method. A common trap: assigning the string "42" to an int fails compilation because a string is not an int.',
            '整数の演算は int を返し、7 / 2 は3になります。int から double への暗黙変換は安全ですが、逆方向にはキャストや Parse メソッドが必要です。文字列 "42" を int に代入するとコンパイルに失敗する点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Pembagian dan konversi',
                'Division and conversion',
                '除算と変換'
              ],
              code: 'int a = 7;\n' +
                'double b = a;\n' +
                'Console.WriteLine(a / 2);      // 3\n' +
                'Console.WriteLine(b / 2);      // 3.5\n' +
                'Console.WriteLine(int.Parse("42") + 8); // 50'
            }
          ],
          k: [
            [
              [
                'Hasil 7 / 2 untuk int?',
                'What is 7 / 2 for ints?',
                'int の 7 / 2 の結果は?'
              ],
              '3'
            ],
            [
              [
                'Hasil 7.0 / 2?',
                'What is 7.0 / 2?',
                '7.0 / 2 の結果は?'
              ],
              '3.5'
            ],
            [
              [
                'Fungsi int.Parse("42")?',
                'What does int.Parse("42") do?',
                'int.Parse("42") の役割は?'
              ],
              [
                'Mengubah teks angka menjadi int 42.',
                'Converts numeric text to the int 42.',
                '数値文字列を int の42に変換します。'
              ]
            ],
            [
              [
                'Konversi implisit aman contohnya?',
                'Example of safe implicit conversion?',
                '安全な暗黙変換の例は?'
              ],
              [
                'int ke double.',
                'int to double.',
                'int から double への変換です。'
              ]
            ],
            [
              [
                'Hasil int.Parse("42") + 8?',
                'What is int.Parse("42") + 8?',
                'int.Parse("42") + 8 の結果は?'
              ],
              '50'
            ],
            [
              [
                'Kesalahan umum: bagi int mengira desimal',
                'Common mistake: expecting decimal from int division',
                '整数除算で小数を期待する間違い'
              ],
              [
                '7 / 2 untuk int menghasilkan 3, bukan 3.5. Jadikan satu operan double lebih dulu.',
                '7 / 2 for ints gives 3, not 3.5. Make one operand double first.',
                'int の 7 / 2 は3.5ではなく3です。先に片方を double にします。'
              ]
            ]
          ],
          src: [
            [
              'C# operators',
              'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/'
            ],
            [
              'C# numeric conversions',
              'https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/numeric-conversions'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa nilai 7 / 2 bila keduanya int?',
                'What is 7 / 2 when both are int?',
                '両方 int のとき 7 / 2 は?'
              ],
              [
                '3.5',
                '3',
                '4'
              ],
              1,
              [
                'Pembagian int membuang pecahan sehingga hasilnya 3.',
                'Integer division discards the fraction, giving 3.',
                '整数除算は端数を切り捨てるため3になります。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: int bisa disimpan ke double tanpa cast.',
                'True or false: an int can be stored into a double without a cast.',
                '正誤: int はキャストなしで double に入れられる。'
              ],
              true,
              [
                'Konversi int ke double aman dan terjadi otomatis.',
                'int to double conversion is safe and happens automatically.',
                'int から double への変換は安全で自動的に行われます。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'Console.WriteLine(int.Parse("42") + 8);',
              '50',
              [
                'int.Parse mengubah "42" menjadi 42, lalu + 8 menghasilkan 50.',
                'int.Parse turns "42" into 42, then + 8 gives 50.',
                'int.Parse が "42" を42に変え、+ 8 で50になります。'
              ]
            ],
            [
              'o',
              [
                'Susun baris yang mengubah teks "17" menjadi int bernama age.',
                'Build the line converting the text "17" to an int named age.',
                '文字列 "17" を int の age に変換する行を作ってください。'
              ],
              [
                'int',
                'age =',
                'int.Parse("17");'
              ],
              [
                'int.Parse menerima teks lalu mengembalikan int.',
                'int.Parse takes text and returns an int.',
                'int.Parse は文字列を受け取り int を返します。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar pembagian menghasilkan 3.5.',
                'Complete it so the division yields 3.5.',
                '除算結果が3.5になるよう補ってください。'
              ],
              'Console.WriteLine(7.0 ___ 2);',
              '/',
              [
                'Operator / pada double hitung menghasilkan desimal.',
                'The / operator on doubles computes a decimal result.',
                'double 同士の / は小数の結果を計算します。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan ekspresi dengan hasilnya.',
                'Match each expression with its result.',
                '各式を結果と組み合わせてください。'
              ],
              [
                [
                  '7 / 2',
                  '3'
                ],
                [
                  '7.0 / 2',
                  '3.5'
                ],
                [
                  'int.Parse("42") + 8',
                  '50'
                ]
              ],
              [
                'Pembagian int membuang pecahan; satu operan double mengubah hasilnya.',
                'Integer division discards fractions; one double operand changes the result.',
                '整数除算は端数を捨て、double が1つあると結果が変わります。'
              ]
            ],
            [
              'bug',
              [
                'Baris ini gagal kompilasi karena string dimasukkan ke int. Ketuk barisnya.',
                'This line fails to compile because a string goes into an int. Tap the line.',
                '文字列を int に入れようとして失敗します。その行をタップしてください。'
              ],
              'using System;\nint age = "17";\nConsole.WriteLine(age);',
              2,
              [
                'Tipe int menuntut angka. Pakai int.Parse("17") untuk konversi.',
                'The int type requires a number. Use int.Parse("17") to convert.',
                'int 型には数値が必要です。変換には int.Parse("17") を使います。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak 7 dibagi 2 sebagai double.',
                'Write one line printing 7 divided by 2 as a double.',
                '7 を 2 で割った double 結果を出力する1行を書いてください。'
              ],
              [
                'Console.WriteLine(7.0 / 2);',
                'Console.WriteLine(7 / 2.0);',
                'Console.WriteLine((double)7 / 2);'
              ],
              [
                'Satu operan double membuat pembagian menghasilkan desimal 3.5.',
                'One double operand makes the division produce 3.5.',
                'double のオペランドが1つあると除算は3.5になります。'
              ],
              {
                hint: [
                  'Tulis 7.0 atau cast (double).',
                  'Write 7.0 or a (double) cast.',
                  '7.0 と書くか (double) キャストを使います。'
                ]
              }
            ]
          ]
        }
      ]
    },
    {
      id: 'u4',
      t: [
        'Fungsi',
        'Functions',
        '関数'
      ],
      ls: [
        {
          id: 'cs-u4-l1',
          t: [
            'Method',
            'Methods',
            'メソッド'
          ],
          lvl: 1,
          x: [
            'Fungsi di C# disebut method dan berada di dalam class.',
            'Functions in C# are called methods and live inside a class.',
            'C# の関数はメソッドと呼ばれ、クラスの中に置きます。'
          ],
          c: 'static int Add(int a, int b)\n{\n    return a + b;\n}',
          k: [
            [
              [
                'Apa itu method?',
                'What is a method?',
                'メソッドとは?'
              ],
              [
                'Fungsi di dalam class atau struct.',
                'A function inside a class or struct.',
                'クラスや構造体の中の関数。'
              ]
            ],
            [
              [
                'Arti static?',
                'What does static mean?',
                'static の意味は?'
              ],
              [
                'Milik class, dipanggil tanpa objek.',
                'Belongs to the class, called without an object.',
                'クラスに属し、オブジェクトなしで呼べます。'
              ]
            ],
            [
              [
                'Method tanpa kembalian?',
                'A method with no return value?',
                '戻り値のないメソッドは?'
              ],
              'void'
            ],
            [
              [
                'Hasil Add(2, 3) pada materi?',
                'What is Add(2, 3) in the lesson?',
                '例の Add(2, 3) は?'
              ],
              '5'
            ],
            [
              [
                'Kemana nilai dikirim oleh return?',
                'Where does return send a value?',
                'return はどこへ値を送る?'
              ],
              [
                'Ke pemanggil method, yaitu tempat method itu dipakai.',
                'To the method caller, where the method is used.',
                'メソッドの呼び出し元、つまり使った場所へ送ります。'
              ]
            ],
            [
              [
                'Kesalahan umum: lupa return pada method int',
                'Common mistake: missing return in an int method',
                'int メソッドの return 忘れ'
              ],
              [
                'Method bertipe int tanpa return tidak mengembalikan apa pun dan gagal kompilasi.',
                'An int method without return gives back nothing and fails compilation.',
                'return のない int メソッドは何も返さずコンパイルに失敗します。'
              ]
            ]
          ],
          src: [
            [
              'C# Docs',
              'https://learn.microsoft.com/dotnet/csharp/'
            ],
            [
              'C# Methods',
              'https://learn.microsoft.com/en-us/dotnet/csharp/methods'
            ],
            [
              'C# fundamentals',
              'https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Method mana yang tidak mengembalikan nilai?',
                'Which method returns no value?',
                '値を返さないメソッドはどれ?'
              ],
              [
                'static void Hello()',
                'static int Hello()',
                'static string Hello()'
              ],
              0,
              [
                'void berarti tanpa nilai kembalian.',
                'void means no return value.',
                'void は戻り値なしを意味します。'
              ]
            ],
            [
              'o',
              [
                'Susun method Mul dengan expression body.',
                'Build method Mul with an expression body.',
                '式形式のメソッド Mul を作ってください。'
              ],
              [
                'static',
                'int',
                'Mul',
                '(int a, int b)',
                '=>',
                'a * b',
                ';'
              ],
              [
                'Panah => menggantikan blok return.',
                'The arrow => replaces the return block.',
                '=> が return ブロックの代わりになります。'
              ]
            ],
            [
              'f',
              [
                'Tipe tanpa kembalian.',
                'The no-return type.',
                '戻り値なしの型。'
              ],
              'static ___ Hello() { Console.WriteLine("Hi"); }',
              'void',
              [
                'void untuk method tanpa hasil.',
                'void is for methods with no result.',
                'void は結果を返さないメソッド用です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: method static dapat dipanggil langsung dari Main dalam class yang sama.',
                'True or false: a static method can be called directly from Main in the same class.',
                '正誤: static メソッドは同じクラス内の Main から直接呼べる。'
              ],
              true,
              [
                'static membuat method milik class, bukan milik objek tertentu.',
                'static makes the method belong to the class, not to a particular object.',
                'static はメソッドを特定オブジェクトではなくクラスに属させます。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'static int Add(int a, int b)\n{\n    return a + b;\n}\nConsole.WriteLine(Add(2, 3));',
              '5',
              [
                'Add(2, 3) menghitung 2 + 3 = 5.',
                'Add(2, 3) computes 2 + 3 = 5.',
                'Add(2, 3) は 2 + 3 = 5 です。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang method C#? Pilih semua.',
                'Which statements about C# methods are true? Select all.',
                'C# のメソッドについて正しい文をすべて選んでください。'
              ],
              [
                [
                  'Tipe kembalian ditulis sebelum nama method.',
                  'The return type precedes the method name.',
                  '戻り値の型はメソッド名の前に書きます。'
                ],
                [
                  'Parameter wajib bertipe.',
                  'Parameters must have types.',
                  '仮引数には型が必須です。'
                ],
                [
                  'Method tanpa kata kunci sama sekali tidak bisa.',
                  'A method with no keyword at all is impossible.',
                  'キーワードなしのメソッドは作れません。'
                ],
                [
                  'return mengirim nilai ke pemanggil.',
                  'return sends a value to the caller.',
                  'return は呼び出し元に値を送ります。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'Fungsi di C# adalah method dalam class; kata kuncinya memang diperlukan.',
                'Functions in C# are methods inside a class; the keyword is required.',
                'C# の関数はクラス内のメソッドであり、キーワードが必要です。'
              ]
            ],
            [
              'p',
              [
                'Susun method Add lengkap dengan kurung kurawalnya.',
                'Put together the Add method with its braces.',
                '波括弧も含めて method Add を組み立ててください。'
              ],
              [
                'static int Add(int a, int b)',
                '{',
                '    return a + b;',
                '}'
              ],
              [
                'Urutan: static, tipe kembalian, nama, parameter, badan.',
                'Order: static, return type, name, parameters, body.',
                '順序は static、戻り値の型、名前、引数、本体です。'
              ]
            ],
            [
              'bug',
              [
                'Method ini gagal kompilasi karena satu baris kurang titik koma. Ketuk barisnya.',
                'This method fails to compile because one line lacks a semicolon. Tap the line.',
                'セミコロン不足で失敗します。その行をタップしてください。'
              ],
              'static int Add(int a, int b)\n{\n    return a + b\n}',
              3,
              [
                'Pernyataan return harus diakhiri titik koma.',
                'The return statement must end with a semicolon.',
                'return 文はセミコロンで終わらなければなりません。'
              ],
              {
                hint: [
                  'Periksa akhir baris return.',
                  'Check the end of the return line.',
                  'return の行末を確認します。'
                ]
              }
            ]
          ]
        }
      ]
    },
    {
      id: 'u5',
      t: [
        'Koleksi data dan string',
        'Data collections and strings',
        'データコレクションと文字列'
      ],
      ls: [
        {
          id: 'cs-u5-l1',
          lvl: 2,
          t: [
            'List<T>: daftar dinamis',
            'List<T>: dynamic lists',
            'List<T>: 動的リスト'
          ],
          x: [
            'List<T> menyimpan daftar bertipe sama yang ukurannya bisa berubah dengan Add. Count memberi jumlah elemen dan indeks dimulai dari 0. Jebakan umum: List adalah class referensi, jadi List<int> scores = new List<int>() membuat objek baru yang harus diisi dengan Add.',
            'A List<T> stores a same-typed list whose size changes with Add. Count gives the element count and indices start at 0. A common trap: List is a reference class, so List<int> scores = new List<int>() creates a new object you fill with Add.',
            'List<T> は同じ型の一覧を保持し、Add で大きさを変えられます。Count は要素数を返し、インデックスは0から始まります。List は参照型クラスなので、new List<int>() で新しいオブジェクトを作り Add で埋める点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Dasar List<T>',
                'List<T> basics',
                'List<T> の基本'
              ],
              code: 'using System.Collections.Generic;\n' +
                'List<int> scores = new();\n' +
                'scores.Add(10);\n' +
                'scores.Add(20);\n' +
                'Console.WriteLine(scores.Count + " " + scores[0]);'
            }
          ],
          k: [
            [
              [
                'Cara membuat List<int> kosong?',
                'How do you create an empty List<int>?',
                '空の List<int> の作り方は?'
              ],
              'new List<int>()'
            ],
            [
              [
                'Metode menambah elemen List?',
                'Method that appends to a List?',
                'List に要素を追加するメソッドは?'
              ],
              'Add'
            ],
            [
              [
                'Properti jumlah elemen List?',
                'Property giving the element count?',
                'List の要素数プロパティは?'
              ],
              'Count'
            ],
            [
              [
                'Hasil scores.Count sesudah dua Add?',
                'scores.Count after two Adds?',
                'Add を2回した後の scores.Count は?'
              ],
              '2'
            ],
            [
              [
                'Hasil scores[1] setelah Add 10 lalu 20?',
                'scores[1] after Add(10) then Add(20)?',
                'Add(10)、Add(20) の後の scores[1] は?'
              ],
              '20'
            ],
            [
              [
                'Kesalahan umum: memakai List[int]',
                'Common mistake: writing List[int]',
                'List[int] と書く間違い'
              ],
              [
                'Generik memakai kurung sudut List<int>, bukan kurung siku.',
                'Generics use angle brackets List<int>, not square brackets.',
                'ジェネリクスは角括弧ではなく山括弧 List<int> を使います。'
              ]
            ]
          ],
          src: [
            [
              'List<T> docs',
              'https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1?view=net-8.0'
            ],
            [
              'C# collections',
              'https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Deklarasi mana yang benar untuk List int kosong?',
                'Which is a correct empty List<int> declaration?',
                '空の List<int> の正しい宣言はどれ?'
              ],
              [
                'List<int> scores = new();',
                'List[int] scores;',
                'int scores = List;'
              ],
              0,
              [
                'List<int> dengan new() membuat daftar kosong bertipe int.',
                'List<int> with new() creates an empty int list.',
                'List<int> と new() で空の int リストが作られます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: Count pada List kosong bernilai 0.',
                'True or false: Count on an empty List is 0.',
                '正誤: 空の List の Count は0である。'
              ],
              true,
              [
                'Belum ada elemen berarti Count 0.',
                'No elements yet means Count 0.',
                '要素が無ければ Count は0です。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'List<int> scores = new();\nscores.Add(7);\nConsole.WriteLine(scores[0]);',
              '7',
              [
                'Elemen pertama bernilai 7.',
                'The first element is 7.',
                '最初の要素は7です。'
              ]
            ],
            [
              'w',
              [
                'Susun baris yang menambah 5 ke List scores.',
                'Build the line appending 5 to the List scores.',
                'List scores に 5 を追加する行を作ってください。'
              ],
              [
                'scores.Add (5);'
              ],
              [
                'Add dipanggil pada List dengan nilai sebagai argumen.',
                'Add is called on the List with the value as its argument.',
                'Add は値を引数にして List に対して呼び出します。'
              ],
              {
                distract: [
                  'scores.Push(5);'
                ]
              }
            ],
            [
              'w',
              [
                'Susun kode membuat List lalu menambah satu nilai.',
                'Put together code creating a List then adding one value.',
                'List を作って値を1つ追加するコードを組み立ててください。'
              ],
              [
                'List<int> scores = new(); scores.Add(10);'
              ],
              [
                'Deklarasi membuat objek kosong, Add mengisinya.',
                'The declaration creates the empty object; Add fills it.',
                '宣言で空のオブジェクトを作り、Add で埋めます。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar tercetak jumlah elemen scores.',
                'Complete it so the element count of scores is printed.',
                'scores の要素数が表示されるよう補ってください。'
              ],
              'Console.WriteLine(scores.___);',
              'Count',
              [
                'Properti Count mengembalikan jumlah elemen List.',
                'The Count property returns the number of List elements.',
                'Count プロパティは List の要素数を返します。'
              ]
            ],
            [
              'bug',
              [
                'Baris ini gagal kompilasi karena sintaks generik salah. Ketuk barisnya.',
                'This line fails to compile because the generic syntax is wrong. Tap the line.',
                'ジェネリクス構文が間違いで失敗します。その行をタップしてください。'
              ],
              'using System.Collections.Generic;\nList[int] scores = new();\nscores.Add(10);',
              2,
              [
                'Generik memakai kurung sudut: List<int>.',
                'Generics use angle brackets: List<int>.',
                'ジェネリクスは山括弧を使います: List<int> です。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang menambah nilai 99 ke List scores.',
                'Write one line appending 99 to the List scores.',
                'List scores に 99 を追加する1行を書いてください。'
              ],
              [
                'scores.Add(99);'
              ],
              [
                'Metode Add menambahkan nilai di akhir List.',
                'The Add method appends a value at the end of the List.',
                'Add メソッドは List の最後に値を追加します。'
              ],
              {
                hint: [
                  'Panggil Add pada scores.',
                  'Call Add on scores.',
                  'scores で Add を呼びます。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
