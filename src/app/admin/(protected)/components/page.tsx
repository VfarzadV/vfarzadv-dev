import Link from "next/link";
import { Plus } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import AdminContentManager from "@/components/admin/AdminContentManager";

export default async function AdminComponentsPage() {
  const supabase = await createServerSupabaseClient();
  const { data: items } = await supabase
    .from("ui_components")
    .select("id, title, slug, preview_key, version, status, created_at")
    .order("created_at", { ascending: false });
  const contentItems = (items ?? []).map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    status: item.status,
    detail: `v${item.version} · ${item.preview_key}`,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-medium text-sky-400">کتابخانه رابط</p>
          <h1 className="text-2xl font-bold text-white">
            مدیریت کامپوننت‌های UI
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            ثبت کامپوننت‌های قابل کپی و اتصال به Registry امن
          </p>
        </div>

        <Link
          href="/admin/components/new"
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-sky-400 px-4 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
        >
          <Plus className="w-4 h-4" />
          <span>کامپوننت جدید</span>
        </Link>
      </div>

      <AdminContentManager items={contentItems} kind="component" />
    </div>
  );
}
