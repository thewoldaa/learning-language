// Python — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'py',
  n: 'Python',
  m: 'Py',
  d: [
    'Bahasa yang mudah dibaca untuk skrip, data, dan web.',
    'An easy-to-read language for scripts, data, and the web.',
    'スクリプト、データ、Web に使われる読みやすい言語です。'
  ],
  doc: [
    [
      'Python Docs',
      'https://docs.python.org/3/'
    ],
    [
      'Python Tutorial',
      'https://docs.python.org/3/tutorial/'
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
          id: 'py-u1-l1',
          lvl: 1,
          t: [
            'Variabel dan tipe',
            'Variables and types',
            '変数と型'
          ],
          x: [
            'Di Python variabel dibuat dengan assignment tanpa kata kunci tipe, dan tipe mengikuti nilai yang disimpan. Gunakan type(nilai) untuk memeriksa tipe saat runtime. Jebakan umum: nilai baru dengan assignment mengganti binding lama sepenuhnya, termasuk tipenya.',
            'In Python a variable is created by assignment with no type keyword, and the type follows the stored value. Use type(value) to inspect the runtime type. A common trap: a new assignment replaces the old binding completely, including its type.',
            'Python では型キーワードなしで代入により変数が作られ、型は保持される値に従います。実行時の型を調べるには type(値) を使います。新しい代入は型も含め古い束縛を置き換える点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Variabel dan type()',
                'Variables and type()',
                '変数と type()'
              ],
              code: `name = "Alya"\nage = 17\nprint(type(age))  # <class 'int'>`
            }
          ],
          k: [
            [
              [
                'Cara membuat variabel di Python?',
                'How do you create a variable in Python?',
                'Python で変数の作り方は?'
              ],
              [
                'Cukup assignment: age = 17.',
                'Just assign: age = 17.',
                '代入するだけです: age = 17。'
              ]
            ],
            [
              [
                'Fungsi memeriksa tipe runtime?',
                'Function that shows the runtime type?',
                '実行時の型を示す関数は?'
              ],
              'type()'
            ],
            [
              [
                'Tipe age = 17?',
                'Type of age = 17?',
                'age = 17 の型は?'
              ],
              'int'
            ],
            [
              [
                'Hasil age + 1 untuk 17?',
                'age + 1 for 17?',
                '17 の age + 1 は?'
              ],
              '18'
            ],
            [
              [
                'Apakah variabel Python bertipe tetap?',
                'Are Python variables statically typed?',
                'Python の変数は静的型付け?'
              ],
              [
                'Tidak; tipe melekat pada nilai, bukan nama variabel.',
                'No; the type sticks to the value, not the variable name.',
                'いいえ。型は変数名ではなく値に付きます。'
              ]
            ],
            [
              [
                'Kesalahan umum: mengira nama punya tipe tetap',
                'Common mistake: assuming a name keeps its type',
                '名前が型を保持すると勘違いする間違い'
              ],
              [
                'age = 17 lalu age = "tujuh belas" sah karena age kini mengikat string.',
                'age = 17 then age = "tujuh belas" is legal because age now binds a string.',
                'age = 17 の後に age = "tujuh belas" と書いても合法で、age は文字列を束縛します。'
              ]
            ]
          ],
          src: [
            [
              'Python Tutorial: Introduction',
              'https://docs.python.org/3/tutorial/introduction.html'
            ],
            [
              'Python Docs: Built-in Types',
              'https://docs.python.org/3/library/stdtypes.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Baris mana yang benar membuat name berisi teks Alya?',
                'Which line correctly stores the text Alya in name?',
                'name に Alya という文字列を入れる正しい行はどれ?'
              ],
              [
                'name = "Alya"',
                'str name = "Alya";',
                'let name = "Alya"'
              ],
              0,
              [
                'Python cukup assignment tanpa kata kunci tipe.',
                'Python needs only an assignment, with no type keyword.',
                'Python は型キーワード不要で、代入だけで十分です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: type(17) adalah int.',
                'True or false: type(17) is int.',
                '正誤: type(17) は int である。'
              ],
              true,
              [
                '17 adalah bilangan bulat sehingga tipenya int.',
                '17 is an integer, so its type is int.',
                '17 は整数なので型は int です。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini? Ketik persis hasilnya.',
                'What does this code print? Type the exact result.',
                'このコードの出力は? 結果をそのまま入力してください。'
              ],
              'age = 17\nprint(age + 1)',
              '18',
              [
                'age + 1 menghitung 17 + 1 = 18.',
                'age + 1 computes 17 + 1 = 18.',
                'age + 1 は 17 + 1 = 18 です。'
              ],
              {
                hint: [
                  'Perhatikan baris print.',
                  'Watch the print line.',
                  'print の行に注目してください。'
                ]
              }
            ],
            [
              'w',
              [
                'Susun baris yang mencetak tipe age.',
                'Build the line that prints the type of age.',
                'age の型を出力する行を作ってください。'
              ],
              [
                'print (type(age))'
              ],
              [
                'type(age) lalu print menampilkan tipe runtime-nya.',
                'type(age) passed to print shows its runtime type.',
                'type(age) を print に渡すと実行時の型が表示されます。'
              ],
              {
                distract: [
                  'typeof(age)'
                ]
              }
            ],
            [
              'f',
              [
                'Lengkapi agar x menjadi string "7".',
                'Complete it so x becomes the string "7".',
                'x が文字列 "7" になるよう補ってください。'
              ],
              'x = ___("7")',
              'str',
              [
                'str() mengubah nilai menjadi string.',
                'str() converts a value into a string.',
                'str() は値を文字列に変換します。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan nilai dengan tipenya.',
                'Match each value with its type.',
                '各値を型と組み合わせてください。'
              ],
              [
                [
                  '17',
                  'int'
                ],
                [
                  '"halo"',
                  'str'
                ],
                [
                  '3.14',
                  'float'
                ],
                [
                  'True',
                  'bool'
                ]
              ],
              [
                'Angka bulat int, teks str, desimal float, True bool.',
                'Whole numbers are int, text is str, decimals are float, True is bool.',
                '整数は int、テキストは str、小数は float、True は bool です。'
              ]
            ],
            [
              'bug',
              [
                'Kode bertujuan mencetak 18, tetapi error karena age masih string. Ketuk baris yang salah.',
                'This should print 18 but errors because age is still a string. Tap the wrong line.',
                '18が出るはずですが age が文字列のままでエラーになります。間違った行をタップしてください。'
              ],
              'age = "17"\nprint(age + 1)\nprint("selesai")',
              2,
              [
                'String + int tidak bisa. Ubah age menjadi int dengan int(age) lebih dulu.',
                'String + int is not allowed. Convert age with int(age) first.',
                '文字列 + 整数はできません。先に int(age) で変換します。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak tipe dari age.',
                'Write one line that prints the type of age.',
                'age の型を出力する1行を書いてください。'
              ],
              [
                'print(type(age))'
              ],
              [
                'type(age) sebagai argumen print menampilkan tipe runtime.',
                'type(age) as the print argument shows the runtime type.',
                'type(age) を print の引数にすると実行時の型が表示されます。'
              ],
              {
                hint: [
                  'Bungkus age dengan type() di dalam print.',
                  'Wrap age with type() inside print.',
                  'age を print の中で type() で囲みます。'
                ]
              }
            ]
          ]
        },
        {
          id: 'py-u1-l2',
          lvl: 1,
          t: [
            'Operator dan konversi',
            'Operators and conversion',
            '演算子と変換'
          ],
          x: [
            'Operator + menjumlahkan angka atau menyambung string, sedangkan * pada string mengulang teks. Fungsi int(), float(), dan str() mengonversi antar tipe secara eksplisit. Jebakan umum: "5" + 3 menimbulkan TypeError karena string dan int tidak bisa dijumlah langsung.',
            'The + operator adds numbers or joins strings, while * on a string repeats the text. The functions int(), float(), and str() convert between types explicitly. A common trap: "5" + 3 raises TypeError because a string and an int cannot be added directly.',
            '+ 演算子は数値を足すか文字列を連結し、文字列への * はテキストを繰り返します。int()、float()、str() 関数は型間を明示的に変換します。"5" + 3 は文字列と整数を直接足せないため TypeError になる点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Operator dasar',
                'Basic operators',
                '基本の演算子'
              ],
              code: 'print(7 + 2)   # 9\nprint(7 % 2)   # 1\nprint(2 ** 3)  # 8\nprint(int("5") + 3)  # 8'
            }
          ],
          k: [
            [
              [
                'Hasil "5" + "3"?',
                'What is "5" + "3"?',
                '"5" + "3" の結果は?'
              ],
              '"53"'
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
                'Operator pangkat?',
                'The power operator?',
                'べき乗演算子は?'
              ],
              '**'
            ],
            [
              [
                'Hasil int("42")?',
                'What is int("42")?',
                'int("42") の結果は?'
              ],
              '42'
            ],
            [
              [
                'Hasil 7 // 2 (bagi bulat)?',
                'What is 7 // 2 (floor division)?',
                '7 // 2(床除算)の結果は?'
              ],
              '3'
            ],
            [
              [
                'Kesalahan umum: string + int langsung',
                'Common mistake: string + int directly',
                '文字列 + 整数を直接足す間違い'
              ],
              [
                '"5" + 3 menimbulkan TypeError. Konversi dulu dengan int("5").',
                '"5" + 3 raises TypeError. Convert first with int("5").',
                '"5" + 3 は TypeError になります。先に int("5") で変換します。'
              ]
            ]
          ],
          src: [
            [
              'Python Tutorial: Numbers',
              'https://docs.python.org/3/tutorial/introduction.html'
            ],
            [
              'Python Docs: Numeric Types',
              'https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa nilai "5" + 3 di Python?',
                'What is "5" + 3 in Python?',
                'Python で "5" + 3 の値は?'
              ],
              [
                '8',
                'TypeError',
                '"53"'
              ],
              1,
              [
                'String dan int tidak bisa dijumlah; Python menolaknya tanpa konversi.',
                'A string and an int cannot be added; Python rejects it without conversion.',
                '文字列と整数は足せません。変換なしでは Python が拒否します。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: 7 // 2 bernilai 3.',
                'True or false: 7 // 2 is 3.',
                '正誤: 7 // 2 は3である。'
              ],
              true,
              [
                '// adalah pembagian bulat yang membuang pecahan.',
                '// is floor division that discards the fraction.',
                '// は端数を切り捨てる床除算です。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'print(7 % 2, 2 ** 3)',
              '1 8',
              [
                '% memberi sisa 1 dan ** memberi pangkat 8, dipisahkan spasi oleh print.',
                '% gives remainder 1 and ** gives power 8, separated by a space from print.',
                '% は余り1、** は8乗で、print がスペースで区切ります。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar hasilnya angka 8.',
                'Complete it so the result is the number 8.',
                '結果が数値の8になるよう補ってください。'
              ],
              'print(___("5") + 3)',
              'int',
              [
                'int("5") mengubah teks menjadi angka 5 sebelum ditambah 3.',
                'int("5") turns the text into the number 5 before adding 3.',
                'int("5") が文字列を数値5に変えてから3を足します。'
              ]
            ],
            [
              'w',
              [
                'Susun baris yang mengubah teks "42" menjadi int di x.',
                'Build the line converting the text "42" to an int in x.',
                '文字列 "42" を int に変換して x に入れる行を作ってください。'
              ],
              [
                'x = int("42")'
              ],
              [
                'int() mengonversi teks numerik menjadi int.',
                'int() converts numeric text into an int.',
                'int() は数値文字列を int に変換します。'
              ],
              {
                distract: [
                  'str("42")'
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
                  '2 ** 3',
                  '8'
                ],
                [
                  '"ab" * 2',
                  '"abab"'
                ],
                [
                  '7 // 2',
                  '3'
                ]
              ],
              [
                '% sisa, ** pangkat, * pada string mengulang, // bagi bulat.',
                '% is remainder, ** is power, * repeats a string, // is floor division.',
                '% は余り、** はべき乗、文字列への * は繰り返し、// は床除算です。'
              ]
            ],
            [
              'bug',
              [
                'Baris ini menimbulkan TypeError. Ketuk baris yang perlu konversi.',
                'This line raises TypeError. Tap the line needing conversion.',
                'TypeError になります。変換が必要な行をタップしてください。'
              ],
              '# konversi dulu sebelum menjumlah\nprint("5" + 3)\nprint("selesai")',
              2,
              [
                'Konversi "5" menjadi int lebih dulu: int("5") + 3.',
                'Convert "5" to int first: int("5") + 3.',
                '先に "5" を int に変換します: int("5") + 3 です。'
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
        },
        {
          id: 'py-u1-l3',
          lvl: 1,
          t: [
            'String dan f-string',
            'Strings and f-strings',
            '文字列と f-string'
          ],
          x: [
            'String menyimpan teks dan indeksi dimulai dari 0. F-string diawali huruf f dan menyisipkan ekspresi lewat { } sehingga teks mudah dibuat. Jebakan umum: tanpa huruf f, kurung kurawal ditulis apa adanya dan tidak dievaluasi.',
            'A string stores text and indexing starts at 0. An f-string starts with the letter f and inserts expressions via { } so text is easy to build. A common trap: without the f, braces stay literal and are not evaluated.',
            '文字列はテキストを保持し、インデックスは0から始まります。f-string は f で始まり { } で式を差し込むため、テキスト作りが簡単です。f が無いと波括弧はそのままの文字になり、評価されない点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'String dan f-string',
                'Strings and f-strings',
                '文字列と f-string'
              ],
              code: 'name = "Alya"\nprint(len(name))      # 4\nprint(f"Halo, {name}!")  # Halo, Alya!'
            }
          ],
          k: [
            [
              [
                'Fungsi panjang string?',
                'Function for string length?',
                '文字列の長さの関数は?'
              ],
              'len()'
            ],
            [
              [
                'Hasil "kode"[0]?',
                'What is "kode"[0]?',
                '"kode"[0] の結果は?'
              ],
              '"k"'
            ],
            [
              [
                'Awalan f-string?',
                'Prefix of an f-string?',
                'f-string の接頭辞は?'
              ],
              'f'
            ],
            [
              [
                'Hasil f"n={2+3}"?',
                'What does f"n={2+3}" give?',
                'f"n={2+3}" の結果は?'
              ],
              '"n=5"'
            ],
            [
              [
                'Kenapa string bisa diiris s[1:3]?',
                'Why can s[1:3] slice a string?',
                's[1:3] で文字列を切れるのはなぜ?'
              ],
              [
                'Slicing mengambil rentang indeks dari 1 sampai sebelum 3.',
                'Slicing takes the index range from 1 up to before 3.',
                'スライシングはインデックス1から3の直前までを取り出します。'
              ]
            ],
            [
              [
                'Kesalahan umum: f-string tanpa f',
                'Common mistake: f-string without f',
                'f のない f-string の間違い'
              ],
              [
                '"{name}" tanpa f mencetak kurung kurawal apa adanya. Tambahkan f di depan tanda kutip.',
                '"{name}" without f prints the braces literally. Add f before the quotes.',
                'f のない "{name}" は波括弧をそのまま出力します。クォートの前に f を付けます。'
              ]
            ]
          ],
          src: [
            [
              'Python Tutorial: Strings',
              'https://docs.python.org/3/tutorial/introduction.html'
            ],
            [
              'Python Docs: Text Sequence Types',
              'https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa nilai len("kode")?',
                'What is len("kode")?',
                'len("kode") の値は?'
              ],
              [
                '3',
                '4',
                '5'
              ],
              1,
              [
                'len menghitung karakter: k, o, d, e ada empat.',
                'len counts characters: k, o, d, e are four.',
                'len は文字数を数えます: k、o、d、e で4つです。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: "abc"[3] mengembalikan karakter terakhir.',
                'True or false: "abc"[3] returns the last character.',
                '正誤: "abc"[3] は最後の文字を返す。'
              ],
              false,
              [
                'Indeks "abc" hanya 0 sampai 2; indeks 3 di luar jangkauan dan menimbulkan IndexError.',
                'The "abc" indices are only 0 to 2; index 3 is out of range and raises IndexError.',
                '"abc" のインデックスは0から2までだけです。3は範囲外で IndexError になります。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'name = "Alya"\nprint(f"Halo, {name}!")',
              'Halo, Alya!',
              [
                'F-string menyisipkan nilai name ke dalam teks.',
                'The f-string inserts the value of name into the text.',
                'f-string は name の値を文中に差し込みます。'
              ]
            ],
            [
              'w',
              [
                'Susun baris f-string yang mencetak nama di dalam sapaan.',
                'Build the f-string line printing the name in a greeting.',
                '挨拶文の中に名前を差し込む f-string の行を作ってください。'
              ],
              [
                'print (f"Halo, {name}!")'
              ],
              [
                'f di depan kutip mengaktifkan penyisipan { }.',
                'The f before the quotes enables { } insertion.',
                'クォート前の f で { } の差し込みが有効になります。'
              ],
              {
                distract: [
                  'print("Halo, {name}!")'
                ]
              }
            ],
            [
              'f',
              [
                'Lengkapi agar nilai age ikut tercetak.',
                'Complete it so the age value is printed too.',
                'age の値も表示されるよう補ってください。'
              ],
              'print(f"Umur: {___}")',
              'age',
              [
                'Di dalam { } nama variabel dievaluasi lalu disisipkan.',
                'Inside { } the variable name is evaluated then inserted.',
                '{ } の中では変数名が評価され、差し込まれます。'
              ],
              {
                hint: [
                  'Tulis nama variabel tanpa tanda kutip di dalam kurung.',
                  'Write the variable name without quotes inside the braces.',
                  '波括弧の中にクォートなしで変数名を書きます。'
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
                  '"kode"[0]',
                  '"k"'
                ],
                [
                  'len("kode")',
                  '4'
                ],
                [
                  'f"n={7}"',
                  '"n=7"'
                ],
                [
                  '"kode"[1:3]',
                  '"od"'
                ]
              ],
              [
                'Indeks mengambil karakter, len menghitung, f-string menyisipkan, slicing memotong rentang.',
                'Indexing takes a character, len counts, f-strings insert, slicing cuts a range.',
                'インデックスは文字を取り、len は数え、f-string は差し込み、スライシングは範囲を切ります。'
              ]
            ],
            [
              'bug',
              [
                'Nama tidak ikut tercetak, melainkan {name} apa adanya. Ketuk baris yang salah.',
                'The name is not printed; {name} comes out literally. Tap the wrong line.',
                '名前が出ず {name} がそのまま出ます。間違った行をタップしてください。'
              ],
              'name = "Alya"\nprint("Halo, {name}!")\nprint("selesai")',
              2,
              [
                'Tanpa awalan f, kurung tidak dievaluasi. Pakai f"Halo, {name}!".',
                'Without the f prefix, braces are not evaluated. Use f"Halo, {name}!".',
                'f 接頭辞がなければ波括弧は評価されません。f"Halo, {name}!" を使います。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris f-string yang mencetak teks n=7.',
                'Write one f-string line that prints the text n=7.',
                'テキスト n=7 を出力する f-string の1行を書いてください。'
              ],
              [
                'print(f"n={7}")',
                'print(f"n={7}")'
              ],
              [
                'f-string dengan {7} menyisipkan nilai 7 ke teks.',
                'An f-string with {7} inserts the value 7 into the text.',
                '{7} を使う f-string が値7を文字列に差し込みます。'
              ],
              {
                hint: [
                  'Awali f-string dengan f sebelum kutip.',
                  'Start the f-string with f before the quotes.',
                  'f-string はクォート前に f を付けます。'
                ]
              }
            ]
          ]
        }
      ]
    },
    {
      id: 'u3',
      t: [
        'Perulangan',
        'Loops',
        'ループ'
      ],
      ls: [
        {
          id: 'py-u3-l1',
          lvl: 2,
          t: [
            'for dan while',
            'for and while loops',
            'for ループと while ループ'
          ],
          x: [
            'Loop for mengulang elemen dari iterable seperti list atau range. Loop while mengulang selama kondisi true dan cocok bila berhenti tergantung keadaan. Jebakan umum: blok while yang tidak pernah mengubah variabel kondisi akan berjalan selamanya.',
            'A for loop repeats over an iterable such as a list or range. A while loop repeats while its condition is true and suits stopping based on state. A common trap: a while block that never changes the condition variable runs forever.',
            'for ループは list や range などのイテラブルの要素を繰り返します。while ループは条件が true の間繰り返し、状態で止まる場合に向いています。条件変数が変わらない while ブロックは永遠に続く点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Dua bentuk loop',
                'Two loop forms',
                '2つのループ形式'
              ],
              code: 'total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)  # 6'
            },
            {
              t: [
                'while',
                'while',
                'while'
              ],
              code: 'n = 0\nwhile n < 2:\n    n += 1\nprint(n)  # 2'
            }
          ],
          k: [
            [
              [
                'Fungsi range(1, 4)?',
                'What does range(1, 4) give?',
                'range(1, 4) の役割は?'
              ],
              [
                'Bilangan 1, 2, 3 (akhir tidak termasuk).',
                'The numbers 1, 2, 3 (end excluded).',
                '1、2、3(終了値は含まれません)。'
              ]
            ],
            [
              [
                'Hasil total 1+2+3 pada contoh?',
                'Total 1+2+3 in the example?',
                '例の合計1+2+3は?'
              ],
              '6'
            ],
            [
              [
                'Kapan while cocok?',
                'When does while fit?',
                'while が向くのはいつ?'
              ],
              [
                'Bila berhenti tergantung keadaan.',
                'When stopping depends on state.',
                '状態で止まる場合です。'
              ]
            ],
            [
              [
                'Hasil akhir n pada contoh while?',
                'Final n in the while example?',
                'while 例の最後の n は?'
              ],
              '2'
            ],
            [
              [
                'Fungsi indentasi pada blok loop?',
                'Purpose of loop block indentation?',
                'ループブロックのインデントの役割は?'
              ],
              [
                'Menandai baris yang termasuk badan loop.',
                'Marks the lines belonging to the loop body.',
                'ループ本体に属する行を示します。'
              ]
            ],
            [
              [
                'Kesalahan umum: while tanpa kemajuan',
                'Common mistake: while with no progress',
                '進まない while の間違い'
              ],
              [
                'Bila kondisi tidak pernah berubah, loop tidak berhenti. Ubah variabel kondisi di badan loop.',
                'If the condition never changes, the loop never stops. Change the condition variable in the body.',
                '条件が変わらないと止まりません。本体で条件変数を変えます。'
              ]
            ]
          ],
          src: [
            [
              'Python Tutorial: for Statements',
              'https://docs.python.org/3/tutorial/controlflow.html#for-statements'
            ],
            [
              'Python Tutorial: while',
              'https://docs.python.org/3/tutorial/controlflow.html#while-statements'
            ]
          ],
          e: [
            [
              'c',
              [
                'Berapa kali badan for i in range(3) berjalan?',
                'How many times does the body of for i in range(3) run?',
                'for i in range(3) の本体は何回実行される?'
              ],
              [
                '2',
                '3',
                '4'
              ],
              1,
              [
                'range(3) menghasilkan 0, 1, 2 sehingga badan berjalan tiga kali.',
                'range(3) yields 0, 1, 2 so the body runs three times.',
                'range(3) は0、1、2を生むため、本体は3回実行されます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: range(1, 4) berhenti sebelum 4.',
                'True or false: range(1, 4) stops before 4.',
                '正誤: range(1, 4) は4の直前で止まる。'
              ],
              true,
              [
                'Nilai akhir range tidak termasuk, jadi terakhir adalah 3.',
                'The range end is excluded, so the last value is 3.',
                'range の終了値は含まれないため、最後は3です。'
              ]
            ],
            [
              'w',
              [
                'Susun loop yang menjumlah 1 sampai 3.',
                'Put together the loop summing 1 to 3.',
                '1から3まで合計するループを組み立ててください。'
              ],
              [
                'for i in range(1, 4):     total += i'
              ],
              [
                'Kepala for diakhiri titik dua, badan diindentasi.',
                'The for header ends with a colon; the body is indented.',
                'for の見出しはコロンで終わり、本体は字下げします。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              's = 0\nfor i in range(1, 5):\n    s += i\nprint(s)',
              '10',
              [
                'Jumlah 1+2+3+4 adalah 10.',
                'The sum 1+2+3+4 is 10.',
                '1+2+3+4 の合計は10です。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang loop Python? Pilih semua.',
                'Which statements about Python loops are true? Select all.',
                'Python ループについて正しい文をすべて選んでください。'
              ],
              [
                [
                  'for dapat mengulang elemen list.',
                  'for can iterate list elements.',
                  'for は list の要素を繰り返せます。'
                ],
                [
                  'while berjalan selama kondisinya true.',
                  'while runs while its condition is true.',
                  'while は条件が true の間実行されます。'
                ],
                [
                  'Blok loop tidak butuh indentasi.',
                  'Loop blocks need no indentation.',
                  'ループブロックにインデントは要りません。'
                ],
                [
                  'Variabel kondisi while harus berubah agar bisa berhenti.',
                  'The while condition variable must change to stop.',
                  'while の条件変数は止まるために変化しなければなりません。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'Indentasi wajib di Python untuk menandai blok.',
                'Indentation is required in Python to mark blocks.',
                'Python ではブロックを示すインデントが必須です。'
              ]
            ],
            [
              'w',
              [
                'Susun kepala loop for atas range(1, 4).',
                'Build the for loop header over range(1, 4).',
                'range(1, 4) の for ループ見出しを作ってください。'
              ],
              [
                'for i in range(1, 4):'
              ],
              [
                'Struktur: for variabel in iterable lalu titik dua.',
                'Pattern: for variable in iterable, then a colon.',
                '形は for 変数 in イテラブル の後にコロンです。'
              ]
            ],
            [
              'fix',
              [
                'Perbaiki baris range ini agar menyertakan 4.',
                'Fix this range line so 4 is included.',
                '4が含まれるようこの行を修正してください。'
              ],
              'for i in range(1, 4):',
              [
                'for i in range(1, 5):'
              ],
              [
                'Batas akhir tidak termasuk, jadi 5 menghasilkan sampai 4.',
                'The end bound is excluded, so 5 goes up to 4.',
                '終了値は含まれないため、5なら4まで生成されます。'
              ],
              {
                hint: [
                  'Naikkan batas akhir sebesar 1.',
                  'Raise the end bound by 1.',
                  '終了値を1上げます。'
                ]
              }
            ],
            [
              'bug',
              [
                'Loop tidak pernah berhenti. Ketuk baris yang kurang langkah kemajuannya.',
                'The loop never stops. Tap the line missing its progress step.',
                '止まりません。進みステップ不足の行をタップしてください。'
              ],
              'n = 0\nwhile n < 3:\n    print(n)',
              3,
              [
                'n tidak pernah berubah di badan loop. Tambahkan n += 1.',
                'n never changes in the body. Add n += 1.',
                'n が本体で変わりません。n += 1 を加えます。'
              ]
            ]
          ]
        },
        {
          id: 'py-u3-l2',
          lvl: 2,
          t: [
            'range, enumerate, dan list',
            'range, enumerate, and lists',
            'range・enumerate・list'
          ],
          x: [
            'range(a, b) menghasilkan bilangan dari a sampai sebelum b. enumerate memberi indeks dan nilai sekaligus saat loop list. Jebakan umum: range(0, 5) menghasilkan lima nilai, bukan enam, karena batas akhir tidak termasuk.',
            'range(a, b) yields numbers from a up to before b. enumerate gives both the index and the value while looping over a list. A common trap: range(0, 5) yields five values, not six, because the end bound is excluded.',
            'range(a, b) は a から b の直前までの数を生みます。enumerate は list を回しながらインデックスと値を両方与えます。range(0, 5) は終了値が含まれないため6個ではなく5個の値を生む点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'range dan enumerate',
                'range and enumerate',
                'range と enumerate'
              ],
              code: 'for i, name in enumerate(["Alya", "Bimo"]):\n    print(i, name)'
            }
          ],
          k: [
            [
              [
                'Nilai pertama range(2, 5)?',
                'First value of range(2, 5)?',
                'range(2, 5) の最初の値は?'
              ],
              '2'
            ],
            [
              [
                'Jumlah nilai range(0, 5)?',
                'Count of range(0, 5)?',
                'range(0, 5) の個数は?'
              ],
              '5'
            ],
            [
              [
                'Hasil dari enumerate pada elemen pertama?',
                'First enumerate pair?',
                '最初の enumerate ペアは?'
              ],
              '(0, "Alya")'
            ],
            [
              [
                'Fungsi enumerate?',
                'What does enumerate do?',
                'enumerate の役割は?'
              ],
              [
                'Memberi pasangan (indeks, nilai).',
                'Yields (index, value) pairs.',
                '(インデックス, 値) のペアを返します。'
              ]
            ],
            [
              [
                'Langkah range(0, 10, 2)?',
                'Step of range(0, 10, 2)?',
                'range(0, 10, 2) のステップは?'
              ],
              '2'
            ],
            [
              [
                'Kesalahan umum: mengira akhir range termasuk',
                'Common mistake: treating the range end as included',
                'range の終了値を含めると思う間違い'
              ],
              [
                'range(1, 4) berhenti di 3. Untuk menyertakan 4 pakai range(1, 5).',
                'range(1, 4) stops at 3. Use range(1, 5) to include 4.',
                'range(1, 4) は3で止まります。4を含めるには range(1, 5) を使います。'
              ]
            ]
          ],
          src: [
            [
              'Python Docs: range',
              'https://docs.python.org/3/library/functions.html#func-range'
            ],
            [
              'Python Tutorial: Lists',
              'https://docs.python.org/3/tutorial/datastructures.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa nilai terakhir range(1, 4)?',
                'What is the last value of range(1, 4)?',
                'range(1, 4) の最後の値は?'
              ],
              [
                '4',
                '3',
                '1'
              ],
              1,
              [
                'Batas akhir 4 tidak termasuk sehingga terakhir adalah 3.',
                'The end bound 4 is excluded, so the last value is 3.',
                '終了値4は含まれないため、最後は3です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: enumerate mulai dari indeks 0 secara bawaan.',
                'True or false: enumerate starts at index 0 by default.',
                '正誤: enumerate はデフォルトでインデックス0から始まる。'
              ],
              true,
              [
                'Pasangan pertama memakai indeks 0.',
                'The first pair uses index 0.',
                '最初のペアはインデックス0を使います。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'for i, name in enumerate(["Alya", "Bimo"]):\n    print(i, name)',
              '0 Alya\n1 Bimo',
              [
                'Baris pertama 0 Alya, lalu 1 Bimo dari enumerate.',
                'First line 0 Alya, then 1 Bimo from enumerate.',
                '1行目は0 Alya、次は enumerate の1 Bimoです。'
              ],
              {
                hint: [
                  'Tiap ulangan mencetak indeks lalu nama.',
                  'Each iteration prints the index then the name.',
                  '毎回インデックスの後に名前を出力します。'
                ]
              }
            ],
            [
              'w',
              [
                'Susun loop enumerate yang mencetak indeks dan nama.',
                'Put together the enumerate loop printing index and name.',
                'インデックスと名前を出力する enumerate ループを組み立ててください。'
              ],
              [
                'for i, name in enumerate(names):     print(i, name)'
              ],
              [
                'enumerate membungkus list menjadi pasangan indeks dan nilai.',
                'enumerate wraps the list into index-value pairs.',
                'enumerate は list をインデックスと値のペアにします。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar loop berjalan untuk i = 0 sampai 4.',
                'Complete it so the loop runs for i = 0 to 4.',
                'i が0から4まで実行されるよう補ってください。'
              ],
              'for i in range(0, ___):',
              '5',
              [
                'Batas akhir harus 5 karena 5 tidak termasuk.',
                'The end bound must be 5 because 5 is excluded.',
                '終了値は含まれないため、5でなければなりません。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan range dengan nilai terakhirnya.',
                'Match each range with its last value.',
                '各 range を最後の値と組み合わせてください。'
              ],
              [
                [
                  'range(0, 5)',
                  '4'
                ],
                [
                  'range(1, 4)',
                  '3'
                ],
                [
                  'range(0, 10, 2)',
                  '8'
                ]
              ],
              [
                'Nilai terakhir selalu satu langkah sebelum batas akhir.',
                'The last value is always one step before the end bound.',
                '最後の値は、常に終了値の一つ手前です。'
              ]
            ],
            [
              'bug',
              [
                'Loop hanya berjalan untuk 0, 1, 2 padahal seharusnya sampai 3. Ketuk baris range-nya.',
                'The loop runs only for 0, 1, 2 though it should reach 3. Tap the range line.',
                '0、1、2だけで、3まで行くはずが止まります。range の行をタップしてください。'
              ],
              'for i in range(0, 3):\n    print(i)\nprint("selesai")',
              1,
              [
                'Batas akhir 3 tidak termasuk. Pakai range(0, 4).',
                'The end bound 3 is excluded. Use range(0, 4).',
                '終了値3は含まれません。range(0, 4) を使います。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris loop for atas range(3).',
                'Write one for-loop line over range(3).',
                'range(3) の for ループ見出しを1行で書いてください。'
              ],
              [
                'for i in range(3):'
              ],
              [
                'Struktur for i in range(3): menghasilkan 0, 1, 2.',
                'The pattern for i in range(3): yields 0, 1, 2.',
                'for i in range(3): という形で0、1、2を生みます。'
              ],
              {
                hint: [
                  'Tulis for, nama variabel, in, range.',
                  'Write for, a variable name, in, range.',
                  'for、変数名、in、range の順に書きます。'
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
          id: 'py-u4-l1',
          lvl: 2,
          t: [
            'Fungsi dan return',
            'Functions and return',
            '関数と return'
          ],
          x: [
            'Fungsi didefinisikan dengan def, parameter di dalam kurung, dan badan terindentasi. Kata kunci return mengirim nilai keluar; tanpa return, fungsi mengembalikan None. Jebakan umum: print di dalam fungsi hanya menampilkan, tidak mengembalikan nilai untuk dipakai pemanggil.',
            'A function is defined with def, parameters in parentheses, and an indented body. The return keyword sends a value out; without return, the function gives back None. A common trap: print inside a function only displays, it does not return a value for the caller to use.',
            '関数は def で定義し、仮引数を丸括弧に入れ、本体を字下げします。return キーワードが値を外に送り、return が無いと関数は None を返します。関数内の print は表示するだけで、呼び出し元が使う戻り値は返さない点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Fungsi dasar',
                'Basic functions',
                '基本の関数'
              ],
              code: 'def add(a, b):\n    return a + b\n\nprint(add(2, 3))  # 5'
            }
          ],
          k: [
            [
              [
                'Kata kunci mendefinisikan fungsi?',
                'Keyword defining a function?',
                '関数を定義するキーワードは?'
              ],
              'def'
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
                'Nilai fungsi tanpa return?',
                'Value of a function without return?',
                'return のない関数の値は?'
              ],
              'None'
            ],
            [
              [
                'Bedanya print dan return?',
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
                'Hasil add("2", 3) dengan argumen teks?',
                'add("2", 3) with a text argument?',
                'テキスト引数での add("2", 3) は?'
              ],
              [
                'TypeError: int + str tidak bisa.',
                'TypeError: int + str is not allowed.',
                'TypeError: int + str はできません。'
              ]
            ],
            [
              [
                'Kesalahan umum: lupa indentasi badan fungsi',
                'Common mistake: forgetting body indentation',
                '関数本体の字下げ忘れ'
              ],
              [
                'Baris sesudah def tanpa indentasi menimbulkan IndentationError.',
                'A line after def without indentation raises IndentationError.',
                'def の後の行の字下げが無いと IndentationError になります。'
              ]
            ]
          ],
          src: [
            [
              'Python Tutorial: Defining Functions',
              'https://docs.python.org/3/tutorial/controlflow.html#defining-functions'
            ],
            [
              'Python Docs: Functions',
              'https://docs.python.org/3/tutorial/controlflow.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Dengan def add(a, b): return a + b, berapa add(2, 3)?',
                'With def add(a, b): return a + b, what is add(2, 3)?',
                'def add(a, b): return a + b のとき add(2, 3) は?'
              ],
              [
                '5',
                '"23"',
                'None'
              ],
              0,
              [
                'Dua int dijumlahkan oleh + menjadi 5.',
                '+ adds two ints into 5.',
                '+ は2つの整数を足して5にします。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: fungsi tanpa return mengembalikan None.',
                'True or false: a function without return gives back None.',
                '正誤: return のない関数は None を返す。'
              ],
              true,
              [
                'Akhir fungsi tanpa return secara implisit mengembalikan None.',
                'Reaching the end without return implicitly gives None.',
                'return なしで終わると暗黙に None を返します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'def mul(a, b):\n    return a * b\n\nprint(mul(3, 4))',
              '12',
              [
                'mul(3, 4) menghitung 3 * 4 = 12.',
                'mul(3, 4) computes 3 * 4 = 12.',
                'mul(3, 4) は 3 * 4 = 12 です。'
              ]
            ],
            [
              'w',
              [
                'Susun definisi fungsi total yang mengembalikan jumlah.',
                'Put together the total function definition returning the sum.',
                '合計を返す関数 total の定義を組み立ててください。'
              ],
              [
                'def total(a, b):     return a + b'
              ],
              [
                'Judul def berujung titik dua dan badan terindentasi.',
                'The def header ends with a colon and the body is indented.',
                'def の見出しはコロンで終わり、本体は字下げします。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar fungsi mengembalikan a + b.',
                'Complete it so the function returns a + b.',
                '関数が a + b を返すよう補ってください。'
              ],
              'def add(a, b):\n    ___ a + b',
              'return',
              [
                'return mengirim nilai a + b ke pemanggil.',
                'return sends the value a + b to the caller.',
                'return は値 a + b を呼び出し元へ送ります。'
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
              'm',
              [
                'Pasangkan istilah fungsi dengan artinya.',
                'Match each function term with its meaning.',
                '関数の用語を意味と組み合わせてください。'
              ],
              [
                [
                  'def',
                  [
                    'mulai definisi fungsi',
                    'starts a function definition',
                    '関数の定義を始める'
                  ]
                ],
                [
                  'return',
                  [
                    'mengirim nilai keluar',
                    'sends a value out',
                    '値を外に送る'
                  ]
                ],
                [
                  'parameter',
                  [
                    'nama di definisi',
                    'name in the definition',
                    '定義側の名前'
                  ]
                ],
                [
                  'argumen',
                  [
                    'nilai saat dipanggil',
                    'value at call time',
                    '呼び出し時の値'
                  ]
                ]
              ],
              [
                'def mendefinisikan, return mengirim, parameter di definisi, argumen saat dipanggil.',
                'def defines, return sends, parameters live in the definition, arguments at the call.',
                'def は定義し、return は送り、仮引数は定義側、実引数は呼び出し時です。'
              ]
            ],
            [
              'bug',
              [
                'Fungsi bertujuan mengembalikan jumlah, tetapi pemanggil menerima None. Ketuk baris yang salah.',
                'This should return the sum but the caller gets None. Tap the wrong line.',
                '合計を返すべきですが呼び出し元は None を受け取ります。間違った行をタップしてください。'
              ],
              'def add(a, b):\n    print(a + b)\n\nprint(add(2, 3))',
              2,
              [
                'print hanya menampilkan. Pakai return a + b agar pemanggil menerima 5.',
                'print only displays. Use return a + b so the caller receives 5.',
                'print は表示するだけです。return a + b を使えば呼び出し元が5を受け取ります。'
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
                  'Bungkus panggilan fungsi dengan print.',
                  'Wrap the function call with print.',
                  '関数の呼び出しを print で囲みます。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
