"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { DEVELOPER_TOOLS } from "@/lib/tools-registry";

const favoriteSchema = z.object({
  itemType: z.enum(["article", "project", "component", "tool"]),
  itemSlug: z.string().trim().min(1).max(180),
});

export async function toggleFavorite(input: {
  itemType: "article" | "project" | "component" | "tool";
  itemSlug: string;
}): Promise<{
  error: string | null;
  saved: boolean;
}> {
  const parsed = favoriteSchema.safeParse(input);

  if (!parsed.success) {
    return { error: "اطلاعات علاقه‌مندی معتبر نیست.", saved: false };
  }

  const { itemType, itemSlug } = parsed.data;
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      error: "برای استفاده از علاقه‌مندی‌ها ابتدا وارد حساب کاربری شوید.",
      saved: false,
    };
  }

  let contentExists = false;

  if (itemType === "article") {
    const { data } = await supabase
      .from("articles")
      .select("id")
      .eq("slug", itemSlug)
      .eq("status", "published")
      .maybeSingle();

    contentExists = Boolean(data);
  }

  if (itemType === "project") {
    const { data } = await supabase
      .from("projects")
      .select("id")
      .eq("slug", itemSlug)
      .eq("status", "published")
      .maybeSingle();

    contentExists = Boolean(data);
  }

  if (itemType === "component") {
    const { data } = await supabase
      .from("ui_components")
      .select("id")
      .eq("slug", itemSlug)
      .eq("status", "published")
      .maybeSingle();

    contentExists = Boolean(data);
  }

  if (itemType === "tool") {
    contentExists = DEVELOPER_TOOLS.some(
      (tool) => tool.slug === itemSlug,
    );
  }

  if (!contentExists) {
    return {
      error: "این محتوا وجود ندارد یا در دسترس نیست.",
      saved: false,
    };
  }

  const { data: existing, error: lookupError } = await supabase
    .from("favorites")
    .select("id")
    .eq("user_id", user.id)
    .eq("item_type", itemType)
    .eq("item_slug", itemSlug)
    .maybeSingle();

  if (lookupError) {
    return {
      error: "بررسی وضعیت علاقه‌مندی با خطا مواجه شد.",
      saved: false,
    };
  }

  if (existing) {
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("id", existing.id)
      .eq("user_id", user.id);

    if (error) {
      return {
        error: "حذف از علاقه‌مندی‌ها انجام نشد.",
        saved: true,
      };
    }

    revalidatePath("/favorites");
    revalidatePath("/profile");

    return { error: null, saved: false };
  }

  const { error } = await supabase.from("favorites").insert({
    user_id: user.id,
    item_type: itemType,
    item_slug: itemSlug,
  });

  if (error) {
    if (error.code === "23505") {
      return { error: null, saved: true };
    }

    return {
      error: "ذخیره در علاقه‌مندی‌ها انجام نشد.",
      saved: false,
    };
  }

  revalidatePath("/favorites");
  revalidatePath("/profile");

  return { error: null, saved: true };
}