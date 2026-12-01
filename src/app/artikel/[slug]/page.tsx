import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ArticleBody, TagList } from "@/components/article-body";
import { ArticleMeta, CategoryTag, CoverPlate, DemoMark } from "@/components/cover-plate";
import { StoryCard } from "@/components/article-card";
import { Breadcrumb, SectionHeading } from "@/components/ui";
import { ShareBar } from "@/components/share-bar";
import { getArticleBySlug, listRelated } from "@/lib/queries";
import {
  absoluteUrl,
  articlePath,
  authorPath,
  categoryPath,
  clamp,
  formatDate,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

export const dynamic = "force-dynamic";

const loadArticle = cache(async (slug: string) => getArticleBySlug(slug));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await loadArticle(slug);

  if (!article || article.status !== "published") {
    notFound();
  }

  const description = clamp(article.dek, 158);
  const ogImage =
    article.coverUrl ??
    `/api/og?title=${encodeURIComponent(article.title)}&kicker=${encodeURIComponent(article.category.name)}`;

  return {
    title: article.title,
    description,
    alternates: { canonical: articlePath(article.slug) },
    openGraph: {
      type: "article",
      title: article.title,
      description,
      url: absoluteUrl(articlePath(article.slug)),
      siteName: SITE_NAME,
      locale: "id_ID",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      section: article.category.name,
      tags: article.tags,
      images: [{ url: ogImage, width: 1200, height: 630, alt: article.title }],
      authors: [article.author.name],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await loadArticle(slug);

  if (!article || article.status !== "published") {
    notFound();
  }

  let related: Awaited<ReturnType<typeof listRelated>> = [];
  try {
    related = await listRelated(article);
  } catch {
    related = [];
  }

  const url = absoluteUrl(articlePath(article.slug));
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: article.title,
      description: article.dek,
      image: [
        article.coverUrl ?? absoluteUrl(`/api/og?title=${encodeURIComponent(article.title)}&kicker=${encodeURIComponent(article.category.name)}`),
      ],
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      inLanguage: "id-ID",
      articleSection: article.category.name,
      keywords: article.tags.join(", "),
      isAccessibleForFree: true,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      author: {
        "@type": "Person",
        name: article.author.name,
        url: absoluteUrl(authorPath(article.author.slug)),
      },
      publisher: {
        "@type": "Organization",
        name: "KodeLokal",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/brand/icon-512.png"),
          width: 512,
          height: 512,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: article.category.name,
          item: absoluteUrl(categoryPath(article.category.slug)),
        },
        {
          "@type": "ListItem",
          position: 3,
          name: article.title,
          item: url,
        },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-6">
        <Breadcrumb
          items={[
            { href: "/", label: "Beranda" },
            {
              href: categoryPath(article.category.slug),
              label: article.category.name,
            },
            { label: article.title },
          ]}
        />
      </div>

      <div className="grid gap-10 pb-12 lg:grid-cols-12">
        <article className="lg:col-span-8 lg:col-start-2">
          <header>
            <div className="flex flex-wrap items-center gap-3">
              <CategoryTag category={article.category} />
              {article.isDemo && <DemoMark />}
            </div>

            <h1 className="headline mt-3 text-[2rem] leading-[1.1] font-bold sm:text-[2.6rem] lg:text-[3rem]">
              {article.title}
            </h1>

            <p className="dek mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {article.dek}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-line py-3">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="kicker flex h-9 w-9 items-center justify-center bg-ink text-[11px] text-paper"
                >
                  {article.author.initial ??
                    article.author.name.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <Link
                    href={authorPath(article.author.slug)}
                    className="text-sm font-semibold text-ink hover:underline hover:decoration-accent hover:underline-offset-4"
                  >
                    {article.author.name}
                  </Link>
                  <p className="kicker mt-0.5 text-[10px] text-ink-muted">
                    {article.author.role}
                  </p>
                </div>
              </div>
              <ArticleMeta article={article} />
            </div>
          </header>

          <CoverPlate
            article={article}
            priority
            className="mt-6 aspect-[16/9] w-full border border-line"
            sizes="(min-width: 1024px) 66vw, 100vw"
          />
          {!article.coverUrl && (
            <p className="kicker mt-2 text-[10px] text-ink-muted">
              Ilustrasi: plat editorial Berita KodeLokal
            </p>
          )}

          <div className="mt-8">
            <ArticleBody body={article.body} />
          </div>

          <div className="mt-9 border-t border-line pt-5">
            <p className="kicker mb-3 text-[10px] text-ink-muted">Tag</p>
            <TagList tags={article.tags} />
          </div>

          {article.isDemo && (
            <div className="mt-8 border-l-2 border-accent bg-elevated px-4 py-3">
              <p className="kicker text-[10px] text-accent-dark">Catatan demo</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                Artikel ini contoh untuk memperlihatkan alur redaksi, bukan
                laporan jurnalistik. Nama penulis dan narasumber adalah fiktif.
                Diperbarui {formatDate(article.updatedAt)}.
              </p>
            </div>
          )}

          <div className="mt-8 border border-line bg-surface p-5">
            <div className="flex items-start gap-4">
              <span
                aria-hidden
                className="kicker flex h-12 w-12 shrink-0 items-center justify-center bg-subtle text-sm text-brand-dark"
              >
                {article.author.initial ??
                  article.author.name.slice(0, 2).toUpperCase()}
              </span>
              <div>
                <p className="kicker text-[10px] text-ink-muted">Penulis</p>
                <h2 className="mt-1 text-base font-semibold">
                  <Link
                    href={authorPath(article.author.slug)}
                    className="hover:underline hover:decoration-accent hover:underline-offset-4"
                  >
                    {article.author.name}
                  </Link>
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {article.author.role}. Menulis untuk Berita KodeLokal.
                </p>
                <Link
                  href={authorPath(article.author.slug)}
                  className="kicker mt-3 inline-block text-[10px] text-brand-dark underline decoration-line-strong underline-offset-4 hover:decoration-brand"
                >
                  Semua tulisan {article.author.name}
                </Link>
              </div>
            </div>
          </div>
        </article>

        <aside className="lg:col-span-2">
          <div className="lg:sticky lg:top-6">
            <p className="kicker mb-2 text-[10px] text-ink-muted">Tautan artikel</p>
            <ShareBar url={url} title={article.title} />
            <div className="mt-6 hidden border-t border-line pt-4 lg:block">
              <p className="kicker text-[10px] text-ink-muted">Rubrik</p>
              <Link
                href={categoryPath(article.category.slug)}
                className="mt-1 block text-sm font-semibold hover:underline hover:decoration-accent hover:underline-offset-4"
              >
                {article.category.name}
              </Link>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {article.readingMinutes} menit baca
              </p>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line-strong py-10">
          <SectionHeading
            kicker="Lanjut baca"
            title="Terkait rubrik ini"
            href={categoryPath(article.category.slug)}
            linkLabel={`Semua ${article.category.name}`}
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <StoryCard key={item.id} article={item} variant={index + 1} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}