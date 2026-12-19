// Dart — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'dart',
  n: 'Dart',
  m: 'Dt',
  d: [
    'Bahasa Flutter untuk aplikasi multiplatform.',
    'The Flutter language for multiplatform apps.',
    'マルチプラットフォームアプリ向け Flutter 言語です。'
  ],
  doc: [
    [
      'Dart Language: Variables',
      'https://dart.dev/language/variables'
    ],
    [
      'Dart Language: Functions',
      'https://dart.dev/language/functions'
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
          id: 'dart-u1-l1',
          lvl: 1,
          t: [
            'Variabel var dan final',
            'var and final variables',
            'var と final の変数'
          ],
          x: [
            'Di Dart var membuat variabel yang bisa berubah, sedangkan final membuat variabel yang hanya bisa diisi sekali. Tipe biasanya disimpulkan dari nilai awal. Jebakan umum: mengisi final dua kali menimbulkan error kompilasi karena final hanya boleh satu kali assignment.',
            'In Dart var creates a changeable variable, while final creates a variable assigned only once. Types are usually inferred from the initial value. A common trap: assigning a final twice is a compile error because final allows only one assignment.',
            'Dart では var が変更可能な変数を作り、final は1回だけ代入できる変数を作ります。型は通常、初期値から推測されます。final への2回目の代入は1回だけ許可されるためコンパイルエラーになる点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'var dan final',
                'var and final',
                'var と final'
              ],
              code: "void main() {\n  final name = 'Alya';\n  var age = 17;\n  age += 1;\n  print(age);\n}"
            }
          ],
          k: [
            [
              [
                'final bisa diisi dua kali?',
                'Can a final be assigned twice?',
                'final は2回代入できる?'
              ],
              [
                'Tidak; final hanya sekali.',
                'No; final is assigned only once.',
                'いいえ。final は1回だけです。'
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
                'Kesalahan umum: mengisi final dua kali',
                'Common mistake: assigning final twice',
                'final への2回目の代入という間違い'
              ],
              [
                'final age = 17 lalu age = 18 gagal kompilasi. Pakai var bila harus berubah.',
                'final age = 17 then age = 18 fails compilation. Use var when it must change.',
                'final age = 17 の後に age = 18 とすると失敗します。変える場合は var を使います。'
              ]
            ]
          ],
          src: [
            [
              'Dart Language: Variables',
              'https://dart.dev/language/variables'
            ],
            [
              'Dart Language: Basics',
              'https://dart.dev/language'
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
                'var age = 17;',
                'final age = 17;',
                'age := 17;'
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
                'Benar atau salah: final bisa di-assign ulang seperti var.',
                'True or false: a final can be reassigned like a var.',
                '正誤: final は var のように再代入できる。'
              ],
              false,
              [
                'final hanya boleh diisi sekali; var yang bisa berubah.',
                'final may be assigned only once; var is the changeable one.',
                'final は1回だけ代入でき、変わるのは var です。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'void main() {\n  var age = 17;\n  age += 1;\n  print(age);\n}',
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
                '17',
                ';'
              ],
              [
                'Urutan: var, nama, =, nilai, titik koma.',
                'Order: var, name, =, value, semicolon.',
                '順序は var、名前、=、値、セミコロンです。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar name hanya bisa diisi sekali.',
                'Complete it so name can be assigned only once.',
                'name が1回だけ代入できるよう補ってください。'
              ],
              "___ name = 'Alya';",
              'final',
              [
                'final membatasi variabel pada satu kali assignment.',
                'final limits the variable to one assignment.',
                'final は変数を1回の代入に制限します。'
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
                  'final',
                  [
                    'hanya sekali diisi',
                    'assigned only once',
                    '1回だけ代入'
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
                'final sekali isi, var berubah, print menampilkan.',
                'final is assign-once, var changes, print displays.',
                'final は1回限りの代入、var は変更可能、print は表示します。'
              ]
            ],
            [
              'bug',
              [
                'Kode ini gagal kompilasi karena satu baris mengisi final dua kali. Ketuk barisnya.',
                'This fails to compile because one line assigns a final twice. Tap the line.',
                'final への2回目の代入がありコンパイルに失敗します。その行をタップしてください。'
              ],
              'void main() {\n  final age = 17;\n  age = 18;\n  print(age);\n}',
              3,
              [
                'age adalah final sehingga hanya boleh satu kali assignment. Ubah menjadi var.',
                'age is final so only one assignment is allowed. Change it to var.',
                'age は final なので代入は1回だけです。var に変えます。'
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
                'print(age + 1);'
              ],
              [
                'print mencetak hasil age + 1.',
                'print prints the result of age + 1.',
                'print は age + 1 の結果を出力します。'
              ],
              {
                hint: [
                  'Awali dengan print lalu kurung.',
                  'Start with print, then parentheses.',
                  'print で始めて丸括弧を続けます。'
                ]
              }
            ]
          ]
        },
        {
          id: 'dart-u1-l2',
          lvl: 1,
          t: [
            'Interpolasi string dan operator',
            'String interpolation and operators',
            '文字列補間と演算子'
          ],
          x: [
            'Interpolasi string menyisipkan nilai dengan $name atau ekspresi ${} di dalam string. int.parse mengubah teks angka menjadi int, dan % menghasilkan sisa bagi. Jebakan umum: menulis {name} tanpa $ mencetak kurung kurawal apa adanya karena tidak ada penyisipan.',
            'String interpolation inserts values with $name or a ${} expression inside a string. int.parse turns numeric text into an int, and % gives the remainder. A common trap: writing {name} without $ prints the braces literally because nothing is inserted.',
            '文字列補間は文字列の中で $name や ${} の式で値を差し込みます。int.parse は数値文字列を int に変え、% は剰余を返します。$ なしで {name} と書くと差し込みが起きず波括弧がそのまま出力される点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Interpolasi dan parse',
                'Interpolation and parsing',
                '補間と変換'
              ],
              code: 'void main() {\n' +
                "  final name = 'Alya';\n" +
                "  print('Halo, $name!');\n" +
                "  print(int.parse('42') + 8);\n" +
                '}'
            }
          ],
          k: [
            [
              [
                'Hasil "Halo, $name!" untuk Alya?',
                'Result for Alya?',
                'Alya のときの結果は?'
              ],
              '"Halo, Alya!"'
            ],
            [
              [
                'Fungsi int.parse("42")?',
                'What does int.parse("42") do?',
                'int.parse("42") の役割は?'
              ],
              [
                'Mengubah teks angka menjadi int 42.',
                'Converts numeric text to the int 42.',
                '数値文字列を int の42に変換します。'
              ]
            ],
            [
              [
                'Hasil int.parse("42") + 8?',
                'What is int.parse("42") + 8?',
                'int.parse("42") + 8 の結果は?'
              ],
              '50'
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
                'Operator sisa bagi?',
                'The remainder operator?',
                '剰余演算子は?'
              ],
              '%'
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
              'Dart Language: Strings',
              'https://dart.dev/language/strings'
            ],
            [
              'Dart Language: Operators',
              'https://dart.dev/language/operators'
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
                "print('Halo, $name!');",
                "print('Halo, name!');",
                "print('Halo, {name}!');"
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
              "final name = 'Alya';\nprint('Halo, $name!');",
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
              "print('Umur: ${___}');",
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
                'Tulis satu baris yang mengubah teks "42" menjadi int lalu tambah 8 di dalam print.',
                'Write one line parsing "42" plus 8 inside print.',
                '文字列 "42" を変換して8を足し print する1行を書いてください。'
              ],
              [
                "print(int.parse('42') + 8);"
              ],
              [
                'int.parse menghasilkan int yang bisa dijumlah 8.',
                'int.parse returns an int that can add 8.',
                'int.parse は8を足せる int を返します。'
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
                  '7 % 2',
                  '1'
                ],
                [
                  "int.parse('42') + 8",
                  '50'
                ],
                [
                  '7 ~/ 2',
                  '3'
                ]
              ],
              [
                '% sisa, parse mengubah teks, ~/ bagi bulat.',
                '% is remainder, parse converts text, ~/ is integer division.',
                '% は余り、parse は文字列変換、~/ は整数除算です。'
              ]
            ],
            [
              'bug',
              [
                'Nama tidak ikut tercetak, melainkan {name} apa adanya. Ketuk baris yang salah.',
                'The name is not printed; {name} appears literally. Tap the wrong line.',
                '名前が出ず {name} がそのまま出ます。間違った行をタップしてください。'
              ],
              "void main() {\n  final name = 'Alya';\n  print('Halo, {name}!');\n}",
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
                'print(17 % 5);'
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
          id: 'dart-u4-l1',
          lvl: 2,
          t: [
            'Fungsi',
            'Functions',
            '関数'
          ],
          x: [
            'Fungsi Dart didefinisikan dengan tipe kembalian, nama, dan parameter bertipe di dalam kurung, misalnya int add(int a, int b). Kata kunci return mengirim nilai keluar. Jebakan umum: print di dalam fungsi hanya menampilkan dan tidak mengembalikan nilai untuk dipakai pemanggil.',
            'A Dart function is defined with a return type, a name, and typed parameters in parentheses, e.g. int add(int a, int b). The return keyword sends a value out. A common trap: print inside a function only displays and returns no value for the caller.',
            'Dart 関数は戻り値型、名前、丸括弧内の型付き仮引数で定義します。たとえば int add(int a, int b) です。return キーワードが値を外へ送ります。関数内の print は表示するだけで、呼び出し元が使う戻り値は返さない点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Fungsi add',
                'The add function',
                'add 関数'
              ],
              code: 'int add(int a, int b) {\n  return a + b;\n}\n\nvoid main() {\n  print(add(2, 3));\n}'
            }
          ],
          k: [
            [
              [
                'Bentuk definisi fungsi add?',
                'Shape of the add definition?',
                'add 定義の形は?'
              ],
              [
                'int add(int a, int b) — tipe, nama, parameter',
                'int add(int a, int b) — type, name, parameters',
                'int add(int a, int b) — 型、名前、引数'
              ]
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
                'Sebelum nama fungsi.',
                'Before the function name.',
                '関数名の前です。'
              ]
            ],
            [
              [
                'Beda print dan return?',
                'Difference between print and return?',
                'print と return の違いは?'
              ],
              [
                'print menampilkan; return mengirim nilai ke pemanggil.',
                'print displays; return sends a value to the caller.',
                'print は表示し、return は呼び出し元へ値を送ります。'
              ]
            ],
            [
              [
                'Tipe parameter b pada add?',
                'Type of parameter b in add?',
                'add の仮引数 b の型は?'
              ],
              'int'
            ],
            [
              [
                'Kesalahan umum: lupa return',
                'Common mistake: missing return',
                'return 忘れ'
              ],
              [
                'Fungsi bertipe int tanpa return tidak mengembalikan nilai. Tambahkan return a + b;.',
                'An int function without return gives back no value. Add return a + b;.',
                'return の無い int 関数は値を返しません。return a + b; を加えます。'
              ]
            ]
          ],
          src: [
            [
              'Dart Language: Functions',
              'https://dart.dev/language/functions'
            ],
            [
              'Dart Language: Variables',
              'https://dart.dev/language/variables'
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
                'int add(int a, int b) {',
                'add int(int a, int b) {',
                'fun add(int a, int b) {'
              ],
              0,
              [
                'Tipe kembalian, nama, lalu parameter bertipe.',
                'Return type, name, then typed parameters.',
                '戻り値型、名前、そして型付き仮引数の順です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: fungsi void tidak mengembalikan nilai.',
                'True or false: a void function returns no value.',
                '正誤: void 関数は値を返さない。'
              ],
              true,
              [
                'void menandai fungsi tanpa nilai kembalian, seperti main.',
                'void marks a function with no return value, like main.',
                'void は main のように戻り値の無い関数を示します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'int add(int a, int b) {\n  return a + b;\n}\n\nvoid main() {\n  print(add(2, 3));\n}',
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
                'int mul(int a, int b) {',
                '  return a * b;',
                '}'
              ],
              [
                'Tipe kembalian, nama, parameter, lalu return.',
                'Return type, name, parameters, then return.',
                '戻り値型、名前、仮引数、そして return です。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang fungsi Dart? Pilih semua.',
                'Which statements about Dart functions are true? Select all.',
                'Dart 関数について正しい文をすべて選んでください。'
              ],
              [
                [
                  'Parameter wajib bertipe.',
                  'Parameters must have types.',
                  '仮引数には型が必須です。'
                ],
                [
                  'Tipe kembalian ditulis sebelum nama fungsi.',
                  'The return type precedes the function name.',
                  '戻り値型は関数名の前に書きます。'
                ],
                [
                  'print mengembalikan nilai untuk pemanggil.',
                  'print returns a value to the caller.',
                  'print は呼び出し元へ値を返します。'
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
                'print hanya menampilkan; return yang mengirim nilai.',
                'print only displays; return sends the value.',
                'print は表示するだけで、値を送るのは return です。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar fungsi mengembalikan jumlah.',
                'Complete it so the function returns the sum.',
                '関数が合計を返すよう補ってください。'
              ],
              'int add(int a, int b) {\n  ___ a + b;\n}',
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
              'int add(int a, int b) {\n  return a - b;\n}',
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
                'print(add(2, 3));'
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
