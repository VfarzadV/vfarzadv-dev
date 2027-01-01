import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Code2, Database, Smartphone, Route } from "lucide-react";
import { getRoadmaps } from "@/components/home/DevelopmentRoadmap";

export const metadata: Metadata = {
  title: "نقشه راه‌های یادگیری برنامه‌نویسی",
  description: "مسیرهای یادگیری مرحله‌به‌مرحله توسعه فرانت‌اند، بک‌اند و موبایل؛ همراه با پیش‌نیاز، تمرین و پروژه.",
  alternates: { canonical: "/roadmaps" },
};

const icons = { frontend: Code2, backend: Database, mobile: Smartphone };

export default function RoadmapsPage() {
  const roadmaps = getRoadmaps();
  return (
    <main className="mx-auto max-w-295 px-4 py-10 sm:px-6 sm:py-14">
      <header className="iso-hero relative mb-10 overflow-hidden rounded-[30px] border border-white/[0.07] bg-[#0d1322] px-6 py-9 sm:px-10 sm:py-12">
        <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full bg-sky-400/10 blur-[100px]" />
        <div className="relative max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/15 bg-sky-400/[0.07] px-3 py-1.5 text-xs text-sky-300"><Route className="h-3.5 w-3.5" /> LEARNING PATHS</span>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">نقشه راه یادگیری برنامه‌نویسی</h1>
          <p className="text-sm leading-8 text-slate-400 sm:text-base">به‌جای یادگیری پراکنده، یک مسیر مشخص انتخاب کن. هر نقشه راه ترتیب پیشنهادی یادگیری، موضوعات کلیدی، تمرین و پروژه‌های عملی را مشخص می‌کند.</p>
        </div>
      </header>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div><h2 className="text-lg font-bold text-white">مسیرهای موجود</h2><p className="mt-1 text-xs text-slate-500">سه مسیر برای شروع و ساخت مهارت تخصصی</p></div>
        <span className="rounded-lg border border-white/[0.06] bg-slate-900 px-3 py-2 text-xs text-slate-400">{roadmaps.length} مسیر یادگیری</span>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {roadmaps.map((roadmap) => {
          const Icon = icons[roadmap.slug as keyof typeof icons];
          return (
            <Link key={roadmap.slug} href={`/roadmaps/${roadmap.slug}`} className="iso-surface group flex min-h-80 flex-col rounded-2xl border border-white/[0.06] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/25">
              <div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl border border-sky-400/15 bg-sky-400/10 text-sky-300"><Icon className="h-5 w-5" /></span><span dir="ltr" className="font-mono text-[10px] tracking-widest text-slate-600">{roadmap.englishTitle}</span></div>
              <h2 className="mt-6 text-lg font-bold text-white group-hover:text-sky-300">{roadmap.title}</h2>
              <p className="mt-3 text-xs leading-7 text-slate-400">{roadmap.description}</p>
              <div className="mt-6 rounded-xl border border-white/[0.05] bg-slate-950/60 p-4">
                <div className="mb-3 flex justify-between text-[10px] text-slate-500"><span>مراحل مسیر</span><span>{roadmap.stages.length} مرحله</span></div>
                <div className="flex gap-1.5">{roadmap.stages.map((stage, index) => <span key={stage} className={`h-1.5 flex-1 rounded-full ${index === 0 ? "bg-sky-400" : "bg-slate-700"}`} />)}</div>
                <p className="mt-3 text-[11px] text-slate-400">{roadmap.duration} · {roadmap.level}</p>
              </div>
              <div className="mt-auto flex items-center justify-between pt-6 text-xs"><span className="text-slate-500">مشاهده جزئیات مسیر</span><span className="inline-flex items-center gap-1 text-sky-300 group-hover:gap-2"><span>شروع یادگیری</span><ArrowLeft className="h-3.5 w-3.5" /></span></div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
