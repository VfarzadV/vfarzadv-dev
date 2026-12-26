"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifyAdminAction } from "@/lib/auth-guard";
import { sanitizeSlug } from "@/lib/slug";
import type { PublishStatus } from "@/types/database";

const articleSchema = z.object({
  title: z.string().min(2).max(180),
  slug: z.string().min(2).max(180),
  excerpt: z.string().min(5).max(400),
  content: z.string().min(5),
  cover_image: z.string().max(500).optional().nullable(),
  category_id: z.string().uuid().optional().nullable(),
  status: z.enum(["draft", "published"]),
  seo_title: z.string().max(180).optional().nullable(),
  seo_description: z.string().max(320).optional().nullable(),
  tagIds: z.array(z.string().uuid()).default([]),
});

const articleIdsSchema = z.array(z.string().uuid()).min(1).max(50);

function getArticleValidationMessage(field: unknown): string {
  const messages: Record<string, string> = {
    title: "عنوان مقاله باید بین ۲ تا ۱۸۰ نویسه باشد.",
    slug: "اسلاگ مقاله معتبر نیست؛ از حروف، عدد و خط تیره استفاده کنید.",
    excerpt: "خلاصه مقاله باید بین ۵ تا ۴۰۰ نویسه باشد.",
    content: "محتوای Markdown باید حداقل ۵ نویسه داشته باشد.",
    cover_image: "آدرس تصویر کاور بیش از حد طولانی است.",
    category_id: "دسته‌بندی انتخاب‌شده معتبر نیست.",
    status: "وضعیت مقاله معتبر نیست.",
    seo_title: "عنوان SEO بیش از حد طولانی است.",
    seo_description: "توضیح SEO بیش از حد طولانی است.",
    tagIds: "یکی از تگ‌های انتخاب‌شده معتبر نیست.",
  };

  if (typeof field !== "string") {
    return "اطلاعات مقاله نامعتبر است.";
  }

  return Object.prototype.hasOwnProperty.call(messages, field)
    ? messages[field]
    : "اطلاعات مقاله نامعتبر است.";
}

function estimateReadingTime(markdownText: string): number {
  const words = markdownText.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function revalidateArticlePaths(slug?: string) {
  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/search");
  revalidatePath("/sitemap.xml");
  revalidatePath("/feed.xml");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/articles");
  if (slug) {
    revalidatePath(`/journal/${slug}`);
  }
}

export async function createArticle(input: {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image?: string | null;
  category_id?: string | null;
  status: PublishStatus;
  seo_title?: string | null;
  seo_description?: string | null;
  tagIds?: string[];
}): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  const normalizedSlug = sanitizeSlug(input.slug || input.title);
  const parsed = articleSchema.safeParse({
    title: input.title.trim(),
    slug: normalizedSlug,
    excerpt: input.excerpt.trim(),
    content: input.content,
    cover_image: input.cover_image?.trim() || null,
    category_id: input.category_id || null,
    status: input.status,
    seo_title: input.seo_title?.trim() || null,
    seo_description: input.seo_description?.trim() || null,
    tagIds: input.tagIds ?? [],
  });

  if (!parsed.success) {
    return {
      error: getArticleValidationMessage(parsed.error.issues[0]?.path[0]),
    };
  }

  const readingTime = estimateReadingTime(parsed.data.content);
  const publishedAt =
    parsed.data.status === "published" ? new Date().toISOString() : null;

  const { data: created, error } = await auth.supabase
    .from("articles")
    .insert({
      title: parsed.data.title,
      slug: parsed.data.slug,
      excerpt: parsed.data.excerpt,
      content: parsed.data.content,
      cover_image: parsed.data.cover_image,
      category_id: parsed.data.category_id,
      status: parsed.data.status,
      reading_time: readingTime,
      seo_title: parsed.data.seo_title,
      seo_description: parsed.data.seo_description,
      published_at: publishedAt,
    })
    .select("id, slug")
    .single();

  if (error || !created) {
    return { error: "خطا در ثبت مقاله. احتمالاً اسلاگ تکراری است." };
  }

  if (parsed.data.tagIds.length > 0) {
    const tagRows = parsed.data.tagIds.map((tagId) => ({
      article_id: created.id,
      tag_id: tagId,
    }));
    await auth.supabase.from("article_tags").insert(tagRows);
  }

  revalidateArticlePaths(created.slug);
  redirect("/admin/articles");
}

export async function updateArticle(
  id: string,
  input: {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    cover_image?: string | null;
    category_id?: string | null;
    status: PublishStatus;
    seo_title?: string | null;
    seo_description?: string | null;
    tagIds?: string[];
  },
): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  if (!id) {
    return { error: "شناسه مقاله نامعتبر است." };
  }

  const normalizedSlug = sanitizeSlug(input.slug || input.title);
  const parsed = articleSchema.safeParse({
    title: input.title.trim(),
    slug: normalizedSlug,
    excerpt: input.excerpt.trim(),
    content: input.content,
    cover_image: input.cover_image?.trim() || null,
    category_id: input.category_id || null,
    status: input.status,
    seo_title: input.seo_title?.trim() || null,
    seo_description: input.seo_description?.trim() || null,
    tagIds: input.tagIds ?? [],
  });

  if (!parsed.success) {
    return {
      error: getArticleValidationMessage(parsed.error.issues[0]?.path[0]),
    };
  }

  const { data: existing } = await auth.supabase
    .from("articles")
    .select("slug, published_at")
    .eq("id", id)
    .single();

  const readingTime = estimateReadingTime(parsed.data.content);
  const publishedAt =
    parsed.data.status === "published"
      ? (existing?.published_at ?? new Date().toISOString())
      : (existing?.published_at ?? null);

  const { error } = await auth.supabase
    .from("articles")
    .update({
      title: parsed.data.title,
      slug: parsed.data.slug,
      excerpt: parsed.data.excerpt,
      content: parsed.data.content,
      cover_image: parsed.data.cover_image,
      category_id: parsed.data.category_id,
      status: parsed.data.status,
      reading_time: readingTime,
      seo_title: parsed.data.seo_title,
      seo_description: parsed.data.seo_description,
      published_at: publishedAt,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    return { error: "خطا در ویرایش مقاله." };
  }

  await auth.supabase.from("article_tags").delete().eq("article_id", id);

  if (parsed.data.tagIds.length > 0) {
    const tagRows = parsed.data.tagIds.map((tagId) => ({
      article_id: id,
      tag_id: tagId,
    }));
    await auth.supabase.from("article_tags").insert(tagRows);
  }

  revalidateArticlePaths(existing?.slug);
  revalidateArticlePaths(parsed.data.slug);
  redirect("/admin/articles");
}

export async function deleteArticle(
  id: string,
  slug?: string,
): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  if (!id) {
    return { error: "شناسه مقاله نامعتبر است." };
  }

  const { error } = await auth.supabase.from("articles").delete().eq("id", id);

  if (error) {
    return { error: "خطا در حذف مقاله." };
  }

  revalidateArticlePaths(slug);
  return { error: null };
}

export async function deleteArticles(
  ids: string[],
): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  const parsed = articleIdsSchema.safeParse(ids);
  if (!parsed.success) {
    return { error: "فهرست مقاله‌های انتخاب‌شده معتبر نیست." };
  }
  const uniqueIds = [...new Set(parsed.data)];

  const { data: articles, error: lookupError } = await auth.supabase
    .from("articles")
    .select("slug")
    .in("id", uniqueIds);

  if (lookupError) {
    return { error: "خطا در بررسی مقاله‌های انتخاب‌شده." };
  }

  if (articles.length !== uniqueIds.length) {
    return { error: "بعضی از مقاله‌های انتخاب‌شده دیگر در دسترس نیستند." };
  }

  const { error } = await auth.supabase
    .from("articles")
    .delete()
    .in("id", uniqueIds);

  if (error) {
    return { error: "خطا در حذف مقاله‌های انتخاب‌شده." };
  }

  revalidateArticlePaths();
  for (const article of articles) {
    revalidatePath(`/journal/${article.slug}`);
  }
  return { error: null };
}
