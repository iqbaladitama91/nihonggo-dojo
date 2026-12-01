/* =========================================================
   Kanji N5 — arti, bacaan on/kun, jumlah goresan, contoh kata.
   Format: k(karakter, arti, on, kun, goresan, 'kata|bacaan|arti; ...')
   ========================================================= */
'use strict';

const k = (ch, id, on, kun, strokes, words) => ({
  ch, id, on, kun, strokes,
  words: words.split(';').map((w) => {
    const [jp, kana, mean] = w.trim().split('|');
    return { jp, kana, id: mean };
  })
});

const KANJI_SETS = [
  { id: 'k1', title: 'Angka & hitungan', desc: '1 sampai 10, ratusan, ribuan.' },
  { id: 'k2', title: 'Hari, bulan & alam', desc: 'Matahari, bulan, lima unsur, gunung, sungai.' },
  { id: 'k3', title: 'Manusia & keluarga', desc: 'Orang, anak, pria, wanita, orang tua, teman.' },
  { id: 'k4', title: 'Ukuran, arah & posisi', desc: 'Besar, kecil, atas, bawah, kiri, kanan.' },
  { id: 'k5', title: 'Waktu', desc: 'Jam, menit, tahun, minggu, sekarang.' },
  { id: 'k6', title: 'Kata kerja dasar', desc: 'Pergi, datang, makan, minum, melihat.' },
  { id: 'k7', title: 'Sekolah & komunikasi', desc: 'Belajar, menulis, membaca, bahasa.' },
  { id: 'k8', title: 'Tempat & benda sehari-hari', desc: 'Stasiun, mobil, toko, cuaca, mata angin.' }
];

const KANJI = [
  /* k1 — angka */
  ...[
    k('一', 'satu', 'イチ', 'ひと(つ)', 1, '一つ|ひとつ|satu; 一月|いちがつ|Januari'),
    k('二', 'dua', 'ニ', 'ふた(つ)', 2, '二人|ふたり|dua orang; 二月|にがつ|Februari'),
    k('三', 'tiga', 'サン', 'み(つ)', 3, '三日|みっか|tanggal 3; 三月|さんがつ|Maret'),
    k('四', 'empat', 'シ', 'よ(つ)・よん', 5, '四月|しがつ|April; 四つ|よっつ|empat buah'),
    k('五', 'lima', 'ゴ', 'いつ(つ)', 4, '五月|ごがつ|Mei; 五人|ごにん|lima orang'),
    k('六', 'enam', 'ロク', 'む(つ)', 4, '六月|ろくがつ|Juni; 六つ|むっつ|enam buah'),
    k('七', 'tujuh', 'シチ', 'なな(つ)', 2, '七月|しちがつ|Juli; 七時|しちじ|jam 7'),
    k('八', 'delapan', 'ハチ', 'や(つ)', 2, '八月|はちがつ|Agustus; 八つ|やっつ|delapan buah'),
    k('九', 'sembilan', 'キュウ・ク', 'ここの(つ)', 2, '九月|くがつ|September; 九時|くじ|jam 9'),
    k('十', 'sepuluh', 'ジュウ', 'とお', 2, '十月|じゅうがつ|Oktober; 十日|とおか|tanggal 10'),
    k('百', 'seratus', 'ヒャク', '—', 6, '百円|ひゃくえん|100 yen; 三百|さんびゃく|300'),
    k('千', 'seribu', 'セン', 'ち', 3, '千円|せんえん|1000 yen; 三千|さんぜん|3000'),
    k('万', 'sepuluh ribu', 'マン', '—', 3, '一万|いちまん|10.000; 万円|まんえん|10.000 yen'),
    k('円', 'yen / lingkaran', 'エン', 'まる(い)', 4, '百円|ひゃくえん|100 yen; 円|えん|yen')
  ],
  /* k2 — alam & hari */
  ...[
    k('日', 'hari / matahari', 'ニチ・ジツ', 'ひ・か', 4, '日曜日|にちようび|Minggu; 今日|きょう|hari ini'),
    k('月', 'bulan', 'ゲツ・ガツ', 'つき', 4, '月曜日|げつようび|Senin; 一月|いちがつ|Januari'),
    k('火', 'api', 'カ', 'ひ', 4, '火曜日|かようび|Selasa; 火|ひ|api'),
    k('水', 'air', 'スイ', 'みず', 4, '水曜日|すいようび|Rabu; 水|みず|air'),
    k('木', 'pohon / kayu', 'モク・ボク', 'き', 4, '木曜日|もくようび|Kamis; 木|き|pohon'),
    k('金', 'emas / uang', 'キン・コン', 'かね', 8, '金曜日|きんようび|Jumat; お金|おかね|uang'),
    k('土', 'tanah', 'ド・ト', 'つち', 3, '土曜日|どようび|Sabtu; 土|つち|tanah'),
    k('山', 'gunung', 'サン', 'やま', 3, '山|やま|gunung; 富士山|ふじさん|Gunung Fuji'),
    k('川', 'sungai', 'セン', 'かわ', 3, '川|かわ|sungai; 小川|おがわ|sungai kecil'),
    k('花', 'bunga', 'カ', 'はな', 7, '花|はな|bunga; 花見|はなみ|melihat bunga'),
    k('天', 'langit', 'テン', 'あめ・あま', 4, '天気|てんき|cuaca; 天ぷら|てんぷら|tempura'),
    k('気', 'semangat / udara', 'キ・ケ', '—', 6, '天気|てんき|cuaca; 元気|げんき|sehat'),
    k('雨', 'hujan', 'ウ', 'あめ', 8, '雨|あめ|hujan; 大雨|おおあめ|hujan lebat')
  ],
  /* k3 — manusia */
  ...[
    k('人', 'orang', 'ジン・ニン', 'ひと', 2, '日本人|にほんじん|orang Jepang; 三人|さんにん|tiga orang'),
    k('子', 'anak', 'シ・ス', 'こ', 3, '子ども|こども|anak; 女の子|おんなのこ|anak perempuan'),
    k('女', 'perempuan', 'ジョ', 'おんな', 3, '女|おんな|perempuan; 女の人|おんなのひと|wanita'),
    k('男', 'laki-laki', 'ダン', 'おとこ', 7, '男|おとこ|laki-laki; 男の子|おとこのこ|anak laki-laki'),
    k('父', 'ayah', 'フ', 'ちち', 4, '父|ちち|ayah (saya); お父さん|おとうさん|ayah (orang lain)'),
    k('母', 'ibu', 'ボ', 'はは', 5, '母|はは|ibu (saya); お母さん|おかあさん|ibu (orang lain)'),
    k('友', 'teman', 'ユウ', 'とも', 4, '友だち|ともだち|teman; 友人|ゆうじん|kawan'),
    k('先', 'dulu / sebelumnya', 'セン', 'さき', 6, '先生|せんせい|guru; 先月|せんげつ|bulan lalu'),
    k('生', 'lahir / hidup', 'セイ・ショウ', 'う(まれる)・い(きる)', 5, '学生|がくせい|pelajar; 生まれる|うまれる|lahir'),
    k('名', 'nama', 'メイ', 'な', 6, '名前|なまえ|nama; 有名|ゆうめい|terkenal'),
    k('目', 'mata', 'モク', 'め', 5, '目|め|mata; 二つ目|ふたつめ|yang kedua'),
    k('口', 'mulut', 'コウ', 'くち', 3, '口|くち|mulut; 出口|でぐち|pintu keluar'),
    k('手', 'tangan', 'シュ', 'て', 4, '手|て|tangan; 上手|じょうず|pandai'),
    k('足', 'kaki', 'ソク', 'あし', 7, '足|あし|kaki; 足りる|たりる|cukup'),
    k('耳', 'telinga', 'ジ', 'みみ', 6, '耳|みみ|telinga; 耳鼻科|じびか|THT')
  ],
  /* k4 — ukuran & arah */
  ...[
    k('大', 'besar', 'ダイ・タイ', 'おお(きい)', 3, '大きい|おおきい|besar; 大学|だいがく|universitas'),
    k('小', 'kecil', 'ショウ', 'ちい(さい)', 3, '小さい|ちいさい|kecil; 小学校|しょうがっこう|SD'),
    k('中', 'tengah / dalam', 'チュウ', 'なか', 4, '中|なか|dalam; 中国|ちゅうごく|Tiongkok'),
    k('上', 'atas', 'ジョウ', 'うえ・あ(がる)', 3, '上|うえ|atas; 上手|じょうず|pandai'),
    k('下', 'bawah', 'カ・ゲ', 'した・さ(がる)', 3, '下|した|bawah; 下手|へた|tidak pandai'),
    k('右', 'kanan', 'ウ・ユウ', 'みぎ', 5, '右|みぎ|kanan; 右手|みぎて|tangan kanan'),
    k('左', 'kiri', 'サ', 'ひだり', 5, '左|ひだり|kiri; 左手|ひだりて|tangan kiri'),
    k('前', 'depan / sebelum', 'ゼン', 'まえ', 9, '前|まえ|depan; 名前|なまえ|nama'),
    k('後', 'belakang / sesudah', 'ゴ・コウ', 'うし(ろ)・あと', 9, '後ろ|うしろ|belakang; 午後|ごご|siang/sore'),
    k('外', 'luar', 'ガイ・ゲ', 'そと', 5, '外|そと|luar; 外国|がいこく|luar negeri'),
    k('高', 'tinggi / mahal', 'コウ', 'たか(い)', 10, '高い|たかい|tinggi/mahal; 高校|こうこう|SMA'),
    k('安', 'murah / tenteram', 'アン', 'やす(い)', 6, '安い|やすい|murah; 安心|あんしん|lega'),
    k('新', 'baru', 'シン', 'あたら(しい)', 13, '新しい|あたらしい|baru; 新聞|しんぶん|koran'),
    k('古', 'tua / lama', 'コ', 'ふる(い)', 5, '古い|ふるい|tua/lama; 中古|ちゅうこ|bekas'),
    k('長', 'panjang', 'チョウ', 'なが(い)', 8, '長い|ながい|panjang; 社長|しゃちょう|direktur'),
    k('白', 'putih', 'ハク', 'しろ(い)', 5, '白い|しろい|putih; 白|しろ|putih')
  ],
  /* k5 — waktu */
  ...[
    k('時', 'waktu / jam', 'ジ', 'とき', 10, '三時|さんじ|jam 3; 時々|ときどき|kadang-kadang'),
    k('分', 'menit / paham', 'フン・ブン', 'わ(かる)', 4, '五分|ごふん|5 menit; 分かる|わかる|mengerti'),
    k('半', 'setengah', 'ハン', 'なか(ば)', 5, '三時半|さんじはん|jam 3.30; 半分|はんぶん|setengah'),
    k('今', 'sekarang', 'コン・キン', 'いま', 4, '今|いま|sekarang; 今日|きょう|hari ini'),
    k('毎', 'setiap', 'マイ', '—', 6, '毎日|まいにち|setiap hari; 毎週|まいしゅう|setiap minggu'),
    k('週', 'minggu', 'シュウ', '—', 11, '今週|こんしゅう|minggu ini; 毎週|まいしゅう|setiap minggu'),
    k('年', 'tahun', 'ネン', 'とし', 6, '去年|きょねん|tahun lalu; 来年|らいねん|tahun depan'),
    k('間', 'antara / jarak', 'カン・ケン', 'あいだ・ま', 12, '時間|じかん|waktu; 一週間|いっしゅうかん|seminggu'),
    k('午', 'tengah hari', 'ゴ', '—', 4, '午前|ごぜん|pagi; 午後|ごご|sore')
  ],
  /* k6 — kata kerja */
  ...[
    k('来', 'datang', 'ライ', 'く(る)', 7, '来る|くる|datang; 来月|らいげつ|bulan depan'),
    k('行', 'pergi', 'コウ・ギョウ', 'い(く)・おこな(う)', 6, '行く|いく|pergi; 銀行|ぎんこう|bank'),
    k('出', 'keluar', 'シュツ', 'で(る)・だ(す)', 5, '出る|でる|keluar; 出口|でぐち|pintu keluar'),
    k('入', 'masuk', 'ニュウ', 'い(る)・はい(る)', 2, '入る|はいる|masuk; 入口|いりぐち|pintu masuk'),
    k('見', 'melihat', 'ケン', 'み(る)', 7, '見る|みる|melihat; 見せる|みせる|menunjukkan'),
    k('食', 'makan', 'ショク', 'た(べる)', 9, '食べる|たべる|makan; 食事|しょくじ|makan'),
    k('飲', 'minum', 'イン', 'の(む)', 12, '飲む|のむ|minum; 飲み物|のみもの|minuman'),
    k('買', 'membeli', 'バイ', 'か(う)', 12, '買う|かう|membeli; 買い物|かいもの|belanja'),
    k('休', 'istirahat / libur', 'キュウ', 'やす(む)', 6, '休む|やすむ|istirahat; 休み|やすみ|libur'),
    k('立', 'berdiri', 'リツ', 'た(つ)', 5, '立つ|たつ|berdiri; 国立|こくりつ|nasional'),
    k('言', 'berkata', 'ゲン', 'い(う)', 7, '言う|いう|berkata; 言葉|ことば|kata')
  ],
  /* k7 — sekolah */
  ...[
    k('学', 'belajar', 'ガク', 'まな(ぶ)', 8, '学生|がくせい|pelajar; 大学|だいがく|universitas'),
    k('校', 'sekolah', 'コウ', '—', 10, '学校|がっこう|sekolah; 高校|こうこう|SMA'),
    k('読', 'membaca', 'ドク', 'よ(む)', 14, '読む|よむ|membaca; 読書|どくしょ|membaca buku'),
    k('書', 'menulis', 'ショ', 'か(く)', 10, '書く|かく|menulis; 辞書|じしょ|kamus'),
    k('話', 'bicara', 'ワ', 'はな(す)', 13, '話す|はなす|berbicara; 電話|でんわ|telepon'),
    k('聞', 'mendengar / bertanya', 'ブン', 'き(く)', 14, '聞く|きく|mendengar; 新聞|しんぶん|koran'),
    k('語', 'bahasa', 'ゴ', 'かた(る)', 14, '日本語|にほんご|bahasa Jepang; 英語|えいご|bahasa Inggris'),
    k('本', 'buku / asal', 'ホン', 'もと', 5, '本|ほん|buku; 日本|にほん|Jepang'),
    k('会', 'bertemu', 'カイ', 'あ(う)', 6, '会う|あう|bertemu; 会社|かいしゃ|perusahaan'),
    k('社', 'perusahaan / kuil', 'シャ', 'やしろ', 7, '会社|かいしゃ|perusahaan; 社長|しゃちょう|direktur'),
    k('国', 'negara', 'コク', 'くに', 8, '国|くに|negara; 外国|がいこく|luar negeri'),
    k('何', 'apa', 'カ', 'なに・なん', 7, '何|なに|apa; 何時|なんじ|jam berapa')
  ],
  /* k8 — tempat & benda */
  ...[
    k('駅', 'stasiun', 'エキ', '—', 14, '駅|えき|stasiun; 駅前|えきまえ|depan stasiun'),
    k('車', 'mobil / kendaraan', 'シャ', 'くるま', 7, '車|くるま|mobil; 電車|でんしゃ|kereta listrik'),
    k('電', 'listrik', 'デン', '—', 13, '電話|でんわ|telepon; 電車|でんしゃ|kereta listrik'),
    k('店', 'toko', 'テン', 'みせ', 8, '店|みせ|toko; 店員|てんいん|pegawai toko'),
    k('道', 'jalan', 'ドウ', 'みち', 12, '道|みち|jalan; 歩道|ほどう|trotoar'),
    k('魚', 'ikan', 'ギョ', 'さかな', 11, '魚|さかな|ikan; 金魚|きんぎょ|ikan mas'),
    k('東', 'timur', 'トウ', 'ひがし', 8, '東|ひがし|timur; 東京|とうきょう|Tokyo'),
    k('西', 'barat', 'セイ・サイ', 'にし', 6, '西|にし|barat; 西口|にしぐち|pintu barat'),
    k('南', 'selatan', 'ナン', 'みなみ', 9, '南|みなみ|selatan; 南口|みなみぐち|pintu selatan'),
    k('北', 'utara', 'ホク', 'きた', 5, '北|きた|utara; 北海道|ほっかいどう|Hokkaido')
  ]
];

/* Set tiap kanji sesuai urutan array di atas (jumlah per set). */
(function assignKanjiSets() {
  const counts = [14, 13, 15, 16, 9, 11, 12, 10];
  let idx = 0;
  KANJI_SETS.forEach((set, i) => {
    set.chars = KANJI.slice(idx, idx + counts[i]);
    idx += counts[i];
  });
})();
