import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/types";
import { DEMO_NOTICE, SITE_NAME } from "@/lib/site";

export function SiteFooter({ categories }: { categories: Category[] }) {
  return (
    <footer className="mt-16 border-t border-line-strong bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Image
              src="/brand/logo-full-light.png"
              alt="KodeLokal, Mitra Digital Anda"
              width={931}
              height={358}
              className="h-8 w-auto"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              {SITE_NAME} adalah contoh produk portal berita yang dibangun
              KodeLokal: rubrik, pencarian, ruang redaksi, dan sitemap yang rapi
              untuk mesin pencari.
            </p>
            <p className="mt-4 max-w-sm border-l-2 border-accent pl-3 text-xs leading-relaxed text-ink-muted">
              {DEMO_NOTICE}
            </p>
          </div>

          <nav aria-labelledby="footer-rubrik">
            <h2 id="footer-rubrik" className="kicker text-[10px] text-ink">
              Rubrik
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/rubrik/${category.slug}`}
                    className="text-ink-soft hover:text-ink hover:underline"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-redaksi">
            <h2 id="footer-redaksi" className="kicker text-[10px] text-ink">
              Redaksi
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/indeks" className="text-ink-soft hover:text-ink hover:underline">
                  Indeks berita
                </Link>
              </li>
              <li>
                <Link href="/penulis" className="text-ink-soft hover:text-ink hover:underline">
                  Penulis
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="text-ink-soft hover:text-ink hover:underline">
                  Tentang dan pedoman
                </Link>
              </li>
              <li>
                <Link href="/cari" className="text-ink-soft hover:text-ink hover:underline">
                  Pencarian
                </Link>
              </li>
              <li>
                <a href="/sitemap.xml" className="text-ink-soft hover:text-ink hover:underline">
                  Sitemap XML
                </a>
              </li>
              <li>
                <a href="/rss.xml" className="text-ink-soft hover:text-ink hover:underline">
                  Umpan RSS
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="kicker text-[10px] text-ink-muted">
            © 2026 KodeLokal
          </p>
          <p className="kicker text-[10px] text-ink-muted">
            Next.js 16 / Neon / Cloudinary
          </p>
        </div>
      </div>
    </footer>
  );
}