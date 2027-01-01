
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Code2,
  Database,
  Rocket,
  Check,
  Layers3,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

const showcaseSteps = [
  {
    number: "01",
    label: "Architecture",
    title: "طراحی معماری و ساختار پروژه",
    description:
      "قبل از شروع توسعه، ساختار پروژه، تکنولوژی‌ها و ارتباط بین بخش‌های مختلف مشخص می‌شوند تا مسیر توسعه قابل مدیریت باشد.",
    technologies: ["Next.js", "TypeScript", "App Router"],
    icon: Layers3,
    accent: "sky",
    status: "PLANNING",
  },
  {
    number: "02",
    label: "Development",
    title: "توسعه و پیاده‌سازی رابط کاربری",
    description:
      "ساخت کامپوننت‌های قابل استفاده مجدد، مدیریت State، اتصال API و پیاده‌سازی رابط کاربری واکنش‌گرا.",
    technologies: ["React", "Tailwind CSS", "Zustand"],
    icon: Code2,
    accent: "indigo",
    status: "BUILDING",
  },
  {
    number: "03",
    label: "Deployment",
    title: "تست، بهینه‌سازی و انتشار",
    description:
      "بررسی کیفیت کد، بهینه‌سازی عملکرد، رفع خطاها و انتشار نسخه نهایی برای دسترسی کاربران.",
    technologies: ["Git", "Vercel", "SEO"],
    icon: Rocket,
    accent: "emerald",
    status: "DEPLOYED",
  },
];

export default function StickyShowcase() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio,
          );

        if (visibleEntries.length === 0) return;

        const index = stepRefs.current.findIndex(
          (element) => element === visibleEntries[0].target,
        );

        if (index !== -1) setActiveStep(index);
      },
      {
        rootMargin: "-25% 0px -35% 0px",
        threshold: [0.1, 0.3, 0.5, 0.7],
      },
    );

    stepRefs.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const active = showcaseSteps[activeStep];
  const ActiveIcon = active.icon;

  const accentClasses = {
    sky: {
      text: "text-sky-300",
      border: "border-sky-400/25",
      background: "bg-sky-400/10",
      glow: "bg-sky-400/15",
    },
    indigo: {
      text: "text-indigo-300",
      border: "border-indigo-400/25",
      background: "bg-indigo-400/10",
      glow: "bg-indigo-400/15",
    },
    emerald: {
      text: "text-emerald-300",
      border: "border-emerald-400/25",
      background: "bg-emerald-400/10",
      glow: "bg-emerald-400/15",
    },
  };

  const accent = accentClasses[active.accent as keyof typeof accentClasses];

  return (
    <section className="relative mb-20 space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
          <Sparkles className="h-4 w-4" />
          <span dir="ltr">DEVELOPMENT WORKFLOW</span>
        </div>

        <h2 className="text-xl font-bold text-white sm:text-2xl">
          از ایده تا محصول نهایی
        </h2>

        <p className="max-w-2xl text-sm leading-7 text-slate-400">
          نگاهی به مراحل طراحی، توسعه و انتشار یک محصول نرم‌افزاری
          استاندارد.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="relative space-y-8">
          {showcaseSteps.map((step, index) => {
            const isActive = activeStep === index;

            return (
              <article
                key={step.number}
                ref={(element) => {
                  stepRefs.current[index] = element;
                }}
                className={`relative min-h-64 scroll-mt-32 rounded-2xl border p-6 transition-all duration-500 sm:p-8 ${
                  isActive
                    ? "border-sky-400/25 bg-slate-900/80 shadow-[0_20px_50px_rgba(2,6,23,0.3)]"
                    : "border-white/[0.05] bg-slate-950/30"
                }`}
                aria-current={isActive ? "step" : undefined}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span
                    dir="ltr"
                    className={`font-mono text-sm ${
                      isActive ? "text-sky-300" : "text-slate-600"
                    }`}
                  >
                    STEP / {step.number}
                  </span>

                  <span
                    className={`rounded-full border px-3 py-1 text-[10px] ${
                      isActive
                        ? "border-sky-400/20 bg-sky-400/10 text-sky-300"
                        : "border-slate-800 text-slate-500"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                <h3
                  className={`text-lg font-bold transition-colors ${
                    isActive ? "text-white" : "text-slate-400"
                  }`}
                >
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-slate-400">
                  {step.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {step.technologies.map((technology) => (
                    <span
                      key={technology}
                      dir="ltr"
                      className="rounded-lg border border-slate-700/70 bg-slate-950/70 px-3 py-1.5 font-mono text-[10px] text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="lg:sticky lg:top-28">
          <div className="iso-hero relative overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-400/10 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-[90px]" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <span
                  dir="ltr"
                  className="font-mono text-[10px] tracking-widest text-slate-500"
                >
                  VFarzadV / LAB
                </span>

                <span className="flex items-center gap-2 text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  SYSTEM ACTIVE
                </span>
              </div>

              <div className="relative mx-auto my-12 flex aspect-square max-h-72 items-center justify-center">
                <div className="absolute inset-5 rotate-45 rounded-[2rem] border border-sky-400/15 bg-sky-400/[0.025]" />
                <div className="absolute inset-12 -rotate-12 rounded-[2rem] border border-indigo-400/15 bg-indigo-400/[0.025]" />

                <div
                  className={`relative flex h-36 w-36 items-center justify-center rounded-[2rem] border ${accent.border} ${accent.background} shadow-[0_25px_70px_rgba(2,6,23,0.5)] transition-all duration-500`}
                >
                  <ActiveIcon
                    key={activeStep}
                    className={`h-16 w-16 ${accent.text}`}
                    strokeWidth={1.3}
                  />
                </div>

                <div className="absolute right-4 top-8 rounded-xl border border-white/10 bg-slate-950/80 p-3 shadow-xl">
                  <Code2 className="h-5 w-5 text-sky-300" />
                </div>

                <div className="absolute bottom-8 left-4 rounded-xl border border-white/10 bg-slate-950/80 p-3 shadow-xl">
                  <Database className="h-5 w-5 text-indigo-300" />
                </div>

                <div className="absolute bottom-3 right-8 rounded-xl border border-white/10 bg-slate-950/80 p-2.5 shadow-xl">
                  <Check className="h-4 w-4 text-emerald-300" />
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/65 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    CURRENT PROCESS
                  </span>

                  <span
                    dir="ltr"
                    className={`font-mono text-[10px] ${accent.text}`}
                  >
                    {active.status}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-white">
                  {active.title}
                </h3>

                <div className="mt-5 flex items-center gap-2">
                  {showcaseSteps.map((step, index) => (
                    <div
                      key={step.number}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                        index <= activeStep
                          ? "bg-sky-400"
                          : "bg-slate-800"
                      }`}
                    />
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between text-[10px] text-slate-500">
                  <span>PROGRESS</span>
                  <span dir="ltr">
                    {String(activeStep + 1).padStart(2, "0")} / 03
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-[10px] text-slate-500">
                  SCROLL TO EXPLORE
                </span>

                <ArrowLeft className="h-4 w-4 text-sky-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
