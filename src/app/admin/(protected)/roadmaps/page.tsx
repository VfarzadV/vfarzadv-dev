import Link from "next/link";
import { Plus, Route, Pencil } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Roadmap } from "@/types/roadmap";
import RoadmapDeleteButton from "@/components/admin/RoadmapDeleteButton";
import ImportLegacyRoadmapsButton from "@/components/admin/ImportLegacyRoadmapsButton";

export default async function AdminRoadmapsPage() {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from("roadmaps").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false });
  const roadmaps = (data ?? []) as Roadmap[];

  return <div className="space-y-6">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-[11px] font-medium text-sky-400">محتوای آموزشی</p><h1 className="text-2xl font-bold text-white">مدیریت نقشه راه‌ها</h1><p className="mt-1 text-sm text-slate-400">ساخت، ویرایش، مرتب‌سازی و انتشار مسیرهای یادگیری</p></div><div className="flex flex-wrap items-center gap-2"><ImportLegacyRoadmapsButton /><Link href="/admin/roadmaps/new" className="inline-flex h-11 items-center gap-2 rounded-xl bg-sky-400 px-4 text-sm font-bold text-slate-950 hover:bg-sky-300"><Plus className="h-4 w-4" /> نقشه راه جدید</Link></div></div>
    {roadmaps.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{roadmaps.map((roadmap) => <article key={roadmap.id} className="iso-surface rounded-2xl border border-white/[0.06] p-5"><div className="flex items-start justify-between gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl border border-sky-400/15 bg-sky-400/10 text-sky-300"><Route className="h-5 w-5" /></span><span className={`rounded-full border px-2.5 py-1 text-[10px] ${roadmap.status === "published" ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300" : "border-amber-400/20 bg-amber-400/10 text-amber-300"}`}>{roadmap.status === "published" ? "منتشرشده" : "پیش‌نویس"}</span></div><h2 className="mt-5 text-base font-bold text-white">{roadmap.title}</h2><p dir="ltr" className="mt-1 text-[10px] text-slate-500">{roadmap.slug}</p><p className="mt-3 line-clamp-2 text-xs leading-6 text-slate-400">{roadmap.description}</p><div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4 text-[11px] text-slate-500"><span>{roadmap.stages.length} مرحله · {roadmap.duration}</span><div className="flex items-center gap-2"><Link href={`/admin/roadmaps/${roadmap.id}`} className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200"><Pencil className="h-3.5 w-3.5" /> ویرایش</Link><RoadmapDeleteButton id={roadmap.id} /></div></div></article>)}</div> : <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-12 text-center"><Route className="mx-auto h-8 w-8 text-slate-600" /><p className="mt-3 text-sm text-slate-300">هنوز نقشه راهی در پایگاه داده ثبت نشده است.</p><p className="mt-2 text-xs text-slate-500">برای شروع، یک نقشه راه جدید ایجاد کن.</p></div>}
  </div>;
}
