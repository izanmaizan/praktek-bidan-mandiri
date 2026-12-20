export const situs = {
  url: 'https://praktek-bidan-mandiri.vercel.app',
  nama: 'PMB — Praktek Mandiri Bidan',
  namaPendek: 'PMB',
  pengembang: 'LunaBlue',
  play: 'https://play.google.com/store/apps/details?id=id.pmb',
  judul: 'PMB — Aplikasi Rekam Medis & Register Kunjungan Bidan Offline | Praktek Mandiri Bidan',
  deskripsi:
    'Aplikasi Android untuk bidan: catat pasien berobat, ibu hamil (ANC), KB suntik, persalinan, dan nifas tanpa internet. Hitung HPHT & taksiran persalinan, pengingat suntik KB, cetak kartu & laporan A4. Untuk Praktek Mandiri Bidan, klinik, bidan desa, puskesmas, dan poli kebidanan.',
};

export const kataKunci = [
  'aplikasi bidan',
  'aplikasi praktek mandiri bidan',
  'aplikasi PMB',
  'aplikasi rekam medis bidan',
  'rekam medis elektronik bidan',
  'RME bidan',
  'aplikasi register kunjungan bidan',
  'buku register bidan digital',
  'aplikasi kohort ibu hamil',
  'aplikasi ANC',
  'aplikasi ibu hamil untuk bidan',
  'kalkulator HPHT',
  'hitung taksiran persalinan',
  'rumus Naegele',
  'usia kehamilan',
  'aplikasi KB suntik',
  'pengingat suntik KB',
  'jadwal suntik KB 1 bulan 3 bulan',
  'aplikasi catatan persalinan',
  'aplikasi nifas',
  'GPAH',
  'aplikasi klinik bidan',
  'aplikasi poli kebidanan',
  'aplikasi bidan puskesmas',
  'aplikasi bidan desa',
  'aplikasi poskesdes',
  'aplikasi pustu',
  'aplikasi rumah sakit kebidanan',
  'aplikasi rekam medis offline',
  'aplikasi rekam medis android',
  'aplikasi pasien berobat',
  'kartu berobat pasien',
  'laporan pemasukan bidan',
  'aplikasi kesehatan ibu dan anak',
  'KIA',
  'aplikasi bidan Malaysia',
];

export const fitur = [
  {
    ikon: 'pasien',
    judul: 'Manajemen Pasien',
    poin: ['Kelola data pasien dengan mudah.', 'Satu pasien satu No MR, riwayatnya terbaca dalam satu linimasa.'],
  },
  {
    ikon: 'hamil',
    judul: 'Pemantauan Kehamilan',
    poin: ['Catat pemeriksaan ANC setiap kunjungan.', 'Usia kehamilan dan taksiran persalinan dihitung otomatis dari HPHT.'],
  },
  {
    ikon: 'kb',
    judul: 'Pengingat Suntik KB',
    poin: ['Tanggal ulang suntik KB dihitung otomatis.', 'Lihat pasien yang terlambat atau mendekati jadwal.'],
  },
  {
    ikon: 'laporan',
    judul: 'Laporan Kunjungan',
    poin: ['Ringkasan kunjungan harian dan bulanan.', 'Pantau pemasukan praktik, cetak laporan A4.'],
  },
];

export const jenisPasien = [
  { judul: 'Pasien berobat umum', isi: 'Keluhan, pemeriksaan, tensi, berat badan, diagnosis, terapi, dan biaya. Terapi bisa disalin dari kunjungan sebelumnya.' },
  { judul: 'Ibu hamil (ANC)', isi: 'HPHT, usia kehamilan, taksiran persalinan, GPAH, berat dan tensi dibandingkan dengan pemeriksaan sebelumnya.' },
  { judul: 'Akseptor KB', isi: 'Jenis KB, tanggal suntik, dan tanggal kembali yang mengikuti panjang bulan. Pengingat muncul saat jatuh tempo.' },
  { judul: 'Persalinan', isi: 'Catatan persalinan tersambung dengan episode kehamilan, sehingga riwayat ibu tetap utuh.' },
  { judul: 'Nifas', isi: 'Kunjungan nifas tercatat pada pasien yang sama, berurutan setelah persalinan.' },
];

export const tempat = [
  { judul: 'Praktek Mandiri Bidan (PMB)', isi: 'Pengganti buku register kunjungan harian, kartu berobat, dan buku kas praktik.' },
  { judul: 'Klinik pratama & klinik bidan', isi: 'Pencatatan pasien KIA dan KB yang rapi, bisa dibuka dari laptop lewat WiFi yang sama.' },
  { judul: 'Bidan desa, poskesdes & pustu', isi: 'Bekerja penuh tanpa sinyal internet, cocok untuk wilayah dengan jaringan terbatas.' },
  { judul: 'Bidan puskesmas & poli kebidanan rumah sakit', isi: 'Sebagai catatan pribadi bidan atau untuk praktik sore di luar jam dinas. Tidak menggantikan SIMRS atau SIMPUS fasilitas.' },
];

export const keunggulan = [
  { judul: 'Tanpa internet', isi: 'Semua data tersimpan di HP. Tidak ada server dan tidak perlu akun.' },
  { judul: 'Data terenkripsi', isi: 'Basis data dienkripsi di perangkat. Cadangan bisa diberi kata sandi.' },
  { judul: 'Cetak A4', isi: 'Kartu berobat, riwayat pasien, register harian, dan laporan pemasukan dengan kop klinik.' },
  { judul: 'Mode laptop', isi: 'Buka dan catat dari peramban laptop lewat WiFi atau hotspot HP, tanpa memasang apa pun.' },
  { judul: 'Bayar sekali', isi: 'Gratis diunduh, coba hingga 10 pasien. Buka penuh dengan sekali bayar, bukan langganan.' },
  { judul: 'Tanpa iklan', isi: 'Tidak ada iklan dan tidak ada pelacakan.' },
];

export const faq = [
  {
    t: 'Apa itu aplikasi PMB — Praktek Mandiri Bidan?',
    j: 'PMB adalah aplikasi Android buatan LunaBlue untuk bidan. Aplikasi ini menggantikan buku register kunjungan: mencatat pasien berobat umum, ibu hamil (ANC), akseptor KB, persalinan, dan nifas dalam satu rekam medis per pasien, tanpa perlu internet.',
  },
  {
    t: 'Apakah PMB bisa dipakai sebagai rekam medis elektronik (RME) bidan?',
    j: 'PMB menyimpan rekam medis pasien secara digital di HP bidan: identitas, No MR, riwayat kunjungan, pemeriksaan, diagnosis, dan terapi. PMB belum terintegrasi dengan SatuSehat, sehingga bila fasilitas Anda wajib mengirim data ke SatuSehat, PMB berfungsi sebagai catatan praktik, bukan sebagai sistem pelaporan resmi.',
  },
  {
    t: 'Apakah PMB terhubung dengan SatuSehat Kemenkes?',
    j: 'Belum. PMB bekerja sepenuhnya di perangkat dan tidak mengirim data ke server mana pun, termasuk SatuSehat.',
  },
  {
    t: 'Apakah bidan puskesmas atau poli kebidanan rumah sakit bisa memakai PMB?',
    j: 'Bisa, sebagai catatan pribadi bidan atau untuk praktik sore di luar jam dinas. PMB dirancang untuk praktik mandiri dan tidak menggantikan SIMPUS, SIMRS, atau sistem informasi resmi puskesmas dan rumah sakit.',
  },
  {
    t: 'Apakah cocok untuk bidan desa, poskesdes, polindes, atau pustu?',
    j: 'Cocok. PMB tidak membutuhkan internet sama sekali, sehingga tetap bisa dipakai di daerah dengan sinyal lemah atau tanpa sinyal.',
  },
  {
    t: 'Bagaimana cara menghitung taksiran persalinan (TP) dari HPHT di PMB?',
    j: 'Masukkan HPHT (hari pertama haid terakhir) saat membuka episode kehamilan. PMB menghitung taksiran persalinan dengan rumus Naegele dan menampilkan usia kehamilan berjalan setiap kali pasien diperiksa.',
  },
  {
    t: 'Apakah PMB bisa mengingatkan jadwal suntik KB 1 bulan dan 3 bulan?',
    j: 'Bisa. Setelah suntik KB dicatat, PMB menghitung tanggal kembali dengan mengikuti panjang bulan sebenarnya. Pasien yang jatuh tempo atau terlambat tampil di layar Pengingat dan Beranda.',
  },
  {
    t: 'Apakah PMB mencatat GPAH (gravida, para, abortus, hidup)?',
    j: 'Ya. GPAH dihitung dan diperbarui otomatis dari riwayat kehamilan dan persalinan pasien.',
  },
  {
    t: 'Apakah data pasien tetap ada kalau tidak ada internet?',
    j: 'Ya. Semua data tersimpan di HP bidan. Internet hanya dipakai untuk fitur opsional anamnesa suara dan untuk pembayaran lewat Google Play.',
  },
  {
    t: 'Seberapa aman data pasien di PMB?',
    j: 'Basis data PMB dienkripsi di perangkat dengan kunci yang disimpan di Android Keystore, dan cadangan dapat diberi kata sandi. Aplikasi tidak memiliki PIN sendiri, jadi aktifkan kunci layar HP untuk menjaga akses ke data pasien.',
  },
  {
    t: 'Bagaimana kalau HP rusak atau ganti HP?',
    j: 'Buat cadangan dari menu Pengaturan, lalu pulihkan cadangan itu di HP baru. Cadangan otomatis juga bisa diaktifkan.',
  },
  {
    t: 'Apa saja yang bisa dicetak dari PMB?',
    j: 'Kartu berobat pasien, riwayat pasien, register harian, dan laporan pemasukan, lengkap dengan kop klinik dalam ukuran A4.',
  },
  {
    t: 'Bisakah PMB dibuka dari laptop?',
    j: 'Bisa lewat Mode Server. HP menjadi server lokal, lalu laptop di WiFi atau hotspot yang sama membuka PMB dari peramban tanpa memasang apa pun. Data tetap tersimpan di HP.',
  },
  {
    t: 'Berapa harga aplikasi PMB?',
    j: 'PMB gratis diunduh dan bisa dicoba hingga 10 pasien. Untuk membuka tanpa batas cukup sekali bayar Rp 79.000 lewat Google Play, bukan langganan bulanan.',
  },
  {
    t: 'Apakah PMB tersedia di iPhone?',
    j: 'Belum. PMB tersedia untuk HP Android 7.0 ke atas melalui Google Play.',
  },
  {
    t: 'Apakah PMB tersedia di Malaysia?',
    j: 'Ya. PMB tersedia di Google Play Indonesia dan Malaysia. Tampilan aplikasi menggunakan Bahasa Indonesia.',
  },
  {
    t: 'Apa bedanya PMB dengan buku register kunjungan biasa?',
    j: 'Di buku register, riwayat satu pasien tersebar di banyak halaman. Di PMB setiap pasien punya satu No MR seumur hidup dan semua kunjungannya tersusun dalam satu linimasa, ditambah perhitungan HPHT, jadwal KB, dan laporan yang otomatis.',
  },
  {
    t: 'Apa yang dimaksud Praktek Mandiri Bidan?',
    j: 'Praktek Mandiri Bidan (PMB) adalah tempat bidan memberikan pelayanan kebidanan secara mandiri, seperti pemeriksaan kehamilan, KB, persalinan normal, nifas, serta kesehatan ibu dan anak. Aplikasi PMB dibuat untuk membantu pencatatan di tempat praktik seperti ini.',
  },
];
