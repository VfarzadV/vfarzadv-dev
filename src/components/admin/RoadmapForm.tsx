"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { ArrowDown, ArrowRight, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import { createRoadmap, updateRoadmap } from "@/actions/roadmaps";
import type { Roadmap, RoadmapStage } from "@/types/roadmap";

const emptyStage: RoadmapStage = { title: "", goal: "", topics: [""], practice: "", project: "" };
const fieldClass = "w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-sky-400";

export default function RoadmapForm({ initialData }: { initialData?: Roadmap | null }) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [englishTitle, setEnglishTitle] = useState(initialData?.english_title ?? "");
  const [description, setDescription] = useState(initialData?.description ?? "");
  const [intro, setIntro] = useState(initialData?.intro ?? "");
  const [duration, setDuration] = useState(initialData?.duration ?? "");
  const [level, setLevel] = useState(initialData?.level ?? "مبتدی تا پیشرفته");
  const [foundations, setFoundations] = useState((initialData?.foundations ?? []).join("\n"));
  const [nextStep, setNextStep] = useState(initialData?.next_step ?? "");
  const [stages, setStages] = useState<RoadmapStage[]>(initialData?.stages ?? [{ ...emptyStage }]);
  const [featured, setFeatured] = useState(initialData?.featured ?? false);
  const [status, setStatus] = useState<"draft" | "published">(initialData?.status ?? "draft");
  const [sortOrder, setSortOrder] = useState(initialData?.sort_order ?? 0);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function updateStage(index: number, patch: Partial<RoadmapStage>) {
    setStages((current) => current.map((stage, i) => i === index ? { ...stage, ...patch } : stage));
  }

  function moveStage(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= stages.length) return;
    setStages((current) => {
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      const payload = {
        title, slug, english_title: englishTitle, description, intro, duration, level,
        foundations: foundations.split("\n").map((item) => item.trim()).filter(Boolean),
        next_step: nextStep, stages: stages.map((stage) => ({
          ...stage, topics: stage.topics.map((topic) => topic.trim()).filter(Boolean),
        })),
        featured, status, sort_order: sortOrder,
      };
      const result = initialData
        ? await updateRoadmap(initialData.id, payload)
        : await createRoadmap(payload);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/admin/roadmaps" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-800 bg-slate-900 text-slate-400 hover:text-white"><ArrowRight className="h-4 w-4" /></Link>
          <div><h1 className="text-xl font-bold text-white">{initialData ? "ویرایش نقشه راه" : "ایجاد نقشه راه جدید"}</h1><p className="mt-1 text-xs text-slate-500">اطلاعات مسیر و ایستگاه‌های یادگیری را تنظیم کن.</p></div>
        </div>
        <button disabled={pending} className="inline-flex h-10 items-center gap-2 rounded-xl bg-linear-to-r from-sky-400 to-indigo-500 px-5 text-sm font-bold text-slate-950 disabled:opacity-50"><Save className="h-4 w-4" />{pending ? "در حال ذخیره..." : "ذخیره نقشه راه"}</button>
      </div>
      {error && <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</div>}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_290px]">
        <div className="space-y-5">
          <section className="space-y-4 rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
            <h2 className="text-sm font-bold text-white">اطلاعات اصلی</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-xs text-slate-300">عنوان مسیر<input required value={title} onChange={(e) => setTitle(e.target.value)} className={fieldClass} /></label>
              <label className="space-y-2 text-xs text-slate-300">Slug<input required dir="ltr" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="frontend" className={fieldClass} /></label>
              <label className="space-y-2 text-xs text-slate-300">عنوان انگلیسی<input dir="ltr" value={englishTitle} onChange={(e) => setEnglishTitle(e.target.value)} className={fieldClass} /></label>
              <label className="space-y-2 text-xs text-slate-300">مدت زمان<input required value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="۶ تا ۹ ماه" className={fieldClass} /></label>
              <label className="space-y-2 text-xs text-slate-300 sm:col-span-2">توضیح کوتاه<textarea required rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className={fieldClass} /></label>
              <label className="space-y-2 text-xs text-slate-300 sm:col-span-2">معرفی مسیر<textarea required rows={4} value={intro} onChange={(e) => setIntro(e.target.value)} className={fieldClass} /></label>
            </div>
          </section>

          <section className="space-y-4 rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-sm font-bold text-white">ایستگاه‌های یادگیری</h2><p className="mt-1 text-[11px] text-slate-500">ترتیب نمایش با دکمه‌های بالا و پایین قابل تغییر است.</p></div><button type="button" onClick={() => setStages((current) => [...current, { ...emptyStage, topics: [""] }])} className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/20 bg-sky-400/10 px-3 py-2 text-xs font-semibold text-sky-300"><Plus className="h-3.5 w-3.5" /> افزودن مرحله</button></div>
            {stages.map((stage, index) => (
              <article key={index} className="space-y-4 rounded-xl border border-white/[0.06] bg-slate-950/70 p-4">
                <div className="flex items-center justify-between"><div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-sky-400/10 font-mono text-xs text-sky-300">{String(index + 1).padStart(2, "0")}</span><h3 className="text-xs font-semibold text-white">مرحله آموزشی</h3></div><div className="flex items-center gap-1"><button type="button" title="انتقال به بالا" disabled={index === 0} onClick={() => moveStage(index, -1)} className="rounded-lg border border-slate-800 p-2 text-slate-400 disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button><button type="button" title="انتقال به پایین" disabled={index === stages.length - 1} onClick={() => moveStage(index, 1)} className="rounded-lg border border-slate-800 p-2 text-slate-400 disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button><button type="button" title="حذف مرحله" disabled={stages.length === 1} onClick={() => setStages((current) => current.filter((_, i) => i !== index))} className="rounded-lg border border-red-500/20 p-2 text-red-400 disabled:opacity-30"><Trash2 className="h-3.5 w-3.5" /></button></div></div>
                <label className="block space-y-2 text-xs text-slate-300">عنوان مرحله<input required value={stage.title} onChange={(e) => updateStage(index, { title: e.target.value })} className={fieldClass} /></label>
                <label className="block space-y-2 text-xs text-slate-300">هدف مرحله<textarea required rows={2} value={stage.goal} onChange={(e) => updateStage(index, { goal: e.target.value })} className={fieldClass} /></label>
                <label className="block space-y-2 text-xs text-slate-300">موضوعات (هر موضوع در یک خط)<textarea required rows={4} value={stage.topics.join("\n")} onChange={(e) => updateStage(index, { topics: e.target.value.split("\n") })} className={fieldClass} /></label>
                <div className="grid gap-4 sm:grid-cols-2"><label className="space-y-2 text-xs text-slate-300">تمرین پیشنهادی<textarea required rows={3} value={stage.practice} onChange={(e) => updateStage(index, { practice: e.target.value })} className={fieldClass} /></label><label className="space-y-2 text-xs text-slate-300">پروژه این مرحله<textarea required rows={3} value={stage.project} onChange={(e) => updateStage(index, { project: e.target.value })} className={fieldClass} /></label></div>
              </article>
            ))}
          </section>
          <section className="space-y-4 rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
            <h2 className="text-sm font-bold text-white">پیش‌نیاز و ادامه مسیر</h2>
            <label className="block space-y-2 text-xs text-slate-300">پیش‌نیازها (هر مورد در یک خط)<textarea rows={4} value={foundations} onChange={(e) => setFoundations(e.target.value)} className={fieldClass} /></label>
            <label className="block space-y-2 text-xs text-slate-300">قدم بعدی پس از اتمام مسیر<textarea required rows={3} value={nextStep} onChange={(e) => setNextStep(e.target.value)} className={fieldClass} /></label>
          </section>
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-white/[0.06] bg-slate-900/70 p-5">
          <h2 className="text-sm font-bold text-white">انتشار و نمایش</h2>
          <label className="block space-y-2 text-xs text-slate-300">وضعیت انتشار<select value={status} onChange={(e) => setStatus(e.target.value as "draft" | "published")} className={fieldClass}><option value="draft">پیش‌نویس</option><option value="published">منتشرشده</option></select></label>
          <label className="block space-y-2 text-xs text-slate-300">سطح مسیر<input required value={level} onChange={(e) => setLevel(e.target.value)} className={fieldClass} /></label>
          <label className="block space-y-2 text-xs text-slate-300">ترتیب نمایش<input type="number" min={0} value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value))} className={fieldClass} /></label>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.06] bg-slate-950 p-3 text-xs text-slate-300"><input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} className="accent-sky-400" /> نمایش در صفحه اصلی</label>
        </aside>
      </div>
    </form>
  );
}
