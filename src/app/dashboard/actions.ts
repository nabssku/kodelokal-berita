"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createArticle,
  deleteArticle,
  updateArticle,
  type ArticleInput,
} from "@/lib/mutations";
import { getArticleById } from "@/lib/queries";
import { decryptSessionCookie, SESSION_COOKIE_NAME } from "@/lib/session";

async function requireUser() {
  const store = await cookies();
  const session = await decryptSessionCookie(
    store.get(SESSION_COOKIE_NAME)?.value,
  );
  if (!session?.user) {
    redirect("/api/auth/login?returnTo=/dashboard");
  }
  return session.user;
}

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function parseForm(formData: FormData): { input: ArticleInput } | { error: string } {
  const title = text(formData, "title");
  const dek = text(formData, "dek");
  const body = text(formData, "body");
  const categoryId = Number(text(formData, "category_id"));
  const authorId = Number(text(formData, "author_id"));
  const tags = text(formData, "tags")
    .split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 8);
  const coverUrl = text(formData, "cover_url");
  const status = text(formData, "status") === "draft" ? "draft" : "published";

  if (title.length < 8) return { error: "Judul minimal 8 karakter." };
  if (dek.length < 10) return { error: "Dek minimal 10 karakter." };
  if (body.length < 40) return { error: "Isi artikel minimal 40 karakter." };
  if (!categoryId) return { error: "Pilih rubrik." };
  if (!authorId) return { error: "Pilih penulis." };
  if (coverUrl && !/^https?:\/\//.test(coverUrl)) {
    return { error: "URL gambar harus diawali http:// atau https://." };
  }

  return {
    input: {
      title,
      dek,
      body,
      categoryId,
      authorId,
      tags,
      coverUrl: coverUrl || null,
      status,
      editorsPick: formData.get("editors_pick") === "on",
      isDemo: formData.get("is_demo") === "on",
    },
  };
}

function refresh(slug?: string) {
  revalidatePath("/");
  revalidatePath("/indeks");
  revalidatePath("/dashboard");
  revalidatePath("/sitemap.xml");
  revalidatePath("/rss.xml");
  if (slug) revalidatePath(`/artikel/${slug}`);
}

export async function createArticleAction(formData: FormData) {
  await requireUser();
  const parsed = parseForm(formData);

  if ("error" in parsed) {
    redirect(`/dashboard/baru?error=${encodeURIComponent(parsed.error)}`);
  }

  const id = await createArticle(parsed.input);
  refresh();
  redirect(`/dashboard/${id}?ok=1`);
}

export async function updateArticleAction(formData: FormData) {
  await requireUser();
  const id = Number(text(formData, "id"));
  if (!id) redirect("/dashboard?error=Artikel%20tidak%20ditemukan");

  const existing = await getArticleById(id);
  if (!existing) redirect("/dashboard?error=Artikel%20tidak%20ditemukan");

  const parsed = parseForm(formData);
  if ("error" in parsed) {
    redirect(`/dashboard/${id}?error=${encodeURIComponent(parsed.error)}`);
  }

  await updateArticle(id, parsed.input);
  refresh(existing.slug);
  redirect(`/dashboard/${id}?ok=1`);
}

export async function deleteArticleAction(formData: FormData) {
  await requireUser();
  const id = Number(text(formData, "id"));
  if (!id) redirect("/dashboard?error=Artikel%20tidak%20ditemukan");

  const existing = await getArticleById(id);
  await deleteArticle(id);
  refresh(existing?.slug);
  redirect("/dashboard?ok=hapus");
}