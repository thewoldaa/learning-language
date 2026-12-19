// C++ — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'cpp',
  n: 'C++',
  m: 'C++',
  d: [
    'Kontrol penuh atas performa dan memori.',
    'Full control over performance and memory.',
    '性能とメモリを完全に制御できます。'
  ],
  doc: [
    [
      'learncpp.com',
      'https://www.learncpp.com'
    ],
    [
      'cppreference',
      'https://en.cppreference.com'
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
          id: 'cpp-u1-l1',
          t: [
            'Variabel dan tipe',
            'Variables and types',
            '変数と型'
          ],
          lvl: 1,
          x: [
            'C++ bertipe statis. auto membiarkan compiler menebak tipe.',
            'C++ is statically typed. auto lets the compiler infer the type.',
            'C++ は静的型付けです。auto を使うとコンパイラが型を推論します。'
          ],
          c: '#include <iostream>\n' +
            '#include <string>\n' +
            '\n' +
            'int main() {\n' +
            '    int age = 17;\n' +
            '    std::string name = "Alya";\n' +
            '    auto score = 9.5;\n' +
            '    std::cout << name << " " << age << "\\n";\n' +
            '}',
          k: [
            [
              [
                'Fungsi auto?',
                'What does auto do?',
                'auto の役割は?'
              ],
              [
                'Compiler menyimpulkan tipe dari nilai awal.',
                'The compiler infers the type from the initial value.',
                '初期値から型を推論します。'
              ]
            ],
            [
              [
                'Header untuk cout?',
                'Header for cout?',
                'cout のヘッダは?'
              ],
              '<iostream>'
            ],
            [
              [
                'Tipe teks?',
                'The text type?',
                '文字列の型は?'
              ],
              [
                'std::string dari header <string>.',
                'std::string from the <string> header.',
                '<string> ヘッダの std::string。'
              ]
            ],
            [
              [
                'Hasil keluaran contoh materi?',
                'What does the lesson example print?',
                '例の出力は?'
              ],
              '"Alya 17"'
            ],
            [
              [
                'Tipe hasil auto score = 9.5?',
                'Type of auto score = 9.5?',
                'auto score = 9.5 の型は?'
              ],
              'double'
            ],
            [
              [
                'Kesalahan umum: cout tanpa include',
                'Common mistake: cout without the include',
                'include なしで cout を使う間違い'
              ],
              [
                'Tanpa #include <iostream>, std::cout tidak dikenal dan kompilasi gagal.',
                'Without #include <iostream>, std::cout is unknown and compilation fails.',
                '#include <iostream> が無いと std::cout は知られておらずコンパイルに失敗します。'
              ]
            ]
          ],
          src: [
            [
              'learncpp.com',
              'https://www.learncpp.com'
            ],
            [
              'cppreference',
              'https://en.cppreference.com'
            ]
          ],
          e: [
            [
              'c',
              [
                'Tipe yang tepat untuk 3.14?',
                'Which type fits 3.14?',
                '3.14 に合う型は?'
              ],
              [
                'int',
                'double',
                'char'
              ],
              1,
              [
                'double menyimpan bilangan desimal.',
                'double stores decimal numbers.',
                'double は小数を保持します。'
              ]
            ],
            [
              'o',
              [
                'Susun deklarasi age bertipe int.',
                'Build the declaration of age as int.',
                'int 型の age の宣言を作ってください。'
              ],
              [
                'int',
                'age',
                '=',
                '17',
                ';'
              ],
              [
                'Tipe dulu, lalu nama.',
                'Type first, then name.',
                '型が先、次に名前。'
              ]
            ],
            [
              'f',
              [
                'Agar compiler menebak tipe.',
                'So the compiler infers the type.',
                'コンパイラに型を推論させてください。'
              ],
              '___ score = 9.5;',
              'auto',
              [
                'auto menyimpulkan tipe double.',
                'auto infers double.',
                'auto が double を推論します。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: tipe variabel C++ ditentukan saat kompilasi dan tidak diam-diam berubah.',
                'True or false: C++ variable types are fixed at compile time and do not silently change.',
                '正誤: C++ の変数型はコンパイル時に決まり、勝手には変わらない。'
              ],
              true,
              [
                'C++ bertipe statis; nilai dengan tipe lain butuh konversi atau casting.',
                'C++ is statically typed; other-typed values need conversion or a cast.',
                'C++ は静的型付けで、別の型の値には変換やキャストが必要です。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              '#include <iostream>\nint main() {\n    int age = 17;\n    std::cout << age + 1;\n}',
              '18',
              [
                'age + 1 adalah 18 dan dicetak tanpa spasi tambahan.',
                'age + 1 is 18 and printed with no extra space.',
                'age + 1 は18で、余分なスペースなく出力されます。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang C++? Pilih semua.',
                'Which statements about C++ are true? Select all.',
                'C++ について正しい文をすべて選んでください。'
              ],
              [
                [
                  'auto menyimpulkan tipe dari nilai awal.',
                  'auto deduces the type from the initial value.',
                  'auto は初期値から型を推測します。'
                ],
                [
                  'Tipe variabel boleh berubah diam-diam saat runtime.',
                  'Variable types may silently change at runtime.',
                  '変数型は実行中に勝手に変わります。'
                ],
                [
                  'Pernyataan diakhiri titik koma.',
                  'Statements end with a semicolon.',
                  '文はセミコロンで終わります。'
                ],
                [
                  'std::string menyimpan teks.',
                  'std::string stores text.',
                  'std::string は文字列を保持します。'
                ]
              ],
              [
                0,
                2,
                3
              ],
              [
                'Tipe statis berarti tipe tidak berubah saat runtime.',
                'Static typing means types never change at runtime.',
                '静的型付けでは型は実行中に変わりません。'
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
                  'int',
                  [
                    'bilangan bulat',
                    'integer',
                    '整数'
                  ]
                ],
                [
                  'std::string',
                  [
                    'teks',
                    'text',
                    '文字列'
                  ]
                ],
                [
                  'auto',
                  [
                    'tipe disimpulkan compiler',
                    'type deduced by the compiler',
                    'コンパイラが推測する型'
                  ]
                ],
                [
                  'std::cout',
                  [
                    'menulis ke layar',
                    'writes to the screen',
                    '画面に書く'
                  ]
                ]
              ],
              [
                'int angka bulat, string teks, auto disimpulkan, cout untuk output.',
                'int is an integer, string is text, auto is deduced, cout writes output.',
                'int は整数、string は文字列、auto は推測され、cout は出力します。'
              ]
            ],
            [
              'fix',
              [
                'Perbaiki baris ini agar kompilasi berhasil.',
                'Fix this line so it compiles.',
                'コンパイルできるようこの行を修正してください。'
              ],
              'std::cout << age',
              [
                'std::cout << age;'
              ],
              [
                'Pernyataan C++ diakhiri titik koma.',
                'C++ statements end with a semicolon.',
                'C++ の文はセミコロンで終わります。'
              ],
              {
                hint: [
                  'Tambahkan di akhir baris.',
                  'Add it at the end of the line.',
                  '行の最後に付けます。'
                ]
              }
            ]
          ]
        },
        {
          id: 'cpp-u1-l2',
          lvl: 1,
          t: [
            'Input dan output: cin dan cout',
            'Input and output: cin and cout',
            '入出力: cin と cout'
          ],
          x: [
            'std::cout menulis ke layar dengan operator << dan std::cin membaca input dengan >>. std::endl mengakhiri baris dan membersihkan buffer, sedangkan "\\n" hanya pindah baris. Jebakan umum: memakai cin pada teks berisi spasi hanya membaca kata pertama karena >> berhenti di spasi.',
            'std::cout writes to the screen with the << operator and std::cin reads input with >>. std::endl ends the line and flushes the buffer, while "\\n" only moves to a new line. A common trap: using cin on spaced text reads only the first word because >> stops at spaces.',
            'std::cout は << 演算子で画面に書き、std::cin は >> で入力を読みます。std::endl は改行してバッファをフラッシュし、"\\n" は改行だけを行います。スペースを含むテキストに cin を使うと >> がスペースで止まるため、最初の単語しか読まれない点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Output dan input dasar',
                'Basic output and input',
                '基本の入出力'
              ],
              code: '#include <iostream>\n' +
                'int main() {\n' +
                '    int age;\n' +
                '    std::cin >> age;\n' +
                '    std::cout << "Age: " << age;\n' +
                '}'
            }
          ],
          k: [
            [
              [
                'Operator output cout?',
                'Output operator for cout?',
                'cout の出力演算子は?'
              ],
              '<<'
            ],
            [
              [
                'Operator input cin?',
                'Input operator for cin?',
                'cin の入力演算子は?'
              ],
              '>>'
            ],
            [
              [
                'Header yang menyediakan cin dan cout?',
                'Header providing cin and cout?',
                'cin と cout を提供するヘッダは?'
              ],
              '<iostream>'
            ],
            [
              [
                'Beda endl dan "\\n"?',
                'Difference between endl and "\\n"?',
                'endl と "\\n" の違いは?'
              ],
              [
                'endl juga membersihkan buffer output (flush).',
                'endl also flushes the output buffer.',
                'endl は出力バッファもフラッシュします。'
              ]
            ],
            [
              [
                'Hasil cin >> age bila input adalah 17?',
                'What does cin >> age give for input 17?',
                '入力が17のとき cin >> age の結果は?'
              ],
              '17'
            ],
            [
              [
                'Kesalahan umum: cin untuk kalimat berspasi',
                'Common mistake: cin for spaced sentences',
                '文章への cin の間違い'
              ],
              [
                'cin >> name hanya membaca kata pertama dari "Alya Putri". Untuk kalimat penuh pakai std::getline.',
                'cin >> name reads only the first word of "Alya Putri". Use std::getline for a full sentence.',
                'cin >> name は "Alya Putri" の最初の単語しか読みません。文全体には std::getline を使います。'
              ]
            ]
          ],
          src: [
            [
              'cppreference: std::cout',
              'https://en.cppreference.com/w/cpp/io/cout'
            ],
            [
              'learncpp: iostream',
              'https://www.learncpp.com/cpp-tutorial/introduction-to-iostream-cout-cin-and-endl/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Cara yang benar membaca satu int ke age?',
                'Correct way to read one int into age?',
                'int1つを age に読む正しい方法は?'
              ],
              [
                'cin >> age;',
                'age << cin;',
                'cout >> age;'
              ],
              0,
              [
                'cin dengan >> membaca nilai ke variabel tujuan.',
                'cin with >> reads a value into the target variable.',
                '>> を使う cin が値を目的の変数に読み込みます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: std::endl identik dengan "\\n" dalam segala hal.',
                'True or false: std::endl is exactly the same as "\\n" in every way.',
                '正誤: std::endl は "\\n" と完全に同じである。'
              ],
              false,
              [
                'endl juga melakukan flush pada buffer output.',
                'endl also flushes the output buffer.',
                'endl は出力バッファもフラッシュします。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              '#include <iostream>\nint main() {\n    std::cout << "Age: " << 17;\n}',
              'Age: 17',
              [
                'Operator << menulis kedua bagian berurutan: teks lalu angka.',
                'The << operator writes both parts in order: the text, then the number.',
                '<< 演算子はテキストの後に数値という順で両方を書きます。'
              ]
            ],
            [
              'o',
              [
                'Susun baris yang mencetak Age: lalu nilai age.',
                'Build the line printing Age: then the value of age.',
                'Age: の後に age の値を出力する行を作ってください。'
              ],
              [
                'std::cout',
                '<< "Age: "',
                '<< age',
                ';'
              ],
              [
                'Setiap bagian output dirangkai dengan <<.',
                'Each output part is chained with <<.',
                '出力の各部分は << でつながれます。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar baris membaca satu kata ke name.',
                'Complete the line so it reads one word into name.',
                '1単語を name に読むよう補ってください。'
              ],
              'std::cin ___ name;',
              '>>',
              [
                'Operator >> mengarahkan input dari cin ke variabel.',
                'The >> operator directs input from cin into the variable.',
                '>> 演算子は cin からの入力を変数へ向けます。'
              ]
            ],
            [
              'm',
              [
                'Pasangkan alat dengan fungsinya.',
                'Match each tool with its job.',
                '各ツールを役割と組み合わせてください。'
              ],
              [
                [
                  'std::cout',
                  [
                    'output ke layar',
                    'output to screen',
                    '画面への出力'
                  ]
                ],
                [
                  'std::cin',
                  [
                    'input dari keyboard',
                    'input from keyboard',
                    'キーボードからの入力'
                  ]
                ],
                [
                  'std::endl',
                  [
                    'ganti baris dan flush',
                    'newline and flush',
                    '改行とフラッシュ'
                  ]
                ]
              ],
              [
                'cout menulis, cin membaca, endl mengakhiri baris sekaligus flush.',
                'cout writes, cin reads, endl ends the line and flushes.',
                'cout は書き、cin は読み、endl は改行とフラッシュを行います。'
              ]
            ],
            [
              'bug',
              [
                'Program berhenti kompilasi: std::cout tidak dikenal. Ketuk baris yang kurang header-nya.',
                'This program fails to compile: std::cout is unknown. Tap the line missing its header.',
                'std::cout が知られず失敗します。ヘッダ不足の行をタップしてください。'
              ],
              'int main() {\n    std::cout << "halo";\n}',
              2,
              [
                'Deklarasi std::cout ada di <iostream>. Tambahkan #include di atas main.',
                'std::cout is declared in <iostream>. Add the #include above main.',
                'std::cout の宣言は <iostream> にあります。main の上に #include を足します。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang mencetak nilai age ke layar.',
                'Write one line printing the value of age to the screen.',
                'age の値を画面に表示する1行を書いてください。'
              ],
              [
                'std::cout << age;',
                'std::cout << age'
              ],
              [
                'cout dengan << dan titik koma menulis nilai age.',
                'cout with << and a semicolon writes the value of age.',
                '<< とセミコロンを使う cout が age の値を書きます。'
              ],
              {
                hint: [
                  'Mulai dengan std::cout lalu <<.',
                  'Start with std::cout then <<.',
                  'std::cout から始め、次に << を書きます。'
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
          id: 'cpp-u4-l1',
          t: [
            'Fungsi',
            'Functions',
            '関数'
          ],
          lvl: 1,
          x: [
            'Tipe kembalian ditulis lebih dulu. Program dimulai dari main.',
            'The return type comes first. The program starts at main.',
            '戻り値の型を先に書きます。プログラムは main から始まります。'
          ],
          c: 'int add(int a, int b) {\n    return a + b;\n}',
          k: [
            [
              [
                'Tipe kembalian fungsi tanpa nilai?',
                'Return type of a function with no value?',
                '値を返さない関数の戻り値の型は?'
              ],
              'void'
            ],
            [
              [
                'Fungsi yang pertama dijalankan?',
                'Which function runs first?',
                '最初に実行される関数は?'
              ],
              'main()'
            ],
            [
              [
                'Apa itu prototipe fungsi?',
                'What is a function prototype?',
                '関数プロトタイプとは?'
              ],
              [
                'Deklarasi tanpa isi agar bisa dipanggil lebih dulu.',
                'A declaration without a body so it can be called earlier.',
                '本体のない宣言で、先に呼び出せるようにします。'
              ]
            ],
            [
              [
                'Parameter diteruskan bagaimana secara bawaan?',
                'How are parameters passed by default?',
                '仮引数はデフォルトでどう渡される?'
              ],
              [
                'Berdasarkan nilai (copy). Mengubahnya di fungsi tidak mengubah variabel pemanggil.',
                'By value (a copy). Changing it inside does not change the caller variable.',
                '値渡し(コピー)です。関数内で変えても呼び出し元の変数は変わりません。'
              ]
            ],
            [
              [
                'Hasil add(2, 3) pada materi?',
                'What is add(2, 3) in the lesson?',
                '例の add(2, 3) は?'
              ],
              '5'
            ],
            [
              [
                'Kesalahan umum: lupa return pada fungsi int',
                'Common mistake: missing return in an int function',
                'int 関数の return 忘れ'
              ],
              [
                'Fungsi bertipe int tanpa return menghasilkan perilaku tak tentu. Tambahkan return nilai.',
                'An int function without return has undefined behavior. Add a return of a value.',
                'return のない int 関数は未定義動作になります。値を返す return を加えましょう。'
              ]
            ]
          ],
          src: [
            [
              'learncpp.com',
              'https://www.learncpp.com'
            ],
            [
              'cppreference',
              'https://en.cppreference.com'
            ]
          ],
          e: [
            [
              'c',
              [
                'Mana deklarasi fungsi yang benar?',
                'Which function declaration is correct?',
                '正しい関数宣言はどれ?'
              ],
              [
                'add(int a, int b) -> int',
                'int add(int a, int b)',
                'function add(a, b)'
              ],
              1,
              [
                'Tipe kembalian di depan nama.',
                'The return type goes before the name.',
                '戻り値の型は名前の前。'
              ]
            ],
            [
              'o',
              [
                'Susun kepala fungsi mul.',
                'Build the head of function mul.',
                '関数 mul の先頭部分を作ってください。'
              ],
              [
                'int',
                'mul',
                '(int a, int b)',
                '{ return a * b; }'
              ],
              [
                'Tipe, nama, parameter, badan.',
                'Type, name, params, body.',
                '型、名前、引数、本体。'
              ]
            ],
            [
              'f',
              [
                'Tipe untuk fungsi tanpa kembalian.',
                'Type for a function that returns nothing.',
                '何も返さない関数の型。'
              ],
              '___ hello() { std::cout << "Hi"; }',
              'void',
              [
                'void berarti tidak mengembalikan apa pun.',
                'void means nothing is returned.',
                'void は何も返さないという意味です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: fungsi main harus bertipe int.',
                'True or false: the main function must have type int.',
                '正誤: main 関数は int 型でなければならない。'
              ],
              true,
              [
                'main mengembalikan kode status int ke sistem operasi.',
                'main returns an int status code to the operating system.',
                'main は int のステータスコードを OS に返します。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              '#include <iostream>\n' +
                'int add(int a, int b) {\n' +
                '    return a + b;\n' +
                '}\n' +
                'int main() {\n' +
                '    std::cout << add(2, 3);\n' +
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
                'Pernyataan mana yang benar tentang fungsi C++? Pilih semua.',
                'Which statements about C++ functions are true? Select all.',
                'C++ の関数について正しい文をすべて選んでください。'
              ],
              [
                [
                  'Tipe kembalian ditulis sebelum nama fungsi.',
                  'The return type precedes the function name.',
                  '戻り値の型は関数名の前に書きます。'
                ],
                [
                  'Program mulai berjalan dari main.',
                  'Execution starts at main.',
                  'プログラムは main から始まります。'
                ],
                [
                  'Setiap fungsi wajib punya nilai kembalian int.',
                  'Every function must return an int.',
                  'すべての関数には int の戻り値が必要です。'
                ],
                [
                  'Fungsi void tidak mengembalikan nilai.',
                  'A void function returns no value.',
                  'void 関数は値を返しません。'
                ]
              ],
              [
                0,
                1,
                3
              ],
              [
                'Fungsi bisa bertipe void atau tipe lain, bukan selalu int.',
                'Functions may be void or any other type, not always int.',
                '関数は void や他の型も可能で、常に int とは限りません。'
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
                'int mul(int a, int b) {',
                '    return a * b;',
                '}'
              ],
              [
                'Tipe kembalian, nama, parameter bertipe, lalu return.',
                'Return type, name, typed parameters, then return.',
                '戻り値の型、名前、型付き仮引数、そして return です。'
              ]
            ],
            [
              'bug',
              [
                'Fungsi ini bermasalah karena tidak mengembalikan nilai. Ketuk baris badan fungsinya.',
                'This function is broken because it returns nothing. Tap its body line.',
                '値を返さないため壊れています。本体の行をタップしてください。'
              ],
              'int add(int a, int b) {\n    a + b;\n}',
              2,
              [
                'Ekspresi a + b dihitung lalu dibuang. Tambahkan return di depannya.',
                'The expression a + b is computed and discarded. Add return in front.',
                '式 a + b は計算されて捨てられます。前に return を付けます。'
              ],
              {
                hint: [
                  'Baris mana yang seharusnya mengirim nilai keluar?',
                  'Which line should send a value out?',
                  '値を外に送るべき行はどれですか?'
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
          id: 'cpp-u5-l2',
          lvl: 2,
          t: [
            'std::vector: array dinamis',
            'std::vector: dynamic arrays',
            'std::vector: 動的配列'
          ],
          x: [
            'std::vector menyimpan daftar bertipe sama yang ukurannya bisa berubah. push_back menambah di akhir, size memberi jumlah elemen, dan akses dengan indeks dimulai dari 0. Jebakan umum: mengakses indeks di luar size menghasilkan perilaku tak tentu, jadi periksa size lebih dulu.',
            'std::vector stores a same-typed list whose size can change. push_back appends at the end, size gives the element count, and indexing starts at 0. A common trap: indexing at or beyond size is undefined behavior, so check size first.',
            'std::vector は同じ型の一覧を保持し、大きさを変えられます。push_back は最後に追加し、size は要素数を返し、インデックスは0から始まります。size 以上のインデックスへのアクセスは未定義動作になるため、先に size を確認する点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Dasar vector',
                'Vector basics',
                'vector の基本'
              ],
              code: '#include <iostream>\n' +
                '#include <vector>\n' +
                'int main() {\n' +
                '    std::vector<int> v;\n' +
                '    v.push_back(10);\n' +
                '    v.push_back(20);\n' +
                '    std::cout << v.size() << " " << v[0];\n' +
                '}'
            }
          ],
          k: [
            [
              [
                'Header untuk vector?',
                'Header for vector?',
                'vector のヘッダは?'
              ],
              '<vector>'
            ],
            [
              [
                'Isi std::vector<int>?',
                'What does std::vector<int> declare?',
                'std::vector<int> の宣言は?'
              ],
              [
                'vector berisi int semua.',
                'A vector of ints only.',
                'すべて int の vector です。'
              ]
            ],
            [
              [
                'Metode menambah di akhir?',
                'Method appending at the end?',
                '末尾に追加するメソッドは?'
              ],
              'push_back'
            ],
            [
              [
                'Hasil v.size() sesudah dua push_back?',
                'v.size() after two push_back calls?',
                'push_back を2回した後の v.size() は?'
              ],
              '2'
            ],
            [
              [
                'Hasil v[1] setelah push 10 lalu 20?',
                'v[1] after pushing 10 then 20?',
                '10、20 の順に push した後の v[1] は?'
              ],
              '20'
            ],
            [
              [
                'Kesalahan umum: indeks di luar size',
                'Common mistake: index beyond size',
                'size を超えるインデックス'
              ],
              [
                'v[v.size()] tidak ada elemennya. Indeks terakhir adalah size() - 1.',
                'v[v.size()] has no element. The last index is size() - 1.',
                'v[v.size()] には要素がありません。最後のインデックスは size() - 1 です。'
              ]
            ]
          ],
          src: [
            [
              'cppreference: vector',
              'https://en.cppreference.com/w/cpp/container/vector'
            ],
            [
              'learncpp: std::vector',
              'https://www.learncpp.com/cpp-tutorial/stdvector/'
            ]
          ],
          e: [
            [
              'c',
              [
                'Deklarasi mana yang benar untuk vector angka?',
                'Which is a correct declaration of a numeric vector?',
                '数値 vector の正しい宣言はどれ?'
              ],
              [
                'std::vector<int> v;',
                'vector<int> v;',
                'std::vector v;'
              ],
              0,
              [
                'vector perlu namespace std:: dan tipe elemen int.',
                'The vector needs the std:: namespace and an int element type.',
                'vector は std:: 名前空間と int の要素型が必要です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: v[v.size()] adalah elemen terakhir.',
                'True or false: v[v.size()] is the last element.',
                '正誤: v[v.size()] が最後の要素である。'
              ],
              false,
              [
                'Elemen terakhir berindeks size() - 1, bukan size().',
                'The last element has index size() - 1, not size().',
                '最後の要素のインデックスは size() ではなく size() - 1 です。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              '#include <iostream>\n' +
                '#include <vector>\n' +
                'int main() {\n' +
                '    std::vector<int> v;\n' +
                '    v.push_back(7);\n' +
                '    std::cout << v[0];\n' +
                '}',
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
                'Susun baris yang menambah 5 ke vector v.',
                'Build the line appending 5 to the vector v.',
                'vector v に 5 を追加する行を作ってください。'
              ],
              [
                'v.push_back (5);'
              ],
              [
                'push_back dipanggil pada vector dengan nilai sebagai argumen.',
                'push_back is called on the vector with the value as its argument.',
                'push_back は値を引数として vector に対して呼び出します。'
              ],
              {
                distract: [
                  'v.push(5);'
                ]
              }
            ],
            [
              'w',
              [
                'Susun kode memakai header lalu membuat vector int kosong.',
                'Put together code with the header then an empty int vector.',
                'ヘッダを置いて空の int vector を作るコードを組み立ててください。'
              ],
              [
                '#include <vector> std::vector<int> v;'
              ],
              [
                'Header <vector> menyediakan std::vector.',
                'The <vector> header provides std::vector.',
                'ヘッダ <vector> が std::vector を提供します。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar tercetak jumlah elemen v.',
                'Complete it so the element count of v is printed.',
                'v の要素数が表示されるよう補ってください。'
              ],
              'std::cout << v._____();',
              'size',
              [
                'size() mengembalikan jumlah elemen vector.',
                'size() returns the number of vector elements.',
                'size() は vector の要素数を返します。'
              ]
            ],
            [
              'bug',
              [
                'Baris ini mengakses elemen yang tidak ada. Ketuk baris aksesnya.',
                'This line accesses a nonexistent element. Tap the access line.',
                '存在しない要素にアクセスしています。アクセスの行をタップしてください。'
              ],
              '#include <vector>\n' +
                'int main() {\n' +
                '    std::vector<int> v;\n' +
                '    v.push_back(10);\n' +
                '    int x = v[1];\n' +
                '}',
              5,
              [
                'Hanya ada satu elemen berindeks 0. v[1] berada di luar size.',
                'Only one element at index 0 exists. v[1] is beyond size.',
                'インデックス0の要素が1つだけです。v[1] は size を超えています。'
              ]
            ],
            [
              'w',
              [
                'Tulis satu baris yang menambah nilai 99 ke vector v.',
                'Write one line appending 99 to the vector v.',
                'vector v に 99 を追加する1行を書いてください。'
              ],
              [
                'v.push_back(99);'
              ],
              [
                'push_back menambahkan nilai di akhir vector.',
                'push_back appends a value at the end of the vector.',
                'push_back は vector の最後に値を追加します。'
              ],
              {
                hint: [
                  'Panggil push_back pada v.',
                  'Call push_back on v.',
                  'v に対して push_back を呼びます。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
