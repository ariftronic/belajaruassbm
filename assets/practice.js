// A session keeps one code for all three chapters. Answers stay hidden until review.
const criteria = [
  'Saya menyebutkan fakta dan masalah utama.',
  'Saya menjelaskan teori yang sesuai beserta sumbernya.',
  'Saya menjelaskan dampak yang mungkin terjadi.',
  'Saya mengusulkan tindakan dan bukti keberhasilan.',
  'Pendalaman pertama terjawab dengan alasan yang sesuai.',
  'Pendalaman kedua terjawab dengan contoh yang konkret.',
];
let tickId, endTime;
function halt() {
  clearInterval(tickId);
  tickId = null;
}
function clockText() {
  const v = state.oral.rem;
  return padded(Math.floor(v / 60)) + ':' + padded(v % 60);
}
function clock() {
  const o = state.oral;
  if (tickId) {
    halt();
    persist();
    $('#startclock').innerHTML = icon('play', 16) + ' Lanjut';
    return;
  }
  if (o.rem === 0) resetClock();
  endTime = Date.now() + 1000 * o.rem;
  $('#startclock').innerHTML = icon('pause', 16) + ' Jeda';
  tickId = setInterval(() => {
    let v = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
    if (v === o.rem) return;
    o.rem = v;
    $('#time').textContent = clockText();
    if (!v) {
      halt();
      $('#startclock').innerHTML = icon('again', 16) + ' Ulang';
      toast('Waktu latihan habis. Selesaikan kalimatmu.');
      persist();
    }
  }, 150);
}
function resetClock() {
  halt();
  state.oral.rem = state.oral.step ? 20 : 60;
  persist();
  $('#time').textContent = clockText();
  $('#startclock').innerHTML = icon('play', 16) + ' Mulai';
}
function setup() {
  const a = state.choice,
    ok = a.length === 3;
  display(`<div class="reader">${prev('Beranda', 'beranda')}
 <section class="panel"><div class="eyebrow">Latihan ujian lisan</div><h1>Simulasi Lisan</h1>
 <p>Pilih tiga bab. Satu kode berlaku untuk ketiga kasus. Untuk latihan awal, coba Bab 1, 2, dan 5.</p>
 <div class="row subhead"><b aria-live="polite">${a.length} dari 3 bab dipilih</b>${btn('Pilih 1, 2, 5', 'recommended', '', 'ghost')}</div>
 <div class="pick-grid">${ids.map((n) => `<label class="pick c${n}"><input value="${n}" data-pick type="checkbox" ${a.includes(n) ? 'checked' : ''}><img src="assets/img/${n}.svg" alt=""><span><small>Bab ${padded(n)}</small>${titles[n]}</span></label>`).join('')}</div>
 <p class="fine" id="choice-tip">${ok ? 'Untuk mengganti bab, hapus salah satu centang.' : 'Pilih ' + (3 - a.length) + ' bab lagi.'}</p>
 ${btn('Undi Kode & Mulai', 'draw', 'random', 'primary wide', ok ? '' : 'disabled')}
 <h3 class="subhead">Atau latih paket tertentu</h3>
 <div class="codes">${letters.map((k) => btn(k.repeat(3) + ' <small>' + context[k] + '</small>', 'draw:' + k, '', 'outline', ok ? '' : 'disabled')).join('')}</div>
 <p class="fine">Jawab dengan suara lantang. Timer latihan bersifat opsional. Jawaban dinilai sendiri tanpa rekaman suara.</p></section></div>`);
}
function startOral(k) {
  if (state.choice.length !== 3) return;
  state.oral = {
    ids: [...state.choice],
    k: k || mix(letters)[0],
    i: 0,
    step: 0,
    rem: 60,
    marks: [[], [], []],
  };
  persist();
  oral();
}
function oral() {
  halt();
  const o = state.oral;
  if (!o) return setup();
  const { ids: a, i, k, step } = o,
    n = a[i],
    c = chapters[n].cases[k];
  const review = step === 3;
  display(`<div class="reader narrow">
 <div class="row before"><div class="eyebrow">${k.repeat(3)} · ${context[k]} · Kasus ${i + 1} dari 3</div>${btn('Ubah pilihan', 'ask-oral', 'cross', 'ghost')}</div>
 <section class="panel">
 ${progress(i * 3 + step, 9)}
 <div class="eyebrow gap">Bab ${n} · ${titles[n]}</div>
 ${
   review
     ? `<h1>Contoh jawaban</h1><p>${fmt(c.q)}</p>${example(c)}
 <div class="row subhead"><h2>Nilai jawabanmu</h2><b id="score">${o.marks[i].length} / 6</b></div>
 <p class="fine">Centang yang tadi berhasil kamu jelaskan. Kalimatnya boleh berbeda.</p>
 ${criteria.map((v, j) => `<label class="mark"><input data-mark="${j}" type="checkbox" ${o.marks[i].includes(j) ? 'checked' : ''}>${v}</label>`).join('')}
 <div class="row bottom">${btn('Coba lagi', 'retry-case', 'again')}${btn(i === 2 ? 'Lihat Hasil' : 'Kasus Selanjutnya', 'next-case', 'arrow', 'primary')}</div>`
     : `<h2 class="prompt">${fmt(step ? c.follow[step - 1][0] : c.q)}</h2>
 <p class="fine">${step ? 'Pendalaman ' + step + ' dari 2 · ' + fmt(c.q) : 'Jawab dengan menyebutkan masalah, teori, dampak, dan perbaikan.'}</p>
 <div class="clock row"><div class="row">${icon('clock', 26)}<strong id="time">${clockText()}</strong></div>
 <div class="actions">${btn(o.rem ? 'Mulai' : 'Ulang', 'timer', 'play', 'white', 'id="startclock"')}${btn('', 'clock-reset', 'again', 'ghost', 'aria-label="Atur ulang waktu"')}</div></div>
 <details><summary>Butuh petunjuk?</summary><p><b>${c.hook}</b></p><p>${fmt(chapters[n].intro)}</p></details>
 <div class="row bottom">${step ? btn('Kembali', 'step-back', 'back', 'ghost') : '<small>Timer boleh dilewati</small>'}${btn(step < 2 ? 'Pendalaman ' + (step + 1) : 'Bandingkan Jawaban', 'step-next', 'arrow', 'primary')}</div>`
 }
 </section></div>`);
}
function advanceCase() {
  const o = state.oral;
  if (o.i < 2) {
    o.i++;
    o.step = 0;
    o.rem = 60;
    persist();
    oral();
    return;
  }
  const scores = o.marks.map((l) => l.length),
    score = scores.reduce((a, b) => a + b, 0);
  state.oral = null;
  addLog({ oral: true, ids: o.ids, code: o.k, scores, score, max: 18 });
  const low = scores.indexOf(Math.min(...scores)),
    next = letters[(letters.indexOf(o.k) + 1) % 3];
  display(`<div class="reader narrow">${prev('Pilih bab', 'simulasi')}<section class="panel">
 <div class="eyebrow">Hasil simulasi · Paket ${o.k.repeat(3)}</div><h1>${score} dari 18 poin</h1>${progress(score, 18)}
 <p>${scores[low] < 5 ? 'Ulangi Bab ' + o.ids[low] + ' dulu. Lihat apa yang belum terjawab di bawah.' : 'Setiap kasus sudah meraih minimal 5 poin. Latih jawaban yang sama dalam konteks lain.'}</p>
 ${o.ids
   .map(
     (
       n,
       j,
     ) => `<div class="log"><div class="row"><a class="text-link" href="#bab/${n}/${o.k}">Bab ${n} · ${titles[n]} ${icon('right', 15)}</a><b>${scores[j]}/6</b></div>
 <p>${chapters[n].cases[o.k].hook}</p>${scores[j] === 6 ? '' : '<small>Belum tercentang</small><ul>' + criteria.map((v, q) => (o.marks[j].includes(q) ? '' : '<li>' + v + '</li>')).join('') + '</ul>'}</div>`,
   )
   .join('')}
 <div class="actions">${btn('Latih ' + next.repeat(3), 'draw:' + next, 'mic', 'primary')}${btn('Undi lagi', 'draw', 'random')}${link('Progres', 'progres', 'chart')}</div></section></div>`);
}
const questions = ids.flatMap((n) => chapters[n].quiz.map((q) => [n, ...q]));
function quizMenu() {
  display(`<div class="reader">${prev('Beranda', 'beranda')}<section class="panel">
 <div class="eyebrow">Pilihan ganda</div><h1>Kuis Pemahaman</h1>
 <p>Uji konsep sebelum menjawab kasus lisan. Baca alasan setiap jawaban dan ulangi soal yang masih keliru.</p>
 <div class="actions">${btn('Semua bab · 18 soal', 'quiz:0', 'quiz', 'primary')}${btn('3 bab pilihan · 9 soal', 'quiz:7', 'bolt', 'outline', state.choice.length === 3 ? '' : 'disabled')}</div>
 <p class="fine">Pilihan simulasi saat ini mencakup Bab ${state.choice.join(', ') || '—'}. <a class="text-link" href="#simulasi">Atur pilihan</a></p>
 <h3 class="subhead">Per bab</h3><div class="pick-grid">${ids.map((n) => `<button class="pick c${n}" data-do="quiz:${n}"><img src="assets/img/${n}.svg" alt=""><span><small>Bab ${n} · 3 soal</small>${titles[n]}</span></button>`).join('')}</div></section></div>`);
}
function makeQuiz(n, retry) {
  const indexes =
    retry ||
    questions
      .map((_, i) => i)
      .filter(
        (i) => n === 0 || (n === 7 ? state.choice.includes(questions[i][0]) : questions[i][0] === n),
      );
  const label = retry
    ? 'Perbaikan'
    : n === 7
      ? 'Bab ' + state.choice.join(', ')
      : n === 0
        ? 'Semua bab'
        : 'Bab ' + n;
  state.quiz = {
    label,
    items: mix(indexes),
    pos: 0,
    selected: null,
    order: mix([2, 3, 4, 5]),
    wrong: [],
  };
  persist();
  if (location.hash === '#kuis') quiz();
  else location.hash = 'kuis';
}
function quiz(scroll = true) {
  const q = state.quiz;
  if (!q) return quizMenu();
  const row = questions[q.items[q.pos]],
    answered = q.selected !== null,
    correct = q.selected === 2;
  display(
    `<div class="reader narrow"><div class="row before"><span class="eyebrow">Kuis · ${q.label}</span>${btn('Ganti kuis', 'ask-quiz', 'cross', 'ghost')}</div>
 <section class="panel"><div class="row"><b>Soal ${q.pos + 1} dari ${q.items.length}</b><small>${q.pos + Number(answered) - q.wrong.length} benar</small></div>
 ${progress(q.pos + Number(answered), q.items.length)}
 <h2 class="prompt">${fmt(row[1])}</h2>
 ${q.order.map((key, j) => `<button data-do="answer:${key}" class="option ${answered ? (key === 2 ? 'good' : q.selected === key ? 'bad' : '') : ''}" ${answered ? 'disabled' : ''}><span>${'ABCD'[j]}</span>${fmt(row[key])}</button>`).join('')}
 ${
   answered
     ? `<div class="hint" role="status"><b>${correct ? 'Benar!' : 'Jawaban yang tepat adalah ' + 'ABCD'[q.order.indexOf(2)] + '.'}</b><p>${fmt(row[6])}</p><a class="text-link" href="#bab/${row[0]}">Baca Bab ${row[0]} ${icon('right', 15)}</a></div>
 ${btn(q.pos + 1 === q.items.length ? 'Lihat Hasil' : 'Soal Berikutnya', 'quiz-next', 'arrow', 'primary wide')}`
     : ''
 }</section></div>`,
    scroll,
  );
}
function nextQuestion() {
  const q = state.quiz;
  if (!q || q.selected === null) return;
  if (++q.pos < q.items.length) {
    q.selected = null;
    q.order = mix([2, 3, 4, 5]);
    persist();
    quiz();
    return;
  }
  const m = q.items.length,
    s = m - q.wrong.length;
  state.quiz = null;
  addLog({ label: q.label, score: s, max: m, oral: false });
  display(`<div class="reader narrow">${prev('Pilih kuis', 'kuis')}<section class="panel"><div class="eyebrow">Hasil kuis · ${q.label}</div>
 <h1>${s} dari ${m} benar</h1>${progress(s, m)}
 ${s === m ? '<p>Kamu sudah menjawab semua soal dengan tepat. Coba jelaskan alasannya dengan suara lantang.</p>' : '<h3>Pelajari kembali</h3>' + q.wrong.map((i) => `<details><summary>${fmt(questions[i][1])}</summary><p><b>${fmt(questions[i][2])}</b></p><p>${fmt(questions[i][6])}</p></details>`).join('')}
 <div class="actions">${s !== m ? btn('Ulangi soal yang salah', 'retry-quiz:' + q.wrong.join(','), 'again', 'primary') : link('Coba Simulasi', 'simulasi', 'mic', 'primary')}${btn('Pilih kuis', 'quiz-home', 'quiz')}</div></section></div>`);
}
