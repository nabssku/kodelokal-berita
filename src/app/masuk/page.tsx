import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { Breadcrumb } from "@/components/ui";
import { decryptSessionCookie, SESSION_COOKIE_NAME } from "@/lib/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Masuk redaksi",
  description: "Masuk ke ruang redaksi Berita KodeLokal memakai SSO KodeLokal.",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  const store = await cookies();
  const session = await decryptSessionCookie(
    store.get(SESSION_COOKIE_NAME)?.value,
  );
  const configured = Boolean(
    process.env.SSO_CLIENT_ID && process.env.SSO_CLIENT_SECRET,
  );

  return (
    <div className="mx-auto max-w-xl px-4 sm:px-6">
      <div className="pt-6">
        <Breadcrumb items={[{ href: "/", label: "Beranda" }, { label: "Masuk" }]} />
      </div>

      <div className="border border-line bg-surface p-6 sm:p-8">
        <p className="kicker text-[10px] text-accent-dark">Ruang redaksi</p>
        <h1 className="headline mt-2 text-2xl font-bold sm:text-3xl">
          Masuk untuk mengelola artikel
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Halaman publik bisa dibaca tanpa akun. Menulis, mengubah, dan
          menghapus artikel hanya bisa dilakukan setelah masuk lewat SSO
          KodeLokal.
        </p>

        {session?.user ? (
          <div className="mt-6">
            <p className="text-sm text-ink-soft">
              Kamu sudah masuk sebagai{" "}
              <strong className="font-semibold text-ink">
                {session.user.name}
              </strong>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/dashboard"
                className="kicker inline-flex h-11 items-center bg-ink px-4 text-[10px] text-paper hover:bg-ink-soft"
              >
                Buka panel artikel
              </Link>
              <a
                href="/api/auth/logout"
                className="kicker inline-flex h-11 items-center border border-line-strong px-4 text-[10px] text-ink-soft hover:border-ink hover:text-ink"
              >
                Keluar
              </a>
            </div>
          </div>
        ) : configured ? (
          <div className="mt-6">
            <a
              href="/api/auth/login?returnTo=/dashboard"
              className="kicker inline-flex h-11 items-center bg-ink px-4 text-[10px] text-paper hover:bg-ink-soft"
            >
              Masuk dengan SSO KodeLokal
            </a>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              Kamu akan diarahkan ke auth.kodelokal.store, lalu kembali ke sini
              setelah berhasil masuk.
            </p>
          </div>
        ) : (
          <div className="mt-6 border-l-2 border-accent bg-elevated px-4 py-3">
            <p className="kicker text-[10px] text-accent-dark">
              SSO belum aktif
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
              Client SSO untuk aplikasi ini belum terdaftar di
              auth.kodelokal.store. Setelah admin SSO mendaftarkannya dan
              kredensialnya dipasang di environment, tombol masuk akan aktif di
              halaman ini.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              Kode integrasi SSO sudah terpasang: route login, callback, session,
              logout, dan proteksi halaman panel.
            </p>
          </div>
        )}

        <div className="mt-8 border-t border-line pt-5">
          <Link
            href="/"
            className="kicker text-[10px] text-ink-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            Kembali ke beranda
          </Link>
        </div>
      </div>
    </div>
  );
}