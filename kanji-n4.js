/* =========================================================
   Kanji N4 (108 karakter). Memakai helper k() dari kanji-n5.js.
   ========================================================= */
'use strict';

(function addKanjiN4() {
  KANJI_SETS.forEach((s) => { s.level = s.level || 'n5'; });

  const sets = [
    {
      id: 'n4k1', title: 'Keluarga & orang', desc: 'Saya, rumah, keluarga, kakak, adik.',
      chars: [
        k('私', 'saya / pribadi', 'シ', 'わたし', 7, '私|わたし|saya; 私立|しりつ|swasta'),
        k('家', 'rumah / keluarga', 'カ・ケ', 'いえ・うち', 10, '家|いえ|rumah; 家族|かぞく|keluarga'),
        k('族', 'suku / keluarga', 'ゾク', '—', 11, '家族|かぞく|keluarga; 民族|みんぞく|bangsa'),
        k('兄', 'kakak laki-laki', 'ケイ', 'あに', 5, '兄|あに|kakak laki-laki (saya); お兄さん|おにいさん|kakak (orang lain)'),
        k('姉', 'kakak perempuan', 'シ', 'あね', 8, '姉|あね|kakak perempuan (saya); お姉さん|おねえさん|kakak (orang lain)'),
        k('弟', 'adik laki-laki', 'テイ・ダイ', 'おとうと', 7, '弟|おとうと|adik laki-laki; 兄弟|きょうだい|saudara'),
        k('妹', 'adik perempuan', 'マイ', 'いもうと', 8, '妹|いもうと|adik perempuan; 姉妹|しまい|saudari'),
        k('親', 'orang tua', 'シン', 'おや', 16, '親|おや|orang tua; 両親|りょうしん|kedua orang tua'),
        k('主', 'utama / tuan', 'シュ', 'ぬし', 5, '主人|しゅじん|suami/tuan; 主に|おもに|terutama'),
        k('夫', 'suami', 'フ・フウ', 'おっと', 4, '夫|おっと|suami; 夫婦|ふうふ|suami istri')
      ]
    },
    {
      id: 'n4k2', title: 'Tubuh & kesehatan', desc: 'Tubuh, kepala, wajah, penyakit, dokter.',
      chars: [
        k('体', 'tubuh', 'タイ', 'からだ', 7, '体|からだ|tubuh; 体育|たいいく|olahraga'),
        k('頭', 'kepala', 'トウ・ズ', 'あたま', 16, '頭|あたま|kepala; 頭痛|ずつう|sakit kepala'),
        k('顔', 'wajah', 'ガン', 'かお', 18, '顔|かお|wajah; 洗顔|せんがん|mencuci muka'),
        k('心', 'hati', 'シン', 'こころ', 4, '心|こころ|hati; 安心|あんしん|lega'),
        k('力', 'tenaga', 'リョク・リキ', 'ちから', 2, '力|ちから|tenaga; 力持ち|ちからもち|kuat'),
        k('病', 'sakit', 'ビョウ・ヘイ', 'や(む)', 10, '病気|びょうき|sakit; 病院|びょういん|rumah sakit'),
        k('院', 'lembaga / RS', 'イン', '—', 10, '病院|びょういん|rumah sakit; 大学院|だいがくいん|pascasarjana'),
        k('医', 'dokter / medis', 'イ', '—', 7, '医者|いしゃ|dokter; 医学|いがく|ilmu kedokteran'),
        k('薬', 'obat', 'ヤク', 'くすり', 16, '薬|くすり|obat; 薬局|やっきょく|apotek'),
        k('者', 'orang (pelaku)', 'シャ', 'もの', 8, '医者|いしゃ|dokter; 学者|がくしゃ|cendekiawan')
      ]
    },
    {
      id: 'n4k3', title: 'Alam & musim', desc: 'Langit, laut, angin, musim, hutan.',
      chars: [
        k('空', 'langit / kosong', 'クウ', 'そら・あ(く)', 8, '空|そら|langit; 空港|くうこう|bandara'),
        k('海', 'laut', 'カイ', 'うみ', 9, '海|うみ|laut; 海外|かいがい|luar negeri'),
        k('風', 'angin', 'フウ', 'かぜ', 9, '風|かぜ|angin; 台風|たいふう|topan'),
        k('雪', 'salju', 'セツ', 'ゆき', 11, '雪|ゆき|salju; 大雪|おおゆき|salju lebat'),
        k('春', 'musim semi', 'シュン', 'はる', 9, '春|はる|musim semi; 春休み|はるやすみ|libur musim semi'),
        k('夏', 'musim panas', 'カ', 'なつ', 10, '夏|なつ|musim panas; 夏休み|なつやすみ|libur musim panas'),
        k('秋', 'musim gugur', 'シュウ', 'あき', 9, '秋|あき|musim gugur; 秋風|あきかぜ|angin musim gugur'),
        k('冬', 'musim dingin', 'トウ', 'ふゆ', 5, '冬|ふゆ|musim dingin; 冬休み|ふゆやすみ|libur musim dingin'),
        k('森', 'hutan lebat', 'シン', 'もり', 12, '森|もり|hutan; 森林|しんりん|hutan'),
        k('林', 'hutan kecil', 'リン', 'はやし', 8, '林|はやし|hutan kecil; 小林|こばやし|Kobayashi'),
        k('地', 'tanah / bumi', 'チ・ジ', '—', 6, '地図|ちず|peta; 地下鉄|ちかてつ|kereta bawah tanah'),
        k('野', 'ladang', 'ヤ', 'の', 11, '野菜|やさい|sayur; 野球|やきゅう|bisbol')
      ]
    },
    {
      id: 'n4k4', title: 'Kata kerja 1', desc: 'Berpikir, tahu, memakai, membuat, menunggu.',
      chars: [
        k('思', 'berpikir', 'シ', 'おも(う)', 9, '思う|おもう|berpikir; 思い出|おもいで|kenangan'),
        k('知', 'tahu', 'チ', 'し(る)', 8, '知る|しる|tahu; 知り合い|しりあい|kenalan'),
        k('使', 'memakai', 'シ', 'つか(う)', 8, '使う|つかう|memakai; 大使館|たいしかん|kedutaan'),
        k('作', 'membuat', 'サク・サ', 'つく(る)', 7, '作る|つくる|membuat; 作文|さくぶん|karangan'),
        k('待', 'menunggu', 'タイ', 'ま(つ)', 9, '待つ|まつ|menunggu; 招待|しょうたい|undangan'),
        k('持', 'membawa / memiliki', 'ジ', 'も(つ)', 9, '持つ|もつ|membawa; 気持ち|きもち|perasaan'),
        k('教', 'mengajar', 'キョウ', 'おし(える)', 11, '教える|おしえる|mengajar; 教室|きょうしつ|ruang kelas'),
        k('歩', 'berjalan', 'ホ・ブ', 'ある(く)', 8, '歩く|あるく|berjalan; 散歩|さんぽ|jalan-jalan'),
        k('走', 'berlari', 'ソウ', 'はし(る)', 7, '走る|はしる|berlari; 競走|きょうそう|lomba lari'),
        k('乗', 'menaiki', 'ジョウ', 'の(る)', 9, '乗る|のる|naik; 乗り物|のりもの|kendaraan'),
        k('開', 'membuka', 'カイ', 'ひら(く)・あ(ける)', 12, '開ける|あける|membuka; 開く|あく|terbuka'),
        k('閉', 'menutup', 'ヘイ', 'し(める)', 11, '閉める|しめる|menutup; 閉店|へいてん|toko tutup'),
        k('止', 'berhenti', 'シ', 'と(まる)・と(める)', 4, '止まる|とまる|berhenti; 中止|ちゅうし|dibatalkan'),
        k('死', 'mati', 'シ', 'し(ぬ)', 6, '死ぬ|しぬ|meninggal; 死亡|しぼう|kematian'),
        k('泳', 'berenang', 'エイ', 'およ(ぐ)', 8, '泳ぐ|およぐ|berenang; 水泳|すいえい|renang')
      ]
    },
    {
      id: 'n4k5', title: 'Kata kerja 2', desc: 'Berangkat, tiba, bangun, tidur, mencuci, memotong.',
      chars: [
        k('発', 'berangkat / memancarkan', 'ハツ', '—', 9, '出発|しゅっぱつ|berangkat; 発音|はつおん|pelafalan'),
        k('着', 'tiba / memakai', 'チャク', 'つ(く)・き(る)', 12, '着く|つく|tiba; 着物|きもの|kimono'),
        k('起', 'bangun', 'キ', 'お(きる)', 10, '起きる|おきる|bangun; 早起き|はやおき|bangun pagi'),
        k('寝', 'tidur', 'シン', 'ね(る)', 13, '寝る|ねる|tidur; 昼寝|ひるね|tidur siang'),
        k('洗', 'mencuci', 'セン', 'あら(う)', 9, '洗う|あらう|mencuci; 手洗い|てあらい|mencuci tangan'),
        k('切', 'memotong', 'セツ', 'き(る)', 4, '切る|きる|memotong; 大切|たいせつ|penting'),
        k('送', 'mengirim', 'ソウ', 'おく(る)', 9, '送る|おくる|mengirim; 送料|そうりょう|ongkos kirim'),
        k('貸', 'meminjamkan', 'タイ', 'か(す)', 12, '貸す|かす|meminjamkan; 貸出|かしだし|peminjaman'),
        k('借', 'meminjam', 'シャク', 'か(りる)', 10, '借りる|かりる|meminjam; 借金|しゃっきん|utang'),
        k('帰', 'pulang', 'キ', 'かえ(る)', 10, '帰る|かえる|pulang; 帰国|きこく|pulang ke negara')
      ]
    },
    {
      id: 'n4k6', title: 'Sifat & kata abstrak', desc: 'Banyak, sedikit, cepat, dekat, jauh, kuat.',
      chars: [
        k('多', 'banyak', 'タ', 'おお(い)', 6, '多い|おおい|banyak; 多分|たぶん|mungkin'),
        k('少', 'sedikit', 'ショウ', 'すく(ない)・すこ(し)', 4, '少ない|すくない|sedikit; 少し|すこし|sedikit'),
        k('早', 'cepat / pagi', 'ソウ', 'はや(い)', 6, '早い|はやい|cepat/awal; 早朝|そうちょう|pagi buta'),
        k('近', 'dekat', 'キン', 'ちか(い)', 7, '近い|ちかい|dekat; 近所|きんじょ|tetangga'),
        k('遠', 'jauh', 'エン', 'とお(い)', 13, '遠い|とおい|jauh; 遠足|えんそく|darmawisata'),
        k('重', 'berat', 'ジュウ', 'おも(い)', 9, '重い|おもい|berat; 重要|じゅうよう|penting'),
        k('軽', 'ringan', 'ケイ', 'かる(い)', 12, '軽い|かるい|ringan; 軽食|けいしょく|makanan ringan'),
        k('強', 'kuat', 'キョウ', 'つよ(い)', 11, '強い|つよい|kuat; 勉強|べんきょう|belajar'),
        k('弱', 'lemah', 'ジャク', 'よわ(い)', 10, '弱い|よわい|lemah; 弱点|じゃくてん|kelemahan'),
        k('明', 'terang', 'メイ', 'あか(るい)', 8, '明るい|あかるい|terang; 説明|せつめい|penjelasan'),
        k('暗', 'gelap', 'アン', 'くら(い)', 13, '暗い|くらい|gelap; 暗記|あんき|menghafal'),
        k('悪', 'buruk', 'アク', 'わる(い)', 11, '悪い|わるい|buruk; 悪口|わるぐち|ejekan'),
        k('正', 'benar', 'セイ・ショウ', 'ただ(しい)', 5, '正しい|ただしい|benar; 正月|しょうがつ|tahun baru'),
        k('同', 'sama', 'ドウ', 'おな(じ)', 6, '同じ|おなじ|sama; 同時|どうじ|bersamaan'),
        k('色', 'warna', 'ショク・シキ', 'いろ', 6, '色|いろ|warna; 茶色|ちゃいろ|cokelat')
      ]
    },
    {
      id: 'n4k7', title: 'Tempat & kota', desc: 'Toko, ruangan, kota, desa, provinsi.',
      chars: [
        k('屋', 'toko / atap', 'オク', 'や', 9, '本屋|ほんや|toko buku; 部屋|へや|kamar'),
        k('室', 'ruangan', 'シツ', 'むろ', 9, '教室|きょうしつ|ruang kelas; 会議室|かいぎしつ|ruang rapat'),
        k('町', 'kota kecil', 'チョウ', 'まち', 7, '町|まち|kota; 町長|ちょうちょう|kepala kota'),
        k('村', 'desa', 'ソン', 'むら', 7, '村|むら|desa; 村人|むらびと|penduduk desa'),
        k('市', 'kota (besar)', 'シ', 'いち', 5, '市|し|kota; 市場|いちば|pasar'),
        k('京', 'ibu kota', 'キョウ', '—', 8, '東京|とうきょう|Tokyo; 京都|きょうと|Kyoto'),
        k('都', 'ibu kota / metropolis', 'ト・ツ', 'みやこ', 11, '都会|とかい|kota besar; 都合|つごう|kondisi'),
        k('県', 'prefektur', 'ケン', '—', 9, '県|けん|prefektur; 県庁|けんちょう|kantor prefektur'),
        k('場', 'tempat', 'ジョウ', 'ば', 12, '場所|ばしょ|tempat; 駐車場|ちゅうしゃじょう|tempat parkir'),
        k('所', 'tempat', 'ショ', 'ところ', 8, '所|ところ|tempat; 台所|だいどころ|dapur'),
        k('館', 'gedung', 'カン', '—', 16, '図書館|としょかん|perpustakaan; 映画館|えいがかん|bioskop'),
        k('図', 'gambar / peta', 'ズ・ト', 'はか(る)', 7, '地図|ちず|peta; 図書館|としょかん|perpustakaan'),
        k('字', 'huruf', 'ジ', 'あざ', 6, '字|じ|huruf; 漢字|かんじ|kanji'),
        k('文', 'kalimat / tulisan', 'ブン・モン', 'ふみ', 4, '文|ぶん|kalimat; 作文|さくぶん|karangan'),
        k('英', 'Inggris', 'エイ', '—', 8, '英語|えいご|bahasa Inggris; 英国|えいこく|Inggris')
      ]
    },
    {
      id: 'n4k8', title: 'Pekerjaan & makanan', desc: 'Pekerjaan, barang, bahan makanan.',
      chars: [
        k('仕', 'melayani / bekerja', 'シ', 'つか(える)', 5, '仕事|しごと|pekerjaan; 仕方|しかた|cara'),
        k('事', 'hal / urusan', 'ジ', 'こと', 8, '仕事|しごと|pekerjaan; 食事|しょくじ|makan'),
        k('用', 'menggunakan / urusan', 'ヨウ', 'もち(いる)', 5, '用事|ようじ|urusan; 使用|しよう|penggunaan'),
        k('業', 'usaha / pekerjaan', 'ギョウ', 'わざ', 13, '授業|じゅぎょう|pelajaran; 卒業|そつぎょう|lulus'),
        k('品', 'barang', 'ヒン', 'しな', 9, '食品|しょくひん|makanan; 品物|しなもの|barang'),
        k('物', 'benda', 'ブツ・モツ', 'もの', 8, '買い物|かいもの|belanja; 食べ物|たべもの|makanan'),
        k('料', 'biaya / bahan', 'リョウ', '—', 10, '料理|りょうり|masakan; 料金|りょうきん|tarif'),
        k('理', 'prinsip / mengatur', 'リ', 'ことわり', 11, '料理|りょうり|masakan; 理由|りゆう|alasan'),
        k('茶', 'teh', 'チャ・サ', '—', 9, 'お茶|おちゃ|teh; 喫茶店|きっさてん|kafe'),
        k('肉', 'daging', 'ニク', '—', 6, '肉|にく|daging; 牛肉|ぎゅうにく|daging sapi'),
        k('米', 'beras', 'ベイ・マイ', 'こめ', 6, '米|こめ|beras; 白米|はくまい|beras putih'),
        k('飯', 'nasi / makan', 'ハン', 'めし', 12, 'ご飯|ごはん|nasi; 朝ご飯|あさごはん|sarapan')
      ]
    },
    {
      id: 'n4k9', title: 'Pakaian & hiburan', desc: 'Pakaian, kertas, foto, film, musik.',
      chars: [
        k('洋', 'Barat / samudra', 'ヨウ', '—', 9, '洋服|ようふく|pakaian Barat; 西洋|せいよう|Barat'),
        k('服', 'pakaian', 'フク', '—', 8, '服|ふく|pakaian; 制服|せいふく|seragam'),
        k('紙', 'kertas', 'シ', 'かみ', 10, '紙|かみ|kertas; 手紙|てがみ|surat'),
        k('写', 'menyalin / memotret', 'シャ', 'うつ(す)', 5, '写真|しゃしん|foto; 写す|うつす|menyalin'),
        k('真', 'sebenarnya', 'シン', 'ま', 10, '写真|しゃしん|foto; 真ん中|まんなか|tengah'),
        k('映', 'memantulkan / menayangkan', 'エイ', 'うつ(る)', 9, '映画|えいが|film; 映画館|えいがかん|bioskop'),
        k('画', 'gambar', 'ガ・カク', '—', 8, '映画|えいが|film; 漫画|まんが|komik'),
        k('音', 'bunyi', 'オン・イン', 'おと・ね', 9, '音|おと|suara; 音楽|おんがく|musik'),
        k('楽', 'senang / musik', 'ガク・ラク', 'たの(しい)', 13, '楽しい|たのしい|menyenangkan; 音楽|おんがく|musik'),
        k('歌', 'lagu', 'カ', 'うた・うた(う)', 14, '歌|うた|lagu; 歌手|かしゅ|penyanyi')
      ]
    }
  ];

  sets.forEach((set) => {
    set.level = 'n4';
    KANJI.push(...set.chars);
    KANJI_SETS.push(set);
  });
})();
