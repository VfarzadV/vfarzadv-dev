"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { ArrowRight, Save } from "lucide-react";
import { createTool, updateTool, type ToolInput } from "@/actions/tools";
import type { DeveloperTool } from "@/types/tool";

const fieldClass = "w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-sky-400";

const toolOptions = [
  ["json-to-typescript", "JSON to TypeScript"],
  ["glass-shadow-generator", "Glass & Shadow Generator"],
  ["meta-og-preview", "Meta & Open Graph Preview"],
  ["code-playground", "Code Playground"],
  ["css-layout-builder", "CSS Grid & Flexbox Builder"],
  ["css-gradient-generator", "CSS Gradient Generator"],
  ["color-contrast-checker", "Color Contrast Checker"],
  ["css-clamp-generator", "CSS Clamp Generator"],
  ["developer-utilities", "Developer Utilities (Extended)"],
  ["database-tool", "Database Code Tool"],
] as const;

export default function ToolForm({ initialData }: { initialData?: DeveloperTool | null }) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [subtitle, setSubtitle] = useState(initialData?.subtitle ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [badge, setBadge] = useState(initialData?.badge ?? "");
  const [toolKey, setToolKey] = useState<ToolInput["tool_key"]>((initialData?.tool_key as ToolInput["tool_key"]) ?? "json-to-typescript");
  const [status, setStatus] = useState<ToolInput["status"]>(initialData?.status ?? "draft");
  const [sortOrder, setSortOrder] = useState(initialData?.sort_order ?? 0);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      const payload: ToolInput = {
        title, slug, subtitle, description, badge,
        tool_key: toolKey, status, sort_order: sortOrder,
      };
      const result = initialData
        ? await updateTool(initialData.id, payload)
        : await createTool(payload);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/admin/tools" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-white"><ArrowRight className="h-4 w-4" /></Link>
          <div><h1 className="text-xl font-bold text-white">{initialData ? "ویرایش ابزار" : "افزودن ابزار جدید"}</h1><p className="mt-1 text-xs text-slate-500">اطلاعات نمایشی و ماژول اجرایی ابزار را تنظیم کن.</p></div>
        </div>
        <button disabled={pending} className="inline-flex h-10 items-center gap-2 rounded-xl bg-linear-to-r from-sky-400 to-indigo-500 px-5 text-sm font-bold text-slate-950 disabled:opacity-50"><Save className="h-4 w-4" />{pending ? "در حال ذخیره..." : "ذخیره ابزار"}</button>
      </div>
      {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</div>}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_290px]">
        <section className="space-y-4 rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
          <h2 className="text-sm font-bold text-white">اطلاعات ابزار</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-xs text-slate-300">عنوان ابزار<input required value={title} onChange={(e) => setTitle(e.target.value)} className={fieldClass} /></label>
            <label className="space-y-2 text-xs text-slate-300">Slug<input required dir="ltr" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="my-tool" className={fieldClass} /></label>
            <label className="space-y-2 text-xs text-slate-300">عنوان فرعی<input dir="ltr" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className={fieldClass} /></label>
            <label className="space-y-2 text-xs text-slate-300">Badge<input required value={badge} onChange={(e) => setBadge(e.target.value)} placeholder="CSS" className={fieldClass} /></label>
            <label className="space-y-2 text-xs text-slate-300 sm:col-span-2">توضیحات<textarea required rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className={fieldClass} /></label>
          </div>
        </section>
        <aside className="h-fit space-y-4 rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
          <h2 className="text-sm font-bold text-white">اجرا و انتشار</h2>
          <label className="block space-y-2 text-xs text-slate-300">ماژول اجرایی<select value={toolKey} onChange={(e) => setToolKey(e.target.value as ToolInput["tool_key"])} className={fieldClass}>{toolOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <p className="text-[11px] leading-5 text-amber-300/80">این ماژول، ابزارهای توسعه‌دهنده جدید را بر اساس Slug هر رکورد اجرا می‌کند. ابزارهای ناشناخته در دسترس نخواهند بود.</p>
          <label className="block space-y-2 text-xs text-slate-300">وضعیت انتشار<select value={status} onChange={(e) => setStatus(e.target.value as ToolInput["status"])} className={fieldClass}><option value="draft">پیش‌نویس</option><option value="published">منتشرشده</option></select></label>
          <label className="block space-y-2 text-xs text-slate-300">ترتیب نمایش<input type="number" min={0} value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value))} className={fieldClass} /></label>
        </aside>
      </div>
    </form>
  );
}
