import {
  ArrowLeft,
  Check,
  Circle,
  Code2,
  Compass,
  FlaskConical,
  Layers3,
  Rocket,
  Wrench,
} from "lucide-react";
import MotionCard from "@/components/motion/MotionCard";

type RoadmapStatus = "completed" | "in-progress" | "planned";

type RoadmapPhase = {
  id: string;
  number: string;
  title: string;
  description: string;
  status: RoadmapStatus;
  icon: typeof Rocket;
  features: string[];
};

const roadmapPhases: RoadmapPhase[] = [
  {
    id: "foundation",
    number: "01",
    title: "Core Platform",
    description:
      "ایجاد زیرساخت اصلی پلتفرم، سیستم حساب کاربری و تجربه پایه کاربر.",
    status: "completed",
    icon: Layers3,
    features: [
      "ساختار اصلی وب‌سایت",
      "سیستم احراز هویت و پروفایل",
      "ژورنال فنی و کتابخانه UI",
      "سیستم علاقه‌مندی‌ها",
    ],
  },
  {
    id: "developer-tools",
    number: "02",
    title: "Developer Ecosystem",
    description:
      "گسترش ابزارهای کاربردی و ایجاد محیطی جامع برای فعالیت توسعه‌دهندگان.",
    status: "in-progress",
    icon: Wrench,
    features: [
      "ابزارهای آنلاین برنامه‌نویسی",
      "Developer Toolkit",
      "کتابخانه کامپوننت‌ها",
      "مجموعه منابع توسعه‌دهندگان",
    ],
  },
  {
    id: "knowledge-hub",
    number: "03",
    title: "Knowledge Hub",
    description:
      "توسعه مرکز دانش فنی برای مستندسازی، آموزش و مقایسه فناوری‌ها.",
    status: "planned",
    icon: Code2,
    features: [
      "Documentation Hub",
      "Recommended Libraries",
      "Tech Comparisons",
      "Technology Directory",
    ],
  },
  {
    id: "interactive-lab",
    number: "04",
    title: "Interactive Lab",
    description:
      "تبدیل پلتفرم به یک فضای تعاملی برای آزمایش ایده‌ها و تجربه فناوری‌های وب.",
    status: "planned",
    icon: FlaskConical,
    features: [
      "ابزارهای تعاملی و آزمایشی",
      "تجربه‌های سه‌بعدی",
      "ویجت‌های زنده",
      "محیط آزمایش قابلیت‌های جدید",
    ],
  },
];

const statusMeta: Record<
  RoadmapStatus,
  {
    label: string;
    className: string;
    icon: typeof Check;
  }
> = {
  completed: {
    label: "تکمیل شده",
    className: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    icon: Check,
  },
  "in-progress": {
    label: "در حال توسعه",
    className: "border-sky-400/20 bg-sky-400/10 text-sky-300",
    icon: Rocket,
  },
  planned: {
    label: "برنامه‌ریزی شده",
    className: "border-slate-400/20 bg-slate-400/10 text-slate-400",
    icon: Circle,
  },
};

export default function DevelopmentRoadmap() {
  const completedCount = roadmapPhases.filter(
    (phase) => phase.status === "completed",
  ).length;

  return (
    <section
      id="section-roadmap"
      className="relative mb-16 scroll-mt-24 space-y-7"
    >
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-sky-500/[0.06] blur-[100px]" />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-sky-400">
            <Compass className="h-4 w-4" />
            <span dir="ltr">DEVELOPMENT ROADMAP</span>
          </div>

          <h2 className="text-xl font-bold text-white sm:text-2xl">
            مسیر توسعه VFarzadV Dev
          </h2>

          <p className="max-w-2xl text-xs leading-7 text-slate-400">
            نقشه راه پلتفرم؛ از زیرساخت‌های اصلی تا ابزارهای پیشرفته و تجربه‌های
            تعاملی توسعه وب.
          </p>
        </div>

        <div className="iso-surface flex shrink-0 items-center gap-3 rounded-xl px-4 py-3">
          <div className="grid h-9 w-9 place-items-center rounded-lg border border-sky-400/15 bg-sky-400/10">
            <Rocket className="h-4 w-4 text-sky-300" />
          </div>

          <div>
            <p className="text-[10px] text-slate-500">مراحل تکمیل‌شده</p>
            <p className="mt-1 font-mono text-sm font-bold text-white">
              {completedCount.toString().padStart(2, "0")} /{" "}
              {roadmapPhases.length.toString().padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>

      <div className="relative grid grid-cols-1 gap-4 md:grid-cols-2">
        {roadmapPhases.map((phase) => {
          const Icon = phase.icon;
          const status = statusMeta[phase.status];
          const StatusIcon = status.icon;

          return (
            <MotionCard key={phase.id} className="h-full">
              <article
                className={`iso-surface group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-400/20 sm:p-6 ${
                  phase.status === "in-progress"
                    ? "border-sky-400/15"
                    : "border-white/[0.06]"
                }`}
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-sky-400/[0.035] blur-2xl transition group-hover:bg-sky-400/[0.08]" />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`grid h-11 w-11 place-items-center rounded-xl border ${
                        phase.status === "completed"
                          ? "border-emerald-400/15 bg-emerald-400/10 text-emerald-300"
                          : phase.status === "in-progress"
                            ? "border-sky-400/15 bg-sky-400/10 text-sky-300"
                            : "border-slate-400/10 bg-slate-400/[0.06] text-slate-400"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <span
                        dir="ltr"
                        className="font-mono text-[10px] tracking-widest text-slate-500"
                      >
                        PHASE {phase.number}
                      </span>

                      <h3
                        dir="ltr"
                        className="mt-1 text-sm font-bold text-white"
                      >
                        {phase.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] ${status.className}`}
                  >
                    <StatusIcon className="h-3 w-3" />
                    {status.label}
                  </span>
                </div>

                <p className="relative mt-5 text-xs leading-7 text-slate-400">
                  {phase.description}
                </p>

                <div className="relative mt-5 space-y-3 border-t border-white/[0.06] pt-4">
                  <p className="text-[10px] font-semibold text-slate-500">
                    قابلیت‌های این مرحله
                  </p>

                  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {phase.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-[11px] leading-6 text-slate-300"
                      >
                        <span
                          className={`mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-md ${
                            phase.status === "completed"
                              ? "bg-emerald-400/10 text-emerald-300"
                              : "bg-slate-800 text-slate-500"
                          }`}
                        >
                          {phase.status === "completed" ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <ArrowLeft className="h-3 w-3" />
                          )}
                        </span>

                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative mt-auto flex items-center justify-between pt-6">
                  <span
                    dir="ltr"
                    className="font-mono text-[10px] text-slate-600"
                  >
                    VFarzadV / ROADMAP
                  </span>

                  <span
                    className={`h-1.5 w-12 overflow-hidden rounded-full bg-slate-800 ${
                      phase.status === "completed"
                        ? "after:block after:h-full after:w-full after:rounded-full after:bg-emerald-400"
                        : phase.status === "in-progress"
                          ? "after:block after:h-full after:w-1/2 after:rounded-full after:bg-sky-400"
                          : ""
                    }`}
                  />
                </div>
              </article>
            </MotionCard>
          );
        })}
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-slate-900/40 px-4 py-3">
        <Rocket className="h-4 w-4 shrink-0 text-sky-400" />
        <p className="text-[11px] leading-6 text-slate-400">
          این نقشه راه با پیشرفت توسعه پلتفرم به‌روزرسانی خواهد شد.
        </p>
      </div>
    </section>
  );
}
