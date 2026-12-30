"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const profileSchema = z.object({
  displayName: z.string().trim().min(2).max(40),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_]{3,24}$/),
  bio: z.string().trim().max(160),
  skills: z.array(z.string().trim().min(1).max(30)).max(20),
  websiteUrl: z.string().url().max(255).or(z.literal("")),
  githubUrl: z.string().url().max(255).or(z.literal("")),
  linkedinUrl: z.string().url().max(255).or(z.literal("")),
  instagramUrl: z.string().url().max(255).or(z.literal("")),
  xUrl: z.string().url().max(255).or(z.literal("")),
});

type UpdateProfileResult = {
  error: string | null;
  success: boolean;
};

function getStoragePath(publicUrl: string | null) {
  if (!publicUrl) return null;

  const marker = "/storage/v1/object/public/profile-avatars/";
  const index = publicUrl.indexOf(marker);

  if (index === -1) return null;

  return decodeURIComponent(publicUrl.slice(index + marker.length));
}

export async function updateProfile(
  formData: FormData,
): Promise<UpdateProfileResult> {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      error: "برای ویرایش پروفایل ابتدا وارد حساب خود شوید.",
      success: false,
    };
  }

  const skills = String(formData.get("skills") ?? "")
    .split("\n")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const parsed = profileSchema.safeParse({
    displayName: formData.get("displayName"),
    username: formData.get("username"),
    bio: formData.get("bio"),
    skills,
    websiteUrl: formData.get("websiteUrl") ?? "",
    githubUrl: formData.get("githubUrl") ?? "",
    linkedinUrl: formData.get("linkedinUrl") ?? "",
    instagramUrl: formData.get("instagramUrl") ?? "",
    xUrl: formData.get("xUrl") ?? "",
  });

  if (!parsed.success) {
    return {
      error: "اطلاعات واردشده معتبر نیستند. فیلدها را بررسی کنید.",
      success: false,
    };
  }

  const { data: currentProfile, error: currentProfileError } = await supabase
    .from("profiles")
    .select("id, avatar_url")
    .eq("id", user.id)
    .maybeSingle();

  if (currentProfileError || !currentProfile) {
    return {
      error: "اطلاعات پروفایل پیدا نشد.",
      success: false,
    };
  }

  const avatar = formData.get("avatar");
  const shouldRemoveAvatar = formData.get("removeAvatar") === "true";

  let newAvatarUrl: string | null = shouldRemoveAvatar
    ? null
    : currentProfile.avatar_url;

  let uploadedPath: string | null = null;

  if (avatar instanceof File && avatar.size > 0) {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/avif",
    ];

    if (!allowedTypes.includes(avatar.type)) {
      return {
        error: "فرمت تصویر باید JPG، PNG، WebP یا AVIF باشد.",
        success: false,
      };
    }

    if (avatar.size > 5 * 1024 * 1024) {
      return {
        error: "حجم تصویر نباید بیشتر از ۵ مگابایت باشد.",
        success: false,
      };
    }

    const extensionByType: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
      "image/avif": "avif",
    };

    uploadedPath = `${user.id}/${crypto.randomUUID()}.${extensionByType[avatar.type]}`;

    const { error: uploadError } = await supabase.storage
      .from("profile-avatars")
      .upload(uploadedPath, avatar, {
        contentType: avatar.type,
        upsert: false,
        cacheControl: "3600",
      });

    if (uploadError) {
      return {
        error: "آپلود تصویر انجام نشد. دوباره تلاش کنید.",
        success: false,
      };
    }

    const { data: publicUrlData } = supabase.storage
      .from("profile-avatars")
      .getPublicUrl(uploadedPath);

    newAvatarUrl = publicUrlData.publicUrl;
  }

  const values = parsed.data;

  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      display_name: values.displayName,
      username: values.username,
      bio: values.bio,
      skills: values.skills,
      website_url: values.websiteUrl || null,
      github_url: values.githubUrl || null,
      linkedin_url: values.linkedinUrl || null,
      instagram_url: values.instagramUrl || null,
      x_url: values.xUrl || null,
      avatar_url: newAvatarUrl,
    })
    .eq("id", user.id)
    .select("id")
    .single();

  if (updateError) {
    if (uploadedPath) {
      await supabase.storage.from("profile-avatars").remove([uploadedPath]);
    }

    if (updateError.code === "23505") {
      return {
        error: "این Username قبلاً توسط کاربر دیگری انتخاب شده است.",
        success: false,
      };
    }

    if (updateError.code === "23514") {
      return {
        error: "یکی از مقادیر واردشده از محدودیت مجاز خارج است.",
        success: false,
      };
    }

    return {
      error: "ذخیره اطلاعات انجام نشد. دوباره تلاش کنید.",
      success: false,
    };
  }

  if (currentProfile.avatar_url && (uploadedPath || shouldRemoveAvatar)) {
    const oldPath = getStoragePath(currentProfile.avatar_url);

    if (oldPath && oldPath !== uploadedPath) {
      await supabase.storage.from("profile-avatars").remove([oldPath]);
    }
  }

  revalidatePath("/profile");
  revalidatePath("/profile/edit");
  revalidatePath("/", "layout");

  return {
    error: null,
    success: true,
  };
}
