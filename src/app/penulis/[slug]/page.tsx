import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryCard } from "@/components/article-card";
import { Breadcrumb, EmptyState } from "@/components/ui";
import { getAuthor, listArticles } from "@/lib/queries";
import { authorPath, SITE_NAME } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = await getAuthor(slug);
  if (!author) notFound();

  return {
    title: author.name,
    description: `${author.name}, ${author.role} di ${SITE_NAME}. ${author.bio ?? ""}`.trim(),
    alternates: { canonical: authorPath(author.slug) },
    openGraph: {
      title: author.name,
      description: `${author.role} di ${SITE_NAME}.`,
      url: authorPath(author.slug),
      type: "profile",
    },
  };
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = await getAuthor(slug);
  if (!author) notFound();

  const articles = await listArticles({
    authorSlug: author.slug,
    limit: 18,
  });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <div className="pt-6">
        <Breadcrumb
          items={[
            { href: "/", label: "Beranda" },
            { href: "/penulis", label: "Penulis" },
            { label: author.name },
          ]}
        />
      </div>

      <header className="grid gap-6 border-b border-ink pb-6 sm:grid-cols-[auto_1fr] sm:items-start">
        <span
          aria-hidden
          className="kicker flex h-16 w-16 items-center justify-center bg-ink text-lg text-paper"
        >
          {author.initial ?? author.name.slice(0, 2).toUpperCase()}
        </span>
        <div>
          <p className="kicker text-[10px] text-accent-dark">{author.role}</p>
          <h1 className="headline mt-1.5 text-3xl font-bold sm:text-4xl">
            {author.name}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
            {author.bio}
          </p>
          <p className="kicker mt-3 text-[10px] text-ink-muted">
            {author.total} artikel terbit
          </p>
        </div>
      </header>

      {articles.length === 0 ? (
        <div className="py-10">
          <EmptyState
            title="Belum ada tulisan"
            description="Penulis ini belum punya artikel terbit."
            action={{ href: "/penulis", label: "Kembali ke daftar penulis" }}
          />
        </div>
      ) : (
        <section className="grid gap-x-8 gap-y-9 py-9 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <StoryCard key={article.id} article={article} variant={index} />
          ))}
        </section>
      )}
    </div>
  );
}