/* =========================================================
   Tata bahasa N5 — pola, penjelasan, contoh, dan latihan.
   Format latihan:
     mc(prompt, benar, [salah...], penjelasan)        pilihan ganda
     fill(prompt, kalimatDenganBlank, [jawaban], pj)   isian (kana/romaji)
     ord(terjemahanID, [token berurutan], pj)          susun kata
   ========================================================= */
'use strict';

const mc = (prompt, right, wrong, explain) => ({ type: 'mcq', prompt, right, wrong, explain });
const fill = (prompt, sentence, answers, explain) => ({ type: 'fill', prompt, sentence, answers, explain });
const ord = (prompt, tokens, explain) => ({ type: 'order', prompt, tokens, explain });
const ex = (jp, kana, id) => ({ jp, kana, id });

const GRAMMAR_UNITS = [
  { id: 'u1', level: 'n5', title: 'Unit 1 · Kalimat dasar', desc: 'です, partikel dasar, kata tanya, dan benda di sekitar.' },
  { id: 'u2', level: 'n5', title: 'Unit 2 · Kata kerja ます', desc: 'Bentuk sopan, objek, tempat, waktu, dan arah.' },
  { id: 'u3', level: 'n5', title: 'Unit 3 · Keberadaan & kata sifat', desc: 'あります/います, kata sifat い dan な.' },
  { id: 'u4', level: 'n5', title: 'Unit 4 · Bentuk て', desc: 'Permintaan, sedang melakukan, izin, dan larangan.' },
  { id: 'u5', level: 'n5', title: 'Unit 5 · Keinginan & ajakan', desc: 'たい, ましょう, bentuk ない, dan bentuk た.' },
  { id: 'u6', level: 'n5', title: 'Unit 6 · Perbandingan, alasan & angka', desc: 'より, 一番, から, penghitung, waktu.' }
];

const GRAMMAR = [
  /* ---------------- Unit 1 ---------------- */
  {
    id: 'wa-desu', unit: 'u1', title: 'AはBです', formula: 'A は B です',
    meaning: 'A adalah B',
    explain: 'は (dibaca "wa") menandai topik kalimat; です membuat kalimat sopan. Tidak ada "to be" yang berubah menurut orang, jadi わたしは / あなたは / かれは semuanya memakai です yang sama.',
    examples: [
      ex('わたしは学生です。', 'わたしはがくせいです。', 'Saya adalah mahasiswa.'),
      ex('これは本です。', 'これはほんです。', 'Ini adalah buku.'),
      ex('田中さんは先生です。', 'たなかさんはせんせいです。', 'Pak/Bu Tanaka adalah guru.')
    ],
    pitfalls: ['は sebagai partikel dibaca "wa", bukan "ha".', 'Jangan menambahkan さん pada diri sendiri.', 'Subjek sering dihilangkan kalau sudah jelas dari konteks.'],
    exercises: [
      mc('Pilih partikel yang tepat: わたし＿＿学生です。', 'は', ['が', 'を', 'も'], 'Topik kalimat ditandai は.'),
      fill('Isi bagian kosong', 'これ＿＿ペンです。', ['は', 'wa', 'ha'], 'Partikel topik は dibaca "wa".'),
      ord('Saya adalah guru.', ['わたしは', '先生', 'です'], 'Urutan: topik + は + predikat + です.')
    ]
  },
  {
    id: 'ja-arimasen', unit: 'u1', title: 'じゃありません (negatif)', formula: 'A は B じゃありません / ではありません',
    meaning: 'A bukan B',
    explain: 'Bentuk negatif dari です. じゃありません dipakai sehari-hari, ではありません lebih formal. Bentuk lampau: でした (adalah) dan じゃありませんでした (bukan, dulu).',
    examples: [
      ex('わたしは先生じゃありません。', 'わたしはせんせいじゃありません。', 'Saya bukan guru.'),
      ex('これはペンではありません。', 'これはぺんではありません。', 'Ini bukan pulpen.'),
      ex('きのうは雨でした。', 'きのうはあめでした。', 'Kemarin hujan.')
    ],
    pitfalls: ['です → じゃありません, bukan "ないです" saja untuk kalimat dasar (itu bentuk lain).', 'Lampau negatif: じゃありませんでした.'],
    exercises: [
      mc('Negatif dari「学生です」:', '学生じゃありません', ['学生ません', '学生ですない', '学生じゃです'], 'です → じゃありません.'),
      mc('「Kemarin bukan hari libur」:', 'きのうはやすみじゃありませんでした', ['きのうはやすみじゃありません', 'きのうはやすみでした', 'きのうはやすみですません'], 'Lampau negatif memakai じゃありませんでした.'),
      fill('Isi', 'わたしは医者＿＿＿＿＿＿。(bukan dokter)', ['じゃありません', 'ではありません', 'jaarimasen'], 'Negatif sopan です.')
    ]
  },
  {
    id: 'ka', unit: 'u1', title: 'か (kalimat tanya)', formula: 'Kalimat + か',
    meaning: 'Apakah ...?',
    explain: 'Tambahkan か di akhir kalimat untuk membuat pertanyaan. Tanda tanya tidak wajib. Jawab dengan はい (ya) atau いいえ (tidak).',
    examples: [
      ex('あなたは学生ですか。', 'あなたはがくせいですか。', 'Apakah Anda mahasiswa?'),
      ex('はい、学生です。', 'はい、がくせいです。', 'Ya, saya mahasiswa.'),
      ex('いいえ、学生じゃありません。', 'いいえ、がくせいじゃありません。', 'Bukan, saya bukan mahasiswa.')
    ],
    pitfalls: ['か dibaca naik di akhir kalimat.', 'Jangan menambah か di tengah kalimat biasa.'],
    exercises: [
      mc('Kalimat tanya yang benar:', 'これは水ですか。', ['これは水です。', 'これは水がです。', 'か これは水です。'], 'Pertanyaan = kalimat + か.'),
      fill('Isi', 'あなたは日本人です＿。', ['か', 'ka'], 'か menandai pertanyaan.'),
      ord('Apakah itu buku?', ['それは', '本', 'ですか'], 'Topik + benda + ですか.')
    ]
  },
  {
    id: 'mo', unit: 'u1', title: 'も (juga)', formula: 'A も B です',
    meaning: 'A juga B',
    explain: 'も menggantikan は / が / を ketika informasinya sama dengan sebelumnya. Maknanya "juga".',
    examples: [
      ex('わたしも学生です。', 'わたしもがくせいです。', 'Saya juga mahasiswa.'),
      ex('これもペンです。', 'これもぺんです。', 'Ini juga pulpen.'),
      ex('コーヒーも飲みます。', 'こーひーものみます。', 'Saya juga minum kopi.')
    ],
    pitfalls: ['も menggantikan は, bukan dipakai bersama は (bukan ×はも).', 'Untuk を: ×をも → も.'],
    exercises: [
      mc('「Dia juga guru」:', 'かれも先生です。', ['かれはも先生です。', 'かれが先生です。', 'かれの先生です。'], 'も menggantikan は.'),
      fill('Isi', 'わたし＿＿日本人です。(saya juga)', ['も', 'mo'], 'も = juga.'),
      ord('Itu juga buku.', ['それも', '本', 'です'], 'も menggantikan は.')
    ]
  },
  {
    id: 'no', unit: 'u1', title: 'の (milik / hubungan)', formula: 'A の B',
    meaning: 'B milik A / B dari A',
    explain: 'の menghubungkan dua kata benda: pemilik, asal, bahan, atau kategori. Urutannya terbalik dari bahasa Indonesia: "buku-milik-saya" = わたしの本.',
    examples: [
      ex('わたしの本', 'わたしのほん', 'Buku saya.'),
      ex('日本語の先生', 'にほんごのせんせい', 'Guru bahasa Jepang.'),
      ex('これは田中さんのかばんです。', 'これはたなかさんのかばんです。', 'Ini tas milik Tanaka.')
    ],
    pitfalls: ['Urutan terbalik: pemilik dulu, baru benda.', 'の bisa menggantikan benda yang sudah jelas: これはわたしのです (Ini milik saya).'],
    exercises: [
      mc('「Mobil Pak Yamada」:', '山田さんの車', ['車の山田さん', '山田さんが車', '山田さんを車'], 'Pemilik + の + benda.'),
      fill('Isi', 'これはわたし＿＿かばんです。', ['の', 'no'], 'の menyatakan kepemilikan.'),
      ord('Guru bahasa Inggris.', ['英語', 'の', '先生'], 'A の B.')
    ]
  },
  {
    id: 'kosoado', unit: 'u1', title: 'これ・それ・あれ・どれ', formula: 'これ / それ / あれ / どれ',
    meaning: 'ini / itu (dekat lawan bicara) / itu (jauh) / yang mana',
    explain: 'これ dekat pembicara, それ dekat lawan bicara, あれ jauh dari keduanya, どれ untuk bertanya pilihan (lebih dari dua). Berdiri sendiri sebagai kata ganti.',
    examples: [
      ex('これは何ですか。', 'これはなんですか。', 'Ini apa?'),
      ex('それはわたしの傘です。', 'それはわたしのかさです。', 'Itu payung saya.'),
      ex('あなたの鞄はどれですか。', 'あなたのかばんはどれですか。', 'Tas Anda yang mana?')
    ],
    pitfalls: ['これ/それ/あれ tidak bisa langsung diikuti benda; pakai この/その/あの.', 'それ = dekat lawan bicara, bukan "itu" secara umum.'],
    exercises: [
      mc('Benda jauh dari kita berdua:', 'あれ', ['これ', 'それ', 'どれ'], 'あれ = itu (jauh).'),
      mc('Bertanya "yang mana" dari tiga tas:', 'どれ', ['どこ', 'だれ', 'これ'], 'どれ memilih dari beberapa.'),
      fill('Isi', '＿＿は本です。(ini)', ['これ', 'kore'], 'これ = ini.')
    ]
  },
  {
    id: 'konosonoano', unit: 'u1', title: 'この・その・あの・どの + benda', formula: 'この / その / あの / どの + N',
    meaning: 'benda ini / itu / itu (jauh) / yang mana',
    explain: 'Kalau mau menyebut benda setelahnya, pakai この・その・あの・どの + kata benda. Tidak bisa berdiri sendiri.',
    examples: [
      ex('この本はおもしろいです。', 'このほんはおもしろいです。', 'Buku ini menarik.'),
      ex('あの人は先生です。', 'あのひとはせんせいです。', 'Orang itu guru.'),
      ex('どの電車ですか。', 'どのでんしゃですか。', 'Kereta yang mana?')
    ],
    pitfalls: ['×このです — harus ada benda: この本です。', 'これ + の bukan pengganti この.'],
    exercises: [
      mc('「Orang itu」 (jauh):', 'あの人', ['あれ人', 'あの', 'あれの人'], 'あの + benda.'),
      fill('Isi', '＿＿かばんはわたしのです。(tas ini)', ['この', 'kono'], 'この + N.'),
      ord('Buku itu mahal.', ['その', '本は', '高いです'], 'その + N + は + sifat.')
    ]
  },
  {
    id: 'kokosokoasoko', unit: 'u1', title: 'ここ・そこ・あそこ・どこ', formula: 'ここ / そこ / あそこ / どこ',
    meaning: 'di sini / di situ / di sana / di mana',
    explain: 'Penunjuk tempat. Pola umum: 場所は ここ/どこ です. Bentuk sopan: こちら / そちら / あちら / どちら.',
    examples: [
      ex('トイレはどこですか。', 'といれはどこですか。', 'Toilet di mana?'),
      ex('トイレはあそこです。', 'といれはあそこです。', 'Toilet ada di sana.'),
      ex('ここは学校です。', 'ここはがっこうです。', 'Di sini adalah sekolah.')
    ],
    pitfalls: ['どこ = di mana, どちら lebih sopan.', 'ここ = tempat pembicara; そこ = tempat lawan bicara.'],
    exercises: [
      mc('Bertanya "di mana":', 'どこ', ['だれ', 'いつ', 'なに'], 'どこ = di mana.'),
      fill('Isi', '駅は＿＿＿ですか。(di mana)', ['どこ', 'doko'], 'どこ = di mana.'),
      ord('Toilet ada di sana.', ['トイレは', 'あそこ', 'です'], 'Tempat + は + あそこ + です.')
    ]
  },
  {
    id: 'kata-tanya', unit: 'u1', title: 'Kata tanya dasar', formula: 'なに / だれ / いつ / いくら / どう',
    meaning: 'apa / siapa / kapan / berapa harga / bagaimana',
    explain: 'Kata tanya menggantikan bagian yang ditanyakan, tanpa memindahkan posisi. Tetap diakhiri か.',
    examples: [
      ex('これは何ですか。', 'これはなんですか。', 'Ini apa?'),
      ex('あの人はだれですか。', 'あのひとはだれですか。', 'Orang itu siapa?'),
      ex('これはいくらですか。', 'これはいくらですか。', 'Ini berapa harganya?')
    ],
    pitfalls: ['何 dibaca なに atau なん (なんですか).', 'いくら = harga; いくつ = jumlah/umur.'],
    exercises: [
      mc('Tanya harga:', 'いくらですか', ['だれですか', 'いつですか', 'どこですか'], 'いくら = berapa harga.'),
      mc('Tanya "siapa":', 'だれ', ['なに', 'いつ', 'どこ'], 'だれ = siapa.'),
      ord('Siapa dia?', ['あの人は', 'だれ', 'ですか'], 'Pola kata tanya tetap di posisi jawaban.')
    ]
  },

  /* ---------------- Unit 2 ---------------- */
  {
    id: 'masu', unit: 'u2', title: 'Kata kerja ます (sopan)', formula: 'V-ます / V-ません / V-ました / V-ませんでした',
    meaning: 'melakukan / tidak melakukan / telah / tidak telah',
    explain: 'Bentuk sopan kata kerja. ます = sekarang/akan datang, ません = negatif, ました = lampau, ませんでした = lampau negatif. Contoh: たべます, たべません, たべました, たべませんでした.',
    examples: [
      ex('毎日、水を飲みます。', 'まいにち、みずをのみます。', 'Saya minum air setiap hari.'),
      ex('きのうは勉強しませんでした。', 'きのうはべんきょうしませんでした。', 'Kemarin saya tidak belajar.'),
      ex('あした学校へ行きます。', 'あしたがっこうへいきます。', 'Besok saya pergi ke sekolah.')
    ],
    pitfalls: ['Satu bentuk untuk sekarang dan masa depan; waktu ditentukan kata keterangan (あした, まいにち).', 'Kata kerja selalu di akhir kalimat.'],
    exercises: [
      mc('Lampau dari 食べます:', '食べました', ['食べます', '食べません', '食べるでした'], 'ます → ました.'),
      mc('Negatif sopan dari 行きます:', '行きません', ['行きない', '行かます', '行きますない'], 'ます → ません.'),
      fill('Isi', 'きのう日本語を勉強＿＿＿＿。(belajar kemarin)', ['しました', 'shimashita'], 'Lampau: ました.')
    ]
  },
  {
    id: 'wo', unit: 'u2', title: 'を (objek langsung)', formula: 'N を V',
    meaning: 'melakukan sesuatu terhadap N',
    explain: 'を menandai objek langsung kata kerja transitif. Dibaca "o". Contoh: パンをたべます, 本をよみます.',
    examples: [
      ex('パンを食べます。', 'ぱんをたべます。', 'Saya makan roti.'),
      ex('テレビを見ます。', 'てれびをみます。', 'Saya menonton TV.'),
      ex('日本語を勉強します。', 'にほんごをべんきょうします。', 'Saya belajar bahasa Jepang.')
    ],
    pitfalls: ['を hanya dipakai sebagai partikel; dibaca "o".', 'Kata kerja tertentu (ある, いる, なる) tidak memakai を.'],
    exercises: [
      mc('Partikel objek:', 'を', ['は', 'に', 'で'], 'を menandai objek.'),
      fill('Isi partikel objek', 'みず＿のみます。', ['を', 'o', 'wo'], 'Objek kata kerja ditandai を (dibaca "o").'),
      ord('Saya minum teh.', ['お茶を', '飲みます'], 'N + を + V.')
    ]
  },
  {
    id: 'ni-time', unit: 'u2', title: 'に (waktu & tujuan)', formula: 'Waktu に V / Tempat に V',
    meaning: 'pada (waktu tertentu) / ke (tujuan) / di (tempat keberadaan)',
    explain: 'に dipakai untuk waktu spesifik (jam, hari dalam seminggu, tanggal), tujuan pergerakan (行く, 来る, 帰る), dan lokasi keberadaan dengan いる/ある.',
    examples: [
      ex('七時に起きます。', 'しちじにおきます。', 'Saya bangun jam tujuh.'),
      ex('日曜日に友だちに会います。', 'にちようびにともだちにあいます。', 'Hari Minggu saya bertemu teman.'),
      ex('学校に行きます。', 'がっこうにいきます。', 'Saya pergi ke sekolah.')
    ],
    pitfalls: ['Kata seperti きょう, あした, まいにち tidak memakai に.', 'に = titik tujuan; で = tempat kegiatan.'],
    exercises: [
      mc('Pilih yang benar:', '八時に起きます', ['八時で起きます', '八時を起きます', '八時が起きます'], 'Jam spesifik memakai に.'),
      fill('Isi', 'あした学校＿行きます。(ke sekolah)', ['に', 'へ', 'ni', 'e'], 'Tujuan: に atau へ.'),
      ord('Saya bangun jam enam.', ['六時に', '起きます'], 'Waktu + に + V.')
    ]
  },
  {
    id: 'e', unit: 'u2', title: 'へ (arah)', formula: 'Tempat へ 行きます / 来ます / 帰ります',
    meaning: 'ke (arah)',
    explain: 'へ (dibaca "e") menunjukkan arah gerak. Hampir sama dengan に pada 行く/来る/帰る.',
    examples: [
      ex('日本へ行きます。', 'にほんへいきます。', 'Saya pergi ke Jepang.'),
      ex('うちへ帰ります。', 'うちへかえります。', 'Saya pulang ke rumah.'),
      ex('会社へ来ます。', 'かいしゃへきます。', 'Saya datang ke kantor.')
    ],
    pitfalls: ['へ dibaca "e" sebagai partikel.', 'に menekankan tujuan; へ menekankan arah.'],
    exercises: [
      mc('Dibaca apa partikel へ pada 日本へ行きます?', 'e', ['he', 'wa', 'o'], 'Sebagai partikel へ dibaca "e".'),
      fill('Isi', 'うち＿帰ります。', ['へ', 'に', 'e', 'ni'], 'Arah: へ / に.'),
      ord('Saya pergi ke sekolah.', ['学校へ', '行きます'], 'Tempat + へ + V.')
    ]
  },
  {
    id: 'de', unit: 'u2', title: 'で (tempat kegiatan & alat)', formula: 'Tempat で V / Alat で V',
    meaning: 'di (tempat kegiatan) / dengan (alat)',
    explain: 'で menyatakan lokasi terjadinya suatu kegiatan atau alat/cara. Contoh: 学校で勉強します (belajar di sekolah), バスで行きます (pergi naik bus).',
    examples: [
      ex('図書館で勉強します。', 'としょかんでべんきょうします。', 'Saya belajar di perpustakaan.'),
      ex('バスで行きます。', 'ばすでいきます。', 'Saya pergi naik bus.'),
      ex('はしでごはんを食べます。', 'はしでごはんをたべます。', 'Saya makan nasi dengan sumpit.')
    ],
    pitfalls: ['Bukan で untuk lokasi keberadaan; pakai に + ある/いる.', 'で juga dipakai untuk bahasa: 日本語で話します.'],
    exercises: [
      mc('「Makan di restoran」:', 'レストランで食べます', ['レストランに食べます', 'レストランを食べます', 'レストランへ食べます'], 'Tempat kegiatan = で.'),
      fill('Isi', 'バス＿＿行きます。', ['で', 'de'], 'Alat transportasi: で.'),
      ord('Saya belajar di rumah.', ['うちで', '勉強します'], 'Tempat + で + V.')
    ]
  },
  {
    id: 'to', unit: 'u2', title: 'と (dan / bersama)', formula: 'A と B / N と V',
    meaning: 'A dan B / bersama N',
    explain: 'と menghubungkan benda (dan), atau menunjukkan teman yang melakukan sesuatu bersama ("bersama...").',
    examples: [
      ex('りんごとバナナ', 'りんごとばなな', 'Apel dan pisang.'),
      ex('友だちと映画を見ます。', 'ともだちとえいがをみます。', 'Saya menonton film bersama teman.'),
      ex('一人で行きます。', 'ひとりでいきます。', 'Saya pergi sendirian.')
    ],
    pitfalls: ['と hanya menghubungkan kata benda, bukan kata kerja.', 'Untuk "sendirian" pakai 一人で.'],
    exercises: [
      mc('「Bersama teman」:', '友だちと', ['友だちが', '友だちで', '友だちを'], 'と = bersama.'),
      fill('Isi', 'パン＿＿ミルク。(roti dan susu)', ['と', 'to'], 'A と B.'),
      ord('Saya makan bersama keluarga.', ['家族と', 'ごはんを', '食べます'], 'N と + objek + V.')
    ]
  },
  {
    id: 'kara-made', unit: 'u2', title: 'から〜まで (dari ... sampai)', formula: 'A から B まで',
    meaning: 'dari A sampai B',
    explain: 'から menyatakan titik awal, まで titik akhir (waktu atau tempat). Bisa dipakai terpisah.',
    examples: [
      ex('九時から五時まで働きます。', 'くじからごじまではたらきます。', 'Saya bekerja dari jam sembilan sampai jam lima.'),
      ex('東京から大阪まで', 'とうきょうからおおさかまで', 'Dari Tokyo sampai Osaka.'),
      ex('月曜日から金曜日まで', 'げつようびからきんようびまで', 'Dari Senin sampai Jumat.')
    ],
    pitfalls: ['から juga berarti "karena" (lihat pola alasan).', 'まで = sampai; までに = paling lambat.'],
    exercises: [
      mc('「Sampai jam lima」:', '五時まで', ['五時から', '五時で', '五時に'], 'まで = sampai.'),
      fill('Isi', '八時＿＿十二時＿＿。(dari jam 8 sampai jam 12)', ['から', 'まで'], 'から...まで.'),
      ord('Dari Senin sampai Jumat.', ['月曜日から', '金曜日まで'], 'A から B まで.')
    ]
  },

  /* ---------------- Unit 3 ---------------- */
  {
    id: 'aru-iru', unit: 'u3', title: 'あります・います (keberadaan)', formula: 'Tempat に N が あります / います',
    meaning: 'Di tempat ada N',
    explain: 'あります untuk benda mati dan tumbuhan, います untuk makhluk hidup (orang, hewan). Tempat ditandai に, subjek ditandai が.',
    examples: [
      ex('机の上に本があります。', 'つくえのうえにほんがあります。', 'Di atas meja ada buku.'),
      ex('庭に猫がいます。', 'にわにねこがいます。', 'Di taman ada kucing.'),
      ex('部屋にだれもいません。', 'へやにだれもいません。', 'Tidak ada siapa pun di kamar.')
    ],
    pitfalls: ['Orang & hewan → います; benda → あります.', 'Negatif: ありません / いません.'],
    exercises: [
      mc('「Di kamar ada anjing」:', '部屋に犬がいます', ['部屋に犬があります', '部屋で犬がいます', '部屋を犬がいます'], 'Makhluk hidup memakai います.'),
      mc('「Di meja ada buku」:', '机の上に本があります', ['机の上に本がいます', '机の上で本があります', '机の上を本があります'], 'Benda memakai あります.'),
      fill('Isi', '冷蔵庫にりんごが＿＿＿＿。(ada)', ['あります', 'arimasu'], 'Benda mati: あります.')
    ]
  },
  {
    id: 'ichi', unit: 'u3', title: 'Kata lokasi (うえ・した・なか)', formula: 'N1 の 上 / 下 / 中 / 前 / 後ろ / 隣 に N2 が あります',
    meaning: 'di atas / bawah / dalam / depan / belakang / sebelah N1',
    explain: 'Kata lokasi (上, 下, 中, 前, 後ろ, 隣, よこ) bersifat kata benda, jadi disambung dengan の. Pola: 机の上 に 本 が あります.',
    examples: [
      ex('かばんの中に財布があります。', 'かばんのなかにさいふがあります。', 'Di dalam tas ada dompet.'),
      ex('駅の前にコンビニがあります。', 'えきのまえにこんびにがあります。', 'Di depan stasiun ada minimarket.'),
      ex('学校の隣に公園があります。', 'がっこうのとなりにこうえんがあります。', 'Di sebelah sekolah ada taman.')
    ],
    pitfalls: ['Selalu pakai の antara benda dan kata lokasi.', '前 = depan, 後ろ = belakang, 隣 = sebelah (bersebelahan).'],
    exercises: [
      mc('「Di dalam kotak」:', '箱の中', ['箱を中', '箱は中', '箱が中'], 'N の 中.'),
      fill('Isi', 'つくえ＿＿下に猫がいます。', ['の', 'no'], 'N の 下.'),
      ord('Di depan stasiun ada bank.', ['駅の前に', '銀行が', 'あります'], 'N の 前 に ... が あります.')
    ]
  },
  {
    id: 'i-adj', unit: 'u3', title: 'Kata sifat い', formula: 'Adj-い + です / くないです / かったです / くなかったです',
    meaning: 'adalah ... / tidak ... / dulu ... / dulu tidak ...',
    explain: 'Kata sifat い berakhiran い (たかい, おいしい). Negatif: い → くない. Lampau: い → かった. Lampau negatif: くなかった. Tambah です untuk sopan. Pengecualian: いい → よくない / よかった.',
    examples: [
      ex('この本は高いです。', 'このほんはたかいです。', 'Buku ini mahal.'),
      ex('この料理は高くないです。', 'このりょうりはたかくないです。', 'Masakan ini tidak mahal.'),
      ex('きのうは暑かったです。', 'きのうはあつかったです。', 'Kemarin panas.')
    ],
    pitfalls: ['いい (bagus) tidak beraturan: よくない, よかった.', 'きれい dan ゆうめい berakhiran い tapi tergolong な.'],
    exercises: [
      mc('Negatif dari 高い:', '高くない', ['高いじゃない', '高くなる', '高ない'], 'い → くない.'),
      mc('Lampau dari 暑い:', '暑かった', ['暑いだった', '暑くた', '暑いた'], 'い → かった.'),
      fill('Isi', 'この映画は＿＿＿＿です。(bagus, lampau: よかった)', ['よかった', 'yokatta'], 'いい → よかった.')
    ]
  },
  {
    id: 'na-adj', unit: 'u3', title: 'Kata sifat な', formula: 'Adj-な + です / じゃありません / でした',
    meaning: 'adalah ... / tidak ...',
    explain: 'Kata sifat な (しずか, きれい, ゆうめい, すき) bersikap seperti kata benda: tambah です. Sebelum benda: Adj-な + な + N (しずかな町).',
    examples: [
      ex('この町は静かです。', 'このまちはしずかです。', 'Kota ini tenang.'),
      ex('きれいな花', 'きれいなはな', 'Bunga yang indah.'),
      ex('この部屋はきれいじゃありません。', 'このへやはきれいじゃありません。', 'Kamar ini tidak bersih.')
    ],
    pitfalls: ['Sebelum benda, な dipertahankan; kata sifat い langsung.', 'きれい/ゆうめい/きらい tampak seperti い tetapi tetap な.'],
    exercises: [
      mc('「Kota yang tenang」:', '静かな町', ['静かい町', '静かの町', '静か町'], 'Adj-な + な + N.'),
      fill('Isi', 'この部屋はきれい＿＿＿＿＿＿。(tidak bersih)', ['じゃありません', 'ではありません', 'jaarimasen'], 'Negatif な: じゃありません.'),
      ord('Dia orang yang baik.', ['しんせつな', '人です'], 'Adj-な + な + N.')
    ]
  },
  {
    id: 'adj-noun', unit: 'u3', title: 'Kata sifat + benda', formula: 'Adj-い + N / Adj-な + N',
    meaning: 'benda yang ...',
    explain: 'Kata sifat い langsung di depan benda; kata sifat な memakai な. Ini cara membuat frasa seperti "buku mahal" atau "orang baik".',
    examples: [
      ex('おいしいりんご', 'おいしいりんご', 'Apel yang enak.'),
      ex('しずかな部屋', 'しずかなへや', 'Kamar yang tenang.'),
      ex('新しい車を買います。', 'あたらしいくるまをかいます。', 'Saya membeli mobil baru.')
    ],
    pitfalls: ['い-adj: ×たかいな本 → たかい本.', 'な-adj: ×しずか部屋 → しずかな部屋.'],
    exercises: [
      mc('「Buku yang mahal」:', '高い本', ['高いな本', '高い本の', '高い本が'], 'い-adj + N.'),
      mc('「Kamar bersih」:', 'きれいな部屋', ['きれい部屋', 'きれいい部屋', 'きれいの部屋'], 'な-adj + な + N.'),
      ord('Saya punya mobil baru.', ['新しい', '車が', 'あります'], 'Adj + N.')
    ]
  },
  {
    id: 'ga-suki', unit: 'u3', title: 'が (suka, bisa, punya)', formula: 'N が すき / きらい / じょうず / へた / わかります',
    meaning: 'suka / benci / pandai / tidak pandai / mengerti',
    explain: 'Kata sifat dan kata kerja tertentu memakai が (bukan を) untuk objek perasaan atau kemampuan: すき, きらい, じょうず, へた, わかる, ほしい.',
    examples: [
      ex('わたしは猫が好きです。', 'わたしはねこがすきです。', 'Saya suka kucing.'),
      ex('田中さんは歌が上手です。', 'たなかさんはうたがじょうずです。', 'Tanaka pandai menyanyi.'),
      ex('日本語がわかります。', 'にほんごがわかります。', 'Saya mengerti bahasa Jepang.')
    ],
    pitfalls: ['×猫を好きです → 猫が好きです。', 'Subjek (yang merasa) biasa ditandai は.'],
    exercises: [
      mc('「Saya suka kopi」:', 'コーヒーが好きです', ['コーヒーを好きです', 'コーヒーで好きです', 'コーヒーに好きです'], 'すき memakai が.'),
      fill('Isi', 'わたしは日本語＿＿わかります。', ['が', 'ga'], 'わかる memakai が.'),
      ord('Dia pandai menari.', ['かれは', 'ダンスが', '上手です'], 'N が じょうず.')
    ]
  },

  /* ---------------- Unit 4 ---------------- */
  {
    id: 'te-form', unit: 'u4', title: 'Bentuk て (pembentukan)', formula: 'V-ます → V-て',
    meaning: 'bentuk dasar penghubung kata kerja',
    explain: 'Kelompok 1 (godan): う・つ・る→って; む・ぶ・ぬ→んで; く→いて (行く→行って); ぐ→いで; す→して. Kelompok 2 (ichidan): 〜る→〜て. Tidak beraturan: する→して, 来る→来て.',
    examples: [
      ex('書く → 書いて', 'かく → かいて', 'menulis → tulis'),
      ex('食べる → 食べて', 'たべる → たべて', 'makan → makan'),
      ex('飲む → 飲んで', 'のむ → のんで', 'minum → minum')
    ],
    pitfalls: ['行く → 行って (pengecualian, bukan 行いて).', 'Ingat: く→いて, ぐ→いで, す→して.'],
    exercises: [
      mc('Bentuk て dari 飲む:', '飲んで', ['飲みて', '飲って', '飲いて'], 'む → んで.'),
      mc('Bentuk て dari 食べる:', '食べて', ['食べって', '食べんで', '食べいて'], 'Ichidan: る → て.'),
      mc('Bentuk て dari 行く:', '行って', ['行いて', '行きて', '行んで'], '行く adalah pengecualian: 行って.')
    ]
  },
  {
    id: 'te-kudasai', unit: 'u4', title: '〜てください (permintaan)', formula: 'V-て + ください',
    meaning: 'Tolong lakukan ...',
    explain: 'Bentuk permintaan sopan. Tambah ちょっと / すみません untuk lebih halus. Gunakan ない + でください untuk "tolong jangan".',
    examples: [
      ex('ここに名前を書いてください。', 'ここになまえをかいてください。', 'Tolong tuliskan nama di sini.'),
      ex('ゆっくり話してください。', 'ゆっくりはなしてください。', 'Tolong bicara pelan-pelan.'),
      ex('もう一度言ってください。', 'もういちどいってください。', 'Tolong katakan sekali lagi.')
    ],
    pitfalls: ['Hindari memakai ke atasan tanpa melembutkan (すみませんが...).', 'ください tanpa て berarti "tolong beri" (みずをください).'],
    exercises: [
      mc('「Tolong duduk」:', '座ってください', ['座りてください', '座るください', '座ますください'], 'V-て + ください.'),
      fill('Isi', 'ここで待っ＿＿ください。', ['て', 'te'], 'V-て ください.'),
      ord('Tolong buka pintu.', ['ドアを', '開けて', 'ください'], 'N を V-て ください.')
    ]
  },
  {
    id: 'te-imasu', unit: 'u4', title: '〜ています', formula: 'V-て + います',
    meaning: 'sedang melakukan / keadaan berlanjut',
    explain: 'Menyatakan aksi yang sedang berlangsung (勉強しています) atau keadaan hasil perubahan (結婚しています, 住んでいます).',
    examples: [
      ex('いま、勉強しています。', 'いま、べんきょうしています。', 'Sekarang saya sedang belajar.'),
      ex('東京に住んでいます。', 'とうきょうにすんでいます。', 'Saya tinggal di Tokyo.'),
      ex('田中さんは結婚しています。', 'たなかさんはけっこんしています。', 'Tanaka sudah menikah.')
    ],
    pitfalls: ['Untuk kata kerja perubahan (結婚する, 住む) artinya keadaan, bukan sedang proses.', 'Bentuk sopan: います; kasual: いる.'],
    exercises: [
      mc('「Sedang makan」:', '食べています', ['食べます', '食べました', '食べてあります'], 'V-て + います.'),
      fill('Isi', '大阪に住ん＿＿＿＿。(tinggal di Osaka)', ['でいます', 'deimasu'], '住む → 住んでいます.'),
      ord('Dia sedang menonton TV.', ['かれは', 'テレビを', '見ています'], 'Aksi berlangsung.')
    ]
  },
  {
    id: 'te-mo-ii', unit: 'u4', title: '〜てもいいです / 〜てはいけません', formula: 'V-て もいいです / V-て はいけません',
    meaning: 'boleh ... / tidak boleh ...',
    explain: 'V-て + もいいです = boleh melakukan. V-て + はいけません = dilarang. Bertanya izin: V-て + もいいですか.',
    examples: [
      ex('ここで写真を撮ってもいいですか。', 'ここでしゃしんをとってもいいですか。', 'Bolehkah saya mengambil foto di sini?'),
      ex('ここでたばこを吸ってはいけません。', 'ここでたばこをすってはいけません。', 'Dilarang merokok di sini.'),
      ex('はい、いいですよ。', 'はい、いいですよ。', 'Ya, boleh.')
    ],
    pitfalls: ['Jawaban sopan menolak: すみません、ちょっと...', 'はいけません adalah larangan keras.'],
    exercises: [
      mc('「Boleh masuk?」:', '入ってもいいですか', ['入りてもいいですか', '入るもいいですか', '入ませんか'], 'V-て もいいですか.'),
      mc('「Dilarang parkir」:', '止めてはいけません', ['止めてもいいです', '止めましょう', '止めたいです'], 'V-て はいけません.'),
      fill('Isi', 'ここで食べ＿＿もいいですか。', ['て', 'te'], 'V-て もいい.')
    ]
  },

  /* ---------------- Unit 5 ---------------- */
  {
    id: 'tai', unit: 'u5', title: '〜たいです (ingin)', formula: 'V-ます(stem) + たいです',
    meaning: 'ingin melakukan ...',
    explain: 'Ambil stem kata kerja ます (hilangkan ます), tambah たい. たい berperilaku seperti kata sifat い: たくない, たかった. Objek boleh を atau が.',
    examples: [
      ex('日本へ行きたいです。', 'にほんへいきたいです。', 'Saya ingin pergi ke Jepang.'),
      ex('水を飲みたいです。', 'みずをのみたいです。', 'Saya ingin minum air.'),
      ex('何も食べたくないです。', 'なにもたべたくないです。', 'Saya tidak ingin makan apa pun.')
    ],
    pitfalls: ['たい dipakai untuk keinginan pembicara; untuk orang ketiga pakai たがっています.', 'Negatif: 〜たくないです.'],
    exercises: [
      mc('「Ingin makan」:', '食べたいです', ['食べますたいです', '食べるたいです', '食べてたいです'], 'stem + たい.'),
      mc('「Tidak ingin pergi」:', '行きたくないです', ['行きたいないです', '行かたいです', '行きないです'], 'たい → たくない.'),
      ord('Saya ingin minum kopi.', ['コーヒーを', '飲みたいです'], 'N を stem+たい.')
    ]
  },
  {
    id: 'mashou', unit: 'u5', title: '〜ましょう・〜ませんか (ajakan)', formula: 'V-ましょう / V-ませんか',
    meaning: 'Mari ... / Maukah ...?',
    explain: 'ましょう = ajakan atau tawaran ("mari..."). ませんか = ajakan yang lebih halus ("maukah kita...?"). Jawab: ええ、いいですね / いいですね、行きましょう.',
    examples: [
      ex('いっしょに食べましょう。', 'いっしょにたべましょう。', 'Mari makan bersama.'),
      ex('明日、映画を見ませんか。', 'あした、えいがをみませんか。', 'Besok maukah menonton film?'),
      ex('ええ、いいですね。', 'ええ、いいですね。', 'Ya, bagus juga.')
    ],
    pitfalls: ['Jangan jawab ませんか dengan "はい、見ません".', 'ましょう juga bisa berarti "mau saya bantu?" (持ちましょうか).'],
    exercises: [
      mc('Ajakan halus:', '映画を見ませんか', ['映画を見ませんでした', '映画を見ません', '映画を見ますか'], 'ませんか = maukah.'),
      fill('Isi', 'いっしょに行き＿＿＿＿。(mari pergi)', ['ましょう', 'mashou'], 'ましょう = mari.'),
      ord('Mari belajar bersama.', ['いっしょに', '勉強', 'しましょう'], 'いっしょに + V-ましょう.')
    ]
  },
  {
    id: 'nai-form', unit: 'u5', title: 'Bentuk ない & 〜ないでください', formula: 'V-ない / V-ないでください',
    meaning: 'tidak melakukan / tolong jangan ...',
    explain: 'Kelompok 1: akhir う→わ + ない, く→か, ぐ→が, す→さ, つ→た, ぬ→な, ぶ→ば, む→ま, る→ら (買う→買わない). Kelompok 2: 〜る→〜ない. する→しない, 来る→来ない. ないでください = tolong jangan.',
    examples: [
      ex('ここに入らないでください。', 'ここにはいらないでください。', 'Tolong jangan masuk di sini.'),
      ex('わたしは肉を食べない。', 'わたしはにくをたべない。', 'Saya tidak makan daging.'),
      ex('明日は学校に行かない。', 'あしたはがっこうにいかない。', 'Besok saya tidak ke sekolah.')
    ],
    pitfalls: ['買う → 買わない (bukan 買あない).', 'ある → ない (bukan あらない).'],
    exercises: [
      mc('Bentuk ない dari 書く:', '書かない', ['書きない', '書くない', '書けない'], 'く → かない.'),
      mc('Bentuk ない dari 食べる:', '食べない', ['食べらない', '食べるない', '食べなく'], 'Ichidan: る → ない.'),
      fill('Isi', 'ここで写真を撮ら＿＿＿＿ください。(jangan memotret)', ['ないで', 'naide'], 'V-ないでください.')
    ]
  },
  {
    id: 'ta-form', unit: 'u5', title: 'Bentuk た (lampau kasual)', formula: 'V-た / V-なかった',
    meaning: 'telah ... / tidak telah ... (kasual)',
    explain: 'Dibentuk seperti bentuk て, ganti て→た / で→だ. Negatif lampau kasual: V-なかった. Dalam percakapan akrab pengganti ました.',
    examples: [
      ex('きのう、映画を見た。', 'きのう、えいがをみた。', 'Kemarin saya menonton film.'),
      ex('昼ごはんを食べなかった。', 'ひるごはんをたべなかった。', 'Saya tidak makan siang.'),
      ex('友だちに会った。', 'ともだちにあった。', 'Saya bertemu teman.')
    ],
    pitfalls: ['Dipakai pada teman/keluarga; ke atasan pakai ました.', 'Bentuk た dari 行く: 行った.'],
    exercises: [
      mc('Bentuk た dari 飲む:', '飲んだ', ['飲った', '飲いた', '飲みた'], 'む → んだ.'),
      mc('Bentuk た dari する:', 'した', ['すった', 'しった', 'するた'], 'する → した.'),
      ord('Kemarin saya makan.', ['きのう', '食べた'], 'V-た = lampau kasual.')
    ]
  },
  {
    id: 'mou-mada', unit: 'u5', title: 'もう・まだ', formula: 'もう V-ました / まだ V-ていません',
    meaning: 'sudah ... / belum ...',
    explain: 'もう + ました = sudah. まだ + ていません = belum. Untuk menanyakan: もう〜ましたか。Jawaban: はい、もう〜ました / いいえ、まだです.',
    examples: [
      ex('もう昼ごはんを食べましたか。', 'もうひるごはんをたべましたか。', 'Sudahkah kamu makan siang?'),
      ex('はい、もう食べました。', 'はい、もうたべました。', 'Ya, sudah makan.'),
      ex('いいえ、まだ食べていません。', 'いいえ、まだたべていません。', 'Belum, saya belum makan.')
    ],
    pitfalls: ['Jawab belum: まだです (bukan まだ食べません).', 'もう dengan ません berarti "tidak lagi".'],
    exercises: [
      mc('Jawaban "belum":', 'まだです', ['もうです', 'いいえません', 'ないです'], 'Belum = まだです.'),
      fill('Isi', '＿＿宿題をしましたか。(sudahkah)', ['もう', 'mou'], 'もう = sudah.'),
      ord('Saya belum makan.', ['まだ', '食べていません'], 'まだ + V-ていません.')
    ]
  },

  /* ---------------- Unit 6 ---------------- */
  {
    id: 'yori', unit: 'u6', title: '〜より / 〜のほうが (perbandingan)', formula: 'A は B より Adj / A の ほうが Adj',
    meaning: 'A lebih ... dari B',
    explain: 'より = daripada. A は B より 〜 : A lebih ... dari B. Pertanyaan pilihan: AとBとどちらが 〜ですか → Aのほうが 〜です.',
    examples: [
      ex('東京は大阪より大きいです。', 'とうきょうはおおさかよりおおきいです。', 'Tokyo lebih besar dari Osaka.'),
      ex('りんごとバナナとどちらが好きですか。', 'りんごとばななとどちらがすきですか。', 'Antara apel dan pisang, mana yang kamu suka?'),
      ex('りんごのほうが好きです。', 'りんごのほうがすきです。', 'Saya lebih suka apel.')
    ],
    pitfalls: ['より menandai pembanding (yang "kurang").', '〜のほうが menandai yang dipilih.'],
    exercises: [
      mc('「A lebih besar dari B」:', 'AはBより大きい', ['AはBが大きい', 'AがBよりは大きい', 'Bより大きいA'], 'A は B より Adj.'),
      fill('Isi', '夏は冬＿＿暑いです。', ['より', 'yori'], 'より = daripada.'),
      ord('Saya lebih suka kopi.', ['コーヒーの', 'ほうが', '好きです'], 'N のほうが Adj.')
    ]
  },
  {
    id: 'ichiban', unit: 'u6', title: '一番 (paling)', formula: 'N の 中で 何/だれ が 一番 Adj',
    meaning: 'yang paling ...',
    explain: '一番 (いちばん) = paling. Pola: N の中で (di antara) 〜が一番 Adj. Contoh: 果物の中でりんごが一番好きです.',
    examples: [
      ex('果物の中でりんごが一番好きです。', 'くだもののなかでりんごがいちばんすきです。', 'Di antara buah, saya paling suka apel.'),
      ex('クラスで田中さんが一番背が高いです。', 'くらすでたなかさんがいちばんせがたかいです。', 'Di kelas, Tanaka yang paling tinggi.'),
      ex('一番好きな色は何ですか。', 'いちばんすきないろはなんですか。', 'Warna apa yang paling kamu suka?')
    ],
    pitfalls: ['N の中で = "di antara N".', '一番 sering ditulis いちばん.'],
    exercises: [
      mc('「Paling murah」:', '一番安い', ['一番安いな', '安い一番', '一番安くない'], '一番 + Adj.'),
      fill('Isi', 'スポーツの中で何が＿＿＿＿好きですか。(paling)', ['いちばん', '一番', 'ichiban'], '一番 = paling.'),
      ord('Siapa yang paling tinggi?', ['だれが', '一番', '背が高いですか'], 'だれが 一番 Adj か.')
    ]
  },
  {
    id: 'kara-reason', unit: 'u6', title: '〜から (karena)', formula: 'Kalimat1 から、Kalimat2',
    meaning: 'karena ..., maka ...',
    explain: 'から menyatakan alasan. Alasan diletakkan di depan から, hasil di belakang. Untuk menjawab どうして: 〜からです.',
    examples: [
      ex('忙しいから、行きません。', 'いそがしいから、いきません。', 'Karena sibuk, saya tidak pergi.'),
      ex('どうして休みましたか。', 'どうしてやすみましたか。', 'Mengapa kamu libur?'),
      ex('病気だったからです。', 'びょうきだったからです。', 'Karena sakit.')
    ],
    pitfalls: ['Jangan campur dengan から (dari).', 'から bisa berada di akhir (alasan sebagai jawaban).'],
    exercises: [
      mc('「Karena hujan, saya tidak pergi」:', '雨だから、行きません', ['雨でから、行きません', '雨だけど、行きません', '雨のから、行きません'], 'Alasan + から.'),
      fill('Isi', 'どうして来ませんでしたか。— 忙しかった＿＿です。', ['から', 'kara'], 'Alasan: 〜からです.'),
      ord('Karena capek, saya tidur.', ['疲れたから', '寝ます'], 'Alasan から hasil.')
    ]
  },
  {
    id: 'ga-kedo', unit: 'u6', title: 'が・けど (tetapi)', formula: 'Kalimat1 が/けど、Kalimat2',
    meaning: '..., tetapi ...',
    explain: 'が (di akhir klausa) dan けど (kasual) menghubungkan dua klausa yang berlawanan atau sekadar pengantar. Sopan: が; akrab: けど.',
    examples: [
      ex('高いですが、おいしいです。', 'たかいですが、おいしいです。', 'Mahal, tetapi enak.'),
      ex('行きたいけど、時間がない。', 'いきたいけど、じかんがない。', 'Ingin pergi, tapi tidak ada waktu.'),
      ex('すみませんが、トイレはどこですか。', 'すみませんが、といれはどこですか。', 'Permisi, toilet di mana?')
    ],
    pitfalls: ['が konjungsi berbeda dari が partikel subjek.', 'しかし dipakai di awal kalimat baru.'],
    exercises: [
      mc('「Murah tetapi enak」:', '安いですが、おいしいです', ['安いですから、おいしいです', '安いです、おいしくない', '安いのが、おいしいです'], 'が = tetapi.'),
      fill('Isi', '行きたい＿＿、お金がありません。(tapi — kasual)', ['けど', 'kedo'], 'けど = tapi.'),
      ord('Mahal tetapi bagus.', ['高いですが', '、いいです'], 'Klausa + が + klausa.')
    ]
  },
  {
    id: 'josuushi', unit: 'u6', title: 'Angka & penghitung', formula: 'Angka + penghitung (人, 本, 枚, 個, 台, 冊)',
    meaning: 'menghitung benda',
    explain: 'Angka + penghitung tergantung bentuk benda: 人 (orang), 本 (benda panjang), 枚 (tipis/datar), 個 (benda kecil bulat), 台 (mesin), 冊 (buku). Perhatikan perubahan bunyi: 一本 いっぽん, 三本 さんぼん. Orang: ひとり, ふたり, さんにん.',
    examples: [
      ex('りんごを三つください。', 'りんごをみっつください。', 'Tolong beri tiga apel.'),
      ex('学生が五人います。', 'がくせいがごにんいます。', 'Ada lima mahasiswa.'),
      ex('本を二冊買いました。', 'ほんをにさつかいました。', 'Saya membeli dua buku.')
    ],
    pitfalls: ['Satuan umum: ひとつ, ふたつ, みっつ ... とお (1–10).', '1 orang = ひとり, 2 orang = ふたり (bukan いちにん).'],
    exercises: [
      mc('「2 orang」:', 'ふたり', ['にじん', 'ふたつ', 'にこ'], 'Orang: ひとり, ふたり.'),
      mc('「3 buku」:', '三冊', ['三本', '三枚', '三台'], 'Buku: 冊.'),
      fill('Isi', '紙を二＿＿ください。(lembar)', ['枚', 'まい', 'mai'], 'Kertas: 枚.')
    ]
  },
  {
    id: 'jikan', unit: 'u6', title: 'Waktu & tanggal', formula: '〜時 〜分 / 月 日 曜日',
    meaning: 'jam, menit, tanggal, hari',
    explain: 'Jam: 〜時 (じ), menit: 〜分 (ふん/ぷん). 4 jam = よじ, 7 jam = しちじ, 9 jam = くじ. Hari: にちようび (Minggu) ... Tanggal: ついたち (1), ふつか (2), ... Kata keterangan waktu spesifik memakai に, relatif (きょう, あした) tanpa に.',
    examples: [
      ex('いま三時十五分です。', 'いまさんじじゅうごふんです。', 'Sekarang pukul 3.15.'),
      ex('誕生日は五月十日です。', 'たんじょうびはごがつとおかです。', 'Ulang tahun saya tanggal 10 Mei.'),
      ex('日曜日に買い物に行きます。', 'にちようびにかいものにいきます。', 'Hari Minggu saya berbelanja.')
    ],
    pitfalls: ['4 = よ (よじ), 7 = しち (しちじ), 9 = く (くじ).', 'Tanggal 1–10 punya bacaan khusus.'],
    exercises: [
      mc('Bacaan 4 jam:', 'よじ', ['よんじ', 'しじ', 'よじゅ'], '4 jam = よじ.'),
      mc('Bacaan 10 Mei:', 'ごがつとおか', ['ごがつじゅうにち', 'ごつとおか', 'ごがつじゅうか'], 'Tanggal 10 = とおか.'),
      fill('Isi', '＿＿＿＿＿＿に起きます。(jam 6)', ['ろくじ', '六時', 'rokuji'], '六時 = ろくじ.')
    ]
  }
];

/* Susun lookup cepat. */
const GRAMMAR_BY_ID = Object.fromEntries(GRAMMAR.map((g) => [g.id, g]));
