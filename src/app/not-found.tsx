import Link from "next/link";
import { listArticles } from "@/lib/queries";
import type { Article } from "@/lib/types";
import { articlePath, categoryPath } from "@/lib/site";

export default async function NotFound() {
  let suggestions: Article[] = [];
  try {
    suggestions = await listArticles({ limit: 3 });
  } catch {
    suggestions = [];
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="kicker text-[10px] text-accent-dark">404</p>
      <h1 className="headline mt-2 text-4xl font-bold sm:text-5xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-soft">
        Alamat ini tidak ada, atau artikelnya sudah dipindahkan. Coba telusuri
        indeks berita atau mulai dari rubrik.
      </p>

      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/"
          className="kicker inline-flex h-11 items-center bg-ink px-4 text-[10px] text-paper hover:bg-ink-soft"
        >
          Beranda
        </Link>
        <Link
          href="/indeks"
          className="kicker inline-flex h-11 items-center border border-line-strong px-4 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
        >
          Indeks berita
        </Link>
        <Link
          href="/cari"
          className="kicker inline-flex h-11 items-center border border-line-strong px-4 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
        >
          Cari
        </Link>
      </div>

      {suggestions.length > 0 && (
        <section className="mt-12 border-t border-line pt-6">
          <h2 className="kicker text-[10px] text-ink-muted">Artikel terbaru</h2>
          <ul className="mt-4 space-y-3">
            {suggestions.map((article) => (
              <li key={article.id}>
                <Link
                  href={articlePath(article.slug)}
                  className="text-sm font-semibold text-ink hover:underline hover:decoration-accent hover:underline-offset-4"
                >
                  {article.title}
                </Link>
                <p className="kicker mt-1 text-[10px] text-ink-muted">
                  <Link
                    href={categoryPath(article.category.slug)}
                    className="hover:text-ink hover:underline"
                  >
                    {article.category.name}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}