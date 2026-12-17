import Link from "next/link";
import {
  BookOpen,
  Wrench,
  Layers,
  ArrowLeft,
  Sparkles,
  History,
  Clock,
} from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const featuredTools = [
  {
    slug: "json-to-typescript",
    title: "JSON to TypeScript",
    description: "فرمت‌دهی خودکار JSON و تبدیل آنی به Interfaceهای تایپ‌اسکریپت.",
  },
  {
    slug: "glass-shadow-generator",
    title: "Glass & Shadow Generator",
    description: "ساخت افکت شیشه‌ای و سایه‌های چندلایه با خروجی Tailwind CSS.",
  },
  {
    slug: "meta-og-preview",
    title: "Meta & Open Graph Preview",
    description: "پیش‌نمایش زنده لینک در گوگل، تلگرام و X به همراه کد Metadata.",
  },
  {
    slug: "code-playground",
    title: "Code Playground",
    description: "محیط آزمایش سریع کدهای HTML، CSS و JavaScript در مرورگر.",
  },
];

export const instant = false;

export default async function HomePage() {
  const supabase = await createServerSupabaseClient();

  const [articlesRes, componentsRes, changelogsRes] = await Promise.all([
    supabase
      .from("articles")
      .select("id, title, slug, excerpt, reading_time, published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(3),
    supabase
      .from("ui_components")
      .select("id, title, slug, description, version")
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(3),
    supabase
      .from("changelogs")
      .select("id, version, title, change_type, released_at")
      .order("released_at", { ascending: false })
      .limit(4),
  ]);

  const articles = articlesRes.data ?? [];
  const components = componentsRes.data ?? [];
  const changelogs = changelogsRes.data ?? [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-20">
      <section className="relative rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-8 sm:p-14 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-sky-400/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-400/10 border border-sky-400/20 px-3.5 py-1.5 text-xs text-sky-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>پلتفرم فنی و آزمایشگاه توسعه وب VfarzadV</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            مرجع یادداشت‌های مهندسی،{" "}
            <span className="bg-gradient-to-l from-sky-400 to-indigo-400 bg-clip-text text-transparent">
              ابزارهای برنامه‌نویسی
            </span>{" "}
            و کامپوننت‌های UI
          </h1>

          <p className="text-sm sm:text-base text-slate-400 leading-8">
            اینجا فضای تخصصی فرزاد وطن‌دوست (Farzad Vatandoust) برای به اشتراک
            گذاشتن تجربه‌های واقعی توسعه فرانت‌اند با React، Next.js و TypeScript،
            ارائه ابزارهای سریع برای برنامه‌نویسان و نمایش کامپوننت‌های آماده
            Tailwind CSS است.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-5 py-3 text-sm hover:opacity-95 transition-opacity"
            >
              <BookOpen className="w-4 h-4" />
              <span>مطالعه ژورنال فنی</span>
            </Link>

            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white px-5 py-3 text-sm transition-colors"
            >
              <Wrench className="w-4 h-4 text-sky-400" />
              <span>ابزارهای برنامه‌نویسی</span>
            </Link>

            <Link
              href="/ui"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white px-5 py-3 text-sm transition-colors"
            >
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>کتابخانه کامپوننت‌ها</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">تازه‌ترین مقالات ژورنال</h2>
            <p className="text-xs text-slate-400 mt-1">
              یادداشت‌های فنی، معماری فرانت‌اند و تجربیات ساخت پروژه
            </p>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:underline"
          >
            <span>همه مقالات</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {articles.map((article) => (
              <Link
                key={article.id}
                href={`/journal/${article.slug}`}
                className="group rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-400/50 p-6 flex flex-col justify-between transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    <span>{article.reading_time} دقیقه مطالعه</span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-sky-400 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-6 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-800/80 flex items-center justify-between text-xs text-sky-400">
                  <span>مطالعه مقاله</span>
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 text-center text-sm text-slate-400">
            هنوز مقاله‌ای منتشر نشده است. از پنل ادمین اولین مقاله خود را منتشر کنید.
          </div>
        )}
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">ابزارهای کاربردی توسعه‌دهندگان</h2>
            <p className="text-xs text-slate-400 mt-1">
              ابزارهای سریع و سمت کلاینت بدون نیاز به نصب
            </p>
          </div>
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:underline"
          >
            <span>مشاهده همه ابزارها</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-400/50 p-5 flex flex-col justify-between transition-colors"
            >
              <div className="space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                  <Wrench className="w-4 h-4 text-sky-400" />
                </div>
                <h3
                  dir="ltr"
                  className="text-sm font-bold text-white group-hover:text-sky-400 transition-colors"
                >
                  {tool.title}
                </h3>
                <p className="text-xs text-slate-400 leading-6">
                  {tool.description}
                </p>
              </div>

              <div className="pt-4 text-xs text-indigo-400 flex items-center gap-1">
                <span>اجرای ابزار</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">کامپوننت‌های UI</h2>
            <Link
              href="/ui"
              className="inline-flex items-center gap-1 text-xs text-sky-400 hover:underline"
            >
              <span>کتابخانه کامل</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>

          {components.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {components.map((item) => (
                <Link
                  key={item.id}
                  href={`/ui/${item.slug}`}
                  className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-400/50 p-5 space-y-2.5 transition-colors"
                >
                  <span
                    dir="ltr"
                    className="inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-sky-400"
                  >
                    v{item.version}
                  </span>
                  <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-5">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 text-xs text-slate-400">
              هنوز کامپوننتی در کتابخانه منتشر نشده است.
            </div>
          )}
        </section>

        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-sky-400" />
              <h2 className="text-lg font-bold text-white">آخرین تغییرات</h2>
            </div>
            <Link
              href="/changelog"
              className="text-xs text-sky-400 hover:underline"
            >
              همه نسخه‌ها
            </Link>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
            {changelogs.length > 0 ? (
              changelogs.map((log) => (
                <div
                  key={log.id}
                  className="border-b last:border-none border-slate-800 pb-3 last:pb-0"
                >
                  <div className="flex items-center gap-2">
                    <span
                      dir="ltr"
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-sky-400/10 text-sky-300"
                    >
                      {log.version}
                    </span>
                    <span className="text-xs font-medium text-slate-200 truncate">
                      {log.title}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-500">
                هنوز تغییری در Changelog ثبت نشده است.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}