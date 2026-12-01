import type { Metadata } from "next";
import Link from "next/link";
import { MiniRow } from "@/components/article-card";
import { Breadcrumb, EmptyState, Pagination } from "@/components/ui";
import { countArticles, listArticles } from "@/lib/queries";
import { articlePath, categoryPath, formatDate, formatTime } from "@/lib/site";

export const dynamic = "force-dynamic";

const PER_PAGE = 20;

export const metadata: Metadata = {
  title: "Indeks berita",
  description:
    "Semua artikel Berita KodeLokal menurut tanggal terbit, lengkap dengan rubrik dan penulis.",
  alternates: { canonical: "/indeks" },
};

export default async function IndexPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const query = await searchParams;
  const page = Math.max(1, Number(query.page ?? "1") || 1);

  const [articles, total] = await Promise.all([
    listArticles({ limit: PER_PAGE, offset: (page - 1) * PER_PAGE }),
    countArticles(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  const groups = new Map<string, typeof articles>();
  for (const article of articles) {
    const key = formatDate(article.publishedAt);
    const bucket = groups.get(key) ?? [];
    bucket.push(article);
    groups.set(key, bucket);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <div className="pt-6">
        <Breadcrumb items={[{ href: "/", label: "Beranda" }, { label: "Indeks" }]} />
      </div>

      <header className="border-b border-ink pb-5">
        <p className="kicker text-[10px] text-accent-dark">Arsip</p>
        <h1 className="headline mt-2 text-3xl font-bold sm:text-4xl">
          Indeks berita
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
          {total} artikel terbit, diurutkan dari yang paling baru. Setiap baris
          memuat rubrik, penulis, dan jam terbit.
        </p>
      </header>

      {articles.length === 0 ? (
        <div className="py-12">
          <EmptyState
            title="Indeks masih kosong"
            description="Belum ada artikel terbit. Buka ruang redaksi untuk mulai menulis."
            action={{ href: "/dashboard", label: "Buka ruang redaksi" }}
          />
        </div>
      ) : (
        <div className="divide-y divide-line">
          {[...groups.entries()].map(([date, items]) => (
            <section key={date} className="py-7">
              <h2 className="kicker mb-4 text-[10px] text-ink-muted">{date}</h2>
              <ul className="space-y-5">
                {items.map((article) => (
                  <li key={article.id} className="border-l border-line pl-4">
                    <p className="kicker mb-1 text-[10px] text-ink-muted">
                      <Link
                        href={categoryPath(article.category.slug)}
                        className="hover:text-ink hover:underline"
                      >
                        {article.category.name}
                      </Link>
                      <span aria-hidden className="mx-1.5 text-line-strong">
                        /
                      </span>
                      {formatTime(article.publishedAt)} WIB
                    </p>
                    <h3 className="headline text-lg leading-snug font-semibold">
                      <Link
                        href={articlePath(article.slug)}
                        className="decoration-accent decoration-2 underline-offset-4 hover:underline"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {article.dek}
                    </p>
                    <p className="kicker mt-2 text-[10px] text-ink-muted">
                      {article.author.name} / {article.readingMinutes} menit baca
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <Pagination
        page={page}
        totalPages={totalPages}
        buildHref={(target) =>
          target === 1 ? "/indeks" : `/indeks?page=${target}`
        }
      />

      {articles.length > 0 && (
        <section className="mt-12 border-t border-line pt-8">
          <h2 className="kicker text-[10px] text-ink-muted">Baca juga</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {articles.slice(0, 2).map((article) => (
              <MiniRow key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}