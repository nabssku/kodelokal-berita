import Link from "next/link";
import type { Article } from "@/lib/types";
import { articlePath, formatDate, formatTime } from "@/lib/site";
import { ArticleMeta, CategoryTag, CoverPlate } from "./cover-plate";

export function LeadStory({
  article,
  level = 2,
}: {
  article: Article;
  level?: 1 | 2;
}) {
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <article className="group">
      <Link href={articlePath(article.slug)} className="block">
        <CoverPlate
          article={article}
          priority
          className="aspect-[16/10] w-full border border-line"
          sizes="(min-width: 1024px) 62vw, 100vw"
        />
      </Link>
      <div className="mt-4">
        <CategoryTag category={article.category} />
        <Heading className="headline mt-2 text-[1.75rem] leading-[1.12] font-bold sm:text-4xl lg:text-[2.6rem]">
          <Link
            href={articlePath(article.slug)}
            className="decoration-accent decoration-2 underline-offset-4 hover:underline"
          >
            {article.title}
          </Link>
        </Heading>
        <p className="dek mt-3 max-w-2xl text-[0.975rem] leading-relaxed text-ink-soft">
          {article.dek}
        </p>
        <div className="mt-4">
          <ArticleMeta article={article} />
        </div>
      </div>
    </article>
  );
}

export function StoryCard({
  article,
  variant = 0,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw",
}: {
  article: Article;
  variant?: number;
  sizes?: string;
}) {
  return (
    <article className="flex flex-col">
      <Link href={articlePath(article.slug)} className="block">
        <CoverPlate
          article={article}
          variant={variant}
          className="aspect-[3/2] w-full border border-line"
          sizes={sizes}
        />
      </Link>
      <div className="mt-3 flex flex-1 flex-col">
        <CategoryTag category={article.category} />
        <h3 className="headline mt-1.5 text-lg leading-snug font-semibold">
          <Link
            href={articlePath(article.slug)}
            className="decoration-accent decoration-2 underline-offset-4 hover:underline"
          >
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
          {article.dek}
        </p>
        <p className="kicker mt-auto pt-3 text-ink-muted">
          <time dateTime={article.publishedAt}>
            {formatShortStamp(article.publishedAt)}
          </time>
        </p>
      </div>
    </article>
  );
}

export function CompactRow({
  article,
  index,
}: {
  article: Article;
  index?: number;
}) {
  return (
    <article className="group border-t border-line py-3.5 first:border-t-0 first:pt-0">
      <div className="flex gap-3">
        {typeof index === "number" && (
          <span
            aria-hidden
            className="kicker mt-1 w-5 shrink-0 text-lg leading-none font-semibold text-line-strong tabular-nums"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <div className="min-w-0">
          <CategoryTag category={article.category} tone="plain" />
          <h3 className="headline mt-1 text-[0.95rem] leading-snug font-semibold">
            <Link
              href={articlePath(article.slug)}
              className="decoration-accent decoration-2 underline-offset-4 hover:underline"
            >
              {article.title}
            </Link>
          </h3>
          <p className="kicker mt-1.5 text-[10px] text-ink-muted">
            {formatTime(article.publishedAt)} WIB
          </p>
        </div>
      </div>
    </article>
  );
}

export function MiniRow({ article }: { article: Article }) {
  return (
    <article className="flex items-start gap-3">
      <Link
        href={articlePath(article.slug)}
        className="shrink-0"
        tabIndex={-1}
        aria-hidden
      >
        <CoverPlate
          article={article}
          className="h-[62px] w-[86px] border border-line"
          sizes="86px"
        />
      </Link>
      <div className="min-w-0">
        <h3 className="headline text-sm leading-snug font-semibold">
          <Link
            href={articlePath(article.slug)}
            className="decoration-accent decoration-2 underline-offset-4 hover:underline"
          >
            {article.title}
          </Link>
        </h3>
        <p className="kicker mt-1 text-[10px] text-ink-muted">
          {formatDate(article.publishedAt)}
        </p>
      </div>
    </article>
  );
}

function formatShortStamp(value: string): string {
  return `${formatDate(value)} / ${formatTime(value)} WIB`;
}