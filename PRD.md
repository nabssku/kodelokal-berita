# PRD: Berita KodeLokal

Produk: portal berita contoh untuk portofolio KodeLokal.
Domain: https://berita.kodelokal.store
Stack: Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Neon Postgres + Cloudinary (opsional untuk foto).

## 1. Masalah

Redaksi kecil butuh portal berita yang bisa menerbitkan artikel tanpa developer, tetap rapi di mesin pencari, dan cepat dibuka di ponsel. Banyak situs berita dibuat dengan template yang berat, penuh iklan, dan sulit dirawat.

Tujuan produk ini: membuktikan satu pola kerja yang sederhana. Artikel disimpan di basis data, halaman publik dibangun dari data itu, dan sitemap lahir otomatis dari daftar artikel.

## 2. Pengguna

| Peran | Kebutuhan | Akses |
|-------|-----------|-------|
| Pembaca | Menemukan berita terbaru, menelusuri rubrik, mencari kata kunci | Publik, tanpa akun |
| Editor/penulis | Menulis, menerbitkan, mengubah, menghapus artikel | Panel di balik SSO KodeLokal |
| Mesin pencari | Judul, deskripsi, tanggal, penulis, sitemap, data terstruktur | Publik |

## 3. Ruang lingkup

### Publik
- Beranda: satu berita utama, daftar terbaru, pilihan redaksi, enam kanal rubrik, tag hangat, daftar penulis.
- Rubrik: `/rubrik/[slug]` dengan berita utama, daftar lain, paginasi 9 artikel.
- Artikel: `/artikel/[slug]` dengan dek, isi, tag, kotak penulis, artikel terkait, tombol salin tautan dan bagikan.
- Pencarian: `/cari?q=`, mencocokkan judul, dek, isi, rubrik, penulis, dan tag.
- Tag: `/tag/[slug]`, penulis: `/penulis` dan `/penulis/[slug]`.
- Indeks: `/indeks` dikelompokkan per tanggal terbit.
- Tentang: `/tentang` berisi keterangan demo, alur redaksi, standar penulisan, teknis, aksesibilitas.
- RSS: `/rss.xml`. Sitemap: `/sitemap.xml`. Robots: `/robots.txt`.

### Panel redaksi (butuh SSO)
- Daftar artikel dengan status terbit/draf, waktu ubah, dan tindakan.
- Form tulis dan ubah: judul, dek, isi, rubrik, penulis, tag, URL gambar, status, penanda demo, pilihan redaksi.
- Hapus artikel dengan konfirmasi.
- Validasi: judul minimal 8 karakter, dek minimal 10, isi minimal 40, rubrik dan penulis wajib dipilih, URL gambar harus http(s).

## 4. Data

Tabel `categories`, `authors`, `articles`. Artikel menyimpan `slug` unik, `tags text[]`, `status`, `is_demo`, `editors_pick`, `reading_minutes`, `published_at`, `updated_at`. Indeks basis data: `published_at DESC`, GIN pada `tags`, `category_id`.

Isi artikel memakai teks biasa dengan penanda sederhana: baris kosong untuk paragraf, `## ` untuk subjudul, `> ` untuk kutipan, `- ` untuk daftar. Tidak ada dependensi markdown.

## 5. Kebutuhan non-fungsional

- SEO: metadata per halaman, canonical, JSON-LD `NewsArticle` dan `BreadcrumbList`, sitemap dinamis dari basis data, RSS.
- SMO: Open Graph dan Twitter card per artikel, gambar OG dibuat dari judul dan rubrik (`/api/og`).
- Responsif: 375, 768, 1440 piksel tanpa scroll horizontal.
- Aksesibilitas: `lang="id"`, satu `h1` per halaman, tautan lewati ke konten, fokus terlihat, label pada form, kontras WCAG AA, target sentuh 44 px.
- Keandalan: bila basis data gagal, halaman menampilkan galat yang bisa dimuat ulang, bukan layar putih.
- Tanpa kunci rahasia di repositori. Nilai rahasia hanya di `.env.local` dan environment Vercel.

## 6. Di luar lingkup

Komentar pembaca, newsletter, iklan, langganan berbayar, multi-bahasa, unggah gambar langsung dari panel (gambar memakai URL Cloudinary), riwayat revisi artikel.

## 7. Definisi selesai

- `npm run build` lolos.
- 12 artikel dummy atau lebih, ditandai demo, tersebar di enam rubrik.
- Halaman publik terbuka tanpa login, panel terkunci tanpa sesi.
- Sitemap memuat artikel, rubrik, penulis, dan tag.
- URL produksi terbuka dan isinya sesuai di desktop dan ponsel.
- SSO: kode siap, status pendaftaran client dicatat di `STATUS.md` tim.