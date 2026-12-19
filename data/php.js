// PHP — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'php',
  n: 'PHP',
  m: 'PHP',
  d: [
    'Bahasa skrip untuk web yang berjalan di server.',
    'A scripting language for the web running on servers.',
    'サーバーで動く Web 用スクリプト言語です。'
  ],
  doc: [
    [
      'PHP Manual: Variables',
      'https://www.php.net/manual/en/language.variables.php'
    ],
    [
      'PHP Manual: Functions',
      'https://www.php.net/manual/en/language.functions.php'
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
          id: 'php-u1-l1',
          lvl: 1,
          t: [
            'Variabel dan tipe',
            'Variables and types',
            '変数と型'
          ],
          x: [
            'Di PHP variabel dimulai dengan tanda $ dan dibuat lewat assignment tanpa deklarasi tipe. Tipe mengikuti nilai, dan gettype() menunjukkannya saat runtime. Jebakan umum: lupa tanda $ membuat nama dianggap konstanta, bukan variabel.',
            'In PHP a variable starts with the $ sign and is created by assignment with no type declaration. The type follows the value, and gettype() shows it at runtime. A common trap: forgetting the $ makes the name a constant, not a variable.',
            'PHP では変数は $ で始まり、型宣言なしの代入で作られます。型は値に従い、gettype() が実行時にそれを示します。$ を忘れると名前が変数ではなく定数として扱われる点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Variabel PHP',
                'PHP variables',
                'PHP の変数'
              ],
              code: '<?php\n$name = "Alya";\n$age = 17;\necho $age + 1;'
            }
          ],
          k: [
            [
              [
                'Awalan nama variabel PHP?',
                'Prefix of a PHP variable name?',
                'PHP 変数名の接頭辞は?'
              ],
              '$'
            ],
            [
              [
                'Hasil $age + 1 untuk 17?',
                '$age + 1 for 17?',
                '17 の $age + 1 は?'
              ],
              '18'
            ],
            [
              [
                'Fungsi pemeriksa tipe runtime?',
                'Function showing the runtime type?',
                '実行時の型を示す関数は?'
              ],
              'gettype()'
            ],
            [
              [
                'Tipe $name = "Alya"?',
                'Type of $name = "Alya"?',
                '$name = "Alya" の型は?'
              ],
              [
                'string.',
                'string.',
                'string です。'
              ]
            ],
            [
              [
                'Fungsi echo?',
                'What does echo do?',
                'echo の役割は?'
              ],
              [
                'Mencetak teks/nilai ke output.',
                'Prints text/values to output.',
                'テキストや値を出力します。'
              ]
            ],
            [
              [
                'Kesalahan umum: lupa $',
                'Common mistake: forgetting $',
                '$ の忘れという間違い'
              ],
              [
                'age = 17; tanpa $ adalah konstanta, bukan variabel. Tulis $age = 17;.',
                'age = 17; without $ is a constant, not a variable. Write $age = 17;.',
                '$ のない age = 17; は定数です。$age = 17; と書きます。'
              ]
            ]
          ],
          src: [
            [
              'PHP Manual: Variables',
              'https://www.php.net/manual/en/language.variables.php'
            ],
            [
              'PHP Manual: Types',
              'https://www.php.net/manual/en/language.types.intro.php'
            ]
          ],
          e: [
            [
              'c',
              [
                'Baris mana yang benar mendeklarasikan umur 17 di PHP?',
                'Which line correctly declares age 17 in PHP?',
                'PHP で年齢17を宣言する正しい行はどれ?'
              ],
              [
                '$age = 17;',
                'age = 17;',
                'var $age = 17;'
              ],
              0,
              [
                'Variabel PHP diawali $ lalu assignment.',
                'A PHP variable starts with $ followed by assignment.',
                'PHP の変数は $ で始まり、その後代入します。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: tipe variabel PHP mengikuti nilai yang disimpan.',
                'True or false: PHP variable types follow the stored value.',
                '正誤: PHP の変数型は保存された値に従う。'
              ],
              true,
              [
                'PHP bertipe dinamis; ganti nilai berarti ganti tipe binding-nya.',
                'PHP is dynamically typed; a new value means a new binding type.',
                'PHP は動的型付けで、値を替えると束縛の型も替わります。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              '<?php\n$age = 17;\necho $age + 1;',
              '18',
              [
                '$age + 1 menghitung 17 + 1 = 18 dan dicetak echo.',
                '$age + 1 computes 17 + 1 = 18 and echo prints it.',
                '$age + 1 は17 + 1 = 18 で、echo が出力します。'
              ]
            ],
            [
              'o',
              [
                'Susun baris deklarasi $age bernilai 17.',
                'Build the declaration line $age with value 17.',
                '値が17の $age の宣言行を作ってください。'
              ],
              [
                '$age',
                '=',
                '17',
                ';'
              ],
              [
                'Urutan: $nama, =, nilai, titik koma.',
                'Order: $name, =, value, semicolon.',
                '順序は $名前、=、値、セミコロンです。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar mencetak nilai $age.',
                'Complete it so the value of $age is printed.',
                '$age の値が表示されるよう補ってください。'
              ],
              'echo ___;',
              '$age',
              [
                'echo menerima variabel $age untuk dicetak.',
                'echo takes the variable $age to print.',
                'echo は変数 $age を受け取って出力します。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan nilai dengan hasil gettype()-nya.',
                'Match each value with its gettype() result.',
                '各値を gettype() の結果と組み合わせてください。'
              ],
              [
                [
                  '17',
                  '"integer"'
                ],
                [
                  '"halo"',
                  '"string"'
                ],
                [
                  '9.5',
                  '"double"'
                ],
                [
                  'true',
                  '"boolean"'
                ]
              ],
              [
                'gettype mengembalikan integer, string, double, atau boolean sesuai nilai.',
                'gettype returns integer, string, double, or boolean matching the value.',
                'gettype は値に応じて integer、string、double、boolean を返します。'
              ]
            ],
            [
              'bug',
              [
                'Kode ini tidak mencetak 17 karena satu baris kurang tanda $. Ketuk barisnya.',
                'This does not print 17 because one line lacks the $. Tap the line.',
                '$ 不足で行が17を出力しません。その行をタップしてください。'
              ],
              '<?php\nage = 17;\necho $age;',
              2,
              [
                'age tanpa $ adalah konstanta. Tulis $age = 17; untuk variabel.',
                'age without $ is a constant. Write $age = 17; for a variable.',
                '$ のない age は定数です。変数には $age = 17; と書きます。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak $age + 1.',
                'Write one line that prints $age + 1.',
                '$age + 1 を出力する1行を書いてください。'
              ],
              [
                'echo $age + 1;'
              ],
              [
                'echo mencetak hasil $age + 1.',
                'echo prints the result of $age + 1.',
                'echo は $age + 1 の結果を出力します。'
              ],
              {
                hint: [
                  'Awali dengan echo lalu variabelnya.',
                  'Start with echo, then the variable.',
                  'echo で始めて変数を続けます。'
                ]
              }
            ]
          ]
        },
        {
          id: 'php-u1-l2',
          lvl: 1,
          t: [
            'Operator dan konversi',
            'Operators and conversion',
            '演算子と変換'
          ],
          x: [
            'Di PHP titik . menggabungkan string, sedangkan + menjumlahkan angka. Casting (int) mengubah teks angka menjadi int, dan % menghasilkan sisa bagi. Jebakan umum: $age . 1 menggabungkan menjadi string "171", bukan menjumlah menjadi 18, karena titik adalah concat.',
            'In PHP the dot joins strings, while + adds numbers. The (int) cast turns numeric text into an int, and % gives the remainder. A common trap: $age . 1 concatenates into the string "171", not the sum 18, because the dot is concatenation.',
            'PHP では点 . が文字列を連結し、+ が数値を足します。(int) キャストは数値文字列を int に変え、% は剰余を返します。点は連結なので $age . 1 は合計18ではなく文字列 "171" になる点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Concat, cast, dan sisa',
                'Concat, casts, and remainder',
                '連結、キャスト、余り'
              ],
              code: '<?php\necho (int)"42" + 8;\necho 7 % 2;'
            }
          ],
          k: [
            [
              [
                'Operator gabung string di PHP?',
                'String-joining operator in PHP?',
                'PHP の文字列連結演算子は?'
              ],
              '.'
            ],
            [
              [
                'Hasil (int)"42"?',
                'What is (int)"42"?',
                '(int)"42" の結果は?'
              ],
              '42'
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
                'Hasil (int)"42" + 8?',
                'What is (int)"42" + 8?',
                '(int)"42" + 8 の結果は?'
              ],
              '50'
            ],
            [
              [
                'Fungsi intdiv(7, 2)?',
                'What does intdiv(7, 2) return?',
                'intdiv(7, 2) の戻り値は?'
              ],
              '3'
            ],
            [
              [
                'Kesalahan umum: titik untuk jumlah',
                'Common mistake: dot for sum',
                '合計に点を使う間違い'
              ],
              [
                '$age . 1 menyambung string menjadi "171". Untuk jumlah pakai +.',
                '$age . 1 joins into the string "171". Use + for a sum.',
                '$age . 1 は文字列 "171" に連結します。合計には + を使います。'
              ]
            ]
          ],
          src: [
            [
              'PHP Manual: Arithmetic Operators',
              'https://www.php.net/manual/en/language.operators.arithmetic.php'
            ],
            [
              'PHP Manual: Type Juggling',
              'https://www.php.net/manual/en/language.types.type-juggling.php'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa hasil $age . 1 bila $age = 17?',
                'What is $age . 1 when $age = 17?',
                '$age = 17 のとき $age . 1 の結果は?'
              ],
              [
                '18',
                '"171"',
                '16'
              ],
              1,
              [
                'Titik adalah concat string sehingga hasilnya "171".',
                'The dot concatenates strings, giving "171".',
                '点は文字列連結なので結果は "171" です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: (int)"42" mengubah teks menjadi angka 42.',
                'True or false: (int)"42" turns the text into the number 42.',
                '正誤: (int)"42" は文字列を数値42に変える。'
              ],
              true,
              [
                'Casting (int) mengonversi nilai ke int.',
                'The (int) cast converts a value to int.',
                '(int) キャストは値を int に変換します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'echo (int)"42" + 8;',
              '50',
              [
                '(int)"42" menjadi 42, lalu + 8 menghasilkan 50.',
                '(int)"42" becomes 42, then + 8 gives 50.',
                '(int)"42" が42になり、+ 8 で50になります。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar dua teks tergabung menjadi satu.',
                'Complete it so two texts join into one.',
                '2つのテキストが1つに繋がるよう補ってください。'
              ],
              'echo "Halo, " ___ $name;',
              '.',
              [
                'Operator titik menggabungkan string di PHP.',
                'The dot operator joins strings in PHP.',
                '点演算子が PHP で文字列を連結します。'
              ]
            ],
            [
              'o',
              [
                'Susun baris yang mencetak gabungan teks dan nama.',
                'Build the line printing joined text and name.',
                'テキストと名前の連結を出力する行を作ってください。'
              ],
              [
                'echo',
                '"Halo, "',
                '.',
                '$name;'
              ],
              [
                'Titik dirantai di antara bagian-bagian string.',
                'Dots chain the string parts together.',
                '点で文字列の各部分をつなぎます。'
              ],
              {
                distract: [
                  '"Halo, " + $name;'
                ]
              }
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
                  '(int)"42" + 8',
                  '50'
                ],
                [
                  'intdiv(7, 2)',
                  '3'
                ],
                [
                  '"ab" . "cd"',
                  '"abcd"'
                ]
              ],
              [
                '% sisa, cast mengubah teks, intdiv bagi bulat, titik concat.',
                '% is remainder, casts convert text, intdiv is integer division, dot concatenates.',
                '% は余り、キャストは文字列変換、intdiv は整数除算、点は連結です。'
              ]
            ],
            [
              'bug',
              [
                'Kode bertujuan mencetak 18, tetapi tercetak 171. Ketuk baris yang salah operator.',
                'This should print 18 but prints 171. Tap the line with the wrong operator.',
                '18が出るはずが171と出ます。演算子の間違った行をタップしてください。'
              ],
              '<?php\n$age = 17;\necho $age . 1;',
              3,
              [
                'Titik menggabungkan string. Untuk jumlah pakai + bukan ..',
                'The dot concatenates strings. Use + for a sum, not ..',
                '点は文字列を連結します。合計には + を使い、. は使いません。'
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
                'echo 17 % 5;'
              ],
              [
                'Operator % menghasilkan sisa bagi, yaitu 2.',
                'The % operator gives the remainder, which is 2.',
                '% 演算子は余り2を返します。'
              ],
              {
                hint: [
                  'Gunakan echo dan %.',
                  'Use echo and %.',
                  'echo と % を使います。'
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
          id: 'php-u4-l1',
          lvl: 2,
          t: [
            'Fungsi',
            'Functions',
            '関数'
          ],
          x: [
            'Fungsi PHP didefinisikan dengan kata kunci function, parameter di dalam kurung, dan return mengirim nilai keluar. Tanpa return, fungsi mengembalikan null. Jebakan umum: echo di dalam fungsi hanya menampilkan dan tidak mengembalikan nilai untuk dipakai pemanggil.',
            'A PHP function is defined with the function keyword, parameters in parentheses, and return sends a value out. Without return, the function gives back null. A common trap: echo inside a function only displays and returns no value for the caller.',
            'PHP 関数は function キーワードで定義し、丸括弧の中に仮引数を書き、return が値を外へ送ります。return が無いと関数は null を返します。関数内の echo は表示するだけで、呼び出し元が使う戻り値は返さない点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Fungsi add',
                'The add function',
                'add 関数'
              ],
              code: '<?php\nfunction add($a, $b) {\n    return $a + $b;\n}\necho add(2, 3);'
            }
          ],
          k: [
            [
              [
                'Kata kunci fungsi PHP?',
                'PHP function keyword?',
                'PHP の関数キーワードは?'
              ],
              'function'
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
                'Awalan nama kedua parameter?',
                'Prefix of both parameter names?',
                '両仮引数の接頭辞は?'
              ],
              '$'
            ],
            [
              [
                'Nilai fungsi tanpa return?',
                'Value of a function without return?',
                'return のない関数の値は?'
              ],
              'null'
            ],
            [
              [
                'Beda echo dan return?',
                'Difference between echo and return?',
                'echo と return の違いは?'
              ],
              [
                'echo menampilkan; return mengirim nilai ke pemanggil.',
                'echo displays; return sends a value to the caller.',
                'echo は表示し、return は呼び出し元へ値を送ります。'
              ]
            ],
            [
              [
                'Kesalahan umum: lupa return',
                'Common mistake: missing return',
                'return 忘れ'
              ],
              [
                'Fungsi tanpa return menghasilkan null. Tambahkan return $a + $b;.',
                'A function without return produces null. Add return $a + $b;.',
                'return の無い関数は null になります。return $a + $b; を加えます。'
              ]
            ]
          ],
          src: [
            [
              'PHP Manual: Functions',
              'https://www.php.net/manual/en/language.functions.php'
            ],
            [
              'PHP Manual: Variables',
              'https://www.php.net/manual/en/language.variables.php'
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
                'function add($a, $b) {',
                'function add(a, b) {',
                'fun add($a, $b) {'
              ],
              0,
              [
                'function diikuti nama dan parameter berawalan $.',
                'function is followed by the name and $-prefixed parameters.',
                'function の後に名前と $ 付き仮引数が続きます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: fungsi tanpa return mengembalikan null.',
                'True or false: a function without return gives back null.',
                '正誤: return のない関数は null を返す。'
              ],
              true,
              [
                'Akhir fungsi tanpa return secara implisit mengembalikan null.',
                'Reaching the end without return implicitly gives null.',
                'return なしで終わると暗黙に null を返します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'function add($a, $b) {\n    return $a + $b;\n}\necho add(2, 3);',
              '5',
              [
                'add(2, 3) menghitung 2 + 3 = 5 dan dicetak echo.',
                'add(2, 3) computes 2 + 3 = 5 and echo prints it.',
                'add(2, 3) は2 + 3 = 5で、echo が出力します。'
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
                'function mul($a, $b) {',
                '    return $a * $b;',
                '}'
              ],
              [
                'Judul function, badan berisi return hasil kali.',
                'The function header, then a body returning the product.',
                'function の見出しの後に、積を返す本体が続きます。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang fungsi PHP? Pilih semua.',
                'Which statements about PHP functions are true? Select all.',
                'PHP 関数について正しい文をすべて選んでください。'
              ],
              [
                [
                  'Parameter diawali tanda $.',
                  'Parameters start with $.',
                  '仮引数は $ で始まります。'
                ],
                [
                  'return mengirim nilai ke pemanggil.',
                  'return sends a value to the caller.',
                  'return は呼び出し元へ値を送ります。'
                ],
                [
                  'echo mengembalikan nilai untuk pemanggil.',
                  'echo returns a value to the caller.',
                  'echo は呼び出し元へ値を返します。'
                ],
                [
                  'Fungsi tanpa return mengembalikan null.',
                  'A function without return gives back null.',
                  'return の無い関数は null を返します。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'echo hanya menampilkan; return yang mengirim nilai.',
                'echo only displays; return sends the value.',
                'echo は表示するだけで、値を送るのは return です。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar fungsi mengembalikan jumlah.',
                'Complete it so the function returns the sum.',
                '関数が合計を返すよう補ってください。'
              ],
              'function add($a, $b) {\n    ___ $a + $b;\n}',
              'return',
              [
                'return mengirim jumlah ke pemanggil.',
                'return sends the sum to the caller.',
                'return は合計を呼び出し元へ送ります。'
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
                'Fungsi bertujuan mengembalikan jumlah, tetapi echo di luar mencetak kosong. Ketuk baris yang kurang return.',
                'This should return the sum but the outer echo prints nothing. Tap the line missing return.',
                '合計を返すべきですが外の echo は空を出力します。return 不足の行をタップしてください。'
              ],
              '<?php\nfunction add($a, $b) {\n    $a + $b;\n}',
              3,
              [
                'Ekspresi $a + $b dihitung lalu dibuang. Tambahkan return di depannya.',
                'The expression $a + $b is computed and discarded. Add return in front.',
                '式 $a + $b は計算されて捨てられます。前に return を付けます。'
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
                'echo add(2, 3);'
              ],
              [
                'Panggilan add(2, 3) di dalam echo menampilkan 5.',
                'The call add(2, 3) inside echo displays 5.',
                'echo の中で add(2, 3) を呼ぶと5が表示されます。'
              ],
              {
                hint: [
                  'Bungkus panggilan dengan echo.',
                  'Wrap the call with echo.',
                  '呼び出しを echo で囲みます。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
