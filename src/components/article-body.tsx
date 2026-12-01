import Link from "next/link";
import { tagPath } from "@/lib/site";

type Block =
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "paragraph"; text: string };

function parse(body: string): Block[] {
  const chunks = body
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  return chunks.map((chunk) => {
    if (chunk.startsWith("## ")) {
      return { type: "heading", text: chunk.slice(3).trim() } as Block;
    }
    if (chunk.startsWith("> ")) {
      return {
        type: "quote",
        text: chunk.replace(/^>\s?/gm, "").trim(),
      } as Block;
    }
    if (/^[-*]\s/m.test(chunk)) {
      return {
        type: "list",
        items: chunk
          .split("\n")
          .map((line) => line.replace(/^[-*]\s?/, "").trim())
          .filter(Boolean),
      } as Block;
    }
    return { type: "paragraph", text: chunk.replace(/\s*\n\s*/g, " ") } as Block;
  });
}

/** Menebalkan **teks** tanpa pustaka markdown. */
function inline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return <span key={index}>{part}</span>;
  });
}

export function ArticleBody({ body }: { body: string }) {
  const blocks = parse(body);

  return (
    <div className="article-body">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return <h2 key={index}>{block.text}</h2>;
        }
        if (block.type === "quote") {
          return (
            <blockquote key={index}>
              {block.text.split("\n").map((line, i) => (
                <p key={i}>{inline(line)}</p>
              ))}
            </blockquote>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={index}>
              {block.items.map((item, i) => (
                <li key={i}>{inline(item)}</li>
              ))}
            </ul>
          );
        }
        return <p key={index}>{inline(block.text)}</p>;
      })}
    </div>
  );
}

export function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag}>
          <Link
            href={tagPath(tag)}
            className="kicker inline-flex h-8 items-center border border-line-strong bg-surface px-2.5 text-[10px] text-ink-soft hover:border-brand hover:text-brand-dark"
          >
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}