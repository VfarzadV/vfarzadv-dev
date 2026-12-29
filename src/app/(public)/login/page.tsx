import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "@/components/auth/AuthForm";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "ورود به حساب کاربری",
  description: "ورود به فضای شخصی VfarzadV Dev",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LoginPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/profile");
  }

  return (
    <div
      dir="rtl"
      className="mx-auto flex min-h-[75vh] max-w-7xl items-center justify-center px-4 py-16"
    >
      <AuthForm mode="login" />
    </div>
  );
}
