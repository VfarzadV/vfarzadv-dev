"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8),
});

const registerSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8),
  displayName: z.string().trim().min(2).max(40),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_]{3,24}$/),
});

export async function loginAdmin(formData: {
  email: string;
  password: string;
}): Promise<{ error: string | null }> {
  const parsed = z
    .object({
      email: z.string().email(),
      password: z.string().min(6),
    })
    .safeParse(formData);

  if (!parsed.success) {
    return { error: "ایمیل یا رمز عبور نامعتبر است." };
  }

  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return { error: "اطلاعات ورود صحیح نیست." };
  }

  const allowedUserId = process.env.ADMIN_ALLOWED_USER_ID;

  if (!allowedUserId || data.user.id !== allowedUserId) {
    await supabase.auth.signOut();
    return {
      error: "این حساب کاربری اجازه دسترسی به پنل ادمین را ندارد.",
    };
  }

  revalidatePath("/admin", "layout");
  redirect("/admin/dashboard");
}

export async function logoutAdmin(): Promise<void> {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();

  revalidatePath("/admin", "layout");
  redirect("/admin/login");
}

export async function registerUser(formData: {
  email: string;
  password: string;
  displayName: string;
  username: string;
}): Promise<{
  error: string | null;
  message?: string;
}> {
  const parsed = registerSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      error: "اطلاعات واردشده معتبر نیست. لطفاً فیلدها را بررسی کنید.",
    };
  }

  const supabase = await createServerSupabaseClient();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dev.vfarzadv.ir";

  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: {
        display_name: parsed.data.displayName,
        username: parsed.data.username,
      },
      emailRedirectTo: `${siteUrl}/auth/callback?next=/profile`,
    },
  });
  

  if (error) {
    if (
      error.message.toLowerCase().includes("duplicate key") ||
      error.message.toLowerCase().includes("profiles_username_lower_unique")
    ) {
      return {
        error: "این Username قبلاً انتخاب شده است.",
      };
    }

    return {
      error: "ثبت‌نام انجام نشد. لطفاً اطلاعات را بررسی و دوباره تلاش کنید.",
    };
  }

  if (data.session) {
    revalidatePath("/", "layout");
    redirect("/profile");
  }

  return {
    error: null,
    message:
      "حساب شما ایجاد شد. برای فعال‌سازی آن، لینک تأیید ارسال‌شده به ایمیلتان را باز کنید.",
  };
}

export async function loginUser(formData: {
  email: string;
  password: string;
}): Promise<{ error: string | null }> {
  const parsed = loginSchema.safeParse(formData);

  if (!parsed.success) {
    return { error: "ایمیل یا رمز عبور معتبر نیست." };
  }

  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return {
      error: "ورود انجام نشد. ایمیل یا رمز عبور را بررسی کنید.",
    };
  }

  revalidatePath("/", "layout");
  redirect("/profile");
}

export async function logoutUser(): Promise<void> {
  const supabase = await createServerSupabaseClient();

  await supabase.auth.signOut();

  revalidatePath("/", "layout");
  redirect("/");
}
