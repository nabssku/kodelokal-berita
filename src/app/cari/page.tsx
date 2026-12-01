import type { Metadata } from "next";
import Link from "next/link";
import { StoryCard } from "@/components/article-card";
import { Breadcrumb, EmptyState, Pagination } from "@/components/ui";
import {
  countArticles,
  listArticles,
  listCategories,
  listTags,
} from "@/lib/queries";
import { categoryPath, tagPath } from "@/lib/site";
import type { Article, Category } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pencarian",
  description:
    "Cari artikel Berita KodeLokal berdasarkan judul, isi, rubrik, penulis, atau tag.",
  alternates: { canonical: "/cari" },
  robots: { index: false, follow: true },
};

const PER_PAGE = 9;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const query = await searchParams;
  const term = (query.q ?? "").trim();
  const page = Math.max(1, Number(query.page ?? "1") || 1);

  let results: Article[] = [];
  let total = 0;
  let categories: Category[] = [];
  let tags: { tag: string; total: number }[] = [];

  try {
    [categories, tags] = await Promise.all([listCategories(), listTags(8)]);
    if (term) {
      [results, total] = await Promise.all([
        listArticles({
          search: term,
          limit: PER_PAGE,
          offset: (page - 1) * PER_PAGE,
        }),
        countArticles({ search: term }),
      ]);
    }
  } catch {
    results = [];
  }

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const buildHref = (target: number) =>
    target === 1
      ? `/cari?q=${encodeURIComponent(term)}`
      : `/cari?q=${encodeURIComponent(term)}&page=${target}`;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <div className="pt-6">
        <Breadcrumb items={[{ href: "/", label: "Beranda" }, { label: "Cari" }]} />
      </div>

      <header className="border-b border-ink pb-6">
        <p className="kicker text-[10px] text-accent-dark">Pencarian</p>
        <h1 className="headline mt-2 text-3xl font-bold sm:text-4xl">
          Cari di seluruh arsip
        </h1>

        <form action="/cari" role="search" className="mt-5 flex max-w-xl">
          <label htmlFor="q" className="sr-only">
            Kata kunci
          </label>
          <input
            id="q"
            name="q"
            type="search"
            defaultValue={term}
            placeholder="Contoh: pasar, sensor, batik"
            className="h-12 w-full border border-line-strong bg-surface px-4 text-base text-ink placeholder:text-ink-muted focus:border-brand focus:outline-none"
          />
          <button
            type="submit"
            className="kicker h-12 shrink-0 bg-ink px-5 text-[11px] text-paper hover:bg-ink-soft"
          >
            Cari
          </button>
        </form>

        {term && (
          <p className="mt-3 text-sm text-ink-soft">
            {total > 0 ? (
              <>
                {total} hasil untuk{" "}
                <strong className="font-semibold text-ink">“{term}”</strong>
              </>
            ) : (
              <>
                Tidak ada hasil untuk{" "}
                <strong className="font-semibold text-ink">“{term}”</strong>
              </>
            )}
          </p>
        )}
      </header>

      {!term && (
        <section className="py-8">
          <p className="text-sm leading-relaxed text-ink-soft">
            Tulis kata kunci untuk mencari judul, isi, rubrik, penulis, atau tag.
            Pencarian tidak membedakan huruf besar dan kecil.
          </p>

          {categories.length > 0 && (
            <div className="mt-7 border-t border-line pt-5">
              <h2 className="kicker text-[10px] text-ink-muted">Mulai dari rubrik</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={categoryPath(category.slug)}
                      className="kicker inline-flex h-9 items-center gap-2 border border-line-strong bg-surface px-3 text-[10px] text-ink-soft hover:border-brand hover:text-brand-dark"
                    >
                      <span
                        aria-hidden
                        className="h-[7px] w-[7px]"
                        style={{ backgroundColor: category.accent }}
                      />
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tags.length > 0 && (
            <div className="mt-6 border-t border-line pt-5">
              <h2 className="kicker text-[10px] text-ink-muted">Tag populer</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {tags.map(({ tag }) => (
                  <li key={tag}>
                    <Link
                      href={tagPath(tag)}
                      className="kicker inline-flex h-9 items-center border border-line-strong bg-surface px-3 text-[10px] text-ink-soft hover:border-brand hover:text-brand-dark"
                    >
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {term && results.length === 0 && (
        <div className="py-10">
          <EmptyState
            title="Kata kunci itu belum ketemu"
            description="Coba kata yang lebih umum, periksa ejaan, atau telusuri rubrik langsung."
            action={{ href: "/indeks", label: "Buka indeks berita" }}
          />
        </div>
      )}

      {results.length > 0 && (
        <>
          <section className="grid gap-x-8 gap-y-9 py-9 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((article, index) => (
              <StoryCard key={article.id} article={article} variant={index} />
            ))}
          </section>

          <Pagination page={page} totalPages={totalPages} buildHref={buildHref} />
        </>
      )}
    </div>
  );
}