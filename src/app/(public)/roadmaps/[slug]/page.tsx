import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, CheckCircle2, Flag, Lightbulb, Target } from "lucide-react";
import { getRoadmap, roadmapDetails } from "@/components/home/DevelopmentRoadmap";
import type { Roadmap } from "@/types/roadmap";

export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const roadmap = await getRoadmap(slug);
  if (!roadmap) return {};
  return {
    title: `نقشه راه ${roadmap.title}`,
    description: roadmap.description,
    alternates: { canonical: `/roadmaps/${slug}` },
    openGraph: { title: `نقشه راه ${roadmap.title} | VFarzadV Dev`, description: roadmap.description, url: `/roadmaps/${slug}` },
  };
}

export default async function RoadmapDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const roadmap = await getRoadmap(slug);
  if (!roadmap) notFound();

  const databaseRoadmap = "id" in roadmap ? roadmap as Roadmap : null;
  const fallback = roadmapDetails[slug];
  const detail = databaseRoadmap ? {
    intro: databaseRoadmap.intro,
    foundations: databaseRoadmap.foundations,
    nextStep: databaseRoadmap.next_step,
    stages: databaseRoadmap.stages,
  } : fallback;
  if (!detail) notFound();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <Link href="/roadmaps" className="mb-7 inline-flex items-center gap-2 text-xs text-slate-400 transition hover:text-sky-300"><ArrowRight className="h-4 w-4" /> بازگشت به همه نقشه راه‌ها</Link>
      <header className="iso-hero relative overflow-hidden rounded-[30px] border border-white/[0.07] bg-[#0d1322] p-6 sm:p-10">
        <div className="pointer-events-none absolute -left-12 -top-16 h-64 w-64 rounded-full bg-sky-400/10 blur-[100px]" />
        <div className="relative space-y-4">
          <span dir="ltr" className="inline-flex rounded-full border border-sky-400/15 bg-sky-400/[0.07] px-3 py-1.5 font-mono text-[10px] tracking-widest text-sky-300">{databaseRoadmap?.english_title ?? ("englishTitle" in roadmap ? roadmap.englishTitle : "")}</span>
          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">{roadmap.title}</h1>
          <p className="max-w-3xl text-sm leading-8 text-slate-400">{roadmap.description}</p>
          <div className="flex flex-wrap gap-2 pt-2"><span className="rounded-lg border border-white/[0.06] bg-slate-900 px-3 py-2 text-[11px] text-slate-300">{roadmap.duration}</span><span className="rounded-lg border border-white/[0.06] bg-slate-900 px-3 py-2 text-[11px] text-slate-300">{roadmap.level}</span><span className="rounded-lg border border-white/[0.06] bg-slate-900 px-3 py-2 text-[11px] text-slate-300">{detail.stages.length} مرحله آموزشی</span></div>
        </div>
      </header>
      <section className="mt-8 grid gap-5 md:grid-cols-[1.3fr_1fr]">
        <div className="iso-surface rounded-2xl p-5 sm:p-6"><div className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><BookOpen className="h-4 w-4 text-sky-400" /> درباره این مسیر</div><p className="text-xs leading-8 text-slate-400">{detail.intro}</p></div>
        <div className="iso-surface rounded-2xl p-5 sm:p-6"><div className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Target className="h-4 w-4 text-indigo-300" /> پیش‌نیازها</div><ul className="space-y-3">{detail.foundations.map((item) => <li key={item} className="flex items-start gap-2 text-xs leading-6 text-slate-400"><CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-400" />{item}</li>)}</ul></div>
      </section>
      <section className="mt-12">
        <div className="mb-7"><p dir="ltr" className="text-[10px] tracking-[0.2em] text-sky-400">STEP BY STEP</p><h2 className="mt-2 text-2xl font-bold text-white">ایستگاه‌های یادگیری</h2><p className="mt-2 text-xs leading-7 text-slate-500">مرحله‌ها را به‌ترتیب پیش برو؛ هر مرحله با تمرین و یک خروجی عملی همراه است.</p></div>
        <div className="relative space-y-5 before:absolute before:bottom-8 before:right-[19px] before:top-8 before:w-px before:bg-linear-to-b before:from-sky-400/60 before:via-indigo-400/30 before:to-transparent">
          {detail.stages.map((stage, index) => <article key={stage.title} className="iso-surface relative mr-11 rounded-2xl border border-white/[0.06] p-5 sm:p-6">
            <span className="absolute -right-[43px] top-6 grid h-10 w-10 place-items-center rounded-xl border border-sky-400/20 bg-[#0d1728] font-mono text-xs font-bold text-sky-300">{String(index + 1).padStart(2, "0")}</span>
            <div className="flex flex-wrap items-start justify-between gap-3"><h3 className="text-base font-bold text-white">{stage.title}</h3><span className="text-[10px] text-slate-500">مرحله {index + 1} از {detail.stages.length}</span></div>
            <p className="mt-3 text-xs leading-7 text-slate-400">{stage.goal}</p>
            <div className="mt-5 grid gap-4 lg:grid-cols-2"><div className="rounded-xl border border-white/[0.05] bg-slate-950/45 p-4"><h4 className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-200"><Lightbulb className="h-3.5 w-3.5 text-amber-300" /> موضوعاتی که باید یاد بگیری</h4><ul className="space-y-2">{stage.topics.map((topic) => <li key={topic} className="flex items-start gap-2 text-[11px] leading-6 text-slate-400"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky-400" />{topic}</li>)}</ul></div><div className="space-y-3"><div className="rounded-xl border border-white/[0.05] bg-slate-950/45 p-4"><h4 className="mb-2 text-[11px] font-semibold text-sky-300">تمرین پیشنهادی</h4><p className="text-[11px] leading-7 text-slate-400">{stage.practice}</p></div><div className="rounded-xl border border-indigo-400/10 bg-indigo-400/[0.04] p-4"><h4 className="mb-2 flex items-center gap-2 text-[11px] font-semibold text-indigo-300"><Flag className="h-3.5 w-3.5" /> پروژه این مرحله</h4><p className="text-[11px] leading-7 text-slate-400">{stage.project}</p></div></div></div>
          </article>)}
        </div>
      </section>
      <section className="mt-10 rounded-2xl border border-sky-400/10 bg-sky-400/[0.04] p-5 sm:p-6"><h2 className="text-sm font-bold text-white">بعد از این مسیر چه کار کنی؟</h2><p className="mt-3 text-xs leading-7 text-slate-400">{detail.nextStep}</p><Link href="/roadmaps" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-sky-300 hover:text-sky-200">بررسی مسیرهای دیگر <ArrowRight className="h-3.5 w-3.5" /></Link></section>
    </main>
  );
}
