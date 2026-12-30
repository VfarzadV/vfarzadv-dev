import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  AtSign,
  LogOut,
  CalendarDays,
  CheckCircle2,
  CircleUserRound,
  FolderHeart,
  Globe,
  Mail,
  Pencil,
  Settings2,
  ShieldCheck,
  Sparkles,
  UserRound,
  Code2,
  Camera,
  BriefcaseBusiness,
  BookOpen,
  FolderGit2,
  Wrench,
  Bookmark,
} from "lucide-react";

import { logoutUser } from "@/actions/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Profile } from "@/types/database";
import MotionCard from "@/components/motion/MotionCard";

export const metadata: Metadata = {
  title: "پروفایل من",
  description: "فضای شخصی و داشبورد کاربری در VfarzadV Dev",
  robots: {
    index: false,
    follow: false,
  },
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5">
      <p className="text-[10px] font-bold tracking-[0.2em] text-sky-400">
        {eyebrow}
      </p>

      <h2 className="mt-2 text-xl font-bold text-white">{title}</h2>

      <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
    </div>
  );
}

function InfoItem({
  icon: Icon,
  label,
  value,
  direction,
}: {
  icon: typeof UserRound;
  label: string;
  value: string;
  direction?: "ltr" | "rtl";
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.07] bg-slate-950/30 p-4">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-sky-400/15 bg-sky-400/[0.07] text-sky-300">
        <Icon className="h-4 w-4" />
      </div>

      <div className="min-w-0">
        <p className="text-[11px] text-slate-500">{label}</p>

        <p
          dir={direction}
          className="mt-1 truncate text-sm font-medium text-slate-200"
        >
          {value}
        </p>
      </div>
    </div>
  );
}

export default async function ProfilePage() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data, error: profileError } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError) {
    throw new Error("امکان دریافت اطلاعات پروفایل وجود ندارد.");
  }

  if (!data) {
    return (
      <div
        dir="rtl"
        className="mx-auto flex min-h-[65vh] max-w-3xl items-center justify-center px-4 py-16"
      >
        <div className="iso-surface w-full rounded-3xl p-8 text-center sm:p-12">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-sky-400/20 bg-sky-400/10 text-sky-300">
            <UserRound className="h-8 w-8" />
          </div>

          <h1 className="mt-6 text-xl font-bold text-white">
            پروفایل هنوز آماده نیست
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-8 text-slate-400">
            اطلاعات پروفایل شما پیدا نشد. وضعیت جدول profiles و اجرای Migration
            حساب کاربری را در Supabase بررسی کنید.
          </p>

          <Link
            href="/"
            className="iso-button mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-sky-400 px-5 text-sm font-bold text-slate-950"
          >
            بازگشت به صفحه اصلی
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  const profile = data as Profile;

  const favoriteTypes = ["article", "project", "component", "tool"] as const;

  const favoriteCountResults = await Promise.all(
    favoriteTypes.map((itemType) =>
      supabase
        .from("favorites")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id)
        .eq("item_type", itemType),
    ),
  );

  if (favoriteCountResults.some((result) => result.error)) {
    throw new Error("امکان دریافت آمار علاقه‌مندی‌ها وجود ندارد.");
  }

  const favoriteCounts = {
    article: favoriteCountResults[0].count ?? 0,
    project: favoriteCountResults[1].count ?? 0,
    component: favoriteCountResults[2].count ?? 0,
    tool: favoriteCountResults[3].count ?? 0,
  };

  const totalFavorites =
    favoriteCounts.article +
    favoriteCounts.project +
    favoriteCounts.component +
    favoriteCounts.tool;

  const { data: recentActivities, error: activitiesError } = await supabase
    .from("user_activities")
    .select("id, action, item_type, item_slug, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5);

  if (activitiesError) {
    throw new Error("امکان دریافت تاریخچه فعالیت‌ها وجود ندارد.");
  }

  const activities = recentActivities ?? [];

  const activityTypeLabels: Record<string, string> = {
    article: "مقاله",
    project: "پروژه",
    component: "کامپوننت",
    tool: "ابزار",
  };

  const displayName = profile.display_name?.trim() || profile.username;

  const joinedAt = new Date(profile.created_at).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const skills = profile.skills ?? [];

  const socialLinks = [
    {
      label: "Website",
      href: profile.website_url,
      icon: Globe,
    },
    {
      label: "GitHub",
      href: profile.github_url,
      icon: Code2,
    },
    {
      label: "LinkedIn",
      href: profile.linkedin_url,
      icon: BriefcaseBusiness,
    },
    {
      label: "Instagram",
      href: profile.instagram_url,
      icon: Camera,
    },
    {
      label: "X",
      href: profile.x_url,
      icon: Globe,
    },
  ].filter(
    (
      item,
    ): item is typeof item & {
      href: string;
    } => Boolean(item.href),
  );

  const completionItems = [
    Boolean(profile.display_name?.trim()),
    Boolean(profile.bio?.trim()),
    Boolean(profile.avatar_url),
    skills.length > 0,
    Boolean(profile.website_url || profile.github_url),
    Boolean(profile.linkedin_url || profile.instagram_url || profile.x_url),
  ];

  const completedCount = completionItems.filter(Boolean).length;

  const completionPercentage = Math.round(
    (completedCount / completionItems.length) * 100,
  );

  return (
    <div
      dir="rtl"
      className="mx-auto w-full max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:pt-14"
    >
      {/* Page heading */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/15 bg-sky-400/[0.06] px-3 py-1.5 text-[10px] font-bold tracking-wider text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            PERSONAL WORKSPACE
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
            فضای شخصی من
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
            مدیریت هویت، اطلاعات حساب و محتوای شخصی شما در VfarzadV Dev.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            حساب کاربری شما فعال است
          </div>

          <Link
            href="/profile/edit"
            className="iso-button inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-sky-400/20 bg-sky-400/10 px-4 text-xs font-bold text-sky-300 transition hover:border-sky-400/40 hover:bg-sky-400/15"
          >
            <Pencil className="h-4 w-4" />
            ویرایش پروفایل
          </Link>
        </div>
      </div>

      {/* Profile hero */}
      <section className="iso-hero relative overflow-hidden rounded-[28px] border border-white/10">
        <div className="pointer-events-none absolute -left-20 -top-28 h-80 w-80 rounded-full border border-sky-400/[0.08]" />

        <div className="pointer-events-none absolute -left-10 -top-16 h-60 w-60 rounded-full border border-indigo-400/[0.08]" />

        <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-sky-500/[0.06] blur-3xl" />

        <div className="relative z-10 p-6 sm:p-9 lg:p-10">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center">
            {/* Avatar */}
            <div className="relative mx-auto shrink-0 sm:mx-0">
              <div className="absolute -inset-2 rounded-[30px] bg-linear-to-br from-sky-400/30 via-indigo-500/20 to-transparent blur-xl" />

              <div className="relative grid h-28 w-28 place-items-center overflow-hidden rounded-[26px] border border-sky-300/25 bg-slate-900 shadow-[0_18px_40px_rgba(2,6,23,0.5)] sm:h-32 sm:w-32">
                {profile.avatar_url ? (
                  <Image
                    src={profile.avatar_url}
                    alt={displayName}
                    fill
                    unoptimized
                    sizes="128px"
                    className="object-cover"
                  />
                ) : (
                  <UserRound className="h-12 w-12 text-sky-300" />
                )}
              </div>

              <span className="absolute -bottom-2 -left-2 grid h-8 w-8 place-items-center rounded-xl border border-slate-800 bg-emerald-400 text-slate-950 shadow-lg">
                <CheckCircle2 className="h-4 w-4" />
              </span>
            </div>

            {/* Identity */}
            <div className="min-w-0 flex-1 text-center sm:text-right">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span className="rounded-full border border-emerald-400/15 bg-emerald-400/[0.07] px-3 py-1 text-[10px] font-semibold text-emerald-300">
                  عضو VfarzadV
                </span>

                <span className="rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1 text-[10px] font-medium text-slate-400">
                  Personal Account
                </span>
              </div>

              <h2 className="mt-4 break-words text-2xl font-black text-white sm:text-3xl">
                {displayName}
              </h2>

              <p
                dir="ltr"
                className="mt-2 text-sm font-medium tracking-wide text-sky-300"
              >
                @{profile.username}
              </p>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-slate-300 sm:mx-0">
                {profile.bio ||
                  "هنوز توضیحی برای این پروفایل ثبت نشده است. با تکمیل اطلاعات، هویت حرفه‌ای خود را در VfarzadV بسازید."}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-slate-400 sm:justify-start">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-sky-400" />
                  عضویت از {joinedAt}
                </span>

                <span className="inline-flex items-center gap-2">
                  <AtSign className="h-4 w-4 text-sky-400" />
                  <span dir="ltr">{profile.username}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Completion */}
          <div className="mt-9 rounded-2xl border border-white/[0.08] bg-slate-950/35 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-white">
                  تکمیل اطلاعات پروفایل
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  با افزودن تصویر، مهارت‌ها و لینک‌های حرفه‌ای، پروفایل خود را
                  کامل‌تر کنید.
                </p>
              </div>

              <span className="font-mono text-lg font-bold text-sky-300">
                {completionPercentage}%
              </span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-linear-to-l from-sky-400 to-indigo-500 transition-all"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Account overview */}
      <div className="mt-12">
        <SectionHeading
          eyebrow="ACCOUNT OVERVIEW"
          title="اطلاعات حساب"
          description="اطلاعات اصلی حساب کاربری شما در یک نگاه."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <MotionCard className="iso-surface rounded-2xl p-4">
            <InfoItem icon={UserRound} label="نام نمایشی" value={displayName} />
          </MotionCard>

          <MotionCard className="iso-surface rounded-2xl p-4">
            <InfoItem
              icon={AtSign}
              label="نام کاربری"
              value={`@${profile.username}`}
              direction="ltr"
            />
          </MotionCard>

          <MotionCard className="iso-surface rounded-2xl p-4">
            <InfoItem
              icon={Mail}
              label="ایمیل حساب"
              value={user.email || "ثبت نشده"}
              direction="ltr"
            />
          </MotionCard>

          <MotionCard className="iso-surface rounded-2xl p-4">
            <InfoItem
              icon={CalendarDays}
              label="تاریخ عضویت"
              value={joinedAt}
            />
          </MotionCard>

          <MotionCard className="iso-surface rounded-2xl p-4">
            <InfoItem icon={ShieldCheck} label="وضعیت حساب" value="فعال" />
          </MotionCard>

          <MotionCard className="iso-surface rounded-2xl p-4">
            <InfoItem
              icon={CircleUserRound}
              label="نوع حساب"
              value="حساب شخصی"
            />
          </MotionCard>
        </div>
      </div>

      {/* Professional identity */}
      <section className="mt-12">
        <SectionHeading
          eyebrow="PROFESSIONAL IDENTITY"
          title="هویت حرفه‌ای"
          description="مهارت‌ها، تکنولوژی‌ها و راه‌های ارتباطی شما."
        />

        <div className="iso-surface rounded-3xl p-5 sm:p-7">
          {skills.length > 0 ? (
            <div>
              <h3 className="text-sm font-bold text-white">
                Skills & Technologies
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-sky-400/15 bg-sky-400/[0.07] px-3 py-2 text-xs font-medium text-sky-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-white/10 p-5 text-center">
              <Code2 className="mx-auto h-6 w-6 text-slate-500" />

              <p className="mt-3 text-sm text-slate-400">
                هنوز مهارتی اضافه نکرده‌اید.
              </p>
            </div>
          )}

          <div className="mt-7 border-t border-white/[0.07] pt-6">
            <h3 className="text-sm font-bold text-white">
              Links & Social Media
            </h3>

            {socialLinks.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-medium text-slate-300 transition hover:border-sky-400/30 hover:text-sky-300"
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
              </div>
            ) : (
              <p className="mt-4 text-xs leading-7 text-slate-500">
                هنوز لینک حرفه‌ای یا شبکه اجتماعی اضافه نشده است.
              </p>
            )}
          </div>

          <div className="mt-6">
            <Link
              href="/profile/edit"
              className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300 transition hover:text-sky-200"
            >
              تکمیل اطلاعات حرفه‌ای
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Personal workspace */}
      <div className="mt-12">
        <SectionHeading
          eyebrow="YOUR WORKSPACE"
          title="فضای شخصی شما"
          description="دسترسی به محتواها و فعالیت‌های شخصی در یک محیط یکپارچه."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <MotionCard className="iso-surface group rounded-3xl p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-sky-400/20 bg-sky-400/[0.08] text-sky-300">
                <FolderHeart className="h-6 w-6" />
              </div>

              <span className="rounded-full border border-sky-400/20 bg-sky-400/[0.08] px-3 py-1 text-[10px] font-semibold text-sky-300">
                {totalFavorites.toLocaleString("fa-IR")} مورد ذخیره‌شده
              </span>
            </div>

            <h3 className="mt-6 text-lg font-bold text-white">My Collection</h3>

            <p className="mt-2 text-sm leading-8 text-slate-400">
              مجموعه شخصی شما شامل مقاله‌ها، پروژه‌ها، کامپوننت‌ها و ابزارهایی
              است که برای دسترسی سریع‌تر ذخیره کرده‌اید.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                {
                  label: "مقالات",
                  count: favoriteCounts.article,
                  icon: BookOpen,
                },
                {
                  label: "پروژه‌ها",
                  count: favoriteCounts.project,
                  icon: FolderGit2,
                },
                {
                  label: "کامپوننت‌ها",
                  count: favoriteCounts.component,
                  icon: Code2,
                },
                {
                  label: "ابزارها",
                  count: favoriteCounts.tool,
                  icon: Wrench,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-slate-950/30 px-3 py-3"
                  >
                    <span className="flex items-center gap-2 text-xs text-slate-400">
                      <Icon className="h-3.5 w-3.5 text-sky-400" />
                      {item.label}
                    </span>

                    <span className="text-sm font-bold tabular-nums text-white">
                      {item.count.toLocaleString("fa-IR")}
                    </span>
                  </div>
                );
              })}
            </div>

            <Link
              href="/favorites"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-sky-300 transition-colors hover:text-sky-200"
            >
              مشاهده مجموعه علاقه‌مندی‌ها
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </MotionCard>

          {/* Recent Activity */}
          <MotionCard className="iso-surface group rounded-3xl p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-indigo-400/20 bg-indigo-400/[0.08] text-indigo-300">
                <Activity className="h-6 w-6" />
              </div>

              <span className="rounded-full border border-indigo-400/20 bg-indigo-400/[0.08] px-3 py-1 text-[10px] text-indigo-300">
                {activities.length.toLocaleString("fa-IR")} فعالیت اخیر
              </span>
            </div>

            <h3 className="mt-6 text-lg font-bold text-white">
              Recent Activity
            </h3>

            <p className="mt-2 text-sm leading-8 text-slate-400">
              آخرین تغییرات و فعالیت‌های شما در مجموعه علاقه‌مندی‌ها.
            </p>

            {activities.length > 0 ? (
              <div className="mt-5 space-y-3">
                {activities.map((activity) => {
                  const isAdded = activity.action === "favorite_added";

                  const date = new Date(activity.created_at).toLocaleString(
                    "fa-IR",
                    {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    },
                  );

                  return (
                    <div
                      key={activity.id}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-slate-950/30 p-3"
                    >
                      <div
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                          isAdded
                            ? "bg-emerald-400/10 text-emerald-300"
                            : "bg-rose-400/10 text-rose-300"
                        }`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-200">
                          {isAdded ? "ذخیره شد" : "از علاقه‌مندی‌ها حذف شد"}{" "}
                          <span className="text-sky-300">
                            {activityTypeLabels[String(activity.item_type)] ??
                              "مورد"}
                          </span>
                        </p>

                        <p
                          dir="ltr"
                          className="mt-1 truncate text-[10px] text-slate-500"
                        >
                          {activity.item_slug}
                        </p>
                      </div>

                      <span className="shrink-0 text-[9px] text-slate-500">
                        {date}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-dashed border-white/10 p-5 text-center">
                <Activity className="mx-auto h-6 w-6 text-slate-500" />

                <p className="mt-3 text-xs leading-6 text-slate-400">
                  هنوز فعالیتی ثبت نشده است.
                </p>
              </div>
            )}

            <Link
              href="/favorites"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-indigo-300 transition hover:text-indigo-200"
            >
              مشاهده مجموعه علاقه‌مندی‌ها
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </MotionCard>
        </div>
      </div>

      {/* Account management */}
      <div className="mt-12">
        <SectionHeading
          eyebrow="ACCOUNT MANAGEMENT"
          title="مدیریت حساب"
          description="دسترسی به امکانات مدیریتی حساب کاربری."
        />

        <div className="iso-surface flex flex-col gap-5 rounded-3xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-slate-400/15 bg-slate-400/[0.06] text-slate-300">
              <Settings2 className="h-5 w-5" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">
                تنظیمات حساب کاربری
              </h3>

              <p className="mt-1 text-xs leading-6 text-slate-400">
                ویرایش اطلاعات، مدیریت تصویر و تنظیمات شخصی.
              </p>
            </div>
          </div>

          <Link
            href="/profile/edit"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-sky-400/15 bg-sky-400/[0.06] px-4 py-3 text-xs font-semibold text-sky-300 transition hover:bg-sky-400/10 sm:self-auto"
          >
            ویرایش اطلاعات
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Logout */}
      <form
        action={logoutUser}
        className="mt-10 flex justify-center border-t border-white/[0.07] pt-8"
      >
        <button
          type="submit"
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/[0.06] px-5 text-xs font-semibold text-red-300 transition hover:border-red-400/40 hover:bg-red-500/10"
        >
          <LogOut className="h-4 w-4" />
          خروج از حساب کاربری
        </button>
      </form>
    </div>
  );
}
