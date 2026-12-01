/* =========================================================
   Nihongo Dojo — aplikasi belajar bahasa Jepang
   Tanpa login. Progres disimpan di localStorage.
   ========================================================= */
'use strict';

const STORE_KEY = 'nihongo-dojo-v1';
const THEME_KEY = 'nihongo-dojo-theme';
const GOAL_XP = 60;
const INTERVALS = [0, 1, 3, 7, 14, 30, 60];

/* ------------------------- state ------------------------- */

function defaultState() {
  return {
    xp: 0,
    streak: { count: 0, last: null },
    activity: {},
    items: {},
    lessons: {},
    dialogues: {},
    settings: { rate: 0.85 },
    lastLesson: null,
    lastSaveAt: null,
    lastSaveName: null
  };
}

function normalizeState(saved) {
  const base = defaultState();
  const data = saved && typeof saved === 'object' ? saved : {};
  return {
    ...base,
    ...data,
    streak: { ...base.streak, ...(data.streak || {}) },
    settings: { ...base.settings, ...(data.settings || {}) },
    activity: data.activity || {},
    items: data.items || {},
    lessons: data.lessons || {},
    dialogues: data.dialogues || {}
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    return normalizeState(JSON.parse(raw));
  } catch (err) {
    return defaultState();
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (err) {
    /* localStorage penuh / diblokir — abaikan */
  }
}

/* ------------------------- save game (file) ------------------------- */

let saveFileHandle = null;
const SAVE_FILE_NAME = 'nihongo-dojo-save.json';
const IDB_NAME = 'nihongo-dojo-files';
const IDB_STORE = 'handles';

function idbOpen() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('no-indexeddb'));
      return;
    }
    const req = window.indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbPut(key, value) {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbDelete(key) {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function idbGet(key) {
  const db = await idbOpen();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function rememberSaveHandle(handle) {
  try {
    if (handle) await idbPut('saveFileHandle', handle);
    else await idbDelete('saveFileHandle');
  } catch (err) {
    /* IndexedDB tidak tersedia — file save tetap bisa dipakai manual */
  }
}

async function restoreSaveHandle() {
  try {
    const handle = await idbGet('saveFileHandle');
    if (!handle || !handle.name) return;
    saveFileHandle = handle;
    state.lastSaveName = handle.name;
    updateSaveUI();
  } catch (err) {
    /* abaikan */
  }
}

function buildSavePayload() {
  const lessonsDone = Object.values(state.lessons).filter((l) => l && l.done).length;
  return {
    format: 'nihongo-dojo-save',
    version: 1,
    game: 'Nihongo Dojo',
    savedAt: state.lastSaveAt || new Date().toISOString(),
    summary: {
      xp: state.xp,
      streak: state.streak.count,
      lessonsDone,
      wordsMastered: masteredCount(),
      lastLesson: state.lastLesson
    },
    state
  };
}

function formatSaveDate(iso) {
  if (!iso) return 'Belum pernah';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Tidak diketahui';
  return d.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
}

function updateSaveUI() {
  document.querySelectorAll('[data-save-time]').forEach((el) => {
    el.textContent = formatSaveDate(state.lastSaveAt);
  });
  document.querySelectorAll('[data-save-file]').forEach((el) => {
    el.textContent = saveFileHandle
      ? saveFileHandle.name
      : state.lastSaveName || 'Belum terhubung ke file';
  });
  document.querySelectorAll('[data-save-linked]').forEach((el) => {
    el.hidden = !saveFileHandle;
  });
}

function downloadText(text, filename) {
  const blob = new Blob([text], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function saveGame(forcePicker = false) {
  let handle = saveFileHandle;

  if (typeof window.showSaveFilePicker === 'function' && (!handle || forcePicker)) {
    try {
      handle = await window.showSaveFilePicker({
        suggestedName: SAVE_FILE_NAME,
        types: [{ description: 'Nihongo Dojo save game', accept: { 'application/json': ['.json'] } }]
      });
      saveFileHandle = handle;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      handle = null;
      saveFileHandle = null;
    }
  }

  state.lastSaveAt = new Date().toISOString();
  state.lastSaveName = handle ? handle.name : SAVE_FILE_NAME;
  saveState();

  const json = JSON.stringify(buildSavePayload(), null, 2);

  if (handle) {
    try {
      let permission = await handle.queryPermission({ mode: 'readwrite' });
      if (permission !== 'granted') permission = await handle.requestPermission({ mode: 'readwrite' });
      if (permission === 'granted') {
        const writable = await handle.createWritable();
        await writable.write(json);
        await writable.close();
        await rememberSaveHandle(handle);
        updateSaveUI();
        toast('Game tersimpan ke ' + handle.name);
        return;
      }
    } catch (err) {
      saveFileHandle = null;
    }
  }

  downloadText(json, SAVE_FILE_NAME);
  updateSaveUI();
  toast('File save game diunduh. Muat lewat Kemajuan → Muat dari file.');
}

/* Simpan otomatis setelah pelajaran selesai, hanya jika file save sudah terhubung
   dan izinnya masih aktif. Tidak pernah memunculkan dialog. */
async function autoSaveLinked() {
  if (!saveFileHandle) return;
  try {
    const permission = await saveFileHandle.queryPermission({ mode: 'readwrite' });
    if (permission !== 'granted') return;
    state.lastSaveAt = new Date().toISOString();
    state.lastSaveName = saveFileHandle.name;
    saveState();
    const writable = await saveFileHandle.createWritable();
    await writable.write(JSON.stringify(buildSavePayload(), null, 2));
    await writable.close();
    updateSaveUI();
    toast('Save game diperbarui otomatis.');
  } catch (err) {
    /* biarkan; penyimpanan lokal tetap jalan */
  }
}

async function loadGame() {
  if (typeof window.showOpenFilePicker === 'function') {
    try {
      const [handle] = await window.showOpenFilePicker({
        multiple: false,
        types: [{ description: 'Nihongo Dojo save game', accept: { 'application/json': ['.json'] } }]
      });
      const file = await handle.getFile();
      await applySaveFile(file, handle);
    } catch (err) {
      if (err && err.name !== 'AbortError') toast('Gagal membuka file save.');
    }
    return;
  }

  const input = document.getElementById('loadSaveInput');
  if (input) {
    input.value = '';
    input.click();
  }
}

async function applySaveFile(file, handle) {
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    const wrapped = data && data.format === 'nihongo-dojo-save' && data.state;
    const incoming = wrapped ? data.state : data;

    if (!incoming || typeof incoming !== 'object' || typeof incoming.xp !== 'number' || typeof incoming.items !== 'object') {
      throw new Error('format');
    }

    const summary = wrapped ? data.summary || {} : {};
    const savedAt = wrapped ? data.savedAt : null;
    const xp = typeof summary.xp === 'number' ? summary.xp : incoming.xp;
    const lessons = typeof summary.lessonsDone === 'number'
      ? summary.lessonsDone
      : Object.values(incoming.lessons || {}).filter((l) => l && l.done).length;
    const words = typeof summary.wordsMastered === 'number'
      ? summary.wordsMastered
      : Object.values(incoming.items || {}).filter((p) => p && p.box >= 4).length;

    const ok = window.confirm(
      `Muat save game?\n\nXP: ${xp}\nPelajaran selesai: ${lessons}\nKata dikuasai: ${words}\nDisimpan: ${savedAt ? formatSaveDate(savedAt) : 'file lama tanpa metadata'}\n\nProgres saat ini akan diganti.`
    );
    if (!ok) return;

    state = normalizeState(incoming);
    state.lastSaveAt = savedAt || new Date().toISOString();
    state.lastSaveName = file.name;
    saveFileHandle = handle || null;
    rememberSaveHandle(handle || null);
    saveState();
    render(true);
    toast('Save game dimuat dari ' + file.name);
  } catch (err) {
    toast('File save tidak valid. Pastikan file berasal dari Nihongo Dojo.');
  }
}

/* ------------------------- data ------------------------- */

const HIRAGANA = [
  ['あ', 'a'], ['い', 'i'], ['う', 'u'], ['え', 'e'], ['お', 'o'],
  ['か', 'ka'], ['き', 'ki'], ['く', 'ku'], ['け', 'ke'], ['こ', 'ko'],
  ['さ', 'sa'], ['し', 'shi'], ['す', 'su'], ['せ', 'se'], ['そ', 'so'],
  ['た', 'ta'], ['ち', 'chi'], ['つ', 'tsu'], ['て', 'te'], ['と', 'to'],
  ['な', 'na'], ['に', 'ni'], ['ぬ', 'nu'], ['ね', 'ne'], ['の', 'no'],
  ['は', 'ha'], ['ひ', 'hi'], ['ふ', 'fu'], ['へ', 'he'], ['ほ', 'ho'],
  ['ま', 'ma'], ['み', 'mi'], ['む', 'mu'], ['め', 'me'], ['も', 'mo'],
  ['や', 'ya'], ['ゆ', 'yu'], ['よ', 'yo'],
  ['ら', 'ra'], ['り', 'ri'], ['る', 'ru'], ['れ', 're'], ['ろ', 'ro'],
  ['わ', 'wa'], ['を', 'wo'], ['ん', 'n']
];

const KATAKANA = [
  ['ア', 'a'], ['イ', 'i'], ['ウ', 'u'], ['エ', 'e'], ['オ', 'o'],
  ['カ', 'ka'], ['キ', 'ki'], ['ク', 'ku'], ['ケ', 'ke'], ['コ', 'ko'],
  ['サ', 'sa'], ['シ', 'shi'], ['ス', 'su'], ['セ', 'se'], ['ソ', 'so'],
  ['タ', 'ta'], ['チ', 'chi'], ['ツ', 'tsu'], ['テ', 'te'], ['ト', 'to'],
  ['ナ', 'na'], ['ニ', 'ni'], ['ヌ', 'nu'], ['ネ', 'ne'], ['ノ', 'no'],
  ['ハ', 'ha'], ['ヒ', 'hi'], ['フ', 'fu'], ['ヘ', 'he'], ['ホ', 'ho'],
  ['マ', 'ma'], ['ミ', 'mi'], ['ム', 'mu'], ['メ', 'me'], ['モ', 'mo'],
  ['ヤ', 'ya'], ['ユ', 'yu'], ['ヨ', 'yo'],
  ['ラ', 'ra'], ['リ', 'ri'], ['ル', 'ru'], ['レ', 're'], ['ロ', 'ro'],
  ['ワ', 'wa'], ['ヲ', 'wo'], ['ン', 'n']
];

const ALL_LESSONS = CURRICULUM.flatMap((lv) =>
  lv.modules.flatMap((m) =>
    m.lessons.map((lesson) => ({
      ...lesson,
      levelId: lv.id,
      level: lv.level,
      levelName: lv.name,
      levelColor: lv.color,
      moduleId: m.id,
      moduleTitle: m.title
    }))
  )
);

function allItems() {
  return ALL_LESSONS.flatMap((lesson) =>
    lesson.items.map((it) => ({
      ...it,
      key: `${lesson.id}::${it.jp}`,
      lessonId: lesson.id,
      levelId: lesson.levelId,
      level: lesson.level
    }))
  );
}

function findLesson(id) {
  return ALL_LESSONS.find((l) => l.id === id);
}

function levelOfLesson(id) {
  const lesson = findLesson(id);
  return lesson ? lesson.levelId : 'n5';
}

function isLessonDone(id) {
  return Boolean(state.lessons[id] && state.lessons[id].done);
}

function levelStats(levelId) {
  const level = CURRICULUM.find((l) => l.id === levelId);
  if (!level) return { total: 0, done: 0, pct: 0 };
  const lessons = level.modules.flatMap((m) => m.lessons);
  const done = lessons.filter((l) => isLessonDone(l.id)).length;
  return {
    total: lessons.length,
    done,
    pct: lessons.length ? Math.round((done / lessons.length) * 100) : 0
  };
}

function dueItems(limit = 12) {
  const now = Date.now();
  const due = allItems().filter((it) => {
    const p = state.items[it.key];
    return p && p.due <= now;
  });
  return shuffle(due).slice(0, limit);
}

function dueCount() {
  const now = Date.now();
  return Object.values(state.items).filter((p) => p.due <= now).length;
}

function masteredCount() {
  return Object.values(state.items).filter((p) => p.box >= 4).length;
}

function recordItem(item, ok) {
  const prev = state.items[item.key] || { box: 0, due: 0, seen: 0, right: 0, wrong: 0 };
  prev.seen += 1;
  if (ok) {
    prev.right += 1;
    prev.box = Math.min(prev.box + 1, 6);
  } else {
    prev.wrong += 1;
    prev.box = Math.max(prev.box - 1, 0);
  }
  prev.due = Date.now() + INTERVALS[prev.box] * 86400000;
  state.items[item.key] = prev;
  saveState();
}

/* ------------------------- utils ------------------------- */

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function dateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function todayXp() {
  return state.activity[dateKey()] || 0;
}

function normalize(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .replace(/[\s、。,.!?！？・「」『』（）()ー~〜\-–—'’"“”]/g, '');
}

const KANA_SINGLE = {
  'あ': 'a', 'い': 'i', 'う': 'u', 'え': 'e', 'お': 'o',
  'か': 'ka', 'き': 'ki', 'く': 'ku', 'け': 'ke', 'こ': 'ko',
  'さ': 'sa', 'し': 'shi', 'す': 'su', 'せ': 'se', 'そ': 'so',
  'た': 'ta', 'ち': 'chi', 'つ': 'tsu', 'て': 'te', 'と': 'to',
  'な': 'na', 'に': 'ni', 'ぬ': 'nu', 'ね': 'ne', 'の': 'no',
  'は': 'ha', 'ひ': 'hi', 'ふ': 'fu', 'へ': 'he', 'ほ': 'ho',
  'ま': 'ma', 'み': 'mi', 'む': 'mu', 'め': 'me', 'も': 'mo',
  'や': 'ya', 'ゆ': 'yu', 'よ': 'yo',
  'ら': 'ra', 'り': 'ri', 'る': 'ru', 'れ': 're', 'ろ': 'ro',
  'わ': 'wa', 'を': 'o', 'ん': 'n',
  'が': 'ga', 'ぎ': 'gi', 'ぐ': 'gu', 'げ': 'ge', 'ご': 'go',
  'ざ': 'za', 'じ': 'ji', 'ず': 'zu', 'ぜ': 'ze', 'ぞ': 'zo',
  'だ': 'da', 'ぢ': 'ji', 'づ': 'zu', 'で': 'de', 'ど': 'do',
  'ば': 'ba', 'び': 'bi', 'ぶ': 'bu', 'べ': 'be', 'ぼ': 'bo',
  'ぱ': 'pa', 'ぴ': 'pi', 'ぷ': 'pu', 'ぺ': 'pe', 'ぽ': 'po',
  'ぁ': 'a', 'ぃ': 'i', 'ぅ': 'u', 'ぇ': 'e', 'ぉ': 'o',
  'ゃ': 'ya', 'ゅ': 'yu', 'ょ': 'yo', 'ゎ': 'wa',
  'ゔ': 'vu', 'ゕ': 'ka', 'ゖ': 'ke'
};

const KANA_DIGRAPHS = {
  'きゃ': 'kya', 'きゅ': 'kyu', 'きょ': 'kyo',
  'しゃ': 'sha', 'しゅ': 'shu', 'しょ': 'sho', 'しぇ': 'she',
  'ちゃ': 'cha', 'ちゅ': 'chu', 'ちょ': 'cho', 'ちぇ': 'che',
  'にゃ': 'nya', 'にゅ': 'nyu', 'にょ': 'nyo',
  'ひゃ': 'hya', 'ひゅ': 'hyu', 'ひょ': 'hyo',
  'みゃ': 'mya', 'みゅ': 'myu', 'みょ': 'myo',
  'りゃ': 'rya', 'りゅ': 'ryu', 'りょ': 'ryo',
  'ぎゃ': 'gya', 'ぎゅ': 'gyu', 'ぎょ': 'gyo',
  'じゃ': 'ja', 'じゅ': 'ju', 'じょ': 'jo', 'じぇ': 'je',
  'びゃ': 'bya', 'びゅ': 'byu', 'びょ': 'byo',
  'ぴゃ': 'pya', 'ぴゅ': 'pyu', 'ぴょ': 'pyo',
  'ふぁ': 'fa', 'ふぃ': 'fi', 'ふぇ': 'fe', 'ふぉ': 'fo',
  'てぃ': 'ti', 'でぃ': 'di', 'とぅ': 'tu', 'どぅ': 'du',
  'うぃ': 'wi', 'うぇ': 'we', 'うぉ': 'wo',
  'いぇ': 'ye', 'きぇ': 'kye',
  'ゔぁ': 'va', 'ゔぃ': 'vi', 'ゔぇ': 've', 'ゔぉ': 'vo'
};

/* Fallback romaji untuk balasan AI yang lupa mengisi field romaji. */
function kanaToRomaji(input) {
  const text = String(input || '')
    .replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .replace(/こんにちは/g, 'こんにちわ')
    .replace(/こんばんは/g, 'こんばんわ');
  let out = '';

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const pair = text.slice(i, i + 2);

    if (KANA_DIGRAPHS[pair]) {
      out += KANA_DIGRAPHS[pair];
      i += 1;
      continue;
    }

    if (ch === 'っ') {
      const nextPair = text.slice(i + 1, i + 3);
      const next = KANA_DIGRAPHS[nextPair] || KANA_SINGLE[text[i + 1]] || '';
      if (/^[a-z]/.test(next)) out += next[0];
      continue;
    }

    if (ch === 'ー') {
      if (/[aeiou]$/.test(out)) out += out[out.length - 1];
      continue;
    }

    if (KANA_SINGLE[ch]) {
      out += KANA_SINGLE[ch];
      continue;
    }

    out += ch;
  }

  return out
    .replace(/、/g, ', ')
    .replace(/。/g, '. ')
    .replace(/！/g, '! ')
    .replace(/？/g, '? ')
    .replace(/\s+/g, ' ')
    .trim();
}

function similarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const m = a.length;
  const n = b.length;
  if (!m || !n) return 0;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
  }
  return 1 - dp[m][n] / Math.max(m, n);
}

function matchesSpeech(item, heard) {
  const h = normalize(heard);
  if (!h) return false;
  const candidates = [item.jp, item.kana, item.romaji].map(normalize).filter(Boolean);
  return candidates.some((c) => {
    if (!c) return false;
    if (h === c) return true;
    if (h.length >= 2 && (h.includes(c) || c.includes(h))) return true;
    return similarity(h, c) >= 0.7;
  });
}

function matchesTyped(item, value) {
  const v = normalize(value);
  if (!v) return false;
  const candidates = [item.romaji, item.kana, item.jp].map(normalize).filter(Boolean);
  return candidates.some((c) => c && (v === c || similarity(v, c) >= 0.85));
}

function fmtDate(d = new Date()) {
  return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
}

/* ------------------------- XP & streak ------------------------- */

function addXp(amount) {
  state.xp += amount;
  const key = dateKey();
  state.activity[key] = (state.activity[key] || 0) + amount;
  bumpStreak();
  saveState();
}

function bumpStreak() {
  const today = dateKey();
  if (state.streak.last === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  state.streak.count = state.streak.last === dateKey(yesterday) ? state.streak.count + 1 : 1;
  state.streak.last = today;
}

/* ------------------------- audio & speech ------------------------- */

/* Nama-nama voice Jepang perempuan yang umum di macOS, Windows, Chrome, Android, iOS. */
const FEMALE_VOICE_HINTS = [
  'kyoko', 'kyōko', 'haruka', 'ayumi', 'nanami', 'mizuki', 'akari', 'sayaka',
  'shizuka', 'sakura', 'naomi', 'mei', 'yuki', 'o-ren', 'google 日本語',
  'google japanese', '日本語'
];
const SECONDARY_FEMALE_HINTS = ['female', 'perempuan', 'wanita', 'grandma', 'flo', 'sandy', 'shelley'];
const MALE_VOICE_HINTS = [
  'otoya', 'otōya', 'hattori', 'ichiro', 'ichirō', 'takumi', 'keita',
  'daichi', 'naoki', 'hitoshi', 'kenta', 'takeshi', 'male', 'pria', 'laki',
  'grandpa', 'eddy', 'reed', 'rocko'
];

let jaVoice = null;
let jaVoices = [];

function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices();
  jaVoices = voices.filter((v) => /^ja(-|_|$)/i.test(v.lang));

  let best = null;
  let bestScore = -Infinity;

  jaVoices.forEach((voice) => {
    const name = voice.name.toLowerCase();
    let score = 0;

    if (/^ja[-_]?jp/i.test(voice.lang)) score += 5;
    else if (/^ja/i.test(voice.lang)) score += 2;

    if (FEMALE_VOICE_HINTS.some((hint) => name.includes(hint))) score += 30;
    else if (SECONDARY_FEMALE_HINTS.some((hint) => name.includes(hint))) score += 10;
    if (MALE_VOICE_HINTS.some((hint) => name.includes(hint))) score -= 40;
    if (name.includes('google')) score += 2;
    if (name.includes('natural') || name.includes('neural')) score += 2;
    if (voice.localService) score += 4;

    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  });

  jaVoice = best || null;
  updateVoiceLabels();
}

function updateVoiceLabels() {
  const label = jaVoice ? `${jaVoice.name} · ${jaVoice.lang}` : 'Belum tersedia di browser ini';
  document.querySelectorAll('[data-voice-name]').forEach((el) => {
    el.textContent = label;
  });
  document.querySelectorAll('[data-voice-count]').forEach((el) => {
    el.textContent = jaVoices.length ? `${jaVoices.length} suara Jepang terdeteksi` : 'Menunggu daftar suara…';
  });
}

if ('speechSynthesis' in window) {
  try {
    pickVoice();
    /* Safari/iOS lama: speechSynthesis bukan EventTarget, jadi addEventListener
       tidak ada dan melempar TypeError yang menghentikan seluruh app.js. */
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', pickVoice);
    } else {
      window.speechSynthesis.onvoiceschanged = pickVoice;
    }
  } catch (err) { /* suara tidak wajib agar aplikasi tetap jalan */ }
}

/* Pastikan yang dipakai selalu voice perempuan, lalu naikkan sedikit pitch
   hanya jika sistem sama sekali tidak menyediakan voice perempuan. */
function speak(text, rate) {
  if (!('speechSynthesis' in window)) {
    toast('Browser ini tidak mendukung audio suara.');
    return;
  }
  if (!jaVoice) pickVoice();
  const utter = new SpeechSynthesisUtterance(String(text));
  utter.lang = 'ja-JP';
  utter.rate = rate || state.settings.rate;
  utter.pitch = 1;

  if (jaVoice) {
    utter.voice = jaVoice;
    const name = jaVoice.name.toLowerCase();
    const isFemale =
      FEMALE_VOICE_HINTS.some((hint) => name.includes(hint)) ||
      SECONDARY_FEMALE_HINTS.some((hint) => name.includes(hint));
    const isMale = MALE_VOICE_HINTS.some((hint) => name.includes(hint));
    if (!isFemale && isMale) utter.pitch = 1.18;
  }

  speakUtterances([utter]);
}

/* iOS/Safari: cancel() yang langsung disusul speak() membuang ucapan baru, dan mesin
   bisa tertahan dalam status paused. Beri jeda singkat dan resume() sebelum bicara. */
let speakHinted = false;
function speakUtterances(list) {
  const synth = window.speechSynthesis;
  const busy = synth.speaking || synth.pending;
  try { synth.cancel(); } catch (e) { /* abaikan */ }
  const run = () => {
    try { if (synth.paused) synth.resume(); } catch (e) { /* abaikan */ }
    list.forEach((u) => synth.speak(u));
    if (!speakHinted) {
      speakHinted = true;
      if (!jaVoices.length) {
        toast('Suara Jepang belum terpasang. iPhone: Pengaturan > Aksesibilitas > Konten Terucap > Suara > Jepang. Pastikan juga tombol senyap iPhone nonaktif.');
      } else if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        toast('Tidak ada suara? Matikan mode senyap (tombol di sisi iPhone) dan naikkan volume.');
      }
    }
  };
  if (busy) setTimeout(run, 80); else run();
}

let activeRec = null;

function micErrorMessage(code) {
  if (code === 'unsupported') return 'Pengenalan suara belum didukung. Gunakan Chrome, Edge, atau Safari terbaru.';
  if (code === 'not-allowed' || code === 'service-not-allowed') return 'Akses mikrofon ditolak. Izinkan mikrofon di browser, lalu coba lagi.';
  if (code === 'no-speech') return 'Belum terdengar suara. Coba lagi lebih dekat ke mikrofon.';
  if (code === 'audio-capture') return 'Mikrofon tidak ditemukan. Periksa perangkat audio.';
  if (code === 'network') return 'Layanan pengenalan suara tidak dapat dihubungi. Periksa koneksi internet.';
  if (code === 'busy') return 'Mikrofon sedang sibuk. Tunggu sebentar lalu coba lagi.';
  return 'Pengenalan suara gagal. Coba lagi.';
}

/* Satu pintu untuk SpeechRecognition; dipakai latihan kata, dialog, dan AI. */
function recognizeOnce(handlers = {}) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    if (handlers.onError) handlers.onError('unsupported');
    return false;
  }
  if (activeRec) {
    try { activeRec.abort(); } catch (err) { /* noop */ }
    activeRec = null;
  }

  const rec = new SR();
  activeRec = rec;
  rec.lang = 'ja-JP';
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 5;

  let finalText = '';

  rec.onstart = () => {
    if (handlers.onStart) handlers.onStart();
  };

  rec.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      if (result.isFinal) finalText += result[0].transcript;
      else interim += result[0].transcript;
    }
    if (handlers.onInterim) handlers.onInterim((finalText || interim || '').trim());
  };

  rec.onerror = (event) => {
    activeRec = null;
    if (event.error !== 'aborted' && handlers.onError) handlers.onError(event.error);
  };

  rec.onend = () => {
    activeRec = null;
    if (handlers.onEnd) handlers.onEnd();
    const text = finalText.trim();
    if (text) {
      if (handlers.onFinal) handlers.onFinal(text);
    } else if (handlers.onEmpty) {
      handlers.onEmpty();
    }
  };

  try {
    rec.start();
    return true;
  } catch (err) {
    activeRec = null;
    if (handlers.onError) handlers.onError('busy');
    return false;
  }
}

function startRecognition() {
  recognizeOnce({
    onStart: () => setMicState(true),
    onInterim: (text) => {
      const heard = document.getElementById('heardText');
      if (heard) heard.textContent = text || '…';
    },
    onEmpty: () => {
      const heard = document.getElementById('heardText');
      if (heard) heard.textContent = 'Belum ada suara yang terdeteksi.';
    },
    onError: (code) => {
      setMicState(false);
      toast(micErrorMessage(code));
    },
    onEnd: () => setMicState(false),
    onFinal: (text) => {
      if (!session || session.finished) return;
      const q = currentQ();
      if (!q || q.type !== 'speak') return;
      grade(q, matchesSpeech(q.item, text), text);
    }
  });
}

function setMicState(listening) {
  const btn = document.querySelector('[data-action="mic"]');
  if (!btn) return;
  btn.classList.toggle('listening', listening);
  btn.innerHTML = listening ? '● <span>Mendengarkan…</span>' : '🎙️ <span>Ucapkan sekarang</span>';
}

/* ------------------------- toast & error ------------------------- */

function toast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('show'), 20);
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 300);
  }, 3200);
}

window.addEventListener('error', (event) => {
  if (!document.body) return;
  // Abaikan error dari skrip luar (ekstensi/terjemahan browser): tanpa nama file atau beda asal.
  // Skrip yang disisipkan (mis. Brave Wallet) memakai URL halaman sebagai nama file, jadi harus berakhiran .js.
  if (!event.filename || event.filename.indexOf(location.origin) !== 0) return;
  if (!/\.js(\?.*)?$/.test(event.filename)) return;
  if (/window\.ethereum/.test(event.message || '')) return;
  const old = document.querySelector('.fatal');
  if (old) old.remove();
  const box = document.createElement('div');
  box.className = 'fatal';
  const where = event.filename
    ? ' (' + String(event.filename).split('/').pop() + ':' + (event.lineno || '?') + ')'
    : '';
  box.textContent = 'Terjadi kesalahan: ' + (event.message || 'tidak diketahui') + where;
  box.addEventListener('click', () => box.remove());
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 3000);
});

/* ------------------------- session engine ------------------------- */

let session = null;
let lastHash = null;

function buildQueue(items, mode) {
  const queue = [];
  const isLesson = mode === 'lesson';

  if (isLesson) {
    items.forEach((it) => queue.push({ type: 'intro', item: it }));
  }

  const pool = shuffle(items);
  if (!pool.length) return queue;

  const count = isLesson ? items.length : Math.min(items.length, 12);
  const lessonTypes = ['listen', 'meaning', 'reading', 'speak', 'type', 'trace'];
  const reviewTypes = ['listen', 'meaning', 'speak', 'type', 'reading'];
  const freeTypes = ['listen', 'meaning', 'speak', 'type', 'trace', 'reading'];
  const types = isLesson ? lessonTypes : mode === 'free' ? freeTypes : reviewTypes;

  for (let i = 0; i < count; i++) {
    const item = pool[i % pool.length];
    let type = types[i % types.length];

    if (type === 'reading' && normalize(item.kana) === normalize(item.jp)) type = 'meaning';
    if (type === 'trace' && !/[\u3040-\u30ff\u4e00-\u9fff]/.test(item.jp)) type = 'type';
    queue.push({ type, item });
  }
  return queue;
}

function startSession(config) {
  let items = [];
  let title = '';

  if (config.mode === 'lesson' && config.lesson) {
    const lesson = config.lesson;
    items = lesson.items.map((it) => ({
      ...it,
      key: `${lesson.id}::${it.jp}`,
      lessonId: lesson.id,
      levelId: lesson.levelId
    }));
    title = lesson.title;
  } else if (config.mode === 'review') {
    items = dueItems(12);
    title = 'Ulangan hari ini';
  } else {
    const pool = allItems().filter((it) => !config.level || it.levelId === config.level);
    items = shuffle(pool).slice(0, Math.min(10, pool.length));
    title = config.level ? `Latihan bebas ${config.level.toUpperCase()}` : 'Latihan acak';
  }

  if (!items.length) {
    toast('Belum ada kata yang bisa dilatih di sini.');
    return false;
  }

  session = {
    mode: config.mode,
    title,
    lessonId: config.mode === 'lesson' && config.lesson ? config.lesson.id : null,
    level: config.level || null,
    queue: buildQueue(items, config.mode),
    index: 0,
    answered: 0,
    correct: 0,
    xp: 0,
    finished: false,
    config: {
      mode: config.mode,
      lessonId: config.mode === 'lesson' && config.lesson ? config.lesson.id : null,
      level: config.level || null
    }
  };
  return true;
}

function currentQ() {
  return session && !session.finished ? session.queue[session.index] : null;
}

function buildChoice(q) {
  const field = q.type === 'reading' ? 'kana' : 'id';
  const target = q.item[field];
  const pool = allItems().filter((it) => it.key !== q.item.key && it[field] !== target);
  const sameLesson = pool.filter((it) => it.lessonId === q.item.lessonId);

  const chosen = [];
  const seenKeys = new Set();
  const seenLabels = new Set();

  for (const group of [shuffle(sameLesson), shuffle(pool)]) {
    for (const it of group) {
      if (chosen.length >= 3) break;
      if (seenKeys.has(it.key) || seenLabels.has(it[field])) continue;
      seenKeys.add(it.key);
      seenLabels.add(it[field]);
      chosen.push(it);
    }
    if (chosen.length >= 3) break;
  }

  const options = shuffle([q.item, ...chosen]).map((it) => ({
    label: it[field],
    correct: it.key === q.item.key
  }));
  q.options = options;
}

function grade(q, ok, given, picked) {
  if (!q.graded) {
    q.graded = true;
    session.answered += 1;
    if (ok) session.correct += 1;
    recordItem(q.item, ok);
    const gain = ok ? 10 : 2;
    q.xpGain = gain;
    session.xp += gain;
    addXp(gain);
  }
  q.result = { ok, given: given || '', picked: typeof picked === 'number' ? picked : null };
  render();
}

function advance() {
  if (!session) return;
  session.index += 1;
  if (session.index >= session.queue.length) {
    finishSession();
    return;
  }
  render();
}

function finishSession() {
  if (!session) return;
  session.finished = true;
  if (session.mode === 'lesson' && session.lessonId) {
    const firstTime = !isLessonDone(session.lessonId);
    state.lessons[session.lessonId] = { done: true, at: Date.now() };
    state.lastLesson = session.lessonId;
    saveState();
    if (firstTime) {
      session.xp += 25;
      addXp(25);
    }
  }
  render();
  autoSaveLinked();
}

/* ------------------------- percakapan terpandu ------------------------- */

let convo = null;
let talkTab = 'guided';

function findDialogue(id) {
  return DIALOGUES.find((d) => d.id === id);
}

function dialogueDone(id) {
  return Boolean(state.dialogues && state.dialogues[id] && state.dialogues[id].done);
}

function currentTurn() {
  return convo && !convo.finished ? convo.scenario.turns[convo.index] : null;
}

function startDialogue(id) {
  const scenario = findDialogue(id);
  if (!scenario) {
    toast('Skenario tidak ditemukan.');
    return;
  }
  convo = {
    scenario,
    index: 0,
    history: [],
    result: null,
    attempts: 0,
    xp: 0,
    finished: false,
    spokenFor: -1,
    startedAt: Date.now()
  };
  talkTab = 'guided';
  if (location.hash === '#/bincang') render(true);
  else location.hash = '#/bincang';
}

function matchesDialogueAnswer(you, heard) {
  const h = normalize(heard);
  if (!h) return false;
  const candidates = [you.jp, you.kana, you.romaji, ...(you.accept || [])]
    .map(normalize)
    .filter(Boolean);
  return candidates.some((c) => {
    if (h === c) return true;
    if (h.length >= 2 && (h.includes(c) || c.includes(h))) return true;
    return similarity(h, c) >= 0.66;
  });
}

function dialogueGrade(ok, given) {
  const turn = currentTurn();
  if (!convo || convo.finished || !turn || convo.result) return;
  const gain = ok ? (convo.attempts === 0 ? 8 : 3) : 2;
  convo.result = { ok, given: given || '', gain: ok ? gain : 0 };
  if (ok) {
    convo.xp += gain;
    addXp(gain);
  } else {
    convo.attempts += 1;
    addXp(2);
  }
  render();
}

function advanceDialogue() {
  const turn = currentTurn();
  if (!convo || !turn) return;
  convo.history.push({
    partner: turn.partner,
    you: turn.you,
    given: convo.result ? convo.result.given : '',
    ok: Boolean(convo.result && convo.result.ok)
  });
  convo.index += 1;
  convo.result = null;
  convo.attempts = 0;
  if (convo.index >= convo.scenario.turns.length) finishDialogue();
  else render();
}

function skipDialogueTurn() {
  if (!convo || convo.finished) return;
  if (!convo.result) convo.result = { ok: false, given: '(dilewati)', gain: 0 };
  advanceDialogue();
}

function finishDialogue() {
  if (!convo) return;
  convo.finished = true;
  const firstTime = !dialogueDone(convo.scenario.id);
  state.dialogues[convo.scenario.id] = { done: true, at: Date.now() };
  saveState();
  if (firstTime) {
    convo.xp += 30;
    addXp(30);
  }
  render();
  setTimeout(() => speak(convo.scenario.outro.jp), 250);
}

function checkDialogueTyped() {
  const turn = currentTurn();
  if (!convo || !turn || convo.result) return;
  const input = document.getElementById('dialogueInput');
  const value = input ? input.value.trim() : '';
  if (!value) {
    toast('Tulis balasanmu dulu, ya.');
    if (input) input.focus();
    return;
  }
  dialogueGrade(matchesDialogueAnswer(turn.you, value), value);
}

function startDialogueRecognition() {
  const turn = currentTurn();
  if (!convo || !turn || convo.result) return;
  const btn = document.querySelector('[data-action="dialogue-mic"]');
  const setListening = (on) => {
    if (!btn) return;
    btn.classList.toggle('listening', on);
    btn.innerHTML = on ? '● <span>Mendengarkan…</span>' : '🎙️ <span>Ucapkan</span>';
  };

  recognizeOnce({
    onStart: () => setListening(true),
    onInterim: (text) => {
      const el = document.getElementById('dialogueHeard');
      if (el) el.textContent = text || '…';
    },
    onEmpty: () => {
      const el = document.getElementById('dialogueHeard');
      if (el) el.textContent = 'Belum ada suara yang terdeteksi.';
    },
    onError: (code) => {
      setListening(false);
      toast(micErrorMessage(code));
    },
    onEnd: () => setListening(false),
    onFinal: (text) => dialogueGrade(matchesDialogueAnswer(turn.you, text), text)
  });
}

/* ------------------------- AI partner ------------------------- */

const AI_STORE_KEY = 'nihongo-dojo-ai';
const AI_DEFAULTS = {
  provider: 'gemini',
  key: '',
  model: 'gemini-3.1-flash-lite',
  base: '',
  level: 'N5',
  topic: 'Perkenalan'
};
const AI_PROVIDERS = {
  gemini: { model: 'gemini-3.1-flash-lite', base: '' },
  groq: { model: 'llama-3.3-70b-versatile', base: 'https://api.groq.com/openai/v1' },
  openrouter: { model: 'meta-llama/llama-3.3-70b-instruct:free', base: 'https://openrouter.ai/api/v1' },
  ollama: { model: 'qwen2.5:3b', base: 'http://localhost:11434/v1' }
};

function loadAiConfig() {
  const local = (typeof window !== 'undefined' && window.NIHONGO_AI_CONFIG) || {};
  const defaults = { ...AI_DEFAULTS, ...local };
  try {
    const raw = localStorage.getItem(AI_STORE_KEY);
    return forceGemini(raw ? { ...defaults, ...JSON.parse(raw) } : { ...defaults });
  } catch (err) {
    return forceGemini({ ...defaults });
  }
}

/* Aplikasi hanya memakai Google Gemini (free tier). Setelan lama dari
   provider lain diabaikan agar model/base URL tidak salah pasang. */
function forceGemini(cfg) {
  const out = { ...cfg, provider: 'gemini', base: '' };
  if (!out.model || cfg.provider !== 'gemini') out.model = AI_DEFAULTS.model;
  return out;
}

let aiConfig = loadAiConfig();
let aiChat = null;

function saveAiConfig() {
  try {
    localStorage.setItem(AI_STORE_KEY, JSON.stringify(aiConfig));
  } catch (err) {
    /* abaikan */
  }
}

function aiConfigured() {
  if (!aiConfig.model) return false;
  if (aiConfig.provider === 'ollama') return Boolean(aiConfig.base);
  return Boolean(aiConfig.key);
}

function saveAiSettings() {
  const provider = 'gemini';
  const keyInput = document.getElementById('aiKey');
  const levelInput = document.getElementById('aiLevel');
  const topicInput = document.getElementById('aiTopic');

  const key = keyInput ? keyInput.value.trim() : '';
  const model = aiConfig.model || AI_DEFAULTS.model;

  if (!key) {
    toast('Masukkan API key Gemini dulu. Tanpa key, pakai dialog terpandu.');
    return;
  }

  aiConfig = {
    provider,
    key,
    model,
    base: '',
    level: (levelInput && levelInput.value) || 'N5',
    topic: (topicInput && topicInput.value.trim()) || 'Perkenalan'
  };
  saveAiConfig();
  aiChat = null;
  startAiChat();
}

function buildAiSystemPrompt() {
  const level = aiConfig.level || 'N5';
  const topic = aiConfig.topic || 'Perkenalan';
  return `Kamu adalah "Aoi", partner percakapan bahasa Jepang perempuan yang ramah, sabar, dan suka bercanda ringan.
Pembelajar: orang Indonesia. Level bahasa Jepang pembelajar: ${level}. Topik percakapan: ${topic}.

Aturan:
- Balas dengan bahasa Jepang alami dan singkat (1-2 kalimat), sesuai level ${level}, lalu ajukan satu pertanyaan lanjutan.
- Gunakan kana yang benar untuk seluruh kalimat dan romaji Hepburn.
- Sertakan terjemahan bahasa Indonesia.
- Beri koreksi singkat dan ramah dalam bahasa Indonesia jika kalimat pembelajar kurang alami. Jangan menceramahi.
- Jika pembelajar memakai bahasa Indonesia, tetap balas bahasa Jepang sederhana dan beri contoh ungkapan yang bisa dipakai.
- Jangan memakai markdown, bullet, atau teks di luar JSON.

Balas HANYA dengan JSON valid dengan bentuk:
{"japanese":"...","kana":"...","romaji":"...","indonesian":"...","feedback":"..."}

Keterangan:
- japanese: balasan Jepang (boleh kanji).
- kana: seluruh balasan dalam hiragana/katakana.
- romaji: WAJIB diisi, romanisasi Hepburn dari seluruh kalimat. Jangan biarkan kosong.
- indonesian: terjemahan Indonesia.
- feedback: koreksi singkat untuk ucapan pembelajar, atau string kosong jika sudah baik.`;
}

function parseAiReply(raw) {
  let text = String(raw || '').trim();
  text = text.replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();

  let obj = null;
  try {
    obj = JSON.parse(text);
  } catch (err) {
    const match = text.match(/\{[\s\S]*\}/);
    if (match) {
      try { obj = JSON.parse(match[0]); } catch (err2) { obj = null; }
    }
  }

  const pick = (...keys) => {
    if (!obj) return '';
    for (const key of keys) {
      if (typeof obj[key] === 'string' && obj[key].trim()) return obj[key].trim();
    }
    return '';
  };

  const japanese = pick('japanese', 'reply', 'text') || text;
  const kana = pick('kana', 'furigana', 'reading');
  let romaji = pick('romaji');

  if (!romaji && kana) romaji = kanaToRomaji(kana);
  if (!romaji && /^[\u3040-\u30ffー、。！？\s]+$/.test(japanese)) {
    romaji = kanaToRomaji(japanese);
  }

  return {
    japanese,
    kana,
    romaji,
    indonesian: pick('indonesian', 'translation', 'arti'),
    feedback: pick('feedback', 'correction', 'koreksi')
  };
}

async function aiHttpError(res) {
  let detail = '';
  try {
    const data = await res.json();
    detail = (data && data.error && (data.error.message || data.error)) || data.message || '';
  } catch (err) {
    /* body bukan JSON */
  }
  const error = new Error(typeof detail === 'string' && detail ? detail : `HTTP ${res.status}`);
  error.status = res.status;
  return error;
}

async function requestGemini(model, body, allowFallback = true) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': aiConfig.key
    },
    body: JSON.stringify(body)
  });

  if (res.ok) return res;

  if (res.status === 404 && allowFallback) {
    let detail = '';
    try {
      detail = await res.text();
      const parsed = JSON.parse(detail);
      detail = (parsed.error && parsed.error.message) || detail;
    } catch (err) {
      /* bukan JSON */
    }
    const match = detail.match(/models\/([A-Za-z0-9._-]+)/);
    if (match && match[1] && match[1] !== model) {
      const next = match[1];
      aiConfig.model = next;
      saveAiConfig();
      const field = document.getElementById('aiModel');
      if (field) field.value = next;
      toast('Model diperbarui otomatis ke ' + next + '.');
      return requestGemini(next, body, false);
    }
    const error = new Error(detail ? 'Model tidak tersedia: ' + detail.slice(0, 180) : 'Model tidak tersedia.');
    error.status = 404;
    throw error;
  }

  throw await aiHttpError(res);
}

async function callAi() {
  const system = buildAiSystemPrompt();
  const history = (aiChat ? aiChat.history : []).slice(-16);
  const provider = aiConfig.provider;
  const model = aiConfig.model;

  if (provider === 'gemini') {
    const body = {
      systemInstruction: { parts: [{ text: system }] },
      contents: history.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.text }]
      })),
      generationConfig: {
        temperature: 0.85,
        maxOutputTokens: 600,
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            japanese: { type: 'STRING' },
            kana: { type: 'STRING' },
            romaji: { type: 'STRING' },
            indonesian: { type: 'STRING' },
            feedback: { type: 'STRING' }
          },
          required: ['japanese', 'kana', 'romaji', 'indonesian']
        }
      }
    };
    const res = await requestGemini(model, body);
    const data = await res.json();
    if (data.promptFeedback && data.promptFeedback.blockReason) {
      throw new Error('Permintaan diblokir filter keamanan. Coba topik lain.');
    }
    const raw = ((data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [])
      .map((part) => (part.thought ? '' : part.text || ''))
      .join('');
    if (!raw.trim()) throw new Error('AI tidak mengembalikan jawaban. Coba lagi.');
    return parseAiReply(raw);
  }

  const base = (aiConfig.base || (AI_PROVIDERS[provider] && AI_PROVIDERS[provider].base) || '').replace(/\/+$/, '');
  if (!base) throw new Error('Base URL API belum diisi.');

  const messages = [
    { role: 'system', content: system },
    ...history.map((m) => ({ role: m.role, content: m.text }))
  ];
  const headers = { 'Content-Type': 'application/json' };
  if (aiConfig.key) headers.Authorization = `Bearer ${aiConfig.key}`;

  const body = {
    model,
    messages,
    temperature: 0.85,
    response_format: { type: 'json_object' }
  };

  let res = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body)
  });

  if (res.status === 400) {
    delete body.response_format;
    res = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    });
  }

  if (!res.ok) throw await aiHttpError(res);
  const data = await res.json();
  const raw = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
  if (!raw.trim()) throw new Error('AI tidak mengembalikan jawaban. Coba lagi.');
  return parseAiReply(raw);
}

function aiErrorMessage(err) {
  if (err && (err.status === 401 || err.status === 403)) {
    return 'API key ditolak atau tidak punya akses. Periksa key dan izin model.';
  }
  if (err && err.status === 429) {
    return 'Kuota gratis sedang habis atau terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.';
  }
  if (err && err.status === 404) {
    return 'Model tidak ditemukan. Periksa nama model atau base URL.';
  }
  if (err && err.status >= 500) {
    return 'Server AI sedang bermasalah. Coba lagi beberapa saat.';
  }
  if (err && err.name === 'TypeError') {
    return 'Tidak dapat menghubungi API. Periksa koneksi internet, base URL, dan CORS. Untuk Ollama, jalankan dengan OLLAMA_ORIGINS=*.';
  }
  return (err && err.message) || 'Gagal menghubungi AI. Coba lagi.';
}

async function startAiChat() {
  if (!aiConfigured()) {
    talkTab = 'ai';
    render();
    toast('Simpan API key dulu, atau pakai dialog terpandu yang gratis tanpa key.');
    return;
  }
  talkTab = 'ai';
  aiChat = { messages: [], history: [], busy: true, error: null, startedAt: Date.now() };
  aiChat.history.push({ role: 'user', text: '(Mulai percakapan. Sapa saya dalam bahasa Jepang dan ajukan pertanyaan pertama.)' });
  render();
  await receiveAiReply();
}

async function receiveAiReply() {
  if (!aiChat) return;
  aiChat.busy = true;
  aiChat.error = null;
  render();

  try {
    const reply = await callAi();
    aiChat.messages.push({ role: 'assistant', ...reply });
    aiChat.history.push({ role: 'assistant', text: reply.japanese });
    aiChat.busy = false;
    render();
    if (reply.japanese) speak(reply.japanese);
  } catch (err) {
    aiChat.busy = false;
    aiChat.error = aiErrorMessage(err);
    render();
  }
}

function aiSend(text) {
  if (!aiChat || aiChat.busy) return;
  const clean = String(text || '').trim();
  if (!clean) return;
  aiChat.messages.push({ role: 'user', text: clean });
  aiChat.history.push({ role: 'user', text: clean });
  receiveAiReply();
}

function aiRetry() {
  if (!aiChat || aiChat.busy) return;
  receiveAiReply();
}

function startAiRecognition() {
  if (!aiChat || aiChat.busy) return;
  const btn = document.querySelector('[data-action="ai-mic"]');
  const setListening = (on) => {
    if (!btn) return;
    btn.classList.toggle('listening', on);
    btn.textContent = on ? '●' : '🎙️';
  };

  recognizeOnce({
    onStart: () => setListening(true),
    onInterim: (text) => {
      const input = document.getElementById('aiInput');
      if (input) input.value = text;
    },
    onError: (code) => {
      setListening(false);
      toast(micErrorMessage(code));
    },
    onEnd: () => setListening(false),
    onEmpty: () => toast('Belum ada suara yang terdeteksi. Coba lagi atau ketik.'),
    onFinal: (text) => {
      const input = document.getElementById('aiInput');
      if (input) input.value = text;
      setListening(false);
      aiSend(text);
    }
  });
}

/* ------------------------- sidebar & shell ------------------------- */

function updateShell() {
  const streakEls = document.querySelectorAll('[data-streak]');
  streakEls.forEach((el) => (el.textContent = state.streak.count));

  const xpEls = document.querySelectorAll('[data-xp]');
  xpEls.forEach((el) => (el.textContent = state.xp));

  const dueEls = document.querySelectorAll('[data-due]');
  const due = dueCount();
  dueEls.forEach((el) => {
    el.textContent = due;
    el.hidden = due === 0;
  });

  const route = location.hash.replace(/^#\/?/, '');
  const page = route.split('/')[0] || 'home';
  let navKey = page;
  if (page === 'level' || page === 'lesson' || page === 'sesi') navKey = '';
  if (page === 'bincang') navKey = 'percakapan';
  if (['kana', 'tata-bahasa', 'kanji', 'kuis', 'bacaan', 'mendengar'].includes(page)) navKey = 'materi';
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === navKey);
  });
}

/* ------------------------- views ------------------------- */

function ring(pct, size = 96, stroke = 8) {
  const clamped = Math.max(0, Math.min(100, pct));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped / 100);
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="${stroke}" />
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--red)" stroke-width="${stroke}"
      stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${offset}"
      transform="rotate(-90 ${size / 2} ${size / 2})" />
  </svg>`;
}

function nextLessonToStudy() {
  if (state.lastLesson) {
    const idx = ALL_LESSONS.findIndex((l) => l.id === state.lastLesson);
    for (let i = idx + 1; i < ALL_LESSONS.length; i++) {
      if (!isLessonDone(ALL_LESSONS[i].id)) return ALL_LESSONS[i];
    }
  }
  return ALL_LESSONS.find((l) => !isLessonDone(l.id)) || ALL_LESSONS[0];
}

function viewHome() {
  const nextLesson = nextLessonToStudy();
  const goalPct = Math.min(100, Math.round((todayXp() / GOAL_XP) * 100));
  const due = dueCount();
  const totalLessons = ALL_LESSONS.length;
  const doneLessons = ALL_LESSONS.filter((l) => isLessonDone(l.id)).length;

  const levelCards = CURRICULUM.map((lv) => {
    const stats = levelStats(lv.id);
    return `<a class="level-card" href="#/level/${lv.id}" style="--c:${lv.color}">
      <div class="level-node">${lv.level}</div>
      <div class="level-body">
        <div class="level-top">
          <h3>${esc(lv.name)} <span class="muted">· ${lv.level}</span></h3>
          <span class="chip tiny">${stats.done}/${stats.total} pelajaran</span>
        </div>
        <p>${esc(lv.tagline)}</p>
        <div class="bar"><i style="width:${stats.pct}%"></i></div>
      </div>
      <span class="arrow" aria-hidden="true">→</span>
    </a>`;
  }).join('');

  return `
  <section class="hero">
    <div class="hero-main">
      <p class="eyebrow">毎日、少しずつ · sedikit demi sedikit</p>
      <h1>Belajar bahasa Jepang lewat <em>suara</em>, <em>tulisan</em>, dan latihan.</h1>
      <p class="lede">Kurikulum bertingkat dari N5 sampai N1, dengan latihan mendengar, berbicara, membaca, dan menulis. Tanpa akun — progres tersimpan di perangkat ini.</p>
      <div class="hero-actions">
        <a class="btn primary" href="#/lesson/${nextLesson.id}">${state.lastLesson ? 'Lanjutkan belajar' : 'Mulai belajar'} <span aria-hidden="true">→</span></a>
        <a class="btn ghost" href="#/pustaka">Jelajahi kosakata</a>
      </div>
      <div class="hero-tags">
        <span>🎧 Mendengar</span><span>🗣️ Berbicara</span><span>✍️ Menulis</span><span>📖 Membaca</span><span>💬 Berbincang</span>
      </div>
    </div>
    <aside class="hero-card">
      <div class="seal" aria-hidden="true">日</div>
      <div class="ring-wrap">
        ${ring(goalPct)}
        <div class="ring-text"><strong>${todayXp()}</strong><small>/ ${GOAL_XP} XP</small></div>
      </div>
      <div class="hero-card-copy">
        <p class="eyebrow">Target hari ini</p>
        <p class="muted">${goalPct >= 100 ? 'Target tercapai. 素晴らしい！' : 'Sedikit lagi, teruskan.'}</p>
      </div>
    </aside>
  </section>

  <section class="stats-strip">
    <div class="stat"><span class="stat-value">${state.streak.count}<small> hari</small></span><span class="stat-label">Rentetan belajar</span></div>
    <div class="stat"><span class="stat-value">${state.xp}<small> XP</small></span><span class="stat-label">Total pengalaman</span></div>
    <div class="stat"><span class="stat-value">${masteredCount()}<small> kata</small></span><span class="stat-label">Kata dikuasai</span></div>
    <div class="stat"><span class="stat-value">${doneLessons}<small>/${totalLessons}</small></span><span class="stat-label">Pelajaran selesai</span></div>
  </section>

  ${due > 0 ? `<a class="review-banner" href="#/ulangan">
    <span class="review-dot"></span>
    <span><strong>${due} kata siap diulang.</strong> Luangkan 5 menit untuk menguatkan ingatan.</span>
    <span class="arrow">→</span>
  </a>` : ''}

  <section class="section">
    <div class="section-head">
      <div>
        <p class="eyebrow">Jalur belajar</p>
        <h2>Dari N5 sampai N1</h2>
      </div>
      <p class="muted">Tidak ada level terkunci — mulai dari mana saja, ulangi sesukamu.</p>
    </div>
    <div class="levels">${levelCards}</div>
  </section>

  <section class="section">
    <div class="section-head">
      <div>
        <p class="eyebrow">Tiga keterampilan</p>
        <h2>Satu kata, banyak cara mengingat</h2>
      </div>
    </div>
    <div class="modes">
      <article class="mode-card">
        <span class="mode-icon" style="--c:#9b4b3f">話</span>
        <h3>Berbicara</h3>
        <p>Ucapkan kata dan frasa Jepang, lalu bandingkan dengan pengenalan suara bawaan browser.</p>
      </article>
      <article class="mode-card">
        <span class="mode-icon" style="--c:#2f6f8f">聴</span>
        <h3>Mendengar</h3>
        <p>Dengar pelafalan Jepang asli, lalu pilih arti atau tuliskan apa yang kamu dengar.</p>
      </article>
      <article class="mode-card">
        <span class="mode-icon" style="--c:#3f7d5b">書</span>
        <h3>Menulis</h3>
        <p>Jiplak karakter di kanvas dan ketik romaji atau kana untuk mengingat bentuknya.</p>
      </article>
    </div>
  </section>

  <section class="section">
    <a class="talk-banner" href="#/percakapan">
      <span class="talk-banner-icon">💬</span>
      <span><strong>Modul Percakapan.</strong> Berbincang dengan partner terpandu, atau lanjut ke AI Partner gratis untuk latihan bebas.</span>
      <span class="arrow" aria-hidden="true">→</span>
    </a>
  </section>`;
}

function viewLevel(levelId) {
  const lv = CURRICULUM.find((l) => l.id === levelId);
  if (!lv) return `<section class="empty-state"><h2>Level tidak ditemukan</h2><a class="btn" href="#/">Kembali ke beranda</a></section>`;
  const stats = levelStats(lv.id);

  const modules = lv.modules.map((m) => {
    const rows = m.lessons.map((lesson) => {
      const done = isLessonDone(lesson.id);
      return `<a class="lesson-row ${done ? 'done' : ''}" href="#/lesson/${lesson.id}">
        <span class="lesson-check" aria-hidden="true">${done ? '✓' : '·'}</span>
        <span class="lesson-info">
          <strong>${esc(lesson.title)}</strong>
          <small>${lesson.items.length} kata · ${esc(m.title)}</small>
        </span>
        <span class="chip tiny">${done ? 'Selesai' : 'Mulai'}</span>
      </a>`;
    }).join('');

    return `<section class="module-block">
      <div class="module-head">
        <h3>${esc(m.title)}</h3>
        <p>${esc(m.desc)}</p>
      </div>
      ${rows}
    </section>`;
  }).join('');

  return `
  <a class="back-link" href="#/">← Semua level</a>
  <section class="level-hero" style="--c:${lv.color}">
    <div class="level-badge">${lv.level}</div>
    <div>
      <p class="eyebrow">${lv.level} · ${esc(lv.name)}</p>
      <h1>${esc(lv.name)}</h1>
      <p class="lede">${esc(lv.tagline)}</p>
    </div>
    <div class="level-progress">
      <div class="ring-wrap small">${ring(stats.pct, 76, 7)}<div class="ring-text"><strong>${stats.pct}%</strong></div></div>
      <p class="muted center">${stats.done} dari ${stats.total} pelajaran</p>
    </div>
  </section>
  <div class="level-actions">
    <a class="btn primary" href="#/lesson/${findNextLessonInLevel(lv)}">Mulai pelajaran</a>
    <button class="btn ghost" data-action="start-free" data-level="${lv.id}">Latihan acak level ini</button>
  </div>
  <div class="modules">${modules}</div>`;
}

function findNextLessonInLevel(lv) {
  const lessons = lv.modules.flatMap((m) => m.lessons);
  return (lessons.find((l) => !isLessonDone(l.id)) || lessons[0]).id;
}

function viewReview() {
  const due = dueItems(60);
  const byLevel = {};
  due.forEach((it) => {
    byLevel[it.level] = (byLevel[it.level] || 0) + 1;
  });
  const breakdown = Object.entries(byLevel)
    .map(([level, count]) => `<span class="chip">${level} · ${count} kata</span>`)
    .join('');

  if (!due.length) {
    return `<section class="empty-state">
      <p class="eyebrow">Ulangan</p>
      <h1>Belum ada yang jatuh tempo</h1>
      <p class="lede">Kata yang kamu pelajari akan muncul di sini sesuai jadwal ulangan. Sementara itu, latihan bebas dulu?</p>
      <div class="hero-actions center">
        <button class="btn primary" data-action="start-free">Latihan acak 10 kata</button>
        <a class="btn ghost" href="#/">Kembali</a>
      </div>
    </section>`;
  }

  return `
  <a class="back-link" href="#/">← Beranda</a>
  <section class="review-hero">
    <p class="eyebrow">Ulangan berjarak</p>
    <h1>${due.length} kata menunggu untuk diingat lagi</h1>
    <p class="lede">Ulangan ini memakai sistem pengulangan berjarak: kata yang sudah kuat akan muncul lebih jarang, kata yang masih goyah akan lebih sering.</p>
    <div class="review-chips">${breakdown || '<span class="chip">Campuran</span>'}</div>
    <div class="hero-actions">
      <button class="btn primary" data-action="start-review">Mulai ulangan <span aria-hidden="true">→</span></button>
      <a class="btn ghost" href="#/kemajuan">Lihat kemajuan</a>
    </div>
  </section>`;
}

function viewLibrary() {
  const items = allItems();
  const rows = items.map((it) => {
    const search = `${it.jp} ${it.kana} ${it.romaji} ${it.id} ${it.level}`.toLowerCase();
    return `<div class="lib-row" data-search="${esc(search)}">
      <div class="lib-jp">${esc(it.jp)}${it.kana !== it.jp ? `<span class="lib-kana">${esc(it.kana)}</span>` : ''}</div>
      <div class="lib-romaji">${esc(it.romaji)}</div>
      <div class="lib-id">${esc(it.id)}</div>
      <div class="lib-meta">
        <span class="chip tiny">${it.level}</span>
        <button class="icon-btn" data-action="speak" data-text="${esc(it.jp)}" aria-label="Dengarkan ${esc(it.jp)}">🔊</button>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="section-head tight">
    <div>
      <p class="eyebrow">Referensi</p>
      <h1>Semua kosakata, satu tempat</h1>
    </div>
    <span class="chip" id="libCount">${items.length} kata</span>
  </div>
  <div class="search-wrap">
    <input id="libSearch" class="input search" type="search" placeholder="Cari kanji, kana, romaji, atau arti…" autocomplete="off" />
  </div>
  <div class="lib-list">${rows}</div>`;
}

function viewStats() {
  const totalItems = Object.keys(state.items).length;
  const boxes = [0, 0, 0, 0, 0, 0, 0];
  Object.values(state.items).forEach((p) => {
    boxes[Math.max(0, Math.min(6, p.box))] += 1;
  });
  const boxLabels = ['Baru / goyah', '1 hari', '3 hari', '1 minggu', '2 minggu', '1 bulan', '2 bulan'];

  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({
      key: dateKey(d),
      label: d.toLocaleDateString('id-ID', { weekday: 'short' }),
      xp: state.activity[dateKey(d)] || 0
    });
  }
  const maxXp = Math.max(GOAL_XP, ...days.map((d) => d.xp));

  const levelRows = CURRICULUM.map((lv) => {
    const stats = levelStats(lv.id);
    return `<div class="progress-row">
      <span class="progress-label">${lv.level} · ${esc(lv.name)}</span>
      <div class="bar"><i style="width:${stats.pct}%;background:${lv.color}"></i></div>
      <span class="muted small">${stats.done}/${stats.total}</span>
    </div>`;
  }).join('');

  return `
  <div class="section-head tight">
    <div>
      <p class="eyebrow">Ringkasan</p>
      <h1>Perjalananmu sejauh ini</h1>
    </div>
  </div>

  <section class="stats-grid">
    <div class="stat card"><span class="stat-value">${state.xp}<small> XP</small></span><span class="stat-label">Total pengalaman</span></div>
    <div class="stat card"><span class="stat-value">${state.streak.count}<small> hari</small></span><span class="stat-label">Rentetan saat ini</span></div>
    <div class="stat card"><span class="stat-value">${masteredCount()}<small> kata</small></span><span class="stat-label">Dikuasai (interval ≥ 2 minggu)</span></div>
    <div class="stat card"><span class="stat-value">${totalItems}<small> kata</small></span><span class="stat-label">Pernah dilatih</span></div>
  </section>

  <section class="card chart-card">
    <div class="section-head tight">
      <h2>Aktivitas 7 hari terakhir</h2>
      <p class="muted">Target harian ${GOAL_XP} XP</p>
    </div>
    <div class="chart">
      ${days.map((d) => `<div class="chart-col">
        <span class="chart-value">${d.xp || ''}</span>
        <div class="chart-track">${d.xp ? `<i style="height:${Math.max(6, Math.round((d.xp / maxXp) * 100))}%"></i>` : ''}</div>
        <span class="chart-label">${d.label}</span>
      </div>`).join('')}
    </div>
  </section>

  <section class="card">
    <div class="section-head tight"><h2>Progres per level</h2></div>
    <div class="progress-list">${levelRows}</div>
  </section>

  <section class="card">
    <div class="section-head tight"><h2>Kotak ingatan</h2><p class="muted">Semakin tinggi kotak, semakin jarang diulang.</p></div>
    <div class="box-list">
      ${boxes.map((count, i) => `<div class="box-row">
        <span class="box-name">Kotak ${i} <small>· ${boxLabels[i]}</small></span>
        <div class="bar"><i style="width:${totalItems ? Math.max(2, Math.round((count / totalItems) * 100)) : 0}%"></i></div>
        <span class="muted small">${count}</span>
      </div>`).join('')}
    </div>
  </section>

  <section class="card">
    <div class="section-head tight">
      <h2>Suara pelafalan</h2>
      <span class="chip tiny">Perempuan</span>
    </div>
    <p class="muted">Aplikasi memilih voice Jepang perempuan secara otomatis — misalnya Kyoko, Haruka, Nanami, atau Google 日本語. Jika sistem tidak punya voice perempuan, pitch dinaikkan sedikit agar terdengar lebih natural.</p>
    <div class="voice-row">
      <div class="voice-info">
        <strong data-voice-name>Memuat daftar suara…</strong>
        <span class="muted tiny" data-voice-count></span>
      </div>
      <button class="btn small" data-action="test-voice">🔊 Coba suara</button>
    </div>
  </section>

  <section class="card" id="saveCard">
    <div class="section-head tight">
      <div>
        <h2>Save game</h2>
        <p class="muted">Simpan progres ke satu file seperti save game, lalu muat kapan saja di perangkat lain.</p>
      </div>
      <span class="chip tiny">File .json</span>
    </div>
    <div class="save-meta">
      <div>
        <span class="muted tiny">Terakhir disimpan</span>
        <strong data-save-time>Belum pernah</strong>
      </div>
      <div>
        <span class="muted tiny">File save terakhir</span>
        <strong data-save-file>Belum terhubung</strong>
      </div>
    </div>
    <div class="hero-actions">
      <button class="btn primary" data-action="save-game">💾 Simpan ke file</button>
      <button class="btn" data-action="load-game">📂 Muat dari file</button>
      <button class="btn ghost" data-action="save-game-as" data-save-linked hidden>Simpan sebagai…</button>
      <button class="btn danger" data-action="reset">Hapus progres</button>
    </div>
    <p class="muted small">Chrome/Edge: file save terhubung dan diperbarui otomatis setiap pelajaran selesai. Browser lain: file save diunduh, lalu dimuat lewat tombol “Muat dari file”.</p>
  </section>`;
}

function kanaGrid(rows) {
  return `<div class="kana-grid">${rows
    .map(
      ([kana, romaji]) =>
        `<button class="kana-cell" data-action="speak" data-text="${kana}" aria-label="Dengarkan ${kana} (${romaji})">${kana}<small>${romaji}</small></button>`
    )
    .join('')}</div>`;
}

function viewGuide() {
  return `
  <div class="section-head tight">
    <div>
      <p class="eyebrow">Mulai dari sini</p>
      <h1>Cara memakai Nihongo Dojo</h1>
    </div>
  </div>

  <section class="card prose">
    <h2>Alur belajar yang disarankan</h2>
    <ol>
      <li><strong>Mulai dari satu pelajaran.</strong> Kamu akan melihat kartu kata baru, lalu langsung berlatih mendengar, membaca, berbicara, dan menulis.</li>
      <li><strong>Ulangi keesokan hari.</strong> Menu <em>Ulangan</em> memakai pengulangan berjarak, jadi kata lama muncul lagi tepat sebelum terlupa.</li>
      <li><strong>Jangan takut salah ucap.</strong> Pengenalan suara bukan juri; gunakan sebagai umpan balik kasar, lalu bandingkan dengan audio contoh.</li>
      <li><strong>Naik level saat nyaman.</strong> Tidak ada kunci. Kalau N5 terasa mudah, buka N4 dan coba latihan acaknya.</li>
    </ol>

    <h2>Tiga keterampilan</h2>
    <p><strong>Mendengar.</strong> Tekan tombol pengeras suara untuk memutar audio bahasa Jepang. Di latihan mendengar, pilih arti yang tepat; di latihan menulis, dengar lalu ketik romaji atau kana.</p>
    <p><strong>Berbicara.</strong> Bacakan kata yang diminta. Browser akan menampilkan apa yang terdengar dan membandingkannya dengan target. Gunakan Chrome, Edge, atau Safari terbaru dan izinkan akses mikrofon. Jika pengenalan suara tidak tersedia, gunakan tombol “Saya sudah melafalkan”.</p>
    <p><strong>Menulis.</strong> Jiplak karakter di kanvas untuk melatih bentuk dan urutan gerak, lalu nilai sendiri. Latihan mengetik melatih ingatan bentuk dan bacaan.</p>

    <h2>Tips supaya cepat lancar</h2>
    <ul>
      <li>Belajar 10–15 menit setiap hari lebih baik daripada 2 jam sekali seminggu.</li>
      <li>Ucapkan setiap kata dengan suara keras, bukan hanya di dalam hati.</li>
      <li>Saat menemukan kata baru, buat satu kalimat pendek sendiri.</li>
      <li>Gunakan menu Pustaka untuk mendengar ulang kata yang lupa.</li>
      <li>Tulis kana di kanvas beberapa kali, lalu tutup contohnya dan coba dari ingatan.</li>
    </ul>

    <h2>Tabel kana dasar</h2>
    <p>Ketuk setiap huruf untuk mendengar pelafalannya. Hiragana dipakai untuk kata asli Jepang dan tata bahasa; katakana untuk kata serapan.</p>
    <h3>Hiragana · ひらがな</h3>
    ${kanaGrid(HIRAGANA)}
    <h3>Katakana · カタカナ</h3>
    ${kanaGrid(KATAKANA)}

    <h2>Percakapan & AI Partner</h2>
    <p>Menu <strong>Percakapan</strong> punya dua mode. <strong>Dialog terpandu</strong> gratis, tanpa API, dan langsung bisa dipakai: pilih situasi seperti kafe, toko, arah, atau kantor, dengarkan partner, lalu jawab lewat mikrofon atau ketik. Setiap giliran dinilai otomatis.</p>
    <p><strong>AI Partner</strong> adalah percakapan bebas dengan AI. Kamu perlu API key gratis milik sendiri: Google Gemini (paling mudah, ada kuota gratis), Groq, OpenRouter, atau Ollama yang berjalan lokal tanpa key. Key disimpan hanya di browser ini. Kuota dan nama model gratis bisa berubah kapan saja.</p>

    <h2>Suara perempuan</h2>
    <p>Pelafalan memakai voice Jepang perempuan yang dipilih otomatis dari sistem — umumnya <strong>Kyoko</strong> (macOS/iOS), <strong>Haruka</strong> atau <strong>Nanami</strong> (Windows), atau <strong>Google 日本語</strong> (Chrome/Android). Jika perangkat hanya menyediakan voice laki-laki, aplikasi menaikkan pitch sedikit. Kamu bisa mengecek voice yang aktif dan mencobanya di menu <em>Kemajuan → Suara pelafalan</em>.</p>

    <h2>Save game</h2>
    <p>Progres otomatis tersimpan di browser, tetapi kamu juga bisa menyimpannya ke file seperti save game. Tekan ikon 💾 di kanan atas atau tombol <em>Simpan ke file</em> di menu Kemajuan. Di Chrome/Edge, file yang dipilih akan terhubung dan diperbarui otomatis setiap pelajaran selesai. Untuk memuat, buka <em>Kemajuan → Muat dari file</em> lalu pilih file <code>.json</code> tersebut. Progres saat ini akan diganti setelah konfirmasi.</p>

    <h2>Dukungan browser</h2>
    <p>Aplikasi ini berjalan tanpa server dan tanpa login. Audio memakai Web Speech API. Pengenalan suara paling stabil di Chrome/Edge (dan Safari versi baru). Firefox belum mendukung pengenalan suara, tetapi semua latihan lain tetap bisa digunakan. Penyimpanan langsung ke file memakai File System Access API (Chrome/Edge); browser lain mengunduh file save.</p>

    <h2>Data & privasi</h2>
    <p>Tidak ada akun dan tidak ada pengiriman data ke server. Progres harian disimpan di localStorage; file save dibuat hanya ketika kamu menekan tombol simpan. Menghapus data situs akan menghapus progres di browser, jadi rutinlah menyimpan file save.</p>
  </section>`;
}

/* ------------------------- percakapan: tampilan ------------------------- */

function viewConversationHub() {
  const doneCount = DIALOGUES.filter((d) => dialogueDone(d.id)).length;

  const tabs = `<div class="talk-tabs" role="tablist">
    <button class="talk-tab ${talkTab === 'guided' ? 'active' : ''}" data-action="talk-tab" data-tab="guided" role="tab" aria-selected="${talkTab === 'guided'}">Dialog terpandu</button>
    <button class="talk-tab ${talkTab === 'ai' ? 'active' : ''}" data-action="talk-tab" data-tab="ai" role="tab" aria-selected="${talkTab === 'ai'}">AI Partner <span class="chip tiny">opsional</span></button>
  </div>`;

  const cards = DIALOGUES.map((d) => {
    const done = dialogueDone(d.id);
    return `<article class="scenario-card ${done ? 'done' : ''}">
      <span class="scenario-mark" aria-hidden="true">${d.icon}</span>
      <div class="scenario-body">
        <div class="scenario-top">
          <h3>${esc(d.title)}</h3>
          <span class="chip tiny">${d.level}</span>
        </div>
        <p>${esc(d.setting)}</p>
        <p class="muted small">${d.turns.length} giliran · ${done ? 'Sudah selesai' : 'Belum dicoba'}</p>
      </div>
      <button class="btn ${done ? '' : 'primary'} small" data-action="start-dialogue" data-id="${d.id}">${done ? 'Ulangi' : 'Mulai'}</button>
    </article>`;
  }).join('');

  return `
  <section class="talk-hero">
    <p class="eyebrow">Percakapan</p>
    <h1>Berbincang sejak hari pertama</h1>
    <p class="lede">Latih speaking dalam situasi nyata. Partner akan bersuara dalam bahasa Jepang, kamu menjawab lewat mikrofon atau mengetik. Tidak perlu API untuk mode terpandu.</p>
    <div class="review-chips">
      <span class="chip">${doneCount}/${DIALOGUES.length} skenario selesai</span>
      <span class="chip">Suara perempuan</span>
      <span class="chip">Mikrofon + teks</span>
    </div>
  </section>

  ${tabs}

  ${talkTab === 'ai' ? viewAiTab() : `
    <div class="talk-note">
      <span class="talk-note-icon">💬</span>
      <p><strong>Gratis dan tanpa API.</strong> Pilih skenario, dengarkan partner, lalu ucapkan balasanmu. Setiap giliran dinilai otomatis; kamu juga bisa mengetik jika mikrofon tidak tersedia.</p>
    </div>
    <div class="scenarios">${cards}</div>
  `}`;
}

function viewDialogueSession() {
  if (!convo) {
    return `<section class="empty-state">
      <h1>Belum ada percakapan aktif</h1>
      <p class="lede">Pilih skenario untuk mulai berbincang.</p>
      <div class="hero-actions center"><a class="btn primary" href="#/percakapan">Pilih skenario</a></div>
    </section>`;
  }
  if (convo.finished) return viewDialogueSummary();

  const turn = currentTurn();
  if (!turn) return viewDialogueSummary();
  const total = convo.scenario.turns.length;
  const pct = Math.round((convo.index / total) * 100);

  const history = convo.history.map((h) => `
    <div class="chat-row partner">
      <span class="ai-avatar">あ</span>
      <div class="chat-bubble">
        <p class="chat-jp">${esc(h.partner.jp)}</p>
        <p class="chat-kana">${esc(h.partner.kana)}</p>
        <p class="chat-romaji">${esc(h.partner.romaji)}</p>
        <p class="chat-id">${esc(h.partner.id)}</p>
      </div>
    </div>
    <div class="chat-row user">
      <div class="chat-bubble user-bubble">
        <p>${esc(h.given || h.you.jp)}</p>
        <small>${h.ok ? '✓' : '·'} ${esc(h.you.id)}</small>
      </div>
    </div>`).join('');

  let response = '';
  if (convo.result && convo.result.ok) {
    response = `<div class="feedback ok dialogue-feedback">
      <strong>Tepat!</strong>
      <p>+${convo.result.gain} XP${convo.attempts ? ' (setelah mencoba lagi)' : ''}</p>
      <button class="btn primary" data-action="dialogue-next">${convo.index + 1 >= total ? 'Selesaikan percakapan' : 'Lanjut'} →</button>
    </div>`;
  } else if (convo.result) {
    response = `<div class="feedback no dialogue-feedback">
      <strong>Belum tepat</strong>
      <p class="muted small">Balasan yang diharapkan:</p>
      <p class="chat-jp">${esc(turn.you.jp)}</p>
      <p class="chat-kana">${esc(turn.you.kana)}</p>
      <p class="chat-id">${esc(turn.you.id)}</p>
      <div class="q-actions">
        <button class="btn" data-action="dialogue-retry">Coba lagi</button>
        <button class="btn ghost" data-action="dialogue-skip">Lewati</button>
      </div>
    </div>`;
  } else {
    response = `<div class="respond-grid">
      <button class="dialogue-mic" data-action="dialogue-mic">🎙️ <span>Ucapkan</span></button>
      <div class="respond-input">
        <p class="heard" id="dialogueHeard">Tekan tombol, lalu ucapkan balasan bahasa Jepang.</p>
        <div class="type-row">
          <input id="dialogueInput" class="input" autocomplete="off" spellcheck="false" placeholder="atau ketik balasan…" />
          <button class="btn" data-action="dialogue-check">Periksa</button>
        </div>
        <details class="dialogue-hint">
          <summary>Bantuan & contoh</summary>
          <p class="kana-big">${esc(turn.you.kana)}</p>
          <p class="romaji-big">${esc(turn.you.romaji)}</p>
          <button class="btn small ghost" data-action="speak" data-text="${esc(turn.you.jp)}">🔊 Dengarkan contoh</button>
        </details>
      </div>
    </div>`;
  }

  return `<section class="dialogue-view">
    <div class="session-top">
      <a class="back-link" href="#/percakapan">← Semua skenario</a>
      <span class="chip tiny">${convo.scenario.level}</span>
    </div>
    <div class="session-head">
      <div>
        <p class="eyebrow">${esc(convo.scenario.place)} · Percakapan</p>
        <h1>${esc(convo.scenario.title)}</h1>
      </div>
      <span class="muted small">${convo.index + 1} / ${total}</span>
    </div>
    <div class="session-progress"><i style="width:${pct}%"></i></div>

    <div class="chat-window">
      ${history}
      <div class="chat-row partner">
        <span class="ai-avatar">あ</span>
        <div class="chat-bubble current-bubble">
          <p class="chat-jp">${esc(turn.partner.jp)}</p>
          <p class="chat-kana">${esc(turn.partner.kana)}</p>
          <p class="chat-romaji">${esc(turn.partner.romaji)}</p>
          <p class="chat-id">${esc(turn.partner.id)}</p>
          <button class="icon-btn tiny-btn" data-action="speak" data-text="${esc(turn.partner.jp)}" aria-label="Dengarkan">🔊</button>
        </div>
      </div>
    </div>

    <div class="dialogue-respond">
      <p class="eyebrow">Giliranmu</p>
      <p class="respond-id">${esc(turn.you.id)}</p>
      ${response}
    </div>
  </section>`;
}

function viewDialogueSummary() {
  const total = convo.scenario.turns.length;
  const correct = convo.history.filter((h) => h.ok).length;
  const idx = DIALOGUES.findIndex((d) => d.id === convo.scenario.id);
  const next = idx >= 0 && idx + 1 < DIALOGUES.length ? DIALOGUES[idx + 1] : null;

  return `<section class="summary dialogue-summary">
    <div class="summary-stamp" aria-hidden="true">話</div>
    <p class="eyebrow">Percakapan selesai</p>
    <h1>${correct === total ? '自然ですね！' : 'いい調子です！'}</h1>
    <p class="lede">${esc(convo.scenario.title)}</p>

    <div class="summary-stats">
      <div><strong>${convo.xp}</strong><span>XP diperoleh</span></div>
      <div><strong>${correct}/${total}</strong><span>Balasan tepat</span></div>
      <div><strong>${total}</strong><span>Giliran</span></div>
    </div>

    <div class="outro-bubble">
      <p class="chat-jp">${esc(convo.scenario.outro.jp)}</p>
      <p class="chat-kana">${esc(convo.scenario.outro.kana)}</p>
      <p class="chat-romaji">${esc(convo.scenario.outro.romaji)}</p>
      <p class="chat-id">${esc(convo.scenario.outro.id)}</p>
      <button class="icon-btn tiny-btn" data-action="speak" data-text="${esc(convo.scenario.outro.jp)}" aria-label="Dengarkan">🔊</button>
    </div>

    <div class="hero-actions center">
      ${next ? `<button class="btn primary" data-action="start-dialogue" data-id="${next.id}">Skenario berikutnya →</button>` : ''}
      <button class="btn" data-action="dialogue-restart">Ulangi</button>
      <a class="btn ghost" href="#/percakapan">Skenario lain</a>
    </div>
  </section>`;
}

function renderAiMessage(message) {
  if (message.role === 'user') {
    return `<div class="chat-row user">
      <div class="chat-bubble user-bubble"><p>${esc(message.text)}</p></div>
    </div>`;
  }
  return `<div class="chat-row partner">
    <span class="ai-avatar">あ</span>
    <div class="chat-bubble">
      <p class="chat-jp">${esc(message.japanese)}</p>
      ${message.kana ? `<p class="chat-kana">${esc(message.kana)}</p>` : ''}
      ${message.romaji ? `<p class="chat-romaji">${esc(message.romaji)}</p>` : ''}
      ${message.indonesian ? `<p class="chat-id">${esc(message.indonesian)}</p>` : ''}
      ${message.feedback ? `<p class="ai-feedback">💡 ${esc(message.feedback)}</p>` : ''}
      <button class="icon-btn tiny-btn" data-action="speak" data-text="${esc(message.japanese)}" aria-label="Dengarkan">🔊</button>
    </div>
  </div>`;
}

function viewAiTab() {
  const configured = aiConfigured();
  const levelOptions = ['N5', 'N4', 'N3', 'N2', 'N1']
    .map((l) => `<option value="${l}" ${aiConfig.level === l ? 'selected' : ''}>${l}</option>`)
    .join('');

  const setup = `<details class="card ai-setup" ${configured ? '' : 'open'}>
    <summary>Pengaturan AI & API key</summary>
    <div class="field-grid">
      <label>Level percakapan
        <select id="aiLevel" class="input">${levelOptions}</select>
      </label>
      <label>Topik
        <input id="aiTopic" class="input" value="${esc(aiConfig.topic)}" placeholder="Perkenalan, kafe, kerja…" />
      </label>
      <label class="wide">API key Gemini
        <input id="aiKey" class="input" type="password" value="${esc(aiConfig.key)}" placeholder="Tempel API key di sini" autocomplete="off" />
      </label>
    </div>
    <div class="hero-actions">
      <button class="btn primary" data-action="ai-save">Simpan & mulai percakapan</button>
      ${aiConfig.key ? '<button class="btn ghost" data-action="ai-clear">Hapus key</button>' : ''}
    </div>
    <p class="muted small">Key disimpan hanya di browser ini. Key dan isi percakapan dikirim langsung ke Google Gemini; aplikasi tidak punya server sendiri.</p>
  </details>`;

  let chat = '';
  if (!aiChat) {
    chat = `<section class="card ai-start">
      <span class="ai-avatar big">あ</span>
      <h2>Partner percakapan Aoi</h2>
      <p class="muted">Setelah API key disimpan, Aoi akan menyapamu, mengajak bicara sesuai topik, dan memberi koreksi singkat.</p>
      ${configured
        ? '<button class="btn primary" data-action="ai-start">Mulai percakapan dengan Aoi</button>'
        : '<p class="chip">Isi API key di pengaturan di atas untuk memulai</p>'}
    </section>`;
  } else {
    const messages = aiChat.messages.map(renderAiMessage).join('');
    const typing = aiChat.busy
      ? `<div class="chat-row partner"><span class="ai-avatar">あ</span><div class="chat-bubble typing">Aoi sedang mengetik…</div></div>`
      : '';
    const error = aiChat.error
      ? `<div class="ai-error"><strong>Koneksi AI gagal</strong><p>${esc(aiChat.error)}</p><button class="btn small" data-action="ai-retry">Coba lagi</button></div>`
      : '';

    chat = `<section class="card ai-panel">
      <div class="ai-chat-head">
        <div class="ai-persona">
          <span class="ai-avatar">あ</span>
          <div><strong>Aoi</strong><small>Partner percakapan · ${esc(aiConfig.level)} · ${esc(aiConfig.topic)}</small></div>
        </div>
        <button class="btn small ghost" data-action="ai-restart">Mulai ulang</button>
      </div>
      <div class="ai-chat">${messages}${typing}</div>
      ${error}
      <div class="ai-composer">
        <button class="ai-mic" data-action="ai-mic" ${aiChat.busy ? 'disabled' : ''} aria-label="Bicara">🎙️</button>
        <input id="aiInput" class="input" ${aiChat.busy ? 'disabled' : ''} placeholder="Ketik atau ucapkan bahasa Jepang…" autocomplete="off" />
        <button class="btn primary" data-action="ai-send" ${aiChat.busy ? 'disabled' : ''}>Kirim</button>
      </div>
      <p class="muted tiny center">Aoi membalas dengan Jepang + kana + terjemahan. Koreksi muncul sebagai catatan kecil.</p>
    </section>`;
  }

  return `${setup}${chat}
  <section class="card ai-free">
    <h2>Cara mendapat API key gratis</h2>
    <ul>
      <li><strong>Google Gemini</strong> — punya kuota gratis. Buat key di <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>, lalu tempel di kolom API key di atas.</li>
    </ul>
    <p class="muted tiny">Kuota gratis, nama model, dan syarat tiap provider bisa berubah. Aplikasi ini tidak menjual atau menyediakan key; key tetap milikmu.</p>
  </section>`;
}

function viewSummary() {
  const acc = session.answered ? Math.round((session.correct / session.answered) * 100) : 100;
  const lesson = session.lessonId ? findLesson(session.lessonId) : null;
  const idx = lesson ? ALL_LESSONS.findIndex((l) => l.id === lesson.id) : -1;
  const next = idx >= 0 && idx + 1 < ALL_LESSONS.length ? ALL_LESSONS[idx + 1] : null;
  const exitHref = lesson
    ? `#/level/${lesson.levelId}`
    : session.mode === 'review'
      ? '#/ulangan'
      : session.level
        ? `#/level/${session.level}`
        : '#/';

  return `<section class="summary">
    <div class="summary-stamp" aria-hidden="true">了</div>
    <p class="eyebrow">Sesi selesai</p>
    <h1>${acc >= 80 ? 'Kerja bagus!' : 'Terus berlatih!'}</h1>
    <p class="lede">${lesson ? esc(lesson.title) : esc(session.title)}</p>
    <div class="summary-stats">
      <div><strong>${session.xp}</strong><span>XP diperoleh</span></div>
      <div><strong>${acc}%</strong><span>Ketepatan</span></div>
      <div><strong>${session.answered}</strong><span>Soal dinilai</span></div>
    </div>
    <div class="hero-actions center">
      ${next ? `<a class="btn primary" href="#/lesson/${next.id}">Pelajaran berikutnya →</a>` : ''}
      <button class="btn" data-action="restart-session">Ulangi sesi</button>
      <a class="btn ghost" href="${exitHref}">Kembali</a>
    </div>
  </section>`;
}

/* ------------------------- session view ------------------------- */

function renderQuestion(q) {
  const item = q.item;

  if (q.type === 'intro') {
    return `
      <div class="study-card">
        <h2 class="jp-big">${esc(item.jp)}</h2>
        ${item.kana !== item.jp ? `<p class="kana-big">${esc(item.kana)}</p>` : ''}
        <p class="romaji-big">${esc(item.romaji)}</p>
        <p class="meaning-big">${esc(item.id)}</p>
        <button class="btn primary" data-action="speak" data-text="${esc(item.jp)}">🔊 Dengarkan pelafalan</button>
      </div>
      <div class="q-actions q-actions-end">
        <button class="btn primary" data-action="next">Sudah, lanjut <span aria-hidden="true">→</span></button>
      </div>`;
  }

  if (q.type === 'listen' || q.type === 'meaning' || q.type === 'reading') {
    if (!q.options) buildChoice(q);
    const answered = Boolean(q.result);
    const options = q.options.map((opt, i) => {
      let cls = 'option';
      if (answered) {
        if (opt.correct) cls += ' is-correct';
        else if (q.result.picked === i) cls += ' is-wrong';
      }
      return `<button class="${cls}" ${answered ? 'disabled' : ''} data-action="mcq" data-index="${i}">
        <span>${esc(opt.label)}</span>${answered && opt.correct ? '<span class="tick">✓</span>' : ''}
      </button>`;
    }).join('');

    let prompt = '';
    if (q.type === 'listen') {
      prompt = `<p class="q-eyebrow">Mendengar · pilih arti yang tepat</p>
        <div class="listen-box">
          <button class="speaker" data-action="speak" data-text="${esc(item.jp)}" aria-label="Putar audio">🔊</button>
          <span class="muted">Ketuk untuk memutar ulang</span>
        </div>`;
    } else if (q.type === 'meaning') {
      prompt = `<p class="q-eyebrow">Membaca · pilih arti yang tepat</p>
        <div class="prompt-box">
          <h2 class="jp-big">${esc(item.jp)}</h2>
          ${item.kana !== item.jp ? `<p class="kana-big">${esc(item.kana)}</p>` : ''}
          <button class="btn ghost" data-action="speak" data-text="${esc(item.jp)}">🔊 Dengarkan</button>
        </div>`;
    } else {
      prompt = `<p class="q-eyebrow">Membaca · pilih cara baca yang tepat</p>
        <div class="prompt-box">
          <h2 class="jp-big">${esc(item.jp)}</h2>
          <p class="meaning-big">${esc(item.id)}</p>
        </div>`;
    }

    return prompt + `<div class="options">${options}</div>` + feedbackHTML(q);
  }

  if (q.type === 'speak') {
    return `
      <p class="q-eyebrow">Berbicara · ucapkan dalam bahasa Jepang</p>
      <div class="prompt-box">
        <p class="meaning-big">${esc(item.id)}</p>
        <p class="kana-big">${esc(item.kana)}</p>
        <button class="btn ghost" data-action="speak" data-text="${esc(item.jp)}">🔊 Dengarkan contoh</button>
      </div>
      ${q.result ? feedbackHTML(q) : `
      <div class="mic-area">
        <button class="mic" data-action="mic">🎙️ <span>Ucapkan sekarang</span></button>
        <p class="heard" id="heardText">Tekan tombol, lalu ucapkan dengan jelas.</p>
        <p class="muted small center">Butuh mikrofon. Pengenalan suara terbaik di Chrome/Edge/Safari.</p>
        <button class="btn subtle" data-action="mic-self">Saya sudah melafalkan</button>
      </div>`}`;
  }

  if (q.type === 'type') {
    return `
      <p class="q-eyebrow">Menulis · ketik dalam romaji atau kana</p>
      <div class="prompt-box">
        <p class="meaning-big">${esc(item.id)}</p>
        <button class="btn ghost" data-action="speak" data-text="${esc(item.jp)}">🔊 Dengarkan</button>
      </div>
      ${q.result ? '' : `<div class="type-row">
        <input id="answerInput" class="input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="contoh: mizu / みず" />
        <button class="btn primary" data-action="check-type">Periksa</button>
      </div>`}
      ${feedbackHTML(q)}`;
  }

  if (q.type === 'trace') {
    return `
      <p class="q-eyebrow">Menulis · jiplak karakter berikut</p>
      <div class="trace-head">
        <span class="trace-char">${esc(item.jp[0])}</span>
        <div>
          <p class="muted small">${esc(item.jp)} · ${esc(item.kana)} · ${esc(item.id)}</p>
          <button class="btn ghost small" data-action="speak" data-text="${esc(item.jp)}">🔊 Dengarkan</button>
        </div>
      </div>
      ${q.result ? '' : `
      <div class="trace-wrap"><canvas id="traceCanvas"></canvas></div>
      <div class="trace-actions">
        <button class="btn" data-action="trace-clear">Bersihkan</button>
        <button class="btn danger" data-action="trace-grade" data-ok="0">Belum mirip</button>
        <button class="btn primary" data-action="trace-grade" data-ok="1">Sudah mirip ✓</button>
      </div>`}
      ${feedbackHTML(q)}`;
  }

  return '<p>Soal tidak dikenal.</p>';
}

function feedbackHTML(q) {
  if (!q.result) return '';
  const item = q.item;
  const ok = q.result.ok;
  return `<div class="feedback ${ok ? 'ok' : 'no'}" role="status">
    <strong>${ok ? 'Tepat!' : 'Belum tepat'}</strong>
    <p><b>${esc(item.jp)}</b>${item.kana !== item.jp ? ` (${esc(item.kana)})` : ''} — ${esc(item.id)}</p>
    ${ok ? `<p class="muted small">+${q.xpGain || 0} XP</p>` : ''}
    ${q.type === 'speak' && q.result.given ? `<p class="muted small">Terdengar: “${esc(q.result.given)}”</p>` : ''}
    <div class="q-actions">
      ${!ok && q.type === 'speak' ? '<button class="btn" data-action="retry">Coba lagi</button>' : ''}
      <button class="btn primary" data-action="next">Lanjut <span aria-hidden="true">→</span></button>
    </div>
  </div>`;
}

function viewSession() {
  if (!session) {
    return `<section class="empty-state">
      <h1>Tidak ada sesi aktif</h1>
      <p class="lede">Sesi bisa terhenti jika halaman dimuat ulang. Mulai pelajaran dari beranda atau ulangan.</p>
      <div class="hero-actions center"><a class="btn primary" href="#/">Kembali ke beranda</a></div>
    </section>`;
  }
  if (session.finished) return viewSummary();

  const q = currentQ();
  if (!q) return viewSummary();

  const pct = Math.round((session.index / session.queue.length) * 100);
  const labels = {
    intro: 'Kata baru',
    listen: 'Mendengar',
    meaning: 'Membaca',
    reading: 'Membaca',
    speak: 'Berbicara',
    type: 'Menulis',
    trace: 'Menulis'
  };
  const exitHref = session.lessonId
    ? `#/level/${levelOfLesson(session.lessonId)}`
    : session.mode === 'review'
      ? '#/ulangan'
      : session.level
        ? `#/level/${session.level}`
        : '#/';
  const levelTag = session.lessonId ? findLesson(session.lessonId).level : session.level ? session.level.toUpperCase() : 'LATIHAN';

  return `<section class="session">
    <div class="session-top">
      <a class="back-link" href="${exitHref}">← Keluar</a>
      <span class="chip tiny">${esc(levelTag)}</span>
    </div>
    <div class="session-head">
      <div>
        <p class="eyebrow">${labels[q.type] || 'Latihan'}</p>
        <h1>${esc(session.title)}</h1>
      </div>
      <span class="muted small">${Math.min(session.index + 1, session.queue.length)} / ${session.queue.length}</span>
    </div>
    <div class="session-progress" aria-hidden="true"><i style="width:${pct}%"></i></div>
    <div class="session-card">${renderQuestion(q)}</div>
  </section>`;
}

/* ------------------------- router ------------------------- */

function render(scroll = false) {
  const raw = location.hash.replace(/^#\/?/, '');
  const seg = raw.split('/').filter(Boolean);
  const page = seg[0] || 'home';
  const arg = seg[1];

  let html = '';
  let title = 'Beranda';
  let pageName = page;

  if (page === 'lesson') {
    const lesson = findLesson(arg);
    if (lesson) {
      startSession({ mode: 'lesson', lesson });
      history.replaceState(null, '', '#/sesi');
      pageName = 'sesi';
    } else {
      html = `<section class="empty-state"><h1>Pelajaran tidak ditemukan</h1><a class="btn" href="#/">Kembali</a></section>`;
    }
  }

  if (!html) {
    switch (pageName) {
      case 'level': {
        const lv = CURRICULUM.find((l) => l.id === arg);
        title = lv ? `${lv.level} · ${lv.name}` : 'Level';
        html = viewLevel(arg);
        break;
      }
      case 'sesi':
        title = 'Sesi belajar';
        html = viewSession();
        break;
      case 'ulangan':
        title = 'Ulangan';
        html = viewReview();
        break;
      case 'pustaka':
        title = 'Pustaka kosakata';
        html = viewLibrary();
        break;
      case 'percakapan':
        title = 'Percakapan';
        html = viewConversationHub();
        break;
      case 'bincang':
        title = 'Percakapan';
        html = viewDialogueSession();
        break;
      case 'kemajuan':
        title = 'Kemajuan';
        html = viewStats();
        break;
      case 'panduan':
        title = 'Panduan';
        html = viewGuide();
        break;
      default: {
        const ext = typeof mzRoute === 'function' ? mzRoute(pageName, arg) : null;
        if (ext) {
          title = ext.title;
          html = ext.html;
        } else {
          title = 'Beranda';
          html = viewHome();
        }
      }
    }
  }

  const app = document.getElementById('app');
  app.innerHTML = html;
  const titleEl = document.getElementById('pageTitle');
  if (titleEl) titleEl.textContent = title;
  updateShell();
  updateVoiceLabels();
  updateSaveUI();

  if (pageName === 'pustaka') wireLibrary();
  if (pageName === 'sesi') wireSession();
  if (pageName === 'percakapan' || pageName === 'bincang') wireConversation();
  if (typeof mzAfterRender === 'function') mzAfterRender(pageName);

  if (scroll) window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ------------------------- wiring ------------------------- */

function wireLibrary() {
  const input = document.getElementById('libSearch');
  const count = document.getElementById('libCount');
  if (!input) return;
  const rows = Array.from(document.querySelectorAll('.lib-row'));
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    rows.forEach((row) => {
      const match = !q || row.dataset.search.includes(q);
      row.hidden = !match;
      if (match) shown += 1;
    });
    if (count) count.textContent = `${shown} kata`;
  });
}

function wireConversation() {
  const onAiTab = talkTab === 'ai' && location.hash.startsWith('#/percakapan');

  if (onAiTab) {
    const aiInput = document.getElementById('aiInput');
    if (aiInput) {
      aiInput.focus();
      aiInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          const value = aiInput.value;
          aiInput.value = '';
          aiSend(value);
        }
      });
    }

    const chatBox = document.querySelector('.ai-chat');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
    return;
  }

  if (!convo || convo.finished) return;

  const chatWindow = document.querySelector('.chat-window');
  if (chatWindow) chatWindow.scrollTop = chatWindow.scrollHeight;

  if (convo.spokenFor !== convo.index) {
    convo.spokenFor = convo.index;
    const turn = currentTurn();
    if (turn) setTimeout(() => speak(turn.partner.jp), 320);
  }

  const input = document.getElementById('dialogueInput');
  if (input) {
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        checkDialogueTyped();
      }
    });
  }
}

function wireSession() {
  if (!session || session.finished) return;
  const q = currentQ();
  if (!q) return;

  if (q.type === 'listen' && !q.result) {
    setTimeout(() => speak(q.item.jp), 260);
  }

  if (q.type === 'trace' && !q.result) {
    initTrace(q.item);
  }

  if (q.type === 'type' && !q.result) {
    const input = document.getElementById('answerInput');
    if (input) {
      input.focus();
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          checkTyped();
        }
      });
    }
  }
}

function checkTyped() {
  const q = currentQ();
  if (!q || q.type !== 'type' || q.result) return;
  const input = document.getElementById('answerInput');
  const value = input ? input.value.trim() : '';
  if (!value) {
    toast('Tulis jawabanmu dulu, ya.');
    if (input) input.focus();
    return;
  }
  grade(q, matchesTyped(q.item, value), value);
}

let traceCleanup = null;

function initTrace(item) {
  const canvas = document.getElementById('traceCanvas');
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const width = rect.width || 320;
  const height = rect.height || 320;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const ink = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#1e1c18';

  function paint() {
    ctx.clearRect(0, 0, width, height);
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--paper-2').trim() || '#faf5ea';
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.strokeStyle = 'rgba(120,110,90,.28)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 6]);
    ctx.beginPath();
    ctx.moveTo(width / 2, 10);
    ctx.lineTo(width / 2, height - 10);
    ctx.moveTo(10, height / 2);
    ctx.lineTo(width - 10, height / 2);
    ctx.moveTo(12, 12);
    ctx.lineTo(width - 12, height - 12);
    ctx.moveTo(width - 12, 12);
    ctx.lineTo(12, height - 12);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = 'rgba(125,116,98,.32)';
    ctx.font = `${Math.round(height * 0.6)}px "Shippori Mincho", "Hiragino Mincho ProN", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(item.jp[0], width / 2, height / 2 + height * 0.02);
  }

  paint();
  canvas.dataset.char = item.jp[0];

  let drawing = false;
  let last = null;

  function pos(event) {
    const r = canvas.getBoundingClientRect();
    return { x: event.clientX - r.left, y: event.clientY - r.top };
  }

  const down = (event) => {
    event.preventDefault();
    drawing = true;
    last = pos(event);
    try { canvas.setPointerCapture(event.pointerId); } catch (err) { /* noop */ }
    ctx.strokeStyle = ink;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(last.x + 0.1, last.y + 0.1);
    ctx.stroke();
  };

  const move = (event) => {
    if (!drawing) return;
    event.preventDefault();
    const p = pos(event);
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last = p;
  };

  const up = () => { drawing = false; };

  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', up);

  traceCleanup = () => {
    canvas.removeEventListener('pointerdown', down);
    canvas.removeEventListener('pointermove', move);
    canvas.removeEventListener('pointerup', up);
    canvas.removeEventListener('pointercancel', up);
    canvas.removeEventListener('pointerleave', up);
  };
}

function clearTrace() {
  const canvas = document.getElementById('traceCanvas');
  const q = currentQ();
  if (!canvas || !q) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--paper-2').trim() || '#faf5ea';
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, rect.width, rect.height);
  ctx.restore();
  if (traceCleanup) traceCleanup();
  initTrace(q.item);
}

/* ------------------------- events ------------------------- */

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem(THEME_KEY, next); } catch (err) { /* noop */ }
  document.querySelectorAll('[data-theme-icon]').forEach((el) => {
    el.textContent = next === 'dark' ? '☀️' : '🌙';
  });
  render();
}

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-action]');
  if (!trigger) return;
  const action = trigger.dataset.action;

  switch (action) {
    case 'speak':
      event.preventDefault();
      speak(trigger.dataset.text);
      break;

    case 'toggle-theme':
      toggleTheme();
      break;

    case 'talk-tab':
      talkTab = trigger.dataset.tab === 'ai' ? 'ai' : 'guided';
      render();
      break;

    case 'start-dialogue':
      startDialogue(trigger.dataset.id);
      break;

    case 'dialogue-mic':
      startDialogueRecognition();
      break;

    case 'dialogue-check':
      checkDialogueTyped();
      break;

    case 'dialogue-retry':
      if (convo) {
        convo.result = null;
        render();
      }
      break;

    case 'dialogue-skip':
      skipDialogueTurn();
      break;

    case 'dialogue-next':
      advanceDialogue();
      break;

    case 'dialogue-restart':
      if (convo) startDialogue(convo.scenario.id);
      break;

    case 'ai-save':
      saveAiSettings();
      break;

    case 'ai-clear': {
      if (window.confirm('Hapus API key AI dan pengaturan AI dari browser ini?')) {
        aiConfig = { ...AI_DEFAULTS };
        saveAiConfig();
        aiChat = null;
        talkTab = 'ai';
        toast('API key AI dihapus.');
        render(true);
      }
      break;
    }

    case 'ai-start':
      startAiChat();
      break;

    case 'ai-send': {
      const input = document.getElementById('aiInput');
      const value = input ? input.value : '';
      if (input) input.value = '';
      aiSend(value);
      break;
    }

    case 'ai-mic':
      startAiRecognition();
      break;

    case 'ai-restart':
      startAiChat();
      break;

    case 'ai-retry':
      aiRetry();
      break;

    case 'start-free': {
      const level = trigger.dataset.level || null;
      if (startSession({ mode: 'free', level })) location.hash = '#/sesi';
      break;
    }

    case 'start-review': {
      if (startSession({ mode: 'review' })) location.hash = '#/sesi';
      else toast('Belum ada kata yang jatuh tempo.');
      break;
    }

    case 'mcq': {
      const q = currentQ();
      if (!q || q.result) break;
      const idx = Number(trigger.dataset.index);
      const opt = q.options[idx];
      if (opt) grade(q, opt.correct, opt.label, idx);
      break;
    }

    case 'next':
      advance();
      break;

    case 'retry': {
      const q = currentQ();
      if (q) {
        q.result = null;
        render();
      }
      break;
    }

    case 'check-type':
      checkTyped();
      break;

    case 'mic': {
      const q = currentQ();
      if (q) startRecognition(q);
      break;
    }

    case 'mic-self': {
      const q = currentQ();
      if (q) grade(q, true, '(dinilai sendiri)');
      break;
    }

    case 'trace-clear':
      clearTrace();
      break;

    case 'trace-grade': {
      const q = currentQ();
      if (q) grade(q, trigger.dataset.ok === '1', '(menulis)');
      break;
    }

    case 'restart-session': {
      if (!session) break;
      const cfg = { ...session.config };
      if (cfg.mode === 'lesson') {
        const lesson = findLesson(cfg.lessonId);
        if (lesson) startSession({ mode: 'lesson', lesson });
      } else {
        startSession({ mode: cfg.mode, level: cfg.level });
      }
      if (location.hash === '#/sesi') render(true);
      break;
    }

    case 'save-game':
      saveGame(false);
      break;

    case 'save-game-as':
      saveGame(true);
      break;

    case 'load-game':
      loadGame();
      break;

    case 'test-voice':
      speak('こんにちは。わたしは日本語を勉強しています。');
      break;

    case 'reset': {
      if (window.confirm('Hapus semua progres (XP, riwayat, dan jadwal ulangan)? Tindakan ini tidak bisa dibatalkan. File save yang sudah ada tidak terhapus.')) {
        state = defaultState();
        saveFileHandle = null;
        rememberSaveHandle(null);
        saveState();
        toast('Progres dihapus. Mulai dari awal, ya.');
        render(true);
      }
      break;
    }

    default:
      if (typeof extAction === 'function') extAction(action, trigger, event);
      break;
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.defaultPrevented) return;
  if (!session || session.finished) return;
  const tag = (event.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea') return;
  const q = currentQ();
  if (q && (q.type === 'intro' || q.result)) {
    event.preventDefault();
    advance();
  }
});

window.addEventListener('hashchange', () => {
  render(true);
});

/* ------------------------- init ------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  const theme = document.documentElement.dataset.theme;
  document.querySelectorAll('[data-theme-icon]').forEach((el) => {
    el.textContent = theme === 'dark' ? '☀️' : '🌙';
  });

  const loadInput = document.getElementById('loadSaveInput');
  if (loadInput) {
    loadInput.addEventListener('change', () => {
      const file = loadInput.files && loadInput.files[0];
      if (file) applySaveFile(file);
    });
  }

  todayXp();
  render(false);
  restoreSaveHandle();
});
