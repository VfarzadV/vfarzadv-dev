"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { verifyAdminAction } from "@/lib/auth-guard";
import { sanitizeSlug } from "@/lib/slug";
import type { PublishStatus, RoadmapStage } from "@/types/roadmap";
import { getLegacyRoadmapSeed } from "@/components/home/DevelopmentRoadmap";

const stageSchema = z.object({
  title: z.string().min(2).max(180),
  goal: z.string().min(2),
  topics: z.array(z.string().min(1)).min(1),
  practice: z.string().min(2),
  project: z.string().min(2),
});

const roadmapSchema = z.object({
  title: z.string().min(2).max(180),
  slug: z.string().min(2).max(180),
  english_title: z.string().max(180),
  description: z.string().min(5).max(500),
  intro: z.string().min(5),
  duration: z.string().min(1).max(80),
  level: z.string().min(1).max(80),
  foundations: z.array(z.string().min(1)),
  next_step: z.string().min(2),
  stages: z.array(stageSchema).min(1),
  featured: z.boolean(),
  status: z.enum(["draft", "published"]),
  sort_order: z.number().int().min(0),
});

type RoadmapInput = {
  title: string;
  slug: string;
  english_title: string;
  description: string;
  intro: string;
  duration: string;
  level: string;
  foundations: string[];
  next_step: string;
  stages: RoadmapStage[];
  featured: boolean;
  status: PublishStatus;
  sort_order: number;
};

function revalidateRoadmaps(slug?: string) {
  revalidatePath("/");
  revalidatePath("/roadmaps");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/roadmaps");
  if (slug) revalidatePath(`/roadmaps/${slug}`);
}

function parseInput(input: RoadmapInput) {
  return roadmapSchema.safeParse({
    ...input,
    title: input.title.trim(),
    slug: sanitizeSlug(input.slug || input.title),
    english_title: input.english_title.trim(),
    description: input.description.trim(),
    intro: input.intro.trim(),
    foundations: input.foundations.map((item) => item.trim()).filter(Boolean),
    next_step: input.next_step.trim(),
    stages: input.stages.map((stage) => ({
      ...stage,
      title: stage.title.trim(),
      goal: stage.goal.trim(),
      topics: stage.topics.map((topic) => topic.trim()).filter(Boolean),
      practice: stage.practice.trim(),
      project: stage.project.trim(),
    })),
  });
}

export async function importLegacyRoadmaps(): Promise<{ error: string | null; imported?: number }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };

  const legacy = getLegacyRoadmapSeed();
  const { error } = await auth.supabase.from("roadmaps").upsert(legacy, {
    onConflict: "slug",
    ignoreDuplicates: true,
  });
  if (error) return { error: "انتقال نقشه راه‌های قبلی انجام نشد." };

  revalidateRoadmaps();
  return { error: null, imported: legacy.length };
}

export async function createRoadmap(input: RoadmapInput): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };

  const parsed = parseInput(input);
  if (!parsed.success) return { error: "اطلاعات نقشه راه کامل یا معتبر نیست." };

  const { error } = await auth.supabase.from("roadmaps").insert(parsed.data);
  if (error) return { error: "ثبت نقشه راه انجام نشد؛ اسلاگ ممکن است تکراری باشد." };

  revalidateRoadmaps(parsed.data.slug);
  redirect("/admin/roadmaps");
}

export async function updateRoadmap(id: string, input: RoadmapInput): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };
  if (!id) return { error: "شناسه نقشه راه معتبر نیست." };

  const parsed = parseInput(input);
  if (!parsed.success) return { error: "اطلاعات نقشه راه کامل یا معتبر نیست." };

  const { data: existing } = await auth.supabase.from("roadmaps").select("slug").eq("id", id).single();
  const { error } = await auth.supabase.from("roadmaps").update(parsed.data).eq("id", id);
  if (error) return { error: "ویرایش نقشه راه انجام نشد؛ اسلاگ ممکن است تکراری باشد." };

  revalidateRoadmaps(existing?.slug);
  revalidateRoadmaps(parsed.data.slug);
  redirect("/admin/roadmaps");
}

export async function deleteRoadmap(id: string): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) return { error: "دسترسی غیرمجاز است." };
  const { data: roadmap } = await auth.supabase.from("roadmaps").select("slug").eq("id", id).single();
  const { error } = await auth.supabase.from("roadmaps").delete().eq("id", id);
  if (error) return { error: "حذف نقشه راه انجام نشد." };
  revalidateRoadmaps(roadmap?.slug);
  return { error: null };
}
