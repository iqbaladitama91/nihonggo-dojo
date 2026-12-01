/* =========================================================
   Skenario percakapan terpandu (tanpa API, tanpa login)
   Struktur: skenario → giliran partner & balasan yang diharapkan
   ========================================================= */

const line = (jp, kana, romaji, id) => ({ jp, kana, romaji, id });

const DIALOGUES = [
  {
    id: 'perkenalan',
    level: 'N5',
    title: 'Perkenalan Pertama',
    setting: 'Berkenalan dengan teman baru di kelas bahasa Jepang.',
    place: 'クラス',
    icon: '👋',
    turns: [
      {
        partner: line(
          'はじめまして。わたしはあおいです。お名前は何ですか。',
          'はじめまして。わたしはあおいです。おなまえはなんですか。',
          'hajimemashite. watashi wa Aoi desu. onamae wa nan desu ka.',
          'Senang berkenalan. Saya Aoi. Siapa namamu?'
        ),
        you: line(
          'はじめまして。わたしはケンです。よろしくお願いします。',
          'はじめまして。わたしはけんです。よろしくおねがいします。',
          'hajimemashite. watashi wa Ken desu. yoroshiku onegaishimasu.',
          'Senang berkenalan. Saya Ken. Mohon bantuannya.'
        ),
        accept: ['わたしはケンです', 'ケンです']
      },
      {
        partner: line(
          'ケンさん、よろしくお願いします。日本語を勉強していますか。',
          'けんさん、よろしくおねがいします。にほんごをべんきょうしていますか。',
          'Ken-san, yoroshiku onegaishimasu. nihongo o benkyou shite imasu ka.',
          'Ken, mohon bantuannya. Apakah kamu sedang belajar bahasa Jepang?'
        ),
        you: line(
          'はい、日本語を勉強しています。',
          'はい、にほんごをべんきょうしています。',
          'hai, nihongo o benkyou shite imasu.',
          'Ya, saya sedang belajar bahasa Jepang.'
        ),
        accept: ['はい', 'べんきょうしています']
      },
      {
        partner: line(
          'いいですね。どこに住んでいますか。',
          'いいですね。どこにすんでいますか。',
          'ii desu ne. doko ni sunde imasu ka.',
          'Bagus ya. Tinggal di mana?'
        ),
        you: line(
          'インドネシアに住んでいます。',
          'インドネシアにすんでいます。',
          'Indoneshia ni sunde imasu.',
          'Saya tinggal di Indonesia.'
        ),
        accept: ['インドネシアにすんでいます', 'インドネシアです']
      },
      {
        partner: line(
          'そうですか。インドネシアはいいところですね。',
          'そうですか。インドネシアはいいところですね。',
          'sou desu ka. Indoneshia wa ii tokoro desu ne.',
          'Begitu ya. Indonesia tempat yang bagus, ya.'
        ),
        you: line(
          'はい、とてもいいところです。ぜひ遊びに来てください。',
          'はい、とてもいいところです。ぜひあそびにきてください。',
          'hai, totemo ii tokoro desu. zehi asobi ni kite kudasai.',
          'Ya, tempat yang sangat bagus. Ayo datang berkunjung.'
        ),
        accept: ['はい', 'いいところです', 'ぜひきてください']
      }
    ],
    outro: line(
      'ありがとうございます。いつか行ってみたいです。',
      'ありがとうございます。いつかいってみたいです。',
      'arigatou gozaimasu. itsuka itte mitai desu.',
      'Terima kasih. Suatu saat saya ingin pergi ke sana.'
    )
  },

  {
    id: 'kafe',
    level: 'N5',
    title: 'Memesan di Kafe',
    setting: 'Kamu memesan minuman di kafe kecil dekat stasiun.',
    place: 'カフェ',
    icon: '☕',
    turns: [
      {
        partner: line(
          'いらっしゃいませ。ご注文は何ですか。',
          'いらっしゃいませ。ごちゅうもんはなんですか。',
          'irasshaimase. gochuumon wa nan desu ka.',
          'Selamat datang. Apa pesanannya?'
        ),
        you: line(
          'コーヒーを一つください。',
          'コーヒーをひとつください。',
          'koohii o hitotsu kudasai.',
          'Tolong satu kopi.'
        ),
        accept: ['コーヒーをください', 'コーヒーをおねがいします', 'コーヒーをひとつください']
      },
      {
        partner: line(
          'かしこまりました。ホットですか、アイスですか。',
          'かしこまりました。ホットですか、アイスですか。',
          'kashikomarimashita. hotto desu ka, aisu desu ka.',
          'Baik. Panas atau dingin?'
        ),
        you: line(
          'ホットでお願いします。',
          'ホットでおねがいします。',
          'hotto de onegaishimasu.',
          'Panas, tolong.'
        ),
        accept: ['ホットで', 'ホット', 'ホットでおねがいします']
      },
      {
        partner: line(
          'はい、ホットですね。ほかにご注文はありますか。',
          'はい、ホットですね。ほかにごちゅうもんはありますか。',
          'hai, hotto desu ne. hoka ni gochuumon wa arimasu ka.',
          'Baik, panas ya. Ada pesanan lain?'
        ),
        you: line(
          'いいえ、大丈夫です。',
          'いいえ、だいじょうぶです。',
          'iie, daijoubu desu.',
          'Tidak, tidak apa-apa.'
        ),
        accept: ['いいえ', 'だいじょうぶです', 'いいえ、けっこうです']
      },
      {
        partner: line(
          'ありがとうございます。少々お待ちください。',
          'ありがとうございます。しょうしょうおまちください。',
          'arigatou gozaimasu. shoushou omachi kudasai.',
          'Terima kasih. Mohon tunggu sebentar.'
        ),
        you: line(
          'はい、お願いします。',
          'はい、おねがいします。',
          'hai, onegaishimasu.',
          'Ya, tolong.'
        ),
        accept: ['はい', 'おねがいします']
      }
    ],
    outro: line(
      'お待たせしました。ホットコーヒーです。',
      'おまたせしました。ホットコーヒーです。',
      'omatase shimashita. hotto koohii desu.',
      'Maaf membuat menunggu. Ini kopi panasnya.'
    )
  },

  {
    id: 'toko',
    level: 'N5',
    title: 'Belanja Pakaian',
    setting: 'Kamu ingin membeli kaus di toko pakaian.',
    place: 'みせ',
    icon: '🛍️',
    turns: [
      {
        partner: line(
          'いらっしゃいませ。何かお探しですか。',
          'いらっしゃいませ。なにかおさがしですか。',
          'irasshaimase. nanika osagashi desu ka.',
          'Selamat datang. Sedang mencari sesuatu?'
        ),
        you: line(
          'このTシャツはいくらですか。',
          'このティーシャツはいくらですか。',
          'kono tiishatsu wa ikura desu ka.',
          'Berapa harga kaus ini?'
        ),
        accept: ['これはいくらですか', 'いくらですか']
      },
      {
        partner: line(
          'それは二千円です。',
          'それはにせんえんです。',
          'sore wa nisen en desu.',
          'Itu 2.000 yen.'
        ),
        you: line(
          'じゃあ、これをください。',
          'じゃあ、これをください。',
          'jaa, kore o kudasai.',
          'Kalau begitu, saya ambil ini.'
        ),
        accept: ['これをください', 'じゃあこれをください']
      },
      {
        partner: line(
          'ありがとうございます。袋はご入用ですか。',
          'ありがとうございます。ふくろはごにゅうようですか。',
          'arigatou gozaimasu. fukuro wa gonyuuyou desu ka.',
          'Terima kasih. Perlu kantong?'
        ),
        you: line(
          'いいえ、大丈夫です。',
          'いいえ、だいじょうぶです。',
          'iie, daijoubu desu.',
          'Tidak, tidak perlu.'
        ),
        accept: ['いいえ', 'だいじょうぶです', 'いらないです']
      },
      {
        partner: line(
          'かしこまりました。ありがとうございました。',
          'かしこまりました。ありがとうございました。',
          'kashikomarimashita. arigatou gozaimashita.',
          'Baik. Terima kasih banyak.'
        ),
        you: line(
          'ありがとうございました。',
          'ありがとうございました。',
          'arigatou gozaimashita.',
          'Terima kasih banyak.'
        ),
        accept: ['ありがとう', 'ありがとうございました']
      }
    ],
    outro: line(
      'またお越しくださいませ。',
      'またおこしくださいませ。',
      'mata okoshi kudasaimase.',
      'Silakan datang lagi.'
    )
  },

  {
    id: 'arah',
    level: 'N4',
    title: 'Menanyakan Arah',
    setting: 'Kamu tersesat dan bertanya jalan ke stasiun.',
    place: 'まち',
    icon: '🧭',
    turns: [
      {
        partner: line(
          '何かお困りですか。',
          'なにかおこまりですか。',
          'nanika okomari desu ka.',
          'Ada yang bisa dibantu?'
        ),
        you: line(
          'すみません、駅はどこですか。',
          'すみません、えきはどこですか。',
          'sumimasen, eki wa doko desu ka.',
          'Permisi, di mana stasiun?'
        ),
        accept: ['えきはどこですか', 'すみませんえきはどこですか']
      },
      {
        partner: line(
          '駅ですか。この道をまっすぐ行ってください。',
          'えきですか。このみちをまっすぐいってください。',
          'eki desu ka. kono michi o massugu itte kudasai.',
          'Stasiun? Ikuti jalan ini lurus.'
        ),
        you: line(
          'まっすぐですね。ありがとうございます。',
          'まっすぐですね。ありがとうございます。',
          'massugu desu ne. arigatou gozaimasu.',
          'Lurus, ya. Terima kasih.'
        ),
        accept: ['まっすぐですね', 'ありがとうございます', 'わかりました']
      },
      {
        partner: line(
          'はい。二つ目の角を右に曲がると、駅があります。',
          'はい。ふたつめのかどをみぎにまがると、えきがあります。',
          'hai. futatsume no kado o migi ni magaru to, eki ga arimasu.',
          'Ya. Belok kanan di tikungan kedua, stasiunnya ada.'
        ),
        you: line(
          '二つ目の角を右ですね。わかりました。',
          'ふたつめのかどをみぎですね。わかりました。',
          'futatsume no kado o migi desu ne. wakarimashita.',
          'Tikungan kedua belok kanan, ya. Mengerti.'
        ),
        accept: ['みぎですね', 'わかりました', 'ふたつめのかどをみぎですね']
      },
      {
        partner: line(
          'そうです。歩いて五分ぐらいですよ。',
          'そうです。あるいてごふんぐらいですよ。',
          'sou desu. aruite gofun gurai desu yo.',
          'Benar. Sekitar lima menit jalan kaki.'
        ),
        you: line(
          'はい、気をつけて行きます。',
          'はい、きをつけていきます。',
          'hai, ki o tsukete ikimasu.',
          'Ya, saya akan berhati-hati.'
        ),
        accept: ['はい', 'きをつけていきます', 'ありがとうございます']
      }
    ],
    outro: line(
      '気をつけてくださいね。',
      'きをつけてくださいね。',
      'ki o tsukete kudasai ne.',
      'Hati-hati ya.'
    )
  },

  {
    id: 'restoran',
    level: 'N4',
    title: 'Makan di Restoran',
    setting: 'Kamu makan malam di restoran Jepang bersama seorang teman.',
    place: 'レストラン',
    icon: '🍽️',
    turns: [
      {
        partner: line(
          'いらっしゃいませ。何名様ですか。',
          'いらっしゃいませ。なんめいさまですか。',
          'irasshaimase. nanmei-sama desu ka.',
          'Selamat datang. Berapa orang?'
        ),
        you: line(
          '二人です。',
          'ふたりです。',
          'futari desu.',
          'Dua orang.'
        ),
        accept: ['ふたりです', '二人です']
      },
      {
        partner: line(
          'こちらへどうぞ。メニューです。',
          'こちらへどうぞ。メニューです。',
          'kochira e douzo. menyuu desu.',
          'Silakan ke sini. Ini menunya.'
        ),
        you: line(
          'すみません、おすすめは何ですか。',
          'すみません、おすすめはなんですか。',
          'sumimasen, osusume wa nan desu ka.',
          'Permisi, apa rekomendasinya?'
        ),
        accept: ['おすすめはなんですか', 'おすすめは']
      },
      {
        partner: line(
          '今日は焼き魚がおすすめです。',
          'きょうはやきざかながおすすめです。',
          'kyou wa yakizakana ga osusume desu.',
          'Hari ini rekomendasinya ikan bakar.'
        ),
        you: line(
          'じゃあ、それを一つください。',
          'じゃあ、それをひとつください。',
          'jaa, sore o hitotsu kudasai.',
          'Kalau begitu, tolong satu itu.'
        ),
        accept: ['それをひとつください', 'それをください', 'じゃあそれをください']
      },
      {
        partner: line(
          'お飲み物は何になさいますか。',
          'おのみものはなんになさいますか。',
          'onomimono wa nan ni nasaimasu ka.',
          'Minumannya mau apa?'
        ),
        you: line(
          'お茶をください。',
          'おちゃをください。',
          'ocha o kudasai.',
          'Tolong teh.'
        ),
        accept: ['おちゃをください', 'おちゃでおねがいします']
      }
    ],
    outro: line(
      'かしこまりました。少々お待ちください。',
      'かしこまりました。しょうしょうおまちください。',
      'kashikomarimashita. shoushou omachi kudasai.',
      'Baik. Mohon tunggu sebentar.'
    )
  },

  {
    id: 'dokter',
    level: 'N4',
    title: 'Di Klinik',
    setting: 'Kamu merasa kurang enak badan dan pergi ke klinik.',
    place: 'びょういん',
    icon: '🩺',
    turns: [
      {
        partner: line(
          'どうしましたか。',
          'どうしましたか。',
          'dou shimashita ka.',
          'Ada keluhan apa?'
        ),
        you: line(
          '頭が痛いです。',
          'あたまがいたいです。',
          'atama ga itai desu.',
          'Kepala saya sakit.'
        ),
        accept: ['あたまがいたいです', 'いたいです']
      },
      {
        partner: line(
          '熱はありますか。',
          'ねつはありますか。',
          'netsu wa arimasu ka.',
          'Apakah demam?'
        ),
        you: line(
          'はい、少し熱があります。',
          'はい、すこしねつがあります。',
          'hai, sukoshi netsu ga arimasu.',
          'Ya, sedikit demam.'
        ),
        accept: ['はい', 'すこしねつがあります', 'ねつがあります']
      },
      {
        partner: line(
          'いつからですか。',
          'いつからですか。',
          'itsu kara desu ka.',
          'Sejak kapan?'
        ),
        you: line(
          '昨日からです。',
          'きのうからです。',
          'kinou kara desu.',
          'Sejak kemarin.'
        ),
        accept: ['きのうからです', 'ゆうべからです']
      },
      {
        partner: line(
          'わかりました。薬を出しますね。',
          'わかりました。くすりをだしますね。',
          'wakarimashita. kusuri o dashimasu ne.',
          'Mengerti. Saya beri obat ya.'
        ),
        you: line(
          'ありがとうございます。お願いします。',
          'ありがとうございます。おねがいします。',
          'arigatou gozaimasu. onegaishimasu.',
          'Terima kasih. Tolong ya.'
        ),
        accept: ['ありがとうございます', 'おねがいします']
      }
    ],
    outro: line(
      'お大事にしてください。',
      'おだいじにしてください。',
      'odaiji ni shite kudasai.',
      'Semoga lekas sembuh.'
    )
  },

  {
    id: 'weekend',
    level: 'N4',
    title: 'Rencana Akhir Pekan',
    setting: 'Mengobrol dengan teman tentang rencana akhir pekan.',
    place: 'カフェ',
    icon: '🎬',
    turns: [
      {
        partner: line(
          '週末は何をしますか。',
          'しゅうまつはなにをしますか。',
          'shuumatsu wa nani o shimasu ka.',
          'Akhir pekan mau melakukan apa?'
        ),
        you: line(
          '友達と映画を見に行きます。',
          'ともだちとえいがをみにいきます。',
          'tomodachi to eiga o mi ni ikimasu.',
          'Saya akan pergi nonton film dengan teman.'
        ),
        accept: ['ともだちとえいがをみにいきます', 'えいがをみにいきます']
      },
      {
        partner: line(
          'いいですね。何の映画ですか。',
          'いいですね。なんのえいがですか。',
          'ii desu ne. nan no eiga desu ka.',
          'Bagus ya. Film apa?'
        ),
        you: line(
          '日本のアニメです。',
          'にほんのアニメです。',
          'nihon no anime desu.',
          'Animasi Jepang.'
        ),
        accept: ['にほんのアニメです', 'アニメです']
      },
      {
        partner: line(
          '面白そうですね。何時に待ち合わせですか。',
          'おもしろそうですね。なんじにまちあわせですか。',
          'omoshirosou desu ne. nanji ni machiawase desu ka.',
          'Menarik. Janjian jam berapa?'
        ),
        you: line(
          '三時に駅で待ち合わせます。',
          'さんじにえきでまちあわせます。',
          'sanji ni eki de machiawasemasu.',
          'Janjian jam tiga di stasiun.'
        ),
        accept: ['さんじにえきでまちあわせます', 'さんじです']
      },
      {
        partner: line(
          'いいですね。楽しんできてください。',
          'いいですね。たのしんできてください。',
          'ii desu ne. tanoshinde kite kudasai.',
          'Bagus. Selamat bersenang-senang.'
        ),
        you: line(
          'はい、楽しみです。',
          'はい、たのしみです。',
          'hai, tanoshimi desu.',
          'Ya, saya tidak sabar.'
        ),
        accept: ['はい', 'たのしみです']
      }
    ],
    outro: line(
      'また感想を聞かせてください。',
      'またかんそうをきかせてください。',
      'mata kansou o kikasete kudasai.',
      'Ceritakan kesannya nanti.'
    )
  },

  {
    id: 'kantor',
    level: 'N3',
    title: 'Di Kantor',
    setting: 'Berbicara dengan rekan kerja tentang rapat sore ini.',
    place: 'オフィス',
    icon: '🏢',
    turns: [
      {
        partner: line(
          'お疲れさまです。今日の会議は何時からですか。',
          'おつかれさまです。きょうのかいぎはなんじからですか。',
          'otsukaresama desu. kyou no kaigi wa nanji kara desu ka.',
          'Terima kasih atas kerja kerasnya. Rapat hari ini jam berapa?'
        ),
        you: line(
          '三時からです。',
          'さんじからです。',
          'sanji kara desu.',
          'Dari jam tiga.'
        ),
        accept: ['さんじからです', 'さんじです']
      },
      {
        partner: line(
          '資料はもう準備しましたか。',
          'しりょうはもうじゅんびしましたか。',
          'shiryou wa mou junbi shimashita ka.',
          'Dokumennya sudah siap?'
        ),
        you: line(
          'はい、もう準備しました。',
          'はい、もうじゅんびしました。',
          'hai, mou junbi shimashita.',
          'Ya, sudah siap.'
        ),
        accept: ['はい', 'もうじゅんびしました']
      },
      {
        partner: line(
          'ありがとうございます。コピーもお願いできますか。',
          'ありがとうございます。コピーもおねがいできますか。',
          'arigatou gozaimasu. kopii mo onegai dekimasu ka.',
          'Terima kasih. Bisa tolong fotokopi juga?'
        ),
        you: line(
          'はい、すぐにします。',
          'はい、すぐにします。',
          'hai, sugu ni shimasu.',
          'Ya, saya lakukan segera.'
        ),
        accept: ['はい', 'すぐにします']
      },
      {
        partner: line(
          '助かります。よろしくお願いします。',
          'たすかります。よろしくおねがいします。',
          'tasukarimasu. yoroshiku onegaishimasu.',
          'Terima kasih banyak. Mohon bantuannya.'
        ),
        you: line(
          'こちらこそ、よろしくお願いします。',
          'こちらこそ、よろしくおねがいします。',
          'kochira koso, yoroshiku onegaishimasu.',
          'Saya juga, mohon bantuannya.'
        ),
        accept: ['よろしくおねがいします', 'こちらこそ']
      }
    ],
    outro: line(
      '会議は会議室で行います。',
      'かいぎはかいぎしつでおこないます。',
      'kaigi wa kaigishitsu de okonaimasu.',
      'Rapat dilakukan di ruang rapat.'
    )
  }
];
