"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const favoriteSectionSchema = z.enum([
  "section-overview",
  "section-journal",
  "section-tools",
  "section-components",
  "section-changelog",
]);

export type FavoriteSectionId = z.infer<
  typeof favoriteSectionSchema
>;

type ToggleFavoriteSectionResult = {
  error: string | null;
  saved: boolean;
};

export async function toggleFavoriteSection(
  sectionId: string,
): Promise<ToggleFavoriteSectionResult> {
  const parsed = favoriteSectionSchema.safeParse(sectionId);

  if (!parsed.success) {
    return {
      error: "بخش انتخاب‌شده معتبر نیست.",
      saved: false,
    };
  }

  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      error: "برای ذخیره سکشن‌ها ابتدا وارد حساب کاربری شوید.",
      saved: false,
    };
  }

  const { data: existing, error: lookupError } = await supabase
    .from("user_favorite_sections")
    .select("id")
    .eq("user_id", user.id)
    .eq("section_id", parsed.data)
    .maybeSingle();

  if (lookupError) {
    console.error("Failed to check favorite section:", lookupError);

    return {
      error: "بررسی وضعیت سکشن با خطا مواجه شد.",
      saved: false,
    };
  }

  if (existing) {
    const { error: deleteError } = await supabase
      .from("user_favorite_sections")
      .delete()
      .eq("id", existing.id)
      .eq("user_id", user.id);

    if (deleteError) {
      console.error(
        "Failed to remove favorite section:",
        deleteError,
      );

      return {
        error: "حذف سکشن از علاقه‌مندی‌ها انجام نشد.",
        saved: true,
      };
    }

    revalidatePath("/");

    return {
      error: null,
      saved: false,
    };
  }

  const { error: insertError } = await supabase
    .from("user_favorite_sections")
    .insert({
      user_id: user.id,
      section_id: parsed.data,
    });

  if (insertError) {
    if (insertError.code === "23505") {
      return {
        error: null,
        saved: true,
      };
    }

    console.error(
      "Failed to save favorite section:",
      insertError,
    );

    return {
      error: "ذخیره سکشن انجام نشد.",
      saved: false,
    };
  }

  revalidatePath("/");

  return {
    error: null,
    saved: true,
  };
}