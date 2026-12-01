import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/types";
import { categoryPath, formatDate, formatTime } from "@/lib/site";

export function CategoryTag({
  category,
  tone = "solid",
}: {
  category: Article["category"];
  tone?: "solid" | "plain";
}) {
  return (
    <Link
      href={categoryPath(category.slug)}
      className={
        tone === "solid"
          ? "kicker inline-flex items-center gap-1.5 text-accent-dark hover:text-accent"
          : "kicker text-ink-muted hover:text-ink"
      }
    >
      <span
        aria-hidden
        className="inline-block h-[7px] w-[7px] shrink-0"
        style={{ backgroundColor: category.accent }}
      />
      {category.name}
    </Link>
  );
}

/**
 * Plat gambar editorial. Kalau artikel punya foto (mis. dari Cloudinary),
 * foto dipakai. Kalau belum, komposisi SVG dibuat dari warna rubrik supaya
 * tidak ada kotak kosong dan tidak perlu gambar eksternal.
 */
export function CoverPlate({
  article,
  variant = 0,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
  className = "",
}: {
  article: Article;
  variant?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const accent = article.category.accent;

  return (
    <div className={`plate ${className}`}>
      {article.coverUrl ? (
        <Image
          src={article.coverUrl}
          alt={`Ilustrasi untuk artikel ${article.title}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <PlateArt accent={accent} variant={(variant + article.coverTone) % 4} />
      )}
    </div>
  );
}

function PlateArt({ accent, variant }: { accent: string; variant: number }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{
        backgroundImage: `linear-gradient(148deg, ${accent} 0%, ${shade(accent, -18)} 58%, #102a43 100%)`,
      }}
    >
      <svg
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        role="presentation"
      >
        <defs>
          <pattern id={`plate-dots-${variant}`} width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.15" fill="#ffffff" fillOpacity="0.34" />
          </pattern>
        </defs>
        <rect
          x="14"
          y="14"
          width="372"
          height="232"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.16"
        />
        {variant === 0 && (
          <g fill="none" stroke="#ffffff" strokeOpacity="0.34">
            <circle cx="330" cy="210" r="150" strokeWidth="1" />
            <circle cx="330" cy="210" r="108" strokeWidth="1" />
            <circle cx="330" cy="210" r="66" strokeWidth="1" />
            <circle cx="330" cy="210" r="24" fill="#ffffff" fillOpacity="0.16" />
            <path d="M28 32h96" strokeWidth="2" />
          </g>
        )}
        {variant === 0 && (
          <rect x="26" y="180" width="96" height="46" fill={`url(#plate-dots-${variant})`} />
        )}
        {variant === 1 && (
          <g stroke="#ffffff" strokeOpacity="0.3" strokeWidth="2">
            {Array.from({ length: 9 }).map((_, i) => (
              <path key={i} d={`M${-60 + i * 46} 300 L${120 + i * 46} -40`} />
            ))}
            <rect
              x="232"
              y="150"
              width="132"
              height="86"
              fill="#ffffff"
              fillOpacity="0.14"
              stroke="none"
            />
          </g>
        )}
        {variant === 1 && (
          <rect x="26" y="176" width="70" height="54" fill={`url(#plate-dots-${variant})`} />
        )}
        {variant === 2 && (
          <g>
            <rect
              x="0"
              y="176"
              width="400"
              height="84"
              fill="#102a43"
              fillOpacity="0.45"
            />
            <g fill="#ffffff" fillOpacity="0.5">
              {Array.from({ length: 8 }).map((_, i) => (
                <rect key={i} x={22 + i * 20} y={200} width="9" height="36" />
              ))}
            </g>
            <circle
              cx="96"
              cy="96"
              r="56"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <rect x="258" y="56" width="116" height="60" fill={`url(#plate-dots-${variant})`} />
          </g>
        )}
        {variant === 3 && (
          <g>
            <path
              d="M0 210 L140 70 L280 210 Z"
              fill="#ffffff"
              fillOpacity="0.13"
            />
            <path
              d="M120 260 L260 120 L400 260 Z"
              fill="#102a43"
              fillOpacity="0.28"
            />
            <g stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1">
              <path d="M20 40h84" />
              <path d="M20 52h44" />
            </g>
            <rect x="26" y="150" width="104" height="60" fill={`url(#plate-dots-${variant})`} />
          </g>
        )}
      </svg>
    </div>
  );
}

function shade(hex: string, percent: number): string {
  const value = hex.replace("#", "");
  const num = parseInt(value, 16);
  const amt = Math.round(2.55 * percent);
  const r = Math.max(0, Math.min(255, (num >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00ff) + amt));
  const b = Math.max(0, Math.min(255, (num & 0x0000ff) + amt));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function ArticleMeta({
  article,
  showTime = true,
}: {
  article: Article;
  showTime?: boolean;
}) {
  return (
    <p className="kicker flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-muted">
      <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
      {showTime && (
        <>
          <span aria-hidden className="text-line-strong">
            /
          </span>
          <span>{formatTime(article.publishedAt)} WIB</span>
        </>
      )}
      <span aria-hidden className="text-line-strong">
        /
      </span>
      <span>{article.readingMinutes} menit baca</span>
    </p>
  );
}

export function DemoMark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`kicker inline-flex items-center gap-1.5 border border-line-strong bg-surface px-2 py-1 text-ink-muted ${
        compact ? "text-[10px]" : ""
      }`}
      title="Isi artikel ini contoh untuk demo produk"
    >
      <span aria-hidden className="h-1 w-1 bg-accent" />
      Demo
    </span>
  );
}