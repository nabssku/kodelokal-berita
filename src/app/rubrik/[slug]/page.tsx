import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadStory, StoryCard, CompactRow } from "@/components/article-card";
import { Breadcrumb, EmptyState, Pagination } from "@/components/ui";
import {
  countArticles,
  getCategory,
  listArticles,
  listCategories,
} from "@/lib/queries";
import { categoryPath, SITE_NAME } from "@/lib/site";

export const dynamic = "force-dynamic";

const PER_PAGE = 9;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug);
  if (!category) notFound();

  const description =
    category.description ??
    `Kumpulan artikel rubrik ${category.name} di ${SITE_NAME}.`;

  return {
    title: `Rubrik ${category.name}`,
    description,
    alternates: { canonical: categoryPath(category.slug) },
    openGraph: {
      title: `Rubrik ${category.name}`,
      description,
      url: categoryPath(category.slug),
      type: "website",
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(`Rubrik ${category.name}`)}&kicker=${encodeURIComponent("Berita KodeLokal")}`,
          width: 1200,
          height: 630,
          alt: `Rubrik ${category.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `Rubrik ${category.name}`,
      description,
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const category = await getCategory(slug);

  if (!category) notFound();

  const page = Math.max(1, Number(query.page ?? "1") || 1);
  const filters = { categorySlug: category.slug };

  const [articles, total, categories] = await Promise.all([
    listArticles({ ...filters, limit: PER_PAGE, offset: (page - 1) * PER_PAGE }),
    countArticles(filters),
    listCategories(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const [lead, ...rest] = articles;
  const sidebar = rest.slice(0, 4);
  const grid = rest.slice(4);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="pt-6">
        <Breadcrumb
          items={[
            { href: "/", label: "Beranda" },
            { label: `Rubrik ${category.name}` },
          ]}
        />
      </div>

      <header
        className="border-t-4 bg-surface px-5 py-7 sm:px-8"
        style={{ borderTopColor: category.accent }}
      >
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="kicker text-[10px] text-ink-muted">
              {category.kicker ?? "Rubrik"}
            </p>
            <h1 className="headline mt-2 text-3xl font-bold sm:text-4xl">
              {category.name}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
              {category.description}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="kicker text-[10px] text-ink-muted">
              {category.total} artikel terbit
            </p>
          </div>
        </div>

        <nav aria-label="Rubrik lain" className="mt-6 border-t border-line pt-4">
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {categories
              .filter((item) => item.slug !== category.slug)
              .map((item) => (
                <li key={item.slug}>
                  <Link
                    href={categoryPath(item.slug)}
                    className="kicker text-[10px] text-ink-muted hover:text-ink hover:underline"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </header>

      {articles.length === 0 ? (
        <div className="py-12">
          <EmptyState
            title={`Belum ada artikel di ${category.name}`}
            description="Rubrik ini belum punya tulisan terbit. Lihat indeks berita untuk artikel dari rubrik lain."
            action={{ href: "/indeks", label: "Buka indeks" }}
          />
        </div>
      ) : (
        <>
          <section className="grid gap-8 py-8 lg:grid-cols-12 lg:gap-0">
            <div className="lg:col-span-8 lg:pr-10">
              <LeadStory article={lead} />
            </div>
            <aside className="lg:col-span-4 lg:border-l lg:border-line lg:pl-8">
              <div className="border-b border-ink pb-2">
                <h2 className="kicker text-[10px]">Lainnya di rubrik ini</h2>
              </div>
              <div className="mt-4">
                {sidebar.map((article, index) => (
                  <CompactRow key={article.id} article={article} index={index} />
                ))}
              </div>
            </aside>
          </section>

          {grid.length > 0 && (
            <section className="border-t border-line py-9">
              <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
                {grid.map((article, index) => (
                  <StoryCard key={article.id} article={article} variant={index} />
                ))}
              </div>
            </section>
          )}

          <Pagination
            page={page}
            totalPages={totalPages}
            buildHref={(target) =>
              target === 1
                ? categoryPath(category.slug)
                : `${categoryPath(category.slug)}?page=${target}`
            }
          />
        </>
      )}
    </div>
  );
}