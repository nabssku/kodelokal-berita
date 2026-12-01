import Link from "next/link";
import { LeadStory, StoryCard, CompactRow, MiniRow } from "@/components/article-card";
import { SectionHeading, EmptyState } from "@/components/ui";
import {
  listArticles,
  listAuthors,
  listCategories,
  listEditorsPicks,
  listTags,
} from "@/lib/queries";
import { authorPath, categoryPath, tagPath } from "@/lib/site";
import type { Article, Author, Category } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let latest: Article[] = [];
  let editors: Article[] = [];
  let authors: Author[] = [];
  let categories: Category[] = [];
  let tags: { tag: string; total: number }[] = [];

  try {
    [latest, editors, authors, categories, tags] = await Promise.all([
      listArticles({ limit: 12 }),
      listEditorsPicks(3),
      listAuthors(),
      listCategories(),
      listTags(10),
    ]);
  } catch {
    latest = [];
  }

  if (latest.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <EmptyState
          title="Belum ada artikel terbit"
          description="Redaksi belum menerbitkan artikel. Masuk ke ruang redaksi untuk menulis artikel pertama, atau jalankan seed data demo."
          action={{ href: "/dashboard", label: "Buka ruang redaksi" }}
        />
      </div>
    );
  }

  const [lead, ...rest] = latest;
  const secondary = rest.slice(0, 2);
  const sidebar = rest.slice(2, 7);
  const grid = rest.slice(7, 11);

  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-0 lg:py-10">
        <div className="lg:col-span-8 lg:pr-10">
          <LeadStory article={lead} level={1} />

          {secondary.length > 0 && (
            <div className="mt-8 grid gap-8 border-t border-line pt-6 sm:grid-cols-2">
              {secondary.map((article, index) => (
                <StoryCard
                  key={article.id}
                  article={article}
                  variant={index + 1}
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                />
              ))}
            </div>
          )}
        </div>

        <aside className="lg:col-span-4 lg:border-l lg:border-line lg:pl-8">
          <div className="flex items-baseline justify-between border-b border-ink pb-2">
            <h2 className="kicker text-[10px] text-ink">Terbaru</h2>
            <Link
              href="/indeks"
              className="kicker text-[10px] text-ink-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
            >
              Indeks
            </Link>
          </div>
          <div className="mt-4">
            {sidebar.map((article, index) => (
              <CompactRow key={article.id} article={article} index={index} />
            ))}
          </div>

          {editors.length > 0 && (
            <div className="mt-7 border-t border-line pt-4">
              <h2 className="kicker text-[10px] text-accent-dark">
                Pilihan redaksi
              </h2>
              <div className="mt-3 space-y-4">
                {editors.map((article) => (
                  <MiniRow key={article.id} article={article} />
                ))}
              </div>
            </div>
          )}

          {tags.length > 0 && (
            <div className="mt-7 border border-line bg-subtle p-4">
              <h2 className="kicker text-[10px] text-ink">Tag hangat</h2>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {tags.map(({ tag, total }) => (
                  <li key={tag}>
                    <Link
                      href={tagPath(tag)}
                      className="kicker inline-flex items-center gap-1 border border-line-strong bg-surface px-2 py-1.5 text-[10px] text-ink-soft hover:border-brand hover:text-brand-dark"
                    >
                      {tag}
                      <span className="text-ink-muted tabular-nums">
                        {total}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>

      {categories.length > 0 && (
        <section
          aria-labelledby="rubrik-judul"
          className="border-y border-ink-soft bg-ink text-paper"
        >
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="kicker text-[10px] text-[#9ed2f5]">Rubrik</p>
                <h2
                  id="rubrik-judul"
                  className="headline mt-1.5 text-2xl font-bold"
                >
                  Enam kanal, satu halaman
                </h2>
              </div>
              <p className="max-w-sm text-xs leading-relaxed text-[#a8c2d8]">
                Tiap rubrik punya alur sendiri. Pilih kanal yang ingin kamu
                ikuti.
              </p>
            </div>
            <ul className="mt-6 grid gap-px bg-line-strong/30 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category, index) => (
                <li key={category.slug} className="bg-ink">
                  <Link
                    href={categoryPath(category.slug)}
                    className="group flex h-full flex-col justify-between gap-4 px-4 py-4 transition-colors hover:bg-[#183c5c] sm:px-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="kicker text-[10px] text-[#7f9db8] tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden
                        className="h-[7px] w-[7px]"
                        style={{ backgroundColor: category.accent }}
                      />
                    </div>
                    <div>
                      <h3 className="headline text-lg font-semibold group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4">
                        {category.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#a8c2d8]">
                        {category.description}
                      </p>
                      <p className="kicker mt-3 text-[10px] text-[#7f9db8]">
                        {category.total} artikel
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {grid.length > 0 && (
        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading
              kicker="Laporan terbaru"
              title="Dibaca pagi ini"
              href="/indeks"
              linkLabel="Semua artikel"
            />
            <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
              {grid.map((article, index) => (
                <StoryCard
                  key={article.id}
                  article={article}
                  variant={index}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                />
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <SectionHeading kicker="Redaksi" title="Yang menulis" />
            <ul className="space-y-4">
              {authors.slice(0, 5).map((author) => (
                <li key={author.id}>
                  <Link
                    href={authorPath(author.slug)}
                    className="flex items-center gap-3 group"
                  >
                    <span
                      aria-hidden
                      className="kicker flex h-10 w-10 shrink-0 items-center justify-center bg-subtle text-[11px] text-brand-dark"
                    >
                      {author.initial ?? author.name.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-ink group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
                        {author.name}
                      </span>
                      <span className="kicker mt-0.5 block text-[10px] text-ink-muted">
                        {author.role} / {author.total} artikel
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-line pt-6">
              <p className="text-sm leading-relaxed text-ink-soft">
                Berita KodeLokal dibangun sebagai contoh produk: rubrik,
                pencarian, ruang redaksi di balik SSO, dan sitemap dinamis dari
                basis data.
              </p>
              <Link
                href="/tentang"
                className="kicker mt-4 inline-flex h-11 items-center bg-ink px-4 text-[10px] text-paper hover:bg-ink-soft"
              >
                Tentang situs ini
              </Link>
            </div>
          </aside>
        </section>
      )}
    </div>
  );
}