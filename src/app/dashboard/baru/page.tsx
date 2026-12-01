import { listAuthors, listCategories } from "@/lib/queries";
import { ArticleForm } from "../article-form";
import { createArticleAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function NewArticlePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const query = await searchParams;
  const [categories, authors] = await Promise.all([
    listCategories(),
    listAuthors(),
  ]);

  return (
    <div>
      <div className="mb-5">
        <p className="kicker text-[10px] text-accent-dark">Artikel baru</p>
        <h2 className="headline mt-1.5 text-xl font-bold sm:text-2xl">
          Tulis artikel
        </h2>
      </div>

      {query.error && (
        <p
          role="alert"
          className="mb-5 max-w-3xl border-l-4 border-accent bg-[#fdf1e8] px-4 py-3 text-sm text-ink"
        >
          {query.error}
        </p>
      )}

      <ArticleForm
        action={createArticleAction}
        categories={categories}
        authors={authors}
        submitLabel="Terbitkan artikel"
      />
    </div>
  );
}