"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Save, Eye, Code, ArrowRight } from "lucide-react";
import { createArticle, updateArticle } from "@/actions/articles";
import type { ArticleWithRelations, Category, PublishStatus, Tag } from "@/types/database";

interface ArticleFormProps {
  categories: Category[];
  tags: Tag[];
  initialData?: ArticleWithRelations | null;
}

export default function ArticleForm({
  categories,
  tags,
  initialData,
}: ArticleFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initialData?.excerpt ?? "");
  const [content, setContent] = useState(initialData?.content ?? "");
  const [coverImage, setCoverImage] = useState(initialData?.cover_image ?? "");
  const [categoryId, setCategoryId] = useState(initialData?.category_id ?? "");
  const [status, setStatus] = useState<PublishStatus>(
    initialData?.status ?? "draft"
  );
  const [seoTitle, setSeoTitle] = useState(initialData?.seo_title ?? "");
  const [seoDescription, setSeoDescription] = useState(
    initialData?.seo_description ?? ""
  );
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>(
    initialData?.tags?.map((t) => t.id) ?? []
  );
  const [previewTab, setPreviewTab] = useState<"write" | "preview">("write");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function toggleTag(tagId: string) {
    setSelectedTagIds((prev) =>
      prev.includes(tagId) ? prev.filter((id) => id !== tagId) : [...prev, tagId]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      const payload = {
        title,
        slug,
        excerpt,
        content,
        cover_image: coverImage || null,
        category_id: categoryId || null,
        status,
        seo_title: seoTitle || null,
        seo_description: seoDescription || null,
        tagIds: selectedTagIds,
      };

      const res = initialData
        ? await updateArticle(initialData.id, payload)
        : await createArticle(payload);

      if (res?.error) {
        setError(res.error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/articles"
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-white">
              {initialData ? "ویرایش مقاله" : "ایجاد مقاله جدید"}
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              تنظیم محتوا، برچسب‌ها و متادیتای سئو
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-5 py-2.5 text-sm hover:opacity-95 disabled:opacity-50 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{isPending ? "در حال ذخیره..." : "ذخیره مقاله"}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                عنوان مقاله
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="معماری Next.js App Router با Supabase"
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-slate-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                Slug (آدرس یکتا)
              </label>
              <input
                type="text"
                required
                dir="ltr"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="nextjs-app-router-supabase"
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-slate-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                خلاصه مقاله (Excerpt)
              </label>
              <textarea
                rows={3}
                required
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="خلاصه‌ای کوتاه و جذاب برای نمایش در کارت‌ها و نتایج جستجو..."
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-4 py-2.5 text-sm text-white placeholder:text-slate-600"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-sm font-semibold text-white">
                محتوای مقاله (Markdown)
              </span>
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setPreviewTab("write")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    previewTab === "write"
                      ? "bg-slate-800 text-sky-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Code className="w-3.5 h-3.5" />
                  <span>ویرایش</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab("preview")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    previewTab === "preview"
                      ? "bg-slate-800 text-sky-400"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>پیش‌نمایش متن</span>
                </button>
              </div>
            </div>

            {previewTab === "write" ? (
              <textarea
                rows={16}
                required
                dir="ltr"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="# Heading&#10;&#10;Write your technical notes and code blocks..."
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none p-4 text-sm font-mono text-slate-200 placeholder:text-slate-600"
              />
            ) : (
              <div className="min-h-[360px] rounded-xl bg-slate-950 border border-slate-800 p-5 whitespace-pre-wrap text-sm text-slate-300 leading-7">
                {content || "محتوایی برای پیش‌نمایش ثبت نشده است."}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
            <h2 className="text-sm font-semibold text-white">انتشار و دسته‌بندی</h2>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                وضعیت انتشار
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PublishStatus)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
              >
                <option value="draft">پیش‌نویس (Draft)</option>
                <option value="published">منتشرشده (Published)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                دسته‌بندی
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
              >
                <option value="">بدون دسته‌بندی</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                لینک تصویر کاور (Supabase Storage)
              </label>
              <input
                type="text"
                dir="ltr"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://.../storage/v1/object/public/media/..."
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-xs text-white placeholder:text-slate-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                تگ‌های مشترک
              </label>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => {
                  const active = selectedTagIds.includes(tag.id);
                  return (
                    <button
                      key={tag.id}
                      type="button"
                      onClick={() => toggleTag(tag.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs border transition-colors cursor-pointer ${
                        active
                          ? "bg-sky-400/15 border-sky-400 text-sky-300"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      {tag.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
            <h2 className="text-sm font-semibold text-white">تنظیمات سئو (SEO)</h2>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                SEO Title (اختیاری)
              </label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="عنوان اختصاصی برای موتور جستجو"
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2 text-xs text-white placeholder:text-slate-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                SEO Description (اختیاری)
              </label>
              <textarea
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="توضیحات متا برای نمایش در گوگل"
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2 text-xs text-white placeholder:text-slate-600"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}