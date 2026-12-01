import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decryptSessionCookie, SESSION_COOKIE_NAME } from "@/lib/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Ruang redaksi",
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const store = await cookies();
  const session = await decryptSessionCookie(
    store.get(SESSION_COOKIE_NAME)?.value,
  );

  if (!session?.user) {
    redirect("/api/auth/login?returnTo=/dashboard");
  }

  const user = session.user;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="border-b border-line-strong py-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker text-[10px] text-accent-dark">Ruang redaksi</p>
            <h1 className="headline mt-1.5 text-2xl font-bold sm:text-3xl">
              Panel artikel
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="kicker flex h-9 w-9 items-center justify-center bg-ink text-[11px] text-paper"
            >
              {user.name.slice(0, 2).toUpperCase()}
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">{user.name}</p>
              <p className="kicker mt-0.5 text-[10px] text-ink-muted">
                {user.app_role === "admin" ? "Admin aplikasi" : "Anggota"}
              </p>
            </div>
          </div>
        </div>

        <nav aria-label="Navigasi redaksi" className="mt-5">
          <ul className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/dashboard"
                className="kicker inline-flex h-10 items-center border border-line-strong bg-surface px-3 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
              >
                Daftar artikel
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/baru"
                className="kicker inline-flex h-10 items-center bg-ink px-3 text-[10px] text-paper hover:bg-ink-soft"
              >
                Tulis artikel
              </Link>
            </li>
            <li>
              <Link
                href="/"
                className="kicker inline-flex h-10 items-center border border-line-strong bg-surface px-3 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
              >
                Lihat situs
              </Link>
            </li>
            <li>
              <a
                href="/api/auth/logout"
                className="kicker inline-flex h-10 items-center border border-line-strong bg-surface px-3 text-[10px] text-ink-soft hover:border-accent hover:text-accent-dark"
              >
                Keluar
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="py-8">{children}</div>
    </div>
  );
}