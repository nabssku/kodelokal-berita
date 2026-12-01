import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleById, listAuthors, listCategories } from "@/lib/queries";
import { articlePath, formatDate } from "@/lib/site";
import { ArticleForm } from "../article-form";
import { updateArticleAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const articleId = Number(id);
  if (!Number.isFinite(articleId)) notFound();

  const [article, categories, authors] = await Promise.all([
    getArticleById(articleId),
    listCategories(),
    listAuthors(),
  ]);

  if (!article) notFound();

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="kicker text-[10px] text-accent-dark">Ubah artikel</p>
          <h2 className="headline mt-1.5 text-xl font-bold sm:text-2xl">
            {article.title}
          </h2>
          <p className="kicker mt-2 text-[10px] text-ink-muted">
            Diperbarui {formatDate(article.updatedAt)}
          </p>
        </div>
        {article.status === "published" && (
          <Link
            href={articlePath(article.slug)}
            className="kicker inline-flex h-10 items-center border border-line-strong px-3 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
          >
            Lihat di situs
          </Link>
        )}
      </div>

      {query.ok && (
        <p
          role="status"
          className="mb-5 max-w-3xl border-l-4 border-brand bg-subtle px-4 py-3 text-sm text-ink"
        >
          Perubahan tersimpan.
        </p>
      )}
      {query.error && (
        <p
          role="alert"
          className="mb-5 max-w-3xl border-l-4 border-accent bg-[#fdf1e8] px-4 py-3 text-sm text-ink"
        >
          {query.error}
        </p>
      )}

      <ArticleForm
        action={updateArticleAction}
        categories={categories}
        authors={authors}
        article={article}
        submitLabel="Simpan perubahan"
      />
    </div>
  );
}