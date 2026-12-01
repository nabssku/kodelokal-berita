import Link from "next/link";
import { countByStatus } from "@/lib/mutations";
import { listDashboardArticles } from "@/lib/queries";
import { articlePath, formatDate, formatTime } from "@/lib/site";
import { DeleteArticleForm } from "./delete-article-form";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const query = await searchParams;
  const [articles, counts] = await Promise.all([
    listDashboardArticles(),
    countByStatus(),
  ]);

  return (
    <div>
      {query.ok && (
        <p
          role="status"
          className="mb-5 border-l-4 border-brand bg-subtle px-4 py-3 text-sm text-ink"
        >
          {query.ok === "hapus"
            ? "Artikel sudah dihapus."
            : "Perubahan tersimpan."}
        </p>
      )}
      {query.error && (
        <p
          role="alert"
          className="mb-5 border-l-4 border-accent bg-[#fdf1e8] px-4 py-3 text-sm text-ink"
        >
          {query.error}
        </p>
      )}

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {[
          { label: "Terbit", value: counts.published },
          { label: "Draf", value: counts.draft },
          { label: "Total", value: counts.published + counts.draft },
        ].map((stat) => (
          <div key={stat.label} className="border border-line bg-surface px-4 py-3">
            <p className="kicker text-[10px] text-ink-muted">{stat.label}</p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-ink">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {articles.length === 0 ? (
        <div className="border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
          <h2 className="headline text-lg font-bold">Belum ada artikel</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
            Mulai dengan satu artikel. Setelah terbit, artikel muncul di beranda
            dan sitemap.
          </p>
          <Link
            href="/dashboard/baru"
            className="kicker mt-5 inline-flex h-11 items-center bg-ink px-4 text-[10px] text-paper hover:bg-ink-soft"
          >
            Tulis artikel
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto border border-line bg-surface">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">
              Daftar artikel redaksi beserta status dan tindakan
            </caption>
            <thead>
              <tr className="border-b border-line-strong">
                <th scope="col" className="kicker px-4 py-3 text-[10px] text-ink-muted">
                  Judul
                </th>
                <th scope="col" className="kicker px-4 py-3 text-[10px] text-ink-muted">
                  Rubrik
                </th>
                <th scope="col" className="kicker px-4 py-3 text-[10px] text-ink-muted">
                  Status
                </th>
                <th scope="col" className="kicker px-4 py-3 text-[10px] text-ink-muted">
                  Diubah
                </th>
                <th scope="col" className="kicker px-4 py-3 text-[10px] text-ink-muted">
                  Tindakan
                </th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.id} className="border-b border-line last:border-b-0">
                  <td className="px-4 py-3">
                    <p className="text-sm font-semibold text-ink">
                      {article.title}
                    </p>
                    <p className="kicker mt-1 text-[10px] text-ink-muted">
                      /artikel/{article.slug}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="kicker text-[10px] text-ink-soft">
                      {article.category.name}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`kicker inline-flex items-center gap-1.5 border px-2 py-1 text-[10px] ${
                        article.status === "published"
                          ? "border-brand/40 bg-subtle text-brand-dark"
                          : "border-line-strong bg-elevated text-ink-muted"
                      }`}
                    >
                      {article.status === "published" ? "Terbit" : "Draf"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="kicker text-[10px] whitespace-nowrap text-ink-muted">
                      {formatDate(article.updatedAt)} /{" "}
                      {formatTime(article.updatedAt)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {article.status === "published" && (
                        <Link
                          href={articlePath(article.slug)}
                          className="kicker inline-flex h-9 items-center border border-line-strong px-2.5 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
                        >
                          Lihat
                        </Link>
                      )}
                      <Link
                        href={`/dashboard/${article.id}`}
                        className="kicker inline-flex h-9 items-center border border-line-strong px-2.5 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
                      >
                        Ubah
                      </Link>
                      <DeleteArticleForm id={article.id} title={article.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}