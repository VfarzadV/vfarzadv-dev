import Link from "next/link";
import type { Metadata } from "next";
import { Search, FileText, Wrench, Layers, FolderGit2 } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { DEVELOPER_TOOLS } from "@/lib/tools-registry";
import MotionCard from "@/components/motion/MotionCard";
import AnimatedEmptyState from "@/components/motion/AnimatedEmptyState";

export const metadata: Metadata = {
  title: "جستجو",
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolved = await searchParams;
  const q = (resolved.q || "").trim();
  const qLower = q.toLowerCase();

  const supabase = await createServerSupabaseClient();

  const [articlesRes, componentsRes, projectsRes] = await Promise.all([
    supabase
      .from("articles")
      .select("id, title, slug, excerpt, reading_time")
      .eq("status", "published"),
    supabase
      .from("ui_components")
      .select("id, title, slug, description, version")
      .eq("status", "published"),
    supabase
      .from("projects")
      .select("id, title, slug, description, tech_stack")
      .eq("status", "published"),
  ]);

  const articles = (articlesRes.data ?? []).filter(
    (item) =>
      !qLower ||
      item.title.toLowerCase().includes(qLower) ||
      item.excerpt.toLowerCase().includes(qLower),
  );

  const components = (componentsRes.data ?? []).filter(
    (item) =>
      !qLower ||
      item.title.toLowerCase().includes(qLower) ||
      item.description.toLowerCase().includes(qLower),
  );

  const projects = (projectsRes.data ?? []).filter(
    (item) =>
      !qLower ||
      item.title.toLowerCase().includes(qLower) ||
      item.description.toLowerCase().includes(qLower) ||
      (item.tech_stack ?? []).some((t: string) =>
        t.toLowerCase().includes(qLower),
      ),
  );

  const tools = DEVELOPER_TOOLS.filter(
    (item) =>
      !qLower ||
      item.title.toLowerCase().includes(qLower) ||
      item.description.toLowerCase().includes(qLower) ||
      item.badge.toLowerCase().includes(qLower),
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="iso-hero space-y-5 rounded-[28px] border border-white/[0.07] bg-[#0d1322] p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold text-white">جستجوی سراسری</h1>
        <form action="/search" method="GET" className="flex gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute right-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              name="q"
              aria-label="عبارت جستجو"
              defaultValue={q}
              placeholder="عبارت مورد نظر را در مقالات، ابزارها، کامپوننت‌ها و پروژه‌ها جستجو کنید..."
              className="w-full rounded-xl bg-slate-900 border border-slate-800 focus:border-sky-400 focus:outline-none pr-11 pl-4 py-3 text-sm text-white placeholder:text-slate-500"
            />
          </div>
          <button
            type="submit"
            className="iso-button rounded-xl bg-linear-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-6 py-3 text-sm hover:opacity-95 transition-opacity cursor-pointer"
          >
            جستجو
          </button>
        </form>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-white">
          <FileText className="w-4 h-4 text-sky-400" />
          <span>مقالات ژورنال ({articles.length})</span>
        </div>
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {articles.map((item) => (
              <MotionCard key={item.id} className="h-full">
              <Link
                href={`/journal/${item.slug}`}
                className="iso-surface block h-full space-y-2 rounded-2xl p-5"
              >
                <h2 className="text-sm font-bold text-white">{item.title}</h2>
                <p className="text-xs text-slate-400 line-clamp-2 leading-6">
                  {item.excerpt}
                </p>
              </Link>
              </MotionCard>
            ))}
          </div>
        ) : (
          <AnimatedEmptyState className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-5 text-xs text-slate-500">
            مقاله‌ای مطابق عبارت یافت نشد.
          </AnimatedEmptyState>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-white">
          <Wrench className="w-4 h-4 text-indigo-400" />
          <span>ابزارها ({tools.length})</span>
        </div>
        {tools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tools.map((tool) => (
              <MotionCard key={tool.slug} className="h-full">
              <Link
                href={`/tools/${tool.slug}`}
                className="iso-surface block h-full space-y-1.5 rounded-2xl p-5"
              >
                <h2 dir="ltr" className="text-sm font-bold text-white">
                  {tool.title}
                </h2>
                <p className="text-xs text-slate-400 leading-6">
                  {tool.description}
                </p>
              </Link>
              </MotionCard>
            ))}
          </div>
        ) : (
          <AnimatedEmptyState className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-5 text-xs text-slate-500">
            ابزاری مطابق عبارت یافت نشد.
          </AnimatedEmptyState>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-white">
          <Layers className="w-4 h-4 text-emerald-400" />
          <span>کامپوننت‌های UI ({components.length})</span>
        </div>
        {components.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {components.map((item) => (
              <MotionCard key={item.id} className="h-full">
              <Link
                href={`/ui/${item.slug}`}
                className="iso-surface block h-full space-y-1.5 rounded-2xl p-5"
              >
                <h2 className="text-sm font-bold text-white">{item.title}</h2>
                <p className="text-xs text-slate-400 line-clamp-2 leading-6">
                  {item.description}
                </p>
              </Link>
              </MotionCard>
            ))}
          </div>
        ) : (
          <AnimatedEmptyState className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-5 text-xs text-slate-500">
            کامپوننتی مطابق عبارت یافت نشد.
          </AnimatedEmptyState>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-base font-bold text-white">
          <FolderGit2 className="w-4 h-4 text-sky-400" />
          <span>پروژه‌ها ({projects.length})</span>
        </div>
        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((item) => (
              <MotionCard key={item.id} className="h-full">
              <Link
                href="/projects"
                className="iso-surface block h-full space-y-1.5 rounded-2xl p-5"
              >
                <h2 className="text-sm font-bold text-white">{item.title}</h2>
                <p className="text-xs text-slate-400 line-clamp-2 leading-6">
                  {item.description}
                </p>
              </Link>
              </MotionCard>
            ))}
          </div>
        ) : (
          <AnimatedEmptyState className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-5 text-xs text-slate-500">
            پروژه‌ای مطابق عبارت یافت نشد.
          </AnimatedEmptyState>
        )}
      </section>
    </div>
  );
}
