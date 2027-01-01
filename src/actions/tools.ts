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
    "database-tool",
  ]),
  status: z.enum(["draft", "published"]),
  sort_order: z.number().int().min(0),
  html_code: z.string().max(200000).optional(),
  css_code: z.string().max(200000).optional(),
  js_code: z.string().max(300000).optional(),
  changelog: z.string().max(1000).optional(),
});

const toolVersionSchema = z.object({
  toolId: z.string().uuid(),
  htmlCode: z.string().max(200000),
  cssCode: z.string().max(200000),
  jsCode: z.string().max(300000),
  changelog: z.string().max(1000).default(""),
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

  const { html_code, css_code, js_code, changelog, ...toolData } = parsed.data;
  if (!html_code?.trim() || !css_code?.trim() || !js_code?.trim()) {
    return { error: "کد HTML، CSS و JavaScript ابزار را وارد کن." };
  }

  const { data: tool, error } = await auth.supabase
    .from("tools")
    .insert({ ...toolData, tool_key: "database-tool" })
    .select("id, slug")
    .single();

  if (error || !tool) {
    return { error: error?.code === "23505" ? "این اسلاگ قبلاً ثبت شده است." : "ثبت ابزار انجام نشد." };
  }

  const { error: versionError } = await auth.supabase.from("tool_versions").insert({
    tool_id: tool.id,
    version: 1,
    html_code,
    css_code,
    js_code,
    changelog: changelog ?? "نسخه اولیه",
    status: toolData.status,
    created_by: auth.user.id,
  });

  if (versionError) {
    await auth.supabase.from("tools").delete().eq("id", tool.id);
    return { error: "ابزار ثبت شد اما ذخیره کد ناموفق بود؛ عملیات بازگردانی شد." };
  }

  revalidateTools(tool.slug);
  redirect("/admin/tools");
}

export async function updateTool(id: string, input: ToolInput): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };
  if (!id) return { error: "شناسه ابزار معتبر نیست." };
  const parsed = parseTool(input);
  if (!parsed.success) return { error: "اطلاعات ابزار معتبر یا کامل نیست." };

  const toolData = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    subtitle: parsed.data.subtitle,
    description: parsed.data.description,
    badge: parsed.data.badge,
    tool_key: parsed.data.tool_key,
    status: parsed.data.status,
    sort_order: parsed.data.sort_order,
  };
  const { data: existing } = await auth.supabase.from("tools").select("slug").eq("id", id).single();
  const { error } = await auth.supabase.from("tools").update(toolData).eq("id", id);
  if (error) return { error: error.code === "23505" ? "این اسلاگ قبلاً ثبت شده است." : "ویرایش ابزار انجام نشد." };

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

export async function createToolVersion(input: {
  toolId: string;
  htmlCode: string;
  cssCode: string;
  jsCode: string;
  changelog?: string;
}): Promise<{ error: string | null; versionId?: string; version?: number }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };
  const parsed = toolVersionSchema.safeParse(input);
  if (!parsed.success) return { error: "کد ابزار معتبر نیست یا حجم آن بیش از حد مجاز است." };

  const { data: tool } = await auth.supabase.from("tools").select("id, slug").eq("id", parsed.data.toolId).maybeSingle();
  if (!tool) return { error: "ابزار پیدا نشد." };

  const { data: latest } = await auth.supabase.from("tool_versions").select("version").eq("tool_id", tool.id).order("version", { ascending: false }).limit(1).maybeSingle();
  const nextVersion = (latest?.version ?? 0) + 1;

  const { data, error } = await auth.supabase
    .from("tool_versions")
    .insert({
      tool_id: tool.id,
      version: nextVersion,
      html_code: parsed.data.htmlCode,
      css_code: parsed.data.cssCode,
      js_code: parsed.data.jsCode,
      changelog: parsed.data.changelog,
      status: "draft",
      created_by: auth.user.id,
    })
    .select("id")
    .single();

  if (error || !data) return { error: "ذخیره نسخه ابزار انجام نشد." };
  revalidateTools(tool.slug);
  revalidatePath(`/admin/tools/${tool.id}/code`);
  return { error: null, versionId: data.id, version: nextVersion };
}

export async function restoreToolVersion(sourceVersionId: string): Promise<{ error: string | null; versionId?: string; version?: number }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };
  if (!sourceVersionId) return { error: "شناسه نسخه معتبر نیست." };

  const { data: source } = await auth.supabase
    .from("tool_versions")
    .select("tool_id, html_code, css_code, js_code, version")
    .eq("id", sourceVersionId)
    .maybeSingle();

  if (!source) return { error: "نسخه موردنظر پیدا نشد." };

  const { data: tool } = await auth.supabase.from("tools").select("id, slug").eq("id", source.tool_id).maybeSingle();
  if (!tool) return { error: "ابزار مربوط به این نسخه پیدا نشد." };

  const { data: latest } = await auth.supabase
    .from("tool_versions")
    .select("version")
    .eq("tool_id", tool.id)
    .order("version", { ascending: false })
    .limit(1)
    .maybeSingle();

  const nextVersion = (latest?.version ?? 0) + 1;
  const { data, error } = await auth.supabase
    .from("tool_versions")
    .insert({
      tool_id: tool.id,
      version: nextVersion,
      html_code: source.html_code,
      css_code: source.css_code,
      js_code: source.js_code,
      changelog: `بازیابی محتوای نسخه ${source.version}`,
      status: "draft",
      created_by: auth.user.id,
    })
    .select("id")
    .single();

  if (error || !data) return { error: "بازیابی نسخه انجام نشد." };

  revalidateTools(tool.slug);
  revalidatePath(`/admin/tools/${tool.id}/code`);
  return { error: null, versionId: data.id, version: nextVersion };
}

export async function publishToolVersion(versionId: string): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };
  if (!versionId) return { error: "شناسه نسخه معتبر نیست." };

  const { data: version } = await auth.supabase
    .from("tool_versions")
    .select("tool_id")
    .eq("id", versionId)
    .maybeSingle();

  if (!version) return { error: "نسخه موردنظر پیدا نشد." };

  const { data: tool } = await auth.supabase
    .from("tools")
    .select("slug")
    .eq("id", version.tool_id)
    .maybeSingle();

  if (!tool) return { error: "ابزار مربوط به این نسخه پیدا نشد." };

  const { error } = await auth.supabase.rpc("publish_tool_version", {
    p_version_id: versionId,
  });

  if (error) {
    return {
      error: error.message.includes("already published")
        ? "این نسخه قبلاً منتشر شده است."
        : "انتشار نسخه انجام نشد.",
    };
  }

  revalidateTools(tool.slug);
  revalidatePath(`/admin/tools/${version.tool_id}/code`);
  return { error: null };
}
