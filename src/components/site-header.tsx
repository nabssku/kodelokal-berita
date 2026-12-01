import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/types";
import { formatDate, SITE_TAGLINE } from "@/lib/site";

const NAV_FALLBACK: Pick<Category, "slug" | "name" | "accent">[] = [
  { slug: "teknologi", name: "Teknologi", accent: "#3592d4" },
  { slug: "ekonomi", name: "Ekonomi", accent: "#1d6fa8" },
  { slug: "pendidikan", name: "Pendidikan", accent: "#ea6c1f" },
  { slug: "budaya", name: "Budaya", accent: "#c95511" },
  { slug: "kota", name: "Kota", accent: "#143a59" },
  { slug: "gaya-hidup", name: "Gaya Hidup", accent: "#f5a623" },
];

export function SiteHeader({ categories }: { categories: Category[] }) {
  const nav = categories.length > 0 ? categories : NAV_FALLBACK;
  const today = formatDate(new Date());

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <p className="kicker text-[10px] text-ink-muted">
          <time dateTime={new Date().toISOString()}>{today}</time>
          <span aria-hidden className="mx-2 text-line-strong">
            /
          </span>
          <span className="hidden sm:inline">Edisi digital</span>
          <span className="sm:hidden">Demo</span>
        </p>
        <div className="flex items-center gap-4">
          <span className="kicker hidden text-[10px] text-ink-muted sm:inline">
            Demo produk, bukan laporan jurnalistik
          </span>
          <Link
            href="/masuk"
            className="kicker text-[10px] text-brand-dark underline decoration-line-strong underline-offset-4 hover:decoration-brand"
          >
            Masuk redaksi
          </Link>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-6 md:py-5">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/brand/logo-full-light.png"
              alt="KodeLokal, Mitra Digital Anda"
              width={931}
              height={358}
              priority
              className="h-8 w-auto sm:h-10"
            />
            <span className="hidden border-l border-line pl-3 lg:block">
              <span className="kicker block text-[10px] text-ink-muted">
                Berita KodeLokal
              </span>
              <span className="mt-1 block text-xs text-ink-soft">
                {SITE_TAGLINE}
              </span>
            </span>
          </Link>

          <form
            action="/cari"
            role="search"
            className="flex w-full max-w-sm items-center border border-line-strong bg-elevated focus-within:border-brand sm:w-auto"
          >
            <label htmlFor="q" className="sr-only">
              Cari berita
            </label>
            <input
              id="q"
              name="q"
              type="search"
              placeholder="Cari kata kunci"
              autoComplete="off"
              className="h-10 w-full bg-transparent px-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none sm:w-56"
            />
            <button
              type="submit"
              className="kicker h-10 shrink-0 border-l border-line-strong px-3 text-[10px] text-ink-soft hover:bg-subtle hover:text-ink"
            >
              Cari
            </button>
          </form>
        </div>
      </div>

      <nav aria-label="Rubrik" className="border-t border-line bg-paper">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="nav-strip flex items-stretch gap-1 overflow-x-auto">
            <Link
              href="/indeks"
              className="kicker flex h-11 shrink-0 items-center border-b-2 border-transparent px-3 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
            >
              Indeks
            </Link>
            {nav.map((category) => (
              <Link
                key={category.slug}
                href={`/rubrik/${category.slug}`}
                className="kicker group flex h-11 shrink-0 items-center gap-2 border-b-2 border-transparent px-3 text-[10px] text-ink-soft hover:border-current hover:text-ink"
                style={{ color: undefined }}
              >
                <span
                  aria-hidden
                  className="h-[7px] w-[7px]"
                  style={{ backgroundColor: category.accent }}
                />
                {category.name}
              </Link>
            ))}
            <Link
              href="/tentang"
              className="kicker ml-auto hidden h-11 shrink-0 items-center border-b-2 border-transparent px-3 text-[10px] text-ink-muted hover:border-ink hover:text-ink md:flex"
            >
              Tentang
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}