import Link from "next/link";
import type { Metadata } from "next";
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
import JsonLd from "@/components/seo/JsonLd";
import MotionCard from "@/components/motion/MotionCard";

export const metadata: Metadata = {
  title: "ژورنال، ابزارها و کتابخانه کامپوننت‌های فرانت‌اند",
  description:
    "VfarzadV Dev پلتفرم تخصصی یادداشت‌های مهندسی React و Next.js، ابزارهای توسعه، کامپوننت‌های UI و پروژه‌های فرزاد وطن‌دوست است.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "VfarzadV Dev | مهندسی فرانت‌اند و ابزارهای توسعه",
    description:
      "ژورنال فنی، ابزارهای کاربردی، کامپوننت‌های React و نمونه‌کارهای Next.js.",
    url: "/",
  },
};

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
    <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "VfarzadV Dev",
          description:
            "ژورنال و ابزارهای تخصصی توسعه فرانت‌اند، React، Next.js و TypeScript.",
          inLanguage: "fa-IR",
          isAccessibleForFree: true,
          mainEntity: {
            "@type": "ItemList",
            itemListOrder: "https://schema.org/ItemListOrderDescending",
            numberOfItems: 4,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "ژورنال فنی", url: "/journal" },
              { "@type": "ListItem", position: 2, name: "ابزارهای توسعه", url: "/tools" },
              { "@type": "ListItem", position: 3, name: "کامپوننت‌های UI", url: "/ui" },
              { "@type": "ListItem", position: 4, name: "پروژه‌ها", url: "/projects" },
            ],
          },
        }}
      />
      <section className="relative mb-16 overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#0d1322] px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
        <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="pointer-events-none absolute -left-28 -top-32 h-80 w-80 rounded-full bg-sky-400/[0.09] blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 h-72 w-72 rounded-full bg-indigo-500/[0.08] blur-[100px]" />

        <div className="relative max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/15 bg-sky-400/[0.07] px-3.5 py-1.5 text-xs text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>پلتفرم فنی و آزمایشگاه توسعه وب VfarzadV</span>
          </div>

          <h1 className="max-w-3xl text-3xl font-bold leading-[1.45] text-white sm:text-5xl sm:leading-[1.35]">
            مرجع یادداشت‌های مهندسی،{" "}
            <span className="bg-gradient-to-l from-sky-400 to-indigo-400 bg-clip-text text-transparent">
              ابزارهای برنامه‌نویسی
            </span>{" "}
            و کامپوننت‌های UI
          </h1>

          <p className="max-w-3xl text-sm leading-8 text-slate-400 sm:text-base">
            اینجا فضای تخصصی فرزاد وطن‌دوست (Farzad Vatandoust) برای به اشتراک
            گذاشتن تجربه‌های واقعی توسعه فرانت‌اند با React، Next.js و TypeScript،
            ارائه ابزارهای سریع برای برنامه‌نویسان و نمایش کامپوننت‌های آماده
            Tailwind CSS است.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/journal"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-sky-400 px-5 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
            >
              <BookOpen className="w-4 h-4" />
              <span>مطالعه ژورنال فنی</span>
            </Link>

            <Link
              href="/tools"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-5 text-sm text-slate-200 transition hover:border-sky-400/30 hover:bg-sky-400/[0.06]"
            >
              <Wrench className="w-4 h-4 text-sky-400" />
              <span>ابزارهای برنامه‌نویسی</span>
            </Link>

            <Link
              href="/ui"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-5 text-sm text-slate-200 transition hover:border-indigo-400/30 hover:bg-indigo-400/[0.06]"
            >
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>کتابخانه کامپوننت‌ها</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="mb-16 space-y-6">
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
              <MotionCard key={article.id} className="h-full">
              <Link
                href={`/journal/${article.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0d1322] p-6 transition hover:-translate-y-0.5 hover:border-sky-400/25"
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
              </MotionCard>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 text-center text-sm text-slate-400">
            هنوز مقاله‌ای منتشر نشده است. از پنل ادمین اولین مقاله خود را منتشر کنید.
          </div>
        )}
      </section>

      <section className="mb-16 space-y-6">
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
            <MotionCard key={tool.slug} className="h-full">
              <Link
                href={`/tools/${tool.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0d1322] p-5 transition hover:border-indigo-400/25"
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
            </MotionCard>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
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
                <MotionCard key={item.id} className="h-full">
                  <Link
                    href={`/ui/${item.slug}`}
                    className="block h-full space-y-2.5 rounded-2xl border border-white/[0.07] bg-[#0d1322] p-5 transition hover:border-sky-400/25"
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
                </MotionCard>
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