"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifyAdminAction } from "@/lib/auth-guard";

const categorySchema = z.object({
  name: z.string().min(2).max(80),
  slug: z.string().min(2).max(80),
  description: z.string().max(240).optional().nullable(),
});

const tagSchema = z.object({
  name: z.string().min(1).max(60),
  slug: z.string().min(1).max(60),
});

function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function getInsertErrorMessage(
  entity: "دسته‌بندی" | "تگ",
  error: { code: string; message: string },
): string {
  console.error(`Failed to create ${entity}`, {
    code: error.code,
    message: error.message,
  });

  if (error.code === "23505") {
    return `این ${entity} با همین نام یا اسلاگ قبلاً ثبت شده است.`;
  }

  if (error.code === "42501") {
    return `مجوز ثبت ${entity} در پایگاه داده وجود ندارد؛ سیاست‌های RLS جدول را بررسی کنید.`;
  }

  return `ثبت ${entity} ناموفق بود (کد خطا: ${error.code}). جزئیات در لاگ سرور ثبت شده است.`;
}

export async function createCategory(input: {
  name: string;
  slug: string;
  description?: string;
}): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  const normalizedSlug = sanitizeSlug(input.slug || input.name);
  const parsed = categorySchema.safeParse({
    name: input.name.trim(),
    slug: normalizedSlug,
    description: input.description?.trim() || null,
  });

  if (!parsed.success) {
    return { error: "اطلاعات دسته‌بندی معتبر نیست." };
  }

  const { error } = await auth.supabase.from("categories").insert({
    name: parsed.data.name,
    slug: parsed.data.slug,
    description: parsed.data.description,
  });

  if (error) {
    return { error: getInsertErrorMessage("دسته‌بندی", error) };
  }

  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/ui");
  revalidatePath("/admin/tags");
  return { error: null };
}

export async function deleteCategory(
  id: string,
): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  if (!id) {
    return { error: "شناسه دسته‌بندی نامعتبر است." };
  }

  const { error } = await auth.supabase
    .from("categories")
    .delete()
    .eq("id", id);

  if (error) {
    return { error: "خطا در حذف دسته‌بندی." };
  }

  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/ui");
  revalidatePath("/admin/tags");
  return { error: null };
}

export async function createTag(input: {
  name: string;
  slug: string;
}): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  const normalizedSlug = sanitizeSlug(input.slug || input.name);
  const parsed = tagSchema.safeParse({
    name: input.name.trim(),
    slug: normalizedSlug,
  });

  if (!parsed.success) {
    return { error: "اطلاعات تگ معتبر نیست." };
  }

  const { error } = await auth.supabase.from("tags").insert({
    name: parsed.data.name,
    slug: parsed.data.slug,
  });

  if (error) {
    return { error: getInsertErrorMessage("تگ", error) };
  }

  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/ui");
  revalidatePath("/admin/tags");
  return { error: null };
}

export async function deleteTag(id: string): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  if (!id) {
    return { error: "شناسه تگ نامعتبر است." };
  }

  const { error } = await auth.supabase.from("tags").delete().eq("id", id);

  if (error) {
    return { error: "خطا در حذف تگ." };
  }

  revalidatePath("/");
  revalidatePath("/journal");
  revalidatePath("/ui");
  revalidatePath("/admin/tags");
  return { error: null };
}
