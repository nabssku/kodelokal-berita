export const SITE_NAME = "Berita KodeLokal";
export const SITE_TAGLINE = "Jurnal warga, dari halaman ke halaman";
export const SITE_DESCRIPTION =
  "Berita KodeLokal merangkum kabar teknologi, ekonomi, pendidikan, budaya, dan kota dalam bahasa yang tenang dan mudah dibaca.";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://berita.kodelokal.store"
).replace(/\/$/, "");

export const DEMO_NOTICE =
  "Situs ini demo produk. Semua artikel, nama penulis, dan peristiwa adalah contoh.";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

const shortDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

const timeFormatter = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Asia/Jakarta",
});

export function formatDate(value: string | Date): string {
  return dateFormatter.format(new Date(value));
}

export function formatShortDate(value: string | Date): string {
  return shortDateFormatter.format(new Date(value));
}

export function formatTime(value: string | Date): string {
  return timeFormatter.format(new Date(value)).replace(":", ".");
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function articlePath(slug: string): string {
  return `/artikel/${slug}`;
}

export function categoryPath(slug: string): string {
  return `/rubrik/${slug}`;
}

export function tagPath(tag: string): string {
  return `/tag/${encodeURIComponent(tag)}`;
}

export function authorPath(slug: string): string {
  return `/penulis/${slug}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

/** Kata kunci panjang untuk meta description bila dek terlalu panjang. */
export function clamp(value: string, max: number): string {
  if (value.length <= max) return value;
  const cut = value.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 40 ? lastSpace : max - 1)}…`;
}

export function readingTime(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}