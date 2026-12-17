import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function requireAdminUser() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/admin/login");
  }

  const allowedUserId = process.env.ADMIN_ALLOWED_USER_ID;

  if (!allowedUserId || user.id !== allowedUserId) {
    redirect("/admin/login");
  }

  return user;
}

export async function verifyAdminAction() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { authorized: false as const, user: null, supabase };
  }

  const allowedUserId = process.env.ADMIN_ALLOWED_USER_ID;

  if (!allowedUserId || user.id !== allowedUserId) {
    return { authorized: false as const, user: null, supabase };
  }

  return { authorized: true as const, user, supabase };
}
