"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function loginAdmin(formData: {
  email: string;
  password: string;
}): Promise<{ error: string | null }> {
  const parsed = loginSchema.safeParse(formData);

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
    return { error: "این حساب کاربری اجازه دسترسی به پنل ادمین را ندارد." };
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