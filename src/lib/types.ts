export type Category = {
  id: number;
  slug: string;
  name: string;
  kicker: string | null;
  description: string | null;
  accent: string;
  total: number;
};

export type Author = {
  id: number;
  slug: string;
  name: string;
  role: string | null;
  bio: string | null;
  initial: string | null;
  total: number;
};

export type Article = {
  id: number;
  slug: string;
  title: string;
  dek: string;
  body: string;
  coverUrl: string | null;
  coverTone: number;
  tags: string[];
  status: "published" | "draft";
  isDemo: boolean;
  editorsPick: boolean;
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
  category: {
    slug: string;
    name: string;
    accent: string;
    kicker: string | null;
  };
  author: {
    slug: string;
    name: string;
    role: string | null;
    initial: string | null;
  };
};

export type ArticleRow = {
  id: number;
  slug: string;
  title: string;
  dek: string;
  body: string;
  cover_url: string | null;
  cover_tone: number;
  tags: string[] | null;
  status: "published" | "draft";
  is_demo: boolean;
  editors_pick: boolean;
  reading_minutes: number;
  published_at: Date | string;
  updated_at: Date | string;
  category_slug: string;
  category_name: string;
  category_accent: string;
  category_kicker: string | null;
  author_slug: string;
  author_name: string;
  author_role: string | null;
  author_initial: string | null;
};

export function mapArticle(row: ArticleRow): Article {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    dek: row.dek,
    body: row.body,
    coverUrl: row.cover_url,
    coverTone: row.cover_tone ?? 0,
    tags: row.tags ?? [],
    status: row.status,
    isDemo: row.is_demo,
    editorsPick: row.editors_pick,
    readingMinutes: row.reading_minutes,
    publishedAt: new Date(row.published_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
    category: {
      slug: row.category_slug,
      name: row.category_name,
      accent: row.category_accent,
      kicker: row.category_kicker,
    },
    author: {
      slug: row.author_slug,
      name: row.author_name,
      role: row.author_role,
      initial: row.author_initial,
    },
  };
}