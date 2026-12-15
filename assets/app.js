let filter = 'all',
  term = '',
  planType = '60';
function bookmark(n) {
  const on = state.saved.includes(n);
  return `<button class="bmark" data-do="save:${n}" aria-pressed="${on}" aria-label="${on ? 'Hapus dari tersimpan' : 'Simpan'} bab ${n}">${icon('save', 19)}</button>`;
}
function card(n) {
  return `<article class="card c${n}">
  <div class="art"><span class="tag">Bab ${padded(n)}</span>${bookmark(n)}<img src="assets/img/${n}.svg" width="230" height="149" alt=""></div>
  <div class="card-body"><h3><a href="#bab/${n}">${titles[n]}</a></h3>
  <div class="meta">${state.read.includes(n) ? '<span class="completed">' + icon('check', 16) + 'Selesai</span>' : '<span>' + icon('clock', 16) + [0, 7, 8, 7, 7, 6, 6][n] + ' menit</span>'}<i></i><span>${icon('chat', 16)}3 kasus</span></div>
  <div class="go">${icon('arrow', 20)}</div></div></article>`;
}
function filters() {
  return `<div class="switch" role="group" aria-label="Filter materi"><button data-do="filter:all" aria-pressed="${filter === 'all'}">${icon('grid', 16)}Semua Bab</button><button data-do="filter:saved" aria-pressed="${filter === 'saved'}">${icon('save', 16)}Tersimpan</button></div>`;
}
function showCards() {
  const clean = term.toLowerCase().trim();
  let a = ids.filter(
    (n) =>
      (filter === 'all' || state.saved.includes(n)) &&
      (!clean ||
        ('bab ' + n + ' ' + titles[n] + ' ' + JSON.stringify(chapters[n]))
          .toLowerCase()
          .includes(clean)),
  );
  $('#cards').innerHTML =
    a.map(card).join('') ||
    (clean
      ? `<div class="empty"><h3>Materi tidak ditemukan</h3><p>Coba kata lain, seperti “rubrik” atau “Westwood”.</p>${btn('Hapus pencarian', 'clear-search')}</div>`
      : `<div class="empty">${icon('save', 30)}<h3>Belum ada bab tersimpan</h3><p>Tekan ikon penanda di pojok kartu untuk menyimpan bab pilihanmu.</p>${btn('Lihat semua bab', 'filter:all')}</div>`);
}
function chapterGrid(home) {
  return `<section class="library">
 <div class="row chapter-heading"><h2>${home ? 'Materi Belajar' : 'Daftar Bab'}</h2><div id="filters">${filters()}</div></div>
 <div id="cards" class="cards"></div></section>`;
}
function home() {
  term = '';
  display(`<section class="hero">
 <div class="intro"><div class="label"><span></span>Strategi Belajar Mengajar</div>
 <h1>Siap UAS <span>Lisan?<svg aria-hidden="true" viewBox="0 0 186 19" fill="none" preserveAspectRatio="none"><path d="M4 14Q60 -3 181 10" stroke="#ff9753" stroke-width="7" stroke-linecap="round"/></svg></span></h1>
 <p>Pilih 3 dari 6 bab, undi kode soal, lalu latih jawabanmu dengan simulasi dan pertanyaan pendalaman.</p>
 <div class="actions">${link(state.oral ? 'Lanjut Simulasi' : 'Mulai Simulasi', 'simulasi', 'mic', 'primary')}${link('Rencana Belajar', 'rencana', 'cal', 'white')}</div></div>
 <img class="mascot" src="assets/img/miko.svg" width="534" height="353" fetchpriority="high" alt="Maskot mikrofon memakai headphone, duduk di atas buku">
 </section>
 ${chapterGrid(true)}
 <section class="quick row"><div><h2>Masih bingung mulai dari mana?</h2><p>Pelajari empat langkah menjawab kasus secara lisan.</p></div>${link('Panduan Menjawab', 'panduan', 'light', 'outline')}</section>`);
  showCards();
}
function library() {
  display(`<section class="panel library-intro"><div><div class="eyebrow">STRATEGI BELAJAR MENGAJAR</div><h1>Materi Belajar</h1><p>${state.read.length} dari 6 bab selesai dipelajari</p>${progress(state.read.length, 6)}</div>
 <label class="search">${icon('search')}<input type="search" id="find" placeholder="Cari bab, tokoh, atau konsep" aria-label="Cari materi"></label></section>${chapterGrid(false)}`);
  $('#find').value = term;
  $('#find').oninput = (e) => {
    term = e.target.value;
    showCards();
  };
  showCards();
}
function block([type, x, y]) {
  if (type === '%')
    return `<div class="table-wrap"><table><thead><tr>${y[0].map((a) => '<th>' + fmt(a) + '</th>').join('')}</tr></thead><tbody>${y
      .slice(1)
      .map(
        (row) =>
          '<tr>' +
          row.map((v, k) => `<td><b class="th">${fmt(y[0][k])}</b>${fmt(v)}</td>`).join('') +
          '</tr>',
      )
      .join('')}</tbody></table></div>`;
  if (type === '#') return '<h3>' + fmt(x) + '</h3>';
  if (type === '?') return `<details><summary>${fmt(x)}</summary><p>${fmt(y)}</p></details>`;
  if (type === '!') return `<div class="hint"><b>${fmt(x)}</b><p>${fmt(y)}</p></div>`;
  return `<p>${fmt(x)}</p>`;
}
function example(c) {
  return `<div class="hint"><b>${c.hook}</b><p>${fmt(c.model)}</p></div>
 <h3>Pertanyaan pendalaman</h3>${c.follow.map(([q, a]) => `<details><summary>${fmt(q)}</summary><p>${fmt(a)}</p></details>`).join('')}`;
}
function read(n, tab = 'teori') {
  let d = chapters[n],
    k = tab.toUpperCase(),
    theory = tab === 'teori',
    done = state.read.includes(n);
  if (!d || (!theory && !letters.includes(k))) return home();
  const c = d.cases[k];
  display(`<div class="reader">${prev('Semua materi', 'materi')}
  <section class="chapter-head c${n}"><div><span class="tag">Bab ${padded(n)}</span><h1>${titles[n]}</h1><p>${d.author} · Panduan UAS hlm. ${d.ref}</p></div><img alt="" src="assets/img/${n}.svg">${bookmark(n)}</section>
  <div class="tabs" aria-label="Bagian bab">${['teori', ...letters].map((t) => `<a class="${(theory ? t === 'teori' : t === k) ? 'selected' : ''}" href="#bab/${n}/${t}">${t === 'teori' ? 'Teori' : 'Kasus ' + t}</a>`).join('')}</div>
  <article class="panel prose">${
    theory
      ? d.blocks.map(block).join('')
      : `<div class="eyebrow">Kode ${k} · ${context[k]}</div><h2>${c.short}</h2><p class="question">${fmt(c.q)}</p>
  <details><summary>Contoh jawaban lisan</summary>${example(c)}</details><p>Jawab dulu dengan kata-katamu sendiri. Setelah itu buka contoh dan coba kedua pertanyaan pendalaman.</p>`
  }
  <div class="row bottom">${btn(done ? 'Bab selesai' : 'Tandai selesai', 'read:' + n, 'check', done ? 'green' : 'outline')}
  ${theory ? link('Latih kasus A', 'bab/' + n + '/A', 'chat', 'primary') : k !== 'C' ? link('Lanjut ke kasus ' + letters[letters.indexOf(k) + 1], 'bab/' + n + '/' + letters[letters.indexOf(k) + 1], 'arrow', 'primary') : btn('Kuis bab ini', 'single-quiz:' + n, 'quiz', 'primary')}</div></article>
  <div class="row bottom">${n > 1 ? prev('Bab ' + (n - 1), 'bab/' + (n - 1)) : prev('Kembali', 'materi')}${n < 6 ? link('Bab ' + (n + 1), 'bab/' + (n + 1), 'arrow') : link('Mulai simulasi', 'simulasi', 'mic', 'primary')}</div></div>`);
}
const schedules = {
  60: [
    [
      5,
      'Latih empat langkah jawaban',
      'Baca satu contoh, lalu ucapkan kembali tanpa melihat teks.',
      'panduan',
    ],
    [
      10,
      'Pahami Bab 1, 2, dan 5',
      'Untuk tiap bab, sebutkan satu teori, satu masalah, dan satu tindakan guru.',
      'materi',
    ],
    [
      27,
      'Coba ketiga kode',
      'Gunakan 3 menit per kasus. Latih sembilan kasus dengan menjawab dua pertanyaan lanjutan setelah setiap jawaban utama.',
      'simulasi',
    ],
    [
      12,
      'Simulasi tanpa catatan',
      'Undi satu kode. Setelah tiap kasus, bandingkan jawabanmu dengan contoh.',
      'simulasi',
    ],
    [
      6,
      'Ulangi yang masih sulit',
      'Lihat skor per bab. Ulangi bagian yang terlewat dengan bahasamu sendiri.',
      'progres',
    ],
  ],
  20: [
    [
      3,
      'Ingat urutan jawaban',
      'Identifikasi, teori, dampak, dan perbaikan. Ucapkan satu kalimat untuk tiap langkah.',
      'panduan',
    ],
    [
      9,
      'Ingat sembilan kasus',
      'Baca satu menit untuk setiap kombinasi Bab 1, 2, dan 5 dengan kode A, B, dan C.',
      'materi',
    ],
    [
      6,
      'Undi dan bicara',
      'Jawab tiap kasus dalam dua menit, termasuk pertanyaan pendalaman.',
      'simulasi',
    ],
    [
      2,
      'Perbaiki satu kelemahan',
      'Ulangi jawaban yang paling sulit. Tambahkan bukti keberhasilan yang bisa diamati.',
      'progres',
    ],
  ],
  10: [
    [
      2,
      'Buka kata kunci',
      'Baca ringkasan sembilan kasus di bawah. Sebutkan prinsip tiap bab tanpa melihat.',
    ],
    [
      6,
      'Ulangi paket tersulit',
      'Gunakan dua menit per bab. Latih jawaban dengan satu kode yang sama.',
      'simulasi',
    ],
    [
      2,
      'Siapkan kalimat pembuka',
      'Ucapkan fakta kasus, hubungkan ke teori dan dampak. Akhiri dengan tindakan serta bukti.',
      'panduan',
    ],
  ],
};
function plan(reset = true) {
  let list = schedules[planType],
    done = state.plan[planType] || [],
    mins = done.reduce((a, j) => a + list[j][0], 0);
  display(
    `<div class="reader">${prev('Beranda', 'beranda')}<div class="panel">
 <div class="eyebrow">Belajar dari nol</div><h1>Rencana Belajar</h1><p>Pilih durasi yang sesuai. Centang setiap langkah sesudah berlatih.</p>
 <div class="switch plans">${[
   ['60', '60 menit'],
   ['20', '20 menit'],
   ['10', '10 menit pagi'],
 ]
   .map(([id, l]) => `<button data-do="plan:${id}" aria-pressed="${planType === id}">${l}</button>`)
   .join('')}</div>
 <p class="status">${done.length} dari ${list.length} langkah selesai · ${planType - mins} menit tersisa</p>${progress(mins, +planType)}
 ${list.map(([m, title, body, t], i) => `<div class="task"><label><input type="checkbox" data-step="${i}" ${done.includes(i) ? 'checked' : ''}><span>${title} <small>· ${m} menit</small></span></label><p>${body}</p>${t ? '<a href="#' + t + '">Buka ' + t + ' ' + icon('right', 15) + '</a>' : ''}</div>`).join('')}
 <details ${planType === '10' ? 'open' : ''}><summary>Sembilan kasus untuk Bab 1, 2, dan 5</summary>${letters.map((k) => `<h3>${k.repeat(3)} · ${context[k]}</h3>${[1, 2, 5].map((n) => `<p><a class="text-link" href="#bab/${n}/${k}">Bab ${n}. ${chapters[n].cases[k].short}</a><br>${chapters[n].cases[k].hook}</p>`).join('')}`).join('')}</details>
 </div></div>`,
    reset,
  );
}
function guide() {
  display(`<div class="reader">${prev('Beranda', 'beranda')}<article class="panel prose"><div class="eyebrow">Panduan lisan</div><h1>Empat langkah menjawab</h1>
 <p>Bayangkan guru selesai menjelaskan grafik. Siswa diam. Apakah mereka sudah paham? Coba jawab kasus ini dengan empat kalimat.</p>
 ${[
   ['Identifikasi', 'Guru sudah memberi contoh, tetapi belum memeriksa pemahaman semua siswa.'],
   [
     'Teori',
     'Menurut Westwood, pemantauan dan umpan balik merupakan salah satu pilar pengajaran efektif.',
   ],
   [
     'Dampak',
     'Kalau siswa hanya diam, guru belum tahu siapa yang masih keliru saat menentukan sumbu grafik.',
   ],
   [
     'Perbaikan',
     'Saya akan meminta setiap siswa menggambar sumbu, membahas kesalahan yang sering terjadi, lalu mengecek jawaban mereka dengan data baru.',
   ],
 ]
   .map(([h, p], i) => `<h3>${i + 1}. ${h}</h3><p>“${p}”</p>`)
   .join('')}
 <div class="hint"><b>Saat ditanya lebih lanjut</b><p>Gunakan prinsip yang sama. Jika diminta alasan, kaitkan tindakan dengan dampaknya. Jika ditanya apakah berhasil, sebutkan bukti yang bisa diamati.</p></div>
 <h3>Aturan simulasi</h3><p>Pilih tiga dari enam bab. Satu undian berlaku untuk ketiganya. AAA memakai konteks Teknik Komputer dan Jaringan, BBB Rekayasa Perangkat Lunak, dan CCC Multimedia. Kamu mendapat dua pertanyaan lanjutan per kasus.</p>
 <p>Kamu bisa memakai timer latihan 60 detik untuk jawaban utama dan 20 detik untuk tiap pendalaman. Nilai dirimu dari 6 poin per kasus. Situs ini tidak merekam suara.</p>
 <p class="fine">Materi dan kasus diadaptasi untuk latihan mandiri dari Panduan Belajar UAS SBM, hlm. 1–21. Waktu dan skor latihan dapat berbeda dari ketentuan dosen.</p>
 <div class="actions">${link('Mulai Simulasi', 'simulasi', 'mic', 'primary')}${link('Buka Materi', 'materi', 'book')}</div></article></div>`);
}
function historyPage() {
  display(`<div class="reader">${prev('Beranda', 'beranda')}<section class="panel"><div class="eyebrow">Catatan belajarmu</div><h1>Progres Belajar</h1><p>${canSave ? 'Progres tersimpan di browser ini.' : 'Penyimpanan browser tidak tersedia. Progres hanya berlaku selama halaman ini terbuka.'}</p>
 <div class="metrics">${[
   ['Bab selesai', state.read.length + '/6'],
   ['Simulasi', state.log.filter((l) => l.oral).length],
   ['Kuis', state.log.filter((l) => !l.oral).length],
 ]
   .map(([t, n]) => `<div><b>${n}</b><span>${t}</span></div>`)
   .join('')}</div>${progress(state.read.length, 6)}
 <div class="actions">${link('Buka Materi', 'materi', 'book')}${link('Rencana Belajar', 'rencana', 'cal')}</div>
 <h2 class="subhead">Riwayat Latihan</h2>
 ${state.log.length ? state.log.map((l) => `<div class="log row"><div><b>${l.oral ? 'Simulasi ' + l.code.repeat(3) + ' · Bab ' + l.ids.join(', ') : 'Kuis · ' + l.label}</b><p class="fine">${new Date(l.time).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</p></div><strong>${l.score} / ${l.max}</strong>${l.oral ? '<p class="fine">' + l.ids.map((n, i) => 'Bab ' + n + ' · ' + l.scores[i] + '/6').join('　') + '</p>' : ''}</div>`).join('') : '<p>Selesaikan satu kuis atau simulasi untuk melihat hasilnya di sini.</p>'}
 <div class="actions">${link('Simulasi', 'simulasi', 'mic', 'primary')}${link('Kuis', 'kuis', 'quiz')}${state.log.length ? btn('Hapus riwayat', 'ask-log', '', 'ghost') : ''}</div></section></div>`);
}

function route() {
  halt();
  $('#modal').close();
  const [key, n, t] = location.hash.slice(1).split('/'),
    curr = key || 'beranda';
  const active = key === 'bab' ? 'materi' : Object.hasOwn(navItems, curr) ? curr : 'beranda';
  for (const a of $$('#nav a')) {
    if (a.dataset.page === active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  document.title =
    'RuangSBM · ' +
    (curr === 'bab' && titles[+n]
      ? titles[+n]
      : curr === 'panduan'
        ? 'Panduan'
        : curr === 'rencana'
          ? 'Rencana Belajar'
          : navItems[active][1]);
  if (curr === 'bab') return read(+n, t);
  const screens = {
    materi: library,
    beranda: home,
    rencana: plan,
    panduan: guide,
    simulasi: oral,
    kuis: quiz,
    progres: historyPage,
  };
  if (Object.hasOwn(screens, curr)) screens[curr]();
  else home();
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (a && a.hash === '#konten') {
    e.preventDefault();
    main.focus();
    return;
  }
  if (a && a.hash === location.hash && !e.metaKey && !e.ctrlKey) {
    e.preventDefault();
    route();
    return;
  }
  const target = e.target.closest('[data-do]');
  if (!target || target.disabled) return;
  const [f, v] = target.dataset.do.split(':'),
    n = +v,
    o = state.oral,
    q = state.quiz;
  switch (f) {
    case 'save':
      toggle(state.saved, n);
      toast(state.saved.includes(n) ? 'Bab disimpan' : 'Bab dihapus dari tersimpan');
      if ($('#cards')) showCards();
      else target.outerHTML = bookmark(n);
      break;
    case 'read':
      toggle(state.read, n);
      target.classList.toggle('green', state.read.includes(n));
      target.classList.toggle('outline', !state.read.includes(n));
      target.innerHTML = icon('check', 19) + (state.read.includes(n) ? 'Bab selesai' : 'Tandai selesai');
      toast('Progres diperbarui');
      break;
    case 'filter':
      filter = v;
      $('#filters').innerHTML = filters();
      showCards();
      break;
    case 'clear-search':
      term = '';
      $('#find').value = '';
      showCards();
      break;
    case 'plan':
      planType = v;
      plan(false);
      break;
    case 'recommended':
      state.choice = [1, 2, 5];
      persist();
      setup();
      break;
    case 'draw':
      startOral(v);
      break;
    case 'timer':
      clock();
      break;
    case 'clock-reset':
      resetClock();
      break;
    case 'step-next':
    case 'step-back':
      o.step += f === 'step-next' ? 1 : -1;
      o.rem = o.step ? 20 : 60;
      persist();
      oral();
      break;
    case 'next-case':
      advanceCase();
      break;
    case 'retry-case':
      o.step = 0;
      o.rem = 60;
      o.marks[o.i] = [];
      persist();
      oral();
      break;
    case 'ask-oral':
      if (tickId) clock();
      confirmAction(
        'Ganti bab simulasi?',
        'Jawaban dan penilaian putaran ini akan dihapus. Riwayat sebelumnya tetap tersimpan.',
        'stop-oral',
        'Ganti bab',
      );
      break;
    case 'stop-oral':
      $('#modal').close();
      state.oral = null;
      persist();
      setup();
      break;
    case 'single-quiz':
      if (q)
        confirmAction(
          'Ganti kuis?',
          'Progres kuis yang belum selesai akan hilang.',
          'quiz:' + n,
          'Mulai kuis baru',
        );
      else makeQuiz(n);
      break;
    case 'quiz':
      $('#modal').close();
      makeQuiz(n);
      break;
    case 'quiz-home':
      quizMenu();
      break;
    case 'answer':
      if (!q || q.selected !== null) return;
      q.selected = n;
      if (n !== 2) q.wrong.push(q.items[q.pos]);
      persist();
      quiz(false);
      $('.wide').focus({ preventScroll: true });
      $('.wide').scrollIntoView({ block: 'nearest' });
      break;
    case 'quiz-next':
      nextQuestion();
      break;
    case 'retry-quiz':
      makeQuiz(0, v.split(',').map(Number));
      break;
    case 'ask-quiz':
      confirmAction('Mulai kuis lain?', 'Progres kuis ini akan dihapus.', 'stop-quiz', 'Ganti kuis');
      break;
    case 'stop-quiz':
      $('#modal').close();
      state.quiz = null;
      persist();
      quizMenu();
      break;
    case 'ask-log':
      confirmAction(
        'Hapus riwayat latihan?',
        'Hasil semua kuis dan simulasi akan dihapus dari perangkat ini. Bab tersimpan tidak berubah.',
        'clear-log',
        'Hapus',
      );
      break;
    case 'clear-log':
      state.log = [];
      persist();
      $('#modal').close();
      historyPage();
      break;
    case 'close':
      $('#modal').close();
      break;
  }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.hasAttribute('data-step')) {
    toggle((state.plan[planType] ??= []), +t.dataset.step);
    plan(false);
    $('[data-step="' + t.dataset.step + '"]').focus({ preventScroll: true });
  }
  if (t.hasAttribute('data-mark')) {
    const a = state.oral.marks[state.oral.i];
    toggle(a, +t.dataset.mark);
    $('#score').textContent = a.length + ' / 6';
  }
  if (t.hasAttribute('data-pick')) {
    if (t.checked && state.choice.length >= 3) {
      t.checked = false;
      toast('Lepas satu centang untuk mengganti bab.');
      return;
    }
    state.choice = $$('[data-pick]:checked').map((el) => +el.value);
    persist();
    const total = state.choice.length,
      ok = total === 3;
    $('[aria-live="polite"]').textContent = total + ' dari 3 bab dipilih';
    $('#choice-tip').textContent = ok
      ? 'Untuk mengganti bab, hapus salah satu centang.'
      : 'Pilih ' + (3 - total) + ' bab lagi.';
    $$('[data-do^="draw"]').forEach((el) => (el.disabled = !ok));
  }
});
window.addEventListener('hashchange', route);
window.addEventListener('pagehide', () => {
  if (tickId) {
    halt();
    persist();
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && tickId) clock();
});
route();
