export type QuizMode = 'logic' | 'swift' | 'oop'

export type Difficulty = 'warmup' | 'core' | 'tricky'

export type Question = {
  id: string
  mode: QuizMode
  topic: string
  difficulty: Difficulty
  prompt: string
  choices: string[]
  answerIndex: number
  explanation: string
  sourceType: 'practice'
}

export const questions: Question[] = [
  {
    id: 'logic-001',
    mode: 'logic',
    topic: 'Pola angka',
    difficulty: 'warmup',
    prompt: '2, 6, 12, 20, 30, ...',
    choices: ['36', '40', '42', '44'],
    answerIndex: 2,
    explanation:
      'Selisihnya +4, +6, +8, +10, jadi selanjutnya +12. Angka berikutnya 30 + 12 = 42.',
    sourceType: 'practice',
  },
  {
    id: 'logic-002',
    mode: 'logic',
    topic: 'Pola huruf',
    difficulty: 'warmup',
    prompt: 'A, C, F, J, O, ...',
    choices: ['S', 'T', 'U', 'V'],
    answerIndex: 2,
    explanation:
      'Posisi huruf bertambah +2, +3, +4, +5. Setelah O tambah +6 menjadi U.',
    sourceType: 'practice',
  },
  {
    id: 'logic-003',
    mode: 'logic',
    topic: 'Silogisme',
    difficulty: 'core',
    prompt:
      'Semua developer suka memecahkan masalah. Sebagian orang yang suka memecahkan masalah suka desain. Kesimpulan yang pasti benar adalah...',
    choices: [
      'Semua developer suka desain',
      'Sebagian developer pasti suka desain',
      'Tidak dapat dipastikan ada developer yang suka desain',
      'Tidak ada developer yang suka desain',
    ],
    answerIndex: 2,
    explanation:
      'Irisan antara developer dan orang yang suka desain tidak diberikan. Jadi kesimpulan yang pasti benar tidak bisa menyatakan ada developer yang suka desain.',
    sourceType: 'practice',
  },
  {
    id: 'logic-004',
    mode: 'logic',
    topic: 'If-then logic',
    difficulty: 'core',
    prompt:
      'Jika Rani belajar, maka Rani lulus. Rani tidak lulus. Kesimpulan yang valid adalah...',
    choices: [
      'Rani belajar',
      'Rani tidak belajar',
      'Rani mungkin belajar',
      'Rani pasti tidak mengikuti ujian',
    ],
    answerIndex: 1,
    explanation:
      'Ini modus tollens: jika P maka Q, lalu tidak Q, maka tidak P. Jadi Rani tidak belajar.',
    sourceType: 'practice',
  },
  {
    id: 'logic-005',
    mode: 'logic',
    topic: 'Urutan posisi',
    difficulty: 'core',
    prompt:
      'Dina lebih tinggi dari Bima. Citra lebih pendek dari Bima. Andi lebih tinggi dari Dina. Siapa yang paling tinggi?',
    choices: ['Andi', 'Bima', 'Citra', 'Dina'],
    answerIndex: 0,
    explanation:
      'Urutannya Andi > Dina > Bima > Citra, jadi yang paling tinggi adalah Andi.',
    sourceType: 'practice',
  },
  {
    id: 'logic-006',
    mode: 'logic',
    topic: 'Himpunan',
    difficulty: 'core',
    prompt:
      'Dalam kelas, 18 siswa suka coding, 12 suka desain, dan 5 suka keduanya. Berapa siswa yang suka minimal salah satu?',
    choices: ['25', '30', '35', '40'],
    answerIndex: 0,
    explanation:
      'Gunakan gabungan himpunan: 18 + 12 - 5 = 25. Yang suka keduanya dihitung sekali saja.',
    sourceType: 'practice',
  },
  {
    id: 'logic-007',
    mode: 'logic',
    topic: 'Analogi',
    difficulty: 'warmup',
    prompt: 'Developer : aplikasi = penulis : ...',
    choices: ['Pena', 'Buku', 'Kertas', 'Perpustakaan'],
    answerIndex: 1,
    explanation:
      'Developer membuat aplikasi; penulis membuat buku. Hubungannya adalah pembuat dan hasil karya.',
    sourceType: 'practice',
  },
  {
    id: 'logic-008',
    mode: 'logic',
    topic: 'Pola angka',
    difficulty: 'tricky',
    prompt: '5, 9, 17, 33, 65, ...',
    choices: ['96', '121', '129', '130'],
    answerIndex: 2,
    explanation:
      'Polanya dikali 2 lalu dikurang 1: 5x2-1=9, 9x2-1=17. Jadi 65x2-1=129.',
    sourceType: 'practice',
  },
  {
    id: 'logic-009',
    mode: 'logic',
    topic: 'Pola visual',
    difficulty: 'core',
    prompt:
      'Sebuah pola menambah 3 titik pada setiap langkah: 4, 7, 10, 13. Jumlah titik pada langkah ke-6 adalah...',
    choices: ['16', '18', '19', '22'],
    answerIndex: 2,
    explanation:
      'Langkah ke-5 adalah 16 dan langkah ke-6 adalah 19. Ini deret aritmetika beda 3.',
    sourceType: 'practice',
  },
  {
    id: 'logic-010',
    mode: 'logic',
    topic: 'Boolean',
    difficulty: 'core',
    prompt:
      'Pernyataan "tidak benar bahwa A dan B keduanya benar" setara dengan...',
    choices: [
      'A benar dan B salah',
      'A salah atau B salah',
      'A benar atau B benar',
      'A salah dan B salah',
    ],
    answerIndex: 1,
    explanation:
      'Menurut De Morgan, NOT (A AND B) setara dengan (NOT A) OR (NOT B).',
    sourceType: 'practice',
  },
  {
    id: 'logic-011',
    mode: 'logic',
    topic: 'Urutan posisi',
    difficulty: 'tricky',
    prompt:
      'Lima peserta A, B, C, D, E berbaris. A di depan C. D di belakang C. B di depan A. E di belakang D. Siapa paling depan?',
    choices: ['A', 'B', 'C', 'D'],
    answerIndex: 1,
    explanation:
      'Dari petunjuk: B di depan A, A di depan C, C di depan D, D di depan E. Maka B paling depan.',
    sourceType: 'practice',
  },
  {
    id: 'logic-012',
    mode: 'logic',
    topic: 'Pola angka',
    difficulty: 'tricky',
    prompt: '1, 1, 2, 3, 5, 8, ...',
    choices: ['11', '12', '13', '15'],
    answerIndex: 2,
    explanation:
      'Ini pola Fibonacci: setiap angka adalah jumlah dua angka sebelumnya. 5 + 8 = 13.',
    sourceType: 'practice',
  },
  {
    id: 'logic-013',
    mode: 'logic',
    topic: 'Pola angka',
    difficulty: 'core',
    prompt: '4, 10, 22, 46, 94, ...',
    choices: ['142', '188', '190', '196'],
    answerIndex: 2,
    explanation:
      'Polanya dikali 2 lalu tambah 2: 4x2+2=10, 10x2+2=22. Jadi 94x2+2=190.',
    sourceType: 'practice',
  },
  {
    id: 'logic-014',
    mode: 'logic',
    topic: 'Pola huruf',
    difficulty: 'tricky',
    prompt: 'Z, X, U, Q, L, ...',
    choices: ['F', 'G', 'H', 'I'],
    answerIndex: 0,
    explanation:
      'Posisi huruf mundur dengan selisih -2, -3, -4, -5. Berikutnya -6 dari L menjadi F.',
    sourceType: 'practice',
  },
  {
    id: 'logic-015',
    mode: 'logic',
    topic: 'Silogisme',
    difficulty: 'core',
    prompt:
      'Semua mentor adalah fasilitator. Tidak ada fasilitator yang pasif. Kesimpulan yang pasti benar adalah...',
    choices: [
      'Semua mentor pasif',
      'Tidak ada mentor yang pasif',
      'Sebagian fasilitator adalah mentor',
      'Semua orang pasif adalah mentor',
    ],
    answerIndex: 1,
    explanation:
      'Kalau semua mentor termasuk fasilitator, dan tidak ada fasilitator yang pasif, maka tidak ada mentor yang pasif.',
    sourceType: 'practice',
  },
  {
    id: 'logic-016',
    mode: 'logic',
    topic: 'If-then logic',
    difficulty: 'core',
    prompt:
      'Jika aplikasi crash, maka log error muncul. Log error tidak muncul. Kesimpulan yang valid adalah...',
    choices: [
      'Aplikasi crash',
      'Aplikasi tidak crash',
      'Log error dihapus',
      'Aplikasi pasti lambat',
    ],
    answerIndex: 1,
    explanation:
      'Bentuknya jika P maka Q, lalu tidak Q. Maka kesimpulannya tidak P: aplikasi tidak crash.',
    sourceType: 'practice',
  },
  {
    id: 'logic-017',
    mode: 'logic',
    topic: 'Himpunan',
    difficulty: 'core',
    prompt:
      'Dari 30 peserta, 20 suka coding, 15 suka desain, dan 8 suka keduanya. Berapa peserta yang tidak suka keduanya?',
    choices: ['3', '7', '8', '12'],
    answerIndex: 0,
    explanation:
      'Yang suka minimal salah satu = 20 + 15 - 8 = 27. Yang tidak suka keduanya = 30 - 27 = 3.',
    sourceType: 'practice',
  },
  {
    id: 'logic-018',
    mode: 'logic',
    topic: 'Urutan posisi',
    difficulty: 'tricky',
    prompt:
      'Empat orang duduk berurutan. Raka di sebelah kiri Sinta. Tono di sebelah kanan Sinta. Wulan bukan paling kanan. Siapa yang pasti di posisi kedua dari kiri?',
    choices: ['Raka', 'Sinta', 'Tono', 'Wulan'],
    answerIndex: 1,
    explanation:
      'Raka harus di kiri Sinta dan Tono di kanan Sinta, jadi pola yang memuat keduanya adalah Raka-Sinta-Tono. Sinta pasti di tengah pola itu.',
    sourceType: 'practice',
  },
  {
    id: 'logic-019',
    mode: 'logic',
    topic: 'Analogi',
    difficulty: 'warmup',
    prompt: 'Kompas : arah = wireframe : ...',
    choices: ['Warna final', 'Struktur layar', 'Database', 'Baterai'],
    answerIndex: 1,
    explanation:
      'Kompas membantu memahami arah. Wireframe membantu memahami struktur layar atau layout awal.',
    sourceType: 'practice',
  },
  {
    id: 'logic-020',
    mode: 'logic',
    topic: 'Kalender',
    difficulty: 'warmup',
    prompt: 'Jika besok adalah Jumat, maka kemarin adalah...',
    choices: ['Selasa', 'Rabu', 'Kamis', 'Sabtu'],
    answerIndex: 1,
    explanation:
      'Jika besok Jumat, hari ini Kamis. Maka kemarin adalah Rabu.',
    sourceType: 'practice',
  },
  {
    id: 'logic-021',
    mode: 'logic',
    topic: 'Perbandingan',
    difficulty: 'core',
    prompt:
      'Harga 3 notebook adalah Rp45.000. Jika Bima membeli 5 notebook, total harganya adalah...',
    choices: ['Rp60.000', 'Rp70.000', 'Rp75.000', 'Rp90.000'],
    answerIndex: 2,
    explanation:
      'Satu notebook seharga 45.000 / 3 = 15.000. Lima notebook berarti 5 x 15.000 = 75.000.',
    sourceType: 'practice',
  },
  {
    id: 'logic-022',
    mode: 'logic',
    topic: 'Boolean',
    difficulty: 'tricky',
    prompt:
      'Jika A benar dan B salah, nilai dari ekspresi (A OR B) AND (NOT B) adalah...',
    choices: ['Benar', 'Salah', 'Tidak bisa ditentukan', 'Error'],
    answerIndex: 0,
    explanation:
      'A OR B bernilai benar. NOT B juga benar karena B salah. Benar AND benar = benar.',
    sourceType: 'practice',
  },
  {
    id: 'logic-023',
    mode: 'logic',
    topic: 'Pola angka',
    difficulty: 'warmup',
    prompt: '81, 27, 9, 3, ...',
    choices: ['0', '1', '2', '6'],
    answerIndex: 1,
    explanation:
      'Setiap langkah dibagi 3. Setelah 3 adalah 1.',
    sourceType: 'practice',
  },
  {
    id: 'logic-024',
    mode: 'logic',
    topic: 'Pola angka',
    difficulty: 'tricky',
    prompt: '7, 10, 16, 28, 52, ...',
    choices: ['76', '88', '100', '104'],
    answerIndex: 2,
    explanation:
      'Selisihnya +3, +6, +12, +24. Selisih berikutnya +48, jadi 52 + 48 = 100.',
    sourceType: 'practice',
  },
  {
    id: 'logic-025',
    mode: 'logic',
    topic: 'Silogisme',
    difficulty: 'tricky',
    prompt:
      'Semua app yang baik mudah digunakan. Beberapa app edukasi tidak mudah digunakan. Kesimpulan yang pasti benar adalah...',
    choices: [
      'Semua app edukasi baik',
      'Beberapa app edukasi bukan app yang baik',
      'Tidak ada app edukasi yang baik',
      'Semua app yang baik adalah app edukasi',
    ],
    answerIndex: 1,
    explanation:
      'Jika app baik pasti mudah digunakan, maka app edukasi yang tidak mudah digunakan tidak termasuk app yang baik.',
    sourceType: 'practice',
  },
  {
    id: 'logic-026',
    mode: 'logic',
    topic: 'Urutan posisi',
    difficulty: 'core',
    prompt:
      'Maya menyelesaikan tugas lebih cepat dari Niko. Oki lebih lambat dari Niko. Putri lebih cepat dari Maya. Siapa paling lambat?',
    choices: ['Maya', 'Niko', 'Oki', 'Putri'],
    answerIndex: 2,
    explanation:
      'Urutan dari tercepat ke terlambat adalah Putri, Maya, Niko, Oki. Jadi Oki paling lambat.',
    sourceType: 'practice',
  },
  {
    id: 'logic-027',
    mode: 'logic',
    topic: 'Pola visual',
    difficulty: 'core',
    prompt:
      'Pola kotak bertambah dengan jumlah 1, 4, 9, 16. Jumlah kotak berikutnya adalah...',
    choices: ['20', '24', '25', '32'],
    answerIndex: 2,
    explanation:
      'Angka tersebut adalah kuadrat: 1^2, 2^2, 3^2, 4^2. Berikutnya 5^2 = 25.',
    sourceType: 'practice',
  },
  {
    id: 'swift-001',
    mode: 'swift',
    topic: 'Loop',
    difficulty: 'warmup',
    prompt:
      'Apa output kode Swift ini?\n\nvar total = 0\nfor i in 1...5 {\n  total += i\n}\nprint(total)',
    choices: ['10', '15', '16', 'Error'],
    answerIndex: 1,
    explanation:
      'Range 1...5 bersifat inclusive. Totalnya 1 + 2 + 3 + 4 + 5 = 15.',
    sourceType: 'practice',
  },
  {
    id: 'swift-002',
    mode: 'swift',
    topic: 'Modulo',
    difficulty: 'warmup',
    prompt:
      'Apa output kode Swift ini?\n\nlet x = 7\nif x % 2 == 0 {\n  print("Genap")\n} else {\n  print("Ganjil")\n}',
    choices: ['Genap', 'Ganjil', '7', 'Error'],
    answerIndex: 1,
    explanation:
      '7 modulo 2 menghasilkan sisa 1, jadi kondisi genap false dan blok else dijalankan.',
    sourceType: 'practice',
  },
  {
    id: 'swift-003',
    mode: 'swift',
    topic: 'Array',
    difficulty: 'core',
    prompt:
      'Apa output kode Swift ini?\n\nlet numbers = [2, 4, 6]\nprint(numbers[1])',
    choices: ['2', '4', '6', 'Error'],
    answerIndex: 1,
    explanation:
      'Index array dimulai dari 0. numbers[0] = 2, numbers[1] = 4.',
    sourceType: 'practice',
  },
  {
    id: 'swift-004',
    mode: 'swift',
    topic: 'Operator precedence',
    difficulty: 'core',
    prompt: 'Nilai dari ekspresi Swift berikut adalah...\n\n2 + 3 * 4',
    choices: ['20', '14', '24', '9'],
    answerIndex: 1,
    explanation:
      'Perkalian dikerjakan sebelum penjumlahan. Jadi 3 * 4 = 12, lalu 2 + 12 = 14.',
    sourceType: 'practice',
  },
  {
    id: 'swift-005',
    mode: 'swift',
    topic: 'Function',
    difficulty: 'core',
    prompt:
      'Apa output kode Swift ini?\n\nfunc double(_ value: Int) -> Int {\n  return value * 2\n}\nprint(double(6))',
    choices: ['6', '8', '12', 'Error'],
    answerIndex: 2,
    explanation:
      'Function mengembalikan value * 2. Saat value = 6, hasilnya 12.',
    sourceType: 'practice',
  },
  {
    id: 'swift-006',
    mode: 'swift',
    topic: 'While loop',
    difficulty: 'core',
    prompt:
      'Apa output kode Swift ini?\n\nvar x = 1\nvar count = 0\nwhile x < 8 {\n  x *= 2\n  count += 1\n}\nprint(count)',
    choices: ['2', '3', '4', '8'],
    answerIndex: 1,
    explanation:
      'x berubah 1 -> 2 -> 4 -> 8. Loop berjalan 3 kali sebelum x < 8 menjadi false.',
    sourceType: 'practice',
  },
  {
    id: 'swift-007',
    mode: 'swift',
    topic: 'String',
    difficulty: 'warmup',
    prompt:
      'Apa output kode Swift ini?\n\nlet name = "Ada"\nprint("Hi, \\(name)")',
    choices: ['Hi, name', 'Hi, Ada', 'Ada', 'Error'],
    answerIndex: 1,
    explanation:
      'Swift memakai \\(...) untuk string interpolation, jadi nilai variable name dimasukkan ke string.',
    sourceType: 'practice',
  },
  {
    id: 'swift-008',
    mode: 'swift',
    topic: 'Nested loop',
    difficulty: 'tricky',
    prompt:
      'Apa output kode Swift ini?\n\nvar count = 0\nfor _ in 1...3 {\n  for _ in 1...2 {\n    count += 1\n  }\n}\nprint(count)',
    choices: ['3', '5', '6', '9'],
    answerIndex: 2,
    explanation:
      'Loop luar berjalan 3 kali, loop dalam 2 kali untuk setiap loop luar. Total 3 * 2 = 6.',
    sourceType: 'practice',
  },
  {
    id: 'swift-009',
    mode: 'swift',
    topic: 'Range',
    difficulty: 'tricky',
    prompt:
      'Berapa kali print dipanggil?\n\nfor i in 0..<4 {\n  print(i)\n}',
    choices: ['3 kali', '4 kali', '5 kali', 'Error'],
    answerIndex: 1,
    explanation:
      'Range 0..<4 tidak memasukkan 4. Nilainya 0, 1, 2, 3, jadi 4 kali.',
    sourceType: 'practice',
  },
  {
    id: 'swift-010',
    mode: 'swift',
    topic: 'Boolean',
    difficulty: 'core',
    prompt: 'Nilai ekspresi Swift berikut adalah...\n\ntrue && false || true',
    choices: ['true', 'false', 'nil', 'Error'],
    answerIndex: 0,
    explanation:
      'AND dievaluasi sebelum OR: true && false = false, lalu false || true = true.',
    sourceType: 'practice',
  },
  {
    id: 'swift-011',
    mode: 'swift',
    topic: 'Array',
    difficulty: 'tricky',
    prompt:
      'Apa output kode Swift ini?\n\nvar items = ["A", "B"]\nitems.append("C")\nprint(items.count)',
    choices: ['2', '3', 'C', 'Error'],
    answerIndex: 1,
    explanation:
      'Array awal punya 2 item. Setelah append("C"), jumlah item menjadi 3.',
    sourceType: 'practice',
  },
  {
    id: 'swift-012',
    mode: 'swift',
    topic: 'Condition',
    difficulty: 'core',
    prompt:
      'Apa output kode Swift ini?\n\nlet score = 82\nif score >= 90 {\n  print("A")\n} else if score >= 75 {\n  print("B")\n} else {\n  print("C")\n}',
    choices: ['A', 'B', 'C', 'Error'],
    answerIndex: 1,
    explanation:
      '82 tidak memenuhi score >= 90, tapi memenuhi score >= 75. Output-nya B.',
    sourceType: 'practice',
  },
  {
    id: 'swift-013',
    mode: 'swift',
    topic: 'Integer division',
    difficulty: 'core',
    prompt: 'Apa output kode Swift ini?\n\nlet result = 7 / 2\nprint(result)',
    choices: ['3', '3.5', '4', 'Error'],
    answerIndex: 0,
    explanation:
      'Karena 7 dan 2 adalah Int, pembagian Int menghasilkan Int. Bagian desimal dibuang, jadi hasilnya 3.',
    sourceType: 'practice',
  },
  {
    id: 'swift-014',
    mode: 'swift',
    topic: 'Array',
    difficulty: 'core',
    prompt:
      'Apa output kode Swift ini?\n\nvar numbers = [1, 2, 3]\nnumbers[0] = 9\nprint(numbers)',
    choices: ['[1, 2, 3]', '[9, 2, 3]', '[1, 9, 3]', 'Error'],
    answerIndex: 1,
    explanation:
      'Index 0 adalah elemen pertama. Setelah diubah, array menjadi [9, 2, 3].',
    sourceType: 'practice',
  },
  {
    id: 'swift-015',
    mode: 'swift',
    topic: 'Range',
    difficulty: 'warmup',
    prompt:
      'Berapa kali loop berjalan?\n\nfor _ in 2...4 {\n  print("x")\n}',
    choices: ['2 kali', '3 kali', '4 kali', '5 kali'],
    answerIndex: 1,
    explanation:
      'Range 2...4 memasukkan 2, 3, dan 4. Jadi loop berjalan 3 kali.',
    sourceType: 'practice',
  },
  {
    id: 'swift-016',
    mode: 'swift',
    topic: 'Optional',
    difficulty: 'core',
    prompt:
      'Apa output kode Swift ini?\n\nvar name: String? = nil\nprint(name == nil)',
    choices: ['true', 'false', 'nil', 'Error'],
    answerIndex: 0,
    explanation:
      'name adalah optional String yang berisi nil, jadi perbandingan name == nil bernilai true.',
    sourceType: 'practice',
  },
  {
    id: 'swift-017',
    mode: 'swift',
    topic: 'String',
    difficulty: 'core',
    prompt:
      'Apa output kode Swift ini?\n\nlet word = "Code"\nprint(word.count)',
    choices: ['3', '4', '5', 'Error'],
    answerIndex: 1,
    explanation:
      'String "Code" punya 4 karakter, jadi word.count menghasilkan 4.',
    sourceType: 'practice',
  },
  {
    id: 'swift-018',
    mode: 'swift',
    topic: 'Function',
    difficulty: 'tricky',
    prompt:
      'Apa output kode Swift ini?\n\nfunc add(_ a: Int, _ b: Int) -> Int {\n  a + b\n}\nprint(add(3, 5))',
    choices: ['3', '5', '8', 'Error'],
    answerIndex: 2,
    explanation:
      'Swift dapat memakai implicit return untuk single-expression function. add(3, 5) menghasilkan 8.',
    sourceType: 'practice',
  },
  {
    id: 'swift-019',
    mode: 'swift',
    topic: 'Condition',
    difficulty: 'core',
    prompt:
      'Apa output kode Swift ini?\n\nlet age = 18\nif age > 18 {\n  print("A")\n} else if age == 18 {\n  print("B")\n} else {\n  print("C")\n}',
    choices: ['A', 'B', 'C', 'Error'],
    answerIndex: 1,
    explanation:
      'age tidak lebih dari 18, tetapi age == 18 benar. Maka output-nya B.',
    sourceType: 'practice',
  },
  {
    id: 'swift-020',
    mode: 'swift',
    topic: 'Dictionary',
    difficulty: 'tricky',
    prompt:
      'Apa output kode Swift ini?\n\nvar scores = ["Ari": 80]\nscores["Ari"] = 90\nprint(scores["Ari"]!)',
    choices: ['80', '90', 'nil', 'Error'],
    answerIndex: 1,
    explanation:
      'Nilai untuk key "Ari" diubah dari 80 menjadi 90. Tanda ! membuka optional hasil akses dictionary.',
    sourceType: 'practice',
  },
  {
    id: 'swift-021',
    mode: 'swift',
    topic: 'Boolean',
    difficulty: 'core',
    prompt:
      'Nilai ekspresi Swift berikut adalah...\n\nlet a = true\nlet b = false\nprint(!a || !b)',
    choices: ['true', 'false', 'nil', 'Error'],
    answerIndex: 0,
    explanation:
      '!a adalah false dan !b adalah true. false || true menghasilkan true.',
    sourceType: 'practice',
  },
  {
    id: 'swift-022',
    mode: 'swift',
    topic: 'Loop',
    difficulty: 'tricky',
    prompt:
      'Apa output kode Swift ini?\n\nvar total = 0\nfor i in 1...5 {\n  if i % 2 == 0 {\n    total += i\n  }\n}\nprint(total)',
    choices: ['5', '6', '9', '15'],
    answerIndex: 1,
    explanation:
      'Yang dijumlahkan hanya i genap: 2 dan 4. Totalnya 6.',
    sourceType: 'practice',
  },
  {
    id: 'swift-023',
    mode: 'swift',
    topic: 'Switch',
    difficulty: 'core',
    prompt:
      'Apa output kode Swift ini?\n\nlet grade = "B"\nswitch grade {\ncase "A": print("Excellent")\ncase "B": print("Good")\ndefault: print("Keep going")\n}',
    choices: ['Excellent', 'Good', 'Keep going', 'Error'],
    answerIndex: 1,
    explanation:
      'Nilai grade adalah "B", jadi case "B" yang dijalankan dan output-nya Good.',
    sourceType: 'practice',
  },
  {
    id: 'swift-024',
    mode: 'swift',
    topic: 'Array',
    difficulty: 'tricky',
    prompt:
      'Apa output kode Swift ini?\n\nlet items = ["A", "B", "C"]\nprint(items[items.count - 1])',
    choices: ['A', 'B', 'C', 'Error'],
    answerIndex: 2,
    explanation:
      'items.count adalah 3, jadi index yang dipakai 2. Elemen index 2 adalah "C".',
    sourceType: 'practice',
  },
  {
    id: 'swift-025',
    mode: 'swift',
    topic: 'Variable',
    difficulty: 'warmup',
    prompt:
      'Kode Swift mana yang valid untuk nilai yang bisa berubah?',
    choices: ['let count = 0', 'var count = 0', 'const count = 0', 'final count = 0'],
    answerIndex: 1,
    explanation:
      'Di Swift, var dipakai untuk variable yang bisa berubah. let dipakai untuk constant.',
    sourceType: 'practice',
  },
  {
    id: 'swift-026',
    mode: 'swift',
    topic: 'Loop',
    difficulty: 'core',
    prompt:
      'Apa output kode Swift ini?\n\nvar x = 10\nwhile x > 7 {\n  x -= 1\n}\nprint(x)',
    choices: ['10', '8', '7', '6'],
    answerIndex: 2,
    explanation:
      'x turun 10 -> 9 -> 8 -> 7. Saat x = 7, kondisi x > 7 false, jadi output 7.',
    sourceType: 'practice',
  },
  {
    id: 'swift-027',
    mode: 'swift',
    topic: 'Operator precedence',
    difficulty: 'tricky',
    prompt: 'Nilai ekspresi Swift berikut adalah...\n\n(2 + 3) * 4 - 6 / 2',
    choices: ['14', '17', '18', '20'],
    answerIndex: 1,
    explanation:
      '(2 + 3) * 4 = 20. Lalu 6 / 2 = 3. Jadi 20 - 3 = 17.',
    sourceType: 'practice',
  },
  {
    id: 'oop-001',
    mode: 'oop',
    topic: 'Class vs Object',
    difficulty: 'warmup',
    prompt: 'Dalam OOP, class paling tepat dipahami sebagai...',
    choices: [
      'Data yang sudah pasti tersimpan di database',
      'Blueprint untuk membuat object',
      'Function tanpa parameter',
      'Loop untuk memproses data',
    ],
    answerIndex: 1,
    explanation:
      'Class adalah blueprint atau rancangan. Object adalah instance nyata yang dibuat dari class.',
    sourceType: 'practice',
  },
  {
    id: 'oop-002',
    mode: 'oop',
    topic: 'Object',
    difficulty: 'warmup',
    prompt: 'Jika Car adalah class, contoh object yang paling tepat adalah...',
    choices: ['drive()', 'Toyota merah milik Sari', 'color', 'Vehicle'],
    answerIndex: 1,
    explanation:
      'Object adalah instance konkret dari class. Toyota merah milik Sari adalah contoh object Car.',
    sourceType: 'practice',
  },
  {
    id: 'oop-003',
    mode: 'oop',
    topic: 'Encapsulation',
    difficulty: 'core',
    prompt: 'Encapsulation berarti...',
    choices: [
      'Menghapus semua method dari class',
      'Menyembunyikan detail internal dan memberi akses lewat interface yang jelas',
      'Membuat semua property public',
      'Mengubah object menjadi array',
    ],
    answerIndex: 1,
    explanation:
      'Encapsulation membungkus data dan behavior, lalu mengontrol akses agar object tetap konsisten.',
    sourceType: 'practice',
  },
  {
    id: 'oop-004',
    mode: 'oop',
    topic: 'Inheritance',
    difficulty: 'core',
    prompt: 'Inheritance paling tepat digambarkan sebagai...',
    choices: [
      'Class child mewarisi property atau method dari class parent',
      'Object membuat database baru',
      'Function memanggil dirinya sendiri',
      'Array menyimpan banyak tipe data',
    ],
    answerIndex: 0,
    explanation:
      'Inheritance membuat class turunan dapat memakai atau menyesuaikan behavior dari class induk.',
    sourceType: 'practice',
  },
  {
    id: 'oop-005',
    mode: 'oop',
    topic: 'Polymorphism',
    difficulty: 'core',
    prompt:
      'Polymorphism dalam OOP paling sering berarti object bertipe parent dapat...',
    choices: [
      'Selalu menjalankan method parent saja',
      'Menjalankan behavior sesuai object child saat runtime',
      'Tidak bisa punya method',
      'Hanya punya satu bentuk data',
    ],
    answerIndex: 1,
    explanation:
      'Polymorphism memungkinkan referensi bertipe parent menjalankan implementasi child yang sebenarnya.',
    sourceType: 'practice',
  },
  {
    id: 'oop-006',
    mode: 'oop',
    topic: 'Overriding',
    difficulty: 'core',
    prompt: 'Overriding terjadi ketika...',
    choices: [
      'Child class mengganti implementasi method parent',
      'Dua variable punya nama sama',
      'Class tidak punya constructor',
      'Object disimpan di array',
    ],
    answerIndex: 0,
    explanation:
      'Overriding adalah saat child class menyediakan implementasi baru untuk method yang diwarisi dari parent.',
    sourceType: 'practice',
  },
  {
    id: 'oop-007',
    mode: 'oop',
    topic: 'Initializer',
    difficulty: 'warmup',
    prompt: 'Constructor atau initializer biasanya dipakai untuk...',
    choices: [
      'Mengulang array',
      'Mengisi nilai awal object saat dibuat',
      'Menghapus class',
      'Membandingkan dua string',
    ],
    answerIndex: 1,
    explanation:
      'Initializer menyiapkan object baru, biasanya dengan mengisi property awal yang dibutuhkan.',
    sourceType: 'practice',
  },
  {
    id: 'oop-008',
    mode: 'oop',
    topic: 'Property vs Method',
    difficulty: 'core',
    prompt: 'Pada class User, "name" dan "login()" masing-masing adalah...',
    choices: [
      'Method dan property',
      'Property dan method',
      'Object dan class',
      'Loop dan condition',
    ],
    answerIndex: 1,
    explanation:
      'name menyimpan data sehingga disebut property. login() melakukan aksi sehingga disebut method.',
    sourceType: 'practice',
  },
  {
    id: 'oop-009',
    mode: 'oop',
    topic: 'Access control',
    difficulty: 'tricky',
    prompt:
      'Mengapa property sering dibuat private dan diubah lewat method?',
    choices: [
      'Agar object tidak bisa dibuat',
      'Agar perubahan data bisa dikontrol dan divalidasi',
      'Agar kode selalu lebih pendek',
      'Agar inheritance tidak bekerja',
    ],
    answerIndex: 1,
    explanation:
      'Access control membantu menjaga state object. Method bisa memvalidasi data sebelum property berubah.',
    sourceType: 'practice',
  },
  {
    id: 'oop-010',
    mode: 'oop',
    topic: 'Polymorphism',
    difficulty: 'tricky',
    prompt:
      'Animal a = Cat(); lalu a.sound() memanggil sound milik Cat. Konsep yang paling relevan adalah...',
    choices: ['Encapsulation', 'Runtime polymorphism', 'Constructor', 'Static variable'],
    answerIndex: 1,
    explanation:
      'Walau referensinya bertipe Animal, object aslinya Cat. Method yang berjalan adalah implementasi Cat.',
    sourceType: 'practice',
  },
  {
    id: 'oop-011',
    mode: 'oop',
    topic: 'Abstraction',
    difficulty: 'core',
    prompt: 'Abstraction membantu developer untuk...',
    choices: [
      'Fokus pada hal penting tanpa perlu tahu semua detail internal',
      'Membuat semua kode berada dalam satu file',
      'Menghindari penggunaan function',
      'Mengubah semua object menjadi string',
    ],
    answerIndex: 0,
    explanation:
      'Abstraction menyederhanakan pemakaian object lewat interface penting, sementara detail rumit disembunyikan.',
    sourceType: 'practice',
  },
  {
    id: 'oop-012',
    mode: 'oop',
    topic: 'Overloading',
    difficulty: 'tricky',
    prompt:
      'Overloading biasanya berarti beberapa method punya nama sama tetapi...',
    choices: [
      'Selalu isi method sama',
      'Parameter berbeda',
      'Tidak punya return value',
      'Hanya boleh dipakai di parent class',
    ],
    answerIndex: 1,
    explanation:
      'Overloading membedakan method lewat jumlah atau tipe parameter, walau namanya sama.',
    sourceType: 'practice',
  },
  {
    id: 'oop-013',
    mode: 'oop',
    topic: 'Class vs Struct',
    difficulty: 'tricky',
    prompt:
      'Dalam Swift, class berbeda dari struct karena class secara umum...',
    choices: [
      'Tidak bisa punya method',
      'Bertipe reference, sedangkan struct bertipe value',
      'Tidak bisa punya property',
      'Selalu lebih cepat dari struct',
    ],
    answerIndex: 1,
    explanation:
      'Class adalah reference type. Struct adalah value type, sehingga perilaku copy dan sharing datanya berbeda.',
    sourceType: 'practice',
  },
  {
    id: 'oop-014',
    mode: 'oop',
    topic: 'Inheritance',
    difficulty: 'core',
    prompt:
      'Jika class Student mewarisi class Person, maka Student...',
    choices: [
      'Tidak boleh punya property baru',
      'Dapat memakai behavior Person dan menambah behavior sendiri',
      'Otomatis menjadi database',
      'Tidak bisa dibuat object',
    ],
    answerIndex: 1,
    explanation:
      'Inheritance membuat child class mewarisi parent, tetapi child tetap bisa menambah property atau method sendiri.',
    sourceType: 'practice',
  },
  {
    id: 'oop-015',
    mode: 'oop',
    topic: 'Encapsulation',
    difficulty: 'core',
    prompt:
      'Contoh encapsulation yang paling tepat adalah...',
    choices: [
      'Mengubah saldo rekening langsung dari luar object',
      'Menyediakan method deposit() untuk mengubah saldo',
      'Menghapus semua property private',
      'Membuat semua data menjadi global',
    ],
    answerIndex: 1,
    explanation:
      'Method deposit() mengontrol cara saldo berubah, sehingga detail internal object tetap terlindungi.',
    sourceType: 'practice',
  },
  {
    id: 'oop-016',
    mode: 'oop',
    topic: 'Initializer',
    difficulty: 'core',
    prompt:
      'Mengapa initializer penting saat membuat object?',
    choices: [
      'Agar object langsung punya state awal yang valid',
      'Agar semua method dihapus',
      'Agar object tidak bisa dipakai',
      'Agar class berubah menjadi function',
    ],
    answerIndex: 0,
    explanation:
      'Initializer membantu memastikan property penting sudah terisi ketika object selesai dibuat.',
    sourceType: 'practice',
  },
  {
    id: 'oop-017',
    mode: 'oop',
    topic: 'Method',
    difficulty: 'warmup',
    prompt: 'Method dalam class adalah...',
    choices: [
      'Data yang disimpan object',
      'Aksi atau behavior yang bisa dilakukan object',
      'Nama file project',
      'Jumlah object dalam array',
    ],
    answerIndex: 1,
    explanation:
      'Method adalah function yang menjadi bagian dari class atau object untuk menjalankan behavior tertentu.',
    sourceType: 'practice',
  },
  {
    id: 'oop-018',
    mode: 'oop',
    topic: 'Property',
    difficulty: 'warmup',
    prompt: 'Property dalam object biasanya dipakai untuk...',
    choices: [
      'Menyimpan state atau data object',
      'Mengulang kode berkali-kali',
      'Membuat semua class parent',
      'Menjalankan command terminal',
    ],
    answerIndex: 0,
    explanation:
      'Property menyimpan data yang menggambarkan kondisi object, misalnya name, age, atau balance.',
    sourceType: 'practice',
  },
  {
    id: 'oop-019',
    mode: 'oop',
    topic: 'Overriding',
    difficulty: 'tricky',
    prompt:
      'Jika parent punya method draw(), lalu child membuat implementasi draw() sendiri, itu disebut...',
    choices: ['Overloading', 'Overriding', 'Encapsulation', 'Initialization'],
    answerIndex: 1,
    explanation:
      'Child mengganti implementasi method parent dengan nama yang sama. Ini overriding.',
    sourceType: 'practice',
  },
  {
    id: 'oop-020',
    mode: 'oop',
    topic: 'Abstraction',
    difficulty: 'core',
    prompt:
      'Saat memakai tombol "Pay", user tidak perlu tahu detail validasi kartu dan transfer bank. Ini contoh...',
    choices: ['Abstraction', 'Array indexing', 'Modulo', 'Infinite loop'],
    answerIndex: 0,
    explanation:
      'Interface sederhana menyembunyikan detail proses yang rumit. Itu inti abstraction.',
    sourceType: 'practice',
  },
  {
    id: 'oop-021',
    mode: 'oop',
    topic: 'Polymorphism',
    difficulty: 'core',
    prompt:
      'Beberapa class seperti Circle, Square, dan Triangle punya method area(). Memanggil area() memberi hasil sesuai bentuknya. Ini contoh...',
    choices: ['Encapsulation', 'Polymorphism', 'Constructor', 'Access control'],
    answerIndex: 1,
    explanation:
      'Nama method sama, tetapi behavior menyesuaikan tipe object yang sebenarnya. Itu polymorphism.',
    sourceType: 'practice',
  },
  {
    id: 'oop-022',
    mode: 'oop',
    topic: 'Access control',
    difficulty: 'core',
    prompt:
      'Keyword private biasanya berarti...',
    choices: [
      'Bisa diakses bebas dari mana saja',
      'Hanya bisa diakses dari scope yang diizinkan',
      'Object tidak boleh punya method',
      'Class otomatis menjadi abstract',
    ],
    answerIndex: 1,
    explanation:
      'private membatasi akses agar detail internal tidak sembarang diubah dari luar.',
    sourceType: 'practice',
  },
  {
    id: 'oop-023',
    mode: 'oop',
    topic: 'Composition',
    difficulty: 'tricky',
    prompt:
      'Class Car punya property engine bertipe Engine. Hubungan ini paling dekat dengan...',
    choices: ['Inheritance', 'Composition', 'Overloading', 'Recursion'],
    answerIndex: 1,
    explanation:
      'Car tidak mewarisi Engine, tetapi memiliki Engine sebagai bagian dari dirinya. Ini composition.',
    sourceType: 'practice',
  },
  {
    id: 'oop-024',
    mode: 'oop',
    topic: 'Interface',
    difficulty: 'tricky',
    prompt:
      'Interface atau protocol biasanya mendefinisikan...',
    choices: [
      'Kontrak method/property yang harus dipenuhi tipe tertentu',
      'Isi database aplikasi',
      'Urutan loop dari 1 sampai 10',
      'Nilai random untuk testing',
    ],
    answerIndex: 0,
    explanation:
      'Interface/protocol menjelaskan kemampuan yang harus dimiliki tipe tanpa harus selalu menentukan detail implementasi.',
    sourceType: 'practice',
  },
  {
    id: 'oop-025',
    mode: 'oop',
    topic: 'Object identity',
    difficulty: 'tricky',
    prompt:
      'Dua variable mengarah ke object class yang sama. Jika satu variable mengubah property object, variable lain melihat perubahan itu karena...',
    choices: [
      'Class adalah reference type',
      'Class selalu immutable',
      'Object tidak punya state',
      'Property selalu private',
    ],
    answerIndex: 0,
    explanation:
      'Pada reference type, beberapa variable bisa menunjuk ke object yang sama di memori.',
    sourceType: 'practice',
  },
  {
    id: 'oop-026',
    mode: 'oop',
    topic: 'Responsibility',
    difficulty: 'core',
    prompt:
      'Prinsip single responsibility menyarankan satu class sebaiknya...',
    choices: [
      'Mengurus semua fitur aplikasi',
      'Punya satu alasan utama untuk berubah',
      'Tidak punya method',
      'Selalu mewarisi tiga parent',
    ],
    answerIndex: 1,
    explanation:
      'Satu class idealnya fokus pada satu tanggung jawab utama agar lebih mudah dipahami dan diubah.',
    sourceType: 'practice',
  },
  {
    id: 'oop-027',
    mode: 'oop',
    topic: 'Overloading',
    difficulty: 'core',
    prompt:
      'Contoh overloading adalah...',
    choices: [
      'printName() dan printAge()',
      'save(text: String) dan save(number: Int)',
      'class Dog mewarisi Animal',
      'property dibuat private',
    ],
    answerIndex: 1,
    explanation:
      'Nama method sama, tetapi parameter berbeda. Itu ciri overloading.',
    sourceType: 'practice',
  },
]
