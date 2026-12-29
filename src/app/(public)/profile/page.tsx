import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  CalendarDays,
  Mail,
  Settings,
  UserRound,
} from "lucide-react";
import { logoutUser } from "@/actions/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/database";

export const metadata: Metadata = {
  title: "پروفایل من",
  description: "فضای شخصی کاربر در VfarzadV Dev",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ProfilePage() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  const profile = data as Profile | null;

  if (!profile) {
    return (
      <div
        dir="rtl"
        className="mx-auto flex min-h-[65vh] max-w-3xl items-center justify-center px-4 py-16"
      >
        <div className="iso-surface w-full rounded-2xl p-8 text-center">
          <UserRound className="mx-auto h-10 w-10 text-sky-300" />
          <h1 className="mt-5 text-xl font-bold text-white">
            پروفایل هنوز آماده نیست
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-400">
            اطلاعات پروفایل شما پیدا نشد. ابتدا Migration مربوط به حساب
            کاربری را در Supabase اجرا کنید.
          </p>
        </div>
      </div>
    );
  }

  const displayName = profile.display_name || profile.username;
  const joinedAt = new Date(profile.created_at).toLocaleDateString("fa-IR");

  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:py-16"
    >
      <div className="mb-8">
        <span className="text-xs font-semibold tracking-wider text-sky-300">
          PERSONAL WORKSPACE
        </span>
        <h1 className="mt-3 text-3xl font-bold text-white">
          پروفایل من
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-400">
          اطلاعات حساب و فضای شخصی شما در VfarzadV Dev
        </p>
      </div>

      <section className="iso-hero overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-9">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-3xl border border-sky-400/20 bg-sky-400/10">
            {profile.avatar_url ? (
              <Image
                src={profile.avatar_url}
                alt={displayName}
                fill
                unoptimized
                sizes="96px"
                className="object-cover"
              />
            ) : (
              <UserRound className="h-10 w-10 text-sky-300" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-bold text-white">
              {displayName}
            </h2>

            <p className="mt-2 font-mono text-sm text-sky-300" dir="ltr">
              @{profile.username}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              {profile.bio || "هنوز توضیحی برای این پروفایل ثبت نشده است."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/profile/edit"
              className="iso-button inline-flex h-10 items-center gap-2 rounded-xl bg-sky-400 px-4 text-xs font-bold text-slate-950"
            >
              <Settings className="h-4 w-4" />
              ویرایش پروفایل
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-3 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
            <Mail className="h-4 w-4 text-sky-300" />
            <div className="min-w-0">
              <p className="text-[11px] text-slate-500">ایمیل حساب</p>
              <p className="mt-1 truncate text-sm text-slate-200" dir="ltr">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
            <CalendarDays className="h-4 w-4 text-sky-300" />
            <div>
              <p className="text-[11px] text-slate-500">تاریخ عضویت</p>
              <p className="mt-1 text-sm text-slate-200">{joinedAt}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="iso-surface rounded-2xl p-6">
          <h3 className="font-bold text-white">مجموعه شخصی</h3>
          <p className="mt-2 text-sm leading-7 text-slate-400">
            در مرحله بعد، کامپوننت‌ها، ابزارها، مقالات و منابع منتخب شما
            در این قسمت نمایش داده خواهند شد.
          </p>
          <span className="mt-4 inline-flex rounded-lg border border-sky-400/15 bg-sky-400/[0.07] px-3 py-1.5 text-xs text-sky-300">
            در حال توسعه
          </span>
        </div>

        <div className="iso-surface rounded-2xl p-6">
          <h3 className="font-bold text-white">تنظیمات حساب</h3>
          <p className="mt-2 text-sm leading-7 text-slate-400">
            مدیریت اطلاعات پروفایل و تنظیمات شخصی در این بخش قرار خواهد
            گرفت.
          </p>
          <Link
            href="/profile/edit"
            className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-sky-300 hover:text-sky-200"
          >
            مدیریت پروفایل
          </Link>
        </div>
      </section>

      <form action={logoutUser} className="mt-8 flex justify-end">
        <button
          type="submit"
          className="rounded-xl border border-red-400/20 bg-red-500/[0.06] px-5 py-3 text-xs font-semibold text-red-300 transition hover:bg-red-500/10"
        >
          خروج از حساب کاربری
        </button>
      </form>
    </div>
  );
}