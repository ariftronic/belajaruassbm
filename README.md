# RuangSBM

Situs belajar UAS lisan Strategi Belajar Mengajar berbahasa Indonesia. Situs dapat dijalankan di hosting statis tanpa server aplikasi, basis data, kunci API, atau tahap kompilasi.

## Mulai belajar

1. Buka **Rencana Belajar** dan pilih sesi 10, 20, atau 60 menit.
2. Baca teori di **Materi**, pilih kasus A, B, atau C, lalu coba jawab sebelum membuka contoh dan kedua pertanyaan pendalaman.
3. Di **Simulasi**, pilih tiga dari enam bab. Bab 1, 2, dan 5 dipilih sebagai titik awal dan dapat diganti. Sekali undi menghasilkan satu paket untuk seluruh putaran. AAA memakai konteks TKJ, BBB memakai RPL, dan CCC memakai Multimedia.
4. Gunakan timer opsional 60 detik untuk kasus utama dan 20 detik untuk setiap pendalaman. Nilai jawaban sendiri dengan enam kriteria per kasus. Situs tidak merekam suara.
5. Buka **Kuis** untuk berlatih dengan pilihan ganda dan mengulang kesalahan. **Progres** menampilkan riwayat skor.

Tersedia 18 kasus, 36 pertanyaan pendalaman, dan 18 soal pilihan ganda. Materi dikembangkan dari Panduan Belajar UAS SBM untuk latihan mandiri. Ikuti aturan pengampu untuk waktu dan penilaian ujian.

## Menjalankan situs

Buka `index.html` di peramban modern. Untuk pengujian lokal dengan HTTP, jalankan perintah berikut dari folder proyek, lalu buka [localhost](http://localhost:3000).

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

## Hosting

- **GitHub Pages** — Di repositori, buka Settings → Pages. Pada Build and deployment, pilih Deploy from a branch. Pilih cabang `main` dan folder `/ (root)`, lalu simpan. GitHub akan menampilkan alamat situs setelah penerbitan berhasil.
- **Hosting statis atau cPanel** — Salin `index.html` bersama seluruh folder `assets/` ke direktori publik. Pertahankan struktur folder, termasuk `assets/img/`, `assets/fonts/`, dan `assets/panduan.pdf`.
- **Hosting dengan pengaturan build** — Gunakan opsi situs statis, kosongkan perintah build, dan gunakan akar repositori sebagai direktori publik. Tidak ada dependensi runtime yang perlu dipasang.

Tautan halaman memakai fragmen seperti `#simulasi` dan `#bab/1/A` agar berjalan di subfolder dan saat dimuat ulang. Semua aset dilayani dari situs yang sama.

## Struktur dan penyimpanan

- `assets/data.js` memuat teori, skenario lisan, dan soal.
- `assets/ui.js` memuat ikon, pengaturan tema, dan penyimpanan lokal.
- `assets/app.js` mengatur navigasi, rencana belajar, pembaca materi, dan progres.
- `assets/practice.js` mengatur simulasi, penilaian mandiri, dan kuis.
- `assets/style.css` memuat tampilan responsif beserta mode gelap.

Preferensi, sesi, penanda bab, dan maksimal 60 hasil terakhir disimpan dalam localStorage per peramban dan alamat situs. Bila penyimpanan dinonaktifkan, progres hanya bertahan selama halaman terbuka. Data tidak dikirim ke layanan analitik.

Plus Jakarta Sans didistribusikan sesuai [SIL Open Font License](assets/fonts/OFL.txt).
