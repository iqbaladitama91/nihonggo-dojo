/* =========================================================
   Mendengar (chōkai) N5 & N4. Audio dibuat dari teks lewat TTS browser.
   lt(who, jp, id): who = 'A' | 'B' | 'N' (narator / pengumuman).
   ========================================================= */
'use strict';

const lt = (who, jp, id) => ({ who, jp, id });

const LISTENINGS = [
  /* ============ N5 ============ */
  {
    id: 'l-n5-1', level: 'n5', title: 'あいさつ', situation: 'Dua orang bertemu di pagi hari.',
    lines: [
      lt('A', 'おはようございます。', 'Selamat pagi.'),
      lt('B', 'おはようございます。', 'Selamat pagi.'),
      lt('A', '今日は、いい天気ですね。', 'Cuacanya bagus hari ini, ya.'),
      lt('B', 'ええ、そうですね。', 'Iya, benar.')
    ],
    questions: [
      mc('いつの会話ですか。', '朝', ['昼', '夜', '夕方'], 'おはようございます = selamat pagi.'),
      mc('今日の天気はどうですか。', 'いい', ['悪い', '雨', '雪'], 'いい天気ですね。')
    ]
  },
  {
    id: 'l-n5-2', level: 'n5', title: 'りんごを買う', situation: 'Membeli apel di toko buah.',
    lines: [
      lt('A', 'すみません、りんごはいくらですか。', 'Permisi, berapa harga apelnya?'),
      lt('B', 'ひとつ百五十円です。', 'Satu buah 150 yen.'),
      lt('A', 'じゃあ、三つください。', 'Kalau begitu, tolong tiga buah.'),
      lt('B', 'はい、四百五十円です。', 'Baik, 450 yen.')
    ],
    questions: [
      mc('りんごはひとついくらですか。', '百五十円', ['四百五十円', '百円', '三百円'], 'ひとつ百五十円です。'),
      mc('何個買いますか。', '三つ', ['ひとつ', 'ふたつ', 'よっつ'], '三つください。'),
      mc('全部でいくらですか。', '四百五十円', ['百五十円', '六百円', '三百円'], '四百五十円です。')
    ]
  },
  {
    id: 'l-n5-3', level: 'n5', title: '道を聞く', situation: 'Menanyakan arah ke stasiun.',
    lines: [
      lt('A', 'すみません、駅はどこですか。', 'Permisi, stasiun di mana?'),
      lt('B', 'まっすぐ行って、二つ目の角を右に曲がってください。', 'Jalan lurus, lalu belok kanan di sudut kedua.'),
      lt('A', 'ありがとうございます。', 'Terima kasih.'),
      lt('B', '駅は銀行の隣です。', 'Stasiun ada di sebelah bank.')
    ],
    questions: [
      mc('二つ目の角をどちらへ曲がりますか。', '右', ['左', 'まっすぐ', '後ろ'], '右に曲がってください。'),
      mc('駅は何の隣にありますか。', '銀行', ['学校', '公園', '病院'], '駅は銀行の隣です。')
    ]
  },
  {
    id: 'l-n5-4', level: 'n5', title: '約束', situation: 'Mengajak teman menonton film.',
    lines: [
      lt('A', '明日の午後、いっしょに映画を見ませんか。', 'Besok siang, maukah menonton film bersama?'),
      lt('B', 'いいですね。何時ですか。', 'Boleh. Jam berapa?'),
      lt('A', '三時はどうですか。', 'Bagaimana kalau jam tiga?'),
      lt('B', 'はい。じゃ、三時に駅の前で会いましょう。', 'Baik. Kalau begitu, mari bertemu jam tiga di depan stasiun.')
    ],
    questions: [
      mc('何時に会いますか。', '三時', ['二時', '四時', '五時'], '三時に会いましょう。'),
      mc('どこで会いますか。', '駅の前', ['映画館の前', '学校', '公園'], '駅の前で会いましょう。')
    ]
  },
  {
    id: 'l-n5-5', level: 'n5', title: 'レストランで', situation: 'Memesan makanan di restoran.',
    lines: [
      lt('A', 'ご注文は何にしますか。', 'Mau pesan apa?'),
      lt('B', 'カレーとサラダをください。', 'Tolong kari dan salad.'),
      lt('A', 'お飲み物は？', 'Minumannya?'),
      lt('B', 'お茶をお願いします。', 'Teh saja, tolong.')
    ],
    questions: [
      mc('何を食べますか。', 'カレーとサラダ', ['ラーメン', 'ピザ', 'パンとスープ'], 'カレーとサラダをください。'),
      mc('何を飲みますか。', 'お茶', ['水', 'コーヒー', 'ジュース'], 'お茶をお願いします。')
    ]
  },
  {
    id: 'l-n5-6', level: 'n5', title: '電話', situation: 'Dua teman berbicara lewat telepon.',
    lines: [
      lt('A', 'もしもし、田中です。', 'Halo, ini Tanaka.'),
      lt('B', '山田です。今、どこにいますか。', 'Yamada. Sekarang kamu di mana?'),
      lt('A', '駅にいます。', 'Saya di stasiun.'),
      lt('B', 'じゃあ、十分後に迎えに行きます。', 'Kalau begitu, saya jemput sepuluh menit lagi.')
    ],
    questions: [
      mc('田中さんは今どこにいますか。', '駅', ['家', '学校', '会社'], '駅にいます。'),
      mc('山田さんは何分後に行きますか。', '十分後', ['五分後', '二十分後', '一時間後'], '十分後に迎えに行きます。')
    ]
  },
  {
    id: 'l-n5-7', level: 'n5', title: '兄弟の話', situation: 'Membicarakan saudara.',
    lines: [
      lt('A', 'ご兄弟はいますか。', 'Apakah kamu punya saudara?'),
      lt('B', 'はい、姉が一人と弟が二人います。', 'Ya, saya punya satu kakak perempuan dan dua adik laki-laki.'),
      lt('A', 'そうですか。', 'Oh begitu.'),
      lt('B', '姉は大学生で、弟たちは小学生です。', 'Kakak mahasiswa, dan adik-adik siswa SD.')
    ],
    questions: [
      mc('弟は何人いますか。', '二人', ['一人', '三人', '四人'], '弟が二人います。'),
      mc('お姉さんは何ですか。', '大学生', ['小学生', '先生', '会社員'], '姉は大学生です。')
    ]
  },
  {
    id: 'l-n5-8', level: 'n5', title: '駅で', situation: 'Membeli tiket kereta.',
    lines: [
      lt('A', '大阪までの切符を二枚ください。', 'Tolong dua tiket ke Osaka.'),
      lt('B', '六千円です。', 'Enam ribu yen.'),
      lt('A', 'はい、どうぞ。', 'Baik, ini.'),
      lt('B', '電車は三番線から出ます。', 'Kereta berangkat dari jalur tiga.')
    ],
    questions: [
      mc('切符は何枚ですか。', '二枚', ['一枚', '三枚', '四枚'], '二枚ください。'),
      mc('電車は何番線から出ますか。', '三番線', ['一番線', '二番線', '五番線'], '三番線から出ます。')
    ]
  },

  /* ============ N4 ============ */
  {
    id: 'l-n4-1', level: 'n4', title: '病院で', situation: 'Berbicara dengan dokter.',
    lines: [
      lt('A', 'どうしましたか。', 'Ada apa?'),
      lt('B', '昨日から頭が痛くて、熱もあるんです。', 'Sejak kemarin kepala saya sakit dan juga demam.'),
      lt('A', 'ちょっと見ましょう。風邪ですね。薬を出しますから、毎食後に飲んでください。', 'Mari saya periksa. Anda flu. Saya beri obat, minum setiap sesudah makan.'),
      lt('B', 'わかりました。', 'Baik.'),
      lt('A', '今日は早く寝たほうがいいですよ。', 'Hari ini sebaiknya tidur lebih awal.')
    ],
    questions: [
      mc('どこが悪いですか。', '頭と熱', ['おなか', '足', '目'], '頭が痛くて、熱もある。'),
      mc('薬はいつ飲みますか。', '毎食後', ['朝だけ', '寝る前', '一日一回'], '毎食後に飲んでください。'),
      mc('医者は何と言いましたか。', '早く寝たほうがいい', ['運動したほうがいい', '食べないほうがいい', '学校へ行ったほうがいい'], '早く寝たほうがいいですよ。')
    ]
  },
  {
    id: 'l-n4-2', level: 'n4', title: '天気予報', situation: 'Ramalan cuaca di radio.',
    lines: [
      lt('N', '明日の天気です。朝は晴れますが、午後から雨が降るでしょう。夜は風が強くなります。傘を持って出かけたほうがいいでしょう。', 'Cuaca besok: pagi cerah, tapi dari siang mungkin hujan. Malam angin menguat. Sebaiknya bawa payung.')
    ],
    questions: [
      mc('午後の天気はどうですか。', '雨', ['晴れ', '雪', '曇り'], '午後から雨が降るでしょう。'),
      mc('夜はどうなりますか。', '風が強くなる', ['雪が降る', '暑くなる', '晴れる'], '夜は風が強くなります。'),
      mc('何を持って出かけたほうがいいですか。', '傘', ['帽子', 'マスク', 'かばん'], '傘を持って出かけたほうがいい。')
    ]
  },
  {
    id: 'l-n4-3', level: 'n4', title: '会社の電話', situation: 'Menelepon ke kantor.',
    lines: [
      lt('A', 'ABC会社でございます。', 'Dengan perusahaan ABC.'),
      lt('B', '山田と申します。鈴木さんをお願いします。', 'Saya Yamada. Mohon sambungkan ke Pak Suzuki.'),
      lt('A', '鈴木は今、会議中です。会議は三時に終わります。', 'Suzuki sedang rapat. Rapat selesai jam tiga.'),
      lt('B', 'では、三時半にまたお電話します。', 'Kalau begitu, saya telepon lagi jam tiga setengah.')
    ],
    questions: [
      mc('鈴木さんは今何をしていますか。', '会議中', ['外出中', '食事中', '電話中'], '鈴木は今、会議中です。'),
      mc('会議は何時に終わりますか。', '三時', ['二時', '三時半', '四時'], '会議は三時に終わります。'),
      mc('山田さんはいつ電話しますか。', '三時半', ['三時', '四時', 'あした'], '三時半にまたお電話します。')
    ]
  },
  {
    id: 'l-n4-4', level: 'n4', title: '旅行の相談', situation: 'Berdiskusi rencana liburan.',
    lines: [
      lt('A', '夏休みは、どこかへ行くつもりですか。', 'Liburan musim panas, apakah kamu berencana pergi ke suatu tempat?'),
      lt('B', 'はい、京都へ行こうと思っています。', 'Ya, saya berpikir untuk pergi ke Kyoto.'),
      lt('A', 'いいですね。新幹線で行きますか。', 'Bagus. Naik shinkansen?'),
      lt('B', 'いいえ、安いので、バスで行くつもりです。', 'Tidak, karena murah, saya berencana naik bus.')
    ],
    questions: [
      mc('夏休みにどこへ行きますか。', '京都', ['東京', '大阪', '北海道'], '京都へ行こうと思っています。'),
      mc('何で行きますか。', 'バス', ['新幹線', '飛行機', '車'], 'バスで行くつもりです。'),
      mc('どうしてですか。', '安いから', ['速いから', '楽だから', '近いから'], '安いので、バス。')
    ]
  },
  {
    id: 'l-n4-5', level: 'n4', title: '駅のアナウンス', situation: 'Pengumuman di stasiun.',
    lines: [
      lt('N', 'まもなく、二番線に電車が来ます。危ないですから、黄色い線の内側に下がってお待ちください。この電車は、新宿行きです。', 'Sebentar lagi kereta tiba di jalur dua. Karena berbahaya, mohon mundur di belakang garis kuning. Kereta ini tujuan Shinjuku.')
    ],
    questions: [
      mc('電車は何番線に来ますか。', '二番線', ['一番線', '三番線', '四番線'], '二番線に電車が来ます。'),
      mc('この電車はどこ行きですか。', '新宿', ['東京', '渋谷', '品川'], '新宿行きです。'),
      mc('どうして下がって待ちますか。', '危ないから', ['混むから', '遅れるから', '暑いから'], '危ないですから。')
    ]
  },
  {
    id: 'l-n4-6', level: 'n4', title: 'レストランの予約', situation: 'Menelepon untuk reservasi.',
    lines: [
      lt('A', '今晩、二人で予約したいんですが。', 'Saya ingin reservasi malam ini untuk dua orang.'),
      lt('B', '何時ごろがよろしいですか。', 'Sekitar jam berapa?'),
      lt('A', '七時ごろです。', 'Sekitar jam tujuh.'),
      lt('B', '七時は満席で、八時なら大丈夫です。', 'Jam tujuh penuh, tetapi jam delapan bisa.'),
      lt('A', 'じゃ、八時にお願いします。', 'Kalau begitu, jam delapan, tolong.')
    ],
    questions: [
      mc('何人で行きますか。', '二人', ['一人', '三人', '四人'], '二人で予約したい。'),
      mc('七時はどうですか。', '満席', ['空いている', '閉まっている', '高い'], '七時は満席。'),
      mc('何時に予約しますか。', '八時', ['七時', '九時', '六時'], '八時にお願いします。')
    ]
  },
  {
    id: 'l-n4-7', level: 'n4', title: '引っ越しの相談', situation: 'Membicarakan apartemen baru.',
    lines: [
      lt('A', '新しい部屋はどうですか。', 'Bagaimana kamar barumu?'),
      lt('B', '駅から近くて便利ですが、家賃が高いんです。', 'Dekat stasiun dan praktis, tapi uang sewanya mahal.'),
      lt('A', 'いくらですか。', 'Berapa?'),
      lt('B', '八万円です。', 'Delapan puluh ribu yen.'),
      lt('A', 'それは高いですね。', 'Wah, itu mahal ya.')
    ],
    questions: [
      mc('新しい部屋のいいところは？', '駅から近い', ['広い', '安い', '新しい'], '駅から近くて便利です。'),
      mc('困っていることは何ですか。', '家賃が高い', ['駅が遠い', 'うるさい', '狭い'], '家賃が高いんです。'),
      mc('家賃はいくらですか。', '八万円', ['五万円', '十万円', '三万円'], '八万円です。')
    ]
  },
  {
    id: 'l-n4-8', level: 'n4', title: '週末の予定', situation: 'Teman membuat janji akhir pekan.',
    lines: [
      lt('A', '土曜日、時間があったら、買い物に行かない？', 'Sabtu, kalau ada waktu, mau belanja?'),
      lt('B', 'ごめん、土曜日はアルバイトがあるんだ。日曜日なら大丈夫だよ。', 'Maaf, hari Sabtu aku kerja paruh waktu. Kalau Minggu, aku bisa.'),
      lt('A', 'じゃ、日曜日にしよう。', 'Kalau begitu, ayo hari Minggu.'),
      lt('B', 'うん。十時に駅で待ち合わせしよう。', 'Ya. Ayo janjian di stasiun jam sepuluh.')
    ],
    questions: [
      mc('土曜日はどうして行けませんか。', 'アルバイトがあるから', ['病気だから', '用事があるから', '雨だから'], 'アルバイトがあるんだ。'),
      mc('いつ買い物に行きますか。', '日曜日', ['土曜日', '金曜日', '月曜日'], '日曜日にしよう。'),
      mc('どこで待ち合わせしますか。', '駅', ['店', '学校', '公園'], '駅で待ち合わせしよう。')
    ]
  }
];

const LISTENINGS_BY_ID = Object.fromEntries(LISTENINGS.map((l) => [l.id, l]));
