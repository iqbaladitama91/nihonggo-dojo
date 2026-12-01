# Prompt pembuatan “Nihongo Dojo”

Prompt berikut bisa dipakai untuk membangun ulang aplikasi ini (atau meminta AI coding agent lain membuat versi serupa). Ditulis dalam bahasa Indonesia dan sudah mencakup kurikulum, fitur, aturan data, serta kriteria penerimaan.

Salin seluruh isi bagian **Prompt utama** ke AI coding agent.

---

## Prompt utama

**Peran:** Kamu adalah senior front-end engineer sekaligus desainer instruksional bahasa Jepang. Bangun aplikasi web belajar bahasa Jepang yang bisa dipakai langsung tanpa login dan tanpa backend.

**Tujuan:** Membantu pengguna belajar bahasa Jepang dari level pemula (N5) sampai lanjut (N1) secara mandiri, dengan penekanan pada tiga keterampilan: **speaking, listening, dan writing**, ditambah reading dan kosakata. Materi dimulai dari kata dan frasa sehari-hari, lalu naik ke tema kerja, berita, akademik, dan keigo.

### Batasan wajib

1. **Tanpa login, tanpa server, tanpa database server.** Semua progres disimpan di `localStorage`; IndexedDB hanya dipakai untuk mengingat handle file save. Tidak ada pengiriman data ke pihak ketiga, kecuali percakapan AI yang secara eksplisit dikirim pengguna ke provider pilihannya.
2. **Vanilla HTML, CSS, dan JavaScript.** Tidak wajib framework; kalau memakai framework, hasil akhirnya harus tetap bisa dijalankan sebagai situs statis (misalnya GitHub Pages).
3. **Bahasa antarmuka Indonesia**, materi bahasa Jepang. Gunakan furigana/kana dan romaji pada kartu pembelajaran.
4. **Audio memakai Web Speech API** (`speechSynthesis`, suara `ja-JP` **perempuan**). Pilih voice perempuan secara otomatis berdasarkan nama voice yang umum: Kyoko, Haruka, Nanami, Ayumi, Mizuki, Akari, Sayaka, Google 日本語. Hindari voice laki-laki (Otoya, Ichiro, Keita, Takumi, Hattori). Jika sistem hanya punya voice laki-laki, naikkan `pitch` sedikit. Sediakan info voice aktif dan tombol tes suara.
5. **Pengenalan suara memakai** `SpeechRecognition`/`webkitSpeechRecognition` dengan `lang = 'ja-JP'`; sediakan fallback jika browser tidak mendukung.
6. **Save game berbasis file.** Progres harian tetap di `localStorage`, tetapi pengguna bisa menyimpan ke satu file `.json` dan memuatnya kembali seperti save game, termasuk ringkasan XP/pelajaran/kata sebelum memuat.
7. **Aksesibel dan responsif** dari 360 px sampai desktop lebar, mendukung mode terang/gelap, serta `prefers-reduced-motion`.
8. **AI Partner opsional dan tidak boleh diwajibkan.** Jangan hardcode API key. Jelaskan pilihan gratis (Gemini, Groq, OpenRouter, Ollama) dan simpan key hanya di perangkat pengguna.

### Struktur kurikulum

Buat data kurikulum bertingkat dengan struktur:

```
Level (N5, N4, N3, N2, N1)
  └─ Modul (tema)
       └─ Pelajaran
            └─ Item kosakata
```

Setiap level berisi 3–7 pelajaran dan total minimal 200 item. Setiap item wajib punya:

```js
{
  jp: '水',            // penulisan kanji/kana
  kana: 'みず',        // cara baca
  romaji: 'mizu',     // latin
  id: 'air'           // arti bahasa Indonesia
}
```

Minimal cakupan materi:

- **N5:** salam, perkenalan diri, angka 1–10, waktu dan hari, kata kerja dasar, makanan/minuman, frasa perkenalan.
- **N4:** tempat dan arah, belanja dan harga, rutinitas, sifat dan perasaan, restoran, transportasi, frasa sehari-hari.
- **N3:** rapat dan jadwal, rencana dan komunikasi, ungkapan percakapan, tempat tinggal dan perjalanan, frasa kerja.
- **N2:** rapat dan laporan, negosiasi, istilah berita, idiom tubuh, frasa bisnis.
- **N1:** kosakata akademik, keigo, frasa sopan, nuansa abstrak.

Pastikan penulisan kanji, kana, dan romaji akurat (Hepburn). Jangan mengarang kata.

Skenario percakapan disimpan terpisah di `dialogues.js`:

```js
{
  id: 'kafe',
  level: 'N5',
  title: 'Memesan di Kafe',
  setting: 'Kamu memesan minuman di kafe kecil dekat stasiun.',
  place: 'カフェ',
  icon: '☕',
  turns: [
    {
      partner: { jp: 'いらっしゃいませ。ご注文は何ですか。', kana: '...', romaji: '...', id: 'Selamat datang. Apa pesanannya?' },
      you: { jp: 'コーヒーを一つください。', kana: '...', romaji: '...', id: 'Tolong satu kopi.' },
      accept: ['コーヒーをください', 'コーヒーをおねがいします']
    }
  ],
  outro: { jp: 'お待たせしました。ホットコーヒーです。', kana: '...', romaji: '...', id: '...' }
}
```

### Fitur yang wajib ada

**1. Beranda**

- Hero dengan CTA “Mulai belajar”/“Lanjutkan belajar” yang mengarah ke pelajaran berikutnya yang belum selesai.
- Target harian (contoh 60 XP) dengan cincin progres.
- Statistik: rentetan hari, total XP, kata dikuasai, pelajaran selesai.
- Daftar level N5–N1 dengan progress bar. **Tidak ada level terkunci.**
- Banner ulangan jika ada kata yang jatuh tempo.
- Tiga kartu keterampilan: speaking, listening, writing.

**2. Halaman level**

- Ringkasan level, persentase progres, daftar modul dan pelajaran.
- Tombol mulai pelajaran dan latihan acak level tersebut.

**3. Sesi belajar (inti)**

Setiap pelajaran menghasilkan rangkaian aktivitas:

- **Kartu kata baru:** tampilkan `jp`, kana, romaji, arti, dan tombol audio.
- **Listening:** putar audio otomatis, tampilkan 4 pilihan arti. Pengecoh diambil dari pelajaran yang sama lebih dulu, baru level yang sama, baru seluruh data.
- **Reading:** tampilkan `jp`, pilih arti; atau tampilkan `jp`, pilih cara baca (kana).
- **Speaking:** tampilkan arti + kana, tombol “Dengarkan contoh”, tombol mikrofon. Bandingkan transkrip dengan `jp`, `kana`, dan `romaji` memakai normalisasi (katakana→hiragana, buang spasi/tanda baca, lowercase) dan kemiripan Levenshtein. Beri umpan balik transkrip. Sediakan fallback “Saya sudah melafalkan” bila pengenalan suara tidak tersedia.
- **Writing (mengetik):** tampilkan arti + audio, input romaji/kana, terima jawaban dengan toleransi salah ketik kecil.
- **Writing (menjiplak):** kanvas 1:1 dengan panduan karakter samar, garis bantu putus-putus, gambar memakai pointer event, tombol bersihkan, dan penilaian mandiri “Sudah mirip / Belum mirip”.

Aturan sesi:

- Progres bar dan penghitung langkah.
- Umpan balik benar/salah yang menampilkan kata lengkap beserta bacaan dan artinya.
- XP: +10 jawaban benar, +2 jawaban salah, +25 bonus saat pertama kali menyelesaikan pelajaran.
- Tombol lanjut, keluar, dan ringkasan akhir (XP, ketepatan, jumlah soal dinilai).
- Setelah selesai, tawarkan pelajaran berikutnya.

**4. Ulangan berjarak (SRS)**

- Setiap item punya kotak 0–6 dengan interval hari `[0, 1, 3, 7, 14, 30, 60]`.
- Benar menaikkan kotak; salah menurunkan kotak dan menjadwalkan ulang segera.
- Halaman ulangan menampilkan jumlah kata jatuh tempo per level dan tombol mulai (maksimal 12 soal).
- Jika tidak ada yang jatuh tempo, tampilkan ajakan latihan bebas.

**5. Pustaka kosakata**

- Semua item dalam satu daftar, pencarian langsung berdasarkan kanji/kana/romaji/arti/level, tombol audio per item.

**6. Kemajuan**

- Kartu total XP, rentetan, kata dikuasai (kotak ≥ 4), jumlah kata pernah dilatih.
- Grafik aktivitas 7 hari terakhir (XP per hari).
- Progres per level dan distribusi kotak ingatan.
- Kartu **suara pelafalan**: tampilkan nama voice perempuan yang aktif, jumlah voice Jepang terdeteksi, dan tombol “Coba suara”.
- Kartu **save game**: status terakhir disimpan, nama file save, tombol simpan, muat, simpan sebagai, dan reset.

**7. Save game berbasis file**

- Format file:

  ```json
  {
    "format": "nihongo-dojo-save",
    "version": 1,
    "game": "Nihongo Dojo",
    "savedAt": "2026-11-30T10:00:00.000Z",
    "summary": { "xp": 120, "streak": 4, "lessonsDone": 5, "wordsMastered": 32, "lastLesson": "n5m2l1" },
    "state": { "xp": 120, "items": {}, "lessons": {}, "activity": {}, "streak": {}, "settings": {} }
  }
  ```

- **Simpan:** gunakan File System Access API (`showSaveFilePicker` + `createWritable`) agar file yang sama bisa diperbarui berulang kali. Jika API tidak tersedia, unduh blob `.json`.
- **Muat:** gunakan `showOpenFilePicker`, atau `<input type="file">` sebagai fallback. Tampilkan konfirmasi berisi XP, jumlah pelajaran selesai, kata dikuasai, dan waktu save sebelum mengganti progres.
- **Simpan otomatis:** setelah pelajaran selesai, tulis ke file yang sudah terhubung hanya jika izin `readwrite` masih aktif; jangan memunculkan dialog.
- **Ingat file:** simpan `FileSystemFileHandle` ke IndexedDB agar file tetap terhubung setelah reload, lalu pulihkan saat aplikasi dimuat dan tampilkan namanya.
- **Kompatibilitas:** terima juga file JSON lama yang berisi state mentah (tanpa wrapper).
- **Ikon simpan** di topbar untuk akses cepat dari halaman mana pun.
- **Validasi:** tolak file tanpa `xp`/`items`, tangani `AbortError` saat pengguna membatalkan dialog, dan beri pesan yang ramah.
- Tetap simpan progres ke `localStorage` agar aplikasi bisa dipakai tanpa file save.

**8. Percakapan (dialog terpandu)**

- Halaman **Percakapan** dengan dua tab: **Dialog terpandu** dan **AI Partner**.
- Minimal 8 skenario: perkenalan, kafe, toko, arah, restoran, klinik, rencana akhir pekan, kantor. Tiap skenario 4 giliran + kalimat penutup.
- Setiap giliran berisi `partner` dan `you` (masing-masing `jp`, `kana`, `romaji`, `id`) serta daftar `accept` untuk variasi jawaban.
- Partner bersuara otomatis dengan voice perempuan. Pengguna menjawab lewat mikrofon (`SpeechRecognition`) atau mengetik.
- Penilaian memakai normalisasi kana/romaji + kemiripan; tampilkan umpan balik, jawaban yang diharapkan, tombol coba lagi/lewati.
- Tampilkan transkrip gaya chat, progres giliran, XP (+8 jawaban tepat, +3 setelah mencoba lagi, +2 partisipasi salah, +30 bonus penyelesaian pertama).
- Ringkasan akhir: XP, jumlah balasan tepat, tombol ulangi/skenario berikutnya. Simpan status selesai di `state.dialogues`.

**9. AI Partner (opsional, biaya ditanggung pengguna)**

- Percakapan bebas dengan persona “Aoi”. Partner membalas Jepang + kana + romaji + terjemahan Indonesia + koreksi singkat.
- Dukung provider: **Google Gemini** (free tier), **Groq**, **OpenRouter** (model `:free`), dan **Ollama lokal** tanpa key.
- Form pengaturan: provider, level (N5–N1), topik, model, API key, base URL. Key disimpan di `localStorage` dan dikirim langsung ke provider; jangan hardcode key di kode.
- Panggil Gemini `generateContent` dengan `systemInstruction`, `responseMimeType: application/json`, dan `responseSchema` yang mewajibkan `romaji`; panggil provider lain lewat endpoint OpenAI-compatible `/chat/completions` dengan `response_format: json_object` (retry tanpa `response_format` bila 400).
- Default model Gemini: `gemini-3.1-flash-lite` (model 2.5 sudah tidak tersedia untuk key baru). Jika respons 404 menyebut model pengganti, baca `models/...` dari pesan dan coba ulang sekali dengan model tersebut, lalu simpan pilihan baru.
- Sediakan opsi `config.local.js` berisi `window.NIHONGO_AI_CONFIG` untuk preload key di perangkat sendiri; file ini masuk `.gitignore` dan tidak boleh ikut dibagikan.
- Format balasan wajib JSON: `{ "japanese", "kana", "romaji", "indonesian", "feedback" }`. Tampilkan **romaji di bawah teks Jepang**; jika model lupa mengisi romaji, konversi otomatis dari kana di sisi klien. Parse dengan fallback bila model membungkus markdown.
- Tampilkan pesan chat, indikator mengetik, error yang ramah (401/403, 429, 404, 5xx, CORS), tombol coba lagi dan mulai ulang.
- Jangan memaksa login. Jelaskan bahwa kuota gratis tiap provider bisa berubah.

**10. Panduan**

- Alur belajar yang disarankan, tips speaking/listening/writing, dukungan browser, penjelasan suara perempuan, save file, percakapan & AI gratis, serta **tabel 46 hiragana + 46 katakana yang bisa diklik untuk didengarkan**.

### Desain

- Estetika “washi + tinta + vermilion”: latar krem hangat, aksen merah vermilion, indigo, hijau lembut.
- Judul memakai font serif Jepang (mis. Shippori Mincho), teks memakai sans Jepang (mis. Zen Kaku Gothic New).
- Sudut membulat, garis tipis, bayangan lembut, stempel/seal merah sebagai aksen.
- Sidebar di desktop, navigasi bawah di ponsel.
- Animasi halus, fokus keyboard terlihat, kontras teks memadai di kedua tema.

### Teknis

- Routing hash: `#/`, `#/level/:id`, `#/lesson/:id`, `#/sesi`, `#/ulangan`, `#/percakapan`, `#/bincang`, `#/pustaka`, `#/kemajuan`, `#/panduan`.
- Satu helper `recognizeOnce(handlers)` untuk semua mikrofon (latihan kata, dialog, AI) dengan callback mulai/interim/final/error/end.
- State tunggal yang diserialisasi ke `localStorage` dengan kunci berversi.
- Handle file save (`FileSystemFileHandle`) disimpan di IndexedDB dan dipulihkan saat aplikasi dimuat; jangan menyimpan fungsi atau data sensitif di sana.
- Kunci item: `lessonId::jp` agar stabil.
- Tanggal lokal (bukan UTC) untuk rentetan dan grafik.
- Fungsi audio menangani pemilihan voice `ja-JP` **perempuan** (skor nama voice, prioritaskan voice lokal), perubahan daftar voice (`voiceschanged`), dan pitch cadangan.
- Tangani error mikrofon (izin ditolak, tidak ada suara, tidak didukung) dengan pesan yang ramah.
- AI Partner: simpan konfigurasi di `localStorage` (provider, model, level, topik, base URL, key). Jangan kirim key ke server sendiri. Gunakan `fetch` langsung ke provider dan tangani CORS/401/429.
- Riwayat AI dibatasi ~16 pesan terakhir; assistant menyimpan teks Jepang untuk konteks. Kickoff percakapan tetap dikirim sebagai pesan user tersembunyi agar urutan role valid.
- Simpan status skenario di `state.dialogues` agar ikut tersimpan di save file.
- Tampilkan banner error global agar kegagalan JavaScript mudah terlihat saat pengembangan.
- Jangan memakai `eval` atau menyimpan HTML pengguna tanpa escape.

### Kriteria penerimaan

1. Membuka `index.html` lewat server statis menampilkan beranda tanpa error konsol.
2. Menyelesaikan satu pelajaran penuh memberi XP, menandai pelajaran selesai, dan menyimpan `lastLesson`.
3. Me-refresh halaman mempertahankan XP, progres level, dan jadwal ulangan.
4. Semua level bisa dibuka tanpa terkunci.
5. Latihan listening, reading, speaking, mengetik, dan menjiplak bisa diselesaikan.
6. Pencarian pustaka memfilter item dengan benar.
7. “Simpan ke file” menghasilkan file save yang bisa dimuat kembali dan memulihkan XP, progres pelajaran, jadwal ulangan, dan status percakapan.
8. Jika file save dimuat, pengguna melihat ringkasan isi save dan harus mengonfirmasi sebelum progres diganti.
9. Audio memakai voice Jepang perempuan bila tersedia; nama voice aktif terlihat di menu Kemajuan dan tombol tes suara berbunyi.
10. Delapan skenario percakapan bisa diselesaikan; setiap giliran dinilai, transkrip tampil, dan XP bertambah.
11. AI Partner menampilkan balasan Jepang berkana/romaji/terjemahan/koreksi saat API disimulasikan, serta pesan error yang jelas saat key salah atau kuota habis.
12. Tampilan rapi di 390 px dan 1280 px, terang dan gelap.
13. Tidak ada teks Jepang yang salah tulis; verifikasi minimal 20 item secara manual.
14. Tidak ada permintaan jaringan selain font (opsional) dan panggilan AI yang dipilih pengguna; tidak ada login.

### Hasil yang diharapkan

Keluarkan file:

```
index.html
styles.css
app.js
data.js       // kurikulum
dialogues.js  // skenario percakapan
README.md     // cara menjalankan
PROMPT.md    // prompt ini
```

Sertakan instruksi menjalankan server statis, catatan dukungan browser, dan penjelasan cara menambah kosakata baru di `data.js`.

---

## Prompt singkat (versi ringkas)

> Buat aplikasi web statis “Nihongo Dojo” untuk belajar bahasa Jepang N5–N1 tanpa login. Simpan progres harian di localStorage, dan sediakan save game berbasis file `.json` (simpan/muat, metadata XP–pelajaran–kata–percakapan, simpan otomatis ke file yang sudah terhubung di Chrome/Edge). Setiap pelajaran berisi kartu kata (kanji, kana, romaji, arti), lalu latihan mendengar (audio Web Speech API dengan voice Jepang **perempuan**: Kyoko/Haruka/Nanami/Google 日本語 + pilihan ganda), membaca, berbicara (SpeechRecognition `ja-JP` dengan penilaian kemiripan), mengetik, dan menjiplak karakter di kanvas. Gunakan pengulangan berjarak kotak 0–6 dengan interval 0/1/3/7/14/30/60 hari. Tambahkan modul **Percakapan** dengan 8 skenario dialog terpandu (kafe, toko, arah, klinik, kantor, dll.) yang bersuara dan menilai ucapan, plus **AI Partner opsional** yang mendukung Gemini free tier, Groq, OpenRouter, atau Ollama lokal untuk percakapan bebas dengan koreksi. Sediakan beranda dengan target harian dan jalur level, halaman level, ulangan, pustaka kosakata dengan pencarian dan audio, statistik dengan grafik 7 hari dan info voice aktif, save/muat file, panduan, serta tabel hiragana/katakana. Desain washi krem, aksen vermilion, serif Jepang, responsif, mode gelap. Kurikulum minimal 200 item akurat dari salam sehari-hari sampai keigo dan kosakata akademik.

---

## Catatan untuk pengembangan lanjutan

- Tambahkan modul kana interaktif (menulis 46 hiragana/katakana satu per satu).
- Perluas skenario percakapan (hotel, telepon, wawancara kerja) dan variasi jawaban.
- Tambahkan mode AI lokal di browser (WebLLM) agar bisa berbincang tanpa API key.
- Tambahkan mode “ulangan cepat 3 menit” dan pengingat harian (Notification API).
- Tambahkan rekaman suara pengguna (MediaRecorder) untuk membandingkan pelafalan secara mandiri.
- Ganti SRS sederhana dengan SM-2 penuh bila ingin akurasi jadwal lebih tinggi.
