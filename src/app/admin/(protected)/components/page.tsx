import Link from "next/link";
import { Plus, Edit3 } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import DeleteComponentButton from "@/components/admin/DeleteComponentButton";

export const instant = false;

export default async function AdminComponentsPage() {
  const supabase = await createServerSupabaseClient();
  const { data: items } = await supabase
    .from("ui_components")
    .select("id, title, slug, preview_key, version, status, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            مدیریت کامپوننت‌های UI
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            ثبت کامپوننت‌های قابل کپی و اتصال به Registry امن
          </p>
        </div>

        <Link
          href="/admin/components/new"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-4 py-2.5 text-sm hover:opacity-95 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          <span>کامپوننت جدید</span>
        </Link>
      </div>

      <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-xs text-slate-400 bg-slate-950/50">
                <th className="py-3.5 px-4 font-medium">عنوان</th>
                <th className="py-3.5 px-4 font-medium">Preview Key</th>
                <th className="py-3.5 px-4 font-medium">نسخه</th>
                <th className="py-3.5 px-4 font-medium">وضعیت</th>
                <th className="py-3.5 px-4 font-medium">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {items && items.length > 0 ? (
                items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/30">
                    <td className="py-3.5 px-4 font-medium text-white">
                      {item.title}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-sky-400" dir="ltr">
                      {item.preview_key}
                    </td>
                    <td
                      className="py-3.5 px-4 text-xs text-slate-400"
                      dir="ltr"
                    >
                      v{item.version}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full border ${
                          item.status === "published"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        }`}
                      >
                        {item.status === "published" ? "منتشرشده" : "پیش‌نویس"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/components/${item.id}`}
                          className="p-2 rounded-lg text-slate-400 hover:text-sky-400 hover:bg-slate-800 transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                        <DeleteComponentButton id={item.id} slug={item.slug} />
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
                    هنوز کامپوننتی ثبت نشده است.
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
