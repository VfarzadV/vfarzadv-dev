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
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">داشبورد مدیریت</h1>
          <p className="text-sm text-slate-400 mt-1">
            نمای کلی محتوا و آمار پلتفرم VfarzadV Dev
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/articles/new"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-4 py-2.5 text-sm hover:opacity-95 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            <span>مقاله جدید</span>
          </Link>

          <Link
            href="/admin/components/new"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-sky-400/50 text-slate-200 px-4 py-2.5 text-sm transition-colors"
          >
            <Plus className="w-4 h-4 text-sky-400" />
            <span>کامپوننت جدید</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl bg-slate-900 border border-slate-800 p-5 flex items-start justify-between"
            >
              <div>
                <p className="text-sm text-slate-400">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-2">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-500 mt-1.5">{stat.sub}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                <Icon className="w-5 h-5 text-sky-400" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white">
            آخرین مقالات ثبت‌شده
          </h2>
          <Link
            href="/admin/articles"
            className="text-xs text-sky-400 hover:underline"
          >
            مشاهده همه
          </Link>
        </div>

        {recentArticlesRes.data && recentArticlesRes.data.length > 0 ? (
          <div className="divide-y divide-slate-800">
            {recentArticlesRes.data.map((article) => (
              <div
                key={article.id}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <div>
                  <Link
                    href={`/admin/articles/${article.id}`}
                    className="text-sm font-medium text-slate-200 hover:text-sky-400 transition-colors"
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
