/**
 * Seed data demo Berita KodeLokal.
 * Jalankan: npx tsx scripts/seed.ts
 * Butuh DATABASE_URL di .env.local (tidak di-commit).
 */
import { Pool } from "pg";

process.loadEnvFile(".env.local");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const categories = [
  {
    slug: "teknologi",
    name: "Teknologi",
    kicker: "Kanal teknologi",
    description:
      "Cara warga memakai alat baru: sensor, jaringan, dan perkakas sehari-hari.",
    accent: "#3592d4",
    sort: 1,
  },
  {
    slug: "ekonomi",
    name: "Ekonomi",
    kicker: "Kanal ekonomi",
    description:
      "Pasar, koperasi, dan usaha kecil yang mengubah cara berdagang.",
    accent: "#1d6fa8",
    sort: 2,
  },
  {
    slug: "pendidikan",
    name: "Pendidikan",
    kicker: "Kanal pendidikan",
    description:
      "Sekolah, perpustakaan, dan cara belajar yang tumbuh dari lingkungan.",
    accent: "#ea6c1f",
    sort: 3,
  },
  {
    slug: "budaya",
    name: "Budaya",
    kicker: "Kanal budaya",
    description: "Kerajinan, arsip, dan ingatan warga tentang kotanya.",
    accent: "#c95511",
    sort: 4,
  },
  {
    slug: "kota",
    name: "Kota",
    kicker: "Kanal kota",
    description:
      "Trotoar, lampu jalan, dan keputusan kecil yang membentuk kota.",
    accent: "#143a59",
    sort: 5,
  },
  {
    slug: "gaya-hidup",
    name: "Gaya Hidup",
    kicker: "Kanal gaya hidup",
    description: "Kebun atap, sepeda, dan pilihan tenang di tengah kota.",
    accent: "#f5a623",
    sort: 6,
  },
];

const authors = [
  {
    slug: "nara-wijaya",
    name: "Nara Wijaya",
    role: "Redaktur pelaksana",
    bio: "Mengurus desk kota dan ekonomi. Menulis soal layanan publik dan perubahan kecil yang berdampak panjang.",
    initial: "NW",
  },
  {
    slug: "beni-kusuma",
    name: "Beni Kusuma",
    role: "Reporter teknologi",
    bio: "Meliput cara warga memakai teknologi sehari-hari, dari warung sampai ruang kelas.",
    initial: "BK",
  },
  {
    slug: "sari-prameswari",
    name: "Sari Prameswari",
    role: "Reporter pendidikan",
    bio: "Menulis soal sekolah, perpustakaan, dan cara guru mengajar di kelas.",
    initial: "SP",
  },
  {
    slug: "rangga-dwi-putra",
    name: "Rangga Dwi Putra",
    role: "Fotografer dan penulis",
    bio: "Memotret kota dan menulis catatan di balik gambar yang ia ambil.",
    initial: "RP",
  },
  {
    slug: "maya-lestari",
    name: "Maya Lestari",
    role: "Reporter budaya",
    bio: "Merekam kerajinan, arsip, dan cerita warga yang jarang masuk berita.",
    initial: "ML",
  },
  {
    slug: "oki-ramadhan",
    name: "Oki Ramadhan",
    role: "Reporter gaya hidup",
    bio: "Menulis soal kebun kota, sepeda, dan kebiasaan kecil warga.",
    initial: "OR",
  },
];

type Seed = {
  title: string;
  dek: string;
  body: string;
  category: string;
  author: string;
  tags: string[];
  hoursAgo: number;
  tone: number;
  pick?: boolean;
};

const articles: Seed[] = [
  {
    title: "Pelajar Sukamaju merakit sensor air dari komponen bekas",
    dek: "Tim ekstrakurikuler sains di SMP Sukamaju memakai modul murah dan kotak bekas untuk memantau kekeruhan air sungai di belakang sekolah.",
    body: `Setiap Jumat sore, enam pelajar SMP Sukamaju membawa dua kotak plastik ke tepi sungai di belakang sekolah. Satu kotak berisi baterai dan papan rangkaian, satu lagi berisi sensor yang dipasang di ujung pipa paralon pendek. Mereka mencatat angka, memotret layar, lalu pulang sebelum hujan.

Alat itu bukan produk pabrik. Papan rangkaiannya dibeli dari toko komponen di pusat kota, sensor kekeruhannya bekas dari proyek kakak kelas tiga tahun lalu, dan kotaknya bekas wadah kue. Total biaya satu unit, menurut catatan guru pembimbing, masih di bawah harga satu buku pelajaran cetak.

"Kami tidak mengejar alat yang mahal. Yang penting anak-anak paham apa yang mereka ukur dan kenapa angkanya berubah," kata guru pembimbing ekstrakurikuler sains, yang di demo ini memakai nama Bu Retno.

## Dari rasa penasaran ke catatan harian

Awalnya tim hanya ingin tahu kenapa air sungai kadang keruh padahal dua hari sebelumnya hujan. Mereka mencatat angka setiap pekan selama satu semester, lalu membandingkannya dengan catatan curah hujan dari pos kesehatan kelurahan.

Pola yang muncul sederhana: kekeruhan naik satu sampai dua hari setelah hujan deras, terutama kalau hujan turun di bagian hulu. Tim tidak menarik kesimpulan lebih jauh. Mereka hanya menulis bahwa pola itu perlu dicek dengan data yang lebih panjang.

> "Kami belajar bahwa data yang rapi lebih berguna daripada alat yang canggih tapi jarang dipakai," kata ketua tim, pelajar kelas sembilan yang di demo ini memakai nama Dika.

## Rencana berbagi data

Sekolah berencana menempelkan ringkasan angka bulanan di papan pengumuman dan mengirim salinannya ke kelurahan. Isinya sederhana: tanggal pengukuran, angka kekeruhan, dan catatan cuaca. Tidak ada aplikasi baru, tidak ada langganan.

Guru lain menyebut rencana itu sebagai cara paling murah untuk membuat kerja ekstrakurikuler terasa berguna. Kalau alat rusak, tim memperbaikinya sendiri. Kalau sensor tidak akurat, mereka membandingkannya dengan alat ukur manual dari laboratorium sekolah.

Untuk sementara, kotak itu tetap disimpan di lemari laboratorium. Baterainya dilepas setiap habis dipakai, dan kabelnya digulung rapi supaya tidak putus.`,
    category: "teknologi",
    author: "beni-kusuma",
    tags: ["sensor", "sekolah", "sungai"],
    hoursAgo: 1,
    tone: 0,
    pick: true,
  },
  {
    title: "Kabel optik menyentuh tiga kelurahan, warga menguji sendiri kecepatan internet",
    dek: "Pemasangan jaringan baru selesai pekan ini. Warga memakai aplikasi uji kecepatan untuk memastikan angka yang dijanjikan benar-benar sampai ke rumah.",
    body: `Tiga kelurahan di sisi utara kini punya jalur kabel optik baru. Pekerjaan penggalian yang berlangsung hampir dua bulan sudah ditutup, dan lubang bekas galian di beberapa titik sudah diaspal kembali.

Di Kelurahan Sukamaju, warga membuat grup pesan kecil untuk membagi hasil uji kecepatan. Angkanya berbeda-beda, tergantung jarak rumah ke titik distribusi dan jenis perangkat yang dipakai.

## Angka di layar dan angka di rumah

Seorang teknisi yang mengerjakan jaringan menjelaskan bahwa kecepatan yang tertulis di brosur biasanya diukur di titik terdekat dengan sumber. Di rumah, kecepatan bisa turun karena kabel dalam dinding, jarak, atau perangkat lama.

"Kalau selisihnya jauh, biasanya masalahnya di kabel rumah atau di router yang sudah tua, bukan di jalur utama," katanya, yang di demo ini memakai nama Pak Wendi.

Beberapa warga memilih mengganti kabel dalam rumah dengan kabel baru. Biayanya ditanggung sendiri, dan hasilnya cukup terasa di dua rumah yang diuji pekan ini.

## Yang belum selesai

Belum semua gang mendapat sambungan. Di dua titik, tiang masih menunggu izin pemasangan karena berdekatan dengan kabel listrik. Warga diminta tidak memasang sendiri.

Kelurahan mencatat keluhan lewat buku agenda di kantor, bukan lewat aplikasi. Cara itu dipilih karena tidak semua warga punya ponsel dengan paket data.`,
    category: "teknologi",
    author: "beni-kusuma",
    tags: ["internet", "infrastruktur", "warga"],
    hoursAgo: 3,
    tone: 1,
  },
  {
    title: "Warung di Pasar Lama mulai mencatat utang pelanggan di aplikasi sederhana",
    dek: "Buku tulis tebal diganti papan digital yang bisa dibuka dari ponsel. Pemilik warung bilang utang pelanggan jadi lebih mudah ditagih tanpa canggung.",
    body: `Di Warung Bu Tini, Pasar Lama, buku utang setebal tiga jari masih disimpan di bawah meja. Isinya catatan pelanggan yang mengambil barang tanpa bayar tunai. Sejak dua bulan terakhir, catatan yang sama juga masuk ke aplikasi sederhana di ponsel.

Aplikasi itu dibuat oleh keponakannya yang bekerja di sebuah perusahaan perangkat lunak. Tampilannya hanya berisi nama, tanggal, jumlah, dan tombol lunas. Tidak ada laporan bulanan, tidak ada grafik.

## Kenapa pindah

Alasan utamanya bukan gaya-gayaan. Buku tulis sering basah kalau pasar bocor, dan tulisan tangan susah dibaca kalau sudah bertumpuk. Dengan aplikasi, Bu Tini bisa membuka daftar sambil melayani pembeli.

"Kalau pelanggan bilang sudah bayar, saya cek di ponsel. Kalau ternyata belum, saya tunjukkan tanggalnya. Jadi tidak perlu berdebat," katanya.

## Tetap ada buku cadangan

Bu Tini tetap mencatat di buku untuk pelanggan yang datang saat ponsel sedang di rumah. Ia juga tidak memakai fitur pengingat otomatis karena tidak mau pelanggan merasa dikejar.

Pedagang lain di blok yang sama mulai menanyakan cara membuatnya. Keponakan Bu Tini berencana mengajari empat pedagang secara bergiliran, satu orang per pekan, supaya tidak ramai.`,
    category: "teknologi",
    author: "nara-wijaya",
    tags: ["warung", "pasar", "usaha kecil"],
    hoursAgo: 5,
    tone: 2,
    pick: true,
  },
  {
    title: "Pasar malam tambahan, pedagang sayur ikut buka sampai pukul sembilan",
    dek: "Sejak awal bulan, Pasar Lama menambah jam buka malam dua kali sepekan. Pedagang sayur dan makanan matang paling cepat merasakan dampaknya.",
    body: `Lampu di Pasar Lama biasanya mati sebelum pukul enam. Sekarang, dua kali sepekan, lampu di blok sayur dan blok makanan menyala sampai pukul sembilan malam.

Penambahan jam buka diusulkan paguyuban pedagang setelah melihat banyak pekerja pulang lewat pasar. Mereka berangkat pagi sebelum pasar buka dan pulang setelah pasar tutup.

## Siapa yang ikut

Dari 40 kios di blok sayur, 26 ikut membuka di malam pertama. Angka itu naik jadi 31 pada pekan kedua. Sisanya memilih menutup karena sudah kehabisan stok sejak sore.

Pedagang makanan matang justru lebih siap. Beberapa dari mereka biasa berjualan keliling setelah magrib, dan sekarang hanya memindahkan gerobak ke dalam pasar.

"Kalau malam, pembelinya bukan ibu-ibu belanja mingguan. Lebih banyak yang beli satu dua ikat sayur untuk masak besok pagi," kata seorang pedagang sayur yang di demo ini memakai nama Pak Harun.

## Biaya listrik dan kebersihan

Pengelola pasar menambah petugas kebersihan untuk shift malam dan menaikkan iuran listrik blok yang ikut buka. Iurannya dibagi per kios, bukan per pedagang, dan disepakati lewat paguyuban.

Belum ada keputusan apakah jadwal ini jadi permanen. Paguyuban akan mengevaluasi setelah satu bulan, dengan catatan sederhana: berapa kios yang buka, berapa sampah yang dihasilkan, dan apakah ada keluhan dari warga sekitar soal suara.`,
    category: "ekonomi",
    author: "nara-wijaya",
    tags: ["pasar", "pedagang", "ekonomi lokal"],
    hoursAgo: 7,
    tone: 3,
  },
  {
    title: "Koperasi simpan pinjam kecil pindah pembukuan ke papan digital",
    dek: "Anggota koperasi di Kelurahan Gedangan kini bisa melihat saldo simpanan lewat papan pengumuman digital. Pencatatannya tetap dilakukan pengurus, bukan otomatis.",
    body: `Koperasi simpan pinjam Kelurahan Gedangan punya 68 anggota dan satu lemari arsip berisi buku besar. Setiap akhir bulan, dua pengurus menghabiskan satu hari penuh menyalin angka ke rekap.

Sejak bulan lalu, rekap itu dikerjakan di lembar kerja digital, lalu hasilnya ditempel di papan pengumuman balai warga dalam bentuk cetakan. Anggota juga bisa meminta salinan lewat pesan.

## Bukan aplikasi koperasi

Pengurus sengaja tidak membeli aplikasi koperasi berlangganan. Fiturnya terlalu banyak, dan biaya bulanannya lebih besar dari pendapatan bunga koperasi.

"Yang kami butuhkan cuma empat kolom: nama, simpanan, pinjaman, dan tanggal jatuh tempo," kata bendahara koperasi, yang di demo ini memakai nama Bu Yati.

Lembar kerja itu dijaga dengan kata sandi dan hanya dibuka di satu komputer balai warga. Salinan cetak disimpan di lemari, sama seperti sebelumnya.

## Anggota minta rincian pinjaman

Beberapa anggota meminta rincian perhitungan bunga ditampilkan lebih jelas, bukan hanya total pinjaman. Pengurus berjanji menambah satu kolom keterangan pada rekap berikutnya.

Koperasi juga menetapkan aturan baru: setiap perubahan angka harus disaksikan dua pengurus dan dicatat tanggalnya. Aturan ini dibuat setelah satu selisih kecil ditemukan pada rekap bulan lalu.`,
    category: "ekonomi",
    author: "nara-wijaya",
    tags: ["koperasi", "pembukuan", "warga"],
    hoursAgo: 10,
    tone: 0,
  },
  {
    title: "Gudang bersama di pinggir kota memangkas waktu kirim antar kecamatan",
    dek: "Enam toko kecil menyewa satu gudang dan satu kendaraan bersama. Barang yang dulu dikirim sendiri-sendiri kini berangkat dalam satu perjalanan.",
    body: `Di pinggir kota, sebuah gudang berukuran sedang dipakai bersama oleh enam toko: dua toko bangunan, satu toko alat tulis, satu toko pupuk, dan dua penjual peralatan rumah tangga.

Sebelumnya, setiap toko menyewa kendaraan sendiri saat ada pesanan besar. Sekarang, mereka menyatukan jadwal kirim dua kali sepekan.

## Cara bagi biaya

Sewa gudang dan upah dua pekerja dibagi berdasarkan jumlah kiriman tiap toko, bukan dibagi rata. Perhitungannya dibuat sederhana: satu lembar catatan per perjalanan, ditandatangani pemilik toko yang ikut.

"Kalau dibagi rata, toko yang kirimannya sedikit akan merasa dirugikan. Jadi kami hitung per perjalanan," kata salah satu pemilik toko, yang di demo ini memakai nama Pak Alek.

## Yang perlu diperbaiki

Barang campuran membuat proses bongkar muat lebih lama. Pekerja gudang memakai kode warna pada label untuk memisahkan milik tiap toko. Dua kesalahan pengiriman terjadi di bulan pertama, keduanya sudah diselesaikan dengan tukar barang.

Keenam toko sepakat mencoba pola ini selama enam bulan. Setelah itu mereka akan memutuskan apakah sewa gudang dilanjutkan atau kembali ke cara lama.`,
    category: "ekonomi",
    author: "rangga-dwi-putra",
    tags: ["logistik", "usaha kecil", "gudang"],
    hoursAgo: 13,
    tone: 1,
  },
  {
    title: "Perpustakaan keliling kembali beroperasi dengan jadwal baru per kelurahan",
    dek: "Setelah setahun berhenti, mobil perpustakaan keliling kembali datang. Jadwalnya kini dibagi per kelurahan dan ditempel di balai warga.",
    body: `Mobil perpustakaan keliling berwarna biru muda terparkir lagi di halaman balai warga Kelurahan Sukamaju, Selasa pagi. Raknya berisi buku cerita anak, buku pelajaran, dan beberapa novel dewasa.

Layanan ini berhenti lebih dari setahun karena kendaraannya rusak dan anggaran perbaikan tertunda. Sekarang mobil itu sudah diperbaiki, dan jadwal kunjungan disusun ulang.

## Jadwal dibagi per kelurahan

Setiap kelurahan mendapat satu hari kunjungan per dua pekan. Jadwal ditempel di balai warga dan papan pengumuman sekolah. Petugas juga mengirim pesan ke grup dasawisma.

Peminjaman dicatat di kartu kertas. Anggota tidak perlu membayar, tetapi harus mengembalikan buku pada kunjungan berikutnya. Buku yang terlambat tidak dikenai denda, hanya dicatat.

"Kalau pakai denda, anak-anak jadi takut meminjam. Kami pilih menagih dengan cara mengingatkan," kata petugas perpustakaan keliling, yang di demo ini memakai nama Pak Soleh.

## Koleksi dan usulan warga

Koleksi saat ini sekitar 700 judul. Warga meminta tambahan buku pelajaran untuk sekolah menengah dan buku resep masakan sederhana.

Petugas mencatat usulan itu di buku tamu. Pengadaan buku dilakukan dua kali setahun, dan usulan warga diprioritaskan kalau anggarannya tersedia.`,
    category: "pendidikan",
    author: "sari-prameswari",
    tags: ["perpustakaan", "buku", "layanan publik"],
    hoursAgo: 16,
    tone: 2,
  },
  {
    title: "Guru bahasa Indonesia menyusun modul ajar dari cerita lisan kampung",
    dek: "Tiga guru mengumpulkan cerita warga tentang asal nama jalan dan kampung, lalu mengubahnya jadi bahan pelajaran menulis.",
    body: `Di sebuah sekolah menengah di sisi barat kota, tiga guru bahasa Indonesia menghabiskan libur semester untuk mewawancarai warga. Pertanyaannya sederhana: dari mana nama kampung ini berasal.

Jawaban yang terkumpul berbeda-beda. Satu warga menyebut nama pohon yang dulu banyak tumbuh. Warga lain menyebut nama seorang pedagang. Tidak ada dokumen tertulis yang bisa memastikan.

## Cerita sebagai bahan ajar

Alih-alih memilih satu versi, guru memakai semua versi sebagai bahan latihan menulis. Murid diminta membandingkan dua cerita, mencatat persamaan, lalu menulis paragraf yang menjelaskan mengapa versi bisa berbeda.

"Murid jadi paham bahwa sumber itu punya sudut pandang. Itu jauh lebih hidup daripada membaca contoh teks dari buku paket," kata salah satu guru, yang di demo ini memakai nama Bu Ratna.

## Batas yang dijaga

Guru tidak memakai cerita yang menyangkut sengketa tanah atau nama keluarga tertentu. Semua narasumber diminta izin sebelum ceritanya dipakai, dan nama bisa diganti kalau diminta.

Modul ini baru dipakai di tiga kelas. Setelah satu semester, guru akan menilai apakah cara ini membantu kemampuan menulis murid, bukan hanya membuat kelas lebih ramai.`,
    category: "pendidikan",
    author: "sari-prameswari",
    tags: ["sekolah", "bahasa", "kurikulum"],
    hoursAgo: 20,
    tone: 3,
  },
  {
    title: "Perajin batik tulis Kampung Gedangan membuka kelas akhir pekan",
    dek: "Kelas kecil berisi enam orang dibuka setiap Sabtu. Peserta belajar mencanting di kain perca sebelum diberi kain utuh.",
    body: `Di rumah berhalaman sempit di Kampung Gedangan, empat perajin batik tulis menyiapkan meja panjang. Lilin dipanaskan di atas kompor kecil, dan kain perca disusun berdasarkan warna.

Kelas akhir pekan ini dimulai tiga bulan lalu. Pesertanya beragam: dua mahasiswa, satu guru, satu karyawan toko, dan dua ibu rumah tangga dari kampung sebelah.

## Mulai dari kain perca

Peserta tidak langsung mencanting di kain utuh. Mereka berlatih di kain perca berukuran sejengkal, dengan pola garis lurus dan lengkung.

"Kalau langsung di kain bagus, orang takut salah. Di perca, mereka berani," kata salah satu perajin, yang di demo ini memakai nama Bu Sri.

## Harga dan waktu

Satu sesi berlangsung tiga jam dan dibatasi enam peserta supaya perajin bisa mendampingi satu per satu. Biaya sesi sudah termasuk kain, lilin, dan alat yang dipinjamkan.

Hasil karya peserta boleh dibawa pulang. Kalau ada yang ingin melanjutkan ke kain utuh, perajin menawarkan kain dan pendampingan terpisah.

Kelas ini juga menjadi cara kampung memperkenalkan batik tulis ke orang luar tanpa harus lewat pameran besar. Dua peserta mengaku baru tahu bahwa prosesnya butuh berjam-jam untuk satu helai kain.`,
    category: "budaya",
    author: "maya-lestari",
    tags: ["batik", "kerajinan", "kelas"],
    hoursAgo: 26,
    tone: 0,
    pick: true,
  },
  {
    title: "Komunitas arsip mendigitalkan foto kota era 1970-an",
    dek: "Ratusan foto dari album keluarga dipindai dan diberi keterangan. Warga diajak menambahkan nama jalan atau bangunan yang sudah hilang.",
    body: `Di ruang serba guna balai warga, dua pemindai foto dan tiga laptop disusun di atas meja. Warga datang membawa album, kardus, dan amplop berisi foto lama.

Komunitas arsip kota memulai program ini awal tahun. Targetnya bukan mengumpulkan semua foto, melainkan menyelamatkan yang masih tersimpan di rumah dan belum pernah dipindai.

## Keterangan dari warga

Setiap foto dipindai dengan resolusi tinggi, lalu diberi keterangan: perkiraan tahun, lokasi, dan nama orang kalau diketahui. Keterangan dikumpulkan dari pemilik foto dan warga lain yang mengenali tempatnya.

"Foto pasar lama itu sempat tidak dikenali. Ada yang bilang Pasar Baru, ada yang bilang Pasar Lama. Setelah dibandingkan dengan peta lama, baru ketahuan," kata koordinator komunitas, yang di demo ini memakai nama Mas Dedi.

## Hak pakai

Pemilik foto menandatangani surat izin penggunaan. Mereka bisa memilih izin penuh, izin untuk arsip saja, atau hanya salinan digital tanpa publikasi.

Sampai sekarang, arsip digital berisi ratusan berkas. Komunitas belum membuka situs khusus karena masih membereskan keterangan dan izin. Untuk sementara, arsip bisa dilihat di balai warga pada hari Sabtu.`,
    category: "budaya",
    author: "maya-lestari",
    tags: ["arsip", "foto", "sejarah kota"],
    hoursAgo: 30,
    tone: 1,
  },
  {
    title: "Trotoar Jalan Merpati dilebarkan, jalur sepeda dipisah dari pejalan kaki",
    dek: "Pekerjaan berlangsung tiga pekan dan sempat menutup satu lajur. Warga menilai trotoar lebih nyaman, tetapi berhenti ojek masih memakai badan jalan.",
    body: `Trotoar di Jalan Merpati sekarang lebih lebar sekitar satu meter. Bagian yang dulu dipakai untuk pot dan papan reklame sudah dibongkar, lalu diganti paving abu-abu.

Di sisi utara, jalur sepeda dipisahkan dengan garis kuning dan pembatas rendah. Pejalan kaki memakai sisi selatan.

## Yang berubah

Sebelumnya, trotoar di depan deretan toko hanya cukup untuk satu orang. Kalau ada dua orang berpapasan, salah satunya harus turun ke jalan. Sekarang dua orang dewasa bisa berjalan berdampingan.

Kursi tunggu angkutan kota yang dulu menempel di pagar toko dipindahkan ke ceruk khusus. Pemindahan itu dilakukan setelah pemilik toko mengeluh pintunya terhalang.

## Keluhan yang tersisa

Beberapa pengemudi ojek tetap berhenti di badan jalan karena tidak ada tempat khusus. Petugas kelurahan mengatakan akan menambah rambu larangan berhenti, tetapi belum ada jadwal pemasangan.

Warga juga meminta penerangan tambahan di ujung trotoar yang dekat persimpangan. Bagian itu masih gelap setelah pukul tujuh malam.

Pekerjaan berikutnya adalah memperbaiki saluran air di sisi selatan, yang sering tersumbat daun saat hujan.`,
    category: "kota",
    author: "rangga-dwi-putra",
    tags: ["trotoar", "jalan", "pejalan kaki"],
    hoursAgo: 36,
    tone: 2,
  },
  {
    title: "Lampu gang dipasang bertahap, warga menyusun jadwal jaga",
    dek: "Sepuluh titik di tiga gang mendapat lampu baru. Warga mengumpulkan iuran untuk listrik dan bergiliran memeriksa lampu yang mati.",
    body: `Gang di RW 04 dulu gelap setelah pukul enam sore. Sekarang, sepuluh lampu dipasang di titik pertemuan gang dan di depan rumah warga yang dindingnya sering jadi tempat berhenti.

Lampu dipasang bertahap selama dua pekan. Titik pertama dipilih di dekat saluran air, karena bagian itu paling sering tersandung.

## Iuran dan jadwal

Warga sepakat mengumpulkan iuran bulanan untuk listrik. Besarnya ditentukan per rumah dan ditagih oleh ketua RT. Catatan pemasukan dan pengeluaran ditempel di papan pengumuman gang.

Selain itu, ada jadwal jaga sederhana. Setiap malam, satu rumah bertugas memeriksa apakah lampu menyala dan mematikan sakelar pagar kalau sudah pagi.

"Kalau tidak ada yang merasa memiliki, lampu mati seminggu baru ada yang lapor," kata ketua RW, yang di demo ini memakai nama Pak Bahri.

## Bagian yang belum terpasang

Tiga titik belum mendapat lampu karena tiangnya berdekatan dengan kabel listrik. Pemasangan menunggu petugas dari perusahaan listrik.

Warga juga meminta lampu di mulut gang yang mengarah ke jalan besar. Titik itu dianggap paling penting karena sering dipakai kendaraan yang menikung cepat.`,
    category: "kota",
    author: "nara-wijaya",
    tags: ["lampu jalan", "keamanan", "warga"],
    hoursAgo: 42,
    tone: 3,
  },
  {
    title: "Kebun atap balai warga mulai panen, hasilnya masuk dapur umum",
    dek: "Dua belas bedeng di atap balai warga ditanami cabai, kangkung, dan tomat. Panen pertama dibagi ke dapur umum dan posyandu.",
    body: `Atap balai warga Kelurahan Gedangan sekarang berisi dua belas bedeng tanaman. Media tanamnya campuran tanah, sekam, dan kompos dari sampah dapur warga.

Kebun ini dimulai empat bulan lalu oleh kelompok ibu-ibu PKK. Bibit dibeli dari penjual di pasar, sebagian hasil tukar dengan warga yang menanam di rumah.

## Panen pertama

Panen pertama berlangsung pekan lalu. Kangkung dipotong dan langsung dibawa ke dapur umum yang memasak untuk kegiatan posyandu. Cabai dan tomat dibagi ke beberapa rumah, sisanya dijual dengan harga pasar kepada warga.

Uang hasil penjualan masuk kas kelompok dan dipakai untuk membeli bibit serta media tanam.

"Kami tidak ingin ini jadi kebun hias. Kalau bisa dipanen dan dipakai, baru terasa," kata koordinator kelompok, yang di demo ini memakai nama Bu Ningsih.

## Perawatan harian

Setiap pagi, dua orang menyiram dan memeriksa daun yang dimakan ulat. Airnya diambil dari tandon balai warga. Pada musim kemarin, kelompok mengurangi jumlah bedeng yang ditanami karena pasokan air terbatas.

Warga dari RW lain sudah datang melihat. Kelompok bersedia berbagi cara membuat bedeng, asalkan bahan dan perawatannya disiapkan sendiri.`,
    category: "gaya-hidup",
    author: "oki-ramadhan",
    tags: ["kebun", "pangan", "warga"],
    hoursAgo: 50,
    tone: 0,
    pick: true,
  },
  {
    title: "Sepeda lipat pulang kerja, bengkel kecil di pojok pasar ikut ramai",
    dek: "Makin banyak pekerja membawa sepeda lipat di angkutan umum. Bengkel kecil yang dulu sepi kini menerima perbaikan roda dan rem setiap sore.",
    body: `Di pojok Pasar Lama, sebuah bengkel kecil berukuran dua kali tiga meter mulai ramai setelah pukul lima sore. Sepeda lipat berbaris di depan pintu, sebagian masih terlipat.

Pemilik bengkel, yang di demo ini memakai nama Pak Jum, awalnya hanya memperbaiki sepeda anak dan ban bocor. Sekarang ia menerima servis rem, penyetelan rantai, dan penggantian kampas.

## Perubahan pelanggan

Pelanggan barunya kebanyakan pekerja kantor yang memakai angkutan umum lalu melanjutkan perjalanan dengan sepeda lipat. Mereka datang setelah pulang kerja, kadang hanya untuk menambah tekanan angin ban.

"Yang paling sering: rem berdecit dan rantai lepas. Biasanya karena sepedanya sering dilipat dan dibuka," kata Pak Jum.

## Alat dan harga

Pak Jum membeli dua alat khusus: kunci untuk baut lipatan dan pompa dengan pengukur tekanan. Harganya tidak mahal, tetapi cukup mengubah jenis pekerjaan yang bisa ia tangani.

Ia tidak menaikkan harga jasa. Biaya perbaikan dihitung per pekerjaan, dan pelanggan bisa menunggu di bangku kayu di depan bengkel sambil melihat sepeda lain datang.

Bengkel ini tetap tutup pada hari Minggu. Pak Jum bilang, satu hari libur cukup untuk membuatnya betah membuka bengkel setiap sore.`,
    category: "gaya-hidup",
    author: "oki-ramadhan",
    tags: ["sepeda", "bengkel", "transportasi"],
    hoursAgo: 58,
    tone: 1,
  },
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

function readingTime(body: string): number {
  return Math.max(2, Math.round(body.trim().split(/\s+/).length / 200));
}

async function main() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    await client.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id serial PRIMARY KEY,
        slug text UNIQUE NOT NULL,
        name text NOT NULL,
        kicker text,
        description text,
        accent text NOT NULL DEFAULT '#3592d4',
        sort_order integer NOT NULL DEFAULT 0
      );
      CREATE TABLE IF NOT EXISTS authors (
        id serial PRIMARY KEY,
        slug text UNIQUE NOT NULL,
        name text NOT NULL,
        role text,
        bio text,
        initial text
      );
      CREATE TABLE IF NOT EXISTS articles (
        id serial PRIMARY KEY,
        slug text UNIQUE NOT NULL,
        title text NOT NULL,
        dek text NOT NULL,
        body text NOT NULL,
        cover_url text,
        cover_tone integer NOT NULL DEFAULT 0,
        category_id integer NOT NULL REFERENCES categories(id),
        author_id integer NOT NULL REFERENCES authors(id),
        tags text[] NOT NULL DEFAULT '{}',
        status text NOT NULL DEFAULT 'published',
        is_demo boolean NOT NULL DEFAULT true,
        editors_pick boolean NOT NULL DEFAULT false,
        reading_minutes integer NOT NULL DEFAULT 4,
        published_at timestamptz NOT NULL DEFAULT now(),
        updated_at timestamptz NOT NULL DEFAULT now()
      );
      CREATE INDEX IF NOT EXISTS articles_published_idx ON articles (published_at DESC);
      CREATE INDEX IF NOT EXISTS articles_tags_idx ON articles USING GIN (tags);
      CREATE INDEX IF NOT EXISTS articles_category_idx ON articles (category_id);
    `);

    for (const category of categories) {
      await client.query(
        `INSERT INTO categories (slug, name, kicker, description, accent, sort_order)
         VALUES ($1,$2,$3,$4,$5,$6)
         ON CONFLICT (slug) DO UPDATE SET
           name = EXCLUDED.name,
           kicker = EXCLUDED.kicker,
           description = EXCLUDED.description,
           accent = EXCLUDED.accent,
           sort_order = EXCLUDED.sort_order`,
        [
          category.slug,
          category.name,
          category.kicker,
          category.description,
          category.accent,
          category.sort,
        ],
      );
    }

    for (const author of authors) {
      await client.query(
        `INSERT INTO authors (slug, name, role, bio, initial)
         VALUES ($1,$2,$3,$4,$5)
         ON CONFLICT (slug) DO UPDATE SET
           name = EXCLUDED.name,
           role = EXCLUDED.role,
           bio = EXCLUDED.bio,
           initial = EXCLUDED.initial`,
        [author.slug, author.name, author.role, author.bio, author.initial],
      );
    }

    const categoryIds = await client.query<{ slug: string; id: number }>(
      "SELECT slug, id FROM categories",
    );
    const authorIds = await client.query<{ slug: string; id: number }>(
      "SELECT slug, id FROM authors",
    );
    const categoryMap = new Map(
      categoryIds.rows.map((row) => [row.slug, row.id]),
    );
    const authorMap = new Map(authorIds.rows.map((row) => [row.slug, row.id]));

    for (const article of articles) {
      const slug = slugify(article.title);
      const categoryId = categoryMap.get(article.category);
      const authorId = authorMap.get(article.author);
      if (!categoryId || !authorId) {
        throw new Error(`Rubrik atau penulis tidak ditemukan: ${article.title}`);
      }

      await client.query(
        `INSERT INTO articles
          (slug, title, dek, body, cover_url, cover_tone, category_id, author_id,
           tags, status, is_demo, editors_pick, reading_minutes, published_at, updated_at)
         VALUES ($1,$2,$3,$4,NULL,$5,$6,$7,$8,'published',true,$9,$10,
           now() - ($11 || ' hours')::interval, now() - ($11 || ' hours')::interval)
         ON CONFLICT (slug) DO UPDATE SET
           title = EXCLUDED.title,
           dek = EXCLUDED.dek,
           body = EXCLUDED.body,
           cover_tone = EXCLUDED.cover_tone,
           category_id = EXCLUDED.category_id,
           author_id = EXCLUDED.author_id,
           tags = EXCLUDED.tags,
           editors_pick = EXCLUDED.editors_pick,
           reading_minutes = EXCLUDED.reading_minutes`,
        [
          slug,
          article.title,
          article.dek,
          article.body,
          article.tone,
          categoryId,
          authorId,
          article.tags,
          article.pick ?? false,
          readingTime(article.body),
          String(article.hoursAgo),
        ],
      );
    }

    await client.query("COMMIT");

    const summary = await client.query<{ total: string }>(
      "SELECT count(*)::text AS total FROM articles",
    );
    console.log(`Seed selesai. Total artikel: ${summary.rows[0].total}`);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});