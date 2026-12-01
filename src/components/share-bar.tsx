"use client";

import { useState } from "react";

export function ShareBar({ url, title }: { url: string; title: string }) {
  const [status, setStatus] = useState<string | null>(null);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Tautan tersalin.");
    } catch {
      setStatus(`Salin manual: ${url}`);
    }
  }

  async function share() {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        return;
      }
    }
    await copyLink();
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={copyLink}
        className="kicker inline-flex h-10 items-center justify-center border border-line-strong bg-surface px-3 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
      >
        Salin tautan
      </button>
      <button
        type="button"
        onClick={share}
        className="kicker inline-flex h-10 items-center justify-center border border-line-strong bg-surface px-3 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
      >
        Bagikan
      </button>
      <p aria-live="polite" className="kicker text-[10px] break-all text-ink-muted">
        {status}
      </p>
    </div>
  );
}