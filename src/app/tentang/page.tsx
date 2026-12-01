import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui";
import { DEMO_NOTICE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tentang dan pedoman",
  description:
    "Cara kerja Berita KodeLokal: ruang redaksi, sumber data, standar penulisan, dan keterangan demo produk.",
  alternates: { canonical: "/tentang" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <div className="pt-6">
        <Breadcrumb items={[{ href: "/", label: "Beranda" }, { label: "Tentang" }]} />
      </div>

      <header className="border-b border-ink pb-6">
        <p className="kicker text-[10px] text-accent-dark">Tentang</p>
        <h1 className="headline mt-2 text-3xl font-bold sm:text-4xl">
          Portal berita yang dibangun untuk dilihat, bukan sekadar dipajang
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-soft">
          Berita KodeLokal adalah contoh produk portal berita: halaman publik
          yang cepat, ruang redaksi di balik SSO, dan sitemap yang lahir dari
          basis data. Semua isinya data contoh.
        </p>
      </header>

      <div className="mt-8 space-y-10 pb-14">
        <section>
          <h2 className="headline text-xl font-bold">Keterangan demo</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {DEMO_NOTICE} Nama penulis, narasumber, tempat, dan angka dalam
            artikel tidak merujuk pada orang atau kejadian nyata. Setiap artikel
            demo diberi tanda “Demo” dan catatan di bagian bawah halaman.
          </p>
        </section>

        <section>
          <h2 className="headline text-xl font-bold">Alur kerja redaksi</h2>
          <ol className="mt-3 space-y-3">
            {[
              {
                title: "Tulis di ruang redaksi",
                body: "Editor masuk lewat SSO KodeLokal, menulis judul, dek, isi, rubrik, penulis, dan tag. Artikel bisa disimpan sebagai draf.",
              },
              {
                title: "Terbitkan",
                body: "Artikel terbit langsung muncul di beranda, rubrik, halaman penulis, tag, pencarian, dan sitemap.",
              },
              {
                title: "Telusuri",
                body: "Pembaca menelusuri arsip lewat indeks, rubrik, tag, dan pencarian. Setiap artikel punya kartu tautan untuk dibagikan.",
              },
            ].map((step, index) => (
              <li key={step.title} className="flex gap-4 border-t border-line pt-3">
                <span className="kicker w-6 shrink-0 pt-1 text-[10px] text-ink-muted tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="headline text-xl font-bold">Standar penulisan</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
            <li className="border-l-2 border-accent pl-3">
              Judul menyebut peristiwa, bukan opini penulis.
            </li>
            <li className="border-l-2 border-line-strong pl-3">
              Angka dan klaim hanya dipakai kalau sumbernya jelas. Tanpa sumber,
              angka tidak ditulis.
            </li>
            <li className="border-l-2 border-line-strong pl-3">
              Kutipan selalu menyebut narasumber. Di demo ini semua nama
              narasumber fiktif dan diberi penanda demo.
            </li>
            <li className="border-l-2 border-line-strong pl-3">
              Koreksi dicatat pada waktu pembaruan artikel.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="headline text-xl font-bold">Teknis</h2>
          <dl className="mt-3 divide-y divide-line text-sm">
            {[
              ["Kerangka", "Next.js 16 App Router, TypeScript, Tailwind CSS"],
              ["Basis data", "Neon Postgres, satu basis data per aplikasi"],
              ["Gambar", "Cloudinary untuk foto, plat SVG untuk artikel tanpa foto"],
              ["Auth", "SSO KodeLokal (Better Auth OIDC, PKCE) untuk ruang redaksi"],
              ["SEO", "Metadata per halaman, JSON-LD NewsArticle, sitemap dinamis, RSS"],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-1 py-2.5 sm:grid-cols-[9rem_1fr]">
                <dt className="kicker pt-1 text-[10px] text-ink-muted">{label}</dt>
                <dd className="text-ink-soft">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-line-strong pt-6">
          <h2 className="headline text-xl font-bold">Aksesibilitas</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Halaman ini bisa dipakai dengan papan tuts: tautan lewati ke konten,
            fokus yang terlihat, tombol setinggi minimal 44 piksel di layar
            kecil, dan kontras teks yang memenuhi WCAG AA. Kalau kamu menemukan
            bagian yang sulit dibaca, itu bug yang perlu diperbaiki.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/indeks"
              className="kicker inline-flex h-11 items-center bg-ink px-4 text-[10px] text-paper hover:bg-ink-soft"
            >
              Buka indeks berita
            </Link>
            <Link
              href="/cari"
              className="kicker inline-flex h-11 items-center border border-line-strong px-4 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
            >
              Cari artikel
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}