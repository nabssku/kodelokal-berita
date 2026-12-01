# Berita KodeLokal

Portal berita: rubrik, pencarian, halaman penulis, tag, ruang redaksi di balik SSO, sitemap dinamis dari Neon, dan kartu Open Graph per artikel.

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Neon Postgres.

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # isi DATABASE_URL dan SESSION_SECRET
npx tsx scripts/seed.ts      # buat tabel + 14 artikel demo
npm run dev
```

Buka http://localhost:3000.

## Environment

| Variabel | Wajib | Keterangan |
|----------|-------|------------|
| `DATABASE_URL` | ya | Connection string Neon, hanya di `.env.local` dan environment Vercel |
| `NEXT_PUBLIC_SITE_URL` | ya | `https://berita.kodelokal.store` di produksi |
| `SESSION_SECRET` | ya | Kunci enkripsi cookie sesi, acak 32+ karakter, beda per aplikasi |
| `SESSION_COOKIE_PREFIX` | ya | `berita` supaya cookie tidak bentrok dengan aplikasi lain |
| `SSO_ISSUER` | ya | `https://auth.kodelokal.store/api/auth` |
| `SSO_DISCOVERY_URL` | ya | `https://auth.kodelokal.store/.well-known/openid-configuration` |
| `SSO_CLIENT_ID` | ya untuk login | Dari admin SSO, per aplikasi |
| `SSO_CLIENT_SECRET` | ya untuk login | Rahasia, dari admin SSO |
| `SSO_REDIRECT_URI` | ya | `https://berita.kodelokal.store/api/auth/callback/kodelokal` |
| `SSO_POST_LOGOUT_REDIRECT_URI` | ya | `https://berita.kodelokal.store` |
| `SSO_DISABLE_END_SESSION` | tidak | `true` untuk logout lokal saja saat dev |

Tanpa `SSO_CLIENT_ID` dan `SSO_CLIENT_SECRET`, panel redaksi menampilkan keterangan bahwa client SSO belum terdaftar. Halaman publik tetap jalan.

## Skrip

| Perintah | Fungsi |
|----------|--------|
| `npm run dev` | Server pengembangan |
| `npm run build` | Build produksi |
| `npm run start` | Jalankan hasil build |
| `npx tsx scripts/seed.ts` | Buat tabel (idempoten) dan isi artikel demo |

## Struktur

```
src/
  app/
    page.tsx                 Beranda
    rubrik/[slug]/           Halaman rubrik
    artikel/[slug]/          Detail artikel + JSON-LD NewsArticle
    tag/[slug]/              Arsip per tag
    penulis/[slug]/          Arsip per penulis
    cari/                    Pencarian
    indeks/                  Arsip per tanggal
    tentang/                 Keterangan demo dan pedoman
    masuk/                   Halaman masuk redaksi
    dashboard/               Panel artikel (di balik SSO)
    api/og/                  Gambar Open Graph
    api/auth/                Route SSO (login, callback, session, logout)
    sitemap.ts robots.ts rss.xml/
  components/                Header, footer, kartu, plat gambar, form
  lib/                       Basis data, query, mutasi, SSO, sesi, format
  proxy.ts                   Proteksi /dashboard dan /admin
scripts/seed.ts              Data demo
```

## Basis data

Tabel `categories`, `authors`, `articles`. Skema dibuat oleh `scripts/seed.ts` (idempoten, aman dijalankan berulang). Untuk menjalankan pada basis data kosong, cukup jalankan seed satu kali.

## Deploy

Build di Vercel memakai Node runtime. Isi environment produksi di project Vercel, lalu deploy. Domain `berita.kodelokal.store` diarahkan ke project tersebut.

Catatan: `sitemap.xml`, `rss.xml`, dan halaman publik dirender dari basis data pada saat permintaan, jadi artikel baru langsung muncul tanpa build ulang.

## Isi demo

Semua artikel, penulis, dan peristiwa adalah contoh. Setiap artikel diberi tanda "Demo" dan catatan di bagian bawah halaman.