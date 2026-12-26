"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, LoaderCircle, Save } from "lucide-react";
import { createArticle, updateArticle } from "@/actions/articles";
import FormProgress from "@/components/admin/FormProgress";
import type {
  ArticleWithRelations,
  Category,
  PublishStatus,
  Tag,
} from "@/types/database";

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
    initialData?.status ?? "draft",
  );
  const [seoTitle, setSeoTitle] = useState(initialData?.seo_title ?? "");
  const [seoDescription, setSeoDescription] = useState(
    initialData?.seo_description ?? "",
  );
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>(
    initialData?.tags?.map((tag) => tag.id) ?? [],
  );
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const completion = Math.round(
    ([title, excerpt, content].filter((value) => value.trim()).length / 3) *
      100,
  );

  function toggleTag(tagId: string) {
    setSelectedTagIds((previous) =>
      previous.includes(tagId)
        ? previous.filter((id) => id !== tagId)
        : [...previous, tagId],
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

      const result = initialData
        ? await updateArticle(initialData.id, payload)
        : await createArticle(payload);

      if (result?.error) setError(result.error);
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
              محتوای ژورنال و تنظیمات انتشار و SEO
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-5 py-2.5 text-sm hover:opacity-95 disabled:opacity-50 cursor-pointer"
        >
          {isPending ? (
            <LoaderCircle className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          <span>{isPending ? "در حال ذخیره..." : "ذخیره مقاله"}</span>
        </button>
      </div>

      <FormProgress value={completion} />

      <AnimatePresence initial={false}>
        {error && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-2">
                  عنوان مقاله
                </label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-4 py-2.5 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-2">
                  Slug
                </label>
                <input
                  dir="ltr"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-4 py-2.5 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                خلاصه مقاله
              </label>
              <textarea
                required
                rows={3}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-4 py-2.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                محتوای Markdown
              </label>
              <textarea
                required
                rows={18}
                dir="ltr"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none p-4 text-sm font-mono text-slate-200"
              />
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                وضعیت
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PublishStatus)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
              >
                <option value="draft">پیش‌نویس</option>
                <option value="published">منتشرشده</option>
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
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                تصویر کاور
              </label>
              <input
                type="url"
                dir="ltr"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                تگ‌ها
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
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                عنوان SEO
              </label>
              <input
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                توضیح SEO
              </label>
              <textarea
                rows={4}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
