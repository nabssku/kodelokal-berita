import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui";
import { listAuthors } from "@/lib/queries";
import { authorPath } from "@/lib/site";
import type { Author } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Penulis",
  description: "Daftar penulis Berita KodeLokal beserta rubrik yang mereka isi.",
  alternates: { canonical: "/penulis" },
};

export default async function AuthorsPage() {
  let authors: Author[] = [];
  try {
    authors = await listAuthors();
  } catch {
    authors = [];
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <div className="pt-6">
        <Breadcrumb items={[{ href: "/", label: "Beranda" }, { label: "Penulis" }]} />
      </div>

      <header className="border-b border-ink pb-5">
        <p className="kicker text-[10px] text-accent-dark">Redaksi</p>
        <h1 className="headline mt-2 text-3xl font-bold sm:text-4xl">
          Penulis
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
          Nama di bawah adalah tokoh contoh untuk demo produk. Setiap halaman
          penulis memuat arsip tulisannya.
        </p>
      </header>

      <ul className="divide-y divide-line">
        {authors.map((author) => (
          <li key={author.id} className="py-6">
            <div className="flex items-start gap-4">
              <span
                aria-hidden
                className="kicker flex h-12 w-12 shrink-0 items-center justify-center bg-subtle text-sm text-brand-dark"
              >
                {author.initial ?? author.name.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0">
                <h2 className="headline text-lg font-semibold">
                  <Link
                    href={authorPath(author.slug)}
                    className="hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4"
                  >
                    {author.name}
                  </Link>
                </h2>
                <p className="kicker mt-1 text-[10px] text-ink-muted">
                  {author.role} / {author.total} artikel
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {author.bio}
                </p>
                <Link
                  href={authorPath(author.slug)}
                  className="kicker mt-3 inline-block text-[10px] text-brand-dark underline decoration-line-strong underline-offset-4 hover:decoration-brand"
                >
                  Lihat arsip
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}