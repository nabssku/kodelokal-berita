"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="kicker text-[10px] text-accent-dark">Galat</p>
      <h1 className="headline mt-2 text-3xl font-bold sm:text-4xl">
        Halaman ini gagal dimuat
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
        Biasanya ini gangguan sementara pada koneksi basis data. Coba muat ulang
        halaman; kalau masih gagal, kembali ke beranda.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="kicker inline-flex h-11 items-center bg-ink px-4 text-[10px] text-paper hover:bg-ink-soft"
        >
          Muat ulang
        </button>
        <Link
          href="/"
          className="kicker inline-flex h-11 items-center border border-line-strong px-4 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
        >
          Beranda
        </Link>
      </div>
    </div>
  );
}