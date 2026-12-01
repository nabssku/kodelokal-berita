import Link from "next/link";
import type { Article, Author, Category } from "@/lib/types";

const inputClass =
  "mt-1.5 w-full border border-line-strong bg-surface px-3 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-brand focus:outline-none";
const labelClass = "kicker block text-[10px] text-ink-soft";

export function ArticleForm({
  action,
  categories,
  authors,
  article,
  submitLabel,
}: {
  action: (formData: FormData) => Promise<void>;
  categories: Category[];
  authors: Author[];
  article?: Article;
  submitLabel: string;
}) {
  return (
    <form action={action} className="max-w-3xl">
      {article && <input type="hidden" name="id" value={article.id} />}

      <div className="border border-line bg-surface p-5 sm:p-6">
        <div>
          <label htmlFor="title" className={labelClass}>
            Judul
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            minLength={8}
            defaultValue={article?.title ?? ""}
            placeholder="Contoh: Warga Kelurahan Sukamaju buka kelas sensor air"
            className={inputClass}
          />
        </div>

        <div className="mt-5">
          <label htmlFor="dek" className={labelClass}>
            Dek (ringkasan satu paragraf)
          </label>
          <textarea
            id="dek"
            name="dek"
            required
            minLength={10}
            rows={3}
            defaultValue={article?.dek ?? ""}
            className={inputClass}
          />
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="category_id" className={labelClass}>
              Rubrik
            </label>
            <select
              id="category_id"
              name="category_id"
              required
              defaultValue={article ? String(findCategoryId(categories, article.category.slug)) : ""}
              className={inputClass}
            >
              <option value="">Pilih rubrik</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="author_id" className={labelClass}>
              Penulis
            </label>
            <select
              id="author_id"
              name="author_id"
              required
              defaultValue={article ? String(findAuthorId(authors, article.author.slug)) : ""}
              className={inputClass}
            >
              <option value="">Pilih penulis</option>
              {authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5">
          <label htmlFor="tags" className={labelClass}>
            Tag (pisahkan dengan koma, maksimal 8)
          </label>
          <input
            id="tags"
            name="tags"
            type="text"
            defaultValue={article?.tags.join(", ") ?? ""}
            placeholder="teknologi warga, sensor, air"
            className={inputClass}
          />
        </div>

        <div className="mt-5">
          <label htmlFor="cover_url" className={labelClass}>
            URL gambar (opsional, mis. Cloudinary)
          </label>
          <input
            id="cover_url"
            name="cover_url"
            type="url"
            defaultValue={article?.coverUrl ?? ""}
            placeholder="https://res.cloudinary.com/..."
            className={inputClass}
          />
          <p className="mt-1.5 text-xs text-ink-muted">
            Kosongkan untuk memakai plat ilustrasi otomatis dari warna rubrik.
          </p>
        </div>

        <div className="mt-5">
          <label htmlFor="body" className={labelClass}>
            Isi artikel
          </label>
          <textarea
            id="body"
            name="body"
            required
            minLength={40}
            rows={18}
            defaultValue={article?.body ?? ""}
            className={`${inputClass} font-mono text-[13px] leading-relaxed`}
          />
          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
            Pisahkan paragraf dengan satu baris kosong. Awali subjudul dengan
            <code className="mx-1 bg-elevated px-1">## </code>
            dan kutipan dengan
            <code className="mx-1 bg-elevated px-1">&gt; </code>.
          </p>
        </div>

        <div className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
          <div>
            <label htmlFor="status" className={labelClass}>
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={article?.status ?? "published"}
              className={inputClass}
            >
              <option value="published">Terbit</option>
              <option value="draft">Draf</option>
            </select>
          </div>

          <div className="flex flex-col justify-end gap-2">
            <label className="flex items-center gap-2 text-sm text-ink-soft">
              <input
                type="checkbox"
                name="is_demo"
                defaultChecked={article ? article.isDemo : true}
                className="h-4 w-4 accent-[#3592d4]"
              />
              Tandai sebagai artikel demo
            </label>
            <label className="flex items-center gap-2 text-sm text-ink-soft">
              <input
                type="checkbox"
                name="editors_pick"
                defaultChecked={article?.editorsPick ?? false}
                className="h-4 w-4 accent-[#3592d4]"
              />
              Masukkan pilihan redaksi
            </label>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="kicker inline-flex h-11 items-center bg-ink px-5 text-[10px] text-paper hover:bg-ink-soft"
        >
          {submitLabel}
        </button>
        <Link
          href="/dashboard"
          className="kicker inline-flex h-11 items-center border border-line-strong px-4 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}

function findCategoryId(categories: Category[], slug: string): number {
  return categories.find((item) => item.slug === slug)?.id ?? 0;
}

function findAuthorId(authors: Author[], slug: string): number {
  return authors.find((item) => item.slug === slug)?.id ?? 0;
}