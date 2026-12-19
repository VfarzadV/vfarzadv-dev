import Link from "next/link";
import {
  FileText,
  Component,
  FolderKanban,
  Eye,
  Plus,
  Wrench,
  Copy,
} from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  const supabase = await createServerSupabaseClient();

  const [
    articlesRes,
    componentsRes,
    projectsRes,
    viewsRes,
    toolUsesRes,
    codeCopiesRes,
    recentArticlesRes,
  ] = await Promise.all([
    supabase.from("articles").select("id, status", { count: "exact" }),
    supabase.from("ui_components").select("id, status", { count: "exact" }),
    supabase.from("projects").select("id", { count: "exact" }),
    supabase
      .from("analytics_events")
      .select("id", { count: "exact" })
      .eq("event_type", "page_view"),
    supabase
      .from("analytics_events")
      .select("id", { count: "exact" })
      .eq("event_type", "tool_use"),
    supabase
      .from("analytics_events")
      .select("id", { count: "exact" })
      .eq("event_type", "code_copy"),
    supabase
      .from("articles")
      .select("id, title, slug, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const publishedArticles =
    articlesRes.data?.filter((item) => item.status === "published").length ?? 0;
  const draftArticles =
    articlesRes.data?.filter((item) => item.status === "draft").length ?? 0;

  const stats = [
    {
      label: "مقالات ژورنال",
      value: articlesRes.count ?? 0,
      sub: `${publishedArticles} منتشرشده / ${draftArticles} پیش‌نویس`,
      icon: FileText,
    },
    {
      label: "کامپوننت‌های UI",
      value: componentsRes.count ?? 0,
      sub: "ثبت‌شده در کتابخانه",
      icon: Component,
    },
    {
      label: "پروژه‌ها",
      value: projectsRes.count ?? 0,
      sub: "نمونه‌کارهای مستقل",
      icon: FolderKanban,
    },
    {
      label: "بازدید صفحات",
      value: viewsRes.count ?? 0,
      sub: "مجموع رویدادهای بازدید",
      icon: Eye,
    },
    {
      label: "استفاده از ابزارها",
      value: toolUsesRes.count ?? 0,
      sub: "اجرای ابزارهای کلاینت",
      icon: Wrench,
    },
    {
      label: "کپی کدها",
      value: codeCopiesRes.count ?? 0,
      sub: "کپی کامپوننت و بلوک کد",
      icon: Copy,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-medium text-sky-400">نمای کلی مجموعه</p>
          <h1 className="text-2xl font-bold text-white sm:text-[28px]">داشبورد مدیریت</h1>
          <p className="mt-1.5 text-sm text-slate-400">
            نمای کلی محتوا و آمار پلتفرم VfarzadV Dev
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/articles/new"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-sky-400 px-4 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
          >
            <Plus className="w-4 h-4" />
            <span>مقاله جدید</span>
          </Link>

          <Link
            href="/admin/components/new"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 text-sm text-slate-200 transition hover:border-sky-400/30 hover:bg-sky-400/[0.06]"
          >
            <Plus className="w-4 h-4 text-sky-400" />
            <span>کامپوننت جدید</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="group flex min-h-36 items-start justify-between rounded-2xl border border-white/[0.07] bg-[#0d1322] p-5 transition hover:-translate-y-0.5 hover:border-sky-400/20"
            >
              <div>
                <p className="text-xs text-slate-400">{stat.label}</p>
                <p className="mt-3 text-3xl font-bold tracking-tight text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-[11px] leading-5 text-slate-500">{stat.sub}</p>
              </div>
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-sky-400/10 bg-sky-400/[0.07]">
                <Icon className="h-5 w-5 text-sky-300" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d1322]">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
          <h2 className="text-base font-semibold text-white">
            آخرین مقالات ثبت‌شده
          </h2>
          <Link
            href="/admin/articles"
            className="text-xs text-sky-400 transition hover:text-sky-300"
          >
            مشاهده همه
          </Link>
        </div>

        {recentArticlesRes.data && recentArticlesRes.data.length > 0 ? (
          <div className="divide-y divide-white/[0.06]">
            {recentArticlesRes.data.map((article) => (
              <div
                key={article.id}
                className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-white/[0.025]"
              >
                <div>
                  <Link
                    href={`/admin/articles/${article.id}`}
                    className="text-sm font-medium text-slate-200 transition hover:text-sky-300"
                  >
                    {article.title}
                  </Link>
                  <p className="text-xs text-slate-500 mt-0.5" dir="ltr">
                    /journal/{article.slug}
                  </p>
                </div>

                <span
                  className={`text-xs px-2.5 py-1 rounded-full border ${
                    article.status === "published"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                  }`}
                >
                  {article.status === "published" ? "منتشرشده" : "پیش‌نویس"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 py-6 text-center">
            هنوز مقاله‌ای ثبت نشده است. اولین مقاله خود را ایجاد کنید.
          </p>
        )}
      </div>
    </div>
  );
}
