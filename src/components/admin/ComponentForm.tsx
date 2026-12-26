"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Save, ArrowRight, RefreshCw, LoaderCircle } from "lucide-react";
import { createUiComponent, updateUiComponent } from "@/actions/components";
import FormProgress from "@/components/admin/FormProgress";
import {
  COMPONENT_PREVIEW_OPTIONS,
  getComponentStarterCode,
} from "@/components/ui-registry/registry";
import ComponentCodePreview from "@/components/admin/ComponentCodePreview";
import type {
  Category,
  PublishStatus,
  Tag,
  UiComponentWithRelations,
} from "@/types/database";

interface ComponentFormProps {
  categories: Category[];
  tags: Tag[];
  initialData?: UiComponentWithRelations | null;
}

export default function ComponentForm({
  categories,
  tags,
  initialData,
}: ComponentFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? "",
  );
  const [code, setCode] = useState(initialData?.code ?? "");
  const [previewKey, setPreviewKey] = useState(
    initialData?.preview_key ?? COMPONENT_PREVIEW_OPTIONS[0]?.key ?? "glass-card",
  );
  const [categoryId, setCategoryId] = useState(initialData?.category_id ?? "");
  const [status, setStatus] = useState<PublishStatus>(
    initialData?.status ?? "draft",
  );
  const [version, setVersion] = useState(initialData?.version ?? "1.0.0");
  const [selectedTagIds, setSelectedTagIds] = useState<string[]>(
    initialData?.tags?.map((t) => t.id) ?? [],
  );
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const starterCode = getComponentStarterCode(previewKey, title, description);
  const isCodeInSync = code === starterCode;
  const completion = Math.round(
    ([title, slug, description, code].filter((value) => value.trim()).length /
      4) *
      100,
  );

  function toggleTag(tagId: string) {
    setSelectedTagIds((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId],
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      const payload = {
        title,
        slug,
        description,
        code,
        preview_key: previewKey,
        category_id: categoryId || null,
        status,
        version,
        tagIds: selectedTagIds,
      };

      const res = initialData
        ? await updateUiComponent(initialData.id, payload)
        : await createUiComponent(payload);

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
            href="/admin/components"
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-white">
              {initialData ? "ویرایش کامپوننت UI" : "ایجاد کامپوننت UI جدید"}
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              ذخیره کد قابل کپی و اتصال به Registry امن پیش‌نمایش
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
          <span>{isPending ? "در حال ذخیره..." : "ذخیره کامپوننت"}</span>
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
                  عنوان کامپوننت
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Glass Card"
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-4 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-2">
                  Slug
                </label>
                <input
                  type="text"
                  required
                  dir="ltr"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="glass-card"
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-4 py-2.5 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                توضیحات و نحوه استفاده
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="توضیح کاربرد کامپوننت و کلاس‌های Tailwind..."
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-4 py-2.5 text-sm text-white"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
            <h2 className="text-sm font-semibold text-white">
              قالب شروع کد
            </h2>
            <p className="text-xs leading-5 text-slate-400">
              با انتخاب قالب و هماهنگ‌کردن کد، آن را مبنای ویرایش قرار دهید.
            </p>
            <div
              className="grid grid-cols-2 gap-2"
              role="group"
              aria-label="قالب پیش‌نمایش"
            >
              {COMPONENT_PREVIEW_OPTIONS.map((option) => {
                const active = previewKey === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPreviewKey(option.key)}
                    className={`rounded-xl border px-3 py-2.5 text-right text-xs transition-colors ${
                      active
                        ? "border-sky-400/50 bg-sky-400/10 text-sky-300"
                        : "border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-white"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
            <h2 className="text-sm font-semibold text-white">
              پیش‌نمایش زندهٔ کد
            </h2>
            <p className="text-xs leading-5 text-slate-400">
              با هر تغییر، پیش‌نمایش کد به‌روزرسانی می‌شود و در محیط ایزوله اجرا خواهد شد.
            </p>
            <div className="min-h-40 rounded-xl bg-slate-950 border border-slate-800 p-3 flex items-center justify-center">
              <ComponentCodePreview
                code={code}
                title={title}
                description={description}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="block text-xs font-medium text-slate-300">
                کد کامپوننت (TSX / Tailwind)
              </label>
              <button
                type="button"
                onClick={() => setCode(starterCode)}
                disabled={!title.trim() || !description.trim()}
                className="inline-flex items-center gap-2 rounded-lg border border-sky-400/20 bg-sky-400/[0.07] px-3 py-2 text-xs font-medium text-sky-300 transition hover:bg-sky-400/12 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>هماهنگ‌کردن کد با پیش‌نمایش</span>
              </button>
            </div>
            <p
              className={`text-[11px] leading-5 ${
                isCodeInSync ? "text-emerald-400" : "text-amber-400"
              }`}
            >
              {isCodeInSync
                ? "کد فعلی با قالب و عنوان/توضیح هماهنگ است."
                : "پیش‌نمایش، کامپوننت export شده را اجرا می‌کند. فقط JSX و importهای React پشتیبانی می‌شوند."}
            </p>
            <textarea
              rows={12}
              required
              dir="ltr"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="export function GlassCard() { ... }"
              className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none p-4 text-sm font-mono text-slate-200"
            />
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4">
            <h2 className="text-sm font-semibold text-white">
              تنظیمات انتشار و Registry
            </h2>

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
                نسخه (Version)
              </label>
              <input
                type="text"
                dir="ltr"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                placeholder="1.0.0"
                className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white"
              />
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
        </div>
      </div>
    </form>
  );
}
