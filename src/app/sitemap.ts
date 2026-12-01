import type { MetadataRoute } from "next";
import {
  listAllSlugs,
  listAuthors,
  listCategories,
  listTags,
} from "@/lib/queries";
import {
  absoluteUrl,
  articlePath,
  authorPath,
  categoryPath,
  SITE_URL,
  tagPath,
} from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE_URL}/indeks`, changeFrequency: "hourly", priority: 0.8 },
    { url: `${SITE_URL}/penulis`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${SITE_URL}/tentang`, changeFrequency: "monthly", priority: 0.3 },
  ];

  try {
    const [articles, categories, authors, tags] = await Promise.all([
      listAllSlugs(),
      listCategories(),
      listAuthors(),
      listTags(50),
    ]);

    return [
      ...staticRoutes,
      ...articles.map((article) => ({
        url: absoluteUrl(articlePath(article.slug)),
        lastModified: new Date(article.updatedAt),
        changeFrequency: "daily" as const,
        priority: 0.9,
      })),
      ...categories.map((category) => ({
        url: absoluteUrl(categoryPath(category.slug)),
        changeFrequency: "daily" as const,
        priority: 0.6,
      })),
      ...authors.map((author) => ({
        url: absoluteUrl(authorPath(author.slug)),
        changeFrequency: "weekly" as const,
        priority: 0.4,
      })),
      ...tags.map((tag) => ({
        url: absoluteUrl(tagPath(tag.tag)),
        changeFrequency: "weekly" as const,
        priority: 0.3,
      })),
    ];
  } catch {
    return staticRoutes;
  }
}