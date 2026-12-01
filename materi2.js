/* =========================================================
   Bacaan & Mendengar (N5, N4). Memakai mesin kuis di materi.js,
   data dari bacaan-data.js dan mendengar-data.js.
   ========================================================= */
'use strict';

/* ------------------------- pemutar audio ------------------------- */

const MZ2_PITCH = { A: 1.12, B: 0.82, N: 1 };

function mz2PlaySeq(lines, rate) {
  if (!('speechSynthesis' in window)) {
    toast('Browser ini tidak mendukung audio suara.');
    return;
  }
  if (!jaVoice) pickVoice();
  window.speechSynthesis.cancel();
  lines.forEach((ln) => {
    const u = new SpeechSynthesisUtterance(String(ln.jp));
    u.lang = 'ja-JP';
    u.rate = rate || state.settings.rate;
    u.pitch = MZ2_PITCH[ln.who] || 1;
    if (jaVoice) u.voice = jaVoice;
    window.speechSynthesis.speak(u);
  });
}

function mz2Stop() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

window.addEventListener('hashchange', mz2Stop);

/* ------------------------- soal ------------------------- */

function mz2ReadingQuestions(r) {
  const passage = r.lines.map((l) => l.jp).join('');
  const qs = r.questions.map((exr) => ({ ...mzFromExercise(exr), passage }));
  const pairs = shuffle(r.vocab).slice(0, 4).map((w) => [w.jp, w.id]);
  if (pairs.length >= 3) {
    qs.push({ type: 'match', prompt: 'Pasangkan kosakata dengan artinya', pairs, explain: 'Kosakata dari bacaan tadi.' });
  }
  return qs;
}

function mz2ListeningQuestions(l) {
  const seq = l.lines.map((ln) => ({ jp: ln.jp, who: ln.who }));
  return l.questions.map((exr) => ({ ...mzFromExercise(exr), listen: true, seq, seqId: l.id }));
}

/* ------------------------- tampilan ------------------------- */

function mz2Doc(item, key) {
  const done = mzQuizDone(key);
  const best = mzQuizBest(key);
  return { done, best };
}

function mz2ListRows(items, hrefBase, prefix) {
  return MZ_LEVELS.map((lv) => {
    const rows = items.filter((x) => x.level === lv.id).map((x) => {
      const { done, best } = mz2Doc(x, `${prefix}:${x.id}`);
      const sub = x.topic || x.situation || '';
      return `<a class="mz-row" href="${hrefBase}/${x.id}">
        <span class="mz-state ${done ? 'done' : ''}" aria-hidden="true">${done ? '✓' : ''}</span>
        <span class="mz-row-main"><b>${esc(x.title)}</b><small>${esc(sub)}${best !== null ? ` · terbaik ${best}%` : ''}</small></span>
        <span class="mz-row-go" aria-hidden="true">→</span>
      </a>`;
    }).join('');
    if (!rows) return '';
    return `<h2 class="mz-level-title">${esc(lv.label)}</h2><section class="card mz-unit"><div class="mz-rows">${rows}</div></section>`;
  }).join('');
}

function mz2ViewReadList() {
  return `
  <a class="back-link" href="#/materi">← Materi</a>
  <div class="section-head tight">
    <div>
      <p class="eyebrow">Membaca · 読解</p>
      <h1>Bacaan · ${READINGS.length} teks</h1>
    </div>
  </div>
  <p class="lede mz-lede">Baca per kalimat, buka kana dan terjemahan bila perlu, dengarkan audionya, lalu jawab soal pemahaman.</p>
  ${mz2ListRows(READINGS, '#/bacaan', 'read')}`;
}

function mz2ViewReadDetail(id) {
  const r = READINGS_BY_ID[id];
  if (!r) return '<section class="empty-state"><h1>Bacaan tidak ditemukan</h1><a class="btn primary" href="#/bacaan">Kembali</a></section>';
  const idx = READINGS.indexOf(r);
  const prev = READINGS[idx - 1];
  const next = READINGS[idx + 1];
  const { done, best } = mz2Doc(r, `read:${r.id}`);
  const lines = r.lines.map((l) => `<li class="mz-line">
      <div>
        <p class="mz-ex-jp">${esc(l.jp)}</p>
        <p class="mz-ex-kana mz-kana">${esc(l.kana)}</p>
        <p class="mz-ex-id mz-tr">${esc(l.id)}</p>
      </div>
      <button class="speaker mz-speaker" data-action="speak" data-text="${esc(l.jp)}" aria-label="Dengarkan kalimat">🔊</button>
    </li>`).join('');
  const vocab = r.vocab.map((w) => `<button class="mz-vocab" data-action="speak" data-text="${esc(w.jp)}"><b>${esc(w.jp)}</b> <span>${esc(w.kana)} · ${esc(w.id)}</span></button>`).join('');
  const kanaOff = r.level === 'n5' ? '' : ' hide-kana';

  return `
  <a class="back-link" href="#/bacaan">← Semua bacaan</a>
  <section class="card mz-detail mz-read${kanaOff} hide-tr" id="mzRead">
    <p class="eyebrow">${esc(r.level.toUpperCase())} · ${esc(r.topic)} ${done ? '· ✓ lulus' : ''}</p>
    <h1 class="mz-title">${esc(r.title)}</h1>
    <div class="mz-toolbar">
      <button class="btn small" data-action="mz2-play-read" data-id="${r.id}">▶ Putar semua</button>
      <button class="btn small ${r.level === 'n5' ? 'is-on' : ''}" data-action="mz2-toggle" data-what="kana">Kana</button>
      <button class="btn small" data-action="mz2-toggle" data-what="tr">Terjemahan</button>
    </div>
    <ol class="mz-lines">${lines}</ol>
    <h2>Kosakata</h2>
    <div class="mz-vocab-list">${vocab}</div>
    <div class="hero-actions">
      <button class="btn primary" data-action="mz2-start" data-kind="read" data-id="${r.id}">Jawab soal pemahaman ${best !== null ? `(terbaik ${best}%)` : ''}</button>
    </div>
  </section>
  <div class="mz-pager">
    ${prev ? `<a class="btn ghost" href="#/bacaan/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
    ${next ? `<a class="btn ghost" href="#/bacaan/${next.id}">${esc(next.title)} →</a>` : '<span></span>'}
  </div>`;
}

function mz2ViewListenList() {
  return `
  <a class="back-link" href="#/materi">← Materi</a>
  <div class="section-head tight">
    <div>
      <p class="eyebrow">Mendengar · 聴解</p>
      <h1>Mendengar · ${LISTENINGS.length} percakapan</h1>
    </div>
  </div>
  <p class="lede mz-lede">Dengarkan tanpa melihat naskah, jawab soal, lalu cek naskahnya. Audio dibuat dari suara Jepang browser; pembicara kedua memakai nada lebih rendah. Kualitas suara bergantung pada perangkat.</p>
  ${mz2ListRows(LISTENINGS, '#/mendengar', 'listen')}`;
}

function mz2ViewListenDetail(id) {
  const l = LISTENINGS_BY_ID[id];
  if (!l) return '<section class="empty-state"><h1>Audio tidak ditemukan</h1><a class="btn primary" href="#/mendengar">Kembali</a></section>';
  const idx = LISTENINGS.indexOf(l);
  const prev = LISTENINGS[idx - 1];
  const next = LISTENINGS[idx + 1];
  const { done, best } = mz2Doc(l, `listen:${l.id}`);
  const script = l.lines.map((ln) => `<li class="mz-line">
      <div>
        <p class="mz-ex-jp">${ln.who === 'N' ? '' : `<span class="mz-who">${esc(ln.who)}</span> `}${esc(ln.jp)}</p>
        <p class="mz-ex-id">${esc(ln.id)}</p>
      </div>
      <button class="speaker mz-speaker" data-action="speak" data-text="${esc(ln.jp)}" aria-label="Dengarkan baris ini">🔊</button>
    </li>`).join('');

  return `
  <a class="back-link" href="#/mendengar">← Semua audio</a>
  <section class="card mz-detail">
    <p class="eyebrow">${esc(l.level.toUpperCase())} ${done ? '· ✓ lulus' : ''}</p>
    <h1 class="mz-title">${esc(l.title)}</h1>
    <p class="muted">Situasi: ${esc(l.situation)}</p>
    <div class="mz-toolbar">
      <button class="btn primary" data-action="mz2-play" data-id="${l.id}" data-rate="0.85">▶ Putar</button>
      <button class="btn" data-action="mz2-play" data-id="${l.id}" data-rate="0.65">🐢 Lambat</button>
      <button class="btn ghost" data-action="mz2-stop">■ Berhenti</button>
    </div>
    <div class="hero-actions">
      <button class="btn primary" data-action="mz2-start" data-kind="listen" data-id="${l.id}">Mulai soal ${best !== null ? `(terbaik ${best}%)` : ''}</button>
    </div>
    <details class="mz-script">
      <summary>Lihat naskah &amp; terjemahan</summary>
      <ol class="mz-lines">${script}</ol>
    </details>
  </section>
  <div class="mz-pager">
    ${prev ? `<a class="btn ghost" href="#/mendengar/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
    ${next ? `<a class="btn ghost" href="#/mendengar/${next.id}">${esc(next.title)} →</a>` : '<span></span>'}
  </div>`;
}

/* Kartu tambahan di halaman Materi, per level. */
function mz2LevelCards(levelId) {
  const reads = READINGS.filter((r) => r.level === levelId);
  const listens = LISTENINGS.filter((l) => l.level === levelId);
  const readDone = reads.filter((r) => mzQuizDone(`read:${r.id}`)).length;
  const listenDone = listens.filter((l) => mzQuizDone(`listen:${l.id}`)).length;
  return `
    <a class="card mz-track" href="#/bacaan">
      <p class="eyebrow">Latihan</p>
      <h2>Bacaan · 読解</h2>
      <p class="muted">${reads.length} teks dengan kana, terjemahan, dan soal pemahaman.</p>
      ${mzBar(mzPct(readDone, reads.length))}
      <p class="tiny muted">${readDone} / ${reads.length} lulus</p>
    </a>
    <a class="card mz-track" href="#/mendengar">
      <p class="eyebrow">Latihan</p>
      <h2>Mendengar · 聴解</h2>
      <p class="muted">${listens.length} percakapan beraudio dengan soal.</p>
      ${mzBar(mzPct(listenDone, listens.length))}
      <p class="tiny muted">${listenDone} / ${listens.length} lulus</p>
    </a>`;
}

/* ------------------------- router & aksi ------------------------- */

function mz2Route(page, arg) {
  switch (page) {
    case 'bacaan':
      return arg
        ? { title: 'Bacaan', html: mz2ViewReadDetail(arg) }
        : { title: 'Bacaan', html: mz2ViewReadList() };
    case 'mendengar':
      return arg
        ? { title: 'Mendengar', html: mz2ViewListenDetail(arg) }
        : { title: 'Mendengar', html: mz2ViewListenList() };
    default:
      return null;
  }
}

function mz2Action(action, trigger) {
  switch (action) {
    case 'mz2-toggle': {
      const box = document.getElementById('mzRead');
      if (box) {
        const cls = `hide-${trigger.dataset.what}`;
        box.classList.toggle(cls);
        trigger.classList.toggle('is-on', !box.classList.contains(cls));
      }
      return true;
    }
    case 'mz2-play-read': {
      const r = READINGS_BY_ID[trigger.dataset.id];
      if (r) mz2PlaySeq(r.lines.map((l) => ({ jp: l.jp, who: 'N' })));
      return true;
    }
    case 'mz2-play': {
      const l = LISTENINGS_BY_ID[trigger.dataset.id];
      if (l) mz2PlaySeq(l.lines, Number(trigger.dataset.rate) || undefined);
      return true;
    }
    case 'mz2-seq': {
      const q = mzCurrent();
      if (q && q.seq) mz2PlaySeq(q.seq);
      return true;
    }
    case 'mz2-stop':
      mz2Stop();
      return true;
    case 'mz2-start': {
      const { kind, id } = trigger.dataset;
      if (kind === 'read' && READINGS_BY_ID[id]) {
        const r = READINGS_BY_ID[id];
        mzStartQuiz({
          key: `read:${r.id}`, title: `Bacaan · ${r.title}`, kind: 'Bacaan', back: `#/bacaan/${r.id}`,
          build: () => mz2ReadingQuestions(r)
        });
      } else if (kind === 'listen' && LISTENINGS_BY_ID[id]) {
        const l = LISTENINGS_BY_ID[id];
        mzStartQuiz({
          key: `listen:${l.id}`, title: `Mendengar · ${l.title}`, kind: 'Mendengar', back: `#/mendengar/${l.id}`,
          build: () => mz2ListeningQuestions(l)
        });
      }
      return true;
    }
    default:
      return false;
  }
}
