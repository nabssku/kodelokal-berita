"use client";

import { deleteArticleAction } from "@/app/dashboard/actions";

export function DeleteArticleForm({
  id,
  title,
}: {
  id: number;
  title: string;
}) {
  return (
    <form
      action={deleteArticleAction}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          `Hapus artikel “${title}”? Tindakan ini tidak bisa dibatalkan.`,
        );
        if (!confirmed) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="kicker inline-flex h-9 items-center border border-line-strong px-2.5 text-[10px] text-ink-muted hover:border-accent hover:text-accent-dark"
      >
        Hapus
      </button>
    </form>
  );
}