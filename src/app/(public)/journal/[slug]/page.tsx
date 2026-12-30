import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, List, ArrowRight, ExternalLink } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { extractHeadings, parseMarkdownBlocks } from "@/lib/markdown";
import ReadingProgress from "@/components/journal/ReadingProgress";
import CopyCodeButton from "@/components/journal/CopyCodeButton";
import BookmarkButton from "@/components/journal/BookmarkButton";
import JsonLd from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createServerSupabaseClient();
  const { data: article } = await supabase
    .from("articles")
    .select("title, slug, excerpt, cover_image, seo_title, seo_description")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!article) return {};

  return {
    title: article.seo_title || article.title,
    description: article.seo_description || article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.seo_title || article.title,
      description: article.seo_description || article.excerpt,
      url: `/journal/${article.slug}`,
      images: article.cover_image
        ? [{ url: article.cover_image, alt: article.title }]
        : undefined,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createServerSupabaseClient();

  const { data: article } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!article) {
    notFound();
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isFavorite = false;

  if (user) {
    const { data: favorite } = await supabase
      .from("favorites")
      .select("id")
      .eq("user_id", user.id)
      .eq("item_type", "article")
      .eq("item_slug", article.slug)
      .maybeSingle();

    isFavorite = Boolean(favorite);
  }

  const [categoryRes, relatedRes] = await Promise.all([
    article.category_id
      ? supabase
          .from("categories")
          .select("*")
          .eq("id", article.category_id)
          .single()
      : Promise.resolve({ data: null }),
    supabase
      .from("articles")
      .select("id, title, slug, excerpt, reading_time")
      .eq("status", "published")
      .neq("id", article.id)
      .limit(3),
  ]);

  const headings = extractHeadings(article.content);
  const blocks = await parseMarkdownBlocks(article.content);
  const relatedArticles = relatedRes.data ?? [];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.seo_description || article.excerpt,
          datePublished: article.published_at,
          dateModified: article.updated_at,
          inLanguage: "fa-IR",
          image: article.cover_image ? [article.cover_image] : undefined,
          author: {
            "@type": "Person",
            name: "Farzad Vatandoust",
            alternateName: "فرزاد وطن‌دوست",
            url: "https://vfarzadv.ir",
          },
          publisher: {
            "@type": "Person",
            name: "Farzad Vatandoust",
            url: "https://vfarzadv.ir",
          },
          mainEntityOfPage: `/journal/${article.slug}`,
        }}
      />
      <ReadingProgress />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-sky-400 transition-colors"
            href="/journal"
          >
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به ژورنال</span>
          </Link>

          <BookmarkButton
            key={`${article.slug}-${isFavorite}`}
            slug={article.slug}
            title={article.title}
            initialSaved={isFavorite}
          />
        </div>

        <header className="iso-hero relative max-w-5xl overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#0d1322] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            {categoryRes.data && (
              <span className="px-2.5 py-1 rounded-lg bg-sky-400/10 text-sky-300 border border-sky-400/20">
                {categoryRes.data.name}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              <span>{article.reading_time} دقیقه مطالعه</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-400 leading-8">
            {article.excerpt}
          </p>

          {article.cover_image && (
            <div className="relative aspect-video rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden mt-6">
              <Image
                src={article.cover_image}
                alt={article.title}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <article className="lg:col-span-8 space-y-6">
            {blocks.map((block, index) => {
              if (block.type === "heading2") {
                return (
                  <h2
                    key={index}
                    id={block.id}
                    className="text-xl sm:text-2xl font-bold text-white pt-4 scroll-mt-24"
                  >
                    {block.text}
                  </h2>
                );
              }

              if (block.type === "heading3") {
                return (
                  <h3
                    key={index}
                    id={block.id}
                    className="text-lg font-bold text-sky-300 pt-2 scroll-mt-24"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === "code") {
                return (
                  <div
                    key={index}
                    className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden"
                  >
                    <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/90 border-b border-slate-800">
                      <span
                        dir="ltr"
                        className="text-xs font-mono text-sky-400 uppercase"
                      >
                        {block.lang}
                      </span>
                      {block.rawCode && <CopyCodeButton code={block.rawCode} />}
                    </div>
                    <div
                      dir="ltr"
                      className="overflow-x-auto p-4 text-xs sm:text-sm font-mono [&>pre]:!bg-transparent [&>pre]:!p-0 [&>pre]:!m-0"
                      dangerouslySetInnerHTML={{ __html: block.html ?? "" }}
                    />
                  </div>
                );
              }

              return (
                <p
                  key={index}
                  className="text-sm sm:text-base text-slate-300 leading-8 whitespace-pre-line"
                >
                  {block.text}
                </p>
              );
            })}

            <div className="iso-surface rounded-2xl p-6 mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-sky-400 font-medium">
                  نویسنده مقاله
                </p>
                <h3 className="text-base font-bold text-white">
                  فرزاد وطن‌دوست (Farzad Vatandoust)
                </h3>
                <p className="text-xs text-slate-400 leading-6">
                  توسعه‌دهنده فرانت‌اند متخصص در React، Next.js، TypeScript و
                  معماری رابط کاربری مدرن.
                </p>
              </div>

              <a
                href="https://vfarzadv.ir"
                target="_blank"
                rel="noreferrer"
                className="iso-button inline-flex items-center gap-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 px-4 py-2 text-xs text-sky-300 shrink-0 transition-colors"
              >
                <span>پورتفولیو vfarzadv.ir</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="iso-surface rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <List className="w-4 h-4 text-sky-400" />
                <span>فهرست مطالب</span>
              </div>

              {headings.length > 0 ? (
                <ul className="space-y-2 text-xs">
                  {headings.map((h) => (
                    <li
                      key={h.id}
                      className={
                        h.level === 3 ? "pr-4 text-slate-400" : "text-slate-300"
                      }
                    >
                      <a
                        href={`#${h.id}`}
                        className="hover:text-sky-400 transition-colors block py-1"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-slate-500">
                  سرفصلی برای این مقاله ثبت نشده است.
                </p>
              )}
            </div>

            {relatedArticles.length > 0 && (
              <div className="iso-surface rounded-2xl p-5 space-y-4">
                <h3 className="text-sm font-bold text-white">مقالات مرتبط</h3>
                <div className="space-y-3">
                  {relatedArticles.map((rel) => (
                    <Link
                      className="block rounded-xl bg-slate-950/70 hover:bg-slate-950 border border-slate-800/80 p-3.5 transition-colors"
                      href={`/journal/${rel.slug}`}
                      key={rel.id}
                    >
                      <p className="text-xs font-semibold text-slate-200 hover:text-sky-400 transition-colors">
                        {rel.title}
                      </p>
                      <span className="text-[11px] text-slate-500 mt-1 inline-block">
                        {rel.reading_time} دقیقه مطالعه
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
