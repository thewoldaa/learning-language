// Go — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'go',
  n: 'Go',
  m: 'Go',
  d: [
    'Sederhana, cepat dikompilasi, kuat untuk server.',
    'Simple, fast to compile, strong for servers.',
    'シンプルでコンパイルが速く、サーバーに強い。'
  ],
  doc: [
    [
      'A Tour of Go',
      'https://go.dev/tour/'
    ],
    [
      'Go Docs',
      'https://go.dev/doc/'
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
          id: 'go-u1-l1',
          t: [
            'Variabel',
            'Variables',
            '変数'
          ],
          lvl: 1,
          x: [
            'Tanda := mendeklarasikan sekaligus mengisi variabel di dalam fungsi.',
            ':= declares and assigns a variable inside a function.',
            ':= は関数内で変数の宣言と代入を同時に行います。'
          ],
          c: 'var age int = 17\nname := "Alya"\nscore := 9.5',
          k: [
            [
              [
                'Fungsi := ?',
                'What does := do?',
                ':= の役割は?'
              ],
              [
                'Deklarasi pendek, hanya di dalam fungsi.',
                'Short declaration, only inside functions.',
                '短縮宣言。関数内でのみ使えます。'
              ]
            ],
            [
              [
                'Nilai awal int tanpa isi?',
                'Initial value of an unset int?',
                '未設定の int の初期値は?'
              ],
              '0 (zero value)'
            ],
            [
              [
                'Apakah titik koma wajib?',
                'Are semicolons required?',
                'セミコロンは必須?'
              ],
              [
                'Tidak perlu ditulis.',
                'No need to write them.',
                '書く必要はありません。'
              ]
            ],
            [
              [
                'Hasil age + 1 untuk var age int = 17?',
                'What is age + 1 for var age int = 17?',
                'var age int = 17 のとき age + 1 は?'
              ],
              '18'
            ],
            [
              [
                'Nilai awal float64 tanpa isi (zero value)?',
                'Zero value of float64?',
                'float64 のゼロ値は?'
              ],
              '0'
            ],
            [
              [
                'Kesalahan umum: := di level package',
                'Common mistake: := at package level',
                'パッケージ直下での := の間違い'
              ],
              [
                'age := 17; di luar fungsi gagal kompilasi. Di level package pakai var age = 17;.',
                'age := 17; outside a function fails compilation. At package level use var age = 17;.',
                '関数の外で age := 17; とすると失敗します。パッケージ直下では var age = 17; を使います。'
              ]
            ]
          ],
          src: [
            [
              'A Tour of Go',
              'https://go.dev/tour/'
            ],
            [
              'Go Docs',
              'https://go.dev/doc/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Mana yang valid di dalam fungsi?',
                'Which is valid inside a function?',
                '関数内で有効なのはどれ?'
              ],
              [
                'name := "Alya"',
                'def name = "Alya"',
                'let name = "Alya"'
              ],
              0,
              [
                ':= adalah deklarasi pendek di Go.',
                ':= is the short declaration in Go.',
                ':= は Go の短縮宣言です。'
              ]
            ],
            [
              'o',
              [
                'Susun deklarasi pendek name.',
                'Build the short declaration of name.',
                'name の短縮宣言を作ってください。'
              ],
              [
                'name',
                ':=',
                '"Alya"'
              ],
              [
                'Nama, :=, nilai.',
                'Name, :=, value.',
                '名前、:=、値。'
              ]
            ],
            [
              'f',
              [
                'Kata kunci deklarasi panjang.',
                'The long-form declaration keyword.',
                '通常の宣言キーワード。'
              ],
              '___ age int = 17',
              'var',
              [
                'var mendeklarasikan dengan tipe eksplisit.',
                'var declares with an explicit type.',
                'var は型を明示して宣言します。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: setelah name := "Alya", tipe name adalah string.',
                'True or false: after name := "Alya", the type of name is string.',
                '正誤: name := "Alya" の後、name の型は string である。'
              ],
              true,
              [
                ':= menyimpulkan tipe dari nilai sisi kanan.',
                ':= infers the type from the right-hand value.',
                ':= は右辺の値から型を推測します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'package main\n\nimport "fmt"\n\nfunc main() {\n\tvar age int = 17\n\tfmt.Println(age + 1)\n}',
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
                'Pernyataan mana yang benar tentang deklarasi Go? Pilih semua.',
                'Which statements about Go declarations are true? Select all.',
                'Go の宣言について正しい文をすべて選んでください。'
              ],
              [
                [
                  ':= mendeklarasikan sekaligus mengisi nilai di dalam fungsi.',
                  ':= declares and assigns inside a function.',
                  ':= は関数の中で宣言と代入を同時に行います。'
                ],
                [
                  ':= wajib di level package tingkat atas.',
                  ':= is required at the top package level.',
                  ':= はパッケージの最上位で必須です。'
                ],
                [
                  'Tanda titik koma di akhir baris selalu wajib diketik.',
                  'A semicolon at line end must always be typed.',
                  '行末のセミコロンは常に自分で書かなければなりません。'
                ],
                [
                  'var age int = 17 menetapkan tipe int secara eksplisit.',
                  'var age int = 17 states the int type explicitly.',
                  'var age int = 17 は int 型を明示します。'
                ]
              ],
              [
                0,
                3
              ],
              [
                ':= tidak boleh di level package, dan Go menyisipkan titik koma otomatis.',
                ':= is not allowed at package level, and Go inserts semicolons automatically.',
                ':= はパッケージ直下では使えず、Go がセミコロンを自動で挿入します。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan bentuk dengan artinya.',
                'Match each form with its meaning.',
                '各形を意味と組み合わせてください。'
              ],
              [
                [
                  ':=',
                  [
                    'deklarasi singkat dalam fungsi',
                    'short declaration in a function',
                    '関数内の短い宣言'
                  ]
                ],
                [
                  'var',
                  [
                    'deklarasi variabel',
                    'variable declaration',
                    '変数宣言'
                  ]
                ],
                [
                  'const',
                  [
                    'konstanta',
                    'constant',
                    '定数'
                  ]
                ],
                [
                  'float64',
                  [
                    'bilangan desimal',
                    'decimal number',
                    '小数'
                  ]
                ]
              ],
              [
                ':= singkat di fungsi, var variabel, const tetap, float64 desimal.',
                ':= is short in functions, var declares, const fixes, float64 is decimal.',
                ':= は関数内の短縮形、var は変数宣言、const は定数、float64 は小数です。'
              ]
            ],
            [
              'fix',
              [
                'Perbaiki deklarasi level package ini agar kompilasi berhasil.',
                'Fix this package-level declaration so it compiles.',
                'コンパイルできるようこのパッケージ直下の宣言を修正してください。'
              ],
              'age := 17',
              [
                'var age = 17',
                'var age int = 17'
              ],
              [
                'Di level package, deklarasi memakai var, bukan :=.',
                'At package level, declarations use var, not :=.',
                'パッケージ直下の宣言は := ではなく var を使います。'
              ],
              {
                hint: [
                  'Mulai baris dengan var.',
                  'Start the line with var.',
                  '行を var で始めます。'
                ]
              }
            ]
          ]
        },
        {
          id: 'go-u1-l2',
          lvl: 1,
          t: [
            'Tipe dasar dan konstanta',
            'Basic types and constants',
            '基本型と定数'
          ],
          x: [
            'Go punya tipe dasar int, float64, bool, dan string, serta tipe karakter rune dan byte. Kata kunci const membuat nilai tetap yang tipenya bisa disimpulkan. Jebakan umum: konstanta bertipe baru dapat dideklarasikan tanpa nilai eksplisit hanya bila tipenya jelas dari konteks, jadi tulis nilai awalnya.',
            'Go has the basic types int, float64, bool, and string, plus the character types rune and byte. The const keyword creates fixed values whose type can be inferred. A common trap: always write an initial value so the type is clear from context.',
            'Go には int、float64、bool、string の基本型と、文字型の rune、byte があります。const キーワードは値が固定された定数を作り、型は推測できます。文脈から型が分かるよう、常に初期値を書く点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Tipe dan konstanta',
                'Types and constants',
                '型と定数'
              ],
              code: 'package main\n' +
                '\n' +
                'import "fmt"\n' +
                '\n' +
                'const limit = 100\n' +
                '\n' +
                'func main() {\n' +
                '\tvar active bool = true\n' +
                '\tfmt.Println(limit, active)\n' +
                '}'
            }
          ],
          k: [
            [
              [
                'Tipe bilangan bulat umum di Go?',
                'Common integer type in Go?',
                'Go の一般的な整数型は?'
              ],
              'int'
            ],
            [
              [
                'Tipe desimal bawaan untuk 3.14?',
                'Decimal type for 3.14?',
                '3.14 の小数型は?'
              ],
              'float64'
            ],
            [
              [
                'Kata kunci konstanta?',
                'Keyword for constants?',
                '定数のキーワードは?'
              ],
              'const'
            ],
            [
              [
                'Hasil limit pada contoh?',
                'What is limit in the example?',
                '例の limit は?'
              ],
              '100'
            ],
            [
              [
                'Tipe untuk satu karakter Unicode?',
                'Type for one Unicode character?',
                'Unicode 1文字の型は?'
              ],
              'rune'
            ],
            [
              [
                'Kesalahan umum: mengubah const',
                'Common mistake: changing a const',
                'const を変更する間違い'
              ],
              [
                'limit = 50; pada const gagal kompilasi karena const tidak bisa di-assign ulang.',
                'limit = 50; on a const fails compilation because const cannot be reassigned.',
                'const への limit = 50; は再代入できないためコンパイルに失敗します。'
              ]
            ]
          ],
          src: [
            [
              'Go Tour: Types',
              'https://go.dev/tour/welcome/1'
            ],
            [
              'Go spec',
              'https://go.dev/ref/spec'
            ]
          ],
          e: [
            [
              'c',
              [
                'Mana deklarasi konstanta yang benar?',
                'Which is a correct constant declaration?',
                '正しい定数宣言はどれ?'
              ],
              [
                'const limit = 100',
                'let limit := 100',
                'var limit const = 100'
              ],
              0,
              [
                'const diikuti nama dan nilai untuk membuat konstanta.',
                'const followed by a name and value creates a constant.',
                'const の後に名前と値を書くと定数が作られます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: string di Go memakai tanda kutip ganda.',
                'True or false: Go strings use double quotes.',
                '正誤: Go の文字列はダブルクォートを使う。'
              ],
              true,
              [
                'Kutip ganda untuk string, backtick untuk raw string, dan kutip tunggal untuk rune.',
                'Double quotes are for strings, backticks for raw strings, and single quotes for runes.',
                'ダブルクォートが文字列、バッククォートが生文字列、シングルクォートが rune です。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'package main\n\nimport "fmt"\n\nfunc main() {\n\tconst limit = 100\n\tfmt.Println(limit + 1)\n}',
              '101',
              [
                'limit bernilai 100 sehingga limit + 1 adalah 101.',
                'limit is 100, so limit + 1 is 101.',
                'limit は100なので、limit + 1 は101です。'
              ]
            ],
            [
              'o',
              [
                'Susun deklarasi konstanta pi bernilai 3.14.',
                'Build the constant declaration pi with value 3.14.',
                '値が 3.14 の定数 pi を作ってください。'
              ],
              [
                'const',
                'pi =',
                '3.14'
              ],
              [
                'const, nama, =, lalu nilai float.',
                'const, name, =, then the float value.',
                'const、名前、=、次に float の値です。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar active hanya bisa true/false.',
                'Complete it so active can only be true/false.',
                'active が true/false だけになるよう補ってください。'
              ],
              'var active ___ = true',
              'bool',
              [
                'Tipe bool hanya mengizinkan true atau false.',
                'The bool type allows only true or false.',
                'bool 型は true か false だけを許します。'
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
                  'float64',
                  '3.14'
                ],
                [
                  'bool',
                  'true'
                ],
                [
                  'string',
                  '"halo"'
                ]
              ],
              [
                'int bulat, float64 desimal, bool true/false, string teks.',
                'int is whole, float64 is decimal, bool is true/false, string is text.',
                'int は整数、float64 は小数、bool は真偽、string は文字列です。'
              ]
            ],
            [
              'bug',
              [
                'Baris ini gagal kompilasi karena const diubah. Ketuk baris yang salah.',
                'This line fails to compile because a const is changed. Tap the wrong line.',
                'const を変えようとして失敗します。間違った行をタップしてください。'
              ],
              'package main\n\nconst limit = 100\nfunc main() {\n\tlimit = 50\n}',
              5,
              [
                'const tidak bisa di-assign ulang. Jadikan var bila harus berubah.',
                'A const cannot be reassigned. Use var when it must change.',
                'const は再代入できません。変える必要がある場合は var を使います。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris deklarasi konstanta limit bernilai 100.',
                'Write one line declaring a constant limit of 100.',
                '値が100の定数 limit を宣言する1行を書いてください。'
              ],
              [
                'const limit = 100'
              ],
              [
                'const limit = 100 membuat konstanta bertipe int.',
                'const limit = 100 creates an int constant.',
                'const limit = 100 で int 定数が作られます。'
              ],
              {
                hint: [
                  'Awali dengan const.',
                  'Start with const.',
                  'const で始めます。'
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
          id: 'go-u4-l1',
          t: [
            'Fungsi',
            'Functions',
            '関数'
          ],
          lvl: 1,
          x: [
            'Fungsi memakai func. Go bisa mengembalikan lebih dari satu nilai.',
            'Functions use func. Go can return more than one value.',
            '関数は func で定義します。Go は複数の値を返せます。'
          ],
          c: 'func add(a, b int) int {\n' +
            '    return a + b\n' +
            '}\n' +
            '\n' +
            'func div(a, b int) (int, int) {\n' +
            '    return a / b, a % b\n' +
            '}',
          k: [
            [
              [
                'Posisi tipe parameter?',
                'Where does the parameter type go?',
                '引数の型の位置は?'
              ],
              [
                'Setelah nama: a int.',
                'After the name: a int.',
                '名前の後: a int。'
              ]
            ],
            [
              [
                'Banyak nilai kembalian?',
                'Multiple return values?',
                '複数の戻り値は?'
              ],
              [
                'Bisa: (int, int).',
                'Yes: (int, int).',
                '可能です: (int, int)。'
              ]
            ],
            [
              [
                'Kata kunci fungsi?',
                'The function keyword?',
                '関数のキーワードは?'
              ],
              'func'
            ],
            [
              [
                'Hasil div(17, 5) untuk quotion dan remainder?',
                'What is div(17, 5) for quotient and remainder?',
                'div(17, 5) の商と余りは?'
              ],
              '3, 2'
            ],
            [
              [
                'Kata kunci yang mengirim nilai kembalian?',
                'Keyword that sends back a value?',
                '戻り値を送るキーワードは?'
              ],
              'return'
            ],
            [
              [
                'Kesalahan umum: lupa return pada semua jalur',
                'Common mistake: missing return on some path',
                '戻り忘れの間違い'
              ],
              [
                'Fungsi bertipe hasil tetapi ada jalur tanpa return gagal kompilasi.',
                'A function with a result type but a path without return fails compilation.',
                '結果型の関数で return のない経路があるとコンパイルに失敗します。'
              ]
            ]
          ],
          src: [
            [
              'A Tour of Go',
              'https://go.dev/tour/'
            ],
            [
              'Go Docs',
              'https://go.dev/doc/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Fungsi div mengembalikan berapa nilai?',
                'How many values does div return?',
                'div はいくつの値を返す?'
              ],
              [
                '1',
                '2',
                '0'
              ],
              1,
              [
                'Hasil bagi dan sisa.',
                'The quotient and the remainder.',
                '商と余りの2つ。'
              ]
            ],
            [
              'o',
              [
                'Susun fungsi mul.',
                'Build the function mul.',
                '関数 mul を作ってください。'
              ],
              [
                'func',
                'mul',
                '(a, b int)',
                'int',
                '{ return a * b }'
              ],
              [
                'func, nama, parameter, tipe kembalian, badan.',
                'func, name, params, return type, body.',
                'func、名前、引数、戻り値の型、本体。'
              ]
            ],
            [
              'f',
              [
                'Kata kunci fungsi.',
                'The function keyword.',
                '関数のキーワード。'
              ],
              '___ hello() { fmt.Println("Hi") }',
              'func',
              [
                'Go memakai func.',
                'Go uses func.',
                'Go では func を使います。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: fungsi Go dapat mengembalikan lebih dari satu nilai.',
                'True or false: Go functions can return more than one value.',
                '正誤: Go の関数は複数の値を返せる。'
              ],
              true,
              [
                'div pada materi mengembalikan hasil bagi dan sisa sekaligus.',
                'div in the lesson returns quotient and remainder together.',
                '例の div は商と余りを同時に返します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'package main\n' +
                '\n' +
                'import "fmt"\n' +
                '\n' +
                'func add(a, b int) int {\n' +
                '\treturn a + b\n' +
                '}\n' +
                '\n' +
                'func main() {\n' +
                '\tfmt.Println(add(2, 3))\n' +
                '}',
              '5',
              [
                'add(2, 3) menghitung 2 + 3 = 5.',
                'add(2, 3) computes 2 + 3 = 5.',
                'add(2, 3) は 2 + 3 = 5 です。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang fungsi Go? Pilih semua.',
                'Which statements about Go functions are true? Select all.',
                'Go の関数について正しい文をすべて選んでください。'
              ],
              [
                [
                  'Kata kunci fungsi adalah func.',
                  'The function keyword is func.',
                  '関数キーワードは func です。'
                ],
                [
                  'Tipe parameter sejenis bisa ditulis sekali untuk beberapa nama.',
                  'Same-typed parameters can share one type.',
                  '同じ型の仮引数は型を1回だけ書けます。'
                ],
                [
                  'Fungsi Go tidak bisa punya nama hasil.',
                  'Go functions cannot have named results.',
                  'Go の関数には名前付き結果は使えません。'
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
                'Go mendukung named result seperti (q, r int).',
                'Go supports named results such as (q, r int).',
                'Go は (q, r int) のような名前付き結果をサポートします。'
              ]
            ],
            [
              'p',
              [
                'Susun fungsi mul yang mengembalikan hasil kali.',
                'Put together the mul function returning the product.',
                '積を返す関数 mul を組み立ててください。'
              ],
              [
                'func mul(a, b int) int {',
                '\treturn a * b',
                '}'
              ],
              [
                'Parameter a, b berbagi tipe int, lalu return hasil kali.',
                'Parameters a, b share the int type, then return the product.',
                '仮引数 a、b が int 型を共有し、積を返します。'
              ]
            ],
            [
              'bug',
              [
                'Fungsi ini gagal kompilasi karena tidak ada return. Ketuk baris badannya.',
                'This function fails to compile because there is no return. Tap its body line.',
                'return が無いため失敗します。本体の行をタップしてください。'
              ],
              'func add(a, b int) int {\n\ta + b\n}',
              2,
              [
                'Ekspresi saja tidak mengirim nilai. Tambahkan return di depannya.',
                'A bare expression sends no value. Add return in front.',
                '式だけでは値を送りません。前に return を付けます。'
              ],
              {
                hint: [
                  'Baris mana yang seharusnya mengirim hasil?',
                  'Which line should send the result?',
                  '結果を送るべき行はどれですか?'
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
          id: 'go-u5-l2',
          lvl: 2,
          t: [
            'map: pasangan kunci-nilai',
            'Maps: key-value pairs',
            'map: キーと値のペア'
          ],
          x: [
            'map menyimpan pasangan kunci dan nilai bertipe tetap, misalnya map[string]int untuk nama ke skor. Akses m["key"] mengembalikan nilai atau zero value bila kunci tidak ada. Jebakan umum: map kosong harus dibuat dengan make atau literal, bukan nil, sebelum diisi.',
            'A map stores key-value pairs of fixed types, e.g. map[string]int for names to scores. Access m["key"] returns the value, or the zero value when the key is absent. A common trap: an empty map must be created with make or a literal, not nil, before filling it.',
            'map は固定型のキーと値のペアを保持します。たとえば名前からスコアへの map[string]int です。m["key"] へのアクセスはキーがある場合は値を、無ければゼロ値を返します。空の map は nil ではなく make かリテラルで作る点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Dasar map',
                'Map basics',
                'map の基本'
              ],
              code: 'package main\n' +
                '\n' +
                'import "fmt"\n' +
                '\n' +
                'func main() {\n' +
                '\tscores := map[string]int{"Alya": 90}\n' +
                '\tscores["Bimo"] = 80\n' +
                '\tfmt.Println(scores["Alya"], len(scores))\n' +
                '}'
            }
          ],
          k: [
            [
              [
                'Tipe map[string]int artinya?',
                'What does map[string]int mean?',
                'map[string]int の意味は?'
              ],
              [
                'Kunci string dengan nilai int.',
                'String keys with int values.',
                '文字列キーに int 値です。'
              ]
            ],
            [
              [
                'Hasil scores["Alya"] pada contoh?',
                'scores["Alya"] in the example?',
                '例の scores["Alya"] は?'
              ],
              '90'
            ],
            [
              [
                'Hasil len(scores) sesudah menambah Bimo?',
                'len(scores) after adding Bimo?',
                'Bimo を追加した後の len(scores) は?'
              ],
              '2'
            ],
            [
              [
                'Cara menambah entri map?',
                'How do you add a map entry?',
                'map への追加方法は?'
              ],
              [
                'scores["Bimo"] = 80.',
                'scores["Bimo"] = 80.',
                'scores["Bimo"] = 80 と書きます。'
              ]
            ],
            [
              [
                'Nilai untuk kunci yang tidak ada?',
                'Value for a missing key?',
                '存在しないキーの値は?'
              ],
              [
                'Zero value dari tipe nilai, misalnya 0 untuk int.',
                'The zero value of the value type, e.g. 0 for int.',
                '値型のゼロ値で、int なら0です。'
              ]
            ],
            [
              [
                'Kesalahan umum: map nil lalu diisi',
                'Common mistake: filling a nil map',
                'nil map への代入の間違い'
              ],
              [
                'var m map[string]int; lalu m["x"] = 1 gagal runtime. Buat dengan make dulu.',
                'var m map[string]int; then m["x"] = 1 panics at runtime. Create it with make first.',
                'var m map[string]int; の後に m["x"] = 1 とすると実行時にpanicします。先に make で作ります。'
              ]
            ]
          ],
          src: [
            [
              'Go Tour: Maps',
              'https://go.dev/tour/moretypes/3'
            ],
            [
              'Go by Example: Maps',
              'https://pkg.go.dev/fmt'
            ]
          ],
          e: [
            [
              'c',
              [
                'Deklarasi map mana yang benar untuk nama ke skor?',
                'Which map declaration is correct for names to scores?',
                '名前からスコアへの正しい map 宣言はどれ?'
              ],
              [
                'scores := map[string]int{"Alya": 90}',
                'scores := map[int]string{"Alya": 90}',
                'scores := {"Alya": 90}'
              ],
              0,
              [
                'map[string]int berarti kunci string dan nilai int.',
                'map[string]int means string keys and int values.',
                'map[string]int は文字列キーに int 値という意味です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: mengakses kunci yang hilang tidak selalu error; ia mengembalikan zero value.',
                'True or false: accessing a missing key is not always an error; it returns the zero value.',
                '正誤: 存在しないキーはエラーとは限らず、ゼロ値を返す。'
              ],
              true,
              [
                'Untuk map[string]int, kunci hilang menghasilkan 0.',
                'For map[string]int, a missing key yields 0.',
                'map[string]int では、欠けたキーは0を返します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'package main\n' +
                '\n' +
                'import "fmt"\n' +
                '\n' +
                'func main() {\n' +
                '\tscores := map[string]int{"Alya": 90}\n' +
                '\tfmt.Println(scores["Alya"])\n' +
                '}',
              '90',
              [
                'Kunci "Alya" membawa nilai 90.',
                'The key "Alya" carries the value 90.',
                'キー "Alya" の値は90です。'
              ]
            ],
            [
              'o',
              [
                'Susun baris yang menambah entri Bimo bernilai 80.',
                'Build the line adding an entry Bimo with value 80.',
                '値80のエントリ Bimo を追加する行を作ってください。'
              ],
              [
                'scores["Bimo"]',
                '=',
                '80'
              ],
              [
                'Assignment ke indeks kunci menambah atau mengganti entri.',
                'Assignment to a key index adds or replaces the entry.',
                'キーへのインデックスへの代入でエントリを追加または置換します。'
              ]
            ],
            [
              'w',
              [
                'Susun pembuatan map lalu penambahan satu entri.',
                'Put together creating a map then adding one entry.',
                'map を作ってエントリを1つ追加するコードを組み立ててください。'
              ],
              [
                'scores := map[string]int{} scores["Bimo"] = 80'
              ],
              [
                'Literal kosong {} membuat map yang siap diisi.',
                'The empty literal {} creates a ready-to-fill map.',
                '空リテラル {} で、埋められる map が作られます。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar scores adalah map dari string ke int.',
                'Complete it so scores is a map from string to int.',
                'scores が string から int への map になるよう補ってください。'
              ],
              'scores := ___ {"Alya": 90}',
              'map[string]int',
              [
                'Tipe map ditulis map[kunci]nilai.',
                'The map type is written map[key]value.',
                'map の型は map[キー]値 と書きます。'
              ],
              {
                hint: [
                  'Tulis map lalu kurung siku dan kurung kurawal nilai.',
                  'Write map, then brackets and the value type.',
                  'map と書き、角括弧と値型を続けます。'
                ]
              }
            ],
            [
              'bug',
              [
                'Kode ini panic saat runtime karena map nil diisi. Ketuk baris deklarasinya.',
                'This panics at runtime because a nil map is filled. Tap its declaration line.',
                'nil map に入れようとして実行時にpanicします。宣言行をタップしてください。'
              ],
              'package main\n\nfunc main() {\n\tvar scores map[string]int\n\tscores["Bimo"] = 80\n}',
              4,
              [
                'Map nil tidak bisa diisi. Buat dengan make(map[string]int) lebih dulu.',
                'A nil map cannot be filled. Create it with make(map[string]int) first.',
                'nil map には入れられません。先に make(map[string]int) で作ります。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang membuat map kosong string ke int bernama scores.',
                'Write one line creating an empty string-to-int map named scores.',
                '空の string から int への map scores を作る1行を書いてください。'
              ],
              [
                'scores := map[string]int{}',
                'scores := make(map[string]int)'
              ],
              [
                'Literal {} atau make membuat map kosong yang siap diisi.',
                'The {} literal or make creates an empty map ready to fill.',
                '{} リテラルか make で、空の map が作られます。'
              ],
              {
                hint: [
                  'Pakai map[string]int{} atau make.',
                  'Use map[string]int{} or make.',
                  'map[string]int{} か make を使います。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
