// Rust — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'rs',
  n: 'Rust',
  m: 'Rs',
  d: [
    'Cepat dan aman memori tanpa garbage collector.',
    'Fast and memory-safe without a garbage collector.',
    'GC なしで高速かつメモリ安全。'
  ],
  doc: [
    [
      'The Rust Book',
      'https://doc.rust-lang.org/book/'
    ],
    [
      'Rust by Example',
      'https://doc.rust-lang.org/rust-by-example/'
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
          id: 'rs-u1-l1',
          t: [
            'Variabel dan mut',
            'Variables and mut',
            '変数と mut'
          ],
          lvl: 1,
          x: [
            'Variabel Rust tidak bisa diubah secara bawaan. Tambahkan mut untuk mengubahnya.',
            'Rust variables are immutable by default. Add mut to change them.',
            'Rust の変数は標準では変更できません。変更するには mut を付けます。'
          ],
          c: 'let x = 5;\nlet mut y = 1;\ny += x;\nprintln!("{}", y); // 6',
          k: [
            [
              [
                'Default variabel Rust?',
                'Default for Rust variables?',
                'Rust の変数の標準は?'
              ],
              [
                'Immutable, tidak bisa diubah.',
                'Immutable, cannot be changed.',
                '不変で、変更できません。'
              ]
            ],
            [
              [
                'Kata kunci agar bisa diubah?',
                'Keyword to make it changeable?',
                '変更可能にするキーワードは?'
              ],
              'mut'
            ],
            [
              [
                'Apa itu shadowing?',
                'What is shadowing?',
                'シャドーイングとは?'
              ],
              [
                'Mendeklarasikan ulang nama dengan let.',
                'Redeclaring a name with let.',
                'let で同じ名前を再宣言すること。'
              ]
            ],
            [
              [
                'Konstanta Rust ditulis dengan kata kunci apa?',
                'Which keyword declares a Rust constant?',
                'Rust の定数はどのキーワードで宣言する?'
              ],
              'const'
            ],
            [
              [
                'Tipe skalar untuk bilangan bulat umum?',
                'Common integer scalar type?',
                '一般的な整数のスカラー型は?'
              ],
              'i32'
            ],
            [
              [
                'Kesalahan umum: mengubah variabel immutable',
                'Common mistake: changing an immutable variable',
                '不変変数を変更する間違い'
              ],
              [
                'let x = 5; lalu x = 6; gagal kompilasi. Tambahkan mut bila memang harus berubah.',
                'let x = 5; then x = 6; fails to compile. Add mut when it must change.',
                'let x = 5; の後に x = 6; とするとコンパイルに失敗します。変える必要がある場合は mut を付けます。'
              ]
            ]
          ],
          src: [
            [
              'The Rust Book',
              'https://doc.rust-lang.org/book/'
            ],
            [
              'Rust by Example',
              'https://doc.rust-lang.org/rust-by-example/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Kode mana yang gagal dikompilasi?',
                'Which code fails to compile?',
                'コンパイルに失敗するのはどれ?'
              ],
              [
                'let mut a = 1; a = 2;',
                'let a = 1; a = 2;',
                'let a = 1; let a = 2;'
              ],
              1,
              [
                'Tanpa mut tidak bisa di-assign ulang. Opsi ketiga adalah shadowing yang sah.',
                'Without mut you cannot reassign. The third is valid shadowing.',
                'mut がないと再代入できません。3つ目は有効なシャドーイングです。'
              ]
            ],
            [
              'o',
              [
                'Susun deklarasi score yang bisa diubah.',
                'Build a mutable score declaration.',
                '変更可能な score の宣言を作ってください。'
              ],
              [
                'let',
                'mut',
                'score',
                '=',
                '0',
                ';'
              ],
              [
                'mut diletakkan sesudah let.',
                'mut goes right after let.',
                'mut は let の直後に置きます。'
              ]
            ],
            [
              'f',
              [
                'Agar score bisa ditambah.',
                'So that score can be incremented.',
                'score を増やせるようにしてください。'
              ],
              'let ___ score = 0;',
              'mut',
              [
                'mut membuat variabel mutable.',
                'mut makes the variable mutable.',
                'mut で変数が可変になります。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: shadowing boleh mengganti tipe variabel.',
                'True or false: shadowing may change a variable type.',
                '正誤: シャドーイングでは変数の型を変えられる。'
              ],
              true,
              [
                'let baru membuat variabel baru yang menutup lama, bahkan dengan tipe berbeda.',
                'A new let creates a new variable hiding the old one, even with a different type.',
                '新しい let は古いものを隠す新しい変数を作り、型が違っても構いません。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'fn main() {\n    let mut x = 5;\n    x += 2;\n    println!("{}", x);\n}',
              '7',
              [
                'x mulai 5 lalu ditambah 2 menjadi 7.',
                'x starts at 5 and then gains 2, becoming 7.',
                'x は5から始まり2増えて7になります。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang variabel Rust? Pilih semua.',
                'Which statements about Rust variables are true? Select all.',
                'Rust の変数について正しい文をすべて選んでください。'
              ],
              [
                [
                  'Variabel let bersifat immutable secara bawaan.',
                  'let variables are immutable by default.',
                  'let 変数はデフォルトで不変です。'
                ],
                [
                  'mut mengizinkan perubahan nilai variabel.',
                  'mut allows changing a variable value.',
                  'mut は変数の値を変更できます。'
                ],
                [
                  'Shadowing menghapus variabel lama dari memori seketika.',
                  'Shadowing instantly erases the old variable from memory.',
                  'シャドーイングは古い変数を直ちにメモリから消します。'
                ],
                [
                  'Konstanta const tidak bisa di-assign ulang.',
                  'const constants cannot be reassigned.',
                  '定数 const は再代入できません。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'Shadowing hanya menutupi nama; variabel lama tidak langsung terhapus.',
                'Shadowing only hides the name; the old variable is not erased at once.',
                'シャドーイングは名前を隠すだけで、古い変数が直ちに消えるわけではありません。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan istilah dengan artinya.',
                'Match each term with its meaning.',
                '各用語を意味と組み合わせてください。'
              ],
              [
                [
                  'let',
                  [
                    'mengikat nilai baru',
                    'binds a new value',
                    '新しい値を束縛'
                  ]
                ],
                [
                  'mut',
                  [
                    'mengizinkan perubahan',
                    'allows mutation',
                    '変更を許可'
                  ]
                ],
                [
                  'const',
                  [
                    'konstanta bertipe tetap',
                    'typed constant',
                    '型付き定数'
                  ]
                ],
                [
                  'shadowing',
                  [
                    'menutupi nama lama',
                    'hides an earlier name',
                    '以前の名前を隠す'
                  ]
                ]
              ],
              [
                'let mengikat, mut mengubah izin, const menetapkan, shadowing menutupi.',
                'let binds, mut permits change, const fixes, shadowing hides.',
                'let は束縛し、mut は変更を許可し、const は固定し、シャドーイングは隠します。'
              ]
            ],
            [
              'fix',
              [
                'Perbaiki deklarasi ini agar x benar-benar bisa diubah.',
                'Fix this declaration so x really can change.',
                'x が実際に変更できるよう宣言を修正してください。'
              ],
              'mut let x = 5;',
              [
                'let mut x = 5;'
              ],
              [
                'Urutan yang benar adalah let mut, bukan mut let.',
                'The correct order is let mut, not mut let.',
                '正しい順序は mut let ではなく let mut です。'
              ],
              {
                hint: [
                  'let selalu datang sebelum mut.',
                  'let always comes before mut.',
                  'let は常に mut の前に来ます。'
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
          id: 'rs-u4-l1',
          t: [
            'Fungsi',
            'Functions',
            '関数'
          ],
          lvl: 1,
          x: [
            'Fungsi memakai fn. Ekspresi terakhir tanpa titik koma menjadi nilai kembalian.',
            'Functions use fn. The last expression without a semicolon is the return value.',
            '関数は fn で定義します。末尾のセミコロンなしの式が戻り値になります。'
          ],
          c: 'fn add(a: i32, b: i32) -> i32 {\n    a + b\n}',
          k: [
            [
              [
                'Tipe kembalian ditulis di mana?',
                'Where does the return type go?',
                '戻り値の型はどこに書く?'
              ],
              [
                'Setelah panah: -> i32.',
                'After the arrow: -> i32.',
                '矢印の後: -> i32。'
              ]
            ],
            [
              [
                'Baris tanpa titik koma di akhir?',
                'A final line without a semicolon?',
                '末尾のセミコロンなしの行は?'
              ],
              [
                'Ekspresi yang menjadi nilai kembalian.',
                'An expression that becomes the return value.',
                '戻り値になる式です。'
              ]
            ],
            [
              [
                'i32 itu apa?',
                'What is i32?',
                'i32 とは?'
              ],
              [
                'Bilangan bulat bertanda 32 bit.',
                'A 32-bit signed integer.',
                '32ビット符号付き整数。'
              ]
            ],
            [
              [
                'Fungsi tanpa tipe kembalian mengembalikan apa?',
                'What does a function with no return type give back?',
                '戻り値の型がない関数は何を返す?'
              ],
              '()'
            ],
            [
              [
                'Hasil add(2, 3) untuk fn add di materi?',
                'What is add(2, 3) for the lesson fn add?',
                '例の fn add の add(2, 3) は?'
              ],
              '5'
            ],
            [
              [
                'Kesalahan umum: titik koma pada ekspresi akhir',
                'Common mistake: semicolon on the final expression',
                '最後の式へのセミコロン'
              ],
              [
                'a + b; di akhir fungsi bertipe i32 membuat hasilnya () sehingga gagal kompilasi. Hapus titik komanya.',
                'a + b; at the end of an i32 function makes the result (), failing compilation. Remove the semicolon.',
                'i32 を返す関数の最後に a + b; と書くと結果が () になりコンパイルに失敗します。セミコロンを外しましょう。'
              ]
            ]
          ],
          src: [
            [
              'The Rust Book',
              'https://doc.rust-lang.org/book/'
            ],
            [
              'Rust by Example',
              'https://doc.rust-lang.org/rust-by-example/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa yang terjadi bila a + b diberi titik koma?',
                'What happens if a + b gets a semicolon?',
                'a + b にセミコロンを付けるとどうなる?'
              ],
              [
                [
                  'Tetap mengembalikan jumlah',
                  'Still returns the sum',
                  '合計が返される'
                ],
                [
                  'Error: mengembalikan () bukan i32',
                  'Error: returns () instead of i32',
                  'エラー: i32 ではなく () を返す'
                ],
                [
                  'Mengembalikan 0',
                  'Returns 0',
                  '0 を返す'
                ]
              ],
              1,
              [
                'Dengan titik koma ia menjadi pernyataan.',
                'With a semicolon it becomes a statement.',
                'セミコロンを付けると文になります。'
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
                'fn',
                'mul',
                '(a: i32, b: i32)',
                '->',
                'i32',
                '{ a * b }'
              ],
              [
                'fn, nama, parameter, tipe kembalian, badan.',
                'fn, name, params, return type, body.',
                'fn、名前、引数、戻り値の型、本体。'
              ]
            ],
            [
              'f',
              [
                'Kata kunci fungsi.',
                'The function keyword.',
                '関数のキーワード。'
              ],
              '___ hello() { println!("Hi"); }',
              'fn',
              [
                'Fungsi dideklarasikan dengan fn.',
                'Functions are declared with fn.',
                '関数は fn で宣言します。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: ekspresi terakhir tanpa titik koma menjadi nilai kembalian fungsi.',
                'True or false: the final expression without a semicolon is the return value.',
                '正誤: セミコロンのない最後の式が関数の戻り値になる。'
              ],
              true,
              [
                'Inilah aturan ekspresi Rust: tanpa ; berarti nilai, dengan ; berarti pernyataan.',
                'This is the Rust expression rule: no ; means a value, with ; means a statement.',
                'これが Rust の式の規則で、; がなければ値、あれば文を意味します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\nfn main() {\n    println!("{}", add(2, 3));\n}',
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
                'Pernyataan mana yang benar tentang fungsi Rust? Pilih semua.',
                'Which statements about Rust functions are true? Select all.',
                'Rust の関数について正しい文をすべて選んでください。'
              ],
              [
                [
                  'Setiap parameter wajib punya anotasi tipe.',
                  'Every parameter needs a type annotation.',
                  'すべての仮引数には型注釈が必要です。'
                ],
                [
                  'Tipe kembalian ditulis sesudah -> .',
                  'The return type is written after ->.',
                  '戻り値の型は -> の後に書きます。'
                ],
                [
                  'Fungsi bisa dipanggil sebelum didefinisikan dalam file yang sama.',
                  'Functions can be called before their definition in the same file.',
                  '関数は同じファイル内で定義より前に呼び出せます。'
                ],
                [
                  'Parameter tanpa tipe otomatis menjadi i32.',
                  'Untyped parameters automatically become i32.',
                  '型なしの仮引数は自動で i32 になります。'
                ]
              ],
              [
                0,
                1,
                2
              ],
              [
                'Rust tidak menebak tipe parameter; anotasi wajib ada.',
                'Rust never guesses parameter types; annotations are required.',
                'Rust は仮引数の型を推測しません。注釈が必須です。'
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
                'fn mul(a: i32, b: i32) -> i32 {',
                '    a * b',
                '}'
              ],
              [
                'Baris terakhir tanpa titik koma adalah nilai kembalian.',
                'The last line without a semicolon is the return value.',
                'セミコロンのない最後の行が戻り値です。'
              ],
              {
                distract: [
                  '    a * b;'
                ]
              }
            ],
            [
              'bug',
              [
                'Fungsi ini gagal kompilasi karena hasilnya (). Ketuk baris penyebabnya.',
                'This function fails to compile because its result is (). Tap the offending line.',
                '結果が () になるため失敗します。原因の行をタップしてください。'
              ],
              'fn add(a: i32, b: i32) -> i32 {\n    a + b;\n}',
              2,
              [
                'Titik koma mengubah ekspresi menjadi pernyataan bernilai (). Hapus titik komanya.',
                'The semicolon turns the expression into a statement valued (). Remove it.',
                'セミコロンにより式が () の文になってしまいます。セミコロンを外しましょう。'
              ],
              {
                hint: [
                  'Perhatikan akhir baris a + b.',
                  'Look at the end of the a + b line.',
                  'a + b の行末に注目してください。'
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
          id: 'rs-u5-l1',
          lvl: 2,
          t: [
            'Vec: array dinamis',
            'Vec: dynamic arrays',
            'Vec: 動的配列'
          ],
          x: [
            'Vec menyimpan daftar nilai bertipe sama yang panjangnya bisa berubah. push menambah elemen di akhir dan len memberi jumlah elemen. Jebakan umum: semua elemen Vec harus bertipe sama, jadi jangan campur angka dan teks dalam satu Vec.',
            'Vec stores a list of same-typed values whose length can change. push appends an element at the end and len gives the element count. A common trap: every Vec element must share one type, so do not mix numbers and text in one Vec.',
            'Vec は同じ型の値を保持し、長さを変えられます。push は最後に要素を追加し、len は要素数を返します。Vec の要素はすべて同じ型でなければならないため、数値と文字列を1つの Vec に混ぜない点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Dasar Vec',
                'Vec basics',
                'Vec の基本'
              ],
              code: 'fn main() {\n' +
                '    let mut v = Vec::new();\n' +
                '    v.push(10);\n' +
                '    v.push(20);\n' +
                '    println!("{} {}", v.len(), v[0]);\n' +
                '}'
            }
          ],
          k: [
            [
              [
                'Cara membuat Vec kosong?',
                'How do you create an empty Vec?',
                '空の Vec の作り方は?'
              ],
              'Vec::new()'
            ],
            [
              [
                'Metode menambah elemen Vec?',
                'Method that appends to a Vec?',
                'Vec に要素を追加するメソッドは?'
              ],
              'push'
            ],
            [
              [
                'Hasil v.len() sesudah dua push?',
                'v.len() after two pushes?',
                'push を2回した後の v.len() は?'
              ],
              '2'
            ],
            [
              [
                'Hasil v[0] setelah push 10 lalu 20?',
                'v[0] after pushing 10 then 20?',
                '10、20の順に push した後の v[0] は?'
              ],
              '10'
            ],
            [
              [
                'Kenapa Vec perlu mut untuk push?',
                'Why does a Vec need mut for push?',
                'push に mut が必要な理由は?'
              ],
              [
                'push mengubah isi Vec, dan perubahan butuh mut.',
                'push changes the Vec contents, and changes require mut.',
                'push は Vec の中身を変えるため、変更には mut が必要です。'
              ]
            ],
            [
              [
                'Kesalahan umum: tipe elemen campur',
                'Common mistake: mixed element types',
                '要素型を混ぜる間違い'
              ],
              [
                'push angka lalu teks ke Vec yang sama gagal karena tipe elemen harus satu.',
                'Pushing a number then text into one Vec fails because elements share one type.',
                '同じ Vec に数値の後に文字列を push すると、要素型が統一できないため失敗します。'
              ]
            ]
          ],
          src: [
            [
              'Rust Book: Vec',
              'https://doc.rust-lang.org/book/ch08-01-vecs.html'
            ],
            [
              'Rust by Example: Vec',
              'https://doc.rust-lang.org/rust-by-example/primitives/array.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa tipe elemen Vec dari contoh sesudah push(10) dan push(20)?',
                'What is the element type of the example Vec after push(10) and push(20)?',
                'push(10) と push(20) の後の例の Vec の要素型は?'
              ],
              [
                'i32',
                'String',
                'f64'
              ],
              0,
              [
                '10 dan 20 adalah bilangan bulat; Rust memilih i32 sebagai tipe elemennya.',
                '10 and 20 are integers; Rust picks i32 as the element type.',
                '10 と20 は整数であり、Rust は要素型として i32 を選びます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: Vec bisa berisi angka dan string sekaligus.',
                'True or false: a Vec can hold numbers and strings at the same time.',
                '正誤: Vec には数値と文字列を同時に入れられる。'
              ],
              false,
              [
                'Semua elemen satu Vec harus satu tipe yang sama.',
                'All elements of one Vec must share a single type.',
                '1つの Vec の要素はすべて同じ型でなければなりません。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'fn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(7);\n    println!("{}", v[0]);\n}',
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
                'Susun baris yang menambah 5 ke Vec v.',
                'Build the line that appends 5 to the Vec v.',
                'Vec v に 5 を追加する行を作ってください。'
              ],
              [
                'v.push (5);'
              ],
              [
                'push dipanggil pada Vec dengan nilai sebagai argumen.',
                'push is called on the Vec with the value as its argument.',
                'push は値を引数として Vec に対して呼び出します。'
              ]
            ],
            [
              'w',
              [
                'Susun kode membuat Vec lalu menambah satu nilai.',
                'Put together code creating a Vec then adding one value.',
                'Vec を作って値を1つ追加するコードを組み立ててください。'
              ],
              [
                'let mut v = Vec::new();\nv.push(10);'
              ],
              [
                'Vec kosong dibuat dengan Vec::new(), lalu push menambah isinya.',
                'An empty Vec comes from Vec::new(), then push adds to it.',
                '空の Vec は Vec::new() で作り、push で中身を増やします。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar v adalah Vec berisi i32.',
                'Complete it so v is a Vec of i32.',
                'v が i32 の Vec になるよう補ってください。'
              ],
              'let mut v: ___ = Vec::new();',
              'Vec<i32>',
              [
                'Anotasi Vec<i32> menetapkan tipe elemennya.',
                'The Vec<i32> annotation fixes the element type.',
                'Vec<i32> の注釈で要素型が決まります。'
              ],
              {
                hint: [
                  'Tulis Vec lalu tipe elemen di dalam kurung sudut.',
                  'Write Vec then the element type inside angle brackets.',
                  'Vec と書き、山括弧の中に要素型を入れます。'
                ]
              }
            ],
            [
              'bug',
              [
                'Baris ini gagal kompilasi karena push mengubah Vec immutable. Ketuk barisnya.',
                'This line fails to compile because push mutates an immutable Vec. Tap the line.',
                '不変の Vec を push しようとして失敗します。その行をタップしてください。'
              ],
              'fn main() {\n    let v = Vec::new();\n    v.push(10);\n}',
              3,
              [
                'push butuh variabel mut. Ubah deklarasi menjadi let mut v.',
                'push needs a mut variable. Change the declaration to let mut v.',
                'push には mut が必要です。宣言を let mut v に変えましょう。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang membuat Vec kosong yang bisa diubah.',
                'Write one line creating an empty mutable Vec.',
                '変更可能な空の Vec を作る1行を書いてください。'
              ],
              [
                'let mut v = Vec::new();',
                'let mut v: Vec<_> = Vec::new();'
              ],
              [
                'Vec kosong dibuat dengan Vec::new() dan mut mengizinkan push.',
                'An empty Vec comes from Vec::new() and mut allows push.',
                '空の Vec は Vec::new() で作り、mut により push が可能になります。'
              ],
              {
                hint: [
                  'Kombinasikan let mut dengan Vec::new().',
                  'Combine let mut with Vec::new().',
                  'let mut と Vec::new() を組み合わせます。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
