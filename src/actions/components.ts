"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifyAdminAction } from "@/lib/auth-guard";
import { sanitizeSlug } from "@/lib/slug";
import type { PublishStatus } from "@/types/database";

const componentSchema = z.object({
  title: z.string().min(2).max(180),
  slug: z.string().min(2).max(180),
  description: z.string().min(5).max(400),
  code: z.string().min(5),
  preview_key: z.string().min(2).max(100),
  category_id: z.string().uuid().optional().nullable(),
  status: z.enum(["draft", "published"]),
  version: z.string().min(1).max(30),
  tagIds: z.array(z.string().uuid()).default([]),
});

const componentIdsSchema = z.array(z.string().uuid()).min(1).max(50);

function sanitizePreviewKey(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function getUniqueConstraintMessage(details: string | null, message: string) {
  const errorText = `${details ?? ""} ${message}`;
  const duplicatedKey = errorText.match(/\bKey\s+\(([^)]+)\)=/i)?.[1];
  const constraint = errorText.match(
    /unique constraint\s+["']?([^"'\s"']+)/i,
  )?.[1];
  const field = duplicatedKey ?? constraint;

  if (field && /(^|[_-])slug([_-]|$)/i.test(field)) {
    return "این slug قبلاً استفاده شده است.";
  }

  if (field && /preview[_-]?key/i.test(field)) {
    return "کلید قالب پیش‌نمایش تکراری است؛ migration مربوط به استفادهٔ مجدد از قالب‌ها را در Supabase اجرا کنید.";
  }

  if (field) {
    return `مقدار یکتای «${field}» قبلاً استفاده شده است.`;
  }

  const databaseMessage = (details || message).trim();
  if (databaseMessage) {
    return `خطای مقدار تکراری در پایگاه داده: ${databaseMessage.slice(0, 250)}`;
  }

  return "یکی از مقادیر یکتای کامپوننت قبلاً استفاده شده است.";
}

function revalidateComponentPaths(slug?: string) {
  revalidatePath("/");
  revalidatePath("/ui");
  revalidatePath("/search");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/components");
  if (slug) {
    revalidatePath(`/ui/${slug}`);
  }
}

export async function createUiComponent(input: {
  title: string;
  slug: string;
  description: string;
  code: string;
  preview_key: string;
  category_id?: string | null;
  status: PublishStatus;
  version: string;
  tagIds?: string[];
}): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  const normalizedSlug = sanitizeSlug(input.slug || input.title);
  const normalizedPreviewKey = sanitizePreviewKey(
    input.preview_key || normalizedSlug,
  );

  const parsed = componentSchema.safeParse({
    title: input.title.trim(),
    slug: normalizedSlug,
    description: input.description.trim(),
    code: input.code,
    preview_key: normalizedPreviewKey,
    category_id: input.category_id || null,
    status: input.status,
    version: input.version.trim() || "1.0.0",
    tagIds: input.tagIds ?? [],
  });

  if (!parsed.success) {
    return { error: "اطلاعات کامپوننت معتبر نیست." };
  }

  const { data: created, error } = await auth.supabase
    .from("ui_components")
    .insert({
      title: parsed.data.title,
      slug: parsed.data.slug,
      description: parsed.data.description,
      code: parsed.data.code,
      preview_key: parsed.data.preview_key,
      category_id: parsed.data.category_id,
      status: parsed.data.status,
      version: parsed.data.version,
    })
    .select("id, slug")
    .single();

  if (error || !created) {
    return {
      error:
        error?.code === "23505"
          ? getUniqueConstraintMessage(error.details, error.message)
          : "خطا در ثبت کامپوننت.",
    };
  }

  if (parsed.data.tagIds.length > 0) {
    const tagRows = parsed.data.tagIds.map((tagId) => ({
      component_id: created.id,
      tag_id: tagId,
    }));
    await auth.supabase.from("component_tags").insert(tagRows);
  }

  revalidateComponentPaths(created.slug);
  redirect("/admin/components");
}

export async function updateUiComponent(
  id: string,
  input: {
    title: string;
    slug: string;
    description: string;
    code: string;
    preview_key: string;
    category_id?: string | null;
    status: PublishStatus;
    version: string;
    tagIds?: string[];
  }
): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  if (!id) {
    return { error: "شناسه کامپوننت نامعتبر است." };
  }

  const normalizedSlug = sanitizeSlug(input.slug || input.title);
  const normalizedPreviewKey = sanitizePreviewKey(
    input.preview_key || normalizedSlug,
  );

  const parsed = componentSchema.safeParse({
    title: input.title.trim(),
    slug: normalizedSlug,
    description: input.description.trim(),
    code: input.code,
    preview_key: normalizedPreviewKey,
    category_id: input.category_id || null,
    status: input.status,
    version: input.version.trim() || "1.0.0",
    tagIds: input.tagIds ?? [],
  });

  if (!parsed.success) {
    return { error: "اطلاعات کامپوننت معتبر نیست." };
  }

  const { data: existing } = await auth.supabase
    .from("ui_components")
    .select("slug")
    .eq("id", id)
    .single();

  const { error } = await auth.supabase
    .from("ui_components")
    .update({
      title: parsed.data.title,
      slug: parsed.data.slug,
      description: parsed.data.description,
      code: parsed.data.code,
      preview_key: parsed.data.preview_key,
      category_id: parsed.data.category_id,
      status: parsed.data.status,
      version: parsed.data.version,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    return {
      error:
        error.code === "23505"
          ? getUniqueConstraintMessage(error.details, error.message)
          : "خطا در ویرایش کامپوننت.",
    };
  }

  await auth.supabase
    .from("component_tags")
    .delete()
    .eq("component_id", id);

  if (parsed.data.tagIds.length > 0) {
    const tagRows = parsed.data.tagIds.map((tagId) => ({
      component_id: id,
      tag_id: tagId,
    }));
    await auth.supabase.from("component_tags").insert(tagRows);
  }

  revalidateComponentPaths(existing?.slug);
  revalidateComponentPaths(parsed.data.slug);
  redirect("/admin/components");
}

export async function deleteUiComponent(
  id: string,
  slug?: string
): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  if (!id) {
    return { error: "شناسه کامپوننت نامعتبر است." };
  }

  const { error } = await auth.supabase
    .from("ui_components")
    .delete()
    .eq("id", id);

  if (error) {
    return { error: "خطا در حذف کامپوننت." };
  }

  revalidateComponentPaths(slug);
  return { error: null };
}

export async function deleteUiComponents(
  ids: string[],
): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  const parsed = componentIdsSchema.safeParse(ids);
  if (!parsed.success) {
    return { error: "فهرست کامپوننت‌های انتخاب‌شده معتبر نیست." };
  }
  const uniqueIds = [...new Set(parsed.data)];

  const { data: components, error: lookupError } = await auth.supabase
    .from("ui_components")
    .select("slug")
    .in("id", uniqueIds);

  if (lookupError) {
    return { error: "خطا در بررسی کامپوننت‌های انتخاب‌شده." };
  }

  if (components.length !== uniqueIds.length) {
    return { error: "بعضی از کامپوننت‌های انتخاب‌شده دیگر در دسترس نیستند." };
  }

  const { error } = await auth.supabase
    .from("ui_components")
    .delete()
    .in("id", uniqueIds);

  if (error) {
    return { error: "خطا در حذف کامپوننت‌های انتخاب‌شده." };
  }

  revalidateComponentPaths();
  for (const component of components) {
    revalidatePath(`/ui/${component.slug}`);
  }
  return { error: null };
}