// Swift — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'swift',
  n: 'Swift',
  m: 'Sw',
  d: [
    'Bahasa modern Apple untuk iOS dan macOS.',
    'Apple modern language for iOS and macOS.',
    'iOS と macOS 向けの Apple のモダン言語です。'
  ],
  doc: [
    [
      'Swift Book: The Basics',
      'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/'
    ],
    [
      'Swift Book: Functions',
      'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/functions/'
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
          id: 'swift-u1-l1',
          lvl: 1,
          t: [
            'Variabel let dan var',
            'let and var variables',
            'let と var の変数'
          ],
          x: [
            'Di Swift let membuat konstanta yang tidak bisa diubah, sedangkan var membuat variabel yang bisa berubah. Tipe biasanya disimpulkan dari nilai awal. Jebakan umum: mengubah let menimbulkan error kompilasi karena let bersifat konstan.',
            'In Swift let creates an immutable constant, while var creates a changeable variable. Types are usually inferred from the initial value. A common trap: changing a let is a compile error because let is constant.',
            'Swift では let が変更できない定数を作り、var が変更可能な変数を作ります。型は通常、初期値から推測されます。let を変更すると定数であるためコンパイルエラーになる点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'let dan var',
                'let and var',
                'let と var'
              ],
              code: 'let name = "Alya"\nvar age = 17\nage += 1\nprint(age)'
            }
          ],
          k: [
            [
              [
                'let bisa diubah?',
                'Can a let change?',
                'let は変更できる?'
              ],
              [
                'Tidak; let adalah konstanta.',
                'No; let is a constant.',
                'いいえ。let は定数です。'
              ]
            ],
            [
              [
                'Hasil age sesudah age += 1 dari 17?',
                'age after age += 1 from 17?',
                '17から age += 1 の結果は?'
              ],
              '18'
            ],
            [
              [
                'Tipe name = "Alya" yang disimpulkan?',
                'Inferred type of name = "Alya"?',
                'name = "Alya" の推測される型は?'
              ],
              'String'
            ],
            [
              [
                'Kata untuk variabel yang berubah?',
                'Keyword for a changeable variable?',
                '変化する変数のキーワードは?'
              ],
              'var'
            ],
            [
              [
                'Fungsi print?',
                'What does print do?',
                'print の役割は?'
              ],
              [
                'Mencetak nilai diikuti baris baru.',
                'Prints a value followed by a newline.',
                '値を出力して改行します。'
              ]
            ],
            [
              [
                'Kesalahan umum: mengubah let',
                'Common mistake: changing a let',
                'let の変更という間違い'
              ],
              [
                'let age = 17 lalu age = 18 gagal kompilasi. Pakai var bila harus berubah.',
                'let age = 17 then age = 18 fails compilation. Use var when it must change.',
                'let age = 17 の後に age = 18 とすると失敗します。変える場合は var を使います。'
              ]
            ]
          ],
          src: [
            [
              'Swift Book: The Basics',
              'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/'
            ],
            [
              'Swift Book: Strings',
              'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/stringsandcharacters/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Deklarasi mana yang benar untuk variabel yang bisa berubah?',
                'Which declaration is correct for a changeable variable?',
                '変更可能な変数の正しい宣言はどれ?'
              ],
              [
                'var age = 17',
                'let age = 17',
                'age := 17'
              ],
              0,
              [
                'var menyatakan variabel yang nilainya boleh berubah.',
                'var declares a variable whose value may change.',
                'var は値が変わってよい変数を宣言します。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: let bisa di-assign ulang seperti var.',
                'True or false: a let can be reassigned like a var.',
                '正誤: let は var のように再代入できる。'
              ],
              false,
              [
                'let adalah konstanta; hanya var yang bisa berubah.',
                'let is a constant; only var can change.',
                'let は定数で、変わるのは var だけです。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'var age = 17\nage += 1\nprint(age)',
              '18',
              [
                'age mulai 17 lalu ditambah 1 menjadi 18.',
                'age starts at 17 and then gains 1 to become 18.',
                'age は17から1増えて18になります。'
              ]
            ],
            [
              'o',
              [
                'Susun deklarasi var age bernilai 17.',
                'Build the var declaration age with value 17.',
                '値が17の var age の宣言を作ってください。'
              ],
              [
                'var',
                'age',
                '=',
                '17'
              ],
              [
                'Urutan: var, nama, =, nilai. Tipe disimpulkan.',
                'Order: var, name, =, value. The type is inferred.',
                '順序は var、名前、=、値です。型は推測されます。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar name menjadi konstanta.',
                'Complete it so name is a constant.',
                'name が定数になるよう補ってください。'
              ],
              '___ name = "Alya"',
              'let',
              [
                'let membuat konstanta yang tidak bisa diubah.',
                'let creates a constant that cannot change.',
                'let は変更できない定数を作ります。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan kata kunci dengan artinya.',
                'Match each keyword with its meaning.',
                '各キーワードを意味と組み合わせてください。'
              ],
              [
                [
                  'let',
                  [
                    'konstanta tetap',
                    'fixed constant',
                    '固定の定数'
                  ]
                ],
                [
                  'var',
                  [
                    'bisa diubah',
                    'can be changed',
                    '変更できる'
                  ]
                ],
                [
                  'print',
                  [
                    'menampilkan nilai',
                    'displays a value',
                    '値を表示する'
                  ]
                ]
              ],
              [
                'let tetap, var berubah, print menampilkan.',
                'let stays fixed, var changes, print displays.',
                'let は固定、var は変更可能、print は表示します。'
              ]
            ],
            [
              'bug',
              [
                'Kode ini gagal kompilasi karena satu baris mengubah let. Ketuk barisnya.',
                'This fails to compile because one line changes a let. Tap the line.',
                'let を変更する行がありコンパイルに失敗します。その行をタップしてください。'
              ],
              'let age = 17\nage = 18\nprint(age)',
              2,
              [
                'age adalah let sehingga tidak bisa di-assign ulang. Ubah menjadi var.',
                'age is a let so it cannot be reassigned. Change it to var.',
                'age は let なので再代入できません。var に変えます。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak age + 1.',
                'Write one line that prints age + 1.',
                'age + 1 を出力する1行を書いてください。'
              ],
              [
                'print(age + 1)'
              ],
              [
                'print mencetak hasil age + 1.',
                'print prints the result of age + 1.',
                'print は age + 1 の結果を出力します。'
              ],
              {
                hint: [
                  'Awali dengan print.',
                  'Start with print.',
                  'print で始めます。'
                ]
              }
            ]
          ]
        },
        {
          id: 'swift-u1-l2',
          lvl: 1,
          t: [
            'Interpolasi string dan operator',
            'String interpolation and operators',
            '文字列補間と演算子'
          ],
          x: [
            'Interpolasi string menyisipkan nilai lewat \\(nama) di dalam tanda kutip ganda. Operator aritmatika bekerja pada angka, dan % menghasilkan sisa bagi. Jebakan umum: menulis (name) tanpa garis miring hanya mencetak teks kurung, bukan nilai variabel.',
            'String interpolation inserts values with \\(name) inside double quotes. Arithmetic operators work on numbers, and % gives the remainder. A common trap: writing (name) without the backslash prints literal parenthesized text, not the variable value.',
            '文字列補間はダブルクォートの中で \\(名前) と値を差し込みます。算術演算子は数値に働き、% は剰余を返します。バックスラッシュなしで (名前) と書くと変数値ではなく括弧付きテキストが出力される点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Interpolasi dan operator',
                'Interpolation and operators',
                '補間と演算子'
              ],
              code: 'let name = "Alya"\nlet age = 17\nprint("Halo, \\(name)!")\nprint("Umur: \\(age + 1)")'
            }
          ],
          k: [
            [
              [
                'Hasil "Halo, \\(name)!" untuk Alya?',
                'Result for Alya?',
                'Alya のときの結果は?'
              ],
              '"Halo, Alya!"'
            ],
            [
              [
                'Hasil \\(age + 1) untuk age 17?',
                'Result of \\(age + 1) for age 17?',
                'age が17のとき \\(age + 1) の結果は?'
              ],
              '"18"'
            ],
            [
              [
                'Tanda awal interpolasi?',
                'What starts interpolation?',
                '補間の開始記号は?'
              ],
              '\\('
            ],
            [
              [
                'Operator sisa bagi?',
                'The remainder operator?',
                '剰余演算子は?'
              ],
              '%'
            ],
            [
              [
                'Hasil 7 % 2?',
                'What is 7 % 2?',
                '7 % 2 の結果は?'
              ],
              '1'
            ],
            [
              [
                'Kesalahan umum: (name) tanpa backslash',
                'Common mistake: (name) without backslash',
                'バックスラッシュなしの (name) の間違い'
              ],
              [
                'Tanpa \\( terjadi teks literal. Tulis \\(name) untuk menyisipkan nilai.',
                'Without \\( it stays literal text. Write \\(name) to insert the value.',
                '\\( がなければそのままのテキストになります。値を入れるには \\(name) と書きます。'
              ]
            ]
          ],
          src: [
            [
              'Swift Book: Strings',
              'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/stringsandcharacters/'
            ],
            [
              'Swift Book: The Basics',
              'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Baris mana yang mencetak sapaan berisi nama?',
                'Which line prints a greeting containing the name?',
                '名前を含むあいさつを出力する行はどれ?'
              ],
              [
                'print("Halo, \\(name)!")',
                'print("Halo, name!")',
                'print("Halo, (name)!")'
              ],
              0,
              [
                '\\(name) menyisipkan nilai variabel ke dalam string.',
                '\\(name) inserts the variable value into the string.',
                '\\(name) が変数値を文字列に差し込みます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: \\(age + 1) menghitung ekspresi sebelum disisipkan.',
                'True or false: \\(age + 1) computes the expression before inserting it.',
                '正誤: \\(age + 1) は差し込む前に式を計算する。'
              ],
              true,
              [
                'Tanda \\( menandai ekspresi untuk dievaluasi lalu disisipkan.',
                'The \\( marks an expression to evaluate, then insert.',
                '\\( は評価して差し込む式を示します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'let name = "Alya"\nprint("Halo, \\(name)!")',
              'Halo, Alya!',
              [
                'Interpolasi menyisipkan nilai name ke dalam teks.',
                'Interpolation inserts the value of name into the text.',
                '補間が name の値を文中に差し込みます。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar nilai age ikut tercetak lewat interpolasi.',
                'Complete it so the age value is printed via interpolation.',
                'age の値が補間で表示されるよう補ってください。'
              ],
              'print("Umur: \\(___)")',
              'age',
              [
                'Di dalam \\() nama variabel dievaluasi lalu disisipkan.',
                'Inside \\() the variable name is evaluated then inserted.',
                '\\() の中では変数名が評価され、差し込まれます。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak umur berikutnya lewat interpolasi.',
                'Write one line printing next age via interpolation.',
                '補間で次の年齢を出力する1行を書いてください。'
              ],
              [
                'print("Umur: \\(age + 1)")'
              ],
              [
                'print menerima string hasil interpolasi sebagai argumen.',
                'print takes the interpolated string as its argument.',
                'print は補間された文字列を引数に取ります。'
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
                  '"n=\\(x)" untuk x=7',
                  '"n=7"'
                ],
                [
                  '7 % 2',
                  '1'
                ],
                [
                  '7 / 2',
                  '3'
                ]
              ],
              [
                'Interpolasi menyisipkan nilai; % sisa; bagi Int membuang pecahan.',
                'Interpolation inserts values; % is remainder; Int division discards fractions.',
                '補間は値を差し込み、% は余り、Int 除算は端数を捨てます。'
              ]
            ],
            [
              'bug',
              [
                'Nama tidak ikut tercetak, melainkan (name) apa adanya. Ketuk baris yang salah.',
                'The name is not printed; (name) appears literally. Tap the wrong line.',
                '名前が出ず (name) がそのまま出ます。間違った行をタップしてください。'
              ],
              'let name = "Alya"\nprint("Halo, (name)!")\nprint(name)',
              2,
              [
                'Tanpa \\( tidak ada interpolasi. Pakai \\(name) di dalam string.',
                'Without \\( there is no interpolation. Use \\(name) inside the string.',
                '\\( がなければ補間は起きません。文字列の中で \\(name) を使います。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak sisa bagi 17 dengan 5.',
                'Write one line that prints the remainder of 17 divided by 5.',
                '17 を5で割った余りを出力する1行を書いてください。'
              ],
              [
                'print(17 % 5)'
              ],
              [
                'Operator % menghasilkan sisa bagi, yaitu 2.',
                'The % operator gives the remainder, which is 2.',
                '% 演算子は余り2を返します。'
              ],
              {
                hint: [
                  'Gunakan print dan %.',
                  'Use print and %.',
                  'print と % を使います。'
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
          id: 'swift-u4-l1',
          lvl: 2,
          t: [
            'Fungsi',
            'Functions',
            '関数'
          ],
          x: [
            'Fungsi Swift didefinisikan dengan func, label argumen boleh ditulis sebelum tipe parameter, dan tanda panah -> diikuti tipe kembalian. Kata kunci return mengirim nilai keluar. Jebakan umum: lupa panah -> Int membuat fungsi tidak punya nilai kembalian walau ada return di badan.',
            'A Swift function is defined with func, argument labels may precede parameter types, and an arrow -> is followed by the return type. The return keyword sends a value out. A common trap: forgetting the -> Int arrow leaves the function without a return value despite a return in the body.',
            'Swift 関数は func で定義し、引数ラベルを型の前に付けられ、矢印 -> の後に戻り値型が続きます。return キーワードが値を外へ送ります。本体に return があっても -> Int を忘れると戻り値が無い関数になる点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Fungsi add',
                'The add function',
                'add 関数'
              ],
              code: 'func add(_ a: Int, _ b: Int) -> Int {\n    return a + b\n}\nprint(add(2, 3))'
            }
          ],
          k: [
            [
              [
                'Kata kunci fungsi Swift?',
                'Swift function keyword?',
                'Swift の関数キーワードは?'
              ],
              'func'
            ],
            [
              [
                'Hasil add(2, 3) pada materi?',
                'add(2, 3) in the lesson?',
                '例の add(2, 3) は?'
              ],
              '5'
            ],
            [
              [
                'Tanda sebelum tipe kembalian?',
                'Mark before the return type?',
                '戻り値型の前の記号は?'
              ],
              '->'
            ],
            [
              [
                'Arti _ sebelum nama parameter?',
                'Meaning of _ before a parameter name?',
                '仮引数名の前の _ の意味は?'
              ],
              [
                'Label argumen diabaikan; panggil cukup nilai.',
                'The argument label is ignored; call with values only.',
                '引数ラベルは無視され、値だけで呼べます。'
              ]
            ],
            [
              [
                'Tipe parameter a pada materi?',
                'Type of parameter a in the lesson?',
                '例の仮引数 a の型は?'
              ],
              'Int'
            ],
            [
              [
                'Kesalahan umum: operator salah di badan',
                'Common mistake: wrong operator in the body',
                '本体の演算子間違い'
              ],
              [
                'return a - b menghasilkan selisih, bukan jumlah. add harus memakai +.',
                'return a - b gives the difference, not the sum. add must use +.',
                'return a - b は差になり、合計ではありません。add には + を使います。'
              ]
            ]
          ],
          src: [
            [
              'Swift Book: Functions',
              'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/functions/'
            ],
            [
              'Swift Book: The Basics',
              'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/thebasics/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Definisi mana yang benar untuk fungsi add?',
                'Which definition is correct for the add function?',
                'add 関数の正しい定義はどれ?'
              ],
              [
                'func add(_ a: Int, _ b: Int) -> Int {',
                'func add(a, b) -> Int {',
                'fun add(_ a: Int) -> Int {'
              ],
              0,
              [
                'func, nama, parameter bertipe, panah, tipe kembalian.',
                'func, name, typed parameters, arrow, return type.',
                'func、名前、型付き仮引数、矢印、戻り値型の順です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: tipe kembalian ditulis sesudah tanda panah ->.',
                'True or false: the return type is written after the arrow ->.',
                '正誤: 戻り値型は矢印 -> の後に書く。'
              ],
              true,
              [
                'Panah -> menandai tipe kembalian fungsi.',
                'The -> arrow marks the function return type.',
                '矢印 -> が関数の戻り値型を示します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'func add(_ a: Int, _ b: Int) -> Int {\n    return a + b\n}\nprint(add(2, 3))',
              '5',
              [
                'add(2, 3) menghitung 2 + 3 = 5.',
                'add(2, 3) computes 2 + 3 = 5.',
                'add(2, 3) は2 + 3 = 5です。'
              ]
            ],
            [
              'p',
              [
                'Susun fungsi mul lengkap dengan badannya.',
                'Put together the mul function with its body.',
                '本体も含めて関数 mul を組み立ててください。'
              ],
              [
                'func mul(_ a: Int, _ b: Int) -> Int {',
                '    return a * b',
                '}'
              ],
              [
                'Judul func diakhiri -> Int, badan berisi return.',
                'The func header ends with -> Int; the body holds return.',
                'func の見出しは -> Int で終わり、本体に return を書きます。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang fungsi Swift? Pilih semua.',
                'Which statements about Swift functions are true? Select all.',
                'Swift 関数について正しい文をすべて選んでください。'
              ],
              [
                [
                  'Parameter wajib bertipe.',
                  'Parameters must have types.',
                  '仮引数には型が必須です。'
                ],
                [
                  'return mengirim nilai ke pemanggil.',
                  'return sends a value to the caller.',
                  'return は呼び出し元へ値を送ります。'
                ],
                [
                  'Label _ membuat panggilan wajib memakai nama.',
                  'The _ label forces calls to use names.',
                  '_ ラベルは呼び出しに名前を強制します。'
                ],
                [
                  'Tanda -> diikuti tipe kembalian.',
                  'The -> is followed by the return type.',
                  '-> の後に戻り値型が続きます。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'Label _ justru membuat panggilan cukup nilai: add(2, 3).',
                'The _ label lets calls use values only: add(2, 3).',
                '_ ラベルにより呼び出しは値だけで済みます: add(2, 3) です。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar fungsi mengembalikan jumlah.',
                'Complete it so the function returns the sum.',
                '関数が合計を返すよう補ってください。'
              ],
              'func add(_ a: Int, _ b: Int) -> Int {\n    ___ a + b\n}',
              'return',
              [
                'return mengirim a + b ke pemanggil.',
                'return sends a + b to the caller.',
                'return は a + b を呼び出し元へ送ります。'
              ],
              {
                hint: [
                  'Kata kunci pengirim nilai keluar fungsi.',
                  'The keyword that sends a value out of the function.',
                  '関数から値を外へ送るキーワードです。'
                ]
              }
            ],
            [
              'bug',
              [
                'Kode bertujuan mencetak 5, tetapi tercetak -1. Ketuk baris yang salah operator.',
                'This should print 5 but prints -1. Tap the line with the wrong operator.',
                '5が出るはずが -1 と出ます。演算子の間違った行をタップしてください。'
              ],
              'func add(_ a: Int, _ b: Int) -> Int {\n    return a - b\n}\nprint(add(2, 3))',
              2,
              [
                'add harus menjumlahkan, jadi operatornya + bukan -.',
                'add must add, so the operator is + not -.',
                'add は足し算なので演算子は - ではなく + です。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak hasil add(2, 3).',
                'Write one line that prints the result of add(2, 3).',
                'add(2, 3) の結果を出力する1行を書いてください。'
              ],
              [
                'print(add(2, 3))'
              ],
              [
                'Panggilan add(2, 3) di dalam print menampilkan 5.',
                'The call add(2, 3) inside print displays 5.',
                'print の中で add(2, 3) を呼ぶと5が表示されます。'
              ],
              {
                hint: [
                  'Bungkus panggilan dengan print.',
                  'Wrap the call with print.',
                  '呼び出しを print で囲みます。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
