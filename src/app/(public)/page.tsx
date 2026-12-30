import Link from "next/link";
import Image from "next/image";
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
import MotionReveal from "@/components/motion/MotionReveal";
import SectionNavigation from "@/components/layout/SectionNavigation";
import type { FavoriteSectionId } from "@/actions/favorite-sections";
import PlatformStatistics from "@/components/home/PlatformStatistics";
import { DEVELOPER_TOOLS } from "@/lib/tools-registry";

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
    description:
      "فرمت‌دهی خودکار JSON و تبدیل آنی به Interfaceهای تایپ‌اسکریپت.",
  },
  {
    slug: "glass-shadow-generator",
    title: "Glass & Shadow Generator",
    description: "ساخت افکت شیشه‌ای و سایه‌های چندلایه با خروجی Tailwind CSS.",
  },
  {
    slug: "meta-og-preview",
    title: "Meta & Open Graph Preview",
    description:
      "پیش‌نمایش زنده لینک در گوگل، تلگرام و X به همراه کد Metadata.",
  },
  {
    slug: "code-playground",
    title: "Code Playground",
    description: "محیط آزمایش سریع کدهای HTML، CSS و JavaScript در مرورگر.",
  },
];

export default async function HomePage() {
  const supabase = await createServerSupabaseClient();

  const [
    articlesRes,
    componentsRes,
    changelogsRes,
    articlesCountRes,
    componentsCountRes,
    projectsCountRes,
  ] = await Promise.all([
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

    supabase
      .from("articles")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),

    supabase
      .from("ui_components")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),

    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),
  ]);

  const articles = articlesRes.data ?? [];
  const components = componentsRes.data ?? [];
  const changelogs = changelogsRes.data ?? [];

  const platformStatistics = {
    articles: articlesCountRes.count ?? 0,
    components: componentsCountRes.count ?? 0,
    projects: projectsCountRes.count ?? 0,
    tools: DEVELOPER_TOOLS.length,
  };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let favoriteSectionIds: FavoriteSectionId[] = [];

  if (user) {
    const { data: favoriteSections, error: favoriteSectionsError } =
      await supabase
        .from("user_favorite_sections")
        .select("section_id")
        .eq("user_id", user.id);

    if (favoriteSectionsError) {
      console.error("Failed to load favorite sections:", favoriteSectionsError);
    } else {
      const allowedSectionIds: FavoriteSectionId[] = [
        "section-overview",
        "section-journal",
        "section-tools",
        "section-components",
        "section-changelog",
      ];

      favoriteSectionIds = (favoriteSections ?? [])
        .map((item) => item.section_id)
        .filter((sectionId): sectionId is FavoriteSectionId =>
          allowedSectionIds.includes(sectionId as FavoriteSectionId),
        );
    }
  }

  return (
    <div className="mx-auto max-w-295 px-4 py-8 sm:px-6 sm:py-12">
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
              {
                "@type": "ListItem",
                position: 1,
                name: "ژورنال فنی",
                url: "/journal",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "ابزارهای توسعه",
                url: "/tools",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "کامپوننت‌های UI",
                url: "/ui",
              },
              {
                "@type": "ListItem",
                position: 4,
                name: "پروژه‌ها",
                url: "/projects",
              },
            ],
          },
        }}
      />

      {/* Hero Section */}
      <section
        id="section-overview"
        className="scroll-mt-24 iso-hero relative isolate mb-16 overflow-hidden rounded-[32px] border border-white/[0.07] bg-[#0d1322] px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12"
      >
        <div className="pointer-events-none absolute inset-0 opacity-[0.025] bg-[linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] bg-size-[48px_48px]" />
        <div className="pointer-events-none absolute -left-28 -top-32 h-96 w-96 rounded-full bg-sky-400/10 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-indigo-500/10 blur-[110px]" />

        <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <MotionReveal className="mx-auto max-w-4xl space-y-5 text-center lg:text-right">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-sky-400/15 bg-sky-400/[0.07] px-3.5 py-1.5 text-xs text-sky-300 lg:mx-0">
              <Sparkles className="h-3.5 w-3.5" />
              <span>پلتفرم فنی و آزمایشگاه توسعه وب VfarzadV</span>
            </div>

            <h1 className="mx-auto max-w-4xl text-3xl font-bold leading-[1.45] text-white sm:text-5xl sm:leading-[1.35]">
              مرجع یادداشت‌های مهندسی،{" "}
              <span className="bg-linear-to-l from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                ابزارهای برنامه‌نویسی
              </span>{" "}
              و کامپوننت‌های UI
            </h1>

            <p className="mx-auto max-w-3xl text-sm leading-8 text-slate-400 sm:text-base lg:mx-0">
              اینجا فضای تخصصی فرزاد وطن‌دوست (Farzad Vatandoust) برای به اشتراک
              گذاشتن تجربه‌های واقعی توسعه فرانت‌اند با React، Next.js و
              TypeScript، ارائه ابزارهای سریع برای برنامه‌نویسان و نمایش
              کامپوننت‌های آماده Tailwind CSS است.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 lg:justify-start">
              <Link
                href="/journal"
                className="iso-button inline-flex h-12 items-center gap-2 rounded-xl bg-sky-400 px-5 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
              >
                <BookOpen className="w-4 h-4" />
                <span>مطالعه ژورنال فنی</span>
              </Link>

              <Link
                href="/tools"
                className="iso-surface inline-flex h-12 items-center gap-2 rounded-xl border border-white/8 px-5 text-sm text-slate-200"
              >
                <Wrench className="w-4 h-4 text-sky-400" />
                <span>ابزارهای برنامه‌نویسی</span>
              </Link>

              <Link
                href="/ui"
                className="iso-surface inline-flex h-12 items-center gap-2 rounded-xl border border-white/8 px-5 text-sm text-slate-200"
              >
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>کتابخانه کامپوننت‌ها</span>
              </Link>
            </div>
          </MotionReveal>

          <MotionReveal
            className="relative mx-auto h-72 w-full max-w-190 sm:h-96 lg:h-125"
            delay={0.12}
          >
            <div className="absolute inset-12 rounded-[50%] bg-sky-400/10 blur-3xl" />
            <Image
              src="/3d-img/3d-img7.png"
              alt="ایستگاه کاری ایزومتریک توسعه‌دهنده"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="iso-art object-contain"
            />
            <div className="absolute right-3 top-8 hidden rounded-xl border border-sky-400/15 bg-[#09101f]/90 px-3 py-2 shadow-2xl backdrop-blur-md sm:block">
              <p dir="ltr" className="font-mono text-[10px] text-sky-300">
                BUILD / ONLINE
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Next.js + TypeScript
              </p>
            </div>
            <div className="absolute bottom-5 left-1 hidden rounded-xl border border-indigo-400/15 bg-[#09101f]/90 px-3 py-2 shadow-2xl backdrop-blur-md sm:block">
              <p dir="ltr" className="font-mono text-[10px] text-indigo-300">
                0.0.1 → stable
              </p>
              <p className="mt-1 text-[10px] text-slate-400">UI system ready</p>
            </div>
          </MotionReveal>
        </div>
      </section>

      <PlatformStatistics
        articles={platformStatistics.articles}
        components={platformStatistics.components}
        projects={platformStatistics.projects}
        tools={platformStatistics.tools}
      />

      {/* Journal Section */}
      <section id="section-journal" className="scroll-mt-24 mb-16 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">
              تازه‌ترین مقالات ژورنال
            </h2>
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
                  className="iso-surface group flex flex-col justify-between rounded-2xl p-6"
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
            هنوز مقاله‌ای منتشر نشده است. از پنل ادمین اولین مقاله خود را منتشر
            کنید.
          </div>
        )}
      </section>

      {/* Developer Tools Section */}
      <section id="section-tools" className="scroll-mt-24 mb-16 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">
              ابزارهای کاربردی توسعه‌دهندگان
            </h2>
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
                className="iso-surface group flex h-full flex-col justify-between rounded-2xl p-5"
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
        {/* UI Components Section */}
        <section
          id="section-components"
          className="scroll-mt-24 lg:col-span-2 space-y-5"
        >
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
                    className="iso-surface block h-full space-y-2.5 rounded-2xl p-5"
                  >
                    <span
                      dir="ltr"
                      className="inline-block text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-sky-400"
                    >
                      v{item.version}
                    </span>
                    <h3 className="text-sm font-bold text-white">
                      {item.title}
                    </h3>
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

        {/* Changelog Section */}
        <section id="section-changelog" className="scroll-mt-24 space-y-5">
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

      <SectionNavigation initialFavoriteIds={favoriteSectionIds} />
    </div>
  );
}
