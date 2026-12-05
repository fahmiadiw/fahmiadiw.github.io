// ============================================================
// BANK SOAL LATIHAN SKD CPNS
// ------------------------------------------------------------
// Cara menambah soal: copy satu blok { ... }, tempel di bawah,
// lalu ganti isinya. Pastikan "id" tidak kembar dengan soal lain.
//
// TWK & TIU  -> pakai "jawab": nomor urut jawaban benar (mulai dari 0)
//               0 = pilihan pertama, 1 = kedua, dst.
// TKP        -> pakai "skor": nilai tiap pilihan (1 sampai 5),
//               urutannya sama dengan urutan "opsi".
// Urutan pilihan akan diacak otomatis saat tampil.
// ============================================================

const SOAL = [

  // ======================= TWK =======================
  {
    id: "twk-001", kat: "TWK",
    q: "Pancasila sebagai dasar negara secara yuridis tercantum dalam ...",
    opsi: ["Pembukaan UUD 1945 alinea keempat", "Pembukaan UUD 1945 alinea pertama", "Batang tubuh UUD 1945 Pasal 1", "Ketetapan MPR tentang P4", "Piagam Jakarta 22 Juni 1945"],
    jawab: 0,
    bahas: "Rumusan Pancasila yang sah ada di Pembukaan UUD 1945 alinea keempat, bagian \"... dengan berdasar kepada Ketuhanan Yang Maha Esa ...\"."
  },
  {
    id: "twk-002", kat: "TWK",
    q: "Lambang sila ketiga Pancasila pada perisai Garuda adalah ...",
    opsi: ["Pohon beringin", "Rantai emas", "Kepala banteng", "Padi dan kapas", "Bintang"],
    jawab: 0,
    bahas: "Sila 1 bintang, sila 2 rantai, sila 3 pohon beringin, sila 4 kepala banteng, sila 5 padi dan kapas."
  },
  {
    id: "twk-003", kat: "TWK",
    q: "Tanggal 1 Juni diperingati sebagai Hari Lahir Pancasila karena pada tanggal tersebut ...",
    opsi: ["Ir. Soekarno menyampaikan pidato tentang dasar negara di sidang BPUPKI", "Panitia Sembilan menandatangani Piagam Jakarta", "PPKI mengesahkan UUD 1945", "Pancasila pertama kali dicetak dalam Lembaran Negara", "Moh. Yamin menyampaikan lima asas dasar negara"],
    jawab: 0,
    bahas: "Pada 1 Juni 1945, Soekarno berpidato di sidang BPUPKI dan memperkenalkan istilah \"Pancasila\". Tanggal ini ditetapkan sebagai Hari Lahir Pancasila lewat Keppres No. 24 Tahun 2016."
  },
  {
    id: "twk-004", kat: "TWK",
    q: "Ketua BPUPKI adalah ...",
    opsi: ["dr. K.R.T. Radjiman Wedyodiningrat", "Ir. Soekarno", "Drs. Moh. Hatta", "Mr. Soepomo", "R.P. Soeroso"],
    jawab: 0,
    bahas: "BPUPKI diketuai dr. Radjiman Wedyodiningrat. Ichibangase Yosio dan R.P. Soeroso menjadi wakil ketua. Soekarno memimpin PPKI."
  },
  {
    id: "twk-005", kat: "TWK",
    q: "Piagam Jakarta yang memuat rancangan dasar negara dirumuskan oleh Panitia Sembilan pada tanggal ...",
    opsi: ["22 Juni 1945", "1 Juni 1945", "17 Agustus 1945", "18 Agustus 1945", "29 Mei 1945"],
    jawab: 0,
    bahas: "Panitia Sembilan menghasilkan Piagam Jakarta pada 22 Juni 1945. Pada 18 Agustus 1945 rumusan sila pertamanya diubah oleh PPKI."
  },
  {
    id: "twk-006", kat: "TWK",
    q: "Salah satu hasil sidang PPKI tanggal 18 Agustus 1945 adalah ...",
    opsi: ["Mengesahkan UUD 1945 serta memilih presiden dan wakil presiden", "Membentuk 34 provinsi", "Membentuk Tentara Nasional Indonesia", "Mengumumkan Dekrit Presiden", "Membubarkan BPUPKI dan Konstituante"],
    jawab: 0,
    bahas: "Sidang PPKI 18 Agustus 1945: mengesahkan UUD 1945, memilih Soekarno-Hatta sebagai presiden dan wakil presiden, dan menetapkan presiden dibantu sementara oleh sebuah Komite Nasional."
  },
  {
    id: "twk-007", kat: "TWK",
    q: "UUD 1945 telah mengalami amandemen sebanyak ...",
    opsi: ["4 kali", "2 kali", "3 kali", "5 kali", "6 kali"],
    jawab: 0,
    bahas: "Amandemen UUD 1945 dilakukan 4 kali, setiap tahun dari 1999 sampai 2002."
  },
  {
    id: "twk-008", kat: "TWK",
    q: "Semboyan Bhinneka Tunggal Ika berasal dari kitab ...",
    opsi: ["Sutasoma karya Mpu Tantular", "Negarakertagama karya Mpu Prapanca", "Arjunawiwaha karya Mpu Kanwa", "Pararaton", "Bharatayudha karya Mpu Sedah"],
    jawab: 0,
    bahas: "Bhinneka Tunggal Ika diambil dari kitab Sutasoma karya Mpu Tantular pada masa Majapahit."
  },
  {
    id: "twk-009", kat: "TWK",
    q: "Sumpah Pemuda diikrarkan pada ...",
    opsi: ["Kongres Pemuda II, 28 Oktober 1928", "Kongres Pemuda I, 30 April 1926", "Kongres Pemuda II, 20 Mei 1908", "Rapat Ikada, 19 September 1945", "Kongres Pemuda I, 28 Oktober 1926"],
    jawab: 0,
    bahas: "Sumpah Pemuda lahir dari Kongres Pemuda II pada 28 Oktober 1928 di Batavia."
  },
  {
    id: "twk-010", kat: "TWK",
    q: "\"Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.\" Ketentuan ini tercantum dalam UUD 1945 ...",
    opsi: ["Pasal 27 ayat (3)", "Pasal 28 ayat (1)", "Pasal 30 ayat (2)", "Pasal 31 ayat (1)", "Pasal 33 ayat (3)"],
    jawab: 0,
    bahas: "Bela negara ada di Pasal 27 ayat (3). Hak dan kewajiban ikut serta dalam usaha pertahanan dan keamanan negara diatur di Pasal 30 ayat (1)."
  },
  {
    id: "twk-011", kat: "TWK",
    q: "\"Negara Indonesia adalah negara hukum.\" Pernyataan ini terdapat dalam UUD 1945 ...",
    opsi: ["Pasal 1 ayat (3)", "Pasal 1 ayat (1)", "Pasal 1 ayat (2)", "Pasal 4 ayat (1)", "Pasal 27 ayat (1)"],
    jawab: 0,
    bahas: "Pasal 1 ayat (1): negara kesatuan berbentuk republik. Ayat (2): kedaulatan di tangan rakyat. Ayat (3): negara hukum."
  },
  {
    id: "twk-012", kat: "TWK",
    q: "Lembaga negara yang berwenang menguji undang-undang terhadap UUD 1945 adalah ...",
    opsi: ["Mahkamah Konstitusi", "Mahkamah Agung", "Komisi Yudisial", "Majelis Permusyawaratan Rakyat", "Dewan Perwakilan Rakyat"],
    jawab: 0,
    bahas: "Menurut Pasal 24C UUD 1945, MK menguji UU terhadap UUD. MA menguji peraturan di bawah UU terhadap UU."
  },
  {
    id: "twk-013", kat: "TWK",
    q: "Menurut UUD 1945 hasil amandemen, MPR terdiri atas ...",
    opsi: ["Anggota DPR dan anggota DPD", "Anggota DPR dan utusan golongan", "Anggota DPR, DPD, dan utusan daerah", "Anggota DPR dan DPRD", "Anggota DPD dan utusan golongan"],
    jawab: 0,
    bahas: "Pasal 2 ayat (1): MPR terdiri atas anggota DPR dan anggota DPD yang dipilih melalui pemilu. Utusan golongan sudah dihapus."
  },
  {
    id: "twk-014", kat: "TWK",
    q: "Ketentuan bahwa presiden dan wakil presiden memegang jabatan selama lima tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan, diatur dalam ...",
    opsi: ["Pasal 7 UUD 1945", "Pasal 6A UUD 1945", "Pasal 4 UUD 1945", "Pasal 9 UUD 1945", "Pasal 22E UUD 1945"],
    jawab: 0,
    bahas: "Pasal 7 mengatur masa jabatan (maksimal dua periode). Pasal 6A mengatur pemilihan presiden secara langsung."
  },
  {
    id: "twk-015", kat: "TWK",
    q: "Lambang negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika diatur dalam UUD 1945 ...",
    opsi: ["Pasal 36A", "Pasal 35", "Pasal 36", "Pasal 36B", "Pasal 37"],
    jawab: 0,
    bahas: "Pasal 35: bendera. Pasal 36: bahasa. Pasal 36A: lambang negara. Pasal 36B: lagu kebangsaan. Pasal 37: perubahan UUD."
  },
  {
    id: "twk-016", kat: "TWK",
    q: "Konsep wilayah laut Indonesia sebagai satu kesatuan (negara kepulauan) pertama kali dideklarasikan melalui ...",
    opsi: ["Deklarasi Djuanda, 13 Desember 1957", "Konferensi Meja Bundar, 1949", "Dekrit Presiden, 5 Juli 1959", "Perjanjian Linggarjati, 1946", "Konferensi Asia Afrika, 1955"],
    jawab: 0,
    bahas: "Deklarasi Djuanda 13 Desember 1957 menyatakan laut di antara pulau-pulau Indonesia adalah wilayah NKRI. Ini dasar Wawasan Nusantara."
  },
  {
    id: "twk-017", kat: "TWK",
    q: "Warga sebuah RT berbeda pendapat soal lokasi pos ronda baru. Sikap yang paling mencerminkan sila keempat Pancasila adalah ...",
    opsi: ["Mengadakan rapat warga dan mencari mufakat, lalu menerima hasilnya bersama", "Ketua RT langsung menentukan lokasi agar cepat", "Mengikuti usulan warga yang paling banyak menyumbang dana", "Menunda pembangunan sampai semua warga setuju tanpa rapat", "Menyerahkan keputusan ke kelurahan"],
    jawab: 0,
    bahas: "Sila keempat menekankan musyawarah untuk mufakat dan menerima hasil keputusan bersama dengan tanggung jawab."
  },
  {
    id: "twk-018", kat: "TWK",
    q: "Seorang PNS menerima gratifikasi yang berhubungan dengan jabatannya. Agar tidak dianggap suap, ia wajib melaporkannya ke KPK paling lambat ...",
    opsi: ["30 hari kerja sejak diterima", "7 hari kerja sejak diterima", "14 hari kalender sejak diterima", "60 hari kerja sejak diterima", "Akhir tahun anggaran berjalan"],
    jawab: 0,
    bahas: "UU No. 20 Tahun 2001 Pasal 12C: gratifikasi wajib dilaporkan ke KPK paling lambat 30 hari kerja sejak diterima."
  },
  {
    id: "twk-019", kat: "TWK",
    q: "Peristiwa Rengasdengklok, ketika golongan muda membawa Soekarno dan Hatta keluar Jakarta, terjadi pada ...",
    opsi: ["16 Agustus 1945", "15 Agustus 1945", "17 Agustus 1945", "14 Agustus 1945", "18 Agustus 1945"],
    jawab: 0,
    bahas: "Peristiwa Rengasdengklok terjadi 16 Agustus 1945. Golongan muda mendesak proklamasi segera dilakukan tanpa menunggu Jepang."
  },
  {
    id: "twk-020", kat: "TWK",
    q: "Hari Kebangkitan Nasional diperingati setiap 20 Mei untuk mengenang berdirinya ...",
    opsi: ["Budi Utomo pada 1908", "Sarekat Islam pada 1912", "Indische Partij pada 1912", "Perhimpunan Indonesia pada 1925", "Partai Nasional Indonesia pada 1927"],
    jawab: 0,
    bahas: "Budi Utomo berdiri 20 Mei 1908 dan dianggap tonggak awal pergerakan nasional yang terorganisasi."
  },

  // ======================= TIU =======================
  {
    id: "tiu-001", kat: "TIU",
    q: "2, 5, 10, 17, 26, ...",
    opsi: ["37", "35", "36", "38", "39"],
    jawab: 0,
    bahas: "Selisihnya +3, +5, +7, +9, lalu +11. Jadi 26 + 11 = 37."
  },
  {
    id: "tiu-002", kat: "TIU",
    q: "4, 7, 13, 25, 49, ...",
    opsi: ["97", "73", "96", "98", "81"],
    jawab: 0,
    bahas: "Selisihnya +3, +6, +12, +24 (dikali 2 terus), berikutnya +48. Jadi 49 + 48 = 97."
  },
  {
    id: "tiu-003", kat: "TIU",
    q: "A, C, F, J, O, ...",
    opsi: ["U", "T", "S", "V", "W"],
    jawab: 0,
    bahas: "Lompatannya +2, +3, +4, +5, lalu +6. O adalah huruf ke-15, jadi 15 + 6 = 21, yaitu U."
  },
  {
    id: "tiu-004", kat: "TIU",
    q: "100, 95, 85, 70, 50, ...",
    opsi: ["25", "30", "20", "35", "15"],
    jawab: 0,
    bahas: "Pengurangnya -5, -10, -15, -20, lalu -25. Jadi 50 - 25 = 25."
  },
  {
    id: "tiu-005", kat: "TIU",
    q: "2, 10, 4, 20, 8, 40, ...",
    opsi: ["16", "80", "12", "32", "10"],
    jawab: 0,
    bahas: "Ini deret selang-seling. Posisi ganjil: 2, 4, 8, lalu 16 (dikali 2). Posisi genap: 10, 20, 40. Suku berikutnya posisi ganjil, jadi 16."
  },
  {
    id: "tiu-006", kat: "TIU",
    q: "DOKTER : PASIEN = GURU : ...",
    opsi: ["Murid", "Sekolah", "Buku", "Kepala sekolah", "Pelajaran"],
    jawab: 0,
    bahas: "Dokter melayani pasien, guru melayani (mengajar) murid. Hubungannya pelaku dan orang yang dilayani."
  },
  {
    id: "tiu-007", kat: "TIU",
    q: "AIR : HAUS = MAKANAN : ...",
    opsi: ["Lapar", "Kenyang", "Piring", "Nasi", "Dapur"],
    jawab: 0,
    bahas: "Air menghilangkan haus, makanan menghilangkan lapar."
  },
  {
    id: "tiu-008", kat: "TIU",
    q: "Andi lebih tinggi dari Budi. Citra lebih pendek dari Budi. Dedi lebih tinggi dari Andi. Siapa yang paling pendek?",
    opsi: ["Citra", "Budi", "Andi", "Dedi", "Tidak dapat ditentukan"],
    jawab: 0,
    bahas: "Urutannya dari tertinggi: Dedi > Andi > Budi > Citra. Yang paling pendek Citra."
  },
  {
    id: "tiu-009", kat: "TIU",
    q: "Sinonim kata AMBIGU adalah ...",
    opsi: ["Bermakna ganda", "Tidak jelas asal-usulnya", "Bertentangan", "Berlebihan", "Ragu-ragu"],
    jawab: 0,
    bahas: "Ambigu berarti bermakna lebih dari satu (taksa). Hati-hati, \"ragu-ragu\" sering jadi jebakan."
  },
  {
    id: "tiu-010", kat: "TIU",
    q: "Antonim kata KONKRET adalah ...",
    opsi: ["Abstrak", "Nyata", "Pasti", "Jelas", "Padat"],
    jawab: 0,
    bahas: "Konkret berarti nyata, berwujud. Lawannya abstrak (tidak berwujud)."
  },
  {
    id: "tiu-011", kat: "TIU",
    q: "Semua PNS wajib mengikuti apel pagi. Sebagian pegawai kantor X adalah PNS. Kesimpulan yang tepat adalah ...",
    opsi: ["Sebagian pegawai kantor X wajib mengikuti apel pagi", "Semua pegawai kantor X wajib mengikuti apel pagi", "Semua yang mengikuti apel pagi adalah pegawai kantor X", "Sebagian pegawai kantor X tidak mengikuti apel pagi", "Tidak dapat ditarik kesimpulan"],
    jawab: 0,
    bahas: "Yang pasti wajib apel hanyalah pegawai yang PNS, yaitu sebagian pegawai kantor X. Kita tidak tahu apa-apa soal pegawai yang bukan PNS."
  },
  {
    id: "tiu-012", kat: "TIU",
    q: "Jika hujan turun, jalan menjadi basah. Hari ini jalan tidak basah. Kesimpulan yang tepat adalah ...",
    opsi: ["Hari ini tidak hujan", "Hari ini hujan", "Jalan basah karena hal lain", "Besok akan hujan", "Tidak dapat ditarik kesimpulan"],
    jawab: 0,
    bahas: "Pola modus tollens: jika p maka q; bukan q; jadi bukan p. Jalan tidak basah berarti tidak hujan."
  },
  {
    id: "tiu-013", kat: "TIU",
    q: "Semua kucing suka ikan. Tom tidak suka ikan. Kesimpulan yang tepat adalah ...",
    opsi: ["Tom bukan kucing", "Tom adalah kucing", "Sebagian kucing tidak suka ikan", "Tom suka daging", "Tidak dapat ditarik kesimpulan"],
    jawab: 0,
    bahas: "Kalau semua kucing suka ikan, siapa pun yang tidak suka ikan pasti bukan kucing."
  },
  {
    id: "tiu-014", kat: "TIU",
    q: "25% dari 480 ditambah 1/3 dari 150 adalah ...",
    opsi: ["170", "160", "180", "150", "220"],
    jawab: 0,
    bahas: "25% × 480 = 120. 1/3 × 150 = 50. Jumlahnya 120 + 50 = 170."
  },
  {
    id: "tiu-015", kat: "TIU",
    q: "Sebuah baju seharga Rp200.000 didiskon 20%, lalu didiskon lagi 10% dari harga setelah diskon pertama. Harga akhirnya adalah ...",
    opsi: ["Rp144.000", "Rp140.000", "Rp150.000", "Rp160.000", "Rp136.000"],
    jawab: 0,
    bahas: "Rp200.000 × 80% = Rp160.000. Lalu Rp160.000 × 90% = Rp144.000. Diskon bertingkat tidak sama dengan diskon 30%."
  },
  {
    id: "tiu-016", kat: "TIU",
    q: "Sebuah mobil berangkat pukul 07.30 dengan kecepatan rata-rata 60 km/jam untuk menempuh jarak 150 km. Mobil tiba pukul ...",
    opsi: ["10.00", "09.30", "10.30", "09.45", "10.15"],
    jawab: 0,
    bahas: "Waktu = 150 ÷ 60 = 2,5 jam. 07.30 + 2 jam 30 menit = 10.00."
  },
  {
    id: "tiu-017", kat: "TIU",
    q: "A dapat menyelesaikan pekerjaan dalam 6 hari, B dalam 12 hari. Jika bekerja bersama, pekerjaan selesai dalam ...",
    opsi: ["4 hari", "9 hari", "3 hari", "5 hari", "18 hari"],
    jawab: 0,
    bahas: "Per hari A mengerjakan 1/6, B 1/12. Bersama: 1/6 + 1/12 = 3/12 = 1/4. Jadi selesai dalam 4 hari."
  },
  {
    id: "tiu-018", kat: "TIU",
    q: "Perbandingan umur ayah dan anak adalah 7 : 2. Selisih umur mereka 30 tahun. Umur ayah adalah ...",
    opsi: ["42 tahun", "35 tahun", "40 tahun", "45 tahun", "49 tahun"],
    jawab: 0,
    bahas: "Selisih perbandingan 7 - 2 = 5 bagian = 30 tahun, jadi 1 bagian = 6 tahun. Ayah = 7 × 6 = 42 tahun."
  },
  {
    id: "tiu-019", kat: "TIU",
    q: "Rata-rata nilai 5 siswa adalah 70. Setelah satu siswa baru bergabung, rata-ratanya menjadi 72. Nilai siswa baru tersebut adalah ...",
    opsi: ["82", "72", "80", "84", "76"],
    jawab: 0,
    bahas: "Total awal 5 × 70 = 350. Total baru 6 × 72 = 432. Nilai siswa baru 432 - 350 = 82."
  },
  {
    id: "tiu-020", kat: "TIU",
    q: "√144 + 2³ × 3 = ...",
    opsi: ["36", "60", "44", "30", "48"],
    jawab: 0,
    bahas: "√144 = 12. 2³ = 8, lalu 8 × 3 = 24 (kali dulu sebelum tambah). 12 + 24 = 36."
  },

  // ======================= TKP =======================
  // skor: urutan sama dengan opsi (5 = terbaik, 1 = terendah)
  {
    id: "tkp-001", kat: "TKP",
    q: "Seorang warga datang ke loket Anda 5 menit sebelum jam layanan tutup dengan berkas yang belum lengkap. Sikap Anda ...",
    opsi: ["Tetap melayani, menjelaskan berkas yang kurang secara rinci, dan memastikan ia paham apa yang harus dibawa besok", "Menerima berkas yang ada dan meminta ia melengkapi kekurangannya besok", "Memberi daftar persyaratan tertulis lalu memintanya kembali besok", "Meminta ia datang lagi besok karena layanan hampir tutup", "Mengatakan loket sudah tidak menerima berkas"],
    skor: [5, 4, 3, 2, 1],
    bahas: "TKP pelayanan publik menghargai sikap tetap melayani dengan tuntas walau di akhir jam kerja, dan memastikan warga tidak bolak-balik tanpa kejelasan."
  },
  {
    id: "tkp-002", kat: "TKP",
    q: "Atasan memberi tugas mendadak dengan tenggat besok, padahal Anda sedang mengerjakan tugas lain yang juga penting. Sikap Anda ...",
    opsi: ["Menyusun prioritas, mengomunikasikan kondisi ke atasan, lalu mengerjakan keduanya sesuai kesepakatan", "Mengerjakan tugas baru dulu karena dari atasan", "Lembur agar keduanya selesai tanpa memberi tahu siapa pun", "Meminta rekan mengerjakan salah satunya", "Menolak tugas baru karena sedang sibuk"],
    skor: [5, 3, 4, 2, 1],
    bahas: "Nilai tertinggi untuk sikap yang mengelola prioritas dan berkomunikasi terbuka. Lembur diam-diam menunjukkan tanggung jawab, tapi kurang komunikatif."
  },
  {
    id: "tkp-003", kat: "TKP",
    q: "Anda ditempatkan dalam tim yang anggotanya berasal dari berbagai daerah dengan kebiasaan berbeda. Sikap Anda ...",
    opsi: ["Aktif mengenal kebiasaan rekan dan menyesuaikan diri agar kerja tim lancar", "Bersikap ramah kepada semua anggota", "Fokus pada pekerjaan dan tidak mempermasalahkan perbedaan", "Lebih banyak bergaul dengan rekan yang sedaerah", "Meminta pindah ke tim yang lebih cocok"],
    skor: [5, 4, 3, 2, 1],
    bahas: "Aspek sosial budaya: yang tertinggi adalah sikap aktif beradaptasi dan menghargai keberagaman, bukan sekadar menoleransi."
  },
  {
    id: "tkp-004", kat: "TKP",
    q: "Kantor Anda mulai menggunakan aplikasi baru untuk administrasi, dan Anda belum menguasainya. Sikap Anda ...",
    opsi: ["Mempelajari panduannya dan berlatih, lalu bertanya ke rekan jika masih kesulitan", "Ikut pelatihan resmi jika diadakan kantor", "Bertanya ke rekan setiap kali akan memakainya", "Tetap memakai cara lama selama masih diterima", "Meminta rekan yang paham untuk mengerjakan bagian Anda"],
    skor: [5, 4, 3, 2, 1],
    bahas: "Aspek TIK menghargai inisiatif belajar mandiri. Menunggu pelatihan masih baik, tapi kurang proaktif."
  },
  {
    id: "tkp-005", kat: "TKP",
    q: "Anda melihat rekan kerja mengambil alat tulis kantor untuk keperluan pribadi di rumah. Sikap Anda ...",
    opsi: ["Menegurnya secara baik-baik dan mengingatkan bahwa itu milik negara", "Membicarakannya dengan atasan agar ada aturan yang jelas", "Membiarkan karena nilainya kecil", "Ikut mengambil karena semua orang melakukannya", "Menyebarkan cerita itu ke rekan lain"],
    skor: [5, 4, 2, 1, 1],
    bahas: "Integritas: menegur langsung dengan cara santun adalah langkah pertama terbaik. Membiarkan apalagi ikut-ikutan bernilai rendah."
  },
  {
    id: "tkp-006", kat: "TKP",
    q: "Hasil kerja Anda dikritik keras oleh atasan di depan rekan-rekan. Sikap Anda ...",
    opsi: ["Menerima kritik, mencatat poin perbaikan, dan memperbaiki hasil kerja", "Diam lalu memperbaiki pekerjaan", "Menjelaskan alasan di balik hasil kerja tersebut saat itu juga", "Merasa malu dan menghindari atasan beberapa hari", "Membalas bahwa atasan juga pernah salah"],
    skor: [5, 4, 3, 2, 1],
    bahas: "Profesionalisme: kritik diterima sebagai bahan perbaikan. Membela diri di depan umum atau menghindar menunjukkan emosi yang kurang stabil."
  },
  {
    id: "tkp-007", kat: "TKP",
    q: "Di grup WhatsApp kantor, seorang rekan membagikan pesan yang menghasut kebencian terhadap kelompok agama tertentu. Sikap Anda ...",
    opsi: ["Mengingatkannya secara pribadi bahwa pesan itu tidak pantas dan bisa memecah belah", "Mengabaikan pesan tersebut", "Keluar dari grup", "Menanggapi dengan pesan yang membela kelompok tersebut di grup", "Ikut meneruskan pesan karena isinya menarik"],
    skor: [5, 2, 3, 4, 1],
    bahas: "Anti radikalisme: yang tertinggi adalah aktif mencegah penyebaran dengan cara yang tidak memperkeruh suasana. Membela di grup baik niatnya, tapi berisiko memicu debat."
  },
  {
    id: "tkp-008", kat: "TKP",
    q: "Anda diberi target kerja yang menurut Anda terlalu tinggi. Sikap Anda ...",
    opsi: ["Menyusun rencana kerja bertahap dan berusaha maksimal mencapainya", "Mencoba semampunya tanpa rencana khusus", "Meminta atasan menurunkan target", "Mengeluh kepada rekan kerja", "Menganggap target itu tidak realistis dan tidak mengejarnya"],
    skor: [5, 3, 2, 1, 1],
    bahas: "Orientasi pada hasil dan semangat berprestasi: target tinggi dijawab dengan perencanaan dan usaha, bukan negosiasi duluan."
  },
  {
    id: "tkp-009", kat: "TKP",
    q: "Seorang warga marah-marah di kantor karena urusannya tertunda. Sikap Anda ...",
    opsi: ["Mendengarkan dengan tenang, meminta maaf atas ketidaknyamanan, lalu mencarikan solusi", "Menenangkannya dan memintanya menunggu", "Menjelaskan prosedur yang memang memakan waktu", "Memanggil petugas keamanan", "Membalas dengan nada tinggi agar ia diam"],
    skor: [5, 3, 4, 2, 1],
    bahas: "Pelayanan publik: pegawai tetap tenang, berempati, dan fokus mencari solusi untuk warga."
  },
  {
    id: "tkp-010", kat: "TKP",
    q: "Rekan satu tim sering terlambat menyelesaikan bagiannya sehingga pekerjaan tim terhambat. Sikap Anda ...",
    opsi: ["Mengajaknya bicara baik-baik untuk mencari tahu kendalanya dan menawarkan bantuan", "Membantu menyelesaikan bagiannya agar tim tidak terhambat", "Melaporkannya ke atasan", "Membiarkan saja karena itu tanggung jawabnya", "Menyindirnya di depan rekan lain"],
    skor: [5, 4, 3, 2, 1],
    bahas: "Jejaring kerja: cari akar masalah dengan komunikasi langsung dulu. Mengambil alih bagian orang membantu jangka pendek, tapi tidak menyelesaikan masalah."
  },
  {
    id: "tkp-011", kat: "TKP",
    q: "Seorang kenalan menawarkan uang agar berkas pengajuannya diproses lebih dulu. Sikap Anda ...",
    opsi: ["Menolak dengan tegas dan menjelaskan bahwa semua berkas diproses sesuai antrean", "Menolak uangnya tapi tetap membantu memproses lebih dulu karena kenal", "Menolak secara halus tanpa penjelasan", "Menerima tapi mengembalikannya kemudian", "Menerima karena itu tanda terima kasih"],
    skor: [5, 2, 4, 1, 1],
    bahas: "Integritas: tolak suap dan tetap adil ke semua warga. Mendahulukan karena kenal tetap pelanggaran, walau tanpa uang."
  },
  {
    id: "tkp-012", kat: "TKP",
    q: "Anda dipindahtugaskan ke bidang yang sama sekali baru bagi Anda. Sikap Anda ...",
    opsi: ["Menerima dengan antusias dan segera mempelajari tugas-tugas baru", "Menerima dan belajar sambil berjalan", "Menerima walaupun kurang bersemangat", "Meminta waktu untuk berpikir dulu", "Meminta dikembalikan ke bidang lama"],
    skor: [5, 4, 3, 2, 1],
    bahas: "Kemampuan beradaptasi: perubahan dilihat sebagai kesempatan berkembang."
  },
  {
    id: "tkp-013", kat: "TKP",
    q: "Anda menemukan kesalahan data dalam laporan yang sudah dikirim ke atasan. Kesalahan itu dibuat oleh Anda sendiri. Sikap Anda ...",
    opsi: ["Segera memberi tahu atasan, mengakui kesalahan, dan mengirim laporan yang sudah diperbaiki", "Memperbaiki laporan lalu mengirim ulang tanpa penjelasan", "Menunggu apakah atasan menyadari kesalahan itu", "Memperbaikinya di laporan bulan berikutnya", "Menyalahkan sumber data dari bagian lain"],
    skor: [5, 4, 2, 3, 1],
    bahas: "Integritas dan tanggung jawab: jujur mengakui kesalahan dan segera memperbaikinya."
  },
  {
    id: "tkp-014", kat: "TKP",
    q: "Di lingkungan tempat tinggal Anda akan diadakan kerja bakti, tetapi Anda punya rencana pribadi di hari itu. Sikap Anda ...",
    opsi: ["Ikut kerja bakti dan menjadwalkan ulang rencana pribadi", "Ikut sebentar lalu pergi ke acara pribadi", "Menyumbang konsumsi sebagai ganti kehadiran", "Tidak ikut karena sudah punya rencana", "Tidak ikut dan tidak memberi kabar"],
    skor: [5, 4, 3, 2, 1],
    bahas: "Sosial budaya: mengutamakan kepentingan bersama dan berpartisipasi langsung di lingkungan."
  },
  {
    id: "tkp-015", kat: "TKP",
    q: "Anda menerima pesan berisi tautan yang mengaku dari bagian keuangan kantor dan meminta Anda memasukkan kata sandi akun kantor. Sikap Anda ...",
    opsi: ["Tidak mengklik tautan, mengonfirmasi langsung ke bagian keuangan, dan melaporkannya ke bagian IT", "Mengabaikan dan menghapus pesan tersebut", "Bertanya ke rekan apakah mereka juga menerima pesan itu", "Mengklik tautan untuk mengecek isinya tanpa memasukkan kata sandi", "Mengisi kata sandi karena pesannya terlihat resmi"],
    skor: [5, 3, 4, 2, 1],
    bahas: "Aspek TIK: waspada phishing, konfirmasi lewat jalur resmi, dan laporkan supaya rekan lain terlindungi."
  },
  {
    id: "tkp-016", kat: "TKP",
    q: "Ada rapat lintas instansi dan Anda diminta mewakili kantor, padahal Anda belum pernah bertemu peserta lain. Sikap Anda ...",
    opsi: ["Mempersiapkan materi, hadir, dan aktif berkenalan untuk membangun kerja sama", "Hadir dan menyampaikan materi sesuai tugas", "Hadir dan lebih banyak mendengarkan", "Meminta rekan yang lebih senior saja yang hadir", "Tidak hadir karena merasa canggung"],
    skor: [5, 4, 3, 2, 1],
    bahas: "Jejaring kerja: memanfaatkan kesempatan membangun relasi kerja dengan instansi lain."
  },
  {
    id: "tkp-017", kat: "TKP",
    q: "Pekerjaan Anda sudah selesai lebih cepat dari jadwal, sementara jam kerja masih tersisa. Sikap Anda ...",
    opsi: ["Menawarkan bantuan ke rekan atau atasan, atau menyiapkan pekerjaan berikutnya", "Memeriksa ulang hasil kerja agar lebih baik", "Membaca materi yang berkaitan dengan pekerjaan", "Beristirahat karena tugas sudah selesai", "Pulang lebih awal"],
    skor: [5, 4, 3, 2, 1],
    bahas: "Inisiatif dan semangat kerja: memanfaatkan waktu untuk hal produktif yang memberi nilai tambah bagi tim."
  },
  {
    id: "tkp-018", kat: "TKP",
    q: "Anda mengusulkan ide perbaikan layanan, tetapi ditolak dalam rapat. Sikap Anda ...",
    opsi: ["Menerima keputusan, meminta masukan, dan memperbaiki ide untuk diajukan lagi di waktu yang tepat", "Menerima keputusan rapat dengan lapang dada", "Tetap meyakini ide Anda yang terbaik", "Merasa kecewa dan tidak mau mengusulkan ide lagi", "Menjalankan ide itu sendiri tanpa persetujuan"],
    skor: [5, 4, 2, 2, 1],
    bahas: "Kreativitas dan inovasi plus kedewasaan: legowo, tapi tetap mau mengembangkan ide."
  },
  {
    id: "tkp-019", kat: "TKP",
    q: "Seorang warga lansia kesulitan mengisi formulir daring di kantor Anda. Sikap Anda ...",
    opsi: ["Mendampinginya mengisi formulir sambil menjelaskan langkahnya dengan sabar", "Mengisikan formulirnya untuk dia", "Memberinya panduan tertulis cara mengisi", "Memintanya datang lagi bersama keluarga yang lebih paham", "Memintanya mengisi sendiri karena itu prosedurnya"],
    skor: [5, 4, 3, 2, 1],
    bahas: "Pelayanan publik: membantu dengan sabar dan memberdayakan warga, terutama kelompok rentan."
  },
  {
    id: "tkp-020", kat: "TKP",
    q: "Anda merasa lelah karena beban kerja tinggi beberapa minggu terakhir. Sikap Anda ...",
    opsi: ["Mengatur ulang jadwal dan menjaga kesehatan agar tetap bisa bekerja optimal", "Tetap bekerja seperti biasa dan berusaha bertahan", "Membicarakan beban kerja dengan atasan untuk mencari jalan keluar", "Mengambil cuti mendadak", "Mengurangi kualitas kerja supaya tidak terlalu lelah"],
    skor: [5, 3, 4, 2, 1],
    bahas: "Pengendalian diri: mengelola energi dan beban kerja secara bertanggung jawab tanpa mengorbankan kualitas."
  },

];
