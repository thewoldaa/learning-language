// TypeScript — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'ts',
  n: 'TypeScript',
  m: 'TS',
  d: [
    'JavaScript dengan tipe statis.',
    'JavaScript with static types.',
    '静的型付きの JavaScript。'
  ],
  doc: [
    [
      'TypeScript Docs',
      'https://www.typescriptlang.org/docs/'
    ],
    [
      'TS Handbook: Intro',
      'https://www.typescriptlang.org/docs/handbook/2/narrowing.html'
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
          id: 'ts-u1-l1',
          t: [
            'Anotasi tipe',
            'Type annotations',
            '型注釈'
          ],
          lvl: 1,
          x: [
            'TypeScript menambah tipe pada JavaScript. Tipe dicek saat kompilasi.',
            'TypeScript adds types to JavaScript. Types are checked at compile time.',
            'TypeScript は JavaScript に型を加えます。型はコンパイル時に検査されます。'
          ],
          c: 'let age: number = 17;\nconst name: string = "Alya";\nlet active: boolean = true;',
          k: [
            [
              [
                'Kapan tipe dicek?',
                'When are types checked?',
                '型はいつ検査される?'
              ],
              [
                'Saat kompilasi, bukan saat berjalan.',
                'At compile time, not at runtime.',
                '実行時ではなくコンパイル時。'
              ]
            ],
            [
              [
                'Tipe untuk angka?',
                'Type for numbers?',
                '数値の型は?'
              ],
              'number'
            ],
            [
              [
                'Apa itu any?',
                'What is any?',
                'any とは?'
              ],
              [
                'Tipe yang mematikan pengecekan; hindari.',
                'A type that turns checking off; avoid it.',
                '検査を無効にする型。避けましょう。'
              ]
            ],
            [
              [
                'Tipe untuk nilai true/false?',
                'What type holds true/false?',
                'true/false 用の型は?'
              ],
              'boolean'
            ],
            [
              [
                'Apa itu inferensi tipe?',
                'What is type inference?',
                '型推論とは?'
              ],
              [
                'TypeScript menebak tipe dari nilai awal, misalnya let x = 1 bertipe number.',
                'TypeScript guesses the type from the initial value, e.g. let x = 1 is number.',
                'TypeScript は初期値から型を推測します。let x = 1 は number です。'
              ]
            ],
            [
              [
                'Kesalahan umum: string ke number',
                'Common mistake: string into number',
                '文字列を number に入れる間違い'
              ],
              [
                'let age: number = "17"; gagal saat kompilasi karena tipe tidak cocok.',
                'let age: number = "17"; fails at compile time because the types do not match.',
                'let age: number = "17"; は型が合わないためコンパイル時に失敗します。'
              ]
            ]
          ],
          src: [
            [
              'TypeScript Docs',
              'https://www.typescriptlang.org/docs/'
            ],
            [
              'TS Handbook: Everyday Types',
              'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'
            ],
            [
              'TS Handbook: Narrowing',
              'https://www.typescriptlang.org/docs/handbook/2/narrowing.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Mana yang ditolak compiler?',
                'Which one does the compiler reject?',
                'コンパイラが拒否するのはどれ?'
              ],
              [
                'let n: number = 5;',
                'let n: number = "5";',
                'let s: string = "5";'
              ],
              1,
              [
                'String tidak bisa masuk ke number.',
                'A string cannot go into a number.',
                'string は number に代入できません。'
              ]
            ],
            [
              'o',
              [
                'Susun deklarasi age bertipe number.',
                'Build the declaration of age as number.',
                'number 型の age の宣言を作ってください。'
              ],
              [
                'let',
                'age',
                ':',
                'number',
                '=',
                '17',
                ';'
              ],
              [
                'Tipe ditulis setelah titik dua.',
                'The type goes after the colon.',
                '型はコロンの後に書きます。'
              ]
            ],
            [
              'f',
              [
                'Beri tipe teks.',
                'Give it the text type.',
                '文字列の型を付けてください。'
              ],
              'const name: ___ = "Alya";',
              'string',
              [
                'Tipe teks adalah string huruf kecil.',
                'The text type is lowercase string.',
                '文字列型は小文字の string です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: any menonaktifkan pemeriksaan tipe untuk variabel itu.',
                'True or false: any turns off type checking for that variable.',
                '正誤: any はその変数の型チェックを無効にする。'
              ],
              true,
              [
                'any menerima tipe apa pun sehingga compiler berhenti memeriksa nilainya.',
                'any accepts any type, so the compiler stops checking its value.',
                'any はどんな型でも受け入れるため、コンパイラは値のチェックを止めます。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'let age: number = 17;\nage += 1;\nconsole.log(age);',
              '18',
              [
                'age bertambah 1 menjadi 18 dan dicetak.',
                'age increases by 1 to 18 and is printed.',
                'age は1増えて18になり、出力されます。'
              ]
            ],
            [
              'ms',
              [
                'Baris mana yang valid di TypeScript? Pilih semua.',
                'Which lines are valid TypeScript? Select all.',
                'TypeScript で有効な行をすべて選んでください。'
              ],
              [
                'let x: number = 1;',
                'let y = "halo";',
                'let z: number = "1";',
                'const ok: boolean = true;'
              ],
              [
                0,
                1,
                3
              ],
              [
                'Baris ketiga salah karena string "1" bukan number.',
                'The third line is wrong because the string "1" is not a number.',
                '3行目は文字列 "1" が number ではないため間違いです。'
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
                  'number',
                  '17'
                ],
                [
                  'string',
                  '"halo"'
                ],
                [
                  'boolean',
                  'true'
                ],
                [
                  'any',
                  [
                    'tipe apa pun',
                    'any type at all',
                    'どんな型でも'
                  ]
                ]
              ],
              [
                'number untuk angka, string untuk teks, boolean untuk true/false, any untuk apa pun.',
                'number for numbers, string for text, boolean for true/false, any for anything.',
                'number は数値、string は文字列、boolean は true/false、any は何でもを表します。'
              ]
            ],
            [
              'fix',
              [
                'Perbaiki baris ini agar lulus kompilasi dengan age tetap angka 17.',
                'Fix this line so it compiles with age still the number 17.',
                'age が数値17のままコンパイルできるよう修正してください。'
              ],
              'let age: number = "17";',
              [
                'let age: number = 17;'
              ],
              [
                'Anotasi number menuntut nilai angka, bukan string.',
                'A number annotation requires a numeric value, not a string.',
                'number の注釈には文字列ではなく数値が必要です。'
              ],
              {
                hint: [
                  'Hapus tanda kutip di sekitar 17.',
                  'Remove the quotes around 17.',
                  '17 を囲むクォートを外します。'
                ]
              }
            ]
          ]
        },
        {
          id: 'ts-u1-l2',
          lvl: 1,
          t: [
            'Array, tuple, dan enum',
            'Arrays, tuples, and enums',
            '配列・タプル・enum'
          ],
          x: [
            'Array bertipe seperti number[] menyatakan semua elemen bertipe sama. Tuple adalah array dengan jumlah dan urutan tipe tetap, misalnya [string, number] untuk nama dan umur. Enum memberi nama pada pilihan nilai tetap. Jebakan umum: tuple menerima panjang salah hanya bila lewat variabel, jadi tetapkan bentuknya sejak deklarasi.',
            'A typed array such as number[] states every element has the same type. A tuple is an array with a fixed length and order of types, e.g. [string, number] for a name and age. An enum names a fixed set of choices. A common trap: keep the tuple shape at declaration so wrong lengths are caught early.',
            'number[] のような型付き配列は、すべての要素が同じ型であることを表します。タプルは長さと型の順序が固定された配列で、たとえば名前と年齢の [string, number] です。enum は固定の選択肢に名前を付けます。宣言時点からタプルの形を決める点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Array bertipe dan tuple',
                'Typed arrays and tuples',
                '型付き配列とタプル'
              ],
              code: 'const scores: number[] = [80, 90, 70];\n' +
                'const person: [string, number] = ["Alya", 17];\n' +
                'console.log(person[0], scores.length); // Alya 3'
            }
          ],
          k: [
            [
              [
                'Arti number[]?',
                'What does number[] mean?',
                'number[] の意味は?'
              ],
              [
                'Array berisi angka semua.',
                'An array of numbers only.',
                'すべて数値の配列です。'
              ]
            ],
            [
              [
                'Beda tuple dan array biasa?',
                'How does a tuple differ from a plain array?',
                'タプルと普通の配列の違いは?'
              ],
              [
                'Tuple punya panjang dan urutan tipe tetap.',
                'A tuple has a fixed length and order of types.',
                'タプルは長さと型の順序が固定されます。'
              ]
            ],
            [
              [
                'Hasil person[1] untuk ["Alya", 17]?',
                'What is person[1] for ["Alya", 17]?',
                '["Alya", 17] の person[1] は?'
              ],
              '17'
            ],
            [
              [
                'Fungsi enum?',
                'What is an enum for?',
                'enum の役割は?'
              ],
              [
                'Memberi nama pada pilihan nilai yang tetap.',
                'Naming a fixed set of choices.',
                '固定の選択肢に名前を付けます。'
              ]
            ],
            [
              [
                'Tipe elemen tuple [string, number] kedua?',
                'Second element type of [string, number]?',
                '[string, number] の2番目の型は?'
              ],
              'number'
            ],
            [
              [
                'Kesalahan umum: urutan tuple terbalik',
                'Common mistake: reversed tuple order',
                'タプルの順序を逆にする間違い'
              ],
              [
                '[number, string] untuk nama dan umur tertukar dan gagal kompilasi. Urutan harus cocok dengan deklarasi.',
                '[number, string] for a name and age is swapped and fails compilation. The order must match the declaration.',
                '名前と年齢に [number, string] とすると入れ替わりコンパイルに失敗します。順序は宣言に合わせます。'
              ]
            ]
          ],
          src: [
            [
              'TS Handbook: Everyday Types',
              'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'
            ],
            [
              'TS Handbook: Enums',
              'https://www.typescriptlang.org/docs/handbook/enums.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Deklarasi mana yang cocok untuk pasangan [nama, umur]?',
                'Which declaration fits a [name, age] pair?',
                '[名前, 年齢] のペアに合う宣言はどれ?'
              ],
              [
                'const p: [number, string] = [17, "Alya"];',
                'const p: [string, number] = ["Alya", 17];',
                'const p: number[] = ["Alya", 17];'
              ],
              1,
              [
                'Tuple [string, number] menuntut urutan nama dulu baru angka.',
                'The [string, number] tuple requires name first, then a number.',
                'タプル [string, number] は名前の後に数値という順序を要求します。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: string[] hanya boleh berisi string.',
                'True or false: string[] may contain only strings.',
                '正誤: string[] には文字列しか入れられない。'
              ],
              true,
              [
                'Tipe elemen array membatasi semua isinya.',
                'The array element type restricts every entry.',
                '配列の要素型は中身すべてを制限します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'const scores: number[] = [80, 90];\nconsole.log(scores[0] + scores[1]);',
              '170',
              [
                '80 + 90 menghasilkan 170.',
                '80 + 90 gives 170.',
                '80 + 90 は170になります。'
              ]
            ],
            [
              'o',
              [
                'Susun deklarasi tuple person berisi nama dan umur.',
                'Build the tuple declaration person holding a name and age.',
                '名前と年齢を持つタプル person の宣言を作ってください。'
              ],
              [
                'const',
                'person',
                ':',
                '[string, number]',
                '= ["Alya", 17];'
              ],
              [
                'Anotasi tuple ditulis sesudah nama variabel sebelum =.',
                'The tuple annotation goes after the variable name, before =.',
                'タプルの注釈は変数名の後、= の前に書きます。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar scores hanya menerima angka.',
                'Complete it so scores accepts only numbers.',
                'scores が数値だけを受け取るよう補ってください。'
              ],
              'const scores: ___ = [80, 90];',
              'number[]',
              [
                'number[] menyatakan array berisi angka semua.',
                'number[] declares an array of numbers only.',
                'number[] はすべて数値の配列を表します。'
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
                  'number[]',
                  [
                    'array angka',
                    'array of numbers',
                    '数値配列'
                  ]
                ],
                [
                  '[string, number]',
                  [
                    'tuple nama dan angka',
                    'tuple of name and number',
                    '名前と数値のタプル'
                  ]
                ],
                [
                  'string[]',
                  [
                    'array teks',
                    'array of strings',
                    '文字列配列'
                  ]
                ]
              ],
              [
                'Bentuk penulisan tipe menentukan isi yang diizinkan.',
                'The written type form determines which contents are allowed.',
                '型の書き方が許される中身を決めます。'
              ]
            ],
            [
              'bug',
              [
                'Baris deklarasi ini gagal kompilasi karena urutan tuple terbalik. Ketuk barisnya.',
                'This declaration fails to compile because the tuple order is reversed. Tap the line.',
                'タプルの順序が逆で宣言が失敗します。その行をタップしてください。'
              ],
              'const scores: number[] = [80, 90];\n' +
                'const person: [string, number] = [17, "Alya"];\n' +
                'console.log(person[0]);',
              2,
              [
                'Posisi pertama harus string dan kedua number, jadi isinya ["Alya", 17].',
                'The first slot must be string and the second number, so the value is ["Alya", 17].',
                '1番目は文字列、2番目は数値でなければならないため、値は ["Alya", 17] が正解です。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris deklarasi array angka bernama scores berisi 1 dan 2.',
                'Write one line declaring a number array named scores holding 1 and 2.',
                '1と2を持つ数値配列 scores を宣言する1行を書いてください。'
              ],
              [
                'const scores: number[] = [1, 2];',
                'const scores = [1, 2];'
              ],
              [
                'Anotasi number[] membuat isi hanya boleh angka.',
                'The number[] annotation restricts the contents to numbers.',
                'number[] の注釈で、中身は数値だけになります。'
              ],
              {
                hint: [
                  'Tulis const scores lalu titik dua dan number[].',
                  'Write const scores, then a colon and number[].',
                  'const scores の後にコロンと number[] を書きます。'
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
          id: 'ts-u2-l1',
          lvl: 1,
          t: [
            'Union dan type narrowing',
            'Unions and type narrowing',
            'Union と型の絞り込み'
          ],
          x: [
            'Tipe union string-or-number berarti nilai boleh berupa salah satu tipe itu. Type narrowing mempersempit tipe lewat pemeriksaan typeof atau === sehingga di dalam cabang tipenya diketahui pasti. Jebakan umum: memakai nilai sebagai string sebelum narrowing dapat gagal kompilasi.',
            'A union type string-or-number means the value may be either type. Type narrowing narrows the type through typeof or === checks so inside the branch the type is known. A common trap: using the value as a string before narrowing can fail compilation.',
            'Union 型 string-or-number は、値がどちらの型でもよいことを表します。型の絞り込みは typeof や === のチェックで型を狭め、枝の中では型が確定します。絞り込む前に文字列として使うとコンパイルに失敗する点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Union dan narrowing',
                'Unions and narrowing',
                'Union と絞り込み'
              ],
              code: 'function show(v: string | number) {\n' +
                '  if (typeof v === "string") {\n' +
                '    return v.length;\n' +
                '  }\n' +
                '  return v + 1;\n' +
                '}\n' +
                'console.log(show("kode")); // 4'
            }
          ],
          k: [
            [
              [
                'Arti string-or-number?',
                'What does string-or-number mean?',
                'string-or-number の意味は?'
              ],
              [
                'Boleh string atau number.',
                'Either a string or a number.',
                '文字列か数値のどちらかです。'
              ]
            ],
            [
              [
                'Hasil v.length bila v string "kode"?',
                'What is v.length when v is the string "kode"?',
                'v が文字列 "kode" のときの v.length は?'
              ],
              '4'
            ],
            [
              [
                'Fungsi typeof pada narrowing?',
                'What does typeof do in narrowing?',
                '絞り込みでの typeof の役割は?'
              ],
              [
                'Memeriksa tipe runtime agar cabang tahu tipenya.',
                'Checks the runtime type so the branch knows the type.',
                '実行時の型をチェックし、枝の中で型を確定します。'
              ]
            ],
            [
              [
                'Hasil show(41) dengan cabang number v + 1?',
                'What is show(41) on the number branch v + 1?',
                '数値の枝 v + 1 での show(41) は?'
              ],
              '42'
            ],
            [
              [
                'Kenapa cabang else tahu v adalah number?',
                'Why does the else branch know v is number?',
                'else の枝で v が number と分かるのはなぜ?'
              ],
              [
                'Karena kemungkinan string sudah disingkirkan typeof.',
                'Because the string possibility was ruled out by typeof.',
                'typeof によって文字列の可能性が除外されたからです。'
              ]
            ],
            [
              [
                'Kesalahan umum: pakai sebelum narrowing',
                'Common mistake: using it before narrowing',
                '絞り込み前に使う間違い'
              ],
              [
                'Memanggil v.length pada union string-or-number gagal karena number tidak punya length. Sempitkan dulu.',
                'Calling v.length on a string-or-number union fails because number has no length. Narrow first.',
                'string-or-number 型で v.length を呼ぶと number に length が無いため失敗します。先に絞り込みます。'
              ]
            ]
          ],
          src: [
            [
              'TS Handbook: Narrowing',
              'https://www.typescriptlang.org/docs/handbook/2/narrowing.html'
            ],
            [
              'TS Handbook: Everyday Types',
              'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Tipe apa yang diketahui compiler di dalam cabang typeof v === "string"?',
                'What type does the compiler know inside the typeof v === "string" branch?',
                'typeof v === "string" の枝の中でコンパイラが分かる型は?'
              ],
              [
                'string | number',
                'string',
                'number'
              ],
              1,
              [
                'Pemeriksaan typeof mempersempit union menjadi string di cabang itu.',
                'The typeof check narrows the union to string in that branch.',
                'typeof チェックにより、その枝では Union が string に絞られます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: nilai bertipe string-or-number boleh berisi boolean.',
                'True or false: a string-or-number value may hold a boolean.',
                '正誤: string-or-number 型の値に boolean を入れられる。'
              ],
              false,
              [
                'Union hanya mengizinkan tipe yang tertulis: string atau number.',
                'The union allows only the listed types: string or number.',
                'Union で許されるのは書かれた型だけ、つまり文字列か数値です。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'function addOne(v: string | number) {\n' +
                '  if (typeof v === "number") {\n' +
                '    return v + 1;\n' +
                '  }\n' +
                '  return v.length;\n' +
                '}\n' +
                'console.log(addOne(41));',
              '42',
              [
                '41 adalah number sehingga cabang v + 1 berjalan.',
                '41 is a number, so the v + 1 branch runs.',
                '41 は数値なので v + 1 の枝が実行されます。'
              ]
            ],
            [
              'p',
              [
                'Susun fungsi yang mengembalikan panjang bila string selain itu tambah satu.',
                'Put together the function returning length for strings and plus one otherwise.',
                '文字列なら長さ、それ以外は+1を返す関数を組み立ててください。'
              ],
              [
                'function f(v: string | number) {',
                '  if (typeof v === "string") {',
                '    return v.length;',
                '  }',
                '  return v + 1;',
                '}'
              ],
              [
                'typeof mempersempit di cabang pertama dan sisanya pasti number.',
                'typeof narrows the first branch and the remainder is certainly number.',
                'typeof が最初の枝を絞り込み、残りは必ず数値です。'
              ],
              {
                distract: [
                  '  return v.length;'
                ]
              }
            ],
            [
              'f',
              [
                'Lengkapi pemeriksaan agar cabang pertama khusus string.',
                'Complete the check so the first branch is string-only.',
                '最初の枝が文字列専用になるよう補ってください。'
              ],
              'if (___ v === "string") { return v.length; }',
              'typeof',
              [
                'typeof memeriksa tipe runtime sehingga narrowing bisa bekerja.',
                'typeof checks the runtime type so narrowing can work.',
                'typeof は実行時の型をチェックし、絞り込みを可能にします。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan pemeriksaan dengan tipe hasilnya.',
                'Match each check with the type it proves.',
                '各チェックを、それが示す型と組み合わせてください。'
              ],
              [
                [
                  'typeof v === "string"',
                  'string'
                ],
                [
                  'typeof v === "number"',
                  'number'
                ],
                [
                  'v === null',
                  'null'
                ]
              ],
              [
                'Tiap pemeriksaan mempersempit union ke satu tipe pada cabangnya.',
                'Each check narrows the union to one type in its branch.',
                '各チェックは、その枝で Union を1つの型に絞ります。'
              ]
            ],
            [
              'bug',
              [
                'Baris ini gagal kompilasi karena length dipanggil pada union. Ketuk baris yang salah.',
                'This line fails to compile because length is called on the union. Tap the wrong line.',
                'Union に対して length を呼ぶため失敗します。間違った行をタップしてください。'
              ],
              'function show(v: string | number) {\n  return v.length;\n}',
              2,
              [
                'number tidak punya length. Tambahkan pemeriksaan typeof lebih dulu.',
                'number has no length. Add a typeof check first.',
                'number には length がありません。先に typeof チェックを入れます。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris pemeriksaan yang membuktikan v adalah string.',
                'Write one check line that proves v is a string.',
                'v が文字列であることを示すチェックの1行を書いてください。'
              ],
              [
                'if (typeof v === "string") {',
                'typeof v === "string"'
              ],
              [
                'typeof v === "string" mempersempit v menjadi string di dalam cabangnya.',
                'typeof v === "string" narrows v to string inside its branch.',
                'typeof v === "string" により、その枝の中では v が string に絞られます。'
              ],
              {
                hint: [
                  'Gabungkan typeof dengan === "string".',
                  'Combine typeof with === "string".',
                  'typeof と === "string" を組み合わせます。'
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
          id: 'ts-u6-l1',
          t: [
            'Interface',
            'Interfaces',
            'インターフェース'
          ],
          lvl: 1,
          x: [
            'interface mendefinisikan bentuk objek.',
            'An interface defines the shape of an object.',
            'interface はオブジェクトの形を定義します。'
          ],
          c: 'interface User {\n  name: string;\n  age: number;\n}\nconst u: User = { name: "Alya", age: 17 };',
          k: [
            [
              [
                'Fungsi interface?',
                'What is an interface for?',
                'interface の役割は?'
              ],
              [
                'Mendeskripsikan bentuk objek.',
                'Describing the shape of objects.',
                'オブジェクトの形を記述すること。'
              ]
            ],
            [
              [
                'Properti opsional?',
                'Optional property?',
                '省略可能なプロパティは?'
              ],
              [
                'Pakai tanda tanya: age?: number.',
                'Use a question mark: age?: number.',
                '? を付けます: age?: number。'
              ]
            ],
            [
              [
                'Beda interface dan type?',
                'interface vs type?',
                'interface と type の違いは?'
              ],
              [
                'Interface bisa di-extend dan digabung; type lebih fleksibel (union).',
                'Interfaces can extend and merge; type is more flexible (unions).',
                'interface は拡張・統合でき、type はより柔軟(ユニオンなど)です。'
              ]
            ],
            [
              [
                'Kata kunci interface extends?',
                'What does extends do on an interface?',
                'interface の extends の役割は?'
              ],
              [
                'Menurunkan properti dari interface lain untuk dipakai ulang.',
                'Inherits properties from another interface for reuse.',
                '別の interface のプロパティを引き継いで再利用します。'
              ]
            ],
            [
              [
                'Hasil u.name untuk u = { name: "Alya", age: 17 }?',
                'What is u.name for u = { name: "Alya", age: 17 }?',
                'u = { name: "Alya", age: 17 } の u.name は?'
              ],
              '"Alya"'
            ],
            [
              [
                'Kesalahan umum: properti wajib hilang',
                'Common mistake: missing a required property',
                '必須プロパティ不足の間違い'
              ],
              [
                'Objek tanpa age padahal age wajib ditolak compiler. Jadikan age? bila memang boleh kosong.',
                'An object without age is rejected when age is required. Use age? when it may be absent.',
                'age が必須なのに無いオブジェクトはコンパイラに拒否されます。欠けてもよい場合は age? とします。'
              ]
            ]
          ],
          src: [
            [
              'TypeScript Docs',
              'https://www.typescriptlang.org/docs/'
            ],
            [
              'TS Handbook: Objects',
              'https://www.typescriptlang.org/docs/handbook/2/objects.html'
            ],
            [
              'TS Handbook: Functions',
              'https://www.typescriptlang.org/docs/handbook/2/functions.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Cara menandai email sebagai opsional?',
                'How do you mark email as optional?',
                'email を省略可能にするには?'
              ],
              [
                'email?: string;',
                'email: string?;',
                'optional email: string;'
              ],
              0,
              [
                'Tanda tanya setelah nama properti.',
                'A question mark after the property name.',
                'プロパティ名の後に ? を付けます。'
              ]
            ],
            [
              'o',
              [
                'Susun kerangka interface Book.',
                'Build the skeleton of interface Book.',
                'interface Book の骨組みを作ってください。'
              ],
              [
                'interface',
                'Book',
                '{',
                'title: string;',
                '}'
              ],
              [
                'Kata kunci, nama, kurung, isi, kurung tutup.',
                'Keyword, name, brace, body, closing brace.',
                'キーワード、名前、{、中身、}。'
              ]
            ],
            [
              'f',
              [
                'Beri tipe kembalian number.',
                'Add the number return type.',
                '戻り値の型 number を付けてください。'
              ],
              'function double(n: number): ___ { return n * 2; }',
              'number',
              [
                'Tipe kembalian ditulis setelah parameter.',
                'The return type goes after the parameters.',
                '戻り値の型は引数の後に書きます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: pada interface, age?: number berarti age boleh tidak ada.',
                'True or false: in an interface, age?: number means age may be absent.',
                '正誤: interface で age?: number は age がなくてよいという意味である。'
              ],
              true,
              [
                'Tanda ? menandai properti opsional.',
                'The ? marks an optional property.',
                '? は任意プロパティを示します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'interface User { name: string; age: number; }\n' +
                'const u: User = { name: "Alya", age: 17 };\n' +
                'console.log(u.age);',
              '17',
              [
                'Properti age dari objek u bernilai 17.',
                'The age property of u is 17.',
                'オブジェクト u の age プロパティは17です。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang interface? Pilih semua.',
                'Which statements about interfaces are true? Select all.',
                'interface について正しい文をすべて選んでください。'
              ],
              [
                [
                  'Properti wajib harus ada pada objek bertipe itu.',
                  'Required properties must exist on objects of that type.',
                  '必須プロパティはその型のオブジェクトに必要です。'
                ],
                [
                  'Interface hilang total saat runtime; hanya untuk kompilasi.',
                  'Interfaces vanish at runtime; they exist only for compilation.',
                  'interface は実行時には消え、コンパイル時だけ存在します。'
                ],
                [
                  'Interface tidak bisa dipakai untuk bentuk objek sama sekali.',
                  'Interfaces cannot describe object shapes at all.',
                  'interface はオブジェクトの形を表せません。'
                ],
                [
                  'Satu interface bisa extends interface lain.',
                  'One interface can extend another interface.',
                  'interface は別の interface を extends できます。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'Interface memang dipakai untuk menggambarkan bentuk objek.',
                'Interfaces are used to describe object shapes.',
                'interface はオブジェクトの形を表すために使います。'
              ]
            ],
            [
              'p',
              [
                'Susun definisi interface User dengan name dan age.',
                'Put together the User interface definition with name and age.',
                'name と age を持つ interface User の定義を組み立ててください。'
              ],
              [
                'interface User {',
                '  name: string;',
                '  age: number;',
                '}'
              ],
              [
                'Isi interface adalah daftar properti bertipe diakhiri titik koma.',
                'An interface body lists typed properties ending with semicolons.',
                'interface の中身は、セミコロンで終わる型付きプロパティのリストです。'
              ]
            ],
            [
              'bug',
              [
                'Kode ini gagal kompilasi: satu properti wajib hilang. Ketuk baris objeknya.',
                'This fails to compile: a required property is missing. Tap the object line.',
                '必須プロパティが欠けてコンパイルに失敗します。オブジェクトの行をタップしてください。'
              ],
              'interface User {\n  name: string;\n  age: number;\n}\nconst u: User = { name: "Alya" };',
              5,
              [
                'age wajib ada tetapi tidak ditulis pada objek.',
                'age is required but missing from the object.',
                'age は必須ですがオブジェクトに書かれていません。'
              ],
              {
                hint: [
                  'Bandingkan properti interface dengan isi objek.',
                  'Compare the interface properties with the object contents.',
                  'interface のプロパティとオブジェクトの中身を比べます。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
