
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ArrowRight, PencilLine, Sparkles } from "lucide-react";
import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import ProfileEditForm from "@/components/profile/ProfileEditForm";
import type { Profile } from "@/types/database";

export const metadata: Metadata = {
  title: "ویرایش پروفایل",
  description: "مدیریت اطلاعات شخصی و حرفه‌ای حساب کاربری",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function EditProfilePage() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (error || !data) {
    redirect("/profile");
  }

  const profile = data as Profile;

  return (
    <main
      dir="rtl"
      className="mx-auto w-full max-w-5xl px-4 pb-20 pt-10 sm:px-6 lg:pt-14"
    >
      <div className="mb-9">
        <Link
          href="/profile"
          className="mb-7 inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-sky-300"
        >
          <ArrowRight className="h-4 w-4" />
          بازگشت به پروفایل
        </Link>

        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-sky-400/20 bg-sky-400/10 text-sky-300">
            <PencilLine className="h-6 w-6" />
          </div>

          <div>
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-sky-400">
              <Sparkles className="h-3.5 w-3.5" />
              PROFILE SETTINGS
            </div>

            <h1 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              ویرایش پروفایل
            </h1>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              اطلاعات شخصی و هویت حرفه‌ای خود را مدیریت کنید.
            </p>
          </div>
        </div>
      </div>

      <ProfileEditForm profile={profile} />
    </main>
  );
}
