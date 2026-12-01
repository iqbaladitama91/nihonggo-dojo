/* =========================================================
   Materi: Kana, Tata bahasa, Kanji + mesin kuis (5 tipe soal)
   Bergantung pada app.js (state, esc, shuffle, speak, toast, addXp,
   normalize, kanaToRomaji, render, INTERVALS, HIRAGANA, KATAKANA)
   dan grammar-n5.js / kanji-n5.js.
   ========================================================= */
'use strict';

const MZ_PASS = 70; // persen minimum untuk lulus kuis
const MZ_LEVELS = [
  { id: 'n5', label: 'N5', name: 'Pemula' },
  { id: 'n4', label: 'N4', name: 'Dasar' }
];

GRAMMAR.forEach((g) => {
  const unit = GRAMMAR_UNITS.find((u) => u.id === g.unit);
  g.level = unit ? unit.level : 'n5';
});
KANJI.forEach((kj) => {
  const set = KANJI_SETS.find((st) => st.chars.includes(kj));
  kj.level = set ? set.level : 'n5';
});

/* ------------------------- state ------------------------- */

function mzExt() {
  if (!state.ext || typeof state.ext !== 'object') state.ext = {};
  ['grammar', 'kanji', 'quiz'].forEach((key) => {
    if (!state.ext[key] || typeof state.ext[key] !== 'object') state.ext[key] = {};
  });
  return state.ext;
}

function mzQuizDone(key) {
  const e = mzExt().quiz[key];
  return Boolean(e && e.done);
}

function mzQuizBest(key) {
  const e = mzExt().quiz[key];
  return e ? e.best : null;
}

function mzRecordKanji(ch, ok) {
  const ext = mzExt();
  const prev = ext.kanji[ch] || { box: 0, due: 0, right: 0, wrong: 0 };
  if (ok) {
    prev.right += 1;
    prev.box = Math.min(prev.box + 1, 6);
  } else {
    prev.wrong += 1;
    prev.box = Math.max(prev.box - 1, 0);
  }
  prev.due = Date.now() + INTERVALS[prev.box] * 86400000;
  ext.kanji[ch] = prev;
}

function mzKanjiDue(limit = 15) {
  const now = Date.now();
  const ext = mzExt();
  return shuffle(KANJI.filter((kj) => ext.kanji[kj.ch] && ext.kanji[kj.ch].due <= now)).slice(0, limit);
}

function mzKanjiLearned() {
  const ext = mzExt();
  return KANJI.filter((kj) => ext.kanji[kj.ch] && ext.kanji[kj.ch].box >= 2).length;
}

/* ------------------------- data kana ------------------------- */

function mzKata(text) {
  return text.replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60));
}

const MZ_DAKUTEN = [
  ['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go'],
  ['ざ', 'za'], ['じ', 'ji'], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo'],
  ['だ', 'da'], ['ぢ', 'ji', true], ['づ', 'zu', true], ['で', 'de'], ['ど', 'do'],
  ['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo'],
  ['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po']
];

const MZ_YOON = [
  ['きゃ', 'kya'], ['きゅ', 'kyu'], ['きょ', 'kyo'],
  ['しゃ', 'sha'], ['しゅ', 'shu'], ['しょ', 'sho'],
  ['ちゃ', 'cha'], ['ちゅ', 'chu'], ['ちょ', 'cho'],
  ['にゃ', 'nya'], ['にゅ', 'nyu'], ['にょ', 'nyo'],
  ['ひゃ', 'hya'], ['ひゅ', 'hyu'], ['ひょ', 'hyo'],
  ['みゃ', 'mya'], ['みゅ', 'myu'], ['みょ', 'myo'],
  ['りゃ', 'rya'], ['りゅ', 'ryu'], ['りょ', 'ryo'],
  ['ぎゃ', 'gya'], ['ぎゅ', 'gyu'], ['ぎょ', 'gyo'],
  ['じゃ', 'ja'], ['じゅ', 'ju'], ['じょ', 'jo'],
  ['びゃ', 'bya'], ['びゅ', 'byu'], ['びょ', 'byo'],
  ['ぴゃ', 'pya'], ['ぴゅ', 'pyu'], ['ぴょ', 'pyo']
];

function mzKataRows(rows) {
  return rows.map((r) => [mzKata(r[0]), r[1], r[2]]);
}

const MZ_KANA_LESSONS = [
  { id: 'h1', script: 'Hiragana', title: 'あ行 · か行', desc: 'Lima vokal dan baris K.', chars: HIRAGANA.slice(0, 10) },
  { id: 'h2', script: 'Hiragana', title: 'さ行 · た行', desc: 'Baris S dan T (し, ち, つ khusus).', chars: HIRAGANA.slice(10, 20) },
  { id: 'h3', script: 'Hiragana', title: 'な行 · は行', desc: 'Baris N dan H (ふ khusus).', chars: HIRAGANA.slice(20, 30) },
  { id: 'h4', script: 'Hiragana', title: 'ま · や · ら · わ · ん', desc: 'Sisa hiragana dasar.', chars: HIRAGANA.slice(30) },
  { id: 'h5', script: 'Hiragana', title: 'Dakuten & handakuten', desc: 'が, ざ, だ, ば, ぱ — bunyi bersuara.', chars: MZ_DAKUTEN },
  { id: 'h6', script: 'Hiragana', title: 'Yōon (kecil ゃ ゅ ょ)', desc: 'きゃ, しゅ, ちょ, りゃ, dll.', chars: MZ_YOON },
  { id: 'k1', script: 'Katakana', title: 'ア行 · カ行', desc: 'Lima vokal dan baris K.', chars: mzKataRows(HIRAGANA.slice(0, 10)) },
  { id: 'k2', script: 'Katakana', title: 'サ行 · タ行', desc: 'Baris S dan T.', chars: mzKataRows(HIRAGANA.slice(10, 20)) },
  { id: 'k3', script: 'Katakana', title: 'ナ行 · ハ行', desc: 'Baris N dan H.', chars: mzKataRows(HIRAGANA.slice(20, 30)) },
  { id: 'k4', script: 'Katakana', title: 'マ · ヤ · ラ · ワ · ン', desc: 'Sisa katakana dasar.', chars: mzKataRows(HIRAGANA.slice(30)) },
  { id: 'k5', script: 'Katakana', title: 'Dakuten & handakuten', desc: 'ガ, ザ, ダ, バ, パ.', chars: mzKataRows(MZ_DAKUTEN) },
  { id: 'k6', script: 'Katakana', title: 'Yōon katakana', desc: 'キャ, シュ, チョ, リャ, dll.', chars: mzKataRows(MZ_YOON) }
];

/* ------------------------- pembuat soal ------------------------- */

function mzUnique(arr) {
  return Array.from(new Set(arr));
}

/* Ambil satu jawaban benar + distraktor unik, lalu acak. */
function mzOptions(correct, pool, total = 4) {
  const wrong = shuffle(mzUnique(pool).filter((p) => p !== correct && p)).slice(0, total - 1);
  return shuffle([correct, ...wrong]);
}

function mzMcq(prompt, answer, pool, extra = {}) {
  return { type: 'mcq', prompt, answer, options: mzOptions(answer, pool), ...extra };
}

function mzFromExercise(exr) {
  if (exr.type === 'mcq') {
    return { type: 'mcq', prompt: exr.prompt, answer: exr.right, options: shuffle([exr.right, ...exr.wrong]), explain: exr.explain };
  }
  if (exr.type === 'fill') {
    return { type: 'fill', prompt: exr.prompt, sentence: exr.sentence, answers: exr.answers, explain: exr.explain };
  }
  return { type: 'order', prompt: exr.prompt, tokens: exr.tokens, explain: exr.explain };
}

function mzAllTranslations() {
  return GRAMMAR.flatMap((g) => g.examples.map((e) => e.id));
}

function mzTranslateQ(example) {
  return mzMcq('Apa arti kalimat ini?', example.id, mzAllTranslations(), {
    big: example.jp,
    audio: example.jp,
    explain: `${example.kana} — ${example.id}`
  });
}

function mzKanaQs(chars, scriptPool) {
  const usable = chars.filter((c) => !c[2]);
  const poolRomaji = scriptPool.filter((c) => !c[2]).map((c) => c[1]);
  const poolKana = scriptPool.filter((c) => !c[2]).map((c) => c[0]);
  const qs = [];

  shuffle(usable).slice(0, 15).forEach((c, i) => {
    const kind = i % 4;
    if (kind === 0) {
      qs.push(mzMcq('Bagaimana cara membacanya?', c[1], poolRomaji, { big: c[0], audio: c[0], explain: `${c[0]} dibaca "${c[1]}".` }));
    } else if (kind === 1) {
      qs.push(mzMcq(`Pilih huruf untuk bunyi "${c[1]}"`, c[0], poolKana, { explain: `"${c[1]}" ditulis ${c[0]}.` }));
    } else if (kind === 2) {
      qs.push(mzMcq('Dengarkan, lalu pilih hurufnya', c[0], poolKana, { listen: true, audio: c[0], explain: `Yang terdengar: ${c[0]} (${c[1]}).` }));
    } else {
      qs.push({ type: 'fill', prompt: 'Ketik romaji huruf ini', big: c[0], audio: c[0], answers: [c[1]], explain: `${c[0]} dibaca "${c[1]}".` });
    }
  });

  const pairs = shuffle(usable).slice(0, 5).map((c) => [c[0], c[1]]);
  if (pairs.length >= 3) {
    qs.push({ type: 'match', prompt: 'Pasangkan huruf dengan bacaannya', pairs, explain: 'Hafalkan bentuk dan bunyinya bersama-sama.' });
  }
  return qs;
}

function mzKanjiQ(kj, kind) {
  const word = kj.words[0];
  const word2 = kj.words[1] || word;
  const allMeaning = KANJI.map((x) => x.id);
  const allChars = KANJI.map((x) => x.ch);
  const allKana = KANJI.flatMap((x) => x.words.map((w) => w.kana));
  const explain = `${kj.ch} = ${kj.id} · on: ${kj.on} · kun: ${kj.kun}`;

  if (kind === 0) {
    return mzMcq('Apa arti kanji ini?', kj.id, allMeaning, { big: kj.ch, kanji: kj.ch, explain });
  }
  if (kind === 1) {
    return mzMcq(`Bagaimana cara membaca kata ini? (${word.id})`, word.kana, allKana, {
      big: word.jp, audio: word.jp, kanji: kj.ch, explain: `${word.jp} (${word.kana}) = ${word.id}`
    });
  }
  if (kind === 2) {
    return mzMcq(`Pilih kanji untuk "${kj.id}"`, kj.ch, allChars, { kanji: kj.ch, explain });
  }
  return {
    type: 'fill', prompt: `Ketik cara baca kata ini (${word2.id})`, big: word2.jp, audio: word2.jp,
    answers: [word2.kana, kanaToRomaji(word2.kana)], kanji: kj.ch, explain: `${word2.jp} (${word2.kana}) = ${word2.id}`
  };
}

function mzKanjiQs(chars, withMatch = true) {
  const qs = shuffle(chars.map((kj, i) => mzKanjiQ(kj, (i + Math.floor(Math.random() * 4)) % 4)));
  const pairs = shuffle(chars).slice(0, 5).map((kj) => [kj.ch, kj.id]);
  if (withMatch && pairs.length >= 3) {
    qs.push({ type: 'match', prompt: 'Pasangkan kanji dengan artinya', pairs, explain: 'Ulangi sampai artinya terasa otomatis.' });
  }
  return qs;
}

function mzGrammarQs(patterns, maxEx = 12, translateCount = 3) {
  const exercises = shuffle(patterns.flatMap((g) => g.exercises)).slice(0, maxEx).map(mzFromExercise);
  const examples = shuffle(patterns.flatMap((g) => g.examples)).slice(0, translateCount).map(mzTranslateQ);
  return shuffle(exercises.concat(examples));
}

/* ------------------------- sesi kuis ------------------------- */

let qz = null;

/* spec: { key, title, back, kind, build: () => pertanyaan[] } */
function mzStartQuiz(spec) {
  const queue = spec.build();
  if (!queue.length) {
    toast('Belum ada soal untuk bagian ini.');
    return;
  }
  qz = {
    ...spec,
    queue,
    i: 0,
    correct: 0,
    wrong: [],
    finished: false,
    xp: 0,
    passedBefore: mzQuizDone(spec.key)
  };
  mzPrepare(qz.queue[0]);
  if (location.hash === '#/kuis') render(true);
  else location.hash = '#/kuis';
}

function mzPrepare(q) {
  if (!q || q.ready) return;
  q.ready = true;
  q.res = null;
  if (q.type === 'order') {
    q.bank = shuffle(q.tokens.map((t, idx) => idx));
    q.picked = [];
  }
  if (q.type === 'match') {
    q.left = q.pairs.map((p, idx) => idx);
    q.right = shuffle(q.pairs.map((p, idx) => idx));
    q.sel = null;
    q.done = [];
    q.mistakes = 0;
  }
}

function mzCurrent() {
  return qz && !qz.finished ? qz.queue[qz.i] : null;
}

function mzGradeCurrent(ok, given) {
  const q = mzCurrent();
  if (!q || q.res) return;
  q.res = { ok, given };
  if (ok) qz.correct += 1;
  else qz.wrong.push(q);
  if (q.kanji) mzRecordKanji(q.kanji, ok);
  saveState();
  render();
}

function mzNext() {
  if (!qz || qz.finished) return;
  qz.i += 1;
  if (qz.i >= qz.queue.length) {
    mzFinish();
  } else {
    mzPrepare(qz.queue[qz.i]);
    render(true);
  }
}

function mzFinish() {
  qz.finished = true;
  const total = qz.queue.length;
  const pct = Math.round((qz.correct / total) * 100);
  const passed = pct >= MZ_PASS;
  const rec = mzExt().quiz[qz.key] || { best: 0, done: false, tries: 0 };
  rec.tries += 1;
  rec.best = Math.max(rec.best, pct);
  const firstPass = passed && !rec.done;
  if (passed) rec.done = true;
  mzExt().quiz[qz.key] = rec;
  qz.pct = pct;
  qz.passed = passed;
  qz.xp = qz.correct * 2 + (firstPass ? 10 : 0);
  if (qz.xp) addXp(qz.xp);
  else saveState();
  render(true);
}

/* ------------------------- rendering soal ------------------------- */

function mzTypeLabel(q) {
  if (q.type === 'fill') return 'Isian';
  if (q.type === 'order') return 'Susun kata';
  if (q.type === 'match') return 'Pasangkan';
  if (q.listen) return 'Mendengar';
  if (q.audio && q.big && /^Apa arti/.test(q.prompt)) return 'Terjemahan';
  return 'Pilihan ganda';
}

function mzSentence(text) {
  return esc(text).replace(/＿＿+/g, '<span class="mz-blank">＿＿</span>');
}

function mzPrompt(q) {
  const speaker = q.seq
    ? `<button class="speaker mz-speaker" data-action="mz2-seq" aria-label="Putar audio">🔊</button>`
    : q.audio
    ? `<button class="speaker mz-speaker" data-action="speak" data-text="${esc(q.audio)}" aria-label="Putar audio">🔊</button>`
    : '';
  const big = q.big && !q.listen ? `<h2 class="jp-big mz-big">${esc(q.big)}</h2>` : '';
  const listen = q.listen ? `<div class="listen-box">${speaker}<span class="muted">Ketuk untuk memutar ulang</span></div>` : '';
  return `<p class="q-eyebrow">${mzTypeLabel(q)}</p>
    <div class="prompt-box mz-prompt">
      <p class="mz-prompt-text">${esc(q.prompt)}</p>
      ${q.passage ? `<div class="mz-passage">${esc(q.passage)}</div>` : ''}
      ${big}
      ${q.listen ? '' : speaker}
      ${listen}
    </div>`;
}

function mzFeedback(q) {
  if (!q.res) return '';
  const ok = q.res.ok;
  let answerLine = '';
  if (!ok) {
    if (q.type === 'mcq') answerLine = `<p>Jawaban: <b>${esc(q.answer)}</b></p>`;
    else if (q.type === 'fill') answerLine = `<p>Jawaban: <b>${esc(q.answers[0])}</b></p>`;
    else if (q.type === 'order') answerLine = `<p>Urutan benar: <b>${esc(q.tokens.join(' '))}</b></p>`;
  }
  const last = qz.i >= qz.queue.length - 1;
  return `<div class="feedback ${ok ? 'ok' : 'no'}" role="status">
    <strong>${ok ? 'Tepat!' : 'Belum tepat'}</strong>
    ${answerLine}
    ${q.explain ? `<p class="muted small">${esc(q.explain)}</p>` : ''}
    <div class="q-actions">
      <button class="btn primary" data-action="mz-next">${last ? 'Lihat hasil' : 'Lanjut'} <span aria-hidden="true">→</span></button>
    </div>
  </div>`;
}

function mzRenderQuestion(q) {
  if (q.type === 'mcq') {
    const answered = Boolean(q.res);
    const opts = q.options.map((label, i) => {
      let cls = 'option';
      if (answered) {
        if (label === q.answer) cls += ' is-correct';
        else if (q.res.given === i) cls += ' is-wrong';
      }
      return `<button class="${cls}" ${answered ? 'disabled' : ''} data-action="mz-opt" data-index="${i}"><span>${esc(label)}</span>${answered && label === q.answer ? '<span class="tick">✓</span>' : ''}</button>`;
    }).join('');
    return `${mzPrompt(q)}<div class="options mz-options">${opts}</div>${mzFeedback(q)}`;
  }

  if (q.type === 'fill') {
    const sentence = q.sentence ? `<p class="mz-sentence">${mzSentence(q.sentence)}</p>` : '';
    return `${mzPrompt(q)}${sentence}
      ${q.res ? `<p class="muted small center">Jawabanmu: <b>${esc(q.res.given)}</b></p>` : `<div class="type-row">
        <input id="mzInput" class="input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="kana atau romaji" />
        <button class="btn primary" data-action="mz-check-fill">Periksa</button>
      </div>`}
      ${mzFeedback(q)}`;
  }

  if (q.type === 'order') {
    const picked = q.picked.map((idx, pos) =>
      `<button class="mz-token on" ${q.res ? 'disabled' : ''} data-action="mz-untok" data-pos="${pos}">${esc(q.tokens[idx])}</button>`).join('');
    const bank = q.bank.filter((idx) => !q.picked.includes(idx)).map((idx) =>
      `<button class="mz-token" ${q.res ? 'disabled' : ''} data-action="mz-tok" data-idx="${idx}">${esc(q.tokens[idx])}</button>`).join('');
    return `${mzPrompt(q)}
      <div class="mz-answer-line ${q.res ? (q.res.ok ? 'ok' : 'no') : ''}" aria-label="Jawabanmu">${picked || '<span class="muted small">Ketuk kata di bawah untuk menyusun kalimat</span>'}</div>
      <div class="mz-bank">${bank}</div>
      ${q.res ? '' : `<div class="q-actions"><button class="btn" data-action="mz-reset-order">Ulang</button>
        <button class="btn primary" data-action="mz-check-order" ${q.picked.length ? '' : 'disabled'}>Periksa</button></div>`}
      ${mzFeedback(q)}`;
  }

  if (q.type === 'match') {
    const left = q.left.map((idx) => {
      const isDone = q.done.includes(idx);
      const cls = `mz-match${isDone ? ' done' : ''}${q.sel === idx ? ' sel' : ''}`;
      return `<button class="${cls}" ${isDone || q.res ? 'disabled' : ''} data-action="mz-ml" data-idx="${idx}">${esc(q.pairs[idx][0])}</button>`;
    }).join('');
    const right = q.right.map((idx) => {
      const isDone = q.done.includes(idx);
      return `<button class="mz-match${isDone ? ' done' : ''}" ${isDone || q.res ? 'disabled' : ''} data-action="mz-mr" data-idx="${idx}">${esc(q.pairs[idx][1])}</button>`;
    }).join('');
    return `${mzPrompt(q)}
      <div class="mz-match-grid"><div class="mz-col">${left}</div><div class="mz-col">${right}</div></div>
      <p class="muted small center">Ketuk satu di kiri, lalu pasangannya di kanan.</p>
      ${mzFeedback(q)}`;
  }

  return '<p>Soal tidak dikenal.</p>';
}

function mzViewQuiz() {
  if (!qz) {
    return `<section class="empty-state">
      <p class="eyebrow">Kuis</p>
      <h1>Belum ada kuis aktif</h1>
      <p class="lede">Kuis dimulai dari halaman Materi. Sesi yang terhenti karena halaman dimuat ulang tidak bisa dilanjutkan.</p>
      <div class="hero-actions center"><a class="btn primary" href="#/materi">Buka Materi</a></div>
    </section>`;
  }
  if (qz.finished) return mzViewSummary();

  const q = mzCurrent();
  const pct = Math.round((qz.i / qz.queue.length) * 100);
  return `<section class="session">
    <div class="session-top">
      <a class="back-link" href="${qz.back}">← Keluar</a>
      <span class="chip tiny">${esc(qz.kind)}</span>
    </div>
    <div class="session-head">
      <div>
        <p class="eyebrow">Kuis</p>
        <h1>${esc(qz.title)}</h1>
      </div>
      <span class="muted small">${qz.i + 1} / ${qz.queue.length}</span>
    </div>
    <div class="session-progress" aria-hidden="true"><i style="width:${pct}%"></i></div>
    <div class="session-card">${mzRenderQuestion(q)}</div>
  </section>`;
}

function mzViewSummary() {
  const total = qz.queue.length;
  const wrongList = qz.wrong.slice(0, 8).map((q) => {
    const ans = q.type === 'mcq' ? q.answer : q.type === 'fill' ? q.answers[0] : q.type === 'order' ? q.tokens.join(' ') : '';
    return `<li><b>${esc(q.big || q.prompt)}</b>${ans ? ` → ${esc(ans)}` : ''}${q.explain ? `<br><span class="muted small">${esc(q.explain)}</span>` : ''}</li>`;
  }).join('');
  return `<section class="session">
    <div class="session-top"><a class="back-link" href="${qz.back}">← Kembali</a></div>
    <div class="session-card mz-summary">
      <p class="eyebrow">Hasil kuis</p>
      <h1>${qz.passed ? 'Lulus! お疲れ様です' : 'Belum lulus, ulangi sekali lagi'}</h1>
      <p class="mz-score">${qz.correct} / ${total} <small>(${qz.pct}%)</small></p>
      <p class="muted">${qz.passed ? 'Bagian ini ditandai selesai.' : `Butuh minimal ${MZ_PASS}% untuk lulus.`} ${qz.xp ? `+${qz.xp} XP` : ''}</p>
      ${wrongList ? `<div class="mz-wrong"><h3>Yang perlu diulang</h3><ul>${wrongList}</ul></div>` : ''}
      <div class="hero-actions center">
        <button class="btn primary" data-action="mz-restart">Ulangi kuis</button>
        <a class="btn ghost" href="${qz.back}">Selesai</a>
      </div>
    </div>
  </section>`;
}

/* ------------------------- aksi kuis ------------------------- */

function mzMatchFill(value, answers) {
  const raw = normalize(value);
  if (!raw) return false;
  const typed = mzUnique([raw, normalize(kanaToRomaji(raw))]);
  const targets = mzUnique(answers.flatMap((a) => [normalize(a), normalize(kanaToRomaji(normalize(a)))]));
  return typed.some((t) => targets.includes(t));
}

function mzCheckFill() {
  const q = mzCurrent();
  if (!q || q.type !== 'fill' || q.res) return;
  const input = document.getElementById('mzInput');
  const value = input ? input.value.trim() : '';
  if (!value) {
    toast('Tulis jawabanmu dulu, ya.');
    if (input) input.focus();
    return;
  }
  mzGradeCurrent(mzMatchFill(value, q.answers), value);
}

function mzCheckOrder() {
  const q = mzCurrent();
  if (!q || q.type !== 'order' || q.res || !q.picked.length) return;
  const ok = q.picked.length === q.tokens.length && q.picked.every((idx, pos) => q.tokens[idx] === q.tokens[pos]);
  mzGradeCurrent(ok, q.picked.map((idx) => q.tokens[idx]).join(' '));
}

function mzMatchStep(side, idx) {
  const q = mzCurrent();
  if (!q || q.type !== 'match' || q.res) return;
  if (side === 'l') {
    q.sel = q.sel === idx ? null : idx;
    render();
    return;
  }
  if (q.sel === null) {
    toast('Pilih dulu yang di kiri.');
    return;
  }
  if (q.sel === idx) {
    q.done.push(idx);
    q.sel = null;
    if (q.done.length === q.pairs.length) {
      mzGradeCurrent(q.mistakes === 0, q.mistakes ? `${q.mistakes} salah pasang` : 'semua benar');
      return;
    }
  } else {
    q.mistakes += 1;
    q.sel = null;
    toast('Belum cocok, coba lagi.');
  }
  render();
}

/* Dipanggil dari app.js (cabang default pada click handler). */
function extAction(action, trigger) {
  switch (action) {
    case 'mz-opt': {
      const q = mzCurrent();
      if (!q || q.type !== 'mcq' || q.res) return true;
      const idx = Number(trigger.dataset.index);
      mzGradeCurrent(q.options[idx] === q.answer, idx);
      return true;
    }
    case 'mz-check-fill': mzCheckFill(); return true;
    case 'mz-next': mzNext(); return true;
    case 'mz-tok': {
      const q = mzCurrent();
      if (q && q.type === 'order' && !q.res) {
        q.picked.push(Number(trigger.dataset.idx));
        render();
      }
      return true;
    }
    case 'mz-untok': {
      const q = mzCurrent();
      if (q && q.type === 'order' && !q.res) {
        q.picked.splice(Number(trigger.dataset.pos), 1);
        render();
      }
      return true;
    }
    case 'mz-reset-order': {
      const q = mzCurrent();
      if (q && q.type === 'order' && !q.res) {
        q.picked = [];
        render();
      }
      return true;
    }
    case 'mz-check-order': mzCheckOrder(); return true;
    case 'mz-ml': mzMatchStep('l', Number(trigger.dataset.idx)); return true;
    case 'mz-mr': mzMatchStep('r', Number(trigger.dataset.idx)); return true;
    case 'mz-restart':
      if (qz) mzStartQuiz({ key: qz.key, title: qz.title, back: qz.back, kind: qz.kind, build: qz.build });
      return true;
    case 'mz-start': mzStartByTrigger(trigger.dataset); return true;
    default:
      return typeof mz2Action === 'function' ? mz2Action(action, trigger) : false;
  }
}

/* ------------------------- pemicu kuis ------------------------- */

function mzStartByTrigger(ds) {
  const kind = ds.kind;
  const id = ds.id;

  if (kind === 'grammar') {
    const g = GRAMMAR_BY_ID[id];
    if (!g) return;
    mzStartQuiz({
      key: `g:${g.id}`, title: `Latihan · ${g.title}`, kind: 'Tata bahasa', back: `#/tata-bahasa/${g.id}`,
      build: () => mzGrammarQs([g], 3, 3)
    });
  } else if (kind === 'unit') {
    const unit = GRAMMAR_UNITS.find((u) => u.id === id);
    if (!unit) return;
    const patterns = GRAMMAR.filter((g) => g.unit === unit.id);
    mzStartQuiz({
      key: `u:${unit.id}`, title: `Kuis ${unit.title}`, kind: 'Kuis unit', back: '#/tata-bahasa',
      build: () => mzGrammarQs(patterns, 12, 3)
    });
  } else if (kind === 'kana') {
    const lesson = MZ_KANA_LESSONS.find((l) => l.id === id);
    if (!lesson) return;
    const pool = lesson.script === 'Hiragana' ? [...HIRAGANA, ...MZ_DAKUTEN, ...MZ_YOON] : mzKataRows([...HIRAGANA, ...MZ_DAKUTEN, ...MZ_YOON]);
    mzStartQuiz({
      key: `kana:${lesson.id}`, title: `${lesson.script} · ${lesson.title}`, kind: 'Kana', back: '#/kana',
      build: () => mzKanaQs(lesson.chars, pool)
    });
  } else if (kind === 'kanji') {
    const set = KANJI_SETS.find((s) => s.id === id);
    if (!set) return;
    mzStartQuiz({
      key: `kanji:${set.id}`, title: `Kanji · ${set.title}`, kind: 'Kanji', back: `#/kanji/${set.id}`,
      build: () => mzKanjiQs(set.chars, true)
    });
  } else if (kind === 'kanji-review') {
    const due = mzKanjiDue(15);
    if (!due.length) {
      toast('Belum ada kanji yang jatuh tempo.');
      return;
    }
    mzStartQuiz({
      key: 'kanji:review', title: 'Ulangan kanji', kind: 'Kanji', back: '#/kanji',
      build: () => {
        const list = mzKanjiDue(15);
        return mzKanjiQs(list.length ? list : due, false);
      }
    });
  } else if (kind === 'mix') {
    const lv = id || 'n5';
    const label = lv.toUpperCase();
    mzStartQuiz({
      key: `mix:${lv}`, title: `Tes gabungan ${label}`, kind: `Tes ${label}`, back: '#/materi',
      build: () => {
        const g = mzGrammarQs(GRAMMAR.filter((x) => x.level === lv), 10, 3);
        const kj = shuffle(KANJI.filter((x) => x.level === lv)).slice(0, 5).map((x) => mzKanjiQ(x, Math.floor(Math.random() * 4)));
        const ka = lv === 'n5'
          ? mzKanaQs(shuffle(MZ_KANA_LESSONS.slice(0, 4).flatMap((l) => l.chars)).slice(0, 8), HIRAGANA).filter((q) => q.type !== 'match').slice(0, 4)
          : [];
        return shuffle([...g, ...kj, ...ka]);
      }
    });
  }
}

/* ------------------------- halaman ------------------------- */

function mzBar(pct) {
  return `<div class="bar" aria-hidden="true"><i style="width:${Math.max(0, Math.min(100, pct))}%"></i></div>`;
}

function mzPct(done, total) {
  return total ? Math.round((done / total) * 100) : 0;
}

function mzStats() {
  const kanaDone = MZ_KANA_LESSONS.filter((l) => mzQuizDone(`kana:${l.id}`)).length;
  const grammarDone = GRAMMAR.filter((g) => mzQuizDone(`g:${g.id}`)).length;
  const grammarSeen = GRAMMAR.filter((g) => mzExt().grammar[g.id]).length;
  const kanjiDone = KANJI_SETS.filter((s) => mzQuizDone(`kanji:${s.id}`)).length;
  return { kanaDone, grammarDone, grammarSeen, kanjiDone };
}

function mzViewHub() {
  const ext = mzExt();
  const due = mzKanjiDue(99).length;
  const nextPattern = GRAMMAR.find((g) => !ext.grammar[g.id]);
  const nextKana = MZ_KANA_LESSONS.find((l) => !mzQuizDone(`kana:${l.id}`));

  let resume = '<a class="btn primary" href="#/tata-bahasa">Buka tata bahasa →</a>';
  if (nextKana && nextKana.id.startsWith('h')) {
    resume = `<a class="btn primary" href="#/kana">Lanjut: ${esc(nextKana.script)} ${esc(nextKana.title)} →</a>`;
  } else if (nextPattern) {
    resume = `<a class="btn primary" href="#/tata-bahasa/${nextPattern.id}">Lanjut: ${esc(nextPattern.title)} →</a>`;
  }

  const levelSection = (lv) => {
    const gr = GRAMMAR.filter((g) => g.level === lv.id);
    const grDone = gr.filter((g) => mzQuizDone(`g:${g.id}`)).length;
    const grSeen = gr.filter((g) => ext.grammar[g.id]).length;
    const sets = KANJI_SETS.filter((s) => s.level === lv.id);
    const kjDone = sets.filter((s) => mzQuizDone(`kanji:${s.id}`)).length;
    const kjCount = KANJI.filter((x) => x.level === lv.id).length;
    const unitCount = GRAMMAR_UNITS.filter((u) => u.level === lv.id).length;
    const kanaCard = lv.id === 'n5'
      ? (() => {
        const kanaDone = MZ_KANA_LESSONS.filter((l) => mzQuizDone(`kana:${l.id}`)).length;
        return `<a class="card mz-track" href="#/kana">
          <p class="eyebrow">Langkah 1</p>
          <h2>Kana · かな</h2>
          <p class="muted">Hiragana dan katakana, dakuten, yōon.</p>
          ${mzBar(mzPct(kanaDone, MZ_KANA_LESSONS.length))}
          <p class="tiny muted">${kanaDone} / ${MZ_KANA_LESSONS.length} pelajaran lulus</p>
        </a>`;
      })()
      : '';
    const step = lv.id === 'n5' ? ['Langkah 2', 'Langkah 3'] : ['Langkah 1', 'Langkah 2'];
    return `
    <div class="section-head tight mz-level-head">
      <div>
        <p class="eyebrow">${esc(lv.name)}</p>
        <h2>${esc(lv.label)} · 日本語能力試験</h2>
      </div>
      <button class="btn" data-action="mz-start" data-kind="mix" data-id="${lv.id}">Tes gabungan ${esc(lv.label)}</button>
    </div>
    <div class="mz-track-grid">
      ${kanaCard}
      <a class="card mz-track" href="#/tata-bahasa">
        <p class="eyebrow">${step[0]}</p>
        <h2>Tata bahasa · 文法</h2>
        <p class="muted">${gr.length} pola dalam ${unitCount} unit, lengkap dengan latihan.</p>
        ${mzBar(mzPct(grDone, gr.length))}
        <p class="tiny muted">${grSeen} dibuka · ${grDone} / ${gr.length} lulus</p>
      </a>
      <a class="card mz-track" href="#/kanji">
        <p class="eyebrow">${step[1]}</p>
        <h2>Kanji · 漢字</h2>
        <p class="muted">${kjCount} kanji dalam ${sets.length} set.</p>
        ${mzBar(mzPct(kjDone, sets.length))}
        <p class="tiny muted">${kjDone} / ${sets.length} set lulus</p>
      </a>
      ${typeof mz2LevelCards === 'function' ? mz2LevelCards(lv.id) : ''}
    </div>`;
  };

  return `
  <div class="section-head tight">
    <div>
      <p class="eyebrow">Jalur belajar</p>
      <h1>Materi · N5 &amp; N4</h1>
    </div>
  </div>

  <section class="card mz-hero">
    <p class="lede">Urutan yang disarankan: <b>kana</b> → <b>tata bahasa</b> → <b>kanji</b>, selesaikan N5 dulu baru N4. Tiap bagian punya kuis; lulus dengan skor ≥ ${MZ_PASS}% untuk menandai selesai.</p>
    <div class="hero-actions">${resume}
      ${due ? `<a class="btn" href="#/kanji">${due} kanji siap diulang</a>` : ''}
    </div>
  </section>

  ${MZ_LEVELS.map(levelSection).join('')}

  <section class="card mz-soon">
    <h2>Level berikutnya</h2>
    <p class="muted">N3, N2, dan N1 akan menyusul dengan struktur yang sama, lalu bacaan dan simulasi ujian.</p>
    <div class="review-chips"><span class="chip">N3 · segera</span><span class="chip">N2 · segera</span><span class="chip">N1 · segera</span></div>
  </section>`;
}

function mzViewKana() {
  const lessonCard = (l) => {
    const best = mzQuizBest(`kana:${l.id}`);
    const done = mzQuizDone(`kana:${l.id}`);
    const cells = l.chars.map(([kana, romaji]) =>
      `<button class="kana-cell" data-action="speak" data-text="${esc(kana)}" aria-label="Dengarkan ${esc(kana)} (${esc(romaji)})">${esc(kana)}<small>${esc(romaji)}</small></button>`
    ).join('');
    return `<section class="card mz-lesson">
      <div class="mz-lesson-head">
        <div>
          <p class="eyebrow">${esc(l.script)}</p>
          <h2>${esc(l.title)} ${done ? '<span class="mz-tick" title="Lulus">✓</span>' : ''}</h2>
          <p class="muted small">${esc(l.desc)}${best !== null ? ` · skor terbaik ${best}%` : ''}</p>
        </div>
        <button class="btn primary" data-action="mz-start" data-kind="kana" data-id="${l.id}">Latihan</button>
      </div>
      <div class="kana-grid mz-kana-grid">${cells}</div>
    </section>`;
  };

  return `
  <a class="back-link" href="#/materi">← Materi</a>
  <div class="section-head tight">
    <div>
      <p class="eyebrow">Langkah 1</p>
      <h1>Kana · ひらがな &amp; カタカナ</h1>
    </div>
  </div>
  <p class="lede mz-lede">Ketuk huruf untuk mendengar bunyinya, pelajari satu kelompok, lalu kerjakan latihan. Urutan terbaik: hiragana lebih dulu, baru katakana.</p>
  ${MZ_KANA_LESSONS.map(lessonCard).join('')}`;
}

function mzViewGrammarList() {
  const units = GRAMMAR_UNITS.map((u) => {
    const patterns = GRAMMAR.filter((g) => g.unit === u.id);
    const passed = patterns.filter((g) => mzQuizDone(`g:${g.id}`)).length;
    const unitDone = mzQuizDone(`u:${u.id}`);
    const rows = patterns.map((g) => {
      const seen = Boolean(mzExt().grammar[g.id]);
      const done = mzQuizDone(`g:${g.id}`);
      const search = `${g.title} ${g.formula} ${g.meaning}`.toLowerCase();
      return `<a class="mz-row" href="#/tata-bahasa/${g.id}" data-search="${esc(search)}">
        <span class="mz-state ${done ? 'done' : seen ? 'seen' : ''}" aria-hidden="true">${done ? '✓' : seen ? '●' : ''}</span>
        <span class="mz-row-main"><b>${esc(g.title)}</b><small>${esc(g.meaning)}</small></span>
        <span class="mz-row-go" aria-hidden="true">→</span>
      </a>`;
    }).join('');
    const head = GRAMMAR_UNITS.find((x) => x.level === u.level) === u ? `<h2 class="mz-level-title">${esc(u.level.toUpperCase())}</h2>` : '';
    return `${head}<section class="card mz-unit" data-unit>
      <div class="mz-lesson-head">
        <div>
          <p class="eyebrow">${passed} / ${patterns.length} lulus</p>
          <h2>${esc(u.title)} ${unitDone ? '<span class="mz-tick">✓</span>' : ''}</h2>
          <p class="muted small">${esc(u.desc)}</p>
        </div>
        <button class="btn" data-action="mz-start" data-kind="unit" data-id="${u.id}">Kuis unit</button>
      </div>
      ${mzBar(mzPct(passed, patterns.length))}
      <div class="mz-rows">${rows}</div>
    </section>`;
  }).join('');

  return `
  <a class="back-link" href="#/materi">← Materi</a>
  <div class="section-head tight">
    <div>
      <p class="eyebrow">N5 &amp; N4</p>
      <h1>Tata bahasa · ${GRAMMAR.length} pola</h1>
    </div>
  </div>
  <input id="mzSearch" class="input search" type="search" placeholder="Cari pola, mis. たい, より, partikel..." aria-label="Cari pola tata bahasa" />
  <p class="muted small" id="mzSearchCount"></p>
  ${units}`;
}

function mzViewGrammarDetail(id) {
  const g = GRAMMAR_BY_ID[id];
  if (!g) {
    return `<section class="empty-state"><h1>Pola tidak ditemukan</h1><a class="btn primary" href="#/tata-bahasa">Kembali</a></section>`;
  }
  const idx = GRAMMAR.indexOf(g);
  const prev = GRAMMAR[idx - 1];
  const next = GRAMMAR[idx + 1];
  const unit = GRAMMAR_UNITS.find((u) => u.id === g.unit);
  const done = mzQuizDone(`g:${g.id}`);
  const best = mzQuizBest(`g:${g.id}`);

  const examples = g.examples.map((e) => `<li class="mz-example">
      <div>
        <p class="mz-ex-jp">${esc(e.jp)}</p>
        <p class="mz-ex-kana">${esc(e.kana)}</p>
        <p class="mz-ex-id">${esc(e.id)}</p>
      </div>
      <button class="speaker mz-speaker" data-action="speak" data-text="${esc(e.jp)}" aria-label="Dengarkan">🔊</button>
    </li>`).join('');

  return `
  <a class="back-link" href="#/tata-bahasa">← Semua pola</a>
  <section class="card mz-detail">
    <p class="eyebrow">${esc(unit ? unit.title : 'N5')} ${done ? '· ✓ lulus' : ''}</p>
    <h1 class="mz-title">${esc(g.title)}</h1>
    <div class="mz-formula">${esc(g.formula)}</div>
    <p class="mz-meaning">${esc(g.meaning)}</p>

    <h2>Penjelasan</h2>
    <p>${esc(g.explain)}</p>

    <h2>Contoh kalimat</h2>
    <ul class="mz-examples">${examples}</ul>

    <h2>Hati-hati</h2>
    <ul class="mz-pitfalls">${g.pitfalls.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>

    <div class="hero-actions">
      <button class="btn primary" data-action="mz-start" data-kind="grammar" data-id="${g.id}">Latih pola ini ${best !== null ? `(terbaik ${best}%)` : ''}</button>
    </div>
  </section>
  <div class="mz-pager">
    ${prev ? `<a class="btn ghost" href="#/tata-bahasa/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
    ${next ? `<a class="btn ghost" href="#/tata-bahasa/${next.id}">${esc(next.title)} →</a>` : '<span></span>'}
  </div>`;
}

function mzViewKanjiList() {
  const due = mzKanjiDue(99).length;
  const cards = KANJI_SETS.map((s) => {
    const head = KANJI_SETS.find((x) => x.level === s.level) === s ? `<h2 class="mz-level-title mz-full">${esc(s.level.toUpperCase())}</h2>` : '';
    const done = mzQuizDone(`kanji:${s.id}`);
    const best = mzQuizBest(`kanji:${s.id}`);
    return `${head}<a class="card mz-track" href="#/kanji/${s.id}">
      <p class="eyebrow">${s.chars.length} kanji ${done ? '· ✓ lulus' : ''}</p>
      <h2>${esc(s.title)}</h2>
      <div class="mz-chars">${s.chars.slice(0, 8).map((c) => `<span>${esc(c.ch)}</span>`).join('')}</div>
      <p class="muted small">${esc(s.desc)}${best !== null ? ` · terbaik ${best}%` : ''}</p>
    </a>`;
  }).join('');

  return `
  <a class="back-link" href="#/materi">← Materi</a>
  <div class="section-head tight">
    <div>
      <p class="eyebrow">N5 &amp; N4</p>
      <h1>Kanji · ${KANJI.length} karakter</h1>
    </div>
    <button class="btn ${due ? 'primary' : ''}" data-action="mz-start" data-kind="kanji-review">Ulang kanji ${due ? `(${due})` : ''}</button>
  </div>
  <p class="lede mz-lede">${mzKanjiLearned()} kanji sudah kuat di ingatan. Setiap jawaban di kuis kanji masuk ke jadwal ulangan berjarak, jadi kanji yang sering salah akan muncul lebih sering.</p>
  <div class="mz-track-grid">${cards}</div>`;
}

function mzViewKanjiSet(id) {
  const set = KANJI_SETS.find((s) => s.id === id);
  if (!set) {
    return `<section class="empty-state"><h1>Set tidak ditemukan</h1><a class="btn primary" href="#/kanji">Kembali</a></section>`;
  }
  const ext = mzExt().kanji;
  const cards = set.chars.map((kj) => {
    const prog = ext[kj.ch];
    const level = prog ? prog.box : 0;
    return `<article class="card mz-kanji">
      <div class="mz-kanji-char" lang="ja">${esc(kj.ch)}</div>
      <div class="mz-kanji-info">
        <h3>${esc(kj.id)} <span class="muted tiny">· ${kj.strokes} goresan</span></h3>
        <p class="small"><b>On</b> ${esc(kj.on)} &nbsp; <b>Kun</b> ${esc(kj.kun)}</p>
        <ul class="mz-words">${kj.words.map((w) => `<li><button class="mz-word" data-action="speak" data-text="${esc(w.jp)}">🔊 ${esc(w.jp)}</button> <span class="muted small">${esc(w.kana)} · ${esc(w.id)}</span></li>`).join('')}</ul>
      </div>
      <span class="mz-dots" title="Kekuatan ingatan">${[0, 1, 2, 3].map((n) => `<i class="${level > n ? 'on' : ''}"></i>`).join('')}</span>
    </article>`;
  }).join('');

  return `
  <a class="back-link" href="#/kanji">← Semua set</a>
  <div class="section-head tight">
    <div>
      <p class="eyebrow">${set.chars.length} kanji</p>
      <h1>${esc(set.title)}</h1>
    </div>
    <button class="btn primary" data-action="mz-start" data-kind="kanji" data-id="${set.id}">Latihan set ini</button>
  </div>
  <div class="mz-kanji-list">${cards}</div>`;
}

/* ------------------------- router ------------------------- */

/* Mengembalikan { title, html } bila halaman milik modul ini, selain itu null. */
function mzRoute(page, arg) {
  switch (page) {
    case 'materi': return { title: 'Materi', html: mzViewHub() };
    case 'kana': return { title: 'Kana', html: mzViewKana() };
    case 'tata-bahasa':
      if (arg) {
        const g = GRAMMAR_BY_ID[arg];
        if (g) {
          mzExt().grammar[g.id] = mzExt().grammar[g.id] || { seen: Date.now() };
          saveState();
        }
        return { title: g ? g.title : 'Tata bahasa', html: mzViewGrammarDetail(arg) };
      }
      return { title: 'Tata bahasa', html: mzViewGrammarList() };
    case 'kanji':
      return arg
        ? { title: 'Kanji', html: mzViewKanjiSet(arg) }
        : { title: 'Kanji', html: mzViewKanjiList() };
    case 'kuis': return { title: 'Kuis', html: mzViewQuiz() };
    default: return typeof mz2Route === 'function' ? mz2Route(page, arg) : null;
  }
}

/* Dipanggil setelah HTML halaman dipasang. */
function mzAfterRender(page) {
  if (page === 'tata-bahasa') {
    const input = document.getElementById('mzSearch');
    if (input) {
      const rows = Array.from(document.querySelectorAll('.mz-row'));
      const units = Array.from(document.querySelectorAll('[data-unit]'));
      const count = document.getElementById('mzSearchCount');
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        let shown = 0;
        rows.forEach((row) => {
          const match = !q || row.dataset.search.includes(q);
          row.hidden = !match;
          if (match) shown += 1;
        });
        units.forEach((u) => {
          u.hidden = !Array.from(u.querySelectorAll('.mz-row')).some((r) => !r.hidden);
        });
        if (count) count.textContent = q ? `${shown} pola ditemukan` : '';
      });
    }
  }

  if (page === 'kuis' && qz && !qz.finished) {
    const q = mzCurrent();
    if (!q || q.res) return;
    if (q.listen && !q.autoplayed) {
      q.autoplayed = true;
      setTimeout(() => (q.seq ? mz2PlaySeq(q.seq) : speak(q.audio)), 260);
    }
    if (q.type === 'fill') {
      const input = document.getElementById('mzInput');
      if (input) input.focus();
    }
  }
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || !location.hash.startsWith('#/kuis') || !qz || qz.finished) return;
  const q = mzCurrent();
  if (!q) return;
  const tag = (event.target.tagName || '').toLowerCase();
  if (q.res) {
    if (tag === 'button') return; // biarkan klik tombol bekerja
    event.preventDefault();
    mzNext();
  } else if (q.type === 'fill' && tag === 'input') {
    event.preventDefault();
    mzCheckFill();
  }
});
