/* =========================================================
   Nihongo Dojo — Kurikulum
   Struktur: Level (N5 → N1) → Modul → Pelajaran → Kosakata
   Setiap kata: jp (kanji/penulisan), kana (cara baca),
   romaji (latin), id (arti bahasa Indonesia).
   ========================================================= */

const vocab = (jp, kana, romaji, id) => ({ jp, kana, romaji, id });

const CURRICULUM = [
  /* ============================ N5 ============================ */
  {
    id: 'n5',
    level: 'N5',
    name: 'Pemula',
    tagline: 'Kana, sapaan, angka, dan aktivitas sehari-hari.',
    color: '#3f7d5b',
    modules: [
      {
        id: 'n5m1',
        title: 'Sapaan & Jati Diri',
        desc: 'Fondasi pertama: menyapa, memperkenalkan diri, dan frasa pembuka.',
        lessons: [
          {
            id: 'n5m1l1',
            title: 'Salam Harian',
            items: [
              vocab('おはよう', 'おはよう', 'ohayou', 'selamat pagi (akrab)'),
              vocab('こんにちは', 'こんにちは', 'konnichiwa', 'selamat siang'),
              vocab('こんばんは', 'こんばんは', 'konbanwa', 'selamat malam'),
              vocab('さようなら', 'さようなら', 'sayounara', 'selamat tinggal'),
              vocab('ありがとう', 'ありがとう', 'arigatou', 'terima kasih'),
              vocab('すみません', 'すみません', 'sumimasen', 'permisi; maaf'),
              vocab('はい', 'はい', 'hai', 'ya'),
              vocab('いいえ', 'いいえ', 'iie', 'tidak'),
              vocab('おやすみなさい', 'おやすみなさい', 'oyasuminasai', 'selamat tidur'),
              vocab('はじめまして', 'はじめまして', 'hajimemashite', 'senang berkenalan')
            ]
          },
          {
            id: 'n5m1l2',
            title: 'Memperkenalkan Diri',
            items: [
              vocab('私', 'わたし', 'watashi', 'saya'),
              vocab('名前', 'なまえ', 'namae', 'nama'),
              vocab('学生', 'がくせい', 'gakusei', 'pelajar; mahasiswa'),
              vocab('先生', 'せんせい', 'sensei', 'guru'),
              vocab('日本人', 'にほんじん', 'nihonjin', 'orang Jepang'),
              vocab('インドネシア人', 'インドネシアじん', 'indoneshiajin', 'orang Indonesia'),
              vocab('です', 'です', 'desu', 'adalah (kopula sopan)'),
              vocab('よろしく', 'よろしく', 'yoroshiku', 'mohon bantuannya')
            ]
          },
          {
            id: 'n5m1l3',
            title: 'Frasa Perkenalan',
            items: [
              vocab('はじめまして、よろしくお願いします。', 'はじめまして、よろしくおねがいします。', 'hajimemashite, yoroshiku onegaishimasu', 'Senang berkenalan, mohon bantuannya.'),
              vocab('お名前は何ですか。', 'おなまえはなんですか。', 'onamae wa nan desu ka', 'Siapa nama Anda?'),
              vocab('私は学生です。', 'わたしはがくせいです。', 'watashi wa gakusei desu', 'Saya pelajar.'),
              vocab('日本語を勉強しています。', 'にほんごをべんきょうしています。', 'nihongo o benkyou shite imasu', 'Saya sedang belajar bahasa Jepang.'),
              vocab('もう一度お願いします。', 'もういちどおねがいします。', 'mou ichido onegaishimasu', 'Tolong ulangi sekali lagi.'),
              vocab('ゆっくり話してください。', 'ゆっくりはなしてください。', 'yukkuri hanashite kudasai', 'Tolong bicara pelan-pelan.')
            ]
          }
        ]
      },
      {
        id: 'n5m2',
        title: 'Angka, Waktu & Hari',
        desc: 'Berhitung, menyebut jam, dan menandai waktu dalam percakapan.',
        lessons: [
          {
            id: 'n5m2l1',
            title: 'Angka 1–10',
            items: [
              vocab('一', 'いち', 'ichi', 'satu'),
              vocab('二', 'に', 'ni', 'dua'),
              vocab('三', 'さん', 'san', 'tiga'),
              vocab('四', 'よん', 'yon', 'empat'),
              vocab('五', 'ご', 'go', 'lima'),
              vocab('六', 'ろく', 'roku', 'enam'),
              vocab('七', 'なな', 'nana', 'tujuh'),
              vocab('八', 'はち', 'hachi', 'delapan'),
              vocab('九', 'きゅう', 'kyuu', 'sembilan'),
              vocab('十', 'じゅう', 'juu', 'sepuluh')
            ]
          },
          {
            id: 'n5m2l2',
            title: 'Waktu & Hari',
            items: [
              vocab('今', 'いま', 'ima', 'sekarang'),
              vocab('時', 'じ', 'ji', 'jam (satuan waktu)'),
              vocab('分', 'ふん', 'fun', 'menit'),
              vocab('朝', 'あさ', 'asa', 'pagi'),
              vocab('昼', 'ひる', 'hiru', 'siang'),
              vocab('夜', 'よる', 'yoru', 'malam'),
              vocab('今日', 'きょう', 'kyou', 'hari ini'),
              vocab('明日', 'あした', 'ashita', 'besok'),
              vocab('昨日', 'きのう', 'kinou', 'kemarin')
            ]
          }
        ]
      },
      {
        id: 'n5m3',
        title: 'Aktivitas & Makanan',
        desc: 'Kata kerja dasar dan benda yang muncul setiap hari.',
        lessons: [
          {
            id: 'n5m3l1',
            title: 'Kata Kerja Dasar',
            items: [
              vocab('食べる', 'たべる', 'taberu', 'makan'),
              vocab('飲む', 'のむ', 'nomu', 'minum'),
              vocab('行く', 'いく', 'iku', 'pergi'),
              vocab('来る', 'くる', 'kuru', 'datang'),
              vocab('見る', 'みる', 'miru', 'melihat'),
              vocab('聞く', 'きく', 'kiku', 'mendengar; bertanya'),
              vocab('話す', 'はなす', 'hanasu', 'berbicara'),
              vocab('読む', 'よむ', 'yomu', 'membaca'),
              vocab('書く', 'かく', 'kaku', 'menulis')
            ]
          },
          {
            id: 'n5m3l2',
            title: 'Makanan & Minuman',
            items: [
              vocab('水', 'みず', 'mizu', 'air'),
              vocab('ご飯', 'ごはん', 'gohan', 'nasi; makanan'),
              vocab('パン', 'パン', 'pan', 'roti'),
              vocab('お茶', 'おちゃ', 'ocha', 'teh'),
              vocab('コーヒー', 'コーヒー', 'koohii', 'kopi'),
              vocab('肉', 'にく', 'niku', 'daging'),
              vocab('魚', 'さかな', 'sakana', 'ikan'),
              vocab('野菜', 'やさい', 'yasai', 'sayur')
            ]
          }
        ]
      }
    ]
  },

  /* ============================ N4 ============================ */
  {
    id: 'n4',
    level: 'N4',
    name: 'Dasar',
    tagline: 'Belanja, arah, rutinitas, dan percakapan sosial.',
    color: '#2f6f8f',
    modules: [
      {
        id: 'n4m1',
        title: 'Kota & Belanja',
        desc: 'Menemukan tempat, menanyakan harga, dan bertransaksi.',
        lessons: [
          {
            id: 'n4m1l1',
            title: 'Tempat & Arah',
            items: [
              vocab('店', 'みせ', 'mise', 'toko'),
              vocab('駅', 'えき', 'eki', 'stasiun'),
              vocab('学校', 'がっこう', 'gakkou', 'sekolah'),
              vocab('病院', 'びょういん', 'byouin', 'rumah sakit'),
              vocab('銀行', 'ぎんこう', 'ginkou', 'bank'),
              vocab('右', 'みぎ', 'migi', 'kanan'),
              vocab('左', 'ひだり', 'hidari', 'kiri'),
              vocab('まっすぐ', 'まっすぐ', 'massugu', 'lurus'),
              vocab('交差点', 'こうさてん', 'kousaten', 'persimpangan')
            ]
          },
          {
            id: 'n4m1l2',
            title: 'Belanja & Harga',
            items: [
              vocab('いくら', 'いくら', 'ikura', 'berapa harganya'),
              vocab('高い', 'たかい', 'takai', 'mahal; tinggi'),
              vocab('安い', 'やすい', 'yasui', 'murah'),
              vocab('買う', 'かう', 'kau', 'membeli'),
              vocab('円', 'えん', 'en', 'yen'),
              vocab('レシート', 'レシート', 'reshiito', 'struk belanja'),
              vocab('袋', 'ふくろ', 'fukuro', 'kantong'),
              vocab('現金', 'げんきん', 'genkin', 'uang tunai')
            ]
          },
          {
            id: 'n4m1l3',
            title: 'Frasa Sehari-hari',
            items: [
              vocab('すみません、駅はどこですか。', 'すみません、えきはどこですか。', 'sumimasen, eki wa doko desu ka', 'Permisi, di mana stasiun?'),
              vocab('これはいくらですか。', 'これはいくらですか。', 'kore wa ikura desu ka', 'Ini berapa harganya?'),
              vocab('水をください。', 'みずをください。', 'mizu o kudasai', 'Tolong beri air.'),
              vocab('ちょっと待ってください。', 'ちょっとまってください。', 'chotto matte kudasai', 'Tolong tunggu sebentar.'),
              vocab('電車に乗り換えます。', 'でんしゃにのりかえます。', 'densha ni norikaemasu', 'Saya transit kereta.'),
              vocab('今日は忙しいです。', 'きょうはいそがしいです。', 'kyou wa isogashii desu', 'Hari ini saya sibuk.')
            ]
          }
        ]
      },
      {
        id: 'n4m2',
        title: 'Rutinitas & Perasaan',
        desc: 'Menceritakan kegiatan harian dan mengungkapkan sifat.',
        lessons: [
          {
            id: 'n4m2l1',
            title: 'Rutinitas Harian',
            items: [
              vocab('起きる', 'おきる', 'okiru', 'bangun tidur'),
              vocab('寝る', 'ねる', 'neru', 'tidur'),
              vocab('働く', 'はたらく', 'hataraku', 'bekerja'),
              vocab('休む', 'やすむ', 'yasumu', 'beristirahat'),
              vocab('勉強する', 'べんきょうする', 'benkyou suru', 'belajar'),
              vocab('会社', 'かいしゃ', 'kaisha', 'perusahaan'),
              vocab('電車', 'でんしゃ', 'densha', 'kereta listrik'),
              vocab('着く', 'つく', 'tsuku', 'tiba'),
              vocab('始まる', 'はじまる', 'hajimaru', 'dimulai')
            ]
          },
          {
            id: 'n4m2l2',
            title: 'Sifat & Perasaan',
            items: [
              vocab('大きい', 'おおきい', 'ookii', 'besar'),
              vocab('小さい', 'ちいさい', 'chiisai', 'kecil'),
              vocab('楽しい', 'たのしい', 'tanoshii', 'menyenangkan'),
              vocab('忙しい', 'いそがしい', 'isogashii', 'sibuk'),
              vocab('難しい', 'むずかしい', 'muzukashii', 'sulit'),
              vocab('簡単', 'かんたん', 'kantan', 'mudah; sederhana'),
              vocab('好き', 'すき', 'suki', 'suka'),
              vocab('嫌い', 'きらい', 'kirai', 'tidak suka'),
              vocab('元気', 'げんき', 'genki', 'sehat; bersemangat')
            ]
          }
        ]
      },
      {
        id: 'n4m3',
        title: 'Percakapan Sosial',
        desc: 'Di restoran dan saat menggunakan transportasi umum.',
        lessons: [
          {
            id: 'n4m3l1',
            title: 'Di Restoran',
            items: [
              vocab('注文', 'ちゅうもん', 'chuumon', 'pesanan; memesan'),
              vocab('メニュー', 'メニュー', 'menyuu', 'menu'),
              vocab('お会計', 'おかいけい', 'okaikei', 'tagihan; pembayaran'),
              vocab('おいしい', 'おいしい', 'oishii', 'lezat'),
              vocab('辛い', 'からい', 'karai', 'pedas'),
              vocab('いただきます', 'いただきます', 'itadakimasu', 'selamat makan (sebelum makan)'),
              vocab('ごちそうさま', 'ごちそうさま', 'gochisousama', 'terima kasih atas makanannya'),
              vocab('店員', 'てんいん', "ten'in", 'pelayan toko')
            ]
          },
          {
            id: 'n4m3l2',
            title: 'Transportasi',
            items: [
              vocab('切符', 'きっぷ', 'kippu', 'tiket'),
              vocab('乗り換え', 'のりかえ', 'norikae', 'transit; ganti kereta'),
              vocab('出口', 'でぐち', 'deguchi', 'pintu keluar'),
              vocab('入口', 'いりぐち', 'iriguchi', 'pintu masuk'),
              vocab('快速', 'かいそく', 'kaisoku', 'kereta cepat'),
              vocab('遅れる', 'おくれる', 'okureru', 'terlambat'),
              vocab('混む', 'こむ', 'komu', 'ramai; penuh'),
              vocab('降りる', 'おりる', 'oriru', 'turun (dari kendaraan)')
            ]
          }
        ]
      }
    ]
  },

  /* ============================ N3 ============================ */
  {
    id: 'n3',
    level: 'N3',
    name: 'Menengah',
    tagline: 'Dunia kerja, rencana, dan nuansa percakapan.',
    color: '#8a6d3b',
    modules: [
      {
        id: 'n3m1',
        title: 'Kehidupan & Pekerjaan',
        desc: 'Berbicara tentang pekerjaan, jadwal, dan komunikasi.',
        lessons: [
          {
            id: 'n3m1l1',
            title: 'Kerja & Jadwal',
            items: [
              vocab('会議', 'かいぎ', 'kaigi', 'rapat'),
              vocab('仕事', 'しごと', 'shigoto', 'pekerjaan'),
              vocab('予定', 'よてい', 'yotei', 'rencana; jadwal'),
              vocab('準備', 'じゅんび', 'junbi', 'persiapan'),
              vocab('報告', 'ほうこく', 'houkoku', 'laporan; melapor'),
              vocab('相談', 'そうだん', 'soudan', 'konsultasi; diskusi'),
              vocab('確認', 'かくにん', 'kakunin', 'konfirmasi; memeriksa'),
              vocab('締め切り', 'しめきり', 'shimekiri', 'tenggat waktu'),
              vocab('残業', 'ざんぎょう', 'zangyou', 'kerja lembur')
            ]
          },
          {
            id: 'n3m1l2',
            title: 'Rencana & Komunikasi',
            items: [
              vocab('経験', 'けいけん', 'keiken', 'pengalaman'),
              vocab('連絡', 'れんらく', 'renraku', 'menghubungi; kabar'),
              vocab('心配', 'しんぱい', 'shinpai', 'khawatir'),
              vocab('安心', 'あんしん', 'anshin', 'lega; tenang'),
              vocab('頑張る', 'がんばる', 'ganbaru', 'berusaha; semangat'),
              vocab('間に合う', 'まにあう', 'maniau', 'tiba tepat waktu'),
              vocab('断る', 'ことわる', 'kotowaru', 'menolak'),
              vocab('伝える', 'つたえる', 'tsutaeru', 'menyampaikan'),
              vocab('直す', 'なおす', 'naosu', 'memperbaiki')
            ]
          }
        ]
      },
      {
        id: 'n3m2',
        title: 'Nuansa Percakapan',
        desc: 'Ungkapan yang membuat percakapan terdengar alami.',
        lessons: [
          {
            id: 'n3m2l1',
            title: 'Ungkapan Sehari-hari',
            items: [
              vocab('たぶん', 'たぶん', 'tabun', 'mungkin'),
              vocab('もちろん', 'もちろん', 'mochiron', 'tentu saja'),
              vocab('やっぱり', 'やっぱり', 'yappari', 'ternyata; seperti dugaan'),
              vocab('ちょっと', 'ちょっと', 'chotto', 'sebentar; agak'),
              vocab('全然', 'ぜんぜん', 'zenzen', 'sama sekali (tidak)'),
              vocab('なるほど', 'なるほど', 'naruhodo', 'begitu ya'),
              vocab('つまり', 'つまり', 'tsumari', 'dengan kata lain'),
              vocab('例えば', 'たとえば', 'tatoeba', 'misalnya'),
              vocab('おかげで', 'おかげで', 'okage de', 'berkat')
            ]
          },
          {
            id: 'n3m2l2',
            title: 'Frasa Kerja',
            items: [
              vocab('会議は三時からです。', 'かいぎはさんじからです。', 'kaigi wa sanji kara desu', 'Rapat mulai jam tiga.'),
              vocab('資料を確認してください。', 'しりょうをかくにんしてください。', 'shiryou o kakunin shite kudasai', 'Tolong periksa dokumennya.'),
              vocab('明日までに連絡します。', 'あしたまでにれんらくします。', 'ashita made ni renraku shimasu', 'Saya akan menghubungi sebelum besok.'),
              vocab('手伝ってもらえますか。', 'てつだってもらえますか。', 'tetsudatte moraemasu ka', 'Bisa tolong bantu saya?'),
              vocab('予定が変わりました。', 'よていがかわりました。', 'yotei ga kawarimashita', 'Jadwalnya berubah.'),
              vocab('間に合うかどうか分かりません。', 'まにあうかどうかわかりません。', 'maniau ka dou ka wakarimasen', 'Saya tidak tahu apakah akan tepat waktu.')
            ]
          }
        ]
      },
      {
        id: 'n3m3',
        title: 'Hidup di Jepang',
        desc: 'Tempat tinggal, transportasi, dan kehidupan sehari-hari.',
        lessons: [
          {
            id: 'n3m3l1',
            title: 'Tinggal & Bepergian',
            items: [
              vocab('住む', 'すむ', 'sumu', 'tinggal; menetap'),
              vocab('引っ越し', 'ひっこし', 'hikkoshi', 'pindah rumah'),
              vocab('寮', 'りょう', 'ryou', 'asrama'),
              vocab('地下鉄', 'ちかてつ', 'chikatetsu', 'kereta bawah tanah'),
              vocab('窓口', 'まどぐち', 'madoguchi', 'loket layanan'),
              vocab('混んでいる', 'こんでいる', 'kondeiru', 'ramai; penuh'),
              vocab('待つ', 'まつ', 'matsu', 'menunggu'),
              vocab('近所', 'きんじょ', 'kinjo', 'lingkungan sekitar'),
              vocab('生活', 'せいかつ', 'seikatsu', 'kehidupan; kehidupan sehari-hari')
            ]
          }
        ]
      }
    ]
  },

  /* ============================ N2 ============================ */
  {
    id: 'n2',
    level: 'N2',
    name: 'Mahir',
    tagline: 'Bisnis, berita, opini, dan idiom.',
    color: '#9b4b3f',
    modules: [
      {
        id: 'n2m1',
        title: 'Bisnis & Negosiasi',
        desc: 'Bahasa rapat, laporan, dan kesepakatan kerja.',
        lessons: [
          {
            id: 'n2m1l1',
            title: 'Rapat & Laporan',
            items: [
              vocab('計画', 'けいかく', 'keikaku', 'rencana'),
              vocab('責任', 'せきにん', 'sekinin', 'tanggung jawab'),
              vocab('対応', 'たいおう', 'taiou', 'menangani; respons'),
              vocab('提案', 'ていあん', 'teian', 'usulan; proposal'),
              vocab('承認', 'しょうにん', 'shounin', 'persetujuan'),
              vocab('検討', 'けんとう', 'kentou', 'pertimbangan; meninjau'),
              vocab('見直す', 'みなおす', 'minaosu', 'meninjau ulang'),
              vocab('期限', 'きげん', 'kigen', 'tenggat; batas waktu'),
              vocab('課題', 'かだい', 'kadai', 'tantangan; tugas')
            ]
          },
          {
            id: 'n2m1l2',
            title: 'Negosiasi',
            items: [
              vocab('条件', 'じょうけん', 'jouken', 'kondisi; syarat'),
              vocab('契約', 'けいやく', 'keiyaku', 'kontrak'),
              vocab('交渉', 'こうしょう', 'koushou', 'negosiasi'),
              vocab('妥協', 'だきょう', 'dakyou', 'kompromi'),
              vocab('了承', 'りょうしょう', 'ryoushou', 'persetujuan; memahami'),
              vocab('承諾', 'しょうだく', 'shoudaku', 'menyetujui'),
              vocab('調整', 'ちょうせい', 'chousei', 'penyesuaian; mengoordinasikan'),
              vocab('優先', 'ゆうせん', 'yuusen', 'prioritas')
            ]
          },
          {
            id: 'n2m1l3',
            title: 'Frasa Bisnis',
            items: [
              vocab('検討させていただきます。', 'けんとうさせていただきます。', 'kentou sasete itadakimasu', 'Kami akan mempertimbangkannya.'),
              vocab('ご確認のほどよろしくお願いします。', 'ごかくにんのほどよろしくおねがいします。', 'gokakunin no hodo yoroshiku onegaishimasu', 'Mohon konfirmasinya.'),
              vocab('期限までに報告します。', 'きげんまでにほうこくします。', 'kigen made ni houkoku shimasu', 'Saya akan melapor sebelum tenggat.'),
              vocab('その条件では難しいです。', 'そのじょうけんではむずかしいです。', 'sono jouken dewa muzukashii desu', 'Dengan kondisi itu sulit.'),
              vocab('責任を持って対応します。', 'せきにんをもってたいおうします。', 'sekinin o motte taiou shimasu', 'Saya akan menanganinya dengan penuh tanggung jawab.'),
              vocab('もう一度ご相談させてください。', 'もういちどごそうだんさせてください。', 'mou ichido gosoudan sasete kudasai', 'Izinkan saya berdiskusi sekali lagi.')
            ]
          }
        ]
      },
      {
        id: 'n2m2',
        title: 'Berita & Opini',
        desc: 'Kosakata untuk membaca berita dan menyampaikan argumen.',
        lessons: [
          {
            id: 'n2m2l1',
            title: 'Istilah Berita',
            items: [
              vocab('影響', 'えいきょう', 'eikyou', 'pengaruh; dampak'),
              vocab('原因', 'げんいん', "gen'in", 'penyebab'),
              vocab('結果', 'けっか', 'kekka', 'hasil'),
              vocab('目的', 'もくてき', 'mokuteki', 'tujuan'),
              vocab('方法', 'ほうほう', 'houhou', 'metode; cara'),
              vocab('状況', 'じょうきょう', 'joukyou', 'situasi; kondisi'),
              vocab('政策', 'せいさく', 'seisaku', 'kebijakan'),
              vocab('予測', 'よそく', 'yosoku', 'perkiraan; prediksi'),
              vocab('対策', 'たいさく', 'taisaku', 'penanggulangan')
            ]
          }
        ]
      },
      {
        id: 'n2m3',
        title: 'Idiom & Ungkapan',
        desc: 'Ungkapan kiasan yang sering muncul dalam percakapan dewasa.',
        lessons: [
          {
            id: 'n2m3l1',
            title: 'Idiom Tubuh',
            items: [
              vocab('頭がいい', 'あたまがいい', 'atama ga ii', 'pintar'),
              vocab('気がつく', 'きがつく', 'ki ga tsuku', 'menyadari'),
              vocab('手を出す', 'てをだす', 'te o dasu', 'ikut campur'),
              vocab('目が高い', 'めがたかい', 'me ga takai', 'selera tinggi'),
              vocab('話しかける', 'はなしかける', 'hanashikakeru', 'menyapa; mengajak bicara'),
              vocab('心が広い', 'こころがひろい', 'kokoro ga hiroi', 'berhati luas'),
              vocab('熱心', 'ねっしん', 'nesshin', 'rajin; antusias'),
              vocab('思い切って', 'おもいきって', 'omoikitte', 'dengan tegas; nekat')
            ]
          }
        ]
      }
    ]
  },

  /* ============================ N1 ============================ */
  {
    id: 'n1',
    level: 'N1',
    name: 'Lanjut',
    tagline: 'Akademik, keigo, dan nuansa tingkat tinggi.',
    color: '#4a3f6b',
    modules: [
      {
        id: 'n1m1',
        title: 'Akademik & Logika',
        desc: 'Kosakata untuk diskusi, presentasi, dan teks formal.',
        lessons: [
          {
            id: 'n1m1l1',
            title: 'Diskusi & Logika',
            items: [
              vocab('概念', 'がいねん', 'gainen', 'konsep'),
              vocab('仮定', 'かてい', 'katei', 'asumsi; hipotesis'),
              vocab('証明', 'しょうめい', 'shoumei', 'pembuktian'),
              vocab('論点', 'ろんてん', 'ronten', 'poin diskusi'),
              vocab('背景', 'はいけい', 'haikei', 'latar belakang'),
              vocab('視点', 'してん', 'shiten', 'sudut pandang'),
              vocab('意義', 'いぎ', 'igi', 'makna; signifikansi'),
              vocab('応用', 'おうよう', 'ouyou', 'penerapan'),
              vocab('根本', 'こんぽん', 'konpon', 'akar; dasar')
            ]
          }
        ]
      },
      {
        id: 'n1m2',
        title: 'Bahasa Hormat & Etika',
        desc: 'Keigo dan etika komunikasi profesional di Jepang.',
        lessons: [
          {
            id: 'n1m2l1',
            title: 'Keigo Penting',
            items: [
              vocab('いらっしゃる', 'いらっしゃる', 'irassharu', 'ada; datang; pergi (sopan)'),
              vocab('おっしゃる', 'おっしゃる', 'ossharu', 'berkata (sopan)'),
              vocab('ご覧になる', 'ごらんになる', 'goran ni naru', 'melihat (sopan)'),
              vocab('伺う', 'うかがう', 'ukagau', 'berkunjung; bertanya (sopan)'),
              vocab('申し上げる', 'もうしあげる', 'moushiageru', 'menyampaikan (sopan)'),
              vocab('お目にかかる', 'おめにかかる', 'ome ni kakaru', 'bertemu (sopan)'),
              vocab('恐れ入ります', 'おそれいります', 'osoreirimasu', 'maaf; terima kasih (sangat sopan)'),
              vocab('恐縮', 'きょうしゅく', 'kyoushuku', 'merasa sungkan'),
              vocab('謙虚', 'けんきょ', 'kenkyo', 'rendah hati')
            ]
          },
          {
            id: 'n1m2l2',
            title: 'Frasa Sopan',
            items: [
              vocab('恐れ入りますが、少々お待ちください。', 'おそれいりますが、しょうしょうおまちください。', 'osoreirimasu ga, shoushou omachi kudasai', 'Mohon maaf, tunggu sebentar.'),
              vocab('お目にかかれて光栄です。', 'おめにかかれてこうえいです。', 'ome ni kakarete kouei desu', 'Saya merasa terhormat bisa bertemu Anda.'),
              vocab('ご多忙のところ恐縮ですが。', 'ごたぼうのところきょうしゅくですが。', 'gotabou no tokoro kyoushuku desu ga', 'Maaf mengganggu kesibukan Anda, tetapi…'),
              vocab('ぜひご検討いただければ幸いです。', 'ぜひごけんとういただければさいわいです。', 'zehi gokentou itadakereba saiwai desu', 'Kami sangat berterima kasih jika Anda mempertimbangkannya.'),
              vocab('その点について伺ってもよろしいでしょうか。', 'そのてんについてうかがってもよろしいでしょうか。', 'sono ten ni tsuite ukagatte mo yoroshii deshou ka', 'Boleh saya bertanya tentang hal itu?'),
              vocab('引き続きよろしくお願いいたします。', 'ひきつづきよろしくおねがいいたします。', 'hikitsuzuki yoroshiku onegai itashimasu', 'Mohon kerja samanya selanjutnya.')
            ]
          }
        ]
      },
      {
        id: 'n1m3',
        title: 'Nuansa Lanjut',
        desc: 'Kata-kata abstrak yang membuat tulisan terasa dewasa.',
        lessons: [
          {
            id: 'n1m3l1',
            title: 'Ungkapan Abstrak',
            items: [
              vocab('経緯', 'けいい', 'keii', 'latar belakang; kronologi'),
              vocab('柔軟', 'じゅうなん', 'juunan', 'fleksibel; lentur'),
              vocab('極端', 'きょくたん', 'kyokutan', 'ekstrem'),
              vocab('曖昧', 'あいまい', 'aimai', 'ambigu'),
              vocab('適切', 'てきせつ', 'tekisetsu', 'tepat; sesuai'),
              vocab('不可欠', 'ふかけつ', 'fukaketsu', 'tidak terpisahkan; esensial'),
              vocab('融通', 'ゆうずう', 'yuuzuu', 'keluwesan; penyesuaian'),
              vocab('反面', 'はんめん', 'hanmen', 'sisi lain; sebaliknya')
            ]
          }
        ]
      }
    ]
  }
];
