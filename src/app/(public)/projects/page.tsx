import { ExternalLink, FolderGit2, Star } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import MotionCard from "@/components/motion/MotionCard";
import PageHero from "@/components/layout/PageHero";
import FavoriteToggle from "@/components/favorites/FavoriteToggle";

export const metadata: Metadata = {
  title: "پروژه‌ها و نمونه‌کارهای فرانت‌اند",
  description:
    "نمونه‌کارهای React، Next.js، TypeScript، ابزارهای وب و پروژه‌های توسعه فرزاد وطن‌دوست.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const supabase = await createServerSupabaseClient();

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .eq("status", "published")
    .order("featured", { ascending: false })
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  const items = projects ?? [];
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: favorites } = user
    ? await supabase
        .from("favorites")
        .select("item_slug")
        .eq("user_id", user.id)
        .eq("item_type", "project")
        .in(
          "item_slug",
          items.map((project) => project.slug),
        )
    : { data: [] };

  const favoriteSlugs = new Set(
    (favorites ?? []).map((favorite) => favorite.item_slug),
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHero
        eyebrow="Selected Work"
        title="پروژه‌ها و نمونه‌کارها"
        description="مجموعه پروژه‌های مستقل، پلتفرم‌های وب، ابزارها و آزمایش‌های معماری فرانت‌اند ساخته شده توسط فرزاد وطن‌دوست."
        image="/3d-img/3d-img5.png"
        imageAlt="شهر ایزومتریک محصولات و پلتفرم‌های فناوری"
      />

      {items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((project) => (
            <MotionCard key={project.id} className="h-full">
              <article className="iso-surface flex h-full flex-col justify-between overflow-hidden rounded-2xl">
                <div>
                  {project.cover_image && (
                    <div className="relative aspect-video bg-slate-950 border-b border-slate-800 overflow-hidden">
                      <Image
                        src={project.cover_image}
                        alt={project.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-bold text-white">
                        {project.title}
                      </h2>
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                          <Star className="w-3 h-3" />
                          <span>ویژه</span>
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-400 leading-7">
                      {project.description}
                    </p>

                    {project.tech_stack && project.tech_stack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tech_stack.map((tech: string) => (
                          <span
                            key={tech}
                            dir="ltr"
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-lg bg-sky-400/10 text-sky-300 border border-sky-400/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-800/80 flex items-center gap-4 text-xs">
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-sky-400 hover:underline"
                    >
                      <span>مشاهده دمو</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <div className="px-6 py-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      {project.demo_url && (
                        <a
                          href={project.demo_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-sky-400 hover:underline"
                        >
                          <span>مشاهده دمو</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                        >
                          <FolderGit2 className="w-3.5 h-3.5 text-indigo-400" />
                          <span>سورس‌کد GitHub</span>
                        </a>
                      )}
                    </div>

                    <FavoriteToggle
                      key={`${project.slug}-${favoriteSlugs.has(project.slug)}`}
                      itemType="project"
                      slug={project.slug}
                      initialSaved={favoriteSlugs.has(project.slug)}
                      compact
                    />
                  </div>
                </div>
              </article>
            </MotionCard>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-12 text-center text-sm text-slate-400">
          هنوز پروژه‌ای منتشر نشده است. از بخش مدیریت پروژه‌ها در پنل ادمین
          نمونه‌کارهای خود را اضافه کنید.
        </div>
      )}
    </div>
  );
}
