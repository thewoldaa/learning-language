// Kotlin — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'kt',
  n: 'Kotlin',
  m: 'Kt',
  d: [
    'Bahasa modern untuk Android yang interoperabel dengan Java.',
    'A modern language for Android that interoperates with Java.',
    'Java と相互運用できる Android 向けのモダンな言語です。'
  ],
  doc: [
    [
      'Kotlin Docs: Basic Syntax',
      'https://kotlinlang.org/docs/basic-syntax.html'
    ],
    [
      'Kotlin Docs: Functions',
      'https://kotlinlang.org/docs/functions.html'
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
          id: 'kt-u1-l1',
          lvl: 1,
          t: [
            'Variabel val dan var',
            'val and var variables',
            'val と var の変数'
          ],
          x: [
            'Di Kotlin val membuat variabel yang tidak bisa di-assign ulang, sedangkan var bisa berubah. Tipe biasanya disimpulkan dari nilai awal sehingga penulisan tipe eksplisit boleh dilewati. Jebakan umum: mengubah val menimbulkan error kompilasi karena val bersifat read-only.',
            'In Kotlin val creates a variable that cannot be reassigned, while var can change. Types are usually inferred from the initial value, so an explicit type may be skipped. A common trap: changing a val is a compile error because val is read-only.',
            'Kotlin では val は再代入できない変数を作り、var は変更できます。型は通常、初期値から推測されるため明示的な型は省略できます。val を変更すると読み取り専用のためコンパイルエラーになる点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'val dan var',
                'val and var',
                'val と var'
              ],
              code: 'fun main() {\n    val name = "Alya"\n    var age = 17\n    age += 1\n    println(age)\n}'
            }
          ],
          k: [
            [
              [
                'val itu bisa diubah?',
                'Can a val change?',
                'val は変更できる?'
              ],
              [
                'Tidak; val read-only seperti final.',
                'No; val is read-only like final.',
                'いいえ。val は final のように読み取り専用です。'
              ]
            ],
            [
              [
                'Hasil age sesudah age += 1 dari 17?',
                'age after age += 1 from 17?',
                '17から age += 1 した結果は?'
              ],
              '18'
            ],
            [
              [
                'Apakah tipe wajib ditulis eksplisit?',
                'Must the type be written explicitly?',
                '型を明示的に書く必要がある?'
              ],
              [
                'Tidak; Kotlin menyimpulkannya dari nilai awal.',
                'No; Kotlin infers it from the initial value.',
                'いいえ。Kotlin は初期値から推測します。'
              ]
            ],
            [
              [
                'Kata untuk variabel yang berubah?',
                'Keyword for a changing variable?',
                '変化する変数のキーワードは?'
              ],
              'var'
            ],
            [
              [
                'Fungsi println?',
                'What does println do?',
                'println の役割は?'
              ],
              [
                'Mencetak nilai diikuti baris baru.',
                'Prints a value followed by a newline.',
                '値を出力して改行します。'
              ]
            ],
            [
              [
                'Kesalahan umum: mengubah val',
                'Common mistake: reassigning a val',
                'val の再代入という間違い'
              ],
              [
                'val age = 17 lalu age = 18 gagal kompilasi. Pakai var bila harus berubah.',
                'val age = 17 then age = 18 fails compilation. Use var when it must change.',
                'val age = 17 の後に age = 18 とすると失敗します。変える場合は var を使います。'
              ]
            ]
          ],
          src: [
            [
              'Kotlin Docs: Basic Syntax',
              'https://kotlinlang.org/docs/basic-syntax.html'
            ],
            [
              'Kotlin Docs: Variables',
              'https://kotlinlang.org/docs/basic-syntax.html#declare-variables'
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
                'val age = 17',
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
                'Benar atau salah: val bisa di-assign ulang seperti var.',
                'True or false: a val can be reassigned like a var.',
                '正誤: val は var のように再代入できる。'
              ],
              false,
              [
                'val bersifat read-only; hanya var yang bisa berubah.',
                'val is read-only; only var can change.',
                'val は読み取り専用で、変わるのは var だけです。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'fun main() {\n    var age = 17\n    age += 1\n    println(age)\n}',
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
                'Lengkapi agar name tidak bisa diubah.',
                'Complete it so name cannot change.',
                'name を変更できないよう補ってください。'
              ],
              '___ name = "Alya"',
              'val',
              [
                'val membuat binding read-only yang tidak bisa di-assign ulang.',
                'val creates a read-only binding that cannot be reassigned.',
                'val は再代入できない読み取り専用の束縛を作ります。'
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
                  'val',
                  [
                    'tidak bisa diubah',
                    'cannot be changed',
                    '変更できない'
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
                  'fun',
                  [
                    'mendefinisikan fungsi',
                    'defines a function',
                    '関数を定義する'
                  ]
                ]
              ],
              [
                'val tetap, var berubah, fun mendefinisikan fungsi.',
                'val stays fixed, var changes, fun defines functions.',
                'val は固定、var は変更可能、fun は関数定義です。'
              ]
            ],
            [
              'bug',
              [
                'Kode ini gagal kompilasi karena satu baris mengubah val. Ketuk barisnya.',
                'This fails to compile because one line changes a val. Tap the line.',
                'val を変更する行がありコンパイルに失敗します。その行をタップしてください。'
              ],
              'fun main() {\n    val age = 17\n    age = 18\n    println(age)\n}',
              3,
              [
                'age adalah val sehingga tidak bisa di-assign ulang. Ubah menjadi var.',
                'age is a val so it cannot be reassigned. Change it to var.',
                'age は val なので再代入できません。var に変えます。'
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
                'println(age + 1)'
              ],
              [
                'println mencetak hasil age + 1.',
                'println prints the result of age + 1.',
                'println は age + 1 の結果を出力します。'
              ],
              {
                hint: [
                  'Awali dengan println.',
                  'Start with println.',
                  'println で始めます。'
                ]
              }
            ]
          ]
        },
        {
          id: 'kt-u1-l2',
          lvl: 1,
          t: [
            'String template dan operator',
            'String templates and operators',
            '文字列テンプレートと演算子'
          ],
          x: [
            'String template menyisipkan nilai dengan $name atau ekspresi ${} di dalam tanda kutip ganda. Operator aritmatika bekerja seperti pada angka biasa, dan % menghasilkan sisa bagi. Jebakan umum: menulis {name} tanpa $ mencetak kurung kurawal apa adanya karena tidak ada penyisipan.',
            'A string template inserts values with $name or a ${} expression inside double quotes. Arithmetic operators work as usual on numbers, and % gives the remainder. A common trap: writing {name} without $ prints the braces literally because nothing is inserted.',
            '文字列テンプレートはダブルクォートの中で $name や ${} の式で値を差し込みます。算術演算子は通常どおり数値に働き、% は剰余を返します。$ なしで {name} と書くと差し込みが起きず波括弧がそのまま出力される点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Template dan operator',
                'Templates and operators',
                'テンプレートと演算子'
              ],
              code: 'fun main() {\n' +
                '    val name = "Alya"\n' +
                '    val age = 17\n' +
                '    println("Halo, $name!")\n' +
                '    println("Umur: ${age + 1}")\n' +
                '}'
            }
          ],
          k: [
            [
              [
                'Hasil "Halo, $name!" untuk Alya?',
                '"Halo, $name!" for Alya?',
                'Alya のとき "Halo, $name!" の結果は?'
              ],
              '"Halo, Alya!"'
            ],
            [
              [
                'Hasil ${17} untuk age 17?',
                'Result of ${age} for age 17?',
                'age が17のとき ${age} の結果は?'
              ],
              '"17"'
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
                'Kenapa ${age + 1} butuh kurung kurawal?',
                'Why does ${age + 1} need braces?',
                '${age + 1} に波括弧が必要な理由は?'
              ],
              [
                'Karena yang disisipkan adalah ekspresi, bukan nama sederhana.',
                'Because an expression is inserted, not a plain name.',
                '差し込むのが単なる名前ではなく式だからです。'
              ]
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
                'Kesalahan umum: {name} tanpa $',
                'Common mistake: {name} without $',
                '$ なしの {name} の間違い'
              ],
              [
                'Tanpa $ tidak terjadi penyisipan; tulis $name atau ${name}.',
                'Without $ nothing is inserted; write $name or ${name}.',
                '$ がなければ差し込みは起きません。$name か ${name} と書きます。'
              ]
            ]
          ],
          src: [
            [
              'Kotlin Docs: Strings',
              'https://kotlinlang.org/docs/strings.html'
            ],
            [
              'Kotlin Docs: Basic Syntax',
              'https://kotlinlang.org/docs/basic-syntax.html'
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
                'println("Halo, $name!")',
                'println("Halo, name!")',
                'println("Halo, {name}!")'
              ],
              0,
              [
                '$name menyisipkan nilai variabel ke dalam string.',
                '$name inserts the variable value into the string.',
                '$name が変数値を文字列に差し込みます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: ${age + 1} menghitung ekspresi sebelum disisipkan.',
                'True or false: ${age + 1} computes the expression before inserting it.',
                '正誤: ${age + 1} は差し込む前に式を計算する。'
              ],
              true,
              [
                'Kurung kurawal menandai ekspresi untuk dievaluasi lalu disisipkan.',
                'Braces mark an expression to evaluate, then insert.',
                '波括弧は評価して差し込む式を示します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'fun main() {\n    val name = "Alya"\n    println("Halo, $name!")\n}',
              'Halo, Alya!',
              [
                'Template menyisipkan nilai name ke dalam teks.',
                'The template inserts the value of name into the text.',
                'テンプレートが name の値を文中に差し込みます。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar nilai age ikut tercetak lewat template.',
                'Complete it so the age value is printed via the template.',
                'age の値がテンプレートで表示されるよう補ってください。'
              ],
              'println("Umur: ${___}")',
              'age',
              [
                'Di dalam ${} nama variabel dievaluasi lalu disisipkan.',
                'Inside ${} the variable name is evaluated then inserted.',
                '${} の中では変数名が評価され、差し込まれます。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak umur berikutnya lewat template.',
                'Write one line printing next age via a template.',
                'テンプレートで次の年齢を出力する1行を書いてください。'
              ],
              [
                'println("Umur: ${age + 1}")'
              ],
              [
                'println menerima string template sebagai argumen.',
                'println takes the template string as its argument.',
                'println はテンプレート文字列を引数に取ります。'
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
                  '"n=$x" untuk x=7',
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
                'Template menyisipkan nilai; % sisa; pembagian Int membuang pecahan.',
                'Templates insert values; % is remainder; Int division discards fractions.',
                'テンプレートは値を差し込み、% は余り、Int の除算は端数を捨てます。'
              ]
            ],
            [
              'bug',
              [
                'Nama tidak ikut tercetak, melainkan {name} apa adanya. Ketuk baris yang salah.',
                'The name is not printed; {name} appears literally. Tap the wrong line.',
                '名前が出ず {name} がそのまま出ます。間違った行をタップしてください。'
              ],
              'fun main() {\n    val name = "Alya"\n    println("Halo, {name}!")\n}',
              3,
              [
                'Tanpa $ tidak ada penyisipan. Pakai $name di dalam string.',
                'Without $ there is no insertion. Use $name inside the string.',
                '$ がなければ差し込みは起きません。文字列の中で $name を使います。'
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
                'println(17 % 5)'
              ],
              [
                'Operator % menghasilkan sisa bagi, yaitu 2.',
                'The % operator gives the remainder, which is 2.',
                '% 演算子は余り2を返します。'
              ],
              {
                hint: [
                  'Gunakan println dan %.',
                  'Use println and %.',
                  'println と % を使います。'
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
          id: 'kt-u4-l1',
          lvl: 2,
          t: [
            'Fungsi',
            'Functions',
            '関数'
          ],
          x: [
            'Fungsi didefinisikan dengan fun, parameter bertipe di dalam kurung, dan tipe kembalian sesudah nama bila ada. Kata kunci return mengirim nilai keluar. Jebakan umum: println di dalam fungsi hanya menampilkan dan tidak mengembalikan nilai untuk dipakai pemanggil.',
            'A function is defined with fun, typed parameters in parentheses, and a return type after the name when present. The return keyword sends a value out. A common trap: println inside a function only displays and returns no value for the caller to use.',
            '関数は fun で定義し、丸括弧の中に型付き仮引数を書き、戻り値型があれば名前の後に書きます。return キーワードが値を外へ送ります。関数内の println は表示するだけで、呼び出し元が使う戻り値は返さない点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Fungsi add',
                'The add function',
                'add 関数'
              ],
              code: 'fun add(a: Int, b: Int): Int {\n    return a + b\n}\n\nfun main() {\n    println(add(2, 3))\n}'
            }
          ],
          k: [
            [
              [
                'Kata kunci fungsi Kotlin?',
                'Kotlin function keyword?',
                'Kotlin の関数キーワードは?'
              ],
              'fun'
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
                'Posisi tipe kembalian?',
                'Where does the return type go?',
                '戻り値型の位置は?'
              ],
              [
                'Sesudah nama fungsi, sebelum kurung kurawal.',
                'After the function name, before the braces.',
                '関数名の後、波括弧の前です。'
              ]
            ],
            [
              [
                'Beda println dan return?',
                'Difference between println and return?',
                'println と return の違いは?'
              ],
              [
                'println menampilkan; return mengirim nilai ke pemanggil.',
                'println displays; return sends a value to the caller.',
                'println は表示し、return は呼び出し元へ値を送ります。'
              ]
            ],
            [
              [
                'Tipe parameter b pada add?',
                'Type of parameter b in add?',
                'add の仮引数 b の型は?'
              ],
              'Int'
            ],
            [
              [
                'Kesalahan umum: lupa return',
                'Common mistake: missing return',
                'return 忘れ'
              ],
              [
                'Fungsi bertipe Int tanpa return tidak mengembalikan nilai. Tambahkan return a + b.',
                'An Int function without return gives back no value. Add return a + b.',
                'return の無い Int 関数は値を返しません。return a + b を加えます。'
              ]
            ]
          ],
          src: [
            [
              'Kotlin Docs: Functions',
              'https://kotlinlang.org/docs/functions.html'
            ],
            [
              'Kotlin Docs: Basic Syntax',
              'https://kotlinlang.org/docs/basic-syntax.html'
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
                'fun add(a: Int, b: Int): Int {',
                'fun add(a, b): Int {',
                'add(a: Int, b: Int): fun {'
              ],
              0,
              [
                'fun, nama, parameter bertipe, titik dua, tipe kembalian.',
                'fun, name, typed parameters, colon, return type.',
                'fun、名前、型付き仮引数、コロン、戻り値型の順です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: fungsi tanpa return eksplisit mengembalikan Unit.',
                'True or false: a function without an explicit return gives back Unit.',
                '正誤: 明示的な return のない関数は Unit を返す。'
              ],
              true,
              [
                'Kotlin memakai Unit sebagai padanan void untuk fungsi tanpa nilai.',
                'Kotlin uses Unit as the void counterpart for valueless functions.',
                'Kotlin は値のない関数の void 相当として Unit を使います。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'fun add(a: Int, b: Int): Int {\n    return a + b\n}\n\nfun main() {\n    println(add(2, 3))\n}',
              '5',
              [
                'add(2, 3) menghitung 2 + 3 = 5.',
                'add(2, 3) computes 2 + 3 = 5.',
                'add(2, 3) は 2 + 3 = 5 です。'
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
                'fun mul(a: Int, b: Int): Int {',
                '    return a * b',
                '}'
              ],
              [
                'Judul fun diakhiri tipe kembalian, badan berisi return.',
                'The fun header ends with the return type; the body holds return.',
                'fun の見出しは戻り値型で終わり、本体に return を書きます。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang fungsi Kotlin? Pilih semua.',
                'Which statements about Kotlin functions are true? Select all.',
                'Kotlin 関数について正しい文をすべて選んでください。'
              ],
              [
                [
                  'Parameter wajib bertipe.',
                  'Parameters must have types.',
                  '仮引数には型が必須です。'
                ],
                [
                  'Tipe kembalian ditulis sesudah nama dan parameter.',
                  'The return type follows the name and parameters.',
                  '戻り値型は名前と仮引数の後に書きます。'
                ],
                [
                  'println mengembalikan nilai untuk pemanggil.',
                  'println returns a value to the caller.',
                  'println は呼び出し元へ値を返します。'
                ],
                [
                  'return mengirim nilai ke pemanggil.',
                  'return sends a value to the caller.',
                  'return は呼び出し元へ値を送ります。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'println hanya menampilkan; return yang mengirim nilai.',
                'println only displays; return sends the value.',
                'println は表示するだけで、値を送るのは return です。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar fungsi mengembalikan jumlah.',
                'Complete it so the function returns the sum.',
                '関数が合計を返すよう補ってください。'
              ],
              'fun add(a: Int, b: Int): Int {\n    ___ a + b\n}',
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
                'Baris ini salah operator: hasilnya bukan jumlah. Ketuk barisnya.',
                'This line uses the wrong operator: the result is not the sum. Tap the line.',
                '演算子が間違っており合計になりません。その行をタップしてください。'
              ],
              'fun add(a: Int, b: Int): Int {\n    return a - b\n}',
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
                'println(add(2, 3))'
              ],
              [
                'Panggilan add(2, 3) di dalam println menampilkan 5.',
                'The call add(2, 3) inside println displays 5.',
                'println の中で add(2, 3) を呼ぶと5が表示されます。'
              ],
              {
                hint: [
                  'Bungkus panggilan dengan println.',
                  'Wrap the call with println.',
                  '呼び出しを println で囲みます。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
