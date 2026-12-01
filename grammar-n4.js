/* =========================================================
   Tata bahasa N4. Memakai helper mc/fill/ord/ex dari grammar-n5.js.
   ========================================================= */
'use strict';

GRAMMAR_UNITS.push(
  { id: 'n4u1', level: 'n4', title: 'N4 · Unit 1 · Bentuk biasa & opini', desc: 'Bentuk kamus/biasa, と思う, kutipan, んです, かもしれない.' },
  { id: 'n4u2', level: 'n4', title: 'N4 · Unit 2 · Kemampuan & pengalaman', desc: 'Bentuk potensial, たことがある, たり, ながら, つもり.' },
  { id: 'n4u3', level: 'n4', title: 'N4 · Unit 3 · Syarat, sebab & kontras', desc: 'とき, たら, ば, と, ても, ので, のに.' },
  { id: 'n4u4', level: 'n4', title: 'N4 · Unit 4 · Saran & kewajiban', desc: 'なければ, たほうがいい, すぎる, やすい, ようになる.' },
  { id: 'n4u5', level: 'n4', title: 'N4 · Unit 5 · Bentuk kata kerja lanjutan', desc: 'Volisional, ておく, てしまう, てみる, pasif, kausatif.' },
  { id: 'n4u6', level: 'n4', title: 'N4 · Unit 6 · Dugaan, memberi-menerima & keigo', desc: 'そう, はず, あげる/くれる/もらう, keigo dasar.' }
);

GRAMMAR.push(
  /* ---------------- N4 Unit 1 ---------------- */
  {
    id: 'futsuukei', unit: 'n4u1', title: 'Bentuk biasa (futsūkei)', formula: 'V-る / V-ない / V-た / V-なかった ; Adj ; N-だ',
    meaning: 'bentuk kasual, dasar banyak pola N4',
    explain: 'Bentuk biasa dipakai dengan teman/keluarga dan menjadi fondasi pola seperti と思う, んです, ので, から, かもしれない. Kata kerja: 食べる/食べない/食べた/食べなかった. Kata sifat い: 高い/高くない/高かった/高くなかった. Kata sifat な dan benda: 静かだ/静かじゃない/静かだった/静かじゃなかった.',
    examples: [
      ex('明日は雨が降ると思います。', 'あしたはあめがふるとおもいます。', 'Saya kira besok akan hujan.'),
      ex('この店は安くない。', 'このみせはやすくない。', 'Toko ini tidak murah.'),
      ex('きのうは日曜日だった。', 'きのうはにちようびだった。', 'Kemarin hari Minggu.')
    ],
    pitfalls: ['Di depan と思う, ので, から (bentuk biasa), な-adjective/benda memakai だ (kecuali sebelum ので/のに → な).', 'Jangan campur sopan dan biasa dalam satu kalimat lebih dari perlu.'],
    exercises: [
      mc('Bentuk biasa negatif dari 食べます:', '食べない', ['食べません', '食べなかった', '食べた'], 'ます-negatif → ない.'),
      mc('Bentuk biasa lampau dari 静かです:', '静かだった', ['静かでした', '静かかった', '静かなった'], 'な-adj / N: だ → だった.'),
      mc('Bentuk biasa negatif lampau dari 高いです:', '高くなかった', ['高かったない', '高いじゃなかった', '高くなかったです'], 'い-adj: くなかった.')
    ]
  },
  {
    id: 'to-omou', unit: 'n4u1', title: '〜と思います', formula: 'Bentuk biasa + と思います',
    meaning: 'Saya pikir / saya kira ...',
    explain: 'Menyampaikan pendapat atau dugaan dengan lembut. Klausa di depan と memakai bentuk biasa. Bentuk negatif untuk pendapat lembut: 〜ないと思います (bukan 〜と思いません dalam kebanyakan kasus).',
    examples: [
      ex('田中さんは来ると思います。', 'たなかさんはくるとおもいます。', 'Saya kira Tanaka akan datang.'),
      ex('この映画はおもしろいと思います。', 'このえいがはおもしろいとおもいます。', 'Saya pikir film ini menarik.'),
      ex('あの人は先生だと思います。', 'あのひとはせんせいだとおもいます。', 'Saya kira orang itu guru.')
    ],
    pitfalls: ['N dan な-adj butuh だ sebelum と: 先生だと思います.', 'Dugaan "tidak datang" → 来ないと思います.'],
    exercises: [
      mc('「Saya kira besok hujan」:', '明日は雨が降ると思います', ['明日は雨が降りますと思います', '明日は雨が降るを思います', '明日は雨が降ると思いません'], 'Bentuk biasa + と思います.'),
      fill('Isi', 'あの人は学生＿＿思います。(mahasiswa)', ['だと', 'dato'], 'Benda butuh だ sebelum と.'),
      ord('Saya pikir ini mahal.', ['これは', '高いと', '思います'], 'Adj biasa + と思います.')
    ]
  },
  {
    id: 'to-iimashita', unit: 'n4u1', title: '〜と言いました (kutipan)', formula: 'Bentuk biasa + と言いました / と言っていました',
    meaning: '(Dia) berkata bahwa ...',
    explain: 'Kutipan tidak langsung: isi ucapan dalam bentuk biasa lalu と言う. Untuk kutipan langsung gunakan 「 」 + と言いました. Menyampaikan kata orang lain: 〜と言っていました.',
    examples: [
      ex('田中さんは明日休むと言いました。', 'たなかさんはあしたやすむといいました。', 'Tanaka bilang besok libur.'),
      ex('先生は「宿題を出してください」と言いました。', 'せんせいは「しゅくだいをだしてください」といいました。', 'Guru bilang, "Tolong kumpulkan PR."'),
      ex('母は元気だと言っていました。', 'はははげんきだといっていました。', 'Ibu bilang beliau sehat.')
    ],
    pitfalls: ['Subjek ucapan ditandai は; pendengar ditandai に.', 'と tidak boleh dihilangkan.'],
    exercises: [
      mc('「Dia bilang akan datang」:', '来ると言いました', ['来ますを言いました', '来るに言いました', '来るで言いました'], 'Bentuk biasa + と言う.'),
      fill('Isi', 'かれは行かない＿＿言いました。', ['と', 'to'], 'Kutipan memakai と.'),
      ord('Guru bilang besok ada ujian.', ['先生は', '明日', 'テストがあると', '言いました'], 'Bentuk biasa + と言う.')
    ]
  },
  {
    id: 'n-desu', unit: 'n4u1', title: '〜んです (penjelasan)', formula: 'Bentuk biasa + んです / んですか',
    meaning: 'soalnya ... / ... ya (meminta/memberi penjelasan)',
    explain: 'んです menambah nuansa "alasan/penjelasan". Dipakai saat menanyakan sebab (どうしたんですか) atau menjelaskan keadaan (頭が痛いんです). な-adj/N + な + んです.',
    examples: [
      ex('どうしたんですか。', 'どうしたんですか。', 'Ada apa?'),
      ex('頭が痛いんです。', 'あたまがいたいんです。', 'Kepala saya sakit, soalnya.'),
      ex('明日は休みなんです。', 'あしたはやすみなんです。', 'Besok libur, soalnya.')
    ],
    pitfalls: ['Benda/な-adj → なんです (bukan だんです).', 'Jangan dipakai untuk pernyataan netral yang tidak butuh alasan.'],
    exercises: [
      mc('Menjelaskan "karena saya sakit":', '病気なんです', ['病気だんです', '病気のなんです', '病気ですんです'], 'N + なんです.'),
      fill('Isi', 'どうして来ない＿＿ですか。', ['ん', 'n'], 'んですか meminta alasan.'),
      ord('Soalnya saya sibuk.', ['忙しい', 'んです'], 'Adj + んです.')
    ]
  },
  {
    id: 'deshou', unit: 'n4u1', title: '〜でしょう・〜かもしれません', formula: 'Bentuk biasa + でしょう / かもしれません',
    meaning: 'mungkin / barangkali / ya kan?',
    explain: 'でしょう (↘) = dugaan cukup yakin; でしょう (↗) = konfirmasi "ya kan?". かもしれません = mungkin saja (kemungkinan lebih kecil). N/な-adj tanpa だ: 雨かもしれません.',
    examples: [
      ex('明日は雨でしょう。', 'あしたはあめでしょう。', 'Besok kemungkinan hujan.'),
      ex('彼は来ないかもしれません。', 'かれはこないかもしれません。', 'Dia mungkin tidak datang.'),
      ex('これは日本のお菓子でしょう？', 'これはにほんのおかしでしょう？', 'Ini kue Jepang, kan?')
    ],
    pitfalls: ['N/な-adj + かもしれません tanpa だ.', 'でしょう lebih tinggi keyakinannya daripada かもしれません.'],
    exercises: [
      mc('「Mungkin sakit」:', '病気かもしれません', ['病気だかもしれません', '病気のかもしれません', '病気でかもしれません'], 'N + かもしれません.'),
      fill('Isi', '明日は雨＿＿＿。(kemungkinan hujan)', ['でしょう', 'deshou'], 'Dugaan: でしょう.'),
      ord('Mungkin dia tidak tahu.', ['かれは', '知らない', 'かもしれません'], 'Bentuk biasa + かもしれません.')
    ]
  },
  {
    id: 'shika-nai', unit: 'n4u1', title: '〜しか〜ない / 〜だけ', formula: 'N しか V-ない / N だけ V',
    meaning: 'hanya ... (tidak ada selain) / hanya ...',
    explain: 'しか selalu berpasangan dengan bentuk negatif dan menekankan "hanya sedikit". だけ netral = "hanya".',
    examples: [
      ex('お金が千円しかありません。', 'おかねがせんえんしかありません。', 'Uang saya cuma 1000 yen.'),
      ex('水だけ飲みます。', 'みずだけのみます。', 'Saya hanya minum air.'),
      ex('日本語が少ししか話せません。', 'にほんごがすこししかはなせません。', 'Saya hanya bisa bicara bahasa Jepang sedikit.')
    ],
    pitfalls: ['しか harus diikuti negatif: ×ありますしか.', 'Partikel を/が dihilangkan setelah しか.'],
    exercises: [
      mc('Pilih yang benar:', '一人しか来ませんでした', ['一人しか来ました', '一人だけ来ませんでした', '一人も来ました'], 'しか + negatif.'),
      fill('Isi', '五百円＿＿ありません。', ['しか', 'shika'], 'しか + ありません.'),
      ord('Hanya ada satu.', ['一つしか', 'ありません'], 'N しか + negatif.')
    ]
  },

  /* ---------------- N4 Unit 2 ---------------- */
  {
    id: 'potential', unit: 'n4u2', title: 'Bentuk potensial', formula: 'V-れる / V-られる / ことができる',
    meaning: 'bisa melakukan ...',
    explain: 'Godan: ubah akhir u → e + る (書く→書ける, 飲む→飲める). Ichidan: る → られる (食べる→食べられる). する → できる, 来る → 来られる. Alternatif formal: V-る + ことができます. Objek bisa memakai が.',
    examples: [
      ex('日本語が話せます。', 'にほんごがはなせます。', 'Saya bisa berbicara bahasa Jepang.'),
      ex('納豆は食べられません。', 'なっとうはたべられません。', 'Saya tidak bisa makan natto.'),
      ex('ここで泳ぐことができます。', 'ここでおよぐことができます。', 'Di sini kita bisa berenang.')
    ],
    pitfalls: ['Objek potensial biasanya が, bukan を.', '見える/聞こえる = otomatis terlihat/terdengar (bukan potensial biasa).'],
    exercises: [
      mc('Potensial dari 飲む:', '飲める', ['飲まれる', '飲みられる', '飲むれる'], 'Godan: む → める.'),
      mc('Potensial dari 食べる:', '食べられる', ['食べれらる', '食べける', '食べるできる'], 'Ichidan: る → られる.'),
      fill('Isi', 'わたしは泳＿＿＿＿＿。(bisa berenang)', ['げます', 'gemasu'], 'およぐ → およげます.')
    ]
  },
  {
    id: 'ta-koto', unit: 'n4u2', title: '〜たことがあります', formula: 'V-た + ことがあります',
    meaning: 'pernah melakukan ...',
    explain: 'Menyatakan pengalaman. Negatif: 〜たことがありません (belum pernah). Bertanya: 〜たことがありますか。',
    examples: [
      ex('日本へ行ったことがあります。', 'にほんへいったことがあります。', 'Saya pernah ke Jepang.'),
      ex('寿司を食べたことがありません。', 'すしをたべたことがありません。', 'Saya belum pernah makan sushi.'),
      ex('富士山に登ったことがありますか。', 'ふじさんにのぼったことがありますか。', 'Pernahkah kamu mendaki Gunung Fuji?')
    ],
    pitfalls: ['Pakai bentuk た, bukan ます.', '〜ことがあります (tanpa た, kata kerja kamus) berarti "kadang-kadang".'],
    exercises: [
      mc('「Pernah naik pesawat」:', '飛行機に乗ったことがあります', ['飛行機に乗ることがあります', '飛行機に乗りますことがあります', '飛行機に乗ったがあります'], 'V-た + ことがある.'),
      fill('Isi', '納豆を食べた＿＿＿＿＿ありません。', ['ことが', 'kotoga'], 'V-た + ことがない.'),
      ord('Saya belum pernah ke Osaka.', ['大阪へ', '行ったことが', 'ありません'], 'V-た ことがありません.')
    ]
  },
  {
    id: 'tari', unit: 'n4u2', title: '〜たり〜たりします', formula: 'V-たり V-たり します',
    meaning: 'melakukan ini dan itu (di antara aktivitas lain)',
    explain: 'Menyebut contoh kegiatan tanpa menyebut semuanya. Bentuk た + り. Berakhir dengan する. Bisa juga: 〜たり〜たりです (kata sifat).',
    examples: [
      ex('日曜日は映画を見たり、買い物をしたりします。', 'にちようびはえいがをみたり、かいものをしたりします。', 'Hari Minggu saya menonton film, berbelanja, dan sebagainya.'),
      ex('天気がいいから、散歩したり本を読んだりしました。', 'てんきがいいから、さんぽしたりほんをよんだりしました。', 'Cuacanya bagus, jadi saya jalan-jalan, membaca buku, dan lain-lain.'),
      ex('寒かったり暑かったりします。', 'さむかったりあつかったりします。', 'Kadang dingin, kadang panas.')
    ],
    pitfalls: ['Kata kerja terakhir selalu する.', 'Tidak dipakai untuk kegiatan berurutan; untuk urutan pakai bentuk て.'],
    exercises: [
      mc('「Kadang makan, kadang tidur」:', '食べたり寝たりします', ['食べて寝たりします', '食べるり寝るりします', '食べたい寝たいです'], 'V-た + り.'),
      fill('Isi', '休みの日は本を読ん＿＿、寝た＿＿します。', ['だり', 'dari'], 'V-たり V-たり.'),
      ord('Kadang jalan-jalan, kadang berbelanja.', ['散歩したり', '買い物したり', 'します'], 'Pola V-たり V-たり する.')
    ]
  },
  {
    id: 'mae-ni', unit: 'n4u2', title: '〜前に・〜あとで', formula: 'V-る + 前に / V-た + あとで',
    meaning: 'sebelum ... / sesudah ...',
    explain: 'まえに: kata kerja kamus (apa pun tensenya kalimat utama). あとで: kata kerja た. Dengan benda: N の まえに / N の あとで.',
    examples: [
      ex('寝る前に歯を磨きます。', 'ねるまえにはをみがきます。', 'Sebelum tidur saya menggosok gigi.'),
      ex('ごはんを食べたあとで、薬を飲みます。', 'ごはんをたべたあとで、くすりをのみます。', 'Setelah makan saya minum obat.'),
      ex('授業の前に宿題をします。', 'じゅぎょうのまえにしゅくだいをします。', 'Sebelum kelas saya mengerjakan PR.')
    ],
    pitfalls: ['まえに selalu kata kerja kamus, tidak pernah た.', 'あとで = bentuk た; あと juga bisa dipakai tanpa で.'],
    exercises: [
      mc('「Setelah makan」:', '食べたあとで', ['食べるあとで', '食べますあとで', '食べてあとで'], 'あとで dengan V-た.'),
      mc('「Sebelum tidur」:', '寝る前に', ['寝た前に', '寝て前に', '寝ます前に'], 'まえに dengan kamus.'),
      ord('Sebelum pulang aku belanja.', ['帰る前に', '買い物を', 'します'], 'V-る まえに.')
    ]
  },
  {
    id: 'nagara', unit: 'n4u2', title: '〜ながら', formula: 'V-ます(stem) + ながら',
    meaning: 'sambil ...',
    explain: 'Dua kegiatan bersamaan oleh orang yang sama. Kegiatan utama ada di klausa akhir, ながら menempel pada kegiatan pendamping.',
    examples: [
      ex('音楽を聞きながら勉強します。', 'おんがくをききながらべんきょうします。', 'Saya belajar sambil mendengarkan musik.'),
      ex('歩きながらスマホを見ない。', 'あるきながらスマホをみない。', 'Jangan melihat HP sambil berjalan.'),
      ex('ご飯を食べながら話しました。', 'ごはんをたべながらはなしました。', 'Kami mengobrol sambil makan.')
    ],
    pitfalls: ['Subjek harus sama.', 'Tidak dipakai untuk kegiatan yang berurutan.'],
    exercises: [
      mc('「Sambil menonton TV」:', 'テレビを見ながら', ['テレビを見ているながら', 'テレビを見るながら', 'テレビを見たながら'], 'stem + ながら.'),
      fill('Isi', 'コーヒーを飲み＿＿＿＿働きます。', ['ながら', 'nagara'], 'stem + ながら.'),
      ord('Saya belajar sambil mendengar musik.', ['音楽を', '聞きながら', '勉強します'], 'Kegiatan utama di akhir.')
    ]
  },
  {
    id: 'tsumori', unit: 'n4u2', title: '〜つもり・〜予定', formula: 'V-る / V-ない + つもりです ; N の 予定です',
    meaning: 'berencana / berniat ...',
    explain: 'つもり menyatakan niat pribadi. 予定 (よてい) menyatakan jadwal yang sudah ditentukan. Negatif niat: V-ない + つもり / V-る + つもりはない.',
    examples: [
      ex('来年、日本へ行くつもりです。', 'らいねん、にほんへいくつもりです。', 'Tahun depan saya berniat pergi ke Jepang.'),
      ex('タバコは吸わないつもりです。', 'たばこはすわないつもりです。', 'Saya berniat tidak merokok.'),
      ex('明日は会議の予定です。', 'あしたはかいぎのよていです。', 'Besok dijadwalkan ada rapat.')
    ],
    pitfalls: ['つもり dipakai untuk niat pembicara; orang ketiga lebih sopan memakai つもりだそうです.', '予定 butuh jadwal nyata.'],
    exercises: [
      mc('「Saya berniat belajar」:', '勉強するつもりです', ['勉強したつもりです', '勉強しますつもりです', '勉強してつもりです'], 'V-る + つもり.'),
      fill('Isi', '来月、引っ越す＿＿＿＿です。(berniat)', ['つもり', 'tsumori'], 'つもり = niat.'),
      ord('Besok ada rencana pergi.', ['明日は', '出かける', '予定です'], 'V-る 予定.')
    ]
  },

  /* ---------------- N4 Unit 3 ---------------- */
  {
    id: 'toki', unit: 'n4u3', title: '〜とき (ketika)', formula: 'Bentuk biasa (modifikasi) + とき',
    meaning: 'ketika ... / saat ...',
    explain: 'とき menghubungkan keadaan dengan waktu. Kata kerja kamus = ketika (belum/ sedang melakukan), V-た = ketika setelah selesai. N の とき, な-adj な とき.',
    examples: [
      ex('日本へ行くとき、パスポートが要ります。', 'にほんへいくとき、ぱすぽーとがいります。', 'Saat pergi ke Jepang, paspor diperlukan.'),
      ex('日本へ行ったとき、寿司を食べました。', 'にほんへいったとき、すしをたべました。', 'Ketika (setelah) ke Jepang, saya makan sushi.'),
      ex('暇なとき、映画を見ます。', 'ひまなとき、えいがをみます。', 'Saat senggang saya menonton film.')
    ],
    pitfalls: ['V-る とき vs V-た とき membedakan tindakan belum/sudah selesai.', 'Benda: N の とき, な-adj: 〜な とき.'],
    exercises: [
      mc('「Ketika senggang」:', '暇なとき', ['暇のとき', '暇だとき', '暇いとき'], 'な-adj + な + とき.'),
      mc('「Ketika saya masih kecil」:', '子どものとき', ['子どもなとき', '子どもでとき', '子どもとき'], 'N + の + とき.'),
      ord('Saat lapar saya makan.', ['お腹が', 'すいたとき', '食べます'], 'Modifikasi + とき.')
    ]
  },
  {
    id: 'tara', unit: 'n4u3', title: '〜たら (jika / setelah)', formula: 'V-た + ら, ...',
    meaning: 'kalau/jika ..., / setelah ...',
    explain: 'Syarat atau kejadian setelah sesuatu. Dibentuk dengan た + ら. Bisa dipakai untuk hasil tak terduga (開けたら、猫がいた = ketika dibuka, ada kucing).',
    examples: [
      ex('雨が降ったら、行きません。', 'あめがふったら、いきません。', 'Kalau hujan, saya tidak pergi.'),
      ex('安かったら、買います。', 'やすかったら、かいます。', 'Kalau murah, saya beli.'),
      ex('家に帰ったら、電話します。', 'いえにかえったら、でんわします。', 'Setelah pulang, saya akan menelepon.')
    ],
    pitfalls: ['Berbeda dari と, klausa akhir boleh berisi permintaan atau niat (たら、電話してください).', 'い-adj: かったら; な-adj/N: だったら.'],
    exercises: [
      mc('「Kalau ada waktu」:', '時間があったら', ['時間があるたら', '時間がありたら', '時間があるば'], 'V-た + ら.'),
      mc('「Kalau murah」:', '安かったら', ['安いたら', '安くたら', '安だったら'], 'い-adj: かったら.'),
      ord('Kalau hujan, saya tinggal di rumah.', ['雨が降ったら', 'うちに', 'います'], 'V-たら...')
    ]
  },
  {
    id: 'ba-form', unit: 'n4u3', title: '〜ば (syarat)', formula: 'V-ば / Adj-ければ / N-なら(ば)',
    meaning: 'kalau ..., (maka pasti)',
    explain: 'Godan: u → e + ば (行く→行けば). Ichidan: る → れば. い-adj: い → ければ. する→すれば, 来る→来れば. Menyatakan syarat yang menghasilkan hasil wajar.',
    examples: [
      ex('急げば、間に合います。', 'いそげば、まにあいます。', 'Kalau bergegas, akan tepat waktu.'),
      ex('安ければ、買います。', 'やすければ、かいます。', 'Kalau murah, saya beli.'),
      ex('勉強すれば、できます。', 'べんきょうすれば、できます。', 'Kalau belajar, pasti bisa.')
    ],
    pitfalls: ['Hasil tidak cocok untuk permintaan/ajakan (gunakan たら).', 'ある → あれば.'],
    exercises: [
      mc('Bentuk ば dari 行く:', '行けば', ['行かば', '行きば', '行ければ'], 'Godan: く → けば.'),
      mc('Bentuk ば dari 高い:', '高ければ', ['高いば', '高くば', '高かったば'], 'い-adj: ければ.'),
      fill('Isi', '時間があ＿＿、行きます。', ['れば', 'reba'], 'ある → あれば.')
    ]
  },
  {
    id: 'to-cond', unit: 'n4u3', title: '〜と (jika/setiap kali)', formula: 'V-る + と、...',
    meaning: 'kalau ..., (pasti) ... / setiap kali ...',
    explain: 'Hasil alami atau kebiasaan tetap: ボタンを押すと、ドアが開きます. Tidak dipakai untuk permintaan/niat di klausa akhir.',
    examples: [
      ex('春になると、花が咲きます。', 'はるになると、はながさきます。', 'Kalau musim semi tiba, bunga mekar.'),
      ex('このボタンを押すと、水が出ます。', 'このぼたんをおすと、みずがでます。', 'Kalau tombol ini ditekan, air keluar.'),
      ex('右へ曲がると、駅があります。', 'みぎへまがると、えきがあります。', 'Kalau belok kanan, ada stasiun.')
    ],
    pitfalls: ['Klausa akhir tidak boleh kemauan, perintah, atau ajakan.', 'と syarat berbeda dengan と (dan, bersama).'],
    exercises: [
      mc('「Kalau musim panas, panas」:', '夏になると暑くなります', ['夏になるたら暑いです', '夏になれば暑かったです', '夏だと暑くなります'], 'Alam: V-る と.'),
      fill('Isi', 'ここを押す＿＿、ドアが開きます。', ['と', 'to'], '〜ると = kalau.'),
      ord('Kalau belok kiri, ada bank.', ['左へ曲がると', '銀行が', 'あります'], 'V-る と, ...')
    ]
  },
  {
    id: 'temo', unit: 'n4u3', title: '〜ても (walaupun)', formula: 'V-て + も / Adj-くても / N-でも',
    meaning: 'meskipun ..., tetap ...',
    explain: 'Bentuk て + も menyatakan "meskipun". い-adj: くても, な-adj/N: でも. Dengan いくら/たとえ untuk penekanan.',
    examples: [
      ex('雨が降っても、行きます。', 'あめがふっても、いきます。', 'Meskipun hujan, saya tetap pergi.'),
      ex('高くても、買いたいです。', 'たかくても、かいたいです。', 'Meskipun mahal, saya mau beli.'),
      ex('日曜日でも、働きます。', 'にちようびでも、はたらきます。', 'Meski hari Minggu, saya tetap bekerja.')
    ],
    pitfalls: ['Berbeda dari てもいい (boleh).', 'なくても = tidak perlu ... juga tidak apa-apa.'],
    exercises: [
      mc('「Meskipun lelah」:', '疲れても', ['疲れたても', '疲れるても', '疲れてから'], 'V-て + も.'),
      mc('「Meskipun murah」:', '安くても', ['安いても', '安ても', '安かっても'], 'い-adj: くても.'),
      fill('Isi', 'いくら食べ＿＿太りません。', ['ても', 'temo'], 'V-て も.')
    ]
  },
  {
    id: 'node', unit: 'n4u3', title: '〜ので (karena)', formula: 'Bentuk biasa + ので',
    meaning: 'karena ..., jadi ...',
    explain: 'ので lebih objektif dan lembut daripada から. N/な-adj + な + ので. Cocok untuk alasan sopan (misal ke atasan). Tidak dipakai untuk saran/perintah di klausa akhir.',
    examples: [
      ex('雨なので、行きません。', 'あめなので、いきません。', 'Karena hujan, saya tidak pergi.'),
      ex('忙しいので、手伝えません。', 'いそがしいので、てつだえません。', 'Karena sibuk, saya tidak bisa membantu.'),
      ex('頭が痛かったので、早く寝ました。', 'あたまがいたかったので、はやくねました。', 'Karena sakit kepala, saya tidur lebih awal.')
    ],
    pitfalls: ['N/な-adj + な + ので.', 'Dengan perintah/ajakan di klausa akhir, pakai から.'],
    exercises: [
      mc('「Karena sibuk」:', '忙しいので', ['忙しいのに', '忙しいが', '忙しくので'], 'Bentuk biasa + ので.'),
      mc('「Karena sunyi (静か)」:', '静かなので', ['静かだので', '静かのので', '静かいので'], 'な-adj + なので.'),
      ord('Karena lapar, saya makan.', ['お腹が', 'すいたので', '食べました'], 'Alasan + ので.')
    ]
  },
  {
    id: 'noni', unit: 'n4u3', title: '〜のに (padahal)', formula: 'Bentuk biasa + のに',
    meaning: 'padahal ..., (tetapi) ...',
    explain: 'Menyatakan hasil yang bertolak belakang dengan harapan, sering berisi kekecewaan. N/な-adj + な + のに.',
    examples: [
      ex('勉強したのに、合格できませんでした。', 'べんきょうしたのに、ごうかくできませんでした。', 'Padahal sudah belajar, saya tidak lulus.'),
      ex('高いのに、おいしくない。', 'たかいのに、おいしくない。', 'Padahal mahal, tidak enak.'),
      ex('日曜日なのに、会社へ行きます。', 'にちようびなのに、かいしゃへいきます。', 'Padahal hari Minggu, saya tetap ke kantor.')
    ],
    pitfalls: ['Tidak dipakai bila klausa akhir adalah kemauan/permintaan.', 'N/な-adj tetap pakai な.'],
    exercises: [
      mc('「Padahal sudah belajar」:', '勉強したのに', ['勉強したので', '勉強しても', '勉強したから'], 'のに = padahal.'),
      fill('Isi', '寒い＿＿＿、上着を着ません。', ['のに', 'noni'], 'のに = padahal.'),
      ord('Padahal hari libur, aku bekerja.', ['休みなのに', '働きます'], 'N なのに.')
    ]
  },

  /* ---------------- N4 Unit 4 ---------------- */
  {
    id: 'nakereba', unit: 'n4u4', title: '〜なければなりません (harus)', formula: 'V-ない + ければなりません / なくてはいけません',
    meaning: 'harus ...',
    explain: 'Kewajiban. Hilangkan い dari ない lalu + ければなりません (formal) atau なくてはいけません. Percakapan: なきゃ / なくちゃ.',
    examples: [
      ex('毎日勉強しなければなりません。', 'まいにちべんきょうしなければなりません。', 'Saya harus belajar setiap hari.'),
      ex('薬を飲まなくてはいけません。', 'くすりをのまなくてはいけません。', 'Saya harus minum obat.'),
      ex('明日までに出さなきゃ。', 'あしたまでにださなきゃ。', 'Harus dikumpulkan sebelum besok (kasual).')
    ],
    pitfalls: ['Percakapan: なきゃ / なくちゃ.', 'Untuk "tidak perlu" pakai なくてもいいです.'],
    exercises: [
      mc('「Harus pergi」:', '行かなければなりません', ['行きなければなりません', '行くなければなりません', '行かなくてもいいです'], 'V-ない → ければなりません.'),
      fill('Isi', '早く寝＿＿＿＿＿＿＿＿。(harus tidur)', ['なければなりません', 'nakerebanarimasen'], 'V-ない + ければなりません.'),
      ord('Besok harus bangun pagi.', ['明日は', '早く', '起きなければなりません'], 'V-ない + ければ.')
    ]
  },
  {
    id: 'nakutemo', unit: 'n4u4', title: '〜なくてもいいです', formula: 'V-ない + くてもいいです',
    meaning: 'tidak perlu ... (tidak melakukan juga boleh)',
    explain: 'Membuang い dari ない lalu + くてもいいです. Lawan dari なければなりません.',
    examples: [
      ex('明日は来なくてもいいです。', 'あしたはこなくてもいいです。', 'Besok tidak perlu datang.'),
      ex('急がなくてもいいです。', 'いそがなくてもいいです。', 'Tidak perlu buru-buru.'),
      ex('全部食べなくてもいいですよ。', 'ぜんぶたべなくてもいいですよ。', 'Tidak perlu dimakan semua.')
    ],
    pitfalls: ['Berbeda dengan てもいい (boleh).', 'Jawaban sopan menyuruh tidak perlu: いいえ、行かなくてもいいです.'],
    exercises: [
      mc('「Tidak perlu membayar」:', '払わなくてもいいです', ['払わなければなりません', '払ってもいいです', '払いません'], 'V-ない + くてもいい.'),
      fill('Isi', 'ここで待た＿＿＿＿＿いいです。', ['なくても', 'nakutemo'], 'V-ない + くても.'),
      ord('Tidak perlu khawatir.', ['心配しなくても', 'いいです'], 'V-なくても いい.')
    ]
  },
  {
    id: 'hou-ga-ii', unit: 'n4u4', title: '〜たほうがいいです', formula: 'V-た + ほうがいいです / V-ない + ほうがいいです',
    meaning: 'sebaiknya ... / sebaiknya jangan ...',
    explain: 'Saran. Positif memakai bentuk た, negatif memakai bentuk ない: 〜ないほうがいい.',
    examples: [
      ex('早く寝たほうがいいです。', 'はやくねたほうがいいです。', 'Sebaiknya tidur lebih awal.'),
      ex('夜はコーヒーを飲まないほうがいいです。', 'よるはこーひーをのまないほうがいいです。', 'Sebaiknya jangan minum kopi di malam hari.'),
      ex('医者に行ったほうがいいですよ。', 'いしゃにいったほうがいいですよ。', 'Sebaiknya pergi ke dokter.')
    ],
    pitfalls: ['Saran positif: た (bukan る).', 'Terdengar kuat jika dipakai ke atasan.'],
    exercises: [
      mc('「Sebaiknya istirahat」:', '休んだほうがいいです', ['休むほうがいいです', '休みほうがいいです', '休んでほうがいいです'], 'V-た + ほうがいい.'),
      mc('「Sebaiknya jangan pergi」:', '行かないほうがいいです', ['行ったほうがないです', '行くほうがいいです', '行かなかったほうがいい'], 'V-ない + ほうがいい.'),
      ord('Sebaiknya minum obat.', ['薬を', '飲んだ', 'ほうがいいです'], 'V-た + ほうがいい.')
    ]
  },
  {
    id: 'sugiru', unit: 'n4u4', title: '〜すぎる (terlalu)', formula: 'V-ます(stem) / Adj(語幹) + すぎる',
    meaning: 'terlalu ...',
    explain: 'V stem + すぎる (食べすぎる), い-adj: い→すぎる (高すぎる), な-adj: 語幹+すぎる (静かすぎる). Konjugasi seperti Ichidan.',
    examples: [
      ex('昨日は食べすぎました。', 'きのうはたべすぎました。', 'Kemarin saya terlalu banyak makan.'),
      ex('この部屋は寒すぎます。', 'このへやはさむすぎます。', 'Kamar ini terlalu dingin.'),
      ex('静かすぎて、眠れません。', 'しずかすぎて、ねむれません。', 'Terlalu sunyi, saya tidak bisa tidur.')
    ],
    pitfalls: ['いい → よすぎる.', 'ない → なさすぎる.'],
    exercises: [
      mc('「Terlalu banyak minum」:', '飲みすぎ', ['飲むすぎ', '飲んですぎ', '飲まないすぎ'], 'stem + すぎる.'),
      fill('Isi', 'この本は高＿＿＿ます。(terlalu mahal)', ['すぎ', 'sugi'], 'い-adj 語幹 + すぎる.'),
      ord('Terlalu panas.', ['暑', 'すぎます'], 'Adj + すぎる.')
    ]
  },
  {
    id: 'yasui', unit: 'n4u4', title: '〜やすい・〜にくい', formula: 'V-ます(stem) + やすい / にくい',
    meaning: 'mudah ... / sulit ...',
    explain: 'Menyatakan mudah atau sulit melakukan sesuatu. Berperilaku seperti い-adj: やすかった, にくくない.',
    examples: [
      ex('このペンは書きやすいです。', 'このぺんはかきやすいです。', 'Pulpen ini enak untuk menulis.'),
      ex('この靴は歩きにくいです。', 'このくつはあるきにくいです。', 'Sepatu ini sulit dipakai berjalan.'),
      ex('この文は読みやすいです。', 'このぶんはよみやすいです。', 'Kalimat ini mudah dibaca.')
    ],
    pitfalls: ['Subjek biasanya benda, bukan orang.', 'やすい ini beda dengan 安い (murah).'],
    exercises: [
      mc('「Mudah dimengerti」:', 'わかりやすい', ['わかるやすい', 'わかっやすい', 'わかりにくい'], 'stem + やすい.'),
      fill('Isi', 'この道は歩き＿＿＿＿です。(sulit)', ['にくい', 'nikui'], 'stem + にくい.'),
      ord('Pena ini mudah dipakai.', ['このペンは', '使い', 'やすいです'], 'stem + やすい.')
    ]
  },
  {
    id: 'you-ni-naru', unit: 'n4u4', title: '〜ようになる・〜ことにする', formula: 'V-る + ようになる / V-る + ことにする / ことになる',
    meaning: 'menjadi bisa ... / memutuskan ... / diputuskan ...',
    explain: 'ようになる: perubahan kemampuan atau kebiasaan. ことにする: keputusan pribadi. ことになる: keputusan di luar kendali (aturan/orang lain).',
    examples: [
      ex('日本語が話せるようになりました。', 'にほんごがはなせるようになりました。', 'Saya menjadi bisa berbicara bahasa Jepang.'),
      ex('毎朝走ることにしました。', 'まいあさはしることにしました。', 'Saya memutuskan lari setiap pagi.'),
      ex('来月、東京へ行くことになりました。', 'らいげつ、とうきょうへいくことになりました。', 'Bulan depan saya akan ke Tokyo (diputuskan begitu).')
    ],
    pitfalls: ['ことにする = keputusan sendiri; ことになる = diputuskan pihak lain.', 'ようになる untuk perubahan bertahap.'],
    exercises: [
      mc('「Memutuskan berhenti merokok」:', 'タバコをやめることにしました', ['タバコをやめることになりました', 'タバコをやめるようになりました', 'タバコをやめたことがあります'], 'Keputusan sendiri: ことにする.'),
      fill('Isi', 'やっと泳げる＿＿＿＿なりました。(menjadi bisa)', ['ように', 'youni'], 'V-る ようになる.'),
      ord('Saya memutuskan belajar tiap hari.', ['毎日', '勉強する', 'ことにしました'], 'V-る ことにする.')
    ]
  },

  /* ---------------- N4 Unit 5 ---------------- */
  {
    id: 'volitional', unit: 'n4u5', title: 'Bentuk volisional (〜よう)', formula: 'V-よう / V-おう ; V-ようと思う',
    meaning: 'mari ... / ayo ... / berniat ...',
    explain: 'Godan: u → o + う (行く→行こう, 飲む→飲もう). Ichidan: る → よう (食べる→食べよう). する→しよう, 来る→来よう. V-ようと思う = "berpikir untuk ...".',
    examples: [
      ex('いっしょに行こう。', 'いっしょにいこう。', 'Ayo pergi bersama.'),
      ex('来年、日本語を勉強しようと思っています。', 'らいねん、にほんごをべんきょうしようとおもっています。', 'Tahun depan saya berpikir untuk belajar bahasa Jepang.'),
      ex('今日は早く帰ろう。', 'きょうははやくかえろう。', 'Hari ini ayo pulang cepat.')
    ],
    pitfalls: ['Bentuk sopan ajakan tetap ましょう.', '〜ようと思う menunjukkan rencana belum mantap.'],
    exercises: [
      mc('Volisional dari 食べる:', '食べよう', ['食べおう', '食べろう', '食べるよう'], 'Ichidan: る → よう.'),
      mc('Volisional dari 行く:', '行こう', ['行くよう', '行きよう', '行けよう'], 'Godan: く → こう.'),
      fill('Isi', '日本へ行こ＿＿思っています。', ['うと', 'uto'], 'V-よう + と思う.')
    ]
  },
  {
    id: 'te-oku', unit: 'n4u5', title: '〜ておく', formula: 'V-て + おく',
    meaning: 'melakukan ... (untuk persiapan / dibiarkan)',
    explain: 'Melakukan sesuatu sebelumnya sebagai persiapan, atau membiarkan keadaan. Percakapan: 〜とく. Contoh: 予約しておきます.',
    examples: [
      ex('旅行の前に、ホテルを予約しておきます。', 'りょこうのまえに、ほてるをよやくしておきます。', 'Sebelum bepergian, saya memesan hotel dulu.'),
      ex('窓を開けておいてください。', 'まどをあけておいてください。', 'Tolong biarkan jendela terbuka.'),
      ex('先に宿題をやっておきました。', 'さきにしゅくだいをやっておきました。', 'Saya sudah mengerjakan PR duluan.')
    ],
    pitfalls: ['Menekankan "untuk jaga-jaga/persiapan".', 'Bentuk kasual: 〜とく.'],
    exercises: [
      mc('「Mencatat dulu」:', '書いておきます', ['書いてあります', '書いています', '書いてしまいます'], 'ておく = persiapan.'),
      fill('Isi', 'ご飯を作っ＿＿＿＿ください。(buat dulu)', ['ておいて', 'teoite'], 'V-て + おいて ください.'),
      ord('Saya memesan tempat duluan.', ['先に', '予約して', 'おきました'], 'V-て おく.')
    ]
  },
  {
    id: 'te-shimau', unit: 'n4u5', title: '〜てしまう', formula: 'V-て + しまう',
    meaning: 'sudah selesai ... / telanjur ... (menyesal)',
    explain: 'Menyatakan sesuatu selesai total, atau terjadi tanpa disengaja dengan nuansa penyesalan. Percakapan: 〜ちゃう / 〜じゃう.',
    examples: [
      ex('宿題を全部やってしまいました。', 'しゅくだいをぜんぶやってしまいました。', 'PR sudah saya selesaikan semuanya.'),
      ex('財布を忘れてしまいました。', 'さいふをわすれてしまいました。', 'Aduh, dompet saya ketinggalan.'),
      ex('食べすぎちゃった。', 'たべすぎちゃった。', 'Aduh, kebanyakan makan (kasual).')
    ],
    pitfalls: ['Selesai (positif) atau menyesal (negatif) tergantung konteks.', 'Percakapan: てしまう → ちゃう, でしまう → じゃう.'],
    exercises: [
      mc('「Lupa (menyesal)」:', '忘れてしまいました', ['忘れておきました', '忘れてみました', '忘れてあります'], 'てしまう = telanjur.'),
      fill('Isi', '全部食べ＿＿＿＿＿ました。', ['てしまい', 'teshimai'], 'V-て しまいました.'),
      ord('Saya memecahkan gelas.', ['コップを', '割って', 'しまいました'], 'V-て しまう.')
    ]
  },
  {
    id: 'te-miru', unit: 'n4u5', title: '〜てみる', formula: 'V-て + みる',
    meaning: 'mencoba melakukan ...',
    explain: 'Mencoba sesuatu untuk melihat hasilnya. Sopan: 〜てみます; permintaan: 〜てみてください.',
    examples: [
      ex('この料理を食べてみます。', 'このりょうりをたべてみます。', 'Saya akan mencoba makan masakan ini.'),
      ex('着てみてもいいですか。', 'きてみてもいいですか。', 'Bolehkah saya mencobanya (dipakai)?'),
      ex('日本語で話してみてください。', 'にほんごではなしてみてください。', 'Silakan coba bicara dalam bahasa Jepang.')
    ],
    pitfalls: ['Berbeda dari 試す (menguji), ini lebih ringan.', 'Dipakai untuk benda yang bisa dicoba.'],
    exercises: [
      mc('「Mencoba memakai」:', '着てみる', ['着ておく', '着てしまう', '着てくる'], 'V-て みる.'),
      fill('Isi', 'もう一度やっ＿＿みます。', ['て', 'te'], 'V-て みます.'),
      ord('Coba makan sushi ini.', ['この寿司を', '食べて', 'みてください'], 'V-て みてください.')
    ]
  },
  {
    id: 'passive', unit: 'n4u5', title: 'Bentuk pasif (〜られる)', formula: 'V-れる / V-られる',
    meaning: 'dikenai / di- (pasif)',
    explain: 'Godan: u → a + れる (書く→書かれる). Ichidan: る → られる. する→される, 来る→来られる. Pelaku ditandai に, penderita jadi subjek. Juga untuk "kerugian" (雨に降られた).',
    examples: [
      ex('先生にほめられました。', 'せんせいにほめられました。', 'Saya dipuji oleh guru.'),
      ex('この本は多くの人に読まれています。', 'このほんはおおくのひとによまれています。', 'Buku ini dibaca banyak orang.'),
      ex('電車で足を踏まれた。', 'でんしゃであしをふまれた。', 'Kaki saya terinjak di kereta.')
    ],
    pitfalls: ['Pelaku ditandai に (atau によって).', 'Bentuk potensial ichidan mirip pasif (食べられる).'],
    exercises: [
      mc('Pasif dari 言う:', '言われる', ['言える', '言わせる', '言られる'], 'Godan: う → われる.'),
      mc('Pasif dari 食べる:', '食べられる', ['食べれる', '食べさせる', '食べらる'], 'Ichidan: る → られる.'),
      ord('Saya dimarahi guru.', ['先生に', '叱られました'], 'Pelaku + に + pasif.')
    ]
  },
  {
    id: 'causative', unit: 'n4u5', title: 'Bentuk kausatif (〜させる)', formula: 'V-せる / V-させる',
    meaning: 'menyuruh / membiarkan ...',
    explain: 'Godan: u → a + せる (書く→書かせる). Ichidan: る → させる. する→させる, 来る→来させる. Orang yang disuruh ditandai に (kata kerja intransitif: を).',
    examples: [
      ex('母は子どもに野菜を食べさせます。', 'はははこどもにやさいをたべさせます。', 'Ibu menyuruh anaknya makan sayur.'),
      ex('先生は学生を立たせました。', 'せんせいはがくせいをたたせました。', 'Guru menyuruh murid berdiri.'),
      ex('部長は私に残業をさせました。', 'ぶちょうはわたしにざんぎょうをさせました。', 'Kepala bagian menyuruh saya lembur.')
    ],
    pitfalls: ['Kata kerja transitif: に orang + を benda; intransitif: を orang.', 'Kausatif-pasif (させられる) = terpaksa melakukan.'],
    exercises: [
      mc('Kausatif dari 食べる:', '食べさせる', ['食べられる', '食べせる', '食べてる'], 'Ichidan: る → させる.'),
      mc('Kausatif dari 行く:', '行かせる', ['行けせる', '行きせる', '行かされる'], 'Godan: く → かせる.'),
      ord('Ibu menyuruh saya belajar.', ['母は', '私に', '勉強させました'], 'Subjek + に + kausatif.')
    ]
  },

  /* ---------------- N4 Unit 6 ---------------- */
  {
    id: 'sou-appearance', unit: 'n4u6', title: '〜そうです (kelihatannya)', formula: 'V-stem / Adj語幹 + そうです',
    meaning: 'kelihatannya ... / sepertinya akan ...',
    explain: 'Dugaan dari penampilan. V stem + そう (降りそう = akan turun hujan), い-adj: い → そう (おいしそう), な-adj: 語幹+そう. いい → よさそう, ない → なさそう.',
    examples: [
      ex('雨が降りそうです。', 'あめがふりそうです。', 'Sepertinya akan hujan.'),
      ex('このケーキはおいしそうです。', 'このけーきはおいしそうです。', 'Kue ini kelihatannya enak.'),
      ex('彼は元気そうです。', 'かれはげんきそうです。', 'Dia kelihatan sehat.')
    ],
    pitfalls: ['Bukan dari kabar orang lain (itu 〜そうです yang pakai bentuk biasa).', 'いい → よさそう, ない → なさそう.'],
    exercises: [
      mc('「Kelihatannya lezat」:', 'おいしそう', ['おいしいそう', 'おいしくそう', 'おいしいだそう'], 'い-adj: い → そう.'),
      mc('「Sepertinya akan jatuh」:', '落ちそうです', ['落ちるそうです', '落ちたそうです', '落ちますそうです'], 'V-stem + そう.'),
      fill('Isi', '彼は忙し＿＿＿です。(kelihatan sibuk)', ['そう', 'sou'], 'い-adj 語幹 + そう.')
    ]
  },
  {
    id: 'sou-hearsay', unit: 'n4u6', title: '〜そうです (katanya)', formula: 'Bentuk biasa + そうです',
    meaning: 'katanya ... / konon ...',
    explain: 'Menyampaikan kabar yang didengar dari orang lain/koran. Bentuk biasa + そうです. Berbeda dari そう kelihatannya karena memakai bentuk biasa utuh.',
    examples: [
      ex('天気予報によると、明日は雨だそうです。', 'てんきよほうによると、あしたはあめだそうです。', 'Menurut ramalan cuaca, besok katanya hujan.'),
      ex('田中さんは来ないそうです。', 'たなかさんはこないそうです。', 'Katanya Tanaka tidak datang.'),
      ex('あの店は安いそうです。', 'あのみせはやすいそうです。', 'Katanya toko itu murah.')
    ],
    pitfalls: ['Gunakan だ untuk N/な-adj: 雨だそうです.', '〜によると sering menyertai sumber.'],
    exercises: [
      mc('「Katanya enak」:', 'おいしいそうです', ['おいしそうです', 'おいしくそうです', 'おいしいなそうです'], 'Bentuk biasa + そうです.'),
      fill('Isi', 'ニュースに＿＿＿＿、事故があったそうです。(menurut)', ['よると', 'yoruto'], 'Sumber: によると.'),
      ord('Katanya dia akan datang.', ['彼は', '来る', 'そうです'], 'Bentuk biasa + そうです.')
    ]
  },
  {
    id: 'hazu', unit: 'n4u6', title: '〜はずです', formula: 'Bentuk biasa + はずです',
    meaning: 'seharusnya ... / pasti ...',
    explain: 'Dugaan kuat berdasarkan alasan logis. N + の + はず, な-adj + な + はず. Negatif: 〜はずがない (tidak mungkin).',
    examples: [
      ex('彼はもう着いているはずです。', 'かれはもうついているはずです。', 'Seharusnya dia sudah tiba.'),
      ex('これは彼の本のはずです。', 'これはかれのほんのはずです。', 'Ini seharusnya bukunya dia.'),
      ex('そんなはずはありません。', 'そんなはずはありません。', 'Tidak mungkin begitu.')
    ],
    pitfalls: ['はず untuk dugaan logis, 〜かもしれない untuk kemungkinan kecil.', 'N + の + はず.'],
    exercises: [
      mc('「Seharusnya ada」:', 'あるはずです', ['あるはずだです', 'ありはずです', 'あるのはずです'], 'V-る + はず.'),
      fill('Isi (tidak mungkin dia tahu)', '彼が知っている＿＿＿ありません。', ['はずが', 'hazuga'], 'Tidak mungkin: はずがない.'),
      ord('Seharusnya benar.', ['それは', '本当の', 'はずです'], 'N + の + はず.')
    ]
  },
  {
    id: 'ageru-kureru', unit: 'n4u6', title: 'あげる・くれる・もらう', formula: 'A は B に N を あげる / くれる ; B は A に N を もらう',
    meaning: 'memberi / diberi (kepadaku) / menerima',
    explain: 'あげる: A memberi B (orang lain). くれる: orang lain memberi aku/keluargaku. もらう: aku menerima dari A. Bentuk sopan: さしあげる / くださる / いただく. Tambahkan 〜て: 〜てあげる, 〜てくれる, 〜てもらう (melakukan untuk).',
    examples: [
      ex('わたしは友だちにプレゼントをあげました。', 'わたしはともだちにぷれぜんとをあげました。', 'Saya memberi hadiah kepada teman.'),
      ex('友だちはわたしに本をくれました。', 'ともだちはわたしにほんをくれました。', 'Teman memberiku buku.'),
      ex('友だちに日本語を教えてもらいました。', 'ともだちににほんごをおしえてもらいました。', 'Saya diajari bahasa Jepang oleh teman.')
    ],
    pitfalls: ['Arah memberi menentukan kata: keluar (あげる) vs ke aku (くれる).', 'もらう: pemberi ditandai に/から.'],
    exercises: [
      mc('Teman memberi hadiah KEPADA SAYA:', '友だちはわたしにプレゼントをくれました', ['友だちはわたしにプレゼントをあげました', 'わたしは友だちにプレゼントをくれました', '友だちはわたしにプレゼントをもらいました'], 'Ke arahku: くれる.'),
      mc('Saya memberi bunga untuk ibu:', '母に花をあげました', ['母に花をくれました', '母に花をもらいました', '母が花をあげました'], 'Dari aku: あげる.'),
      fill('Isi', '先生に手伝っ＿＿＿＿＿＿。(dibantu guru)', ['てもらいました', 'temoraimashita'], 'V-て もらう.')
    ]
  },
  {
    id: 'keigo-basic', unit: 'n4u6', title: 'Keigo dasar', formula: 'お + V-stem + になる / お + V-stem + する',
    meaning: 'bahasa hormat (sonkeigo) & merendah (kenjōgo)',
    explain: 'Sonkeigo (menghormati orang lain): いらっしゃる (pergi/datang/ada), おっしゃる (berkata), 召し上がる (makan/minum), ご覧になる (melihat), お〜になる. Kenjōgo (merendahkan diri): 参る, 申す, いただく, 拝見する, お〜する. Pola umum: お + stem + になります (hormat), お + stem + します (rendah).',
    examples: [
      ex('先生は何時にいらっしゃいますか。', 'せんせいはなんじにいらっしゃいますか。', 'Guru akan datang jam berapa?'),
      ex('お名前をお書きください。', 'おなまえをおかきください。', 'Mohon tuliskan nama Anda.'),
      ex('私が荷物をお持ちします。', 'わたしがにもつをおもちします。', 'Biar saya yang membawakan barang Anda.')
    ],
    pitfalls: ['Sonkeigo untuk perbuatan lawan bicara, kenjōgo untuk perbuatan sendiri.', 'Jangan memakai sonkeigo untuk diri sendiri.'],
    exercises: [
      mc('Sonkeigo "makan/minum":', '召し上がる', ['いただく', '参る', '申す'], '召し上がる = hormat untuk makan.'),
      mc('Kenjōgo "menerima/makan" (diri sendiri):', 'いただきます', ['召し上がります', 'いらっしゃいます', 'おっしゃいます'], 'いただく = merendah.'),
      mc('Sonkeigo "berkata":', 'おっしゃる', ['申す', '言う', 'いただく'], 'おっしゃる = hormat.')
    ]
  }
);

/* Perbarui lookup setelah penambahan. */
GRAMMAR.forEach((g) => { GRAMMAR_BY_ID[g.id] = g; });
