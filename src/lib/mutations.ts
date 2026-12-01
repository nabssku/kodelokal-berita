import { sql } from "./db";
import { readingTime, slugify } from "./site";

export type ArticleInput = {
  title: string;
  dek: string;
  body: string;
  categoryId: number;
  authorId: number;
  tags: string[];
  coverUrl: string | null;
  status: "draft" | "published";
  editorsPick: boolean;
  isDemo: boolean;
};

async function uniqueSlug(base: string, ignoreId?: number): Promise<string> {
  const root = slugify(base) || `artikel-${Date.now()}`;
  let candidate = root;
  let counter = 1;

  for (;;) {
    const rows = await sql<{ id: number }>(
      `SELECT id FROM articles WHERE slug = $1 LIMIT 1`,
      [candidate],
    );
    const clash = rows[0];
    if (!clash || clash.id === ignoreId) return candidate;
    counter += 1;
    candidate = `${root}-${counter}`;
    if (counter > 40) return `${root}-${Date.now()}`;
  }
}

export async function createArticle(input: ArticleInput): Promise<number> {
  const slug = await uniqueSlug(input.title);
  const rows = await sql<{ id: number }>(
    `INSERT INTO articles
       (slug, title, dek, body, cover_url, cover_tone, category_id, author_id, tags,
        status, is_demo, editors_pick, reading_minutes, published_at, updated_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13, now(), now())
     RETURNING id`,
    [
      slug,
      input.title,
      input.dek,
      input.body,
      input.coverUrl,
      Math.floor(Math.random() * 4),
      input.categoryId,
      input.authorId,
      input.tags,
      input.status,
      input.isDemo,
      input.editorsPick,
      readingTime(input.body),
    ],
  );
  return rows[0].id;
}

export async function updateArticle(
  id: number,
  input: ArticleInput,
): Promise<void> {
  const slug = await uniqueSlug(input.title, id);
  await sql(
    `UPDATE articles SET
       slug = $2, title = $3, dek = $4, body = $5, cover_url = $6,
       category_id = $7, author_id = $8, tags = $9, status = $10,
       is_demo = $11, editors_pick = $12, reading_minutes = $13,
       published_at = CASE WHEN $10 = 'published' AND status <> 'published' THEN now() ELSE published_at END,
       updated_at = now()
     WHERE id = $1`,
    [
      id,
      slug,
      input.title,
      input.dek,
      input.body,
      input.coverUrl,
      input.categoryId,
      input.authorId,
      input.tags,
      input.status,
      input.isDemo,
      input.editorsPick,
      readingTime(input.body),
    ],
  );
}

export async function deleteArticle(id: number): Promise<void> {
  await sql(`DELETE FROM articles WHERE id = $1`, [id]);
}

export async function countByStatus(): Promise<{
  published: number;
  draft: number;
}> {
  const rows = await sql<{ status: string; total: string }>(
    `SELECT status, count(*)::text AS total FROM articles GROUP BY status`,
  );
  const result = { published: 0, draft: 0 };
  for (const row of rows) {
    if (row.status === "published") result.published = Number(row.total);
    if (row.status === "draft") result.draft = Number(row.total);
  }
  return result;
}