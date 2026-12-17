"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { verifyAdminAction } from "@/lib/auth-guard";
import type { ChangeType } from "@/types/database";

const changelogSchema = z.object({
  version: z.string().min(1).max(40),
  title: z.string().min(2).max(180),
  description: z.string().min(4).max(1000),
  change_type: z.enum(["feature", "improvement", "fix", "content"]),
});

function revalidateChangelogPaths() {
  revalidatePath("/");
  revalidatePath("/changelog");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/changelog");
}

export async function createChangelog(input: {
  version: string;
  title: string;
  description: string;
  change_type: ChangeType;
}): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  const parsed = changelogSchema.safeParse({
    version: input.version.trim(),
    title: input.title.trim(),
    description: input.description.trim(),
    change_type: input.change_type,
  });

  if (!parsed.success) {
    return { error: "اطلاعات Changelog معتبر نیست." };
  }

  const { error } = await auth.supabase.from("changelogs").insert({
    version: parsed.data.version,
    title: parsed.data.title,
    description: parsed.data.description,
    change_type: parsed.data.change_type,
  });

  if (error) {
    return { error: "خطا در ثبت تغییرات." };
  }

  revalidateChangelogPaths();
  return { error: null };
}

export async function deleteChangelog(
  id: string,
): Promise<{ error: string | null }> {
  const auth = await verifyAdminAction();
  if (!auth.authorized) {
    return { error: "دسترسی غیرمجاز است." };
  }

  if (!id) {
    return { error: "شناسه نامعتبر است." };
  }

  const { error } = await auth.supabase
    .from("changelogs")
    .delete()
    .eq("id", id);

  if (error) {
    return { error: "خطا در حذف مورد." };
  }

  revalidateChangelogPaths();
  return { error: null };
}
