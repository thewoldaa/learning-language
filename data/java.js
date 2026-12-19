// Java — data pelajaran v2. Teks prosa memakai P('id | en | jp').
LANGS.push({
  id: 'java',
  n: 'Java',
  m: 'Jv',
  d: [
    'Bahasa berorientasi objek yang berjalan di JVM di mana-mana.',
    'An object-oriented language running on the JVM everywhere.',
    'あらゆる場所の JVM で動くオブジェクト指向言語です。'
  ],
  doc: [
    [
      'Java Tutorials',
      'https://docs.oracle.com/javase/tutorial/'
    ],
    [
      'Java Variables',
      'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html'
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
          id: 'java-u1-l1',
          lvl: 1,
          t: [
            'Variabel dan tipe',
            'Variables and types',
            '変数と型'
          ],
          x: [
            'Di Java setiap variabel wajib punya tipe yang ditulis sebelum nama, seperti int, double, String, atau boolean. Tipe tidak pernah berubah diam-diam saat runtime. Jebakan umum: memasukkan string "17" ke variabel int gagal kompilasi karena tipe harus cocok sejak awal.',
            'In Java every variable must have a written type before its name, such as int, double, String, or boolean. Types never change silently at runtime. A common trap: putting the string "17" into an int variable fails compilation because types must match from the start.',
            'Java ではすべての変数に int、double、String、boolean のように名前の前に型を書く必要があります。型は実行中に勝手に変わりません。文字列 "17" を int 変数に入れると、最初から型が合わないためコンパイルに失敗する点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Deklarasi variabel',
                'Variable declarations',
                '変数宣言'
              ],
              code: 'public class Main {\n' +
                '    public static void main(String[] args) {\n' +
                '        int age = 17;\n' +
                '        String name = "Alya";\n' +
                '        System.out.println(age + 1);\n' +
                '    }\n' +
                '}'
            }
          ],
          k: [
            [
              [
                'Bentuk deklarasi variabel int?',
                'How is an int variable declared?',
                'int 変数の宣言形は?'
              ],
              'int age=17;'
            ],
            [
              [
                'Kata untuk teks di Java?',
                'Keyword-ish type for text in Java?',
                'Java で文字列の型は?'
              ],
              'String'
            ],
            [
              [
                'Tipe 9.5 di Java?',
                'Type of 9.5 in Java?',
                'Java での 9.5 の型は?'
              ],
              'double'
            ],
            [
              [
                'Hasil age + 1 untuk age 17?',
                'age + 1 for age 17?',
                'age が17のとき age + 1 は?'
              ],
              '18'
            ],
            [
              [
                'Apakah tipe variabel bisa berubah runtime?',
                'Can a variable type change at runtime?',
                '変数型は実行中に変わる?'
              ],
              [
                'Tidak; Java bertipe statis sejak kompilasi.',
                'No; Java is statically typed from compilation.',
                'いいえ。Java はコンパイル時から静的型付けです。'
              ]
            ],
            [
              [
                'Kesalahan umum: string ke int',
                'Common mistake: string into int',
                '文字列を int に入れる間違い'
              ],
              [
                'int age = "17"; gagal kompilasi. Pakai Integer.parseInt("17") untuk konversi.',
                'int age = "17"; fails to compile. Use Integer.parseInt("17") to convert.',
                'int age = "17"; は失敗します。変換には Integer.parseInt("17") を使います。'
              ]
            ]
          ],
          src: [
            [
              'Java Tutorial: Variables',
              'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html'
            ],
            [
              'Java Tutorial: Primitive Types',
              'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Deklarasi mana yang benar untuk umur 17?',
                'Which declaration is correct for age 17?',
                '年齢17の正しい宣言はどれ?'
              ],
              [
                'int age = 17;',
                'age int = 17;',
                'int age = "17";'
              ],
              0,
              [
                'Tipe ditulis lebih dulu, lalu nama, lalu nilai bertipe sama.',
                'The type comes first, then the name, then a value of that type.',
                '型を先に書き、次に名前、そして同じ型の値を書きます。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: tipe variabel Java ditentukan saat kompilasi.',
                'True or false: Java variable types are decided at compile time.',
                '正誤: Java の変数型はコンパイル時に決まる。'
              ],
              true,
              [
                'Compiler memeriksa semua tipe sebelum program berjalan.',
                'The compiler checks all types before the program runs.',
                'コンパイラはプログラム実行前にすべての型をチェックします。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'public class Main {\n' +
                '    public static void main(String[] args) {\n' +
                '        int age = 17;\n' +
                '        System.out.println(age + 1);\n' +
                '    }\n' +
                '}',
              '18',
              [
                'age + 1 adalah 18 dan dicetak dengan println.',
                'age + 1 is 18 and printed with println.',
                'age + 1 は18で、println で出力されます。'
              ]
            ],
            [
              'o',
              [
                'Susun deklarasi int age bernilai 17.',
                'Build the int declaration age with value 17.',
                '値が17の int age の宣言を作ってください。'
              ],
              [
                'int',
                'age',
                '=',
                '17',
                ';'
              ],
              [
                'Urutan: tipe, nama, =, nilai, titik koma.',
                'Order: type, name, =, value, semicolon.',
                '順序は型、名前、=、値、セミコロンです。'
              ],
              {
                distract: [
                  'String'
                ]
              }
            ],
            [
              'f',
              [
                'Lengkapi agar name menyimpan teks.',
                'Complete it so name stores text.',
                'name が文字列を保持するよう補ってください。'
              ],
              '___ name = "Alya";',
              'String',
              [
                'String adalah tipe teks di Java.',
                'String is the text type in Java.',
                'String が Java の文字列型です。'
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
                  'String',
                  '"Alya"'
                ],
                [
                  'double',
                  '9.5'
                ],
                [
                  'boolean',
                  'true'
                ]
              ],
              [
                'int bulat, String teks, double desimal, boolean true/false.',
                'int is whole, String is text, double is decimal, boolean is true/false.',
                'int は整数、String は文字列、double は小数、boolean は真偽です。'
              ]
            ],
            [
              'bug',
              [
                'Kode ini gagal kompilasi karena satu baris tipenya tidak cocok. Ketuk barisnya.',
                'This fails to compile because one line has a mismatched type. Tap the line.',
                '型が合わない行がありコンパイルに失敗します。その行をタップしてください。'
              ],
              'public class Main {\n' +
                '    public static void main(String[] args) {\n' +
                '        int age = "17";\n' +
                '        System.out.println(age);\n' +
                '    }\n' +
                '}',
              3,
              [
                'String "17" bukan int. Lepas tanda kutipnya atau pakai Integer.parseInt.',
                'The string "17" is not an int. Drop the quotes or use Integer.parseInt.',
                '文字列 "17" は int ではありません。クォートを外すか Integer.parseInt を使います。'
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
                'System.out.println(age + 1);'
              ],
              [
                'println menerima ekspresi dan mencetaknya.',
                'println takes an expression and prints it.',
                'println は式を受け取って出力します。'
              ],
              {
                hint: [
                  'Awali dengan System.out.println.',
                  'Start with System.out.println.',
                  'System.out.println で始めます。'
                ]
              }
            ]
          ]
        },
        {
          id: 'java-u1-l2',
          lvl: 1,
          t: [
            'Operator dan konversi',
            'Operators and conversion',
            '演算子と変換'
          ],
          x: [
            'Pembagian int pada Java membuang pecahan, sehingga 7 / 2 bernilai 3. Satu operan double membuat hasil menjadi desimal. Integer.parseInt mengubah teks angka menjadi int. Jebakan umum: 7 / 2 mengira 3.5 padahal keduanya int sehingga hasilnya 3.',
            'Integer division in Java discards fractions, so 7 / 2 equals 3. One double operand makes the result decimal. Integer.parseInt turns numeric text into an int. A common trap: expecting 3.5 from 7 / 2 when both are int gives 3.',
            'Java の整数除算は端数を切り捨てるため、7 / 2 は3になります。double のオペランドが1つあると結果は小数になります。Integer.parseInt は数値文字列を int に変換します。両方 int の 7 / 2 で3.5を期待してしまう点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Pembagian dan parse',
                'Division and parsing',
                '除算と変換'
              ],
              code: 'public class Main {\n' +
                '    public static void main(String[] args) {\n' +
                '        System.out.println(7 / 2);\n' +
                '        System.out.println(7.0 / 2);\n' +
                '        System.out.println(Integer.parseInt("42") + 8);\n' +
                '    }\n' +
                '}'
            }
          ],
          k: [
            [
              [
                'Hasil 7 / 2 untuk int?',
                'What is 7 / 2 for ints?',
                'int の 7 / 2 の結果は?'
              ],
              '3'
            ],
            [
              [
                'Hasil 7.0 / 2 sebagai desimal?',
                'Decimal result of 7.0 / 2?',
                '7.0 / 2 の小数結果は?'
              ],
              '3.5'
            ],
            [
              [
                'Tipe hasil 7.0 / 2?',
                'Type of the result of 7.0 / 2?',
                '7.0 / 2 の結果の型は?'
              ],
              'double'
            ],
            [
              [
                'Fungsi Integer.parseInt("42")?',
                'What does Integer.parseInt("42") do?',
                'Integer.parseInt("42") の役割は?'
              ],
              [
                'Mengubah teks angka menjadi int 42.',
                'Converts numeric text to the int 42.',
                '数値文字列を int の42に変換します。'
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
                'Kesalahan umum: bagi int mengira desimal',
                'Common mistake: expecting decimals from int division',
                '整数除算で小数を期待する間違い'
              ],
              [
                '7 / 2 untuk int menghasilkan 3. Jadikan satu operan double, misalnya 7.0 / 2.',
                '7 / 2 for ints gives 3. Make one operand double, e.g. 7.0 / 2.',
                'int の 7 / 2 は3です。7.0 / 2 のように片方を double にします。'
              ]
            ]
          ],
          src: [
            [
              'Java Tutorial: Operators',
              'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html'
            ],
            [
              'Java Tutorial: Primitive Types',
              'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Apa nilai 7 / 2 bila keduanya int?',
                'What is 7 / 2 when both operands are int?',
                '両方 int のとき 7 / 2 の値は?'
              ],
              [
                '3.5',
                '3',
                '4'
              ],
              1,
              [
                'Pembagian int membuang pecahan sehingga hasilnya 3.',
                'Integer division discards the fraction, giving 3.',
                '整数除算は端数を切り捨てるため3になります。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: 7.0 / 2 menghasilkan 3.5.',
                'True or false: 7.0 / 2 gives 3.5.',
                '正誤: 7.0 / 2 は3.5になる。'
              ],
              true,
              [
                'Satu operan double membuat pembagian menghasilkan desimal.',
                'One double operand makes the division produce a decimal.',
                'double のオペランドが1つあると除算は小数になります。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'public class Main {\n' +
                '    public static void main(String[] args) {\n' +
                '        System.out.println(Integer.parseInt("42") + 8);\n' +
                '    }\n' +
                '}',
              '50',
              [
                'parseInt mengubah "42" menjadi 42, lalu + 8 menghasilkan 50.',
                'parseInt turns "42" into 42, then + 8 gives 50.',
                'parseInt が "42" を42に変え、+ 8 で50になります。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar hasil bagi menjadi desimal.',
                'Complete it so the quotient becomes decimal.',
                '商が小数になるよう補ってください。'
              ],
              'System.out.println(7.0 ___ 2);',
              '/',
              [
                'Operator / pada double menghitung desimal 3.5.',
                'The / operator on a double computes the decimal 3.5.',
                'double への / は小数3.5を計算します。'
              ]
            ],
            [
              'o',
              [
                'Susun baris yang mengubah teks "17" menjadi int age.',
                'Build the line converting the text "17" into int age.',
                '文字列 "17" を int の age に変換する行を作ってください。'
              ],
              [
                'int',
                'age =',
                'Integer.parseInt("17");'
              ],
              [
                'Integer.parseInt mengembalikan int dari teks angka.',
                'Integer.parseInt returns an int from numeric text.',
                'Integer.parseInt は数値文字列から int を返します。'
              ],
              {
                distract: [
                  'age.toInt("17");'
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
                  '7 / 2',
                  '3'
                ],
                [
                  '7.0 / 2',
                  '3.5'
                ],
                [
                  '7 % 2',
                  '1'
                ],
                [
                  'Integer.parseInt("42") + 8',
                  '50'
                ]
              ],
              [
                'Pembagian int membuang pecahan; satu double mengubah hasil; % sisa.',
                'Integer division discards fractions; one double changes the result; % is remainder.',
                '整数除算は端数を捨て、double が1つあると結果が変わり、% は余りです。'
              ]
            ],
            [
              'bug',
              [
                'Baris ini gagal kompilasi karena string dimasukkan ke int. Ketuk barisnya.',
                'This line fails to compile because a string goes into an int. Tap the line.',
                '文字列が int に入れられコンパイルに失敗します。その行をタップしてください。'
              ],
              'public class Main {\n' +
                '    public static void main(String[] args) {\n' +
                '        int age = "17";\n' +
                '        System.out.println(age);\n' +
                '    }\n' +
                '}',
              3,
              [
                'Tipe int menuntut angka. Pakai Integer.parseInt("17") untuk konversi.',
                'The int type requires a number. Use Integer.parseInt("17") to convert.',
                'int 型には数値が必要です。変換には Integer.parseInt("17") を使います。'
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
                'System.out.println(17 % 5);'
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
          id: 'java-u4-l1',
          lvl: 2,
          t: [
            'Method',
            'Methods',
            'メソッド'
          ],
          x: [
            'Di Java fungsi adalah method di dalam class, dan method static bisa dipanggil langsung dari main. Method menulis tipe kembalian sebelum nama dan parameter bertipe di dalam kurung. Jebakan umum: method bertipe int tanpa return tidak mengembalikan apa pun dan gagal kompilasi.',
            'In Java functions are methods inside a class, and a static method can be called directly from main. A method writes its return type before its name and typed parameters in parentheses. A common trap: an int method without return gives back nothing and fails compilation.',
            'Java では関数はクラス内のメソッドで、static メソッドは main から直接呼べます。メソッドは名前の前に戻り値の型を書き、丸括弧の中に型付き仮引数を書きます。return の無い int メソッドは何も返さずコンパイルに失敗する点に注意しましょう。'
          ],
          c: [
            {
              t: [
                'Method static',
                'Static methods',
                'static メソッド'
              ],
              code: 'public class Main {\n' +
                '    static int add(int a, int b) {\n' +
                '        return a + b;\n' +
                '    }\n' +
                '    public static void main(String[] args) {\n' +
                '        System.out.println(add(2, 3));\n' +
                '    }\n' +
                '}'
            }
          ],
          k: [
            [
              [
                'Kata kunci method yang bisa dipanggil dari main?',
                'Keyword for a method callable from main?',
                'main から呼べるメソッドのキーワードは?'
              ],
              'static'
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
                'Posisi tipe kembalian method?',
                'Where does the return type go?',
                'メソッドの戻り値型の位置は?'
              ],
              [
                'Sebelum nama method.',
                'Before the method name.',
                'メソッド名の前です。'
              ]
            ],
            [
              [
                'Fungsi return?',
                'What does return do?',
                'return の役割は?'
              ],
              [
                'Mengirim nilai ke pemanggil dan keluar dari method.',
                'Sends a value to the caller and exits the method.',
                '値を呼び出し元へ送り、メソッドを出ます。'
              ]
            ],
            [
              [
                'Program mulai berjalan dari mana?',
                'Where does execution start?',
                '実行はどこから始まる?'
              ],
              'main'
            ],
            [
              [
                'Kesalahan umum: lupa return',
                'Common mistake: missing return',
                'return 忘れ'
              ],
              [
                'Method int tanpa return gagal kompilasi. Tambahkan return nilai di akhir.',
                'An int method without return fails compilation. Add a return of a value at the end.',
                'return の無い int メソッドは失敗します。最後に値を返す return を加えます。'
              ]
            ]
          ],
          src: [
            [
              'Java Tutorial: Defining Methods',
              'https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html'
            ],
            [
              'Java Tutorial: Variables',
              'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/variables.html'
            ]
          ],
          e: [
            [
              'c',
              [
                'Baris mana yang benar mendefinisikan method add?',
                'Which line correctly defines the add method?',
                'method add の正しい定義行はどれ?'
              ],
              [
                'static int add(int a, int b) {',
                'int add static(a, b) {',
                'add(int a, int b) returns int {'
              ],
              0,
              [
                'static, tipe kembalian, nama, lalu parameter bertipe.',
                'static, return type, name, then typed parameters.',
                'static、戻り値型、名前、そして型付き仮引数の順です。'
              ]
            ],
            [
              'tf',
              [
                'Benar atau salah: method static bisa dipanggil dari main tanpa membuat objek.',
                'True or false: a static method can be called from main without creating an object.',
                '正誤: static メソッドはオブジェクトなしで main から呼べる。'
              ],
              true,
              [
                'static membuat method milik class, bukan milik objek tertentu.',
                'static makes the method belong to the class, not a particular object.',
                'static はメソッドを特定オブジェクトではなくクラスに属させます。'
              ]
            ],
            [
              'out',
              [
                'Apa yang dicetak kode ini?',
                'What does this code print?',
                'このコードの出力は?'
              ],
              'public class Main {\n' +
                '    static int add(int a, int b) {\n' +
                '        return a + b;\n' +
                '    }\n' +
                '    public static void main(String[] args) {\n' +
                '        System.out.println(add(2, 3));\n' +
                '    }\n' +
                '}',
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
                'Susun method mul lengkap dengan badannya.',
                'Put together the mul method with its body.',
                '本体も含めて method mul を組み立ててください。'
              ],
              [
                'static int mul(int a, int b) {',
                '    return a * b;',
                '}'
              ],
              [
                'Urutan: static, tipe kembalian, nama, parameter, return.',
                'Order: static, return type, name, parameters, return.',
                '順序は static、戻り値型、名前、引数、return です。'
              ]
            ],
            [
              'ms',
              [
                'Pernyataan mana yang benar tentang method Java? Pilih semua.',
                'Which statements about Java methods are true? Select all.',
                'Java メソッドについて正しい文をすべて選んでください。'
              ],
              [
                [
                  'Parameter wajib bertipe.',
                  'Parameters must have types.',
                  '仮引数には型が必須です。'
                ],
                [
                  'Tipe kembalian void berarti tanpa nilai kembalian.',
                  'A void return type means no return value.',
                  '戻り値型 void は値を返さないという意味です。'
                ],
                [
                  'Method adalah fungsi bebas di luar class.',
                  'Methods are free functions outside classes.',
                  'メソッドはクラスの外の自由な関数です。'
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
                'Di Java fungsi selalu method di dalam class.',
                'In Java functions are always methods inside a class.',
                'Java では関数は常にクラス内のメソッドです。'
              ]
            ],
            [
              'f',
              [
                'Lengkapi agar method mengembalikan jumlah.',
                'Complete it so the method returns the sum.',
                'メソッドが合計を返すよう補ってください。'
              ],
              'static int add(int a, int b) {\n    ___ a + b;\n}',
              'return',
              [
                'return mengirim a + b ke pemanggil dan keluar dari method.',
                'return sends a + b to the caller and exits the method.',
                'return は a + b を呼び出し元へ送り、メソッドを出ます。'
              ],
              {
                hint: [
                  'Kata kunci pengirim nilai keluar method.',
                  'The keyword that sends a value out of the method.',
                  'メソッドから値を外へ送るキーワードです。'
                ]
              }
            ],
            [
              'bug',
              [
                'Method ini gagal kompilasi karena satu baris kurang return. Ketuk barisnya.',
                'This method fails to compile because one line lacks return. Tap the line.',
                'return 不足で失敗します。その行をタップしてください。'
              ],
              'static int add(int a, int b) {\n    a + b;\n}',
              2,
              [
                'Ekspresi a + b dihitung lalu dibuang. Tambahkan return di depannya.',
                'The expression a + b is computed and discarded. Add return in front.',
                '式 a + b は計算されて捨てられます。前に return を付けます。'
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
                'System.out.println(add(2, 3));'
              ],
              [
                'Panggilan add(2, 3) di dalam println menampilkan 5.',
                'The call add(2, 3) inside println displays 5.',
                'println の中で add(2, 3) を呼ぶと5が表示されます。'
              ],
              {
                hint: [
                  'Bungkus panggilan dengan System.out.println.',
                  'Wrap the call with System.out.println.',
                  '呼び出しを System.out.println で囲みます。'
                ]
              }
            ]
          ]
        }
      ]
    }
  ]
});
