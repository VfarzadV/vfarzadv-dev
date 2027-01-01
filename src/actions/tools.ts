"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifyAdminAction } from "@/lib/auth-guard";
import { sanitizeSlug } from "@/lib/slug";

const toolSchema = z.object({
  title: z.string().min(2).max(180),
  slug: z.string().min(2).max(180),
  subtitle: z.string().max(180),
  description: z.string().min(5).max(600),
  badge: z.string().min(1).max(60),
  tool_key: z.enum([
    "json-to-typescript",
    "glass-shadow-generator",
    "meta-og-preview",
    "code-playground",
    "css-layout-builder",
    "css-gradient-generator",
    "color-contrast-checker",
    "css-clamp-generator",
    "developer-utilities",
  ]),
  status: z.enum(["draft", "published"]),
  sort_order: z.number().int().min(0),
});

export type ToolInput = z.infer<typeof toolSchema>;

function revalidateTools(slug?: string) {
  revalidatePath("/tools");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/tools");
  if (slug) revalidatePath(`/tools/${slug}`);
}

function parseTool(input: ToolInput) {
  return toolSchema.safeParse({
    ...input,
    title: input.title.trim(),
    slug: sanitizeSlug(input.slug || input.title),
    subtitle: input.subtitle.trim(),
    description: input.description.trim(),
    badge: input.badge.trim(),
  });
}

export async function createTool(input: ToolInput): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };
  const parsed = parseTool(input);
  if (!parsed.success) return { error: "اطلاعات ابزار معتبر یا کامل نیست." };

  const { error } = await auth.supabase.from("tools").insert(parsed.data);
  if (error) {
    return { error: error.code === "23505" ? "این اسلاگ قبلاً ثبت شده است." : "ثبت ابزار انجام نشد." };
  }

  revalidateTools(parsed.data.slug);
  redirect("/admin/tools");
}

export async function updateTool(id: string, input: ToolInput): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };
  if (!id) return { error: "شناسه ابزار معتبر نیست." };
  const parsed = parseTool(input);
  if (!parsed.success) return { error: "اطلاعات ابزار معتبر یا کامل نیست." };

  const { data: existing } = await auth.supabase.from("tools").select("slug").eq("id", id).single();
  const { error } = await auth.supabase.from("tools").update(parsed.data).eq("id", id);
  if (error) {
    return { error: error.code === "23505" ? "این اسلاگ قبلاً ثبت شده است." : "ویرایش ابزار انجام نشد." };
  }

  revalidateTools(existing?.slug);
  revalidateTools(parsed.data.slug);
  redirect("/admin/tools");
}

export async function deleteTool(id: string): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };
  const { data: existing } = await auth.supabase.from("tools").select("slug").eq("id", id).single();
  const { error } = await auth.supabase.from("tools").delete().eq("id", id);
  if (error) return { error: "حذف ابزار انجام نشد." };
  revalidateTools(existing?.slug);
  return { error: null };
}
