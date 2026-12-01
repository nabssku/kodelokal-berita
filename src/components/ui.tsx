import Link from "next/link";

export function SectionHeading({
  kicker,
  title,
  href,
  linkLabel = "Lihat semua",
}: {
  kicker: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-3">
      <div>
        <p className="kicker text-[10px] text-accent-dark">{kicker}</p>
        <h2 className="headline mt-1.5 text-2xl font-bold sm:text-[1.75rem]">
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className="kicker text-[10px] text-ink-soft underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-accent"
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export function Pagination({
  page,
  totalPages,
  buildHref,
}: {
  page: number;
  totalPages: number;
  buildHref: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  );

  return (
    <nav
      aria-label="Halaman"
      className="mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-6"
    >
      {page > 1 ? (
        <Link
          href={buildHref(page - 1)}
          className="kicker h-10 border border-line-strong px-3 leading-10 text-ink-soft hover:border-ink hover:text-ink"
        >
          Sebelumnya
        </Link>
      ) : (
        <span
          aria-disabled
          className="kicker h-10 border border-line px-3 leading-10 text-line-strong"
        >
          Sebelumnya
        </span>
      )}

      <span className="kicker px-1 text-ink-muted">Hal.</span>

      {pages.map((p, index) => {
        const previous = pages[index - 1];
        const gap = previous && p - previous > 1;
        return (
          <span key={p} className="flex items-center gap-2">
            {gap && (
              <span aria-hidden className="kicker text-line-strong">
                …
              </span>
            )}
            {p === page ? (
              <span
                aria-current="page"
                className="kicker flex h-10 min-w-10 items-center justify-center bg-ink px-3 text-paper"
              >
                {p}
              </span>
            ) : (
              <Link
                href={buildHref(p)}
                className="kicker flex h-10 min-w-10 items-center justify-center border border-line-strong px-3 text-ink-soft hover:border-ink hover:text-ink"
              >
                {p}
              </Link>
            )}
          </span>
        );
      })}

      {page < totalPages ? (
        <Link
          href={buildHref(page + 1)}
          className="kicker h-10 border border-line-strong px-3 leading-10 text-ink-soft hover:border-ink hover:text-ink"
        >
          Berikutnya
        </Link>
      ) : (
        <span
          aria-disabled
          className="kicker h-10 border border-line px-3 leading-10 text-line-strong"
        >
          Berikutnya
        </span>
      )}
    </nav>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="border border-dashed border-line-strong bg-surface px-6 py-14 text-center">
      <p className="kicker text-[10px] text-accent-dark">Kosong</p>
      <h2 className="headline mt-2 text-xl font-bold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
        {description}
      </p>
      {action && (
        <Link
          href={action.href}
          className="kicker mt-6 inline-flex h-11 items-center bg-ink px-4 text-[10px] text-paper hover:bg-ink-soft"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}

export function Breadcrumb({
  items,
}: {
  items: { href?: string; label: string }[];
}) {
  return (
    <nav aria-label="Remah roti" className="mb-5">
      <ol className="kicker flex flex-wrap items-center gap-2 text-[10px] text-ink-muted">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden className="text-line-strong">
                /
              </span>
            )}
            {item.href ? (
              <Link href={item.href} className="hover:text-ink hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}