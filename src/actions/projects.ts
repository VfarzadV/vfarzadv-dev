"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifyAdminAction } from "@/lib/auth-guard";
import type { PublishStatus } from "@/types/database";

const projectSchema = z.object({
  title: z.string().min(2).max(180),
  slug: z.string().min(2).max(180),
  description: z.string().min(5).max(1000),
  cover_image: z.string().max(500).optional().nullable(),
  tech_stack: z.array(z.string().min(1)).default([]),
  github_url: z.string().max(400).optional().nullable(),
  demo_url: z.string().max(400).optional().nullable(),
  featured: z.boolean().default(false),
  status: z.enum(["draft", "published"]),
  sort_order: z.number().int().default(0),
});

function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function revalidateProjectPaths() {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/search");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/projects");
}

export async function createProject(input: {
  title: string;
  slug: string;
  description: string;
  cover_image?: string | null;
  tech_stack: string[];
  github_url?: string | null;
  demo_url?: string | null;
  featured: boolean;
  status: PublishStatus;
  sort_order: number;
}): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  const normalizedSlug = sanitizeSlug(input.slug || input.title);
  const parsed = projectSchema.safeParse({
    title: input.title.trim(),
    slug: normalizedSlug,
    description: input.description.trim(),
    cover_image: input.cover_image?.trim() || null,
    tech_stack: input.tech_stack.map((t) => t.trim()).filter(Boolean),
    github_url: input.github_url?.trim() || null,
    demo_url: input.demo_url?.trim() || null,
    featured: input.featured,
    status: input.status,
    sort_order: Number(input.sort_order) || 0,
  });

  if (!parsed.success) {
    return { error: "اطلاعات پروژه معتبر نیست." };
  }

  const { error } = await auth.supabase.from("projects").insert(parsed.data);

  if (error) {
    return { error: "خطا در ثبت پروژه. احتمالاً اسلاگ تکراری است." };
  }

  revalidateProjectPaths();
  return { error: null };
}

export async function deleteProject(
  id: string,
): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  if (!id) {
    return { error: "شناسه پروژه نامعتبر است." };
  }

  const { error } = await auth.supabase.from("projects").delete().eq("id", id);

  if (error) {
    return { error: "خطا در حذف پروژه." };
  }

  revalidateProjectPaths();
  return { error: null };
}
