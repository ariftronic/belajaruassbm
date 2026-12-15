// Ikon garis untuk navigasi dan tombol
const shapes = {
  home: '<path d="M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-5v-7h-4v7H5a2 2 0 0 1-2-2z"/>',
  book: '<path d="M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5Q16 3 12 6v15"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-3 0h6"/>',
  quiz: '<path d="M6 4H5a2 2 0 0 0-2 2v14q0 2 2 2h13a2 2 0 0 0 2-2V6q0-2-2-2h-1M7 11l1 1 2-2m3 1h3m-9 6 1 1 2-2m3 1h3"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
  chart: '<path d="M3 4v15q0 2 2 2h16M8 16v-5m5 5V4m5 12V8"/>',
  moon: '<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  down: '<path d="M12 3v12m-5-5 5 5 5-5M4 14v5q0 2 2 2h12q2 0 2-2v-5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5"/>',
  save: '<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.5L5 21Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  back: '<path d="M20 12H4m7 7-7-7 7-7"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  chat: '<path d="M21 12a8.5 8.5 0 0 1-9 8 10 10 0 0 1-4-1L3 21l1-5a8 8 0 0 1-1-4 9 9 0 0 1 18 0Z"/><path d="M8 10h8m-8 4h4"/>',
  cross: '<path d="m6 6 12 12M6 18 18 6"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  play: '<path d="M6 4v16l14-8z" fill="currentColor"/>',
  pause: '<path stroke-width="3" d="M8 5v14m8-14v14"/>',
  again: '<path d="M3 4v6h6M4 9a8.5 8.5 0 1 1 0 7"/>',
  random: '<path d="M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2q2 0 5-4m4-5q3-3 5-3h2m-3-3 3 3-3 3"/>',
  light: '<path d="M8 17c0-4-3-4-3-9 0-8 14-8 14 0 0 5-3 5-3 9h-8Zm1 4h6"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  cap: '<path d="M1 9 12 4l11 5-11 5L1 9Zm4 3v5q7 5 14 0v-5m3-2v7"/>',
  bolt: '<path d="m14 2-11 12h7l-1 8 12-13h-8z"/>',
  list: '<path d="M5 6h15M5 12h15M5 18h15"/>',
};
function icon(name, size = 20) {
  return (
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
    shapes[name] +
    '</svg>'
  );
}
const main = document.getElementById('konten'),
  $ = (q) => document.querySelector(q),
  $$ = (q) => [...document.querySelectorAll(q)];
const ids = [1, 2, 3, 4, 5, 6],
  letters = ['A', 'B', 'C'],
  context = { A: 'TKJ', B: 'RPL', C: 'Multimedia' };
const titles = [
  '',
  'Mengelola Kelas',
  'Disiplin Kelas',
  'Asesmen Pembelajaran',
  'Penilaian & Pelaporan',
  'Kolaborasi Guru & Keluarga',
  'Belajar Lewat Permainan',
];
const navItems = {
  beranda: ['home', 'Beranda'],
  materi: ['book', 'Materi'],
  simulasi: ['mic', 'Simulasi'],
  kuis: ['quiz', 'Kuis'],
  progres: ['chart', 'Progres'],
};
const padded = (n) => String(n).padStart(2, '0');
function fmt(s) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}
function mix(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[j], a[i]] = [a[i], a[j]];
  }
  return a;
}
function btn(title, action, symbol = '', cl = 'outline', props = '') {
  return (
    '<button class="btn ' +
    cl +
    '" data-do="' +
    action +
    '" ' +
    props +
    '>' +
    (symbol ? icon(symbol, 19) : '') +
    title +
    '</button>'
  );
}
function link(title, route, symbol = '', cl = 'outline') {
  return (
    '<a class="btn ' +
    cl +
    '" href="#' +
    route +
    '">' +
    (symbol ? icon(symbol, 19) : '') +
    title +
    '</a>'
  );
}
function prev(label, route) {
  return '<a class="crumb" href="#' + route + '">' + icon('back', 17) + label + '</a>';
}
function progress(v, max) {
  return '<progress value="' + v + '" max="' + max + '" aria-label="Kemajuan"></progress>';
}
let toastTimer;
function toast(s) {
  clearTimeout(toastTimer);
  $('#notice').textContent = s;
  $('#notice').classList.add('on');
  toastTimer = setTimeout(() => $('#notice').classList.remove('on'), 2400);
}
function confirmAction(title, body, action, label) {
  const popup = $('#modal');
  popup.innerHTML =
    '<h2 id="modal-title">' +
    title +
    '</h2><p>' +
    body +
    '</p><div class="actions">' +
    btn('Batal', 'close') +
    btn(label, action, '', 'primary') +
    '</div>';
  popup.showModal();
}
function display(html, scroll = true) {
  main.innerHTML = html;
  if (scroll) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}
const blank = { saved: [], read: [], plan: {}, log: [], choice: [1, 2, 5], oral: null, quiz: null };
let state = structuredClone(blank),
  canSave = true;
try {
  Object.assign(state, JSON.parse(localStorage.getItem('ruangsbm-1') || '{}'));
} catch {
  canSave = false;
}
function persist() {
  try {
    localStorage.setItem('ruangsbm-1', JSON.stringify(state));
    canSave = true;
  } catch {
    if (canSave) toast('Penyimpanan tidak tersedia. Progres berlaku selama halaman terbuka.');
    canSave = false;
  }
}
function toggle(arr, n) {
  const i = arr.indexOf(n);
  if (i === -1) arr.push(n);
  else arr.splice(i, 1);
  persist();
}
function addLog(item) {
  state.log.unshift({ ...item, time: Date.now() });
  state.log = state.log.slice(0, 60);
  persist();
}
function themeLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon', 21);
  $('#theme').title = dark ? 'Pakai mode terang' : 'Pakai mode gelap';
  $('#theme').setAttribute('aria-label', $('#theme').title);
}
$('#theme').onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('ruangsbm-theme', root.dataset.theme);
  } catch {}
  themeLabel();
};
themeLabel();
$('.pdf').insertAdjacentHTML('afterbegin', icon('down', 18));
$('#nav').innerHTML = Object.entries(navItems)
  .map(
    ([route, [i, label]]) =>
      '<a href="#' + route + '" data-page="' + route + '">' + icon(i, 18) + label + '</a>',
  )
  .join('');
