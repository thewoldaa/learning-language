// JavaScript — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'js',
  n: 'JavaScript',
  m: 'JS',
  d: [
    'Bahasa web. Jalan di browser dan server.',
    'The language of the web. Runs in browsers and on servers.',
    'Web の言語。ブラウザでもサーバーでも動きます。'
  ],
  doc: [
    [
      'MDN JavaScript',
      'https://developer.mozilla.org/docs/Web/JavaScript'
    ],
    [
      'javascript.info',
      'https://javascript.info'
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
          id: 'js-u1-l1',
          t: [
            'Variabel dan tipe',
            'Variables and types',
            '変数と型'
          ],
          lvl: 1,
          x: [
            'Pakai const untuk nilai yang tidak diganti dan let untuk nilai yang berubah. Hindari var.',
            'Use const for values that never change and let for values that do. Avoid var.',
            '変更しない値には const、変更する値には let を使います。var は避けましょう。'
          ],
          c: `const name = 'Alya';\nlet score = 0;\nscore += 10;\nconsole.log(typeof score); // "number"`,
          k: [
            [
              [
                'Beda const dan let?',
                'const vs let?',
                'const と let の違いは?'
              ],
              [
                'const tidak bisa di-assign ulang, let bisa.',
                'const cannot be reassigned, let can.',
                'const は再代入できず、let はできます。'
              ]
            ],
            [
              [
                'Hasil typeof 42?',
                'What does typeof 42 return?',
                'typeof 42 の結果は?'
              ],
              '"number"'
            ],
            [
              [
                '=== vs ==',
                '=== vs ==',
                '=== と == の違い'
              ],
              [
                '=== membandingkan nilai dan tipe tanpa konversi.',
                '=== compares value and type without conversion.',
                '=== は型変換なしで値と型を比較します。'
              ]
            ],
            [
              [
                'Kenapa var sebaiknya dihindari?',
                'Why should you avoid var?',
                'var を避けるべき理由は?'
              ],
              [
                'var memiliki scope fungsi dan terangkat (hoisting) sehingga mudah menimbulkan bug. Pakai const atau let.',
                'var has function scope and hoisting, which easily causes bugs. Use const or let.',
                'var は関数スコープで巻き上げられるためバグの原因になります。const か let を使いましょう。'
              ]
            ],
            [
              [
                'Hasil typeof "halo"?',
                'What does typeof "halo" return?',
                'typeof "halo" の結果は?'
              ],
              '"string"'
            ],
            [
              [
                'Kesalahan umum: mengubah nilai const',
                'Common mistake: reassigning a const',
                'よくある間違い: const の再代入'
              ],
              [
                'const a = 1; lalu a = 2; menimbulkan TypeError. Jika harus berubah, pakai let.',
                'const a = 1; then a = 2; throws a TypeError. If it must change, use let.',
                'const a = 1; の後に a = 2; とすると TypeError になります。変える必要がある場合は let を使いましょう。'
              ]
            ]
          ],
          src: [
            [
              'MDN JavaScript',
              'https://developer.mozilla.org/docs/Web/JavaScript'
            ],
            [
              'javascript.info',
              'https://javascript.info'
            ]
          ],
          e: [
            [
              'c',
              [
                'Mana yang menimbulkan error?',
                'Which one causes an error?',
                'エラーになるのはどれ?'
              ],
              [
                'let a = 1; a = 2;',
                'const a = 1; a = 2;',
                'let a; a = 1;'
              ],
              1,
              [
                'const tidak boleh di-assign ulang.',
                'const cannot be reassigned.',
                'const は再代入できません。'
              ]
            ],
            [
              'o',
              [
                'Susun konstanta age bernilai 17.',
                'Build a constant named age with value 17.',
                '値が 17 の定数 age を作ってください。'
              ],
              [
                'const',
                'age',
                '=',
                '17',
                ';'
              ],
              [
                'Urutan: kata kunci, nama, sama dengan, nilai.',
                'Order: keyword, name, equals, value.',
                '順序: キーワード、名前、=、値。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar score bisa diubah.',
                'Complete it so score can change.',
                'score を変更できるようにしてください。'
              ],
              '___ score = 0;',
              'let',
              [
                'let untuk variabel yang nilainya berubah.',
                'let is for variables that change.',
                '値が変わる変数には let を使います。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: typeof null menghasilkan "object".',
                'True or false: typeof null gives "object".',
                '正誤: typeof null は "object" になる。'
              ],
              true,
              [
                'Ini perilaku lama JavaScript yang dipertahankan demi kompatibilitas.',
                'This is long-standing JavaScript behavior kept for compatibility.',
                'これは互換性のため保たれている古い動作です。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'let score = 5;\nscore += 3;\nconsole.log(score);',
              '8',
              [
                'score mulai 5 lalu ditambah 3 sehingga menjadi 8.',
                'score starts at 5 and then gains 3, becoming 8.',
                'score は 5 から始まり 3 増えて 8 になります。'
              ],
              {
                hint: [
                  'Perhatikan baris score += 3.',
                  'Watch the line score += 3.',
                  'score += 3 の行に注目してください。'
                ]
              }
            ],
            [
              'ms',
              [
                'Mana deklarasi yang valid? Pilih semua.',
                'Which declarations are valid? Select all.',
                '有効な宣言をすべて選んでください。'
              ],
              [
                'const a = 1;',
                'let a = 1;',
                'const b;',
                'let 1a = 2;'
              ],
              [
                0,
                1
              ],
              [
                'const wajib punya nilai awal dan nama tidak boleh mulai dengan angka.',
                'const must have an initial value and a name cannot start with a digit.',
                'const には初期値が必要で、名前は数字で始まれません。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan kata kunci dengan artinya.',
                'Match each keyword with its meaning.',
                'キーワードと意味を組み合わせてください。'
              ],
              [
                [
                  'const',
                  [
                    'tidak bisa di-assign ulang',
                    'cannot be reassigned',
                    '再代入できない'
                  ]
                ],
                [
                  'let',
                  [
                    'bisa di-assign ulang',
                    'can be reassigned',
                    '再代入できる'
                  ]
                ],
                [
                  'typeof',
                  [
                    'menanyakan tipe nilai',
                    'asks the type of a value',
                    '値の型を調べる'
                  ]
                ]
              ],
              [
                'const untuk nilai tetap, let untuk nilai yang berubah, typeof untuk memeriksa tipe.',
                'Use const for fixed values, let for changing values, and typeof to inspect types.',
                'const は固定値、let は変化する値、typeof は型の確認に使います。'
              ]
            ],
            [
              'bug',
              [
                'score seharusnya menjadi 10 tetapi tetap tercetak 0. Ketuk baris yang salah.',
                'score should become 10 but still prints 0. Tap the wrong line.',
                'score は 10 になるはずが 0 と出力されます。間違った行をタップしてください。'
              ],
              'let score = 0;\nscore === 10;\nconsole.log(score);',
              2,
              [
                '=== hanya membandingkan, tidak mengubah nilai. Pakai = untuk assignment.',
                '=== only compares; it does not change the value. Use = for assignment.',
                '=== は比較だけで値を変えません。代入には = を使います。'
              ],
              {
                hint: [
                  'Baris mana yang mencoba mengubah score?',
                  'Which line tries to change score?',
                  'score を変えようとしている行はどれですか?'
                ]
              }
            ]
          ]
        },
        {
          id: 'js-u1-l2',
          t: [
            'Operator dan konversi tipe',
            'Operators and type conversion',
            '演算子と型変換'
          ],
          lvl: 1,
          x: [
            'Operator aritmatika bekerja pada angka, tetapi + juga menyambung string. JavaScript mengonversi tipe secara otomatis pada beberapa operator, jadi gunakan === dan konversi eksplisit seperti Number() agar hasilnya mudah diprediksi.',
            'Arithmetic operators work on numbers, but + also joins strings. JavaScript converts types automatically for some operators, so use === and explicit conversions like Number() to keep results predictable.',
            '算術演算子は数値に使いますが、+ は文字列の連結にも使われます。JavaScript は一部の演算子で自動的に型変換するため、=== と Number() のような明示的な変換で結果を予測しやすくしましょう。'
          ],
          c: [
            {
              t: [
                'Operator dasar',
                'Basic operators',
                '基本の演算子'
              ],
              code: 'console.log(7 + 2);   // 9\nconsole.log(7 % 2);   // 1\nconsole.log(2 ** 3);  // 8'
            },
            {
              t: [
                'Konversi tipe',
                'Type conversion',
                '型変換'
              ],
              code: 'console.log("5" + 3);          // "53"\n' +
                'console.log("5" - 3);          // 2\n' +
                'console.log(Number("5") + 3);  // 8'
            }
          ],
          k: [
            [
              [
                'Hasil ekspresi "5" + 3?',
                'What is the result of "5" + 3?',
                '式 "5" + 3 の結果は?'
              ],
              [
                '"53". Operator + menyambung string jika salah satu sisi berupa string.',
                '"53". The + operator joins strings if either side is a string.',
                '"53"。どちらかが文字列なら + は連結します。'
              ]
            ],
            [
              [
                'Hasil ekspresi "5" - 3?',
                'What is the result of "5" - 3?',
                '式 "5" - 3 の結果は?'
              ],
              [
                '2. Operator - selalu mengonversi operand ke angka.',
                '2. The - operator always converts operands to numbers.',
                '2。- はオペランドを常に数値に変換します。'
              ]
            ],
            [
              [
                'Fungsi operator %?',
                'What does the % operator do?',
                '% 演算子の役割は?'
              ],
              [
                'Menghasilkan sisa bagi (modulo).',
                'Gives the remainder (modulo).',
                '剰余(モジュロ)を返します。'
              ]
            ],
            [
              [
                'Fungsi operator **?',
                'What does the ** operator do?',
                '** 演算子の役割は?'
              ],
              [
                'Pemangkatan: 2 ** 3 bernilai 8.',
                'Exponentiation: 2 ** 3 is 8.',
                'べき乗: 2 ** 3 は 8 です。'
              ]
            ],
            [
              [
                'Hasil Number("abc")?',
                'What does Number("abc") return?',
                'Number("abc") の結果は?'
              ],
              'NaN'
            ],
            [
              [
                'Hasil typeof NaN?',
                'What does typeof NaN return?',
                'typeof NaN の結果は?'
              ],
              '"number"'
            ]
          ],
          src: [
            [
              'MDN: Expressions and operators',
              'https://developer.mozilla.org/docs/Web/JavaScript/Guide/Expressions_and_operators'
            ],
            [
              'javascript.info: Type Conversions',
              'https://javascript.info/type-conversions'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa nilai dari ekspresi "5" + 3?',
                'What is the value of the expression "5" + 3?',
                '式 "5" + 3 の値は?'
              ],
              [
                '8',
                '"53"',
                'NaN',
                'TypeError'
              ],
              1,
              [
                'Jika salah satu sisi + adalah string, JavaScript menyambung keduanya menjadi string.',
                'If either side of + is a string, JavaScript joins both into a string.',
                '+ の片方が文字列なら、JavaScript は両方を連結して文字列にします。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: ekspresi "5" - 3 bernilai 2.',
                'True or false: the expression "5" - 3 equals 2.',
                '正誤: 式 "5" - 3 は 2 になる。'
              ],
              true,
              [
                'Operator - tidak menyambung string, jadi "5" dikonversi ke angka.',
                'The - operator does not join strings, so "5" is converted to a number.',
                '- は文字列を連結しないため、"5" は数値に変換されます。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini? Ketik persis hasilnya.',
                'What does this code print? Type the exact result.',
                'このコードは何を出力しますか? 結果をそのまま入力してください。'
              ],
              'console.log(7 % 2, 2 ** 3);',
              '1 8',
              [
                '% memberi sisa bagi (1), ** memangkatkan (8), dan console.log memisahkan argumen dengan spasi.',
                '% gives the remainder (1), ** raises to a power (8), and console.log separates arguments with a space.',
                '% は余り(1)、** はべき乗(8)で、console.log は引数をスペースで区切って出力します。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar hasilnya angka 8, bukan string.',
                'Complete it so the result is the number 8, not a string.',
                '結果が文字列ではなく数値の 8 になるよう補ってください。'
              ],
              'console.log(___("5") + 3);',
              'Number',
              [
                'Number() mengubah string menjadi angka sebelum dijumlahkan.',
                'Number() turns the string into a number before adding.',
                'Number() は足す前に文字列を数値に変換します。'
              ],
              {
                hint: [
                  'Nama fungsinya diawali huruf kapital.',
                  'The function name starts with a capital letter.',
                  '関数名は大文字で始まります。'
                ]
              }
            ],
            [
              'bug',
              [
                'Nilai a berasal dari input dan selalu string. Hasil seharusnya 13, tetapi tercetak 103. Ketuk baris yang perlu diperbaiki.',
                'Value a comes from input and is always a string. The result should be 13 but prints 103. Tap the line that needs fixing.',
                'a は入力由来で常に文字列です。結果は 13 になるはずが 103 と出力されます。修正が必要な行をタップしてください。'
              ],
              'const a = "10";\nconst b = 3;\nconst total = a + b;\nconsole.log(total);',
              3,
              [
                'a berisi string sehingga + menyambung. Ganti menjadi Number(a) + b.',
                'a holds a string, so + joins. Change it to Number(a) + b.',
                'a は文字列なので + は連結になります。Number(a) + b に直しましょう。'
              ]
            ],
            [
              'o',
              [
                'Susun baris yang mengubah teks "42" menjadi angka dan menyimpannya di n.',
                'Build the line that converts the text "42" to a number and stores it in n.',
                '文字列 "42" を数値に変換して n に格納する行を作ってください。'
              ],
              [
                'const',
                'n',
                '=',
                'Number("42")',
                ';'
              ],
              [
                'Number("42") menghasilkan angka 42.',
                'Number("42") gives the number 42.',
                'Number("42") は数値の 42 を返します。'
              ],
              {
                distract: [
                  'String("42")'
                ]
              }
            ],
            [
              'm',
              [
                'Pasangkan setiap ekspresi dengan hasilnya.',
                'Match each expression with its result.',
                '各式を結果と組み合わせてください。'
              ],
              [
                [
                  '"5" + 3',
                  '"53"'
                ],
                [
                  '"5" - 3',
                  '2'
                ],
                [
                  '7 % 2',
                  '1'
                ],
                [
                  '2 ** 3',
                  '8'
                ]
              ],
              [
                'Hanya + yang menyambung string; operator lain mengonversi ke angka.',
                'Only + joins strings; the other operators convert to numbers.',
                '文字列を連結するのは + だけで、他の演算子は数値に変換します。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak sisa bagi 17 dengan 5.',
                'Write one line that prints the remainder of 17 divided by 5.',
                '17 を 5 で割った余りを出力する1行を書いてください。'
              ],
              [
                'console.log(17 % 5);'
              ],
              [
                'Operator % menghasilkan sisa bagi, yaitu 2.',
                'The % operator gives the remainder, which is 2.',
                '% 演算子は余りの 2 を返します。'
              ],
              {
                hint: [
                  'Gunakan console.log dan operator modulo.',
                  'Use console.log and the modulo operator.',
                  'console.log と剰余演算子を使います。'
                ]
              }
            ]
          ]
        },
        {
          id: 'js-u1-l3',
          lvl: 1,
          t: [
            'String dan template literal',
            'Strings and template literals',
            '文字列とテンプレートリテラル'
          ],
          x: [
            'String menyimpan teks dan bisa diakses per karakter lewat indeks. Template literal dengan tanda backtick menyisipkan nilai lewat ${} sehingga penggabungan teks lebih bersih daripada +. Jebakan umum: tanda kutip biasa tidak memproses ${}, hanya backtick yang melakukannya.',
            'A string stores text and can be accessed per character by index. A template literal with backticks inserts values via ${} so joining text is cleaner than +. A common trap: plain quotes do not process ${}; only backticks do.',
            '文字列はテキストを保持し、インデックスで1文字ずつ取り出せます。バッククォートのテンプレートリテラルは ${} で値を差し込むため、+ よりきれいに書けます。普通のクォートでは ${} が処理されない点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Dasar string',
                'String basics',
                '文字列の基本'
              ],
              code: `const name = 'Alya';\nconsole.log(name.length); // 4\nconsole.log(name[0]);     // "A"`
            },
            {
              t: [
                'Template literal',
                'Template literals',
                'テンプレートリテラル'
              ],
              code: 'console.log(`Halo, ${name}!`); // Halo, Alya!'
            }
          ],
          k: [
            [
              [
                'Properti panjang string?',
                'What property gives a string length?',
                '文字列の長さを表すプロパティは?'
              ],
              'length'
            ],
            [
              [
                'Hasil indeks pertama string "kode" lewat s[0]?',
                'What is s[0] for the string "kode"?',
                '文字列 "kode" の s[0] は?'
              ],
              '"k"'
            ],
            [
              [
                'Tanda apa yang memulai template literal?',
                'What starts a template literal?',
                'テンプレートリテラルを始める記号は?'
              ],
              'backtick'
            ],
            [
              [
                'Hasil `nilai: ${2 + 3}`?',
                'What does `nilai: ${2 + 3}` produce?',
                '`nilai: ${2 + 3}` の結果は?'
              ],
              '"nilai: 5"'
            ],
            [
              [
                'Fungsi String(42)?',
                'What does String(42) do?',
                'String(42) の役割は?'
              ],
              [
                'Mengubah nilai menjadi string.',
                'Converts a value to a string.',
                '値を文字列に変換します。'
              ]
            ],
            [
              [
                'Kesalahan umum pada template',
                'Common template mistake',
                'テンプレートのよくある間違い'
              ],
              [
                'Menulis ${} di dalam tanda kutip biasa. Isi ditulis apa adanya, bukan sebagai ekspresi.',
                'Writing ${} inside plain quotes. The content stays literal, not an expression.',
                '普通のクォート内では ${} はそのままの文字になり、式として処理されません。'
              ]
            ]
          ],
          src: [
            [
              'MDN: Strings',
              'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String'
            ],
            [
              'javascript.info: Strings',
              'https://javascript.info/string'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa nilai name.length untuk const name = "Alya"?',
                'What is name.length for const name = "Alya"?',
                'const name = "Alya" のとき name.length は?'
              ],
              [
                '3',
                '4',
                '5',
                'undefined'
              ],
              1,
              [
                'length menghitung karakter: A, l, y, a ada empat.',
                'length counts characters: A, l, y, a are four.',
                'length は文字数を数えます: A、l、y、a で4つです。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: string pada JavaScript bisa diubah isinya dengan indeks, misalnya s[0] = "B".',
                'True or false: strings in JavaScript can be edited by index, e.g. s[0] = "B".',
                '正誤: JavaScript の文字列は s[0] = "B" のようにインデックスで変更できる。'
              ],
              false,
              [
                'String bersifat immutable (tidak berubah); buat string baru untuk hasil berbeda.',
                'Strings are immutable; build a new string for a different result.',
                '文字列はイミュータブル(不変)なので、別の結果には新しい文字列を作ります。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini? Ketik persis hasilnya.',
                'What does this code print? Type the exact result.',
                'このコードの出力は? 結果をそのまま入力してください。'
              ],
              'const name = "Alya";\nconsole.log(`Halo, ${name}!`);',
              'Halo, Alya!',
              [
                'Template literal menyisipkan nilai name ke dalam teks.',
                'The template literal inserts the value of name into the text.',
                'テンプレートリテラルは name の値を文中に差し込みます。'
              ],
              {
                hint: [
                  'Perhatikan tanda backtick di sekitar teks.',
                  'Notice the backticks around the text.',
                  'テキストを囲むバッククォートに注目してください。'
                ]
              }
            ],
            [
              'w',
              [
                'Susun baris yang mencetak sapaan untuk name.',
                'Build the line that prints a greeting for name.',
                'name へのあいさつを出力する行を作ってください。'
              ],
              [
                'console.log (`Halo, ${name}!`);'
              ],
              [
                'console.log menerima template literal sebagai argumen.',
                'console.log takes the template literal as its argument.',
                'console.log はテンプレートリテラルを引数に取ります。'
              ],
              {
                distract: [
                  '("Halo, ", name, "!")'
                ]
              }
            ],
            [
              'f',
              [
                'Lengkapi agar tercetak panjang kata menjadi angka.',
                'Complete it so the length of the word is printed.',
                '単語の長さが出力されるよう補ってください。'
              ],
              'console.log("kode".___);',
              'length',
              [
                'Properti length mengembalikan jumlah karakter string.',
                'The length property returns the number of characters in a string.',
                'length プロパティは文字列の文字数を返します。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan setiap ekspresi dengan hasilnya.',
                'Match each expression with its result.',
                '各式を結果と組み合わせてください。'
              ],
              [
                [
                  '"kode"[0]',
                  '"k"'
                ],
                [
                  '`n=${7}`',
                  '"n=7"'
                ],
                [
                  'String(42)',
                  '"42"'
                ],
                [
                  '"ab".length',
                  '2'
                ]
              ],
              [
                'Indeks mengambil karakter, template literal menyisipkan nilai, String() mengonversi.',
                'Indexing takes a character, template literals insert values, and String() converts.',
                'インデックスは文字を取り、テンプレートは値を差し込み、String() は変換します。'
              ]
            ],
            [
              'bug',
              [
                'Nama seharusnya ikut tercetak, tetapi keluar teks ${name} apa adanya. Ketuk baris yang salah.',
                'The name should be printed, but the text ${name} comes out literally. Tap the wrong line.',
                '名前が出るはずが ${name} という文字そのものが出ます。間違った行をタップしてください。'
              ],
              'const name = "Alya";\nconsole.log(\'Halo, ${name}!\');\nconsole.log("selesai");',
              2,
              [
                'Tanda kutip tunggal tidak memproses ${}. Pakai backtick untuk template literal.',
                'Single quotes do not process ${}. Use backticks for a template literal.',
                'シングルクォートでは ${} は処理されません。テンプレートにはバッククォートを使いましょう。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak template literal berisi nilai 2 + 3.',
                'Write one line that prints a template literal containing the value of 2 + 3.',
                '2 + 3 の値を含むテンプレートリテラルを出力する1行を書いてください。'
              ],
              [
                'console.log(`hasil=${2 + 3}`);',
                'console.log("hasil=" + (2 + 3));'
              ],
              [
                'Di dalam ${} ekspresi dihitung dulu, lalu disisipkan sebagai teks.',
                'Inside ${} the expression is computed first, then inserted as text.',
                '${} の中では式が先に計算され、その結果が文字列として差し込まれます。'
              ],
              {
                hint: [
                  'Awali dengan console.log lalu backtick.',
                  'Start with console.log then a backtick.',
                  'console.log の後にバッククォートを書きます。'
                ]
              }
            ]
          ]
        }
      ]
    },
    {
      id: 'u2',
      t: [
        'Kondisi dan logika',
        'Conditions and logic',
        '条件と論理'
      ],
      ls: [
        {
          id: 'js-u2-l1',
          lvl: 1,
          t: [
            'if/else dan perbandingan',
            'if/else and comparisons',
            'if/else と比較'
          ],
          x: [
            'Blok if berjalan hanya bila kondisinya truthy, else-if dicek berurutan, dan else menjadi pilihan terakhir. Operator perbandingan seperti <, >=, dan === menghasilkan true atau false. Jebakan umum: memakai = di dalam kondisi yang berarti assignment, bukan perbandingan.',
            'An if block runs only when its condition is truthy; else-if branches are checked in order, and else is the fallback. Comparison operators such as <, >=, and === produce true or false. A common trap: using = inside a condition, which is assignment, not comparison.',
            'if ブロックは条件が truthy のときだけ実行され、else if は順にチェックされ、else は最後の選択肢です。<、>=、=== などの比較演算子は true か false を返します。条件の中で = を使うと代入になり、比較にならない点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Percabangan dasar',
                'Basic branching',
                '基本の分岐'
              ],
              code: 'let score = 85;\n' +
                'if (score >= 90) {\n' +
                '  console.log("A");\n' +
                '} else if (score >= 75) {\n' +
                '  console.log("B");\n' +
                '} else {\n' +
                '  console.log("C");\n' +
                '}'
            }
          ],
          k: [
            [
              [
                'Kapan blok else berjalan?',
                'When does the else block run?',
                'else ブロックはいつ実行される?'
              ],
              [
                'Hanya bila semua kondisi sebelumnya false.',
                'Only when every earlier condition is false.',
                'それまでの条件がすべて false のときだけです。'
              ]
            ],
            [
              [
                'Hasil 5 === "5"?',
                'What is 5 === "5"?',
                '5 === "5" の結果は?'
              ],
              'false'
            ],
            [
              [
                'Hasil 5 < 7?',
                'What is 5 < 7?',
                '5 < 7 の結果は?'
              ],
              'true'
            ],
            [
              [
                'Fungsi else if?',
                'What does else if do?',
                'else if の役割は?'
              ],
              [
                'Mengecek kondisi tambahan secara berurutan.',
                'Checks another condition in sequence.',
                '次の条件を順にチェックします。'
              ]
            ],
            [
              [
                'Urutan cabang: apakah lebih dari satu cabang else-if bisa jalan?',
                'Can more than one else-if branch run?',
                'else if の枝は複数実行できる?'
              ],
              [
                'Tidak. Cabang pertama yang true berjalan, sisanya dilewati.',
                'No. The first true branch runs and the rest are skipped.',
                'いいえ。最初に true になった枝だけ実行され、残りは飛ばされます。'
              ]
            ],
            [
              [
                'Kesalahan umum: = di dalam if',
                'Common mistake: = inside if',
                'if の中の = は間違い'
              ],
              [
                'if (score = 85) adalah assignment dan selalu truthy kecuali nilainya 0. Pakai === untuk membandingkan.',
                'if (score = 85) is an assignment and is truthy unless the value is 0. Use === to compare.',
                'if (score = 85) は代入であり、値が 0 でない限り truthy です。比較には === を使いましょう。'
              ]
            ]
          ],
          src: [
            [
              'MDN: if else',
              'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else'
            ],
            [
              'javascript.info: Comparison',
              'https://javascript.info/comparison'
            ]
          ],
          e: [
            [
              'c',
              [
                'Dengan score = 85, cabang mana yang berjalan pada contoh di materi?',
                'With score = 85, which branch runs in the lesson example?',
                'score = 85 のとき、例のどの枝が実行される?'
              ],
              [
                '"A"',
                '"B"',
                '"C"'
              ],
              1,
              [
                '85 tidak mencapai >= 90, tetapi memenuhi >= 75 sehingga cabang B yang jalan.',
                '85 does not reach >= 90 but meets >= 75, so branch B runs.',
                '85 は >= 90 に届きませんが >= 75 を満たすため B の枝が実行されます。'
              ]
            ],
            [
              'ms',
              [
                'Mana ekspresi yang menghasilkan true? Pilih semua.',
                'Which expressions produce true? Select all.',
                'true になる式をすべて選んでください。'
              ],
              [
                '7 >= 7',
                '7 === "7"',
                '3 < 2',
                '10 !== 9',
                '0 === false'
              ],
              [
                0,
                3
              ],
              [
                '>= pada nilai sama benar, !== pada angka berbeda benar, === menolak tipe berbeda.',
                '>= holds for equal values and !== holds for different numbers, while === rejects different types.',
                '等しい値での >= と異なる数値での !== は正しく、=== は型違いを拒否します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'let age = 17;\nif (age >= 18) {\n  console.log("adult");\n} else {\n  console.log("minor");\n}',
              'minor',
              [
                '17 lebih kecil dari 18 sehingga cabang else yang berjalan.',
                '17 is less than 18, so the else branch runs.',
                '17 は 18 より小さいため else の枝が実行されます。'
              ]
            ],
            [
              'p',
              [
                'Susun kode yang mencetak "pass" bila score minimal 60.',
                'Build code that prints "pass" when score is at least 60.',
                'score が 60 以上で "pass" を出力するコードを組み立ててください。'
              ],
              [
                'if (score >= 60) {',
                '  console.log("pass");',
                '}'
              ],
              [
                'if diikuti kondisi, lalu blok dengan kurung kurawal.',
                'The if is followed by its condition, then a block in braces.',
                'if の後に条件が続き、波括弧でブロックを作ります。'
              ],
              {
                distract: [
                  '  console.log("fail");'
                ]
              }
            ],
            [
              'f',
              [
                'Lengkapi kondisi agar mencetak "big" hanya untuk n di atas 100.',
                'Complete the condition so it prints "big" only when n is above 100.',
                'n が 100 より大きいときだけ "big" を出力するよう補ってください。'
              ],
              'if (n ___ 100) { console.log("big"); }',
              {
                any: [
                  '>',
                  '>'
                ]
              },
              [
                'Operator > berarti lebih besar; >= akan ikut mencetak untuk 100.',
                'The > operator means greater than; >= would also print for 100.',
                '> は「より大きい」を意味します。>= では 100 でも出力されてしまいます。'
              ]
            ],
            [
              'bug',
              [
                'Kode seharusnya mencetak "adult" untuk age 17 menurut aturan >= 17, tetapi tidak pernah masuk cabang. Ketuk baris yang membatasi terlalu ketat.',
                'This should print "adult" for age 17 under a >= 17 rule, but never enters the branch. Tap the overly strict line.',
                'age 17 で "adult" が出力されるはずですが、枝に入りません。厳しすぎる行をタップしてください。'
              ],
              'let age = 17;\nif (age > 17) {\n  console.log("adult");\n}',
              2,
              [
                '> 17 menolak nilai 17. Aturan >= 17 memakai >=.',
                '> 17 rejects the value 17. The >= 17 rule uses >=.',
                '> 17 は 17 を拒否します。>= 17 のルールには >= を使います。'
              ]
            ],
            [
              'fix',
              [
                'Perbaiki baris kondisi ini agar berjalan untuk score 60 ke atas.',
                'Fix this condition line so it holds for score 60 and up.',
                'score が 60 以上で成り立つようこの行を修正してください。'
              ],
              'if (score > 60) {',
              [
                'if (score >= 60) {'
              ],
              [
                'Operator >= mencakup nilai 60 itu sendiri.',
                'The >= operator includes the value 60 itself.',
                '>= は値 60 自体を含みます。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris if yang mencetak "yes" bila n lebih besar dari 5.',
                'Write one if line that prints "yes" when n is greater than 5.',
                'n が 5 より大きいときに "yes" を出力する if の1行を書いてください。'
              ],
              [
                'if (n > 5) console.log("yes");',
                'if (n > 5) { console.log("yes"); }'
              ],
              [
                'Struktur if (kondisi) aksi cukup untuk satu perintah tanpa kurung kurawal.',
                'The pattern if (condition) action is enough for a single statement without braces.',
                'if (条件) アクション という形で、波括弧なしの1文にも使えます。'
              ],
              {
                hint: [
                  'Mulai dengan if lalu kurung kurawal kondisinya.',
                  'Start with if, then the condition in parentheses.',
                  'if の後、条件を丸括弧で囲みます。'
                ]
              }
            ]
          ]
        },
        {
          id: 'js-u2-l2',
          lvl: 1,
          t: [
            'Operator logika, truthy dan falsy',
            'Logical operators, truthy and falsy',
            '論理演算子と truthy/falsy'
          ],
          x: [
            '&& berarti dan, || berarti atau, dan ! menegasikan nilai. Dalam kondisi, nilai yang dianggap false hanyalah false, 0, "", null, undefined, dan NaN; sisanya truthy. Jebakan umum: string "false" adalah truthy karena tidak kosong.',
            '&& means and, || means or, and ! negates a value. In a condition, the only falsy values are false, 0, "", null, undefined, and NaN; everything else is truthy. A common trap: the string "false" is truthy because it is not empty.',
            '&& は AND、|| は OR、! は否定を表します。条件文で false とみなされるのは false、0、空文字列、null、undefined、NaN だけで、残りはすべて truthy です。文字列 "false" は空ではないため truthy になる点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Logika dasar',
                'Basic logic',
                '基本の論理'
              ],
              code: 'let age = 20;\n' +
                'let hasTicket = true;\n' +
                'console.log(age >= 18 && hasTicket); // true\n' +
                'console.log(age < 18 || hasTicket);  // true'
            }
          ],
          k: [
            [
              [
                'Arti && ?',
                'What does && mean?',
                '&& の意味は?'
              ],
              [
                'Keduanya harus true.',
                'Both sides must be true.',
                '両方とも true であること。'
              ]
            ],
            [
              [
                'Arti || ?',
                'What does || mean?',
                '|| の意味は?'
              ],
              [
                'Salah satu sisi boleh true.',
                'At least one side may be true.',
                'どちらか一方が true でよい。'
              ]
            ],
            [
              [
                'Sebutkan nilai falsy selain false.',
                'Name a falsy value besides false.',
                'false 以外の falsy な値を1つ挙げてください。'
              ],
              [
                '0, "", null, undefined, atau NaN.',
                '0, "", null, undefined, or NaN.',
                '0、""、null、undefined、NaN のどれか。'
              ]
            ],
            [
              [
                'Hasil !true?',
                'What is !true?',
                '!true の結果は?'
              ],
              'false'
            ],
            [
              [
                'Apakah string "false" truthy atau falsy?',
                'Is the string "false" truthy or falsy?',
                '文字列 "false" は truthy か falsy か?'
              ],
              [
                'Truthy, karena string tidak kosong.',
                'Truthy, because the string is not empty.',
                '空でない文字列なので truthy です。'
              ]
            ],
            [
              [
                'Kesalahan umum: mengira || butuh keduanya true',
                'Common mistake: thinking || needs both true',
                '|| に両方必要だと思い込む間違い'
              ],
              [
                '|| cukup satu sisi true. Contoh age < 18 || hasTicket tetap true.',
                '|| needs only one true side. age < 18 || hasTicket stays true.',
                '|| は片方が true で十分です。'
              ]
            ]
          ],
          src: [
            [
              'MDN: Logical AND',
              'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND'
            ],
            [
              'javascript.info: Logical operators',
              'https://javascript.info/logical-operators'
            ]
          ],
          e: [
            [
              'tf',
              [
                'Benar atau salah: 0 adalah falsy.',
                'True or false: 0 is falsy.',
                '正誤: 0 は falsy である。'
              ],
              true,
              [
                '0 termasuk daftar nilai falsy bersama false, "", null, undefined, dan NaN.',
                '0 is on the falsy list together with false, "", null, undefined, and NaN.',
                '0 は false、""、null、undefined、NaN と並ぶ falsy な値です。'
              ]
            ],
            [
              'c',
              [
                'Apa nilai true && false || true?',
                'What is true && false || true?',
                'true && false || true の値は?'
              ],
              [
                'false',
                'true',
                'undefined'
              ],
              1,
              [
                '&& dievaluasi lebih dulu: false || true menghasilkan true.',
                '&& is evaluated first: false || true gives true.',
                '&& が先に評価され、false || true は true になります。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan operator dengan artinya.',
                'Match each operator with its meaning.',
                '各演算子を意味と組み合わせてください。'
              ],
              [
                [
                  '&&',
                  [
                    'dan',
                    'and',
                    'かつ'
                  ]
                ],
                [
                  '||',
                  [
                    'atau',
                    'or',
                    'または'
                  ]
                ],
                [
                  '!',
                  [
                    'bukan',
                    'not',
                    '否定'
                  ]
                ],
                [
                  '===',
                  [
                    'sama persis (nilai dan tipe)',
                    'exactly equal (value and type)',
                    '厳密に等しい(値と型)'
                  ]
                ]
              ],
              [
                '&& dan, || atau, ! bukan, === sama persis termasuk tipe.',
                '&& is and, || is or, ! is not, and === is exactly equal including type.',
                '&& は AND、|| は OR、! は否定、=== は型も含めて厳密に等しいことを表します。'
              ]
            ],
            [
              'o',
              [
                'Susun kondisi age minimal 18 dan punya tiket.',
                'Build the condition for at least 18 years old and holds a ticket.',
                '18歳以上でチケットを持つ条件を作ってください。'
              ],
              [
                'age >= 18',
                '&&',
                'hasTicket'
              ],
              [
                'Kedua syarat digabung dengan && agar keduanya harus terpenuhi.',
                'Both requirements join with && so both must hold.',
                '両方の条件を && で結び、両方を満たします。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'console.log(!false, 0 || "x", 1 && 2);',
              'true x 2',
              [
                '!false = true; 0 falsy sehingga || mengambil "x"; 1 && 2 mengembalikan operan terakhir 2.',
                '!false = true; 0 is falsy so || takes "x"; 1 && 2 returns the last operand 2.',
                '!false は true です。0 は falsy なので || は "x" を取り、1 && 2 は最後のオペランド 2 を返します。'
              ],
              {
                hint: [
                  '|| dan && mengembalikan nilai operan, bukan selalu boolean.',
                  '|| and && return operand values, not always booleans.',
                  '|| と && は常に bool ではなくオペランドの値を返します。'
                ]
              }
            ],
            [
              'f',
              [
                'Lengkapi agar baris mencetak true hanya bila keduanya benar.',
                'Complete the line so it prints true only when both are true.',
                '両方とも正しいときだけ true を出力するよう補ってください。'
              ],
              'console.log(ready ___ paid);',
              '&&',
              [
                '&& menuntut kedua sisi true, sedangkan || cukup satu.',
                '&& requires both sides to be true, while || needs only one.',
                '&& は両方が true を必要としますが、|| は一方で十分です。'
              ]
            ],
            [
              'bug',
              [
                'Kondisi seharusnya menuntut dewasa DAN punya tiket, tetapi anak tanpa tiket tetap lolos. Ketuk baris kondisi yang salah.',
                'The condition should require adult AND ticket, but a minor without a ticket still passes. Tap the wrong condition line.',
                '成人でチケット持ちが条件のはずが、チケットなしの未成年も通ります。間違った行をタップしてください。'
              ],
              'let age = 15;\nlet hasTicket = false;\nif (age >= 18 || hasTicket) {\n  console.log("enter");\n}',
              3,
              [
                '|| cukup satu syarat. Syarat ganda memakai &&.',
                '|| needs only one requirement. Combined requirements use &&.',
                '|| は片方で十分です。両方の条件には && を使います。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak negasi dari isReady.',
                'Write one line that prints the negation of isReady.',
                'isReady の否定を出力する1行を書いてください。'
              ],
              [
                'console.log(!isReady);',
                'console.log(!(isReady));'
              ],
              [
                'Operator ! membalik nilai truthy menjadi false dan sebaliknya.',
                'The ! operator flips a truthy value to false and back.',
                '! 演算子は truthy な値を false に、その逆も返します。'
              ]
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
          id: 'js-u3-l1',
          lvl: 2,
          t: [
            'for dan while',
            'for and while loops',
            'for ループと while ループ'
          ],
          x: [
            'Loop for menjalankan bagian awal, kondisi, dan langkah dalam satu baris, cocok bila jumlah ulangan diketahui. Loop while hanya punya kondisi dan cocok bila berhenti tergantung pada keadaan. Jebakan umum: lupa menaikkan variabel di dalam while sehingga loop tidak pernah berhenti.',
            'A for loop states its start, condition, and step on one line, which suits a known number of iterations. A while loop has only a condition and suits stopping based on state. A common trap: forgetting to advance the variable inside while, so the loop never ends.',
            'for ループは開始、条件、ステップを1行に書け、回数が決まった繰り返しに向いています。while ループは条件だけを持ち、状態で止まる場合に向いています。while の中で変数を進め忘れると、ループが永遠に続く点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Dua bentuk loop',
                'Two loop forms',
                '2つのループ形式'
              ],
              code: 'let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total += i;\n}\nconsole.log(total); // 6'
            },
            {
              t: [
                'while',
                'while',
                'while'
              ],
              code: 'let n = 0;\nwhile (n < 2) {\n  n++;\n}\nconsole.log(n); // 2'
            }
          ],
          k: [
            [
              [
                'Tiga bagian for?',
                'What are the three parts of for?',
                'for の3つの部分は?'
              ],
              [
                'Awal, kondisi, langkah.',
                'Start, condition, step.',
                '開始、条件、ステップ。'
              ]
            ],
            [
              [
                'Hasil total 1+2+3 pada contoh?',
                'What total does the example compute?',
                '例で合計はいくつ?'
              ],
              '6'
            ],
            [
              [
                'Kapan while cocok dipakai?',
                'When does while fit?',
                'while が向くのはいつ?'
              ],
              [
                'Bila berhenti tergantung keadaan, bukan jumlah pasti.',
                'When stopping depends on state, not a fixed count.',
                '回数ではなく状態で止まる場合です。'
              ]
            ],
            [
              [
                'Hasil akhir n pada contoh while?',
                'What is n after the while example?',
                'while 例の最後の n は?'
              ],
              '2'
            ],
            [
              [
                'Fungsi i++?',
                'What does i++ do?',
                'i++ の役割は?'
              ],
              [
                'Menambah i sebesar 1 sesudah nilai lama dipakai.',
                'Increases i by 1 after the old value is used.',
                '古い値を使った後に i を1増やします。'
              ]
            ],
            [
              [
                'Kesalahan umum: while tanpa kemajuan',
                'Common mistake: while with no progress',
                '進まない while の間違い'
              ],
              [
                'Bila variabel kondisi tidak berubah, loop berjalan terus. Tambahkan langkah seperti n++.',
                'If the condition variable never changes, the loop runs forever. Add a step such as n++.',
                '条件の変数が変わらないと無限ループになります。n++ のようなステップを入れましょう。'
              ]
            ]
          ],
          src: [
            [
              'MDN: for',
              'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for'
            ],
            [
              'javascript.info: Loops',
              'https://javascript.info/while-for'
            ]
          ],
          e: [
            [
              'c',
              [
                'Berapa kali badan loop for (let i = 0; i < 3; i++) berjalan?',
                'How many times does the body of for (let i = 0; i < 3; i++) run?',
                'for (let i = 0; i < 3; i++) の本体は何回実行される?'
              ],
              [
                '2',
                '3',
                '4'
              ],
              1,
              [
                'i bernilai 0, 1, dan 2, jadi badan berjalan tiga kali.',
                'i takes the values 0, 1, and 2, so the body runs three times.',
                'i は 0、1、2 の値を取るため、本体は3回実行されます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: while dievaluasi kondisinya sebelum setiap ulangan.',
                'True or false: while checks its condition before every iteration.',
                '正誤: while は毎回の前に条件をチェックする。'
              ],
              true,
              [
                'Kondisi dicek di awal; bila sudah false, badan tidak dijalankan sama sekali.',
                'The condition is checked up front; if it is false, the body never runs.',
                '条件は最初にチェックされ、false なら本体は一度も実行されません。'
              ]
            ],
            [
              'p',
              [
                'Susun loop yang menghitung total 1 sampai 3.',
                'Put together the loop that totals 1 to 3.',
                '1から3まで合計するループを組み立ててください。'
              ],
              [
                'for (let i = 1; i <= 3; i++) {',
                '  total += i;',
                '}'
              ],
              [
                'Kepala for mencakup awal, kondisi <= 3, dan langkah i++.',
                'The for header holds the start, the <= 3 condition, and the i++ step.',
                'for の見出しには開始、条件 <= 3、ステップ i++ が入ります。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'let s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s += i;\n}\nconsole.log(s);',
              '10',
              [
                'Jumlah 1+2+3+4 adalah 10.',
                'The sum 1+2+3+4 is 10.',
                '1+2+3+4 の合計は 10 です。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang loop? Pilih semua.',
                'Which statements about loops are true? Select all.',
                'ループについて正しい文をすべて選んでください。'
              ],
              [
                [
                  'for cocok bila jumlah ulangan diketahui di awal.',
                  'for suits a known iteration count.',
                  'for は回数が最初から決まっている場合に向いています。'
                ],
                [
                  'while berhenti hanya bila kondisinya menjadi false.',
                  'while stops only when its condition becomes false.',
                  'while は条件が false になったときだけ止まります。'
                ],
                [
                  'Loop for selalu berjalan minimal satu kali tanpa syarat.',
                  'A for loop always runs at least once unconditionally.',
                  'for ループは無条件に少なくとも1回は実行されます。'
                ],
                [
                  'Variabel kondisi while harus berubah agar loop bisa berhenti.',
                  'The while condition variable must change for the loop to stop.',
                  'while の条件変数はループを止めるために変化しなければなりません。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'for juga memeriksa kondisi di awal, jadi bisa nol kali jalan.',
                'for also checks its condition first, so it may run zero times.',
                'for も最初に条件をチェックするため、0回で終わることがあります。'
              ]
            ],
            [
              'o',
              [
                'Susun baris langkah n++ untuk loop while.',
                'Build the step line n++ for a while loop.',
                'while ループ用のステップ n++ の行を作ってください。'
              ],
              [
                'n',
                '++',
                ';'
              ],
              [
                'n++ menaikkan n sebesar 1 setiap ulangan.',
                'n++ increases n by 1 each iteration.',
                'n++ は毎回 n を1増やします。'
              ]
            ],
            [
              'fix',
              [
                'Perbaiki baris kondisi ini agar loop berhenti pada n = 3, bukan terus.',
                'Fix this condition line so the loop stops at n = 3 instead of running on.',
                'ループが n = 3 で止まるようこの行を修正してください。'
              ],
              'while (n < 0) { n++; }',
              [
                'while (n < 3) { n++; }'
              ],
              [
                'Kondisi berhenti harus membandingkan dengan batas 3.',
                'The stopping condition must compare against the limit 3.',
                '停止条件は上限の 3 と比較しなければなりません。'
              ],
              {
                hint: [
                  'Batas akhirnya adalah 3.',
                  'The final bound is 3.',
                  '上限は 3 です。'
                ]
              }
            ],
            [
              'bug',
              [
                'Loop tidak pernah berhenti karena tidak ada baris yang mengubah n. Ketuk baris yang perlu ditambah langkahnya.',
                'The loop never stops because no line changes n. Tap the line that needs the missing step.',
                'n が変わらないため止まりません。ステップを加えるべき行をタップしてください。'
              ],
              'let n = 0;\nwhile (n < 3) {\n  console.log(n);\n}',
              3,
              [
                'Badan loop tidak memajukan n. Tambahkan n++ di dalam blok.',
                'The body never advances n. Add n++ inside the block.',
                '本体が n を進めていません。ブロックの中に n++ を加えましょう。'
              ]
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
          id: 'js-u4-l1',
          t: [
            'Fungsi',
            'Functions',
            '関数'
          ],
          lvl: 1,
          x: [
            'Fungsi panah (arrow function) adalah cara ringkas menulis fungsi.',
            'An arrow function is a short way to write a function.',
            'アロー関数は関数を短く書く方法です。'
          ],
          c: 'const add = (a, b) => a + b;\nconsole.log(add(2, 3)); // 5',
          k: [
            [
              [
                'Apa itu arrow function?',
                'What is an arrow function?',
                'アロー関数とは?'
              ],
              [
                'Sintaks ringkas: (a, b) => a + b.',
                'Short syntax: (a, b) => a + b.',
                '短い構文: (a, b) => a + b。'
              ]
            ],
            [
              [
                'Fungsi tanpa return mengembalikan?',
                'What does a function without return give back?',
                'return のない関数の戻り値は?'
              ],
              'undefined'
            ],
            [
              [
                'Beda parameter dan argumen?',
                'Parameter vs argument?',
                '仮引数と実引数の違いは?'
              ],
              [
                'Parameter ada di definisi, argumen saat dipanggil.',
                'Parameters are in the definition, arguments at the call.',
                '仮引数は定義側、実引数は呼び出し側の値です。'
              ]
            ],
            [
              [
                'Apa fungsi return di awal fungsi?',
                'What does an early return do?',
                '先頭の return の役割は?'
              ],
              [
                'return langsung keluar dari fungsi dan mengirim nilai. Kode sesudahnya tidak dijalankan.',
                'return exits the function immediately and sends a value. Later code does not run.',
                'return はすぐ関数を出て値を返します。その後のコードは実行されません。'
              ]
            ],
            [
              [
                'Hasil ("2" + 3) pada (a, b) => a + b, yaitu add("2", 3)?',
                'With (a, b) => a + b, what is add("2", 3)?',
                '(a, b) => a + b の add("2", 3) の結果は?'
              ],
              '"23"'
            ],
            [
              [
                'Kenapa garis miring parameter fungsi panah satu parameter boleh tanpa kurung?',
                'Why can a one-parameter arrow function skip the parentheses?',
                '仮引数1つのアロー関数で括弧を省略できるのはなぜ?'
              ],
              [
                'x => x * 2 sama dengan (x) => x * 2. Untuk nol atau dua parameter lebih, kurung tetap wajib.',
                'x => x * 2 is the same as (x) => x * 2. With zero or two-plus parameters, parentheses are required.',
                'x => x * 2 は (x) => x * 2 と同じです。0個や2個以上の場合は括弧が必要です。'
              ]
            ]
          ],
          src: [
            [
              'MDN JavaScript',
              'https://developer.mozilla.org/docs/Web/JavaScript'
            ],
            [
              'javascript.info',
              'https://javascript.info'
            ]
          ],
          e: [
            [
              'c',
              [
                'Dengan const add = (a, b) => a + b; berapa add(2, 3)?',
                'Given const add = (a, b) => a + b; what is add(2, 3)?',
                'const add = (a, b) => a + b; のとき add(2, 3) は?'
              ],
              [
                '5',
                '23',
                'undefined'
              ],
              0,
              [
                '+ pada dua angka menjumlahkan.',
                '+ on two numbers adds them.',
                '数値同士の + は足し算です。'
              ]
            ],
            [
              'o',
              [
                'Susun fungsi panah bernama mul.',
                'Build an arrow function named mul.',
                'mul というアロー関数を作ってください。'
              ],
              [
                'const',
                'mul',
                '=',
                '(a, b)',
                '=>',
                'a * b',
                ';'
              ],
              [
                'Nama, =, parameter, panah, isi.',
                'Name, =, params, arrow, body.',
                '名前、=、引数、矢印、本体。'
              ]
            ],
            [
              'f',
              [
                'Kata kunci pengembali nilai.',
                'The keyword that returns a value.',
                '値を返すキーワード。'
              ],
              'function double(n) { ___ n * 2; }',
              'return',
              [
                'return mengirim nilai ke pemanggil.',
                'return sends a value to the caller.',
                'return は呼び出し元へ値を返します。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: fungsi tanpa return eksplisit mengembalikan undefined.',
                'True or false: a function without an explicit return gives back undefined.',
                '正誤: 明示的な return のない関数は undefined を返す。'
              ],
              true,
              [
                'Jika alur mencapai akhir fungsi tanpa return, hasilnya undefined.',
                'If control reaches the end without return, the result is undefined.',
                'return なしで最後まで来ると結果は undefined です。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang fungsi? Pilih semua.',
                'Which statements about functions are true? Select all.',
                '関数について正しい文をすべて選んでください。'
              ],
              [
                [
                  'return menghentikan fungsi saat itu juga.',
                  'return stops the function immediately.',
                  'return は関数をすぐに止めます。'
                ],
                [
                  'Semua fungsi selalu mengembalikan angka.',
                  'Every function always returns a number.',
                  'すべての関数は必ず数値を返します。'
                ],
                [
                  'Parameter adalah nama yang ada di definisi fungsi.',
                  'Parameters are the names in the function definition.',
                  '仮引数は関数の定義にある名前です。'
                ],
                [
                  'Argumen adalah nilai yang dikirim saat fungsi dipanggil.',
                  'Arguments are the values passed when the function is called.',
                  '実引数は呼び出し時に渡す値です。'
                ]
              ],
              [
                0,
                2,
                3
              ],
              [
                'Fungsi bisa mengembalikan tipe apa pun, termasuk undefined.',
                'A function can return any type, including undefined.',
                '関数は undefined を含め、どんな型も返せます。'
              ]
            ],
            [
              'p',
              [
                'Susun fungsi panah total yang mengembalikan jumlah.',
                'Put together an arrow function total that returns the sum.',
                '合計を返すアロー関数 total を組み立ててください。'
              ],
              [
                'const total = (a, b) => {',
                '  return a + b;',
                '};'
              ],
              [
                'Badan fungsi dengan kurung kurawal butuh return eksplisit.',
                'A function body with braces needs an explicit return.',
                '波括弧の本体には明示的な return が必要です。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'const mul = (a, b) => a * b;\nconsole.log(mul(3, 4));',
              '12',
              [
                'mul(3, 4) menghitung 3 * 4 = 12.',
                'mul(3, 4) computes 3 * 4 = 12.',
                'mul(3, 4) は 3 * 4 = 12 です。'
              ]
            ],
            [
              'fix',
              [
                'Perbaiki satu baris ini agar add(2, 3) menghasilkan 5.',
                'Fix this line so add(2, 3) produces 5.',
                'add(2, 3) が 5 になるようこの行を修正してください。'
              ],
              'const add = (a, b) => a - b;',
              [
                'const add = (a, b) => a + b;'
              ],
              [
                'add harus menjumlahkan, jadi operatornya + bukan -.',
                'add must add, so the operator is + not -.',
                'add は足し算なので演算子は - ではなく + です。'
              ],
              {
                hint: [
                  'Operator mana yang menjumlahkan dua angka?',
                  'Which operator adds two numbers?',
                  '2つの数値を足す演算子はどれですか?'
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
          id: 'js-u5-l1',
          lvl: 2,
          t: [
            'Array dasar',
            'Array basics',
            '配列の基本'
          ],
          x: [
            'Array menyimpan daftar nilai yang diakses lewat indeks mulai dari 0. Metode push menambah di akhir dan menampilkan isi dengan mudah. Jebakan umum: indeks terakhir adalah length - 1, bukan length.',
            'An array stores a list of values accessed by zero-based indices. The push method appends at the end and makes contents easy to show. A common trap: the last index is length - 1, not length.',
            '配列は0始まりのインデックスでアクセスする値の一覧を保持します。push メソッドは最後に追加し、中身を表示しやすくします。最後のインデックスは length ではなく length - 1 である点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Membuat dan membaca array',
                'Creating and reading arrays',
                '配列を作って読む'
              ],
              code: 'const scores = [10, 20, 30];\n' +
                'console.log(scores.length); // 3\n' +
                'console.log(scores[2]);     // 30'
            },
            {
              t: [
                'Menambah elemen',
                'Adding elements',
                '要素を追加'
              ],
              code: 'scores.push(40);\nconsole.log(scores[3]); // 40'
            }
          ],
          k: [
            [
              [
                'Indeks pertama array?',
                'What is the first array index?',
                '配列の最初のインデックスは?'
              ],
              '0'
            ],
            [
              [
                'Cara menambah elemen di akhir array?',
                'How do you append to an array?',
                '配列の最後に追加する方法は?'
              ],
              [
                'Memakai push(nilai).',
                'Use push(value).',
                'push(値) を使います。'
              ]
            ],
            [
              [
                'Array kosong ditulis bagaimana?',
                'How is an empty array written?',
                '空の配列はどう書く?'
              ],
              '[]'
            ],
            [
              [
                'Indeks terakhir untuk length 4?',
                'Last index for length 4?',
                '長さ4の最後のインデックスは?'
              ],
              '3'
            ],
            [
              [
                'Hasil [5, 6][1]?',
                'What is [5, 6][1]?',
                '[5, 6][1] の結果は?'
              ],
              '6'
            ],
            [
              [
                'Kesalahan umum: indeks melebihi batas',
                'Common mistake: out-of-range index',
                '範囲外インデックスの間違い'
              ],
              [
                'scores[99] menghasilkan undefined. Pastikan indeks di bawah length.',
                'scores[99] gives undefined. Keep indices below length.',
                'scores[99] は undefined になります。インデックスは length 未満にしましょう。'
              ]
            ]
          ],
          src: [
            [
              'MDN: Array',
              'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array'
            ],
            [
              'javascript.info: Arrays',
              'https://javascript.info/array'
            ]
          ],
          e: [
            [
              'ms',
              [
                'Mana yang benar tentang array ini? Pilih semua.',
                'Which statements about this array are true? Select all.',
                'この配列について正しい文をすべて選んでください。'
              ],
              [
                [
                  'const scores = [10, 20, 30] memiliki length 3.',
                  'const scores = [10, 20, 30] has length 3.',
                  'const scores = [10, 20, 30] の長さは3です。'
                ],
                [
                  'scores[0] bernilai 10.',
                  'scores[0] is 10.',
                  'scores[0] は 10 です。'
                ],
                [
                  'scores[3] ada sebelum push apa pun.',
                  'scores[3] exists before any push.',
                  'push する前に scores[3] が存在します。'
                ],
                [
                  'Setelah push(40), length menjadi 4.',
                  'After push(40), the length becomes 4.',
                  'push(40) の後、長さは4になります。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'Indeks 3 baru ada sesudah push; sebelumnya undefined.',
                'Index 3 exists only after push; before that it is undefined.',
                'インデックス3は push の後で初めて存在し、それまでは undefined です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: array kosong memiliki length 0.',
                'True or false: an empty array has length 0.',
                '正誤: 空配列の長さは0である。'
              ],
              true,
              [
                'Tidak ada elemen berarti length 0.',
                'No elements means length 0.',
                '要素がなければ長さは0です。'
              ]
            ],
            [
              'w',
              [
                'Susun baris yang menambah 40 ke array scores.',
                'Build the line that appends 40 to the array scores.',
                'scores に 40 を追加する行を作ってください。'
              ],
              [
                'scores.push (40);'
              ],
              [
                'push dipanggil pada array dengan nilai sebagai argumen.',
                'push is called on the array with the value as its argument.',
                'push は値を行き先にして配列に対して呼び出します。'
              ],
              {
                distract: [
                  'scores.add(40);'
                ]
              }
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'const items = [1, 2];\nitems.push(3);\nconsole.log(items.length, items[2]);',
              '3 3',
              [
                'Sesudah push, panjangnya 3 dan elemen terakhir bernilai 3.',
                'After push, the length is 3 and the last element is 3.',
                'push の後、長さは3で、最後の要素は3です。'
              ]
            ],
            [
              'w',
              [
                'Susun kode yang membuat array lalu mencetak elemen pertamanya.',
                'Put together code that builds an array then prints its first element.',
                '配列を作って最初の要素を出力するコードを組み立ててください。'
              ],
              [
                'const xs = [7, 8]; console.log(xs[0]);'
              ],
              [
                'Deklarasi dulu, lalu akses lewat indeks 0.',
                'Declare first, then access through index 0.',
                '先に宣言し、その後インデックス0でアクセスします。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar menampilkan elemen terakhir dengan benar untuk length berapa pun.',
                'Complete it so the last element is shown correctly for any length.',
                'どんな長さでも最後の要素を表示するよう補ってください。'
              ],
              'console.log(scores[scores.___ - 1]);',
              'length',
              [
                'Elemen terakhir berindeks length - 1.',
                'The last element has index length - 1.',
                '最後の要素のインデックスは length - 1 です。'
              ],
              {
                hint: [
                  'Properti array yang menghitung elemen.',
                  'The array property that counts elements.',
                  '要素数を数える配列のプロパティです。'
                ]
              }
            ],
            [
              'bug',
              [
                'Kode bertujuan mencetak elemen terakhir 30, tetapi mencetak undefined. Ketuk baris yang salah indeks.',
                'This should print the last element 30 but prints undefined. Tap the line with the wrong index.',
                '最後の要素30を出力すべきですが undefined が出ます。インデックスの間違った行をタップしてください。'
              ],
              'const scores = [10, 20, 30];\nconsole.log(scores[3]);\nconsole.log("selesai");',
              2,
              [
                'Panjangnya 3 sehingga indeks terakhir adalah 2, bukan 3.',
                'The length is 3, so the last index is 2, not 3.',
                '長さが3なので、最後のインデックスは3ではなく2です。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang menambah nilai 99 ke array scores.',
                'Write one line that appends the value 99 to the array scores.',
                'scores に 99 を追加する1行を書いてください。'
              ],
              [
                'scores.push(99);'
              ],
              [
                'Metode push menambahkan nilai di akhir array.',
                'The push method appends a value at the end of the array.',
                'push メソッドは配列の最後に値を追加します。'
              ],
              {
                hint: [
                  'Panggil push pada scores.',
                  'Call push on scores.',
                  'scores に対して push を呼びます。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
