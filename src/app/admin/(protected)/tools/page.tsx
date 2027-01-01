import Link from "next/link";
import { Plus, Wrench, Settings2 } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { DeveloperTool } from "@/types/tool";
import ToolDeleteButton from "@/components/admin/ToolDeleteButton";

export default async function AdminToolsPage() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from("tools").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false });
  const tools = (data ?? []) as DeveloperTool[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-medium text-sky-400">Developer Toolkit</p>
          <h1 className="text-2xl font-bold text-white">مدیریت ابزارها</h1>
          <p className="mt-1 text-sm text-slate-400">مدیریت یکپارچه اطلاعات، کد اجرایی، پیش‌نمایش و انتشار ابزارها</p>
        </div>
        <Link href="/admin/tools/new" className="inline-flex h-11 items-center gap-2 rounded-xl bg-sky-400 px-4 text-sm font-bold text-slate-950 hover:bg-sky-300">
          <Plus className="h-4 w-4" /> ابزار جدید
        </Link>
      </div>

      {tools.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => (
            <article key={tool.id} className="iso-surface rounded-2xl border border-white/[0.06] p-5">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-sky-400/15 bg-sky-400/10 text-sky-300">
                  <Wrench className="h-5 w-5" />
                </span>
                <span className={`rounded-full border px-2.5 py-1 text-[10px] ${tool.status === "published" ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300" : "border-amber-400/20 bg-amber-400/10 text-amber-300"}`}>
                  {tool.status === "published" ? "منتشرشده" : "پیش‌نویس"}
                </span>
              </div>
              <h2 className="mt-5 text-base font-bold text-white">{tool.title}</h2>
              <p dir="ltr" className="mt-1 text-[10px] text-slate-500">{tool.slug}</p>
              <p className="mt-3 line-clamp-2 text-xs leading-6 text-slate-400">{tool.description}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4 text-[11px] text-slate-500">
                <span dir="ltr">{tool.tool_key}</span>
                <div className="flex flex-wrap items-center gap-3">
                  <Link href={`/admin/tools/${tool.id}`} className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200">
                    <Settings2 className="h-3.5 w-3.5" /> مدیریت
                  </Link>
                  <ToolDeleteButton id={tool.id} />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/50 p-12 text-center text-sm text-slate-400">هنوز ابزاری ثبت نشده است.</div>
      )}
    </div>
  );
}
