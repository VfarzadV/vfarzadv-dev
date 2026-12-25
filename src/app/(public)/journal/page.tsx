import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Clock, Folder, Tag as TagIcon } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import MotionCard from "@/components/motion/MotionCard";
import PageHero from "@/components/layout/PageHero";

const PAGE_SIZE = 6;

export const metadata: Metadata = {
  title: "ژورنال مهندسی فرانت‌اند",
  description:
    "مقالات تخصصی React، Next.js، TypeScript، معماری فرانت‌اند، سئو فنی و تجربه‌های واقعی توسعه وب.",
  alternates: { canonical: "/journal" },
};

export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; tag?: string; page?: string }>;
}) {
  const resolved = await searchParams;
  const activeCategory = resolved.category || "";
  const activeTag = resolved.tag || "";
  const currentPage = Math.max(1, Number(resolved.page) || 1);

  const supabase = await createServerSupabaseClient();
  const [categoriesRes, tagsRes, articlesRes, articleTagsRes] =
    await Promise.all([
      supabase.from("categories").select("*").order("name"),
      supabase.from("tags").select("*").order("name"),
      supabase
        .from("articles")
        .select(
          "id, title, slug, excerpt, cover_image, category_id, reading_time, published_at",
        )
        .eq("status", "published")
        .order("published_at", { ascending: false }),
      supabase.from("article_tags").select("article_id, tag_id"),
    ]);

  const categories = categoriesRes.data ?? [];
  const tags = tagsRes.data ?? [];
  const allArticles = articlesRes.data ?? [];
  const relationRows = articleTagsRes.data ?? [];

  const categoryMap = new Map(categories.map((category) => [category.id, category]));
  const tagMap = new Map(tags.map((tag) => [tag.id, tag]));
  const articleToTagIds = new Map<string, string[]>();
  const usedTagIds = new Set<string>();

  for (const row of relationRows) {
    const ids = articleToTagIds.get(row.article_id) ?? [];
    ids.push(row.tag_id);
    articleToTagIds.set(row.article_id, ids);
    usedTagIds.add(row.tag_id);
  }
  const visibleTags = tags
    .filter((tag) => usedTagIds.has(tag.id))
    .slice(0, 12);

  const filtered = allArticles.filter((article) => {
    if (activeCategory) {
      const category = article.category_id
        ? categoryMap.get(article.category_id)
        : null;
      if (!category || category.slug !== activeCategory) return false;
    }

    if (activeTag) {
      const tagIds = articleToTagIds.get(article.id) ?? [];
      const hasMatchingTag = tagIds.some(
        (id) => tagMap.get(id)?.slug === activeTag,
      );
      if (!hasMatchingTag) return false;
    }

    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const categoryQuery = activeCategory
    ? `&category=${encodeURIComponent(activeCategory)}`
    : "";
  const tagQuery = activeTag ? `&tag=${encodeURIComponent(activeTag)}` : "";

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHero
        eyebrow="Technical Journal"
        title="ژورنال مهندسی فرانت‌اند"
        description="یادداشت‌های عمیق، معماری سیستم‌ها، تجربیات واقعی فرانت‌اند و راهکارهای مهندسی وب."
        image="/3d-img/3d-img3.png"
        imageAlt="پلتفرم فنی متصل و ایزومتریک"
      />

      <div className="space-y-4 rounded-2xl border border-white/[0.07] bg-[#0d1322] p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 ml-2">
            <Folder className="w-3.5 h-3.5 text-sky-400" />
            <span>دسته‌بندی:</span>
          </span>
          <Link
            href={`/journal?${tagQuery.slice(1)}`}
            className={`px-3 py-1.5 rounded-xl text-xs transition-colors ${
              !activeCategory
                ? "bg-sky-400/15 border border-sky-400 text-sky-300"
                : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            همه
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/journal?category=${encodeURIComponent(category.slug)}${tagQuery}`}
              className={`px-3 py-1.5 rounded-xl text-xs transition-colors ${
                activeCategory === category.slug
                  ? "bg-sky-400/15 border border-sky-400 text-sky-300"
                  : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {category.name}
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-800/80">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 ml-2">
            <TagIcon className="w-3.5 h-3.5 text-indigo-400" />
            <span>تگ‌ها:</span>
          </span>
          {visibleTags.map((tag) => (
            <Link
              key={tag.id}
              href={`/journal?tag=${encodeURIComponent(tag.slug)}${categoryQuery}`}
              className={`px-2.5 py-1 rounded-lg text-xs transition-colors ${
                activeTag === tag.slug
                  ? "bg-indigo-500/20 border border-indigo-400 text-indigo-300"
                  : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              #{tag.name}
            </Link>
          ))}
        </div>
      </div>

      {paginated.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map((article) => {
            const category = article.category_id
              ? categoryMap.get(article.category_id)
              : null;
            const articleTags = (articleToTagIds.get(article.id) ?? [])
              .map((id) => tagMap.get(id))
              .filter((tag) => tag !== undefined);

            return (
              <MotionCard key={article.id} className="h-full">
              <article
                className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d1322] transition-all hover:border-sky-400/25 hover:shadow-[0_16px_40px_rgba(56,189,248,.06)]"
              >
                <div>
                  {article.cover_image && (
                    <div className="relative aspect-video bg-slate-950 border-b border-slate-800 overflow-hidden">
                      <Image
                        src={article.cover_image}
                        alt={article.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span>{category ? category.name : "یادداشت فنی"}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-sky-400" />
                        {article.reading_time} دقیقه
                      </span>
                    </div>

                    <h2 className="text-lg font-bold text-white leading-snug">
                      <Link
                        href={`/journal/${article.slug}`}
                        className="hover:text-sky-400 transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>

                    <p className="text-xs text-slate-400 leading-6 line-clamp-3">
                      {article.excerpt}
                    </p>

                    {articleTags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {articleTags.map((tag) => (
                          <span
                            key={tag!.id}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-400"
                          >
                            #{tag!.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-800/80 flex items-center justify-between">
                  <Link
                    href={`/journal/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:underline"
                  >
                    <span>ادامه مطلب</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
              </MotionCard>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-12 text-center text-sm text-slate-400">
          مقاله‌ای با این فیلتر یافت نشد.
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (pageNumber) => (
              <Link
                key={pageNumber}
                href={`/journal?page=${pageNumber}${categoryQuery}${tagQuery}`}
                className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-medium transition-colors ${
                  pageNumber === safePage
                    ? "bg-sky-400 border border-sky-400 text-slate-950"
                    : "bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700"
                }`}
              >
                {pageNumber}
              </Link>
            ),
          )}
        </div>
      )}
    </div>
  );
}
