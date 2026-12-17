"use client";

import { useEffect, useState, useTransition } from "react";
import { FolderPlus, Tag as TagIcon, Trash2, Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  createCategory,
  deleteCategory,
  createTag,
  deleteTag,
} from "@/actions/taxonomy";
import type { Category, Tag } from "@/types/database";

export default function AdminTagsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [catName, setCatName] = useState("");
  const [catSlug, setCatSlug] = useState("");
  const [catDesc, setCatDesc] = useState("");
  const [tagName, setTagName] = useState("");
  const [tagSlug, setTagSlug] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function loadData() {
    const supabase = createClient();
    const [catsRes, tagsRes] = await Promise.all([
      supabase
        .from("categories")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("tags")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);

    if (catsRes.data) setCategories(catsRes.data);
    if (tagsRes.data) setTags(tagsRes.data);
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialData() {
      const supabase = createClient();
      const [catsRes, tagsRes] = await Promise.all([
        supabase
          .from("categories")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("tags")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      if (!cancelled) {
        if (catsRes.data) setCategories(catsRes.data);
        if (tagsRes.data) setTags(tagsRes.data);
      }
    }

    void loadInitialData();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleCreateCategory(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);

    startTransition(async () => {
      const res = await createCategory({
        name: catName,
        slug: catSlug,
        description: catDesc,
      });

      if (res.error) {
        setError(res.error);
      } else {
        setMessage("دسته‌بندی با موفقیت اضافه شد.");
        setCatName("");
        setCatSlug("");
        setCatDesc("");
        await loadData();
      }
    });
  }

  function handleDeleteCategory(id: string) {
    setMessage(null);
    setError(null);

    startTransition(async () => {
      const res = await deleteCategory(id);
      if (res.error) {
        setError(res.error);
      } else {
        setMessage("دسته‌بندی حذف شد.");
        await loadData();
      }
    });
  }

  function handleCreateTag(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);

    startTransition(async () => {
      const res = await createTag({
        name: tagName,
        slug: tagSlug,
      });

      if (res.error) {
        setError(res.error);
      } else {
        setMessage("تگ مشترک با موفقیت اضافه شد.");
        setTagName("");
        setTagSlug("");
        await loadData();
      }
    });
  }

  function handleDeleteTag(id: string) {
    setMessage(null);
    setError(null);

    startTransition(async () => {
      const res = await deleteTag(id);
      if (res.error) {
        setError(res.error);
      } else {
        setMessage("تگ حذف شد.");
        await loadData();
      }
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">
          دسته‌بندی‌ها و تگ‌های مشترک
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          مدیریت طبقه‌بندی مرکزی برای مقالات ژورنال و کامپوننت‌های UI
        </p>
      </div>

      {message && (
        <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-sm text-emerald-400">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-6">
          <div className="flex items-center gap-2.5">
            <FolderPlus className="w-5 h-5 text-sky-400" />
            <h2 className="text-base font-semibold text-white">دسته‌بندی‌ها</h2>
          </div>

          <form onSubmit={handleCreateCategory} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="نام دسته (مثلاً Frontend)"
                className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600"
              />
              <input
                type="text"
                dir="ltr"
                value={catSlug}
                onChange={(e) => setCatSlug(e.target.value)}
                placeholder="slug (e.g. frontend)"
                className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600"
              />
            </div>

            <input
              type="text"
              value={catDesc}
              onChange={(e) => setCatDesc(e.target.value)}
              placeholder="توضیح کوتاه (اختیاری)"
              className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600"
            />

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-4 py-2.5 text-sm hover:opacity-95 disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>افزودن دسته‌بندی</span>
            </button>
          </form>

          <div className="divide-y divide-slate-800 border-t border-slate-800 pt-2">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-medium text-slate-200">
                    {cat.name}
                  </p>
                  <p className="text-xs text-slate-500" dir="ltr">
                    /{cat.slug}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleDeleteCategory(cat.id)}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-6">
          <div className="flex items-center gap-2.5">
            <TagIcon className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base font-semibold text-white">تگ‌های مشترک</h2>
          </div>

          <form onSubmit={handleCreateTag} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={tagName}
                onChange={(e) => setTagName(e.target.value)}
                placeholder="نام تگ (مثلاً Next.js)"
                className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600"
              />
              <input
                type="text"
                dir="ltr"
                value={tagSlug}
                onChange={(e) => setTagSlug(e.target.value)}
                placeholder="slug (e.g. nextjs)"
                className="rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-400 focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600"
              />
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-medium px-4 py-2.5 text-sm disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-sky-400" />
              <span>افزودن تگ</span>
            </button>
          </form>

          <div className="flex flex-wrap gap-2 border-t border-slate-800 pt-4">
            {tags.map((tag) => (
              <div
                key={tag.id}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 border border-slate-800 px-3 py-1.5 text-xs text-slate-300"
              >
                <span>{tag.name}</span>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => handleDeleteTag(tag.id)}
                  className="text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
