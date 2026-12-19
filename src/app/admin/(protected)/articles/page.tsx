import Link from "next/link";
import { Plus, Edit3 } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import DeleteArticleButton from "@/components/admin/DeleteArticleButton";

export default async function AdminArticlesPage() {
  const supabase = await createServerSupabaseClient();
  const { data: articles } = await supabase
    .from("articles")
    .select("id, title, slug, status, reading_time, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-medium text-sky-400">محتوای ژورنال</p>
          <h1 className="text-2xl font-bold text-white">
            مدیریت مقالات ژورنال
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            ایجاد، ویرایش، انتشار و حذف مقالات فنی
          </p>
        </div>

        <Link
          href="/admin/articles/new"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-sky-400 px-4 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
        >
          <Plus className="w-4 h-4" />
          <span>مقاله جدید</span>
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d1322]">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-white/[0.07] bg-white/[0.018] text-xs text-slate-500">
                <th className="py-3.5 px-4 font-medium">عنوان</th>
                <th className="py-3.5 px-4 font-medium">مسیر</th>
                <th className="py-3.5 px-4 font-medium">زمان مطالعه</th>
                <th className="py-3.5 px-4 font-medium">وضعیت</th>
                <th className="py-3.5 px-4 font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {articles && articles.length > 0 ? (
                articles.map((article) => (
                  <tr key={article.id} className="transition hover:bg-white/[0.025]">
                    <td className="py-3.5 px-4 font-medium text-white">
                      {article.title}
                    </td>
                    <td
                      className="py-3.5 px-4 text-xs text-slate-400"
                      dir="ltr"
                    >
                      /journal/{article.slug}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-400">
                      {article.reading_time} دقیقه
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full border ${
                          article.status === "published"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        }`}
                      >
                        {article.status === "published"
                          ? "منتشرشده"
                          : "پیش‌نویس"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/articles/${article.id}`}
                          className="p-2 rounded-lg text-slate-400 hover:text-sky-400 hover:bg-slate-800 transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                        <DeleteArticleButton
                          id={article.id}
                          slug={article.slug}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="py-10 text-center text-sm text-slate-500"
                  >
                    هیچ مقاله‌ای یافت نشد.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
