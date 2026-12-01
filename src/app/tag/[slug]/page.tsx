import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StoryCard } from "@/components/article-card";
import { Breadcrumb, Pagination } from "@/components/ui";
import { countArticles, listArticles, listTags } from "@/lib/queries";
import { tagPath } from "@/lib/site";

export const dynamic = "force-dynamic";

const PER_PAGE = 9;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);
  const total = await countArticles({ tag });
  if (total === 0) notFound();

  return {
    title: `Tag ${tag}`,
    description: `${total} artikel Berita KodeLokal dengan tag ${tag}.`,
    alternates: { canonical: tagPath(tag) },
    openGraph: {
      title: `Tag ${tag}`,
      description: `${total} artikel dengan tag ${tag}.`,
      url: tagPath(tag),
      type: "website",
    },
  };
}

export default async function TagPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const tag = decodeURIComponent(slug);
  const page = Math.max(1, Number(query.page ?? "1") || 1);

  const [articles, total, allTags] = await Promise.all([
    listArticles({ tag, limit: PER_PAGE, offset: (page - 1) * PER_PAGE }),
    countArticles({ tag }),
    listTags(16),
  ]);

  if (total === 0) notFound();

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <div className="pt-6">
        <Breadcrumb
          items={[
            { href: "/", label: "Beranda" },
            { href: "/indeks", label: "Indeks" },
            { label: `Tag ${tag}` },
          ]}
        />
      </div>

      <header className="border-b border-ink pb-5">
        <p className="kicker text-[10px] text-accent-dark">Tag</p>
        <h1 className="headline mt-2 text-3xl font-bold sm:text-4xl">{tag}</h1>
        <p className="mt-2 text-sm text-ink-soft">
          {total} artikel memakai tag ini.
        </p>
      </header>

      <div className="mt-5 flex flex-wrap gap-2">
        {allTags
          .filter((item) => item.tag !== tag)
          .slice(0, 10)
          .map((item) => (
            <Link
              key={item.tag}
              href={tagPath(item.tag)}
              className="kicker inline-flex h-8 items-center border border-line-strong bg-surface px-2.5 text-[10px] text-ink-muted hover:border-brand hover:text-brand-dark"
            >
              {item.tag}
            </Link>
          ))}
      </div>

      <section className="grid gap-x-8 gap-y-9 py-9 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article, index) => (
          <StoryCard key={article.id} article={article} variant={index} />
        ))}
      </section>

      <Pagination
        page={page}
        totalPages={totalPages}
        buildHref={(target) =>
          target === 1
            ? tagPath(tag)
            : `${tagPath(tag)}?page=${target}`
        }
      />
    </div>
  );
}