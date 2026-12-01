# DESIGN: Berita KodeLokal

## Arah

Halaman koran edisi pagi, bukan dasbor. Garis tipis, judul besar, label huruf kecil berspasi lebar dalam huruf mono, dan satu warna aksen yang dipakai hemat. Tujuannya supaya enam rubrik yang berbeda tetap terbaca sebagai satu terbitan.

Kesan yang dicari: tenang, rapi, sedikit formal, seperti halaman opini yang dicetak rapi. Bukan "startup dashboard" dan bukan "berita digital penuh kartu".

## Palet (dari BRAND.md)

| Peran | Nilai | Dipakai untuk |
|-------|-------|----------------|
| Kertas | `#fafbfd` | latar halaman |
| Permukaan | `#ffffff` | header, kartu, tabel |
| Tinta | `#102a43` | judul, teks utama, pita rubrik |
| Tinta lembut | `#486581` | dek, teks isi, keterangan |
| Tinta redup | `#5c7591` | label, tanggal, meta |
| Kanal | `#dce8f3` | garis pemisah tipis |
| Biru merek | `#3592d4` | tautan, status terbit, sorotan |
| Oranye aksen | `#ea6c1f` | rubrik aktif, penanda demo, garis kutipan, fokus |

Warna rubrik hanya muncul sebagai petak 7x7 piksel di label dan sebagai dasar plat gambar. Tidak ada gradien ungu-biru, tidak ada glow, tidak ada kartu kaca.

## Tipografi

- **Plus Jakarta Sans** untuk judul dan teks. Judul memakai `letter-spacing: -0.022em` dan `text-wrap: balance` supaya pemenggalan baris tidak menggantung.
- **JetBrains Mono** untuk semua label kecil: rubrik, tanggal, jam, status, nomor urut, tombol sekunder. Ukuran 10 sampai 11 px, huruf besar, spasi 0.14em. Perannya seperti kicker di koran.
- Skala: judul utama 32 sampai 48 px, judul artikel 18 sampai 20 px, isi artikel 17 px dengan tinggi baris 1.75, dek 15 sampai 18 px.

## Tata letak

- Lebar isi 1152 px (`max-w-6xl`) dengan gutter 16 px di ponsel dan 24 px di desktop.
- Beranda memakai grid 8/4: berita utama di kiri, kolom "Terbaru" dan "Pilihan redaksi" di kanan, dipisah garis tegak.
- Satu pita gelap selebar layar untuk enam rubrik. Ini satu-satunya bidang gelap di halaman, fungsinya memisahkan beranda dari arsip terbaru.
- Kartu artikel tidak seragam: berita utama besar dengan gambar 16:10, dua kartu sedang 3:2, sisanya baris ringkas bernomor. Perbedaan ukuran menunjukkan tingkat kepentingan, bukan variasi hiasan.
- Artikel memakai kolom baca 8/12 dengan rel tautan di kanan; di ponsel rel pindah ke bawah judul.
- Halaman indeks memakai format daftar per tanggal, bukan grid kartu, karena yang dicari pembaca adalah urutan waktu.

## Gambar

Foto artikel memakai URL Cloudinary lewat `next/image`. Kalau artikel belum punya foto, komponen `CoverPlate` membuat komposisi SVG dari warna rubrik: busur, garis diagonal, blok titik, atau segitiga, dengan bingkai tipis di dalam. Tidak ada gambar stok dan tidak ada kotak abu-abu kosong.

## Gerak

Hampir tidak ada. Hanya transisi warna pada hover dan tautan garis bawah saat fokus. Semua animasi dimatikan bila pengguna memilih `prefers-reduced-motion`.

## Keadaan khusus

- Kosong: kotak garis putus-putus dengan penjelasan dan satu tindakan.
- Memuat: kerangka halaman dengan bentuk yang sama seperti isi aslinya.
- Galat: halaman dengan tombol muat ulang dan tautan beranda.
- 404: judul besar, tiga jalan keluar, tiga artikel terbaru.

## Aksesibilitas

Kontras teks minimal 4.5:1 (tinta `#102a43` di kertas `#fafbfd` sekitar 13:1; tinta redup `#5c7591` sekitar 5.2:1). Tombol minimal 44 px di ponsel. Fokus memakai outline oranye 2 px dengan offset. Tidak ada kontrol yang hanya bisa dipakai dengan tetikus.

## Catatan keputusan (uji tujuan)

| Keputusan | Alasan |
|-----------|--------|
| Pita gelap selebar layar | Memisahkan rubrik dari arsip; satu-satunya bidang gelap supaya terasa disengaja |
| Label mono huruf besar | Meniru kicker koran dan memisahkan metadata dari teks judul |
| Kartu tidak seragam | Menunjukkan hierarki berita, bukan dekorasi |
| Plat SVG untuk artikel tanpa foto | Menghindari gambar stok dan kotak kosong, tetap konsisten dengan warna rubrik |
| Tanpa dark mode | Situs dicetak sebagai "kertas"; satu tema dijaga rapi daripada dua tema setengah jadi |
| Tanpa statistik pembaca | Angka yang tidak terukur tidak ditampilkan |

## Antislop

Aturan `antislop/` versi 4.0.1 dibaca dan diterapkan selama pengerjaan (mode during). Installer `npx antislop-ai` hanya bisa jalan di terminal interaktif, jadi tidak dijalankan ulang di sini; lihat `BRAND.md` untuk catatan lengkapnya.

Yang dijaga: tanpa em dash di teks antarmuka, tanpa statistik atau testimoni karangan, tanpa tombol mati, tanpa tautan navigasi tanpa tujuan, kontras AA, keadaan kosong/memuat/galat tersedia, satu `h1` per halaman, `alt` pada gambar, dan setiap artikel demo diberi tanda.