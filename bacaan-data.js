/* =========================================================
   Bacaan (dokkai) N5 & N4. Memakai mc() dari grammar-n5.js.
   rs(jp, kana, id) = satu kalimat. vv('jp|kana|arti; ...') = kosakata.
   ========================================================= */
'use strict';

const rs = (jp, kana, id) => ({ jp, kana, id });
const vv = (text) => text.split(';').map((w) => {
  const [jp, kana, id] = w.trim().split('|');
  return { jp, kana, id };
});

const READINGS = [
  /* ============ N5 ============ */
  {
    id: 'r-n5-1', level: 'n5', title: 'じこしょうかい', topic: 'Perkenalan diri',
    lines: [
      rs('はじめまして。わたしはアリです。', 'はじめまして。わたしはありです。', 'Perkenalkan. Saya Ali.'),
      rs('インドネシアから来ました。', 'いんどねしあからきました。', 'Saya datang dari Indonesia.'),
      rs('いま、東京の大学で日本語を勉強しています。', 'いま、とうきょうのだいがくでにほんごをべんきょうしています。', 'Sekarang saya belajar bahasa Jepang di universitas di Tokyo.'),
      rs('しゅみは料理です。', 'しゅみはりょうりです。', 'Hobi saya memasak.'),
      rs('どうぞよろしくお願いします。', 'どうぞよろしくおねがいします。', 'Mohon bantuannya.')
    ],
    vocab: vv('大学|だいがく|universitas; 勉強|べんきょう|belajar; 料理|りょうり|masakan; 来ました|きました|datang'),
    questions: [
      mc('アリさんはどこから来ましたか。', 'インドネシア', ['東京', '大学', '日本'], 'Kalimat ke-2: インドネシアから来ました。'),
      mc('アリさんは何を勉強していますか。', '日本語', ['料理', '東京', '大学'], 'Kalimat ke-3: 日本語を勉強しています。'),
      mc('アリさんのしゅみは何ですか。', '料理', ['日本語', '大学', '勉強'], 'Kalimat ke-4: しゅみは料理です。')
    ]
  },
  {
    id: 'r-n5-2', level: 'n5', title: 'わたしの一日', topic: 'Kegiatan sehari-hari',
    lines: [
      rs('朝六時に起きます。', 'あさろくじにおきます。', 'Saya bangun jam enam pagi.'),
      rs('七時に朝ごはんを食べます。パンと牛乳です。', 'しちじにあさごはんをたべます。ぱんとぎゅうにゅうです。', 'Jam tujuh saya sarapan: roti dan susu.'),
      rs('八時にバスで学校へ行きます。', 'はちじにばすでがっこうへいきます。', 'Jam delapan saya naik bus ke sekolah.'),
      rs('学校は四時に終わります。', 'がっこうはよじにおわります。', 'Sekolah selesai jam empat.'),
      rs('夜は友だちとテレビを見ます。十一時に寝ます。', 'よるはともだちとてれびをみます。じゅういちじにねます。', 'Malam saya menonton TV dengan teman. Jam sebelas saya tidur.')
    ],
    vocab: vv('朝|あさ|pagi; 牛乳|ぎゅうにゅう|susu; 終わります|おわります|selesai; 夜|よる|malam; 寝ます|ねます|tidur'),
    questions: [
      mc('何時に起きますか。', '六時', ['七時', '八時', '十一時'], 'Kalimat 1: 朝六時に起きます。'),
      mc('何で学校へ行きますか。', 'バス', ['電車', '車', '自転車'], 'Kalimat 3: バスで学校へ行きます。'),
      mc('夜は何をしますか。', '友だちとテレビを見ます', ['学校へ行きます', '朝ごはんを食べます', 'バスに乗ります'], 'Kalimat 5.')
    ]
  },
  {
    id: 'r-n5-3', level: 'n5', title: 'わたしの家族', topic: 'Keluarga',
    lines: [
      rs('わたしの家族は五人です。', 'わたしのかぞくはごにんです。', 'Keluarga saya lima orang.'),
      rs('父と母と兄と妹とわたしです。', 'ちちとははとあにといもうととわたしです。', 'Ayah, ibu, kakak laki-laki, adik perempuan, dan saya.'),
      rs('父は会社員です。母は先生です。', 'ちちはかいしゃいんです。はははせんせいです。', 'Ayah karyawan perusahaan. Ibu guru.'),
      rs('兄は大学生で、妹は高校生です。', 'あにはだいがくせいで、いもうとはこうこうせいです。', 'Kakak mahasiswa dan adik siswa SMA.'),
      rs('日曜日は、みんなでごはんを食べます。', 'にちようびは、みんなでごはんをたべます。', 'Hari Minggu kami semua makan bersama.')
    ],
    vocab: vv('家族|かぞく|keluarga; 会社員|かいしゃいん|karyawan; 大学生|だいがくせい|mahasiswa; 高校生|こうこうせい|siswa SMA; みんな|みんな|semua'),
    questions: [
      mc('家族は何人ですか。', '五人', ['三人', '四人', '六人'], 'Kalimat 1.'),
      mc('お母さんは何をしていますか。', '先生です', ['会社員です', '大学生です', '高校生です'], 'Kalimat 3: 母は先生です。'),
      mc('妹は何ですか。', '高校生', ['大学生', '先生', '会社員'], 'Kalimat 4: 妹は高校生です。')
    ]
  },
  {
    id: 'r-n5-4', level: 'n5', title: '買い物', topic: 'Belanja',
    lines: [
      rs('日曜日にデパートへ行きました。', 'にちようびにでぱーとへいきました。', 'Hari Minggu saya pergi ke pusat perbelanjaan.'),
      rs('新しいくつを買いたかったです。', 'あたらしいくつをかいたかったです。', 'Saya ingin membeli sepatu baru.'),
      rs('赤いくつは八千円でした。', 'あかいくつははっせんえんでした。', 'Sepatu merah harganya 8000 yen.'),
      rs('ちょっと高かったので、買いませんでした。', 'ちょっとたかかったので、かいませんでした。', 'Agak mahal, jadi saya tidak membelinya.'),
      rs('そして、千五百円のかばんを買いました。', 'そして、せんごひゃくえんのかばんをかいました。', 'Lalu saya membeli tas seharga 1500 yen.')
    ],
    vocab: vv('デパート|でぱーと|pusat perbelanjaan; くつ|くつ|sepatu; 赤い|あかい|merah; かばん|かばん|tas'),
    questions: [
      mc('何を買いたかったですか。', 'くつ', ['かばん', '本', '服'], 'Kalimat 2.'),
      mc('赤いくつはいくらでしたか。', '八千円', ['千五百円', '五千円', '八百円'], 'Kalimat 3.'),
      mc('どうして買いませんでしたか。', '高かったから', ['安かったから', '赤かったから', '大きかったから'], 'Kalimat 4: ちょっと高かったので.'),
      mc('何を買いましたか。', 'かばん', ['くつ', '服', '本'], 'Kalimat 5.')
    ]
  },
  {
    id: 'r-n5-5', level: 'n5', title: '休みの日', topic: 'Rencana libur',
    lines: [
      rs('明日は土曜日で、学校は休みです。', 'あしたはどようびで、がっこうはやすみです。', 'Besok Sabtu dan sekolah libur.'),
      rs('朝、友だちと公園へ行きます。', 'あさ、ともだちとこうえんへいきます。', 'Pagi saya pergi ke taman bersama teman.'),
      rs('そこでテニスをします。', 'そこでてにすをします。', 'Di sana kami bermain tenis.'),
      rs('昼は友だちのうちでカレーを食べます。', 'ひるはともだちのうちでかれーをたべます。', 'Siang kami makan kari di rumah teman.'),
      rs('夜は家で映画を見ます。', 'よるはいえでえいがをみます。', 'Malam saya menonton film di rumah.')
    ],
    vocab: vv('公園|こうえん|taman; テニス|てにす|tenis; 昼|ひる|siang; 映画|えいが|film'),
    questions: [
      mc('明日は何曜日ですか。', '土曜日', ['日曜日', '金曜日', '月曜日'], 'Kalimat 1.'),
      mc('公園で何をしますか。', 'テニスをします', ['カレーを食べます', '映画を見ます', '勉強します'], 'Kalimat 3.'),
      mc('昼はどこでカレーを食べますか。', '友だちのうち', ['公園', '学校', 'レストラン'], 'Kalimat 4.')
    ]
  },
  {
    id: 'r-n5-6', level: 'n5', title: 'わたしの部屋', topic: 'Kamar saya',
    lines: [
      rs('わたしの部屋は小さいですが、きれいです。', 'わたしのへやはちいさいですが、きれいです。', 'Kamar saya kecil tetapi bersih.'),
      rs('窓のそばにベッドがあります。', 'まどのそばにべっどがあります。', 'Di dekat jendela ada tempat tidur.'),
      rs('ベッドの隣に机があります。', 'べっどのとなりにつくえがあります。', 'Di sebelah tempat tidur ada meja.'),
      rs('机の上にパソコンと本があります。', 'つくえのうえにぱそこんとほんがあります。', 'Di atas meja ada komputer dan buku.'),
      rs('部屋に猫がいます。名前はミミです。', 'へやにねこがいます。なまえはみみです。', 'Di kamar ada kucing. Namanya Mimi.')
    ],
    vocab: vv('部屋|へや|kamar; 窓|まど|jendela; 机|つくえ|meja; 猫|ねこ|kucing; 名前|なまえ|nama'),
    questions: [
      mc('わたしの部屋はどうですか。', '小さいですが、きれいです', ['大きいです', '古いです', '新しいですが、きたないです'], 'Kalimat 1.'),
      mc('ベッドはどこにありますか。', '窓のそば', ['机の上', 'ドアの前', '部屋の外'], 'Kalimat 2.'),
      mc('机の上に何がありますか。', 'パソコンと本', ['猫', 'ベッド', 'かばん'], 'Kalimat 4.')
    ]
  },
  {
    id: 'r-n5-7', level: 'n5', title: '病院へ行きました', topic: 'Sakit',
    lines: [
      rs('きのうは頭が痛かったです。', 'きのうはあたまがいたかったです。', 'Kemarin kepala saya sakit.'),
      rs('熱もありました。', 'ねつもありました。', 'Saya juga demam.'),
      rs('それで、病院へ行きました。', 'それで、びょういんへいきました。', 'Karena itu saya pergi ke rumah sakit.'),
      rs('医者に会って、薬をもらいました。', 'いしゃにあって、くすりをもらいました。', 'Saya bertemu dokter dan menerima obat.'),
      rs('今日は学校を休んで、うちで寝ています。', 'きょうはがっこうをやすんで、うちでねています。', 'Hari ini saya libur sekolah dan beristirahat di rumah.')
    ],
    vocab: vv('頭|あたま|kepala; 痛い|いたい|sakit; 熱|ねつ|demam; 病院|びょういん|rumah sakit; 薬|くすり|obat'),
    questions: [
      mc('きのうはどうでしたか。', '頭が痛くて、熱もありました', ['元気でした', '学校へ行きました', '映画を見ました'], 'Kalimat 1-2.'),
      mc('病院で何をもらいましたか。', '薬', ['本', '熱', 'お金'], 'Kalimat 4.'),
      mc('今日は何をしていますか。', 'うちで寝ています', ['学校へ行っています', '病院にいます', '友だちと遊んでいます'], 'Kalimat 5.')
    ]
  },
  {
    id: 'r-n5-8', level: 'n5', title: '友だちへのメール', topic: 'Email undangan',
    lines: [
      rs('田中さん、お元気ですか。', 'たなかさん、おげんきですか。', 'Tanaka, apa kabar?'),
      rs('来週の土曜日は、わたしの誕生日です。', 'らいしゅうのどようびは、わたしのたんじょうびです。', 'Sabtu depan adalah ulang tahun saya.'),
      rs('うちでパーティーをします。', 'うちでぱーてぃーをします。', 'Kami mengadakan pesta di rumah.'),
      rs('午後二時に来てください。', 'ごごにじにきてください。', 'Tolong datang jam dua siang.'),
      rs('ケーキを作って待っています。', 'けーきをつくってまっています。', 'Saya menunggu sambil membuat kue.')
    ],
    vocab: vv('誕生日|たんじょうび|ulang tahun; 来週|らいしゅう|minggu depan; 午後|ごご|siang/sore; 待つ|まつ|menunggu'),
    questions: [
      mc('パーティーはいつですか。', '来週の土曜日', ['今週の日曜日', '来月', 'あした'], 'Kalimat 2.'),
      mc('何時に来ますか。', '午後二時', ['午前二時', '午後三時', '午前十時'], 'Kalimat 4.'),
      mc('何を作りますか。', 'ケーキ', ['カレー', 'パン', 'お茶'], 'Kalimat 5.')
    ]
  },

  /* ============ N4 ============ */
  {
    id: 'r-n4-1', level: 'n4', title: '日本の食事', topic: 'Makanan Jepang',
    lines: [
      rs('日本人は毎日ごはんを食べると思います。', 'にほんじんはまいにちごはんをたべるとおもいます。', 'Saya kira orang Jepang makan nasi setiap hari.'),
      rs('朝はパンを食べる人も多いですが、昼と夜はごはんを食べる人が多いそうです。', 'あさはぱんをたべるひともおおいですが、ひるとよるはごはんをたべるひとがおおいそうです。', 'Katanya di pagi hari banyak yang makan roti, tetapi siang dan malam banyak yang makan nasi.'),
      rs('ごはんと一緒に、みそ汁や魚を食べます。', 'ごはんといっしょに、みそしるやさかなをたべます。', 'Bersama nasi, mereka makan sup miso dan ikan.'),
      rs('食べる前に「いただきます」と言い、食べたあとで「ごちそうさまでした」と言います。', 'たべるまえに「いただきます」といい、たべたあとで「ごちそうさまでした」といいます。', 'Sebelum makan mengucapkan "itadakimasu", sesudahnya "gochisousama deshita".'),
      rs('わたしも日本へ来てから、はしを上手に使えるようになりました。', 'わたしもにほんへきてから、はしをじょうずにつかえるようになりました。', 'Saya juga setelah datang ke Jepang menjadi bisa memakai sumpit dengan baik.')
    ],
    vocab: vv('一緒に|いっしょに|bersama; みそ汁|みそしる|sup miso; 魚|さかな|ikan; 使う|つかう|memakai; 上手|じょうず|pandai'),
    questions: [
      mc('昼と夜は何を食べる人が多いそうですか。', 'ごはん', ['パン', 'ケーキ', 'ラーメン'], 'Kalimat 2: ごはんを食べる人が多いそうです。'),
      mc('食べる前に何と言いますか。', 'いただきます', ['ごちそうさまでした', 'ただいま', 'おやすみなさい'], 'Kalimat 4.'),
      mc('「わたし」は何ができるようになりましたか。', 'はしを上手に使うこと', ['日本語を話すこと', '料理を作ること', 'パンを食べること'], 'Kalimat 5.')
    ]
  },
  {
    id: 'r-n4-2', level: 'n4', title: '引っ越し', topic: 'Pindah rumah',
    lines: [
      rs('来月、新しいアパートに引っ越すことになりました。', 'らいげつ、あたらしいあぱーとにひっこすことになりました。', 'Bulan depan diputuskan saya akan pindah ke apartemen baru.'),
      rs('今のアパートは駅から遠いので、毎朝歩くのが大変です。', 'いまのあぱーとはえきからとおいので、まいあさあるくのがたいへんです。', 'Apartemen sekarang jauh dari stasiun, jadi berjalan tiap pagi melelahkan.'),
      rs('新しい部屋は駅に近くて、広いです。', 'あたらしいへやはえきにちかくて、ひろいです。', 'Kamar baru dekat stasiun dan luas.'),
      rs('でも、家賃が高いので、少し心配です。', 'でも、やちんがたかいので、すこししんぱいです。', 'Tetapi uang sewanya mahal, jadi saya sedikit khawatir.'),
      rs('引っ越す前に、荷物を整理しておかなければなりません。', 'ひっこすまえに、にもつをせいりしておかなければなりません。', 'Sebelum pindah, saya harus merapikan barang-barang dulu.')
    ],
    vocab: vv('引っ越す|ひっこす|pindah rumah; 家賃|やちん|uang sewa; 荷物|にもつ|barang bawaan; 整理|せいり|merapikan; 広い|ひろい|luas'),
    questions: [
      mc('今のアパートはどうですか。', '駅から遠い', ['家賃が高い', '広い', '新しい'], 'Kalimat 2.'),
      mc('新しい部屋の心配なことは何ですか。', '家賃が高いこと', ['駅から遠いこと', '部屋が狭いこと', '荷物が多いこと'], 'Kalimat 4.'),
      mc('引っ越す前にしなければならないことは何ですか。', '荷物を整理すること', ['家賃を払うこと', '駅へ行くこと', '友だちに会うこと'], 'Kalimat 5.')
    ]
  },
  {
    id: 'r-n4-3', level: 'n4', title: 'アルバイト', topic: 'Kerja paruh waktu',
    lines: [
      rs('わたしは先月から、レストランでアルバイトをしています。', 'わたしはせんげつから、れすとらんであるばいとをしています。', 'Sejak bulan lalu saya bekerja paruh waktu di restoran.'),
      rs('週に三日、夕方五時から九時まで働いています。', 'しゅうにみっか、ゆうがたごじからくじまではたらいています。', 'Tiga hari seminggu saya bekerja dari jam lima sore sampai jam sembilan.'),
      rs('最初は、注文を聞いたり料理を運んだりするのが大変でした。', 'さいしょは、ちゅうもんをきいたりりょうりをはこんだりするのがたいへんでした。', 'Awalnya mencatat pesanan dan mengantar makanan terasa berat.'),
      rs('でも、今は慣れたので、お客さんと話すのが楽しいです。', 'でも、いまはなれたので、おきゃくさんとはなすのがたのしいです。', 'Tetapi sekarang sudah terbiasa, jadi mengobrol dengan pelanggan menyenangkan.'),
      rs('来月から、キッチンの仕事もさせてもらうことになりました。', 'らいげつから、きっちんのしごともさせてもらうことになりました。', 'Mulai bulan depan saya diizinkan juga mengerjakan tugas dapur.')
    ],
    vocab: vv('先月|せんげつ|bulan lalu; 働く|はたらく|bekerja; 注文|ちゅうもん|pesanan; 運ぶ|はこぶ|membawa; 慣れる|なれる|terbiasa'),
    questions: [
      mc('週に何日働いていますか。', '三日', ['二日', '五日', '七日'], 'Kalimat 2.'),
      mc('最初、何が大変でしたか。', '注文を聞いたり料理を運んだりすること', ['お客さんと話すこと', '夕方に働くこと', '駅へ行くこと'], 'Kalimat 3.'),
      mc('来月から何をしますか。', 'キッチンの仕事もする', ['レストランをやめる', '別の店へ行く', '休む'], 'Kalimat 5.')
    ]
  },
  {
    id: 'r-n4-4', level: 'n4', title: '電車のマナー', topic: 'Etika kereta',
    lines: [
      rs('日本の電車の中では、静かにしなければなりません。', 'にほんのでんしゃのなかでは、しずかにしなければなりません。', 'Di dalam kereta Jepang kita harus tenang.'),
      rs('電話で話さないほうがいいです。', 'でんわではなさないほうがいいです。', 'Sebaiknya jangan berbicara di telepon.'),
      rs('電車に乗るときは、降りる人が先に出てから乗ります。', 'でんしゃにのるときは、おりるひとがさきにでてからのります。', 'Saat naik kereta, tunggu penumpang turun keluar dulu baru naik.'),
      rs('席は、お年寄りや体の不自由な人にゆずります。', 'せきは、おとしよりやからだのふじゆうなひとにゆずります。', 'Tempat duduk diberikan kepada lansia dan orang berkebutuhan khusus.'),
      rs('混んでいるときは、リュックを前に持つといいです。', 'こんでいるときは、りゅっくをまえにもつといいです。', 'Saat penuh, sebaiknya membawa ransel di depan.')
    ],
    vocab: vv('静か|しずか|tenang; 降りる|おりる|turun; お年寄り|おとしより|lansia; 席|せき|tempat duduk; 混む|こむ|penuh sesak'),
    questions: [
      mc('電車の中では、どうしなければなりませんか。', '静かにしなければならない', ['話さなければならない', '立たなければならない', '食べなければならない'], 'Kalimat 1.'),
      mc('電車に乗るとき、だれが先に出ますか。', '降りる人', ['乗る人', 'お年寄り', '子ども'], 'Kalimat 3.'),
      mc('混んでいるとき、リュックはどうするといいですか。', '前に持つ', ['頭の上に置く', '床に置く', '席に置く'], 'Kalimat 5.')
    ]
  },
  {
    id: 'r-n4-5', level: 'n4', title: '日本の四季', topic: 'Empat musim',
    lines: [
      rs('日本には、春、夏、秋、冬の四つの季節があります。', 'にほんには、はる、なつ、あき、ふゆのよっつのきせつがあります。', 'Jepang punya empat musim: semi, panas, gugur, dingin.'),
      rs('春は桜がきれいなので、たくさんの人が花見に行きます。', 'はるはさくらがきれいなので、たくさんのひとがはなみにいきます。', 'Di musim semi sakura indah, jadi banyak orang pergi melihat bunga.'),
      rs('夏は暑くて、海や花火を楽しむ人が多いです。', 'なつはあつくて、うみやはなびをたのしむひとがおおいです。', 'Musim panas panas, banyak orang menikmati laut dan kembang api.'),
      rs('秋は山の木の葉が赤くなって、とても美しいです。', 'あきはやまのきのはがあかくなって、とてもうつくしいです。', 'Musim gugur dedaunan gunung memerah dan sangat indah.'),
      rs('冬は北のほうで雪がたくさん降りますから、スキーができます。', 'ふゆはきたのほうでゆきがたくさんふりますから、すきーができます。', 'Musim dingin salju banyak turun di utara, jadi bisa bermain ski.')
    ],
    vocab: vv('季節|きせつ|musim; 桜|さくら|sakura; 花火|はなび|kembang api; 美しい|うつくしい|indah; 雪|ゆき|salju'),
    questions: [
      mc('日本にはいくつ季節がありますか。', '四つ', ['二つ', '三つ', '五つ'], 'Kalimat 1.'),
      mc('春にたくさんの人が行くところは？', '花見', ['海', 'スキー場', '山'], 'Kalimat 2.'),
      mc('冬にできることは何ですか。', 'スキー', ['花見', '海で泳ぐこと', '花火'], 'Kalimat 5.')
    ]
  },
  {
    id: 'r-n4-6', level: 'n4', title: '旅行の計画', topic: 'Rencana perjalanan',
    lines: [
      rs('夏休みに、友だちと京都へ行くつもりです。', 'なつやすみに、ともだちときょうとへいくつもりです。', 'Saat libur musim panas saya berencana ke Kyoto bersama teman.'),
      rs('ホテルはもう予約しておきました。', 'ほてるはもうよやくしておきました。', 'Hotel sudah saya pesan duluan.'),
      rs('新幹線で行くと、二時間ぐらいで着きます。', 'しんかんせんでいくと、にじかんぐらいでつきます。', 'Kalau naik shinkansen, sampai dalam sekitar dua jam.'),
      rs('京都では、お寺を見たり、お茶を飲んだりしたいです。', 'きょうとでは、おてらをみたり、おちゃをのんだりしたいです。', 'Di Kyoto saya ingin melihat kuil, minum teh, dan sebagainya.'),
      rs('もし雨が降ったら、美術館へ行こうと思っています。', 'もしあめがふったら、びじゅつかんへいこうとおもっています。', 'Kalau hujan, saya berpikir untuk pergi ke museum seni.')
    ],
    vocab: vv('予約|よやく|reservasi; 新幹線|しんかんせん|kereta cepat; お寺|おてら|kuil; 美術館|びじゅつかん|museum seni; 着く|つく|tiba'),
    questions: [
      mc('夏休みにどこへ行きますか。', '京都', ['東京', '大阪', '北海道'], 'Kalimat 1.'),
      mc('ホテルはどうしましたか。', '予約してある', ['まだ予約していない', 'キャンセルした', '探している'], 'Kalimat 2: 予約しておきました。'),
      mc('雨が降ったらどうしますか。', '美術館へ行く', ['ホテルで寝る', '家へ帰る', 'お寺へ行く'], 'Kalimat 5.')
    ]
  },
  {
    id: 'r-n4-7', level: 'n4', title: '友だちからのメール', topic: 'Email dari teman',
    lines: [
      rs('マリアさんへ。お元気ですか。', 'まりあさんへ。おげんきですか。', 'Untuk Maria. Apa kabar?'),
      rs('日本語が上手に話せるようになりましたか。', 'にほんごがじょうずにはなせるようになりましたか。', 'Apakah kamu sudah jadi pandai berbicara bahasa Jepang?'),
      rs('わたしは先週、新しい仕事を始めたので、毎日とても忙しいです。', 'わたしはせんしゅう、あたらしいしごとをはじめたので、まいにちとてもいそがしいです。', 'Minggu lalu saya mulai pekerjaan baru, jadi tiap hari sangat sibuk.'),
      rs('でも、来月になったら、少し時間ができると思います。', 'でも、らいげつになったら、すこしじかんができるとおもいます。', 'Tetapi kalau sudah bulan depan, saya kira ada sedikit waktu.'),
      rs('そのとき、いっしょにごはんを食べませんか。返事を待っています。', 'そのとき、いっしょにごはんをたべませんか。へんじをまっています。', 'Saat itu, maukah kita makan bersama? Saya menunggu balasan.')
    ],
    vocab: vv('始める|はじめる|memulai; 忙しい|いそがしい|sibuk; 時間|じかん|waktu; 返事|へんじ|balasan'),
    questions: [
      mc('書いた人はどうして忙しいですか。', '新しい仕事を始めたから', ['日本語を勉強しているから', '旅行に行ったから', '病気だから'], 'Kalimat 3.'),
      mc('いつ時間ができると思っていますか。', '来月', ['来週', 'あした', '今日'], 'Kalimat 4.'),
      mc('書いた人はマリアさんに何をしてほしいですか。', '返事をしてほしい', ['日本へ来てほしい', '仕事を手伝ってほしい', '電話してほしい'], 'Kalimat 5: 返事を待っています。')
    ]
  },
  {
    id: 'r-n4-8', level: 'n4', title: '健康のために', topic: 'Kesehatan',
    lines: [
      rs('健康のために、わたしは毎朝三十分歩くことにしました。', 'けんこうのために、わたしはまいあささんじゅっぷんあるくことにしました。', 'Demi kesehatan, saya memutuskan berjalan 30 menit tiap pagi.'),
      rs('甘いものを食べすぎないようにしています。', 'あまいものをたべすぎないようにしています。', 'Saya berusaha tidak makan terlalu banyak yang manis.'),
      rs('寝る前にコーヒーを飲まないほうがいいと聞いたので、夜はお茶を飲みます。', 'ねるまえにこーひーをのまないほうがいいときいたので、よるはおちゃをのみます。', 'Saya dengar sebaiknya jangan minum kopi sebelum tidur, jadi malam saya minum teh.'),
      rs('そのおかげで、前よりよく寝られるようになりました。', 'そのおかげで、まえよりよくねられるようになりました。', 'Berkat itu, saya jadi lebih bisa tidur nyenyak dibanding dulu.'),
      rs('みなさんも、できることから始めてみてください。', 'みなさんも、できることからはじめてみてください。', 'Silakan kalian juga mencoba mulai dari hal yang bisa dilakukan.')
    ],
    vocab: vv('健康|けんこう|kesehatan; 甘い|あまい|manis; 〜おかげで|〜おかげで|berkat; 始める|はじめる|memulai'),
    questions: [
      mc('毎朝何をしますか。', '三十分歩く', ['一時間泳ぐ', '走る', '本を読む'], 'Kalimat 1.'),
      mc('夜はなぜお茶を飲みますか。', '寝る前にコーヒーを飲まないほうがいいから', ['お茶が好きだから', 'コーヒーが高いから', '店にコーヒーがないから'], 'Kalimat 3.'),
      mc('その結果、どうなりましたか。', 'よく寝られるようになった', ['体が重くなった', '忙しくなった', '食べすぎた'], 'Kalimat 4.')
    ]
  }
];

const READINGS_BY_ID = Object.fromEntries(READINGS.map((r) => [r.id, r]));
