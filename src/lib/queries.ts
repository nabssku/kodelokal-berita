import { sql } from "./db";
import {
  mapArticle,
  type Article,
  type ArticleRow,
  type Author,
  type Category,
} from "./types";

const ARTICLE_FIELDS = `
  a.id, a.slug, a.title, a.dek, a.body, a.cover_url, a.cover_tone, a.tags,
  a.status, a.is_demo, a.editors_pick, a.reading_minutes, a.published_at, a.updated_at,
  c.slug AS category_slug, c.name AS category_name, c.accent AS category_accent,
  c.kicker AS category_kicker,
  au.slug AS author_slug, au.name AS author_name, au.role AS author_role,
  au.initial AS author_initial
`;

const BASE_JOIN = `
  FROM articles a
  JOIN categories c ON c.id = a.category_id
  JOIN authors au ON au.id = a.author_id
`;

export type ArticleFilters = {
  categorySlug?: string;
  tag?: string;
  authorSlug?: string;
  search?: string;
  limit?: number;
  offset?: number;
  publishedOnly?: boolean;
  excludeSlug?: string;
};

function buildWhere(filters: ArticleFilters) {
  const clauses: string[] = [];
  const params: unknown[] = [];

  if (filters.publishedOnly !== false) {
    clauses.push("a.status = 'published'");
    clauses.push("a.published_at <= now()");
  }
  if (filters.categorySlug) {
    params.push(filters.categorySlug);
    clauses.push(`c.slug = $${params.length}`);
  }
  if (filters.tag) {
    params.push(filters.tag);
    clauses.push(`$${params.length} = ANY(a.tags)`);
  }
  if (filters.authorSlug) {
    params.push(filters.authorSlug);
    clauses.push(`au.slug = $${params.length}`);
  }
  if (filters.excludeSlug) {
    params.push(filters.excludeSlug);
    clauses.push(`a.slug <> $${params.length}`);
  }
  if (filters.search) {
    params.push(`%${filters.search.trim()}%`);
    const idx = params.length;
    clauses.push(
      `(a.title ILIKE $${idx} OR a.dek ILIKE $${idx} OR a.body ILIKE $${idx}
        OR c.name ILIKE $${idx} OR au.name ILIKE $${idx}
        OR EXISTS (SELECT 1 FROM unnest(a.tags) t WHERE t ILIKE $${idx}))`,
    );
  }

  return {
    where: clauses.length ? `WHERE ${clauses.join(" AND ")}` : "",
    params,
  };
}

export async function listArticles(
  filters: ArticleFilters = {},
): Promise<Article[]> {
  const { where, params } = buildWhere(filters);
  const limit = filters.limit ?? 9;
  const offset = filters.offset ?? 0;

  const rows = await sql<ArticleRow>(
    `SELECT ${ARTICLE_FIELDS} ${BASE_JOIN} ${where}
     ORDER BY a.published_at DESC
     LIMIT ${limit} OFFSET ${offset}`,
    params,
  );
  return rows.map(mapArticle);
}

export async function countArticles(
  filters: ArticleFilters = {},
): Promise<number> {
  const { where, params } = buildWhere(filters);
  const rows = await sql<{ total: string }>(
    `SELECT count(*)::text AS total ${BASE_JOIN} ${where}`,
    params,
  );
  return Number(rows[0]?.total ?? 0);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const rows = await sql<ArticleRow>(
    `SELECT ${ARTICLE_FIELDS} ${BASE_JOIN} WHERE a.slug = $1 LIMIT 1`,
    [slug],
  );
  return rows[0] ? mapArticle(rows[0]) : null;
}

export async function getArticleById(id: number): Promise<Article | null> {
  const rows = await sql<ArticleRow>(
    `SELECT ${ARTICLE_FIELDS} ${BASE_JOIN} WHERE a.id = $1 LIMIT 1`,
    [id],
  );
  return rows[0] ? mapArticle(rows[0]) : null;
}

export async function listCategories(): Promise<Category[]> {
  return sql<Category>(
    `SELECT c.id, c.slug, c.name, c.kicker, c.description, c.accent,
       (SELECT count(*) FROM articles a
         WHERE a.category_id = c.id AND a.status = 'published' AND a.published_at <= now())::int AS total
     FROM categories c
     ORDER BY c.sort_order ASC, c.name ASC`,
  );
}

export async function getCategory(slug: string): Promise<Category | null> {
  const rows = await sql<Category>(
    `SELECT c.id, c.slug, c.name, c.kicker, c.description, c.accent,
       (SELECT count(*) FROM articles a
         WHERE a.category_id = c.id AND a.status = 'published' AND a.published_at <= now())::int AS total
     FROM categories c WHERE c.slug = $1 LIMIT 1`,
    [slug],
  );
  return rows[0] ?? null;
}

export async function listAuthors(): Promise<Author[]> {
  return sql<Author>(
    `SELECT au.id, au.slug, au.name, au.role, au.bio, au.initial,
       (SELECT count(*) FROM articles a
         WHERE a.author_id = au.id AND a.status = 'published')::int AS total
     FROM authors au
     ORDER BY au.name ASC`,
  );
}

export async function getAuthor(slug: string): Promise<Author | null> {
  const rows = await sql<Author>(
    `SELECT au.id, au.slug, au.name, au.role, au.bio, au.initial,
       (SELECT count(*) FROM articles a
         WHERE a.author_id = au.id AND a.status = 'published')::int AS total
     FROM authors au WHERE au.slug = $1 LIMIT 1`,
    [slug],
  );
  return rows[0] ?? null;
}

export async function listTags(
  limit = 24,
): Promise<{ tag: string; total: number }[]> {
  return sql<{ tag: string; total: number }>(
    `SELECT t.tag, count(*)::int AS total
     FROM articles a, unnest(a.tags) AS t(tag)
     WHERE a.status = 'published'
     GROUP BY t.tag
     ORDER BY total DESC, t.tag ASC
     LIMIT ${limit}`,
  );
}

export async function listEditorsPicks(
  limit = 3,
  excludeSlug?: string,
): Promise<Article[]> {
  const rows = await sql<ArticleRow>(
    `SELECT ${ARTICLE_FIELDS} ${BASE_JOIN}
     WHERE a.status = 'published' AND a.published_at <= now()
       AND a.editors_pick = true
       ${excludeSlug ? "AND a.slug <> $1" : ""}
     ORDER BY a.published_at DESC LIMIT ${limit}`,
    excludeSlug ? [excludeSlug] : [],
  );
  return rows.map(mapArticle);
}

export async function listRelated(article: Article): Promise<Article[]> {
  const rows = await sql<ArticleRow>(
    `SELECT ${ARTICLE_FIELDS} ${BASE_JOIN}
     WHERE a.status = 'published' AND a.published_at <= now()
       AND a.slug <> $1
       AND (c.slug = $2 OR a.tags && $3::text[])
     ORDER BY (c.slug = $2) DESC, a.published_at DESC
     LIMIT 3`,
    [article.slug, article.category.slug, article.tags],
  );
  return rows.map(mapArticle);
}

export async function listAllSlugs(): Promise<
  { slug: string; updatedAt: string }[]
> {
  const rows = await sql<{ slug: string; updated_at: Date | string }>(
    `SELECT slug, updated_at FROM articles
     WHERE status = 'published' AND published_at <= now()
     ORDER BY published_at DESC`,
  );
  return rows.map((row) => ({
    slug: row.slug,
    updatedAt: new Date(row.updated_at).toISOString(),
  }));
}

export async function listDashboardArticles(): Promise<Article[]> {
  const rows = await sql<ArticleRow>(
    `SELECT ${ARTICLE_FIELDS} ${BASE_JOIN} ORDER BY a.updated_at DESC`,
  );
  return rows.map(mapArticle);
}