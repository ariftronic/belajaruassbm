// Materi dan latihan UAS Strategi Belajar Mengajar
const chapters = {
  1: {
    n: 1,
    title: 'Mengelola kelas',
    key: 'Pemahaman siswa',
    author: 'Westwood',
    ref: '3–5',
    cases: {
      A: {
        k: 'A',
        short: 'Penjelasan tanpa cek pemahaman',
        q: 'Guru TKJ menjelaskan cara membagi jaringan atau subnetting dengan runtut. Ia tidak bertanya dan tidak memberi umpan balik. Apa yang kurang dan bagaimana kamu memperbaikinya?',
        follow: [
          [
            'Kalau penjelasannya sudah jelas, mengapa perlu bertanya?',
            'Kejelasan menunjukkan cara guru menyampaikan materi. Jawaban siswa menunjukkan bagian yang mereka pahami dan bantuan yang mereka perlukan.',
          ],
          [
            'Beri contoh pertanyaan mudah dan lanjutannya.',
            '“Berapa bit untuk host pada /26?” Tunggu 3–5 detik. Lalu, “Mengapa /26 cukup untuk 50 host?” Pada IPv4 biasa, 6 bit memberi 64 alamat dan 62 host yang bisa dipakai.',
          ],
        ],
        hook: 'Jelas • tanya • tunggu • periksa semua',
        model:
          'Guru sudah menjelaskan dengan runtut, jadi pilar fokus akademik terlihat. Menurut Westwood, guru juga perlu memantau pemahaman dan memberi umpan balik. Tanpa pertanyaan, guru tidak tahu di langkah mana siswa bingung. Saya akan berhenti tiap satu langkah, bertanya, lalu memberi waktu berpikir. Semua siswa menulis jawaban di papan kecil. Saya minta satu siswa menjelaskan alasannya, koreksi bagian yang keliru, lalu berikan soal baru di akhir pelajaran untuk melihat kemajuan setiap siswa.',
      },
      B: {
        k: 'B',
        short: 'Komentar yang terlalu umum',
        q: 'Guru hanya menulis “bagus” atau “masih salah” pada program siswa. Apa tanggapanmu?',
        follow: [
          [
            'Mengapa siswa diminta mengucapkan langkah berpikirnya?',
            'Dengan mengucapkan setiap langkah, siswa dan guru bisa menemukan letak kekeliruan. Pada contoh tadi, indeks yang sah ialah 0, 1, dan 2.',
          ],
          [
            'Bagaimana tahu komentar guru berhasil?',
            'Siswa bisa menjelaskan penyebab kesalahan, merevisi program, lalu menjalankannya dengan benar pada jumlah data yang berbeda tanpa dituntun.',
          ],
        ],
        hook: 'Spesifik • telusuri • revisi • uji lagi',
        model:
          'Guru sudah memberi tanggapan, tetapi siswa belum tahu langkah berikutnya. Dalam kerangka Westwood, umpan balik perlu mengarahkan perbaikan dan melatih cara berpikir. Kalau hanya mendengar “salah”, siswa akan menebak. Saya akan mengatakan, “Pengecekan angka negatifmu sudah tepat. Sekarang, kalau daftar dimulai dari indeks nol dan isinya tiga data, indeks terakhirnya berapa?” Saya minta siswa menyebutkan nilai indeks satu per satu, memperbaiki batas perulangan, lalu menguji program dengan daftar baru.',
      },
      C: {
        k: 'C',
        short: 'Satu instruksi untuk semua',
        q: 'Guru memberi tugas dan petunjuk seragam kepada pemula dan siswa mahir. Apa risikonya?',
        follow: [
          [
            'Berarti perlu membuat satu rencana untuk setiap siswa?',
            'Saya bisa mulai dengan dua atau tiga kelompok fleksibel berdasarkan tugas awal. Sesuai gagasan Chan dan rekan, bantuan saya sesuaikan lagi saat siswa bekerja.',
          ],
          [
            'Kalau tujuannya khusus menyunting video, boleh diganti poster?',
            'Semua siswa tetap perlu menunjukkan penyuntingan video. Saya bisa membedakan tutorial, tingkat bantuan, atau tema, lalu memakai tutor sebaya dengan peran bergilir.',
          ],
        ],
        hook: 'Cek awal • konten • proses • produk',
        model:
          'Masalahnya, guru belum menyesuaikan bantuan dengan kesiapan siswa. Menurut Tomlinson, guru bisa membedakan konten, proses, dan produk. Kalau semua dipandu dengan cara yang sama, pemula bisa tertinggal dan siswa mahir kehilangan tantangan. Saya cek dulu kemampuan desain mereka. Pemula mempelajari dasar kontras lewat tutorial, sedangkan siswa mahir menguji beberapa kombinasi warna. Jika tujuannya keterbacaan, siswa boleh membuat poster atau layar aplikasi. Saya nilai dengan kriteria keterbacaan yang sama.',
      },
    },
    intro:
      'Apa yang sudah bisa dilakukan siswa tanpa bantuan? Westwood membahas tiga pilar pengajaran efektif, yaitu pengelolaan dan iklim kelas, fokus akademik, serta pemantauan dan umpan balik. Gunakan jawaban siswa untuk memutuskan langkah berikutnya.',
    blocks: [
      [
        '>',
        'Westwood membedakan pengetahuan guru dari tindakan mengajarnya. Untuk menjawab kasus, tunjukkan tindakan yang terlihat, lalu jelaskan informasi apa yang belum dimiliki guru tentang belajar siswa.',
      ],
      ['#', 'Tiga dimensi keahlian dan tiga pilar praktik'],
      [
        'p',
        '**Dimensi keahlian** meliputi penguasaan materi (Garmston), pengetahuan pedagogis untuk menyajikan materi (Shulman), serta empati dan iklim positif (Hay McBer). Pengajaran yang terstruktur tetap dapat hangat dan responsif.',
      ],
      [
        '%',
        [31, 40, 29],
        [
          ['Pilar praktik', 'Tanda di kelas', 'Bukti sederhana'],
          [
            '1  Manajemen dan iklim',
            'Harapan jelas, waktu tertata, semua siswa ikut bekerja.',
            'Sebaran partisipasi dan catatan observasi.',
          ],
          [
            '2  Fokus akademik',
            'Materi disajikan bertahap dengan arahan yang mudah diikuti.',
            'Siswa mampu menyebut dan memulai langkah berikut.',
          ],
          [
            '3  Pemantauan dan umpan balik',
            'Guru memeriksa pemahaman, memberi koreksi, lalu mengubah dukungan.',
            'Jawaban sebelum dan sesudah revisi.',
          ],
        ],
      ],
      ['#', 'Lima keterampilan pedagogis'],
      [
        'p',
        '**1  Menjelaskan.** Berpikir dari sisi pemula, jelaskan istilah, peragakan satu contoh, dan hubungkan setiap langkah dengan tujuan.',
      ],
      [
        'p',
        '**2  Bertanya.** Mulai dari pertanyaan dasar, lanjutkan ke alasan dan penerapan. Beri waktu tunggu, misalnya 3–5 detik untuk pertanyaan singkat, sebelum memilih penjawab.',
      ],
      [
        'p',
        '**3  Memberi umpan balik.** Sebut bagian yang benar dan alasannya. Untuk jawaban keliru, temukan titik bingung, modelkan cara berpikir dengan suara lantang (think aloud), lalu beri kesempatan memperbaiki.',
      ],
      [
        'p',
        '**4  Melatih strategi kognitif.** Ajarkan cara memulai, menguraikan masalah, memeriksa langkah dan menyimpulkan. Mintalah siswa mengulang proses berpikir itu.',
      ],
      [
        'p',
        '**5  Beradaptasi.** Menurut Tomlinson, variasikan konten, proses, atau produk sesuai kesiapan. Chan dkk. menekankan penyesuaian bantuan dan instruksi saat kegiatan berlangsung. Gunakan tutor sebaya dengan peran bergilir.',
      ],
      [
        '?',
        'Bagaimana membedakan pilar dan keterampilan?',
        'Pilar menjelaskan fungsi yang perlu berjalan. Keterampilan adalah tindakan yang mewujudkannya. Bertanya dan memberi koreksi merupakan dua tindakan yang menguatkan pilar pemantauan.',
      ],
    ],
    quiz: [
      [
        'Guru menjelaskan dengan runtut tetapi tidak memeriksa satu pun jawaban siswa. Pilar mana yang paling jelas lemah?',
        'Pemantauan dan umpan balik',
        'Fokus akademik',
        'Penguasaan keterampilan motorik',
        'Penyediaan fasilitas',
        'Kejelasan menunjukkan fokus akademik. Guru masih membutuhkan data untuk menilai dan menyesuaikan pengajaran.',
      ],
      [
        'Komentar apa yang paling membantu siswa memperbaiki kesalahan batas indeks?',
        '“Telusuri nilai i saat sama dengan panjang daftar. Apa indeks terakhir yang sah? Uji lagi dengan tiga elemen.”',
        '“Masih kurang.”',
        '“Kamu harus lebih teliti.”',
        '“Perbaiki semuanya di rumah.”',
        'Pertanyaan menunjukkan lokasi kekeliruan, cara berpikir yang perlu dilakukan, serta kesempatan menguji revisi.',
      ],
      [
        'Semua siswa perlu membuktikan keterbacaan desain. Apa contoh diferensiasi produk yang tetap selaras dengan tujuan?',
        'Poster atau layar informasi dengan rubrik keterbacaan yang sama',
        'Siswa pemula cukup mengisi presensi',
        'Siswa mahir dinilai dari harga perangkat',
        'Semua siswa mendapat tutorial yang sama',
        'Produk boleh bervariasi jika masing-masing tetap membuktikan target yang sama.',
      ],
    ],
  },
  2: {
    n: 2,
    title: 'Disiplin kelas',
    key: 'Tanggung jawab siswa',
    author: 'Slavin dan Dreikurs',
    ref: '6–8',
    cases: {
      A: {
        k: 'A',
        short: 'Bermain gim langsung dihukum',
        q: 'Siswa TKJ membuka gim saat praktik. Guru langsung menahannya setelah kelas. Apakah respons itu tepat? Susun respons bertahap.',
        follow: [
          [
            'Apa contoh teguran yang tidak mempermalukan?',
            'Saya bicara pelan, “Saat gim dibuka, praktikmu tertunda. Saya khawatir timmu tertinggal. Mari tutup gim dan selesaikan bagian yang tersisa.”',
          ],
          [
            'Apa itu 3R dan kapan guru harus langsung bertindak?',
            'Menurut Dreikurs, konsekuensi harus wajar, menghormati siswa, dan terkait tindakan. Jika ada bahaya, guru segera mengamankan situasi sesuai prosedur sekolah.',
          ],
        ],
        hook: 'Cek penyebab • ingatkan • konsekuensi 3R',
        model:
          'Siswa mungkin kehilangan fokus atau kesulitan saat praktik. Guru langsung memberi detensi tanpa memeriksa penyebabnya. Menurut Slavin, gunakan intervensi paling ringan yang efektif. Hukuman langsung bisa memicu perlawanan sementara kesulitan belajarnya tetap ada. Saya akan mendekat dan bertanya, “Sampai langkah mana praktikmu?” Saya bantu bila ia buntu. Jika gim dibuka lagi, saya ingatkan aturan secara pribadi. Bila tetap berulang, penggunaan komputer sementara saya awasi. Kami sepakati kapan praktik selesai dan saya cek hasilnya.',
      },
      B: {
        k: 'B',
        short: 'Seluruh tim kena potongan nilai',
        q: 'Sebagian anggota tim RPL tidak mengerjakan bagiannya. Guru menurunkan nilai semua anggota. Apa dua masalahnya dan bagaimana menanganinya?',
        follow: [
          [
            'Bagaimana tahu siapa yang benar-benar berkontribusi?',
            'Saya cocokkan pembagian peran, riwayat revisi, keterangan teman, dan penjelasan tiap anggota. Jumlah perubahan berkas saja belum menunjukkan mutu kontribusi.',
          ],
          [
            'Apa yang membuat penyelesaian ini restoratif?',
            'Anggota yang lalai mendengar dampaknya, memperbaiki bagian yang tertunda, dan ikut menyepakati cara kerja berikutnya. Guru memeriksa pelaksanaan kesepakatan.',
          ],
        ],
        hook: 'Hukuman massal • bukti individu • pemulihan',
        model:
          'Saya melihat dua masalah, yaitu hukuman kelompok dan potongan nilai karena perilaku. Menurut Burden dan Byrd, keduanya perlu dihindari. Anggota yang bekerja ikut dirugikan dan nilai menjadi sulit ditafsirkan. Saya akan menilai mutu program serta penguasaan tiap siswa melalui riwayat perubahan dan penjelasan lisan. Saya ajak anggota yang belum bekerja bicara pribadi, lalu minta ia menuntaskan pengujian yang tertunda. Tim membahas dampaknya dan menyepakati pembagian tugas baru. Saya cek hasil uji pada pertemuan berikutnya.',
      },
      C: {
        k: 'C',
        short: 'Menyontek dan dipermalukan',
        q: 'Siswa berulang kali menyalin desain. Guru memberinya nol dan mempermalukannya. Apa solusimu?',
        follow: [
          [
            'Apakah tes ulang berarti siswa bebas dari konsekuensi?',
            'Siswa tetap bertanggung jawab sesuai aturan dan perlu memperbaiki kerugian. Tes ulang memberi bukti kemampuan mandiri yang belum terlihat dari karya salinan.',
          ],
          [
            'Bagaimana mencegah kejadian berikutnya?',
            'Saya contohkan cara mencantumkan sumber, tetapkan pemeriksaan sketsa dan draf, lalu minta siswa menjelaskan perubahan pada desainnya sendiri.',
          ],
        ],
        hook: 'Pribadi • bukti proses • uji ulang • koordinasi',
        model:
          'Menyalin desain berulang kali perlu ditangani serius. Dalam pembahasan Burden dan Byrd, mempermalukan siswa merusak hubungan, sedangkan angka nol sebagai hukuman mengaburkan penguasaan materi. Saya akan berbicara empat mata, mencari penyebab, dan menjelaskan batas antara referensi dan plagiarisme. Saya ikuti aturan integritas sekolah. Untuk menilai kemampuan, saya minta desain setara dengan pengawasan, lengkap dengan sketsa dan berkas kerja. Karena berulang, saya libatkan wali kelas, guru BK, dan keluarga untuk memantau tugas berikutnya.',
      },
    },
    intro:
      'Apakah siswa hanya kehilangan fokus, mengganggu orang lain, atau menimbulkan bahaya? Untuk gangguan ringan, mulai dari bantuan situasional, lanjutkan dengan respons ringan, lalu konsekuensi logis bila perlu. Pulihkan dampak dan periksa perubahan perilaku.',
    blocks: [
      [
        '>',
        'Bedakan siswa yang tidak fokus (off-task) dari perilaku yang mengganggu orang lain atau membahayakan (misbehavior). Periksa konteks, tingkat risiko, dan dugaan penyebab sebelum merespons.',
      ],
      ['#', 'Prinsip intervensi minimal'],
      [
        'p',
        'Menurut Slavin serta Burden dan Byrd, pilih respons paling ringan yang efektif dan pertahankan kegiatan belajar bila aman. Jika ada bahaya, segera amankan situasi dan ikuti prosedur sekolah.',
      ],
      [
        '%',
        [26, 38, 36],
        [
          ['Tahap', 'Pilihan guru', 'Contoh di laboratorium'],
          [
            '1  Bantuan situasional',
            'Hilangkan pengalih, ulangi instruksi pendek, bantu pada titik buntu (hurdle helping).',
            '“Langkah mana yang belum jelas? Mari cek satu contoh.”',
          ],
          [
            '2  Respons ringan',
            'Dekati meja, beri isyarat, ingatkan aturan secara pribadi, gunakan pernyataan saya.',
            '“Saat pembicaraan berlanjut, instruksi sulit terdengar. Saya khawatir temanmu kehilangan langkah.”',
          ],
          [
            '3  Konsekuensi logis',
            'Pilih konsekuensi yang masuk akal, menghormati, dan berkaitan dengan tindakan.',
            'Siswa memakai perangkat yang disalahgunakan di bawah pengawasan sampai siap mandiri.',
          ],
          [
            'Tindak lanjut',
            'Untuk masalah serius atau berulang, dokumentasikan dan koordinasikan dukungan.',
            'Libatkan wali kelas, guru bimbingan dan konseling (BK), keluarga, atau pimpinan sesuai kebutuhan.',
          ],
        ],
      ],
      ['#', 'Disiplin restoratif'],
      [
        'p',
        '**Tujuan** meliputi membangun relasi, mencegah kerugian, menyelesaikan konflik dengan tanggung jawab, memperbaiki kerugian, dan memenuhi kebutuhan komunitas. Pilih bahasa afektif, lingkaran diskusi, percakapan pribadi, mediasi, atau konferensi restoratif sesuai keadaan dan keamanan peserta.',
      ],
      [
        'p',
        '**Konsekuensi 3R menurut Dreikurs** mencakup reasonable (wajar), respectful (menghormati), dan related (berkaitan). Tanyakan “Siapa yang terdampak, apa yang perlu dipulihkan, dan kapan kamu akan melakukannya?”',
      ],
      [
        '!',
        'Sebelas praktik yang dihindari',
        'Teguran kasar atau mempermalukan, ancaman, omelan, permintaan maaf paksa, sarkasme, hukuman kelompok, tambahan tugas akademik sebagai hukuman, potongan nilai, menulis sebagai hukuman, kerja fisik hukuman, serta hukuman fisik.',
      ],
    ],
    quiz: [
      [
        'Siswa diam dan berhenti bekerja karena bingung pada langkah kedua. Apa respons awal yang sesuai?',
        'Beri bantuan singkat pada titik buntu lalu minta ia mencoba.',
        'Langsung beri detensi.',
        'Kurangi nilai seluruh tim.',
        'Minta siswa menjelaskan kesalahannya di depan kelas.',
        'Bantuan situasional dapat mengembalikan fokus tanpa mengganggu kegiatan kelas.',
      ],
      [
        'Satu anggota belum melakukan pengujian yang disepakati. Konsekuensi mana paling sesuai dengan 3R?',
        'Sepakati waktu dan dukungan untuk menuntaskan pengujian yang tertunda.',
        'Cabut nilai proyek semua anggota.',
        'Perintahkan menyalin tata tertib berulang kali.',
        'Umumkan kesalahannya saat upacara.',
        'Konsekuensi yang terkait dengan kerugian, masuk akal dan menjaga martabat memenuhi prinsip 3R.',
      ],
      [
        'Bukti desain seorang siswa ternyata hasil salinan. Bagaimana mendapatkan data kemampuan akademik yang sah?',
        'Minta tugas setara dengan pengawasan sambil menangani pelanggaran sesuai prosedur.',
        'Gunakan kualitas karya salinan sebagai nilai siswa.',
        'Gunakan rerata kelas sebagai pengganti.',
        'Hapus seluruh riwayat nilai semester.',
        'Perlu bukti baru yang menunjukkan kerja mandiri. Tanggung jawab integritas ditangani melalui jalur disiplin.',
      ],
    ],
  },
  5: {
    n: 5,
    title: 'Kolaborasi dengan keluarga dan rekan',
    key: 'Keputusan bersama',
    author: 'Burden dan Byrd',
    ref: '15–17',
    cases: {
      A: {
        k: 'A',
        short: 'Keluarga baru tahu di akhir semester',
        q: 'Wali kelas TKJ baru menghubungi orang tua pada akhir semester ketika tugas sudah banyak tertinggal. Guru BK belum dilibatkan. Bagaimana merancang komunikasi yang lebih baik?',
        follow: [
          [
            'Mengapa perlu menghubungi keluarga sebelum ada masalah?',
            'Keluarga sudah tahu apa yang diharapkan dan ke mana meminta bantuan. Kabar positif juga membangun kepercayaan sebelum pembicaraan yang sulit.',
          ],
          [
            'Seperti apa konferensi dengan teknik sandwich?',
            'Buka dengan kekuatan dan contoh karya siswa. Bahas bukti kesulitan sambil mendengar keluarga. Tutup dengan rencana bersama dan harapan yang realistis.',
          ],
        ],
        hook: 'Awal • berkala • khusus • tinjau lagi',
        model:
          'Guru terlambat menghubungi keluarga sehingga waktu untuk membantu siswa sangat sempit. Menurut Burden dan Byrd, ada tiga titik kontak. Di awal semester saya kenalkan tujuan, aturan dan cara menghubungi guru. Secara berkala saya kirim perkembangan, termasuk kabar baik. Begitu dua tugas terlewat, saya cocokkan data dengan guru mata pelajaran dan BK, lalu hubungi keluarga secara pribadi. Kami dengarkan kendalanya, bagi peran, dan dua minggu kemudian periksa jumlah tugas yang sudah diselesaikan.',
      },
      B: {
        k: 'B',
        short: 'Telepon bernada menyalahkan',
        q: 'Wali kelas menyalahkan orang tua lewat telepon tanpa melibatkan BK. Bagaimana kamu menelepon?',
        follow: [
          [
            'Kalau keluarga sulit dihubungi atau defensif?',
            'Saya cari tahu kendala waktu atau saluran, tawarkan jadwal lain, dengarkan keberatan, lalu kembali ke satu tujuan bersama yang realistis bagi siswa.',
          ],
          [
            'Apa bedanya berkolaborasi dengan sekadar melapor ke BK?',
            'Dalam kolaborasi, kami mengambil keputusan bersama, menjalankan tugas masing-masing, dan mengecek hasilnya. Setelah melapor saya tetap mendampingi siswa.',
          ],
        ],
        hook: 'Izin • kekuatan • fakta • dengarkan • peran',
        model:
          'Nada menyalahkan bisa membuat orang tua defensif sehingga guru kehilangan informasi penting. Mengikuti Steineke, saya siapkan data bersama BK, lalu membuka percakapan dengan kepedulian. “Selamat sore, Bu. Saya wali kelas Rani. Apakah Ibu punya waktu sebentar? Rani teliti saat membuat tampilan aplikasi. Dalam tiga minggu, empat dari enam tugas belum terkumpul. Apa yang Ibu amati di rumah?” Saya dengarkan jawabannya. Guru menyiapkan jadwal, BK menemui Rani, dan keluarga membantu sesuai kemampuan. Dua minggu lagi kami cek kemajuannya.',
      },
      C: {
        k: 'C',
        short: 'Konflik dibahas di depan kelas',
        q: 'Guru membahas konflik dua siswa di depan kelas tanpa wali kelas atau BK. Apa tindakanmu?',
        follow: [
          [
            'Mengapa melibatkan wali kelas dan BK?',
            'Wali kelas bisa memeriksa pola di pelajaran lain. BK membantu menilai kebutuhan dukungan. Guru mata pelajaran tetap mengamati interaksi saat praktik.',
          ],
          [
            'Bagaimana jika ada dugaan perundungan?',
            'Utamakan perlindungan siswa dan jalankan prosedur pelaporan sekolah. Hindari memaksa korban bertemu atau berdamai. Mediasi hanya dipertimbangkan bila aman dan sukarela.',
          ],
        ],
        hook: 'Tenangkan • dengarkan terpisah • koordinasi • pantau',
        model:
          'Guru perlu menghentikan konflik, tetapi membahasnya di depan kelas bisa mempermalukan siswa dan memperbesar pertengkaran. Dalam kolaborasi profesional menurut CCSSO, tanggung jawab dan keputusan dibagi. Saya tenangkan situasi, pisahkan siswa, dan beri kelas tugas. Sesudahnya saya dengarkan kedua pihak secara terpisah dan catat fakta. Bersama wali kelas dan BK, saya susun langkah pemulihan yang aman. Wali kelas menghubungi keluarga bila perlu. Pada praktik berikutnya saya cek apakah siswa merasa aman dan kesepakatan dijalankan.',
      },
    },
    intro:
      'Siapa yang perlu ikut mengambil keputusan? Dalam kolaborasi profesional, guru, siswa, keluarga, dan rekan menyepakati tujuan, tindakan, serta waktu mengecek hasilnya. BK adalah bimbingan dan konseling. Wali kelas membantu melihat pola lintas mata pelajaran.',
    blocks: [
      [
        '>',
        'Kolaborasi profesional menuntut tujuan, keputusan, dan tanggung jawab bersama. Menurut rumusan CCSSO dalam panduan, keberhasilan terlihat dari peran yang disepakati dan ditinjau bersama.',
      ],
      ['#', 'Pilih mitra berdasarkan kebutuhan'],
      [
        'p',
        '**Kebutuhan siswa.** Guru mata pelajaran membawa hasil kerja, wali kelas memeriksa pola lintas pelajaran, guru BK mendukung aspek pribadi atau sosial, keluarga memberi konteks rumah, dan siswa ikut menentukan target.',
      ],
      [
        'p',
        '**Kompetensi profesional.** Rekan sejawat dapat melakukan pendampingan, observasi balik, atau membahas contoh kerja dalam komunitas belajar profesional. **Perbaikan sekolah** dapat melibatkan pimpinan, tim sekolah, komunitas, dan mitra dunia kerja.',
      ],
      ['#', 'Tiga titik kontak dengan keluarga'],
      [
        '%',
        [27, 31, 42],
        [
          ['Kontak', 'Penerima dan waktu', 'Isi dan sarana'],
          [
            'Awal',
            'Semua keluarga pada awal periode',
            'Perkenalan, tujuan, cara menilai, aturan, kanal dan waktu komunikasi.',
          ],
          [
            'Berkelanjutan',
            'Semua keluarga secara teratur',
            'Jadwal, contoh karya, catatan kemajuan, dan kabar baik.',
          ],
          [
            'Khusus',
            'Keluarga tertentu saat ada perkembangan penting',
            'Percakapan pribadi tentang keberhasilan atau hambatan anak dan rencana tindak lanjut.',
          ],
        ],
      ],
      ['#', 'Telepon yang membuka dialog'],
      [
        'p',
        '**Sebelum menelepon**, pertimbangkan kebutuhan, siapkan fakta, kekuatan siswa dan hasil yang diharapkan. **Saat berbicara**, perkenalkan diri, minta izin, tunjukkan kepedulian, sampaikan bukti netral, minta perspektif keluarga, dan dengarkan. **Sebelum menutup**, sepakati peran dan tanggal evaluasi.',
      ],
      [
        'p',
        '**Konferensi sandwich.** Mulai dengan kekuatan serta karya nyata. Bahas data dan hambatan, dengarkan, lalu tutup dengan rencana bersama dan harapan yang realistis. Hindari membuka informasi siswa lain.',
      ],
      [
        '!',
        'Jika tanggapan keluarga terbatas',
        'Periksa waktu kerja, akses, bahasa, kekhawatiran atau ketidakjelasan peran. Tawarkan pilihan saluran. Empat bentuk keterlibatan yang dibahas panduan ialah pengasuhan, komunikasi dua arah, kesukarelaan, dan belajar di rumah.',
      ],
    ],
    quiz: [
      [
        'Guru mengirim penjelasan program dan kebijakan penilaian kepada seluruh keluarga sebelum pembelajaran dimulai. Apa jenis kontaknya?',
        'Kontak awal',
        'Kontak khusus',
        'Konferensi restoratif',
        'Pelaporan akhir',
        'Sasaran semua keluarga dan waktu awal periode menandai kontak awal untuk membangun kejelasan dan kepercayaan.',
      ],
      [
        'Apa pembuka percakapan yang paling mungkin membantu keluarga berbagi informasi?',
        '“Apakah Ibu punya waktu? Rani teliti saat mendesain. Dua tugasnya belum masuk. Apa yang Ibu amati?”',
        '“Anak Ibu memang malas.”',
        '“Saya sudah tahu penyebabnya, Ibu dengarkan saja.”',
        '“Siswa lain jauh lebih baik daripada anak Ibu.”',
        'Pembuka meminta izin, mengakui kekuatan, menyampaikan fakta dan membuka komunikasi dua arah.',
      ],
      [
        'Apa bukti paling kuat guru telah berkolaborasi dengan BK dan keluarga?',
        'Semua pihak menyepakati peran dan waktu untuk meninjau hasil.',
        'Guru mengirim daftar nama ke BK lalu menutup catatan kasus.',
        'Guru menyebarkan masalah di grup kelas.',
        'Keluarga hanya menerima hasil akhir.',
        'Kolaborasi mengandung keputusan dan tanggung jawab bersama termasuk tindak lanjut.',
      ],
    ],
  },
  3: {
    n: 3,
    title: 'Asesmen pembelajaran',
    key: 'Kecocokan alat ukur',
    author: 'Gronlund dan Westwood',
    ref: '9–11',
    cases: {
      A: {
        k: 'A',
        short: 'Hanya ada tes akhir',
        q: 'Guru TKJ hanya memberi tes akhir subnetting. Apa yang terlewat dan apa perbaikannya?',
        follow: [
          [
            'Apa bedanya formatif dengan sumatif?',
            'Formatif dipakai untuk memperbaiki pembelajaran yang sedang berjalan. Sumatif merangkum capaian pada akhir unit. Dalam panduan, latihan formatif tidak ikut membentuk nilai rapor.',
          ],
          [
            'Apa contoh asesmen dinamis?',
            'Siswa mencoba sendiri, guru menemukan titik buntu dan memberi bantuan singkat, lalu siswa mencoba tugas setara. Catat perubahan dan bantuan yang masih dibutuhkan.',
          ],
        ],
        hook: 'Diagnosis • umpan balik • capaian akhir',
        model:
          'Tes akhir membantu melaporkan capaian, tetapi informasinya terlambat untuk membantu siswa selama latihan. Sesuai fungsi asesmen yang dibahas Westwood, saya mulai dengan pemeriksaan diagnostik tentang bilangan biner. Selama pembelajaran, saya cek pemahaman tiap langkah, mulai dari panjang awalan jaringan hingga jumlah host. Bila siswa macet di satu langkah, saya contohkan langkah itu dan beri soal setara. Di akhir unit, saya gunakan tes dan praktik untuk menilai capaian mandiri.',
      },
      B: {
        k: 'B',
        short: 'Merancang basis data lewat hafalan',
        q: 'Guru RPL menilai kemampuan merancang basis data hanya dari hafalan istilah SQL. Apa solusimu?',
        follow: [
          [
            'Apakah pilihan ganda masih berguna?',
            'Ya, sebagai pemeriksaan awal atau latihan istilah. Kemampuan merancang perlu ditunjukkan melalui rancangan dan penerapannya.',
          ],
          [
            'Bagaimana agar penilai konsisten?',
            'Gunakan rubrik dengan deskripsi setiap tingkat, bahas contoh pekerjaan bersama penilai lain, lalu bandingkan skor pada beberapa karya yang sama.',
          ],
        ],
        hook: 'Tujuan • validitas isi • kinerja • rubrik',
        model:
          'Soal istilah bisa memeriksa pengetahuan dasar. Namun validitas isinya lemah untuk menyimpulkan kemampuan merancang. Mengikuti Gronlund, saya tentukan kondisi, tindakan, dan standar. Diberi kasus perpustakaan, siswa membuat diagram minimal empat entitas dan tabel yang berfungsi, dengan target tiga dari empat pada setiap kriteria. Saya periksa entitas, relasi, normalisasi, kunci, dan hasil uji. Dengan asesmen berbasis kurikulum atau CBA, tugas langsung mengukur kemampuan yang diajarkan.',
      },
      C: {
        k: 'C',
        short: 'Portofolio dinilai lewat peringkat',
        q: 'Guru memakai acuan norma untuk menilai perkembangan desain dalam portofolio. Apakah tepat?',
        follow: [
          [
            'Kapan acuan norma sesuai?',
            'Ketika pertanyaannya tentang posisi siswa dibandingkan dengan kelompok rujukan yang sesuai, misalnya persentil dalam tes berskala besar.',
          ],
          [
            'Bagaimana membuktikan karya itu milik siswa?',
            'Periksa berkas kerja berlapis dan riwayat perubahan. Minta siswa memperagakan satu revisi dan menjelaskan alasannya.',
          ],
        ],
        hook: 'Kriteria • draf • refleksi • bukti proses',
        model:
          'Acuan norma menunjukkan posisi relatif. Untuk membaca perkembangan, saya memakai portofolio seperti dibahas Forster dan Masters. Peringkat saja tidak memberi tahu siswa bagian desain yang membaik. Saya kumpulkan sketsa, karya awal, revisi, hasil akhir, dan refleksi. Saya gunakan rubrik acuan kriteria untuk menilai komposisi, keterbacaan, serta kesesuaian dengan tugas. Dalam pertemuan singkat, siswa menunjukkan perubahan yang dibuat dan alasan memilihnya.',
      },
    },
    intro:
      'Asesmen mengumpulkan bukti. Evaluasi memakai bukti itu untuk mengambil keputusan. Menurut Gronlund, nyatakan kondisi, perilaku yang bisa diamati, dan standar keberhasilan. Cek apakah tugas benar-benar memperlihatkan kemampuan yang dituju.',
    blocks: [
      [
        '>',
        'Asesmen mengumpulkan informasi. Evaluasi menafsirkan informasi untuk mengambil keputusan. Menemukan enam siswa keliru membaca tabel adalah hasil asesmen. Menyiapkan pengajaran ulang untuk keenam siswa itu merupakan keputusan evaluatif.',
      ],
      ['#', 'Kapan bukti dikumpulkan dan untuk apa'],
      [
        '%',
        [24, 34, 42],
        [
          ['Fungsi', 'Pertanyaan utama', 'Contoh dan tindak lanjut'],
          [
            'Diagnostik',
            'Apa yang telah dikuasai dan di mana prasyaratnya lemah?',
            'Pretes bertingkat untuk menentukan titik awal dan kelompok bantuan.',
          ],
          [
            'Formatif',
            'Apa yang perlu diperbaiki saat kegiatan masih berlangsung?',
            'Papan jawaban, wawancara atau tiket keluar (exit ticket) untuk menyesuaikan pengajaran.',
          ],
          [
            'Sumatif',
            'Seberapa jauh tujuan akhir sudah tercapai?',
            'Tes unit, demonstrasi mandiri atau proyek akhir untuk melaporkan capaian.',
          ],
        ],
      ],
      [
        'p',
        'Dalam pendekatan panduan UAS, diagnostik serta latihan formatif digunakan untuk perbaikan dan tidak ikut membentuk nilai rapor. Guru tetap dapat mencatat skornya sebagai informasi kemajuan.',
      ],
      ['#', 'Tujuan kinerja dan mutu instrumen'],
      [
        'p',
        'Menurut kerangka Gronlund dalam panduan, rumuskan **kondisi**, **perilaku yang dapat diamati**, dan **standar**. Contoh, “Diberi lima contoh visualisasi, siswa memilih grafik yang sesuai pada minimal empat contoh dan menjelaskan alasannya.”',
      ],
      [
        'p',
        '**Curriculum-based assessment (CBA)** menautkan tugas dengan kurikulum dan kriteria capaian. Buat kisi-kisi dua arah antara materi dan tingkat berpikir. Periksa **validitas isi** (kecocokan dan keterwakilan), **reliabilitas** (konsistensi), dan **kepraktisan** (waktu, alat dan penskoran).',
      ],
      ['#', 'Cara memilih instrumen'],
      [
        'p',
        'Gunakan **observasi** untuk tindakan, **wawancara** untuk alasan, **portofolio** untuk perkembangan, dan **unjuk kerja** untuk keterampilan. Tes buatan guru dapat disusun sesuai tujuan. Tes acuan norma membantu membaca posisi relatif, misalnya persentil, sedangkan acuan kriteria memeriksa penguasaan standar.',
      ],
      [
        '!',
        'Asesmen dinamis',
        'Minta percobaan mandiri, identifikasi hambatan, berikan pengajaran singkat, lalu uji dengan tugas setara. Catat perubahan dan tingkat bantuan yang diperlukan.',
      ],
    ],
    quiz: [
      [
        'Guru hendak mengetahui apakah bantuan singkat dapat mengubah cara siswa memecahkan soal. Apa pilihan terbaik?',
        'Percobaan mandiri, pengajaran terarah, tugas setara',
        'Peringkat berdasarkan ujian nasional',
        'Tes hafalan akhir saja',
        'Penilaian berdasarkan perkiraan bakat',
        'Asesmen dinamis mengamati perubahan kemampuan setelah bantuan tertentu diberikan.',
      ],
      [
        'Siswa harus mampu merancang sebuah basis data. Apa instrumen utama yang paling sesuai?',
        'Kasus desain dengan ERD, implementasi dan rubrik analitik',
        'Daftar arti singkatan SQL',
        'Survei kesukaan terhadap perangkat lunak',
        'Tes cepat mengetik',
        'Tugas menunjukkan rancangan dan keputusan nyata yang diperlukan agar tafsiran kemampuan merancang valid.',
      ],
      [
        'Guru ingin melihat bagaimana kemampuan desain berkembang selama satu semester. Apa bukti paling relevan?',
        'Portofolio draf awal, revisi, hasil akhir, dan refleksi',
        'Peringkat satu ujian akhir',
        'Satu karya terbaik tanpa proses',
        'Tes bakat umum',
        'Urutan karya dan alasan revisi memperlihatkan perubahan sepanjang waktu dan dapat dinilai dengan kriteria.',
      ],
    ],
  },
  4: {
    n: 4,
    title: 'Nilai dan pelaporan',
    key: 'Makna nilai akademik',
    author: 'Burden dan Byrd',
    ref: '12–14',
    cases: {
      A: {
        k: 'A',
        short: 'Nilai turun karena ribut',
        q: 'Guru TKJ mengurangi nilai ujian karena siswa ribut. Apa akibatnya bagi arti nilai dan bagaimana merespons perilaku itu?',
        follow: [
          [
            'Apakah guru mengabaikan pelanggaran?',
            'Guru tetap menegakkan aturan dan memberi konsekuensi logis. Catatan disiplin dipakai untuk menentukan tindakan serta dukungan selanjutnya.',
          ],
          [
            'Apa kaitannya dengan Bab 2?',
            'Intervensi minimal membantu mengatasi gangguan. Pemisahan laporan menjaga makna akademik nilai sekaligus memperjelas tanggung jawab siswa.',
          ],
        ],
        hook: 'Kembalikan skor • disiplin terpisah',
        model:
          'Menurut Burden dan Byrd, mengurangi nilai karena ribut mencampurkan capaian akademik dengan perilaku. Akibatnya, pembaca rapor bisa menyimpulkan siswa belum menguasai materi, padahal masalahnya disiplin. Saya kembalikan nilai berdasarkan mutu jawaban. Untuk gangguannya, saya beri isyarat, ingatkan aturan, lalu atur tempat duduk bila perlu. Saya catat perilaku secara terpisah dan pantau apakah siswa bisa menyelesaikan ujian dengan tertib.',
      },
      B: {
        k: 'B',
        short: 'Bonus menutupi kesulitan pemrograman',
        q: 'Guru RPL memberi bonus yang tidak terkait dengan keterampilan pemrograman sehingga siswa terlihat tuntas. Apa tindak lanjut yang tepat?',
        follow: [
          [
            'Bolehkah memberi tugas tambahan?',
            'Boleh jika tugas mengukur kompetensi yang sama dengan standar setara dan kesempatan yang adil. Contohnya, membuat program lain dengan perulangan yang benar.',
          ],
          [
            'Mengapa memakai acuan kriteria?',
            'Acuan kriteria membandingkan pekerjaan dengan standar yang diumumkan. Siswa tahu bagian mana yang perlu diperbaiki dan semua yang memenuhi standar bisa tuntas.',
          ],
        ],
        hook: 'Usaha • penguasaan • perbaikan • uji ulang',
        model:
          'Niat menghargai usaha bisa dipahami. Menurut Burden dan Byrd, bonus yang tidak mengukur tujuan belajar mengaburkan tingkat penguasaan. Siswa yang masih kesulitan menulis perulangan bisa kehilangan kesempatan mendapat bantuan. Saya akan mencatat ketekunan secara terpisah, memberi latihan terbimbing, lalu meminta program setara secara mandiri. Saya menilai dengan rubrik yang sama dan memakai bukti itu untuk menentukan apakah tujuan sudah tercapai.',
      },
      C: {
        k: 'C',
        short: 'Bobot ditentukan belakangan',
        q: 'Guru Multimedia baru menentukan bobot ketika seluruh nilai sudah masuk. Bagaimana menyusun penilaian yang transparan dan menghitung nilai akhirnya?',
        follow: [
          [
            'Kalau skor praktiknya 32 dari 40?',
            'Hitung 32 dibagi 40 lalu kalikan 100. Hasilnya 80. Setelah dikalikan bobot 60 persen, kontribusinya 48.',
          ],
          [
            'Berapa hasil contoh lengkap pada panduan halaman 14?',
            'Tiga proyek menyumbang 8, 7, dan 9. UTS menyumbang 15, portofolio 25,5 dan UAS 14. Total 78,5 masuk C menurut rentang contoh itu.',
          ],
        ],
        hook: 'Bukti • skala • cakupan • bobot • jumlah',
        model:
          'Bobot yang dipilih setelah melihat hasil rawan bias. Menurut Burden dan Byrd, aturan nilai perlu jelas sejak awal. Saya pilih bukti sumatif, ubah ke skala seratus, lalu pertimbangkan cakupan dan kesulitan. Saya umumkan bobot dan rubrik sebelum tugas. Misalnya, nilai praktik 80 berbobot 60 persen dan ujian 90 berbobot 40 persen. Kontribusinya 48 dan 36, jadi nilai akhirnya 84. Saya laporkan berdasarkan standar yang disepakati.',
      },
    },
    intro:
      'Nilai akademik merangkum penguasaan kompetensi. Confounding berarti faktor lain mengaburkan makna nilai. Gunakan bukti sumatif yang sesuai, samakan skala, periksa cakupan, tetapkan bobot yang berjumlah 100%, lalu jumlahkan kontribusi.',
    blocks: [
      [
        '>',
        'Skor menunjukkan hasil pengukuran tertentu. Nilai merangkum capaian dalam suatu periode. Nilai dapat dipakai untuk informasi, administrasi, bimbingan, seleksi, dan motivasi. Karena itu pembaca perlu mengetahui kemampuan apa yang diwakili angka tersebut.',
      ],
      ['#', 'Empat cara makna nilai menjadi kabur'],
      [
        'p',
        '**Confounding the achievement grade** terjadi ketika capaian yang dituju bercampur dengan faktor lain. Burden dan Byrd membahas masalah ini dalam penilaian dan pelaporan.',
      ],
      [
        '%',
        [30, 34, 36],
        [
          ['Praktik bermasalah', 'Apa yang ikut terukur?', 'Perbaikan'],
          [
            'Latihan awal dan PR latihan masuk nilai akhir',
            'Tahap saat siswa masih mencoba dan tingkat bantuan di rumah.',
            'Jadikan bahan umpan balik. Ambil bukti akhir secara mandiri.',
          ],
          [
            'Kuis mendadak berbobot besar',
            'Kesiapan sesaat dan kebiasaan belajar.',
            'Gunakan sebagai cek formatif atau rencanakan asesmen sumatif transparan.',
          ],
          [
            'Potongan karena ribut atau terlambat',
            'Kedisiplinan mengubah angka penguasaan.',
            'Atasi perilaku melalui disiplin dan laporkan secara terpisah.',
          ],
          [
            'Bonus kegiatan yang tidak terkait',
            'Usaha tambahan dapat menutupi kemampuan yang belum dikuasai.',
            'Berikan pembelajaran ulang dan kesempatan menunjukkan kompetensi yang sama.',
          ],
        ],
      ],
      ['#', 'Tiga kerangka acuan'],
      [
        'p',
        '**Kriteria.** Bandingkan bukti dengan standar penguasaan atau kriteria ketercapaian tujuan pembelajaran (KKTP). Cocok untuk menjelaskan apa yang mampu dilakukan siswa. Semua siswa dapat mencapai standar.',
      ],
      [
        'p',
        '**Norma.** Bandingkan posisi siswa dengan kelompok rujukan. Berguna untuk pertanyaan tentang peringkat relatif. Peringkat di kelas kecil tidak menunjukkan secara langsung tujuan mana yang telah dikuasai.',
      ],
      [
        'p',
        '**Potensi.** Bandingkan dengan kemampuan yang diperkirakan atau performa terdahulu. Informasi kemajuan dapat membantu bimbingan, tetapi perkiraan potensi sulit diandalkan sebagai satu-satunya acuan nilai penguasaan.',
      ],
      [
        '!',
        'Lima langkah skor komposit',
        'Pilih bukti sumatif yang sesuai tujuan. Samakan skala. Tinjau cakupan serta kompleksitas. Tetapkan dan umumkan bobot yang totalnya 100%. Kalikan tiap skor dengan bobotnya lalu jumlahkan seluruh kontribusi.',
      ],
    ],
    quiz: [
      [
        'Skor pemrograman ditambah karena siswa selalu datang lebih awal. Masalah apa yang muncul?',
        'Nilai penguasaan bercampur dengan perilaku',
        'Validitas isi meningkat',
        'Asesmen secara otomatis menjadi diagnostik',
        'Bobot pelajaran menjadi lebih akurat',
        'Kedisiplinan dapat diapresiasi tersendiri. Tambahan ini mengaburkan makna angka kemampuan pemrograman.',
      ],
      [
        'Proyek 32 dari 40 berbobot 60%. Tes bernilai 90 dari 100 berbobot 40%. Berapa skor komposit?',
        '84',
        '80',
        '86',
        '76',
        'Proyek setara 80. Kontribusi proyek 48 dan tes 36 sehingga skor komposit 84.',
      ],
      [
        'Semua siswa yang memenuhi standar berhak memperoleh kategori tertinggi. Apa kerangka acuannya?',
        'Kriteria',
        'Norma',
        'Potensi',
        'Kuota kelompok',
        'Acuan kriteria membandingkan bukti dengan standar. Tidak ada keharusan membagi siswa ke kuota peringkat.',
      ],
    ],
  },
  6: {
    n: 6,
    title: 'Belajar melalui permainan',
    key: 'Konsep di balik permainan',
    author: 'Gee dan Barkley dkk.',
    ref: '18–20',
    cases: {
      A: {
        k: 'A',
        short: 'Kuis tim untuk materi baru',
        q: 'Siswa TKJ pertama kali mengenal subnetting lewat kuis tim. Bagaimana menentukan waktu penggunaan kuis dan urutan kegiatannya?',
        follow: [
          [
            'Apakah permainan bisa membuka materi baru?',
            'Bisa. Dalam GBL, permainan kartu biner dapat memperkenalkan pola jika guru menjelaskan tujuan, memandu permainan, membahas makna, dan menguji pemahaman.',
          ],
          [
            'Bagaimana mencegah satu siswa mendominasi?',
            'Beri waktu menulis jawaban sendiri, diskusikan dalam tim, lalu pilih penjawab secara acak. Minta alasan yang bisa dijelaskan anggota lain.',
          ],
        ],
        hook: 'Ajarkan dulu • tim belajar • kuis • bahas',
        model:
          'Menurut Barkley, Major, dan Cross, permainan tim atau TUG cocok untuk pemantapan. Jika siswa belum punya dasar, mereka mudah menebak dan bergantung pada teman yang lebih siap. Saya ajarkan dulu langkah menghitung jumlah host dengan contoh dan latihan. Pada pertemuan berikutnya, saya bentuk tim beragam untuk belajar bersama, jelaskan aturan, dan mulai kuis dengan penjawab bergilir. Kami bahas kesalahan, beri penghargaan tim, lalu saya cek satu soal per siswa.',
      },
      B: {
        k: 'B',
        short: 'Gim selesai tanpa refleksi',
        q: 'Siswa RPL menyelesaikan gim pemrograman individual. Guru langsung mengakhiri kelas tanpa pembahasan. Tahap apa yang hilang?',
        follow: [
          [
            'Kalau waktu tinggal dua menit?',
            'Minta siswa menyebutkan satu strategi, konsep yang mendasarinya, dan contoh penerapan. Luruskan satu kekeliruan utama lalu cek jawaban singkat.',
          ],
          [
            'Bagaimana membedakan GBL dari gamifikasi?',
            'Pada GBL, siswa mempelajari konsep melalui tindakan dalam permainan. Pada gamifikasi, latihan biasa diberi tambahan seperti poin dan lencana.',
          ],
        ],
        hook: 'Tujuan • aturan • bermain • refleksi • uji',
        model:
          'Dalam pembelajaran berbasis permainan yang dibahas Gee dan Plass beserta rekan, siswa perlu mengaitkan tindakan dengan konsep. Di sini refleksi, penguatan, dan evaluasi terlewat. Siswa bisa menang karena mencoba berulang kali tanpa memahami logika. Saya jelaskan tujuan dan aturan sebelum bermain. Setelahnya saya tanya, “Perintah mana yang berulang dan kapan berhenti?” Saya kaitkan jawabannya dengan kode, lalu minta siswa membuat perulangan mandiri untuk situasi baru.',
      },
      C: {
        k: 'C',
        short: 'Tim turnamen tidak seimbang',
        q: 'Guru Multimedia mengelompokkan siswa mahir dalam satu tim dan pemula dalam tim lain saat turnamen desain. Bagaimana memperbaiki pembagian tim?',
        follow: [
          [
            'Mengapa tim asal dan meja turnamen berbeda?',
            'Tim asal yang beragam mendukung saling mengajar. Lawan setara di meja turnamen memberi peluang yang adil untuk menyumbang poin.',
          ],
          [
            'Apa bukti bahwa pemula ikut belajar?',
            'Saya minta setiap anggota memperbaiki desain lain secara mandiri dan menjelaskan perubahan berdasarkan rubrik. Saya bandingkan dengan tugas awal.',
          ],
        ],
        hook: 'Tim beragam • lawan setara • poin tim',
        model:
          'Menurut Barkley, Major, dan Cross, tahap persiapan TUG membutuhkan tim yang beragam. Jika siswa mahir terkumpul di satu tim, kesempatan saling mengajar berkurang dan kompetisi timpang. Saya gunakan data awal untuk membentuk tim berisi tiga sampai lima siswa dengan kemampuan beragam. Mereka saling menilai desain menggunakan rubrik. Saat turnamen, setiap wakil menghadapi lawan setara. Poin kembali ke tim asal. Kami membahas kesalahan dan menghargai kemajuan tim.',
      },
    },
    intro:
      'Game-Based Learning (GBL) memakai permainan untuk belajar. Techniques Using Games (TUG) memakai permainan tim untuk pemantapan. Gamifikasi menambahkan unsur permainan seperti poin atau lencana pada kegiatan biasa. Periksa pemahaman setelah permainan selesai.',
    blocks: [
      [
        '>',
        'Game-Based Learning (GBL) memakai permainan sebagai medium belajar. Techniques Using Games (TUG) dalam panduan merupakan teknik kolaboratif berbasis permainan tim. Gamifikasi menambahkan unsur permainan seperti lencana ke kegiatan biasa.',
      ],
      ['#', 'Memilih bentuk sesuai tujuan'],
      [
        '%',
        [23, 38, 39],
        [
          ['Ciri', 'GBL', 'TUG'],
          [
            'Landasan',
            'Gee serta Plass dkk. membahas pembelajaran melalui permainan.',
            'Barkley, Major, dan Cross membahas teknik kolaboratif melalui permainan.',
          ],
          ['Peserta', 'Bisa individual atau kelompok.', 'Tim heterogen 3–5 siswa dalam panduan.'],
          [
            'Waktu',
            'Dapat menjadi pembuka, kegiatan inti, atau penutup bila dirancang sesuai tujuan.',
            'Paling sesuai untuk mengulang dan memantapkan materi yang telah dipelajari.',
          ],
          [
            'Tugas berpikir',
            'Dari ingatan hingga penciptaan, bergantung pada tantangan dan refleksi.',
            'Umumnya mengingat serta memahami, dapat diperdalam dengan alasan.',
          ],
          [
            'Contoh',
            'Permainan kartu logika, simulasi, bermain peran, gim digital.',
            'Kuis kategori, teka-teki silang tim, bingo, turnamen akademik.',
          ],
        ],
      ],
      ['#', 'Lima langkah GBL'],
      [
        'p',
        '**1** Sampaikan tujuan konsep. **2** Jelaskan aturan dan coba satu putaran. **3** Siswa bermain sementara guru mengamati dan membantu. **4** Lakukan refleksi atau debriefing yang mengaitkan keputusan pemain dengan konsep. **5** Luruskan pemahaman dan uji penerapan pada tugas di luar gim.',
      ],
      ['#', 'Enam langkah TUG'],
      [
        'p',
        '**1** Siapkan soal, papan skor, dan tim heterogen. **2** Sediakan waktu belajar bersama. **3** Jelaskan aturan dan giliran. **4** Mainkan kuis atau turnamen dengan kesempatan merata. **5** Rekap hasil serta telaah kesalahan. **6** Beri penghargaan tim berdasarkan kriteria yang diumumkan.',
      ],
      [
        '!',
        'Hubungan dengan TGT',
        'TGT adalah model kooperatif yang memakai permainan dan turnamen. TUG mencakup beberapa teknik permainan tim. Dalam turnamen, anggota belajar bersama tim heterogen lalu bertanding dengan lawan setara. Poin kembali ke tim asal.',
      ],
      [
        '?',
        'Kelas terlalu ramai atau dikuasai satu pemain?',
        'Gunakan isyarat berhenti, jawaban tertulis serentak dan giliran acak. Beri penghargaan untuk alasan, peningkatan, dan kerja tim.',
      ],
    ],
    quiz: [
      [
        'Siswa mendapat lencana setiap menyelesaikan latihan biasa. Tidak ada permainan yang menjadi media konsep. Apa istilahnya?',
        'Gamifikasi',
        'TUG',
        'Turnamen TGT',
        'Jigsaw',
        'Penambahan elemen permainan pada kegiatan biasa disebut gamifikasi. Dalam GBL permainan itu sendiri membawa pengalaman belajar.',
      ],
      [
        'Siswa melewati semua level gim pemrograman tetapi belum dapat menyusun program secara mandiri. Apa tindak lanjut paling sesuai?',
        'Bahas strategi permainan lalu minta penerapan pada program baru.',
        'Tambah hadiah pemenang.',
        'Ulangi level yang sama tanpa diskusi.',
        'Ubah skor gim menjadi nilai akhir langsung.',
        'Debriefing menghubungkan pengalaman dan konsep. Tugas mandiri memeriksa transfer serta menunjukkan kekeliruan.',
      ],
      [
        'Bagaimana menyusun tim dan meja turnamen agar siswa dapat saling membantu dan bertanding adil?',
        'Tim belajar heterogen dan lawan di meja setara',
        'Tim belajar homogen dan lawan selalu tidak seimbang',
        'Semua tim hanya berisi siswa terbaik',
        'Peserta tercepat menjadi satu-satunya wakil pada semua putaran',
        'Keragaman di tim mendukung tutor sebaya. Lawan setara memberi peluang yang sebanding untuk menyumbang poin.',
      ],
    ],
  },
};
