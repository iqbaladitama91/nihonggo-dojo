# Nihongo Dojo · 日本語道場

Aplikasi web untuk belajar bahasa Jepang mandiri dari level **N5 sampai N1** — tanpa login, tanpa server, tanpa database. Progres otomatis tersimpan di browser, dan bisa dibuatkan **file save game** sendiri.

## Menjalankan

Buka langsung `index.html`, atau lebih disarankan lewat server statis (agar mikrofon dan beberapa fitur browser berjalan normal):

```bash
cd nihongo-dojo
python3 -m http.server 8765
# buka http://localhost:8765
```

Alternatif: `npx serve .` atau ekstensi Live Server.

> Pengenalan suara memerlukan `http://localhost` atau HTTPS. Mikrofon tidak tersedia saat file dibuka lewat `file://` di beberapa browser.

## Yang bisa dilakukan

- **Kosakata harian → lanjut:** 231 kata/frasa dalam 28 pelajaran, 5 level (N5–N1).
- **Mendengar:** audio bahasa Jepang dengan **voice perempuan** (`speechSynthesis`, `ja-JP`; otomatis memilih Kyoko/Haruka/Nanami/Google 日本語), pilihan arti dari kata sekelas.
- **Save game:** simpan seluruh progres ke file `.json` dan muat kembali kapan saja, dengan ringkasan isi save sebelum memuat. Di Chrome/Edge file save bisa terhubung dan diperbarui otomatis setiap pelajaran selesai.
- **Berbicara:** rekam ucapan lewat `SpeechRecognition` (`ja-JP`), lalu dibandingkan dengan target memakai normalisasi kana/romaji dan kemiripan Levenshtein.
- **Percakapan terpandu:** 8 skenario (kafe, toko, arah, klinik, kantor, dll.), masing-masing 4 giliran. Partner bersuara, kamu menjawab lewat mikrofon atau teks, dan setiap giliran dinilai otomatis. Gratis tanpa API.
- **AI Partner (opsional):** percakapan bebas dengan AI yang membalas Jepang + kana + romaji + terjemahan + koreksi. Bisa memakai Gemini, Groq, OpenRouter, atau Ollama lokal.
- **Menulis:** ketik romaji/kana, dan jiplak karakter di kanvas dengan panduan samar + garis bantu.
- **Membaca:** kanji/kana → arti, atau kanji → cara baca.
- **Ulangan berjarak:** kotak ingatan 0–6, interval 0/1/3/7/14/30/60 hari.
- **Pustaka:** 231 entri, pencarian langsung, audio per kata.
- **Kemajuan:** XP, rentetan hari, grafik 7 hari, progres per level, info suara perempuan yang aktif, serta simpan/muat save game.
- **Panduan:** alur belajar, tips, dukungan browser, tabel 46 hiragana + 46 katakana yang bisa diklik.

## Materi N5 & N4 (menu Materi)

| Bagian | N5 | N4 |
|---|---|---|
| **Tata bahasa** | 37 pola, 6 unit | 36 pola, 6 unit (bentuk biasa, potensial, たら/ば/と, pasif, kausatif, そう, keigo dasar, dll.) |
| **Kanji** | 100 kanji, 8 set | 109 kanji, 9 set |
| **Bacaan** | 8 teks | 8 teks |
| **Mendengar** | 8 percakapan | 8 percakapan/pengumuman |
| **Kana** | 12 pelajaran (hiragana, katakana, dakuten, yōon) | — |

Setiap pola punya rumus, penjelasan, contoh beraudio, jebakan umum, dan latihan. Kuis memakai lima tipe soal (pilihan ganda, isian, susun kata, terjemahan, pasangkan) dengan penjelasan tiap jawaban; lulus bila skor ≥ 70%. Ada kuis per pola, per unit, per set kanji, ulangan kanji berjarak, dan tes gabungan per level.

Bacaan punya kana dan terjemahan yang bisa dibuka-tutup, audio per kalimat, kosakata, dan soal pemahaman. Mendengar memutar audio TTS (pembicara kedua bernada lebih rendah), dengan kecepatan normal/lambat, soal, dan naskah yang bisa dibuka setelahnya.

File: `bacaan-data.js`, `mendengar-data.js`, `materi2.js`, `grammar-n5.js`, `grammar-n4.js`, `kanji-n5.js`, `kanji-n4.js`, `materi.js`, `materi.css`. Level baru cukup menambah unit (`GRAMMAR_UNITS.push`), pola (`GRAMMAR.push`), dan set kanji dengan `level` yang sesuai, lalu menambah entri di `MZ_LEVELS`.

## Percakapan & AI gratis

Ada dua mode di menu **Percakapan**:

1. **Dialog terpandu** — langsung jalan tanpa API key. Partner bersuara bahasa Jepang, kamu menjawab lewat mikrofon atau mengetik. Tidak ada biaya dan tidak perlu internet.
2. **AI Partner** — percakapan bebas dengan Aoi. Perlu API key milikmu sendiri; key disimpan hanya di `localStorage` browser dan dikirim langsung ke provider.

Pilihan gratis yang didukung:

| Provider | Cocok untuk | Catatan |
| --- | --- | --- |
| **Google Gemini** | Paling mudah | Kuota gratis dari Google AI Studio. Buat key di `aistudio.google.com/apikey`. |
| **Groq** | Balasan cepat | Free tier. Key di `console.groq.com/keys`; base URL otomatis. |
| **OpenRouter** | Banyak pilihan model | Cari model berakhiran `:free`. Key di `openrouter.ai/keys`. |
| **Ollama** | Privat, tanpa key | Jalankan di komputer sendiri, mis. `ollama run qwen2.5:3b`, dan set `OLLAMA_ORIGINS=*`. |

Kuota gratis, nama model, dan syarat tiap provider bisa berubah. Aplikasi tidak menyediakan atau menjual API key.

### Mengisi API key

Cara biasa: buka **Percakapan → AI Partner**, tempel key, pilih model, lalu **Simpan & mulai percakapan**. Key disimpan di `localStorage` browser.

Untuk konfigurasi lokal tanpa mengetik ulang, salin `config.local.example.js` menjadi `config.local.js` dan isi key di sana:

```js
window.NIHONGO_AI_CONFIG = {
  provider: 'gemini',
  model: 'gemini-3.1-flash-lite',
  key: 'API_KEY_KAMU'
};
```

`config.local.js` sudah masuk `.gitignore` dan **tidak boleh dibagikan**. Jika folder ini akan disalin ke orang lain, hapus file tersebut atau kosongkan key-nya. Key juga tidak ikut tersimpan ke file save game.

> Catatan model: `gemini-2.5-flash` sudah tidak tersedia untuk key baru (API membalas 404). Gunakan model yang tersedia untuk akunmu, misalnya `gemini-3.1-flash-lite`. Jika model yang dipakai tidak tersedia, aplikasi membaca saran dari pesan error Google dan mencoba model pengganti secara otomatis.

## Save game

Progres otomatis tersimpan di browser, tetapi kamu bisa membuat file save seperti game:

1. Klik ikon **💾** di kanan atas, atau buka **Kemajuan → Simpan ke file**.
2. Di Chrome/Edge, pilih lokasi file `nihongo-dojo-save.json`. Setelah terhubung, setiap pelajaran selesai akan otomatis memperbarui file itu. Tautan file diingat lewat IndexedDB, jadi biasanya tetap tersambung setelah halaman dimuat ulang selama izinnya masih aktif.
3. Di browser lain, file save akan diunduh.
4. Untuk memuat: **Kemajuan → Muat dari file**, pilih file save, lalu konfirmasi ringkasan XP/pelajaran/kata.

File save memakai format:

```json
{
  "format": "nihongo-dojo-save",
  "version": 1,
  "savedAt": "2026-11-30T10:00:00.000Z",
  "summary": { "xp": 120, "lessonsDone": 5, "wordsMastered": 32 },
  "state": { "...": "seluruh progres" }
}
```

## Struktur file

| File | Isi |
| --- | --- |
| `index.html` | Kerangka halaman, sidebar, navigasi mobile |
| `styles.css` | Tema washi/vermilion, mode gelap, responsif |
| `data.js` | Kurikulum: level → modul → pelajaran → kosakata |
| `dialogues.js` | 8 skenario percakapan terpandu |
| `app.js` | Router, sesi latihan, SRS, audio, speech recognition, kanvas, dialog & AI Partner |
| `config.local.example.js` | Contoh konfigurasi AI lokal (salin jadi `config.local.js`) |
| `PROMPT.md` | Prompt lengkap untuk membangun ulang aplikasi ini |
| `README.md` | Dokumen ini |

## Menambah kosakata

Tambahkan entri di `data.js`:

```js
vocab('旅行', 'りょこう', 'ryokou', 'perjalanan')
```

lalu masukkan ke array `items` pada pelajaran yang diinginkan. Kunci progres dihitung otomatis dari `id pelajaran + jp`, jadi kata baru akan muncul sebagai materi baru.

## Catatan browser

| Fitur | Chrome/Edge | Safari | Firefox |
| --- | --- | --- | --- |
| Audio TTS | ✅ | ✅ | ✅ |
| Speech recognition | ✅ | ✅ (versi baru) | ❌ (pakai tombol “Saya sudah melafalkan”) |
| Simpan langsung ke file | ✅ | ❌ (unduh file) | ❌ (unduh file) |
| Kanvas menulis | ✅ | ✅ | ✅ |

Semua latihan selain mikrofon tetap berjalan di Firefox.

## Privasi

Tidak ada akun dan tidak ada backend. Data harian ada di `localStorage` dengan kunci `nihongo-dojo-v1` dan tema di `nihongo-dojo-theme`. Menghapus data situs akan menghapus progres di browser — gunakan **Simpan ke file** untuk mencadangkan. File save dibuat dan dibaca secara lokal oleh browser, tidak diunggah ke mana pun.

## Kredit

Dibuat sebagai proyek belajar mandiri. Audio dan pengenalan suara memakai API bawaan browser; kualitas suara bergantung pada voice Jepang yang terpasang di sistem.
