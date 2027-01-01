import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  Code2,
  Database,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import MotionCard from "@/components/motion/MotionCard";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Roadmap } from "@/types/roadmap";

const tracks = [
  {
    slug: "frontend",
    title: "توسعه‌دهنده Front-end",
    englishTitle: "FRONT-END DEVELOPMENT",
    description:
      "از مبانی وب تا ساخت رابط‌های کاربری مدرن، واکنش‌گرا و قابل نگهداری.",
    duration: "۶ تا ۹ ماه",
    level: "مبتدی تا پیشرفته",
    icon: Code2,
    color: "sky",
    stages: [
      "مبانی وب",
      "HTML و CSS",
      "JavaScript",
      "Git و ابزارها",
      "TypeScript",
      "React",
      "Next.js و پروژه نهایی",
    ],
    featured: true,
  },
  {
    slug: "backend",
    title: "توسعه‌دهنده Back-end",
    englishTitle: "BACK-END DEVELOPMENT",
    description:
      "یادگیری منطق سمت سرور، طراحی API، پایگاه داده و معماری نرم‌افزار.",
    duration: "۷ تا ۱۰ ماه",
    level: "مبتدی تا پیشرفته",
    icon: Database,
    color: "indigo",
    stages: [
      "مبانی برنامه‌نویسی",
      "یک زبان سمت سرور",
      "HTTP و REST API",
      "SQL و پایگاه داده",
      "احراز هویت و امنیت",
      "تست و استقرار",
      "پروژه نهایی",
    ],
    featured: true,
  },
  {
    slug: "mobile",
    title: "توسعه‌دهنده Mobile",
    englishTitle: "MOBILE DEVELOPMENT",
    description:
      "از مفاهیم پایه تا توسعه اپلیکیشن موبایل چندسکویی و انتشار آن.",
    duration: "۶ تا ۹ ماه",
    level: "مبتدی تا پیشرفته",
    icon: Smartphone,
    color: "violet",
    stages: [
      "مبانی برنامه‌نویسی",
      "JavaScript و TypeScript",
      "مبانی موبایل",
      "React Native",
      "مدیریت وضعیت",
      "اتصال به API",
      "ساخت و انتشار اپ",
    ],
    featured: true,
  },
] as const;

export type RoadmapTrack = (typeof tracks)[number];

export async function getRoadmap(slug: string) {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("roadmaps")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) return tracks.find((track) => track.slug === slug);
  return data as Roadmap | null;
}

export async function getRoadmaps() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("roadmaps")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true });
  if (error) return tracks;
  return (data ?? []) as Roadmap[];
}

export const roadmapDetails: Record<
  string,
  {
    intro: string;
    stages: {
      title: string;
      goal: string;
      topics: string[];
      practice: string;
      project: string;
    }[];
    foundations: string[];
    nextStep: string;
  }
> = {
  frontend: {
    intro:
      "در این مسیر ابتدا سازوکار وب را می‌شناسی، سپس با HTML و CSS ساختار و ظاهر صفحات را می‌سازی و با JavaScript به آن‌ها رفتار می‌دهی. در ادامه با TypeScript، React و Next.js به توسعه رابط‌های حرفه‌ای می‌رسی.",
    foundations: [
      "کار با کامپیوتر و فایل‌ها",
      "استفاده پایه از مرورگر",
      "انگلیسی فنی در حد جست‌وجو و مطالعه",
    ],
    nextStep:
      "پس از تکمیل پروژه نهایی، سراغ تست‌نویسی، دسترس‌پذیری، بهینه‌سازی عملکرد و معماری فرانت‌اند برو.",
    stages: [
      {
        title: "مبانی وب و اینترنت",
        goal: "درک چرخه درخواست و پاسخ و نقش مرورگر و سرور.",
        topics: [
          "Internet، DNS و دامنه",
          "HTTP و HTTPS",
          "مرورگر، DevTools و Console",
          "Client و Server",
        ],
        practice:
          "درخواست‌های یک صفحه را در تب Network بررسی کن و تفاوت HTML، CSS و JavaScript را توضیح بده.",
        project: "یک صفحه معرفی ساده با ساختار معنایی.",
      },
      {
        title: "HTML و CSS",
        goal: "ساخت صفحات استاندارد، واکنش‌گرا و قابل دسترس.",
        topics: [
          "Semantic HTML و فرم‌ها",
          "Box Model و Position",
          "Flexbox و Grid",
          "Responsive Design و Media Queries",
          "مبانی Accessibility",
        ],
        practice: "یک طرح ساده را برای موبایل و دسکتاپ پیاده‌سازی کن.",
        project: "صفحه فرود واکنش‌گرا با منو و فرم.",
      },
      {
        title: "JavaScript",
        goal: "تسلط بر منطق برنامه‌نویسی و تعامل با DOM.",
        topics: [
          "Variables، Types و Functions",
          "Array و Object",
          "DOM و Events",
          "Async/Await و Fetch",
          "Modules و Error Handling",
        ],
        practice:
          "داده را از یک API عمومی دریافت و حالت loading و error را مدیریت کن.",
        project: "اپلیکیشن جست‌وجو یا مدیریت کارها.",
      },
      {
        title: "Git و ابزارهای توسعه",
        goal: "مدیریت نسخه و کار با محیط توسعه حرفه‌ای.",
        topics: [
          "Git و GitHub",
          "Branch و Pull Request",
          "npm و package.json",
          "Vite و ابزارهای DevTools",
        ],
        practice:
          "یک قابلیت را در branch جدا توسعه بده و با commitهای معنادار ادغام کن.",
        project: "انتشار یک پروژه در GitHub و مستندسازی آن.",
      },
      {
        title: "TypeScript",
        goal: "نوشتن کد قابل اطمینان با type system.",
        topics: [
          "Primitive و Union Types",
          "Interface و Type Alias",
          "Generics",
          "Narrowing و Utility Types",
          "Typing در React",
        ],
        practice: "یک پروژه JavaScript قبلی را به TypeScript تبدیل کن.",
        project: "مدیریت داده‌های محصولات با مدل‌های تایپ‌شده.",
      },
      {
        title: "React",
        goal: "ساخت رابط‌های کامپوننت‌محور و مدیریت وضعیت.",
        topics: [
          "Components و JSX",
          "Props و State",
          "Hooks و Effects",
          "Forms و Context",
          "Routing و Data Fetching",
        ],
        practice: "کامپوننت‌ها را کوچک و قابل استفاده مجدد طراحی کن.",
        project: "فروشگاه کوچک با سبد خرید و فیلتر محصولات.",
      },
      {
        title: "Next.js و مهندسی فرانت‌اند",
        goal: "ساخت اپلیکیشن کامل با routing، رندرینگ و بهینه‌سازی.",
        topics: [
          "App Router و Layouts",
          "Server و Client Components",
          "SSR، SSG و ISR",
          "SEO و Metadata",
          "Caching، Performance و Testing",
        ],
        practice: "یک صفحه را از نظر SEO، دسترس‌پذیری و عملکرد ارزیابی کن.",
        project: "وب‌اپلیکیشن چندصفحه‌ای با احراز هویت و API.",
      },
    ],
  },
  backend: {
    intro:
      "این مسیر از منطق برنامه‌نویسی شروع می‌شود و به ساخت سرویس‌های سمت سرور، APIهای امن، پایگاه داده و استقرار نرم‌افزار می‌رسد. یک زبان را انتخاب کن و مفاهیم را عمیق یاد بگیر؛ هم‌زمان چند زبان را شروع نکن.",
    foundations: [
      "آشنایی پایه با سیستم‌عامل و فایل‌ها",
      "مبانی الگوریتم و حل مسئله",
      "انگلیسی فنی",
    ],
    nextStep:
      "پس از پروژه نهایی، معماری توزیع‌شده، صف پیام، کش، مانیتورینگ و مقیاس‌پذیری را بررسی کن.",
    stages: [
      {
        title: "مبانی برنامه‌نویسی",
        goal: "ساخت پایه منطقی برای حل مسئله.",
        topics: [
          "Variables و Data Types",
          "شرط و حلقه",
          "Functions و Scope",
          "Arrays و Objects",
          "OOP و ساختار داده پایه",
        ],
        practice: "مسائل کوچک را بدون وابستگی به فریم‌ورک حل کن.",
        project: "برنامه مدیریت کتابخانه در خط فرمان.",
      },
      {
        title: "انتخاب زبان و محیط اجرا",
        goal: "تسلط بر یک زبان سمت سرور و ابزارهای آن.",
        topics: [
          "Node.js و TypeScript یا Python یا C#",
          "Package Manager",
          "Modules و File System",
          "Error Handling",
          "Debugging",
        ],
        practice: "یک برنامه ماژولار بنویس و خطاهای آن را مدیریت کن.",
        project: "سرویس ساده مدیریت وظایف.",
      },
      {
        title: "وب و طراحی API",
        goal: "درک ارتباط کلاینت و سرور و طراحی قرارداد API.",
        topics: [
          "HTTP Methods و Status Codes",
          "REST و JSON",
          "Validation",
          "Pagination و Filtering",
          "API Documentation",
        ],
        practice: "برای منابع مختلف CRUD endpoint طراحی کن.",
        project: "REST API برای مدیریت یادداشت‌ها.",
      },
      {
        title: "پایگاه داده",
        goal: "ذخیره‌سازی پایدار و طراحی مدل داده.",
        topics: [
          "SQL و Relational Modeling",
          "Keys و Constraints",
          "Joins و Indexes",
          "Transactions",
          "ORM و Migrations",
        ],
        practice: "مدل رابطه‌ای طراحی و queryهای join و aggregate بنویس.",
        project: "پایگاه داده فروشگاه با سفارش و جزئیات سفارش.",
      },
      {
        title: "امنیت و احراز هویت",
        goal: "محافظت از API و داده‌های کاربران.",
        topics: [
          "Authentication و Authorization",
          "Session و Token",
          "Password Hashing",
          "Input Validation و Rate Limiting",
          "OWASP و مدیریت Secrets",
        ],
        practice: "دسترسی نقش‌های مختلف را روی endpointها اعمال کن.",
        project: "API کاربران با ثبت‌نام، ورود و نقش‌ها.",
      },
      {
        title: "تست، استقرار و عملیات",
        goal: "آماده‌سازی سرویس برای محیط واقعی.",
        topics: [
          "Unit و Integration Tests",
          "Environment Variables",
          "Docker Basics",
          "Logging و Monitoring",
          "CI/CD و Deployment",
        ],
        practice: "تست‌ها را در pipeline اجرا و خطاها را ثبت کن.",
        project: "استقرار API همراه تست و مستندات.",
      },
      {
        title: "معماری و پروژه نهایی",
        goal: "ترکیب مهارت‌ها در یک سرویس قابل توسعه.",
        topics: [
          "Layered Architecture",
          "Caching",
          "Background Jobs",
          "File Storage",
          "Performance و Security Review",
        ],
        practice: "مرز ماژول‌ها و مسئولیت هر لایه را مستند کن.",
        project: "Backend کامل فروشگاه با سفارش، پرداخت آزمایشی و پنل مدیریت.",
      },
    ],
  },
  mobile: {
    intro:
      "این مسیر با پایه‌های برنامه‌نویسی و JavaScript/TypeScript شروع می‌شود و سپس به React Native و ساخت اپلیکیشن‌های موبایل می‌رسد. در این نقشه مسیر چندسکویی با React Native انتخاب شده است.",
    foundations: [
      "آشنایی با کار با سیستم‌عامل",
      "مبانی برنامه‌نویسی",
      "آشنایی مقدماتی با وب مفید است",
    ],
    nextStep:
      "بعد از انتشار اپ، سراغ تست خودکار، قابلیت‌های Native، عملکرد، امنیت و انتشار مستمر برو.",
    stages: [
      {
        title: "مبانی برنامه‌نویسی",
        goal: "ساخت منطق لازم برای توسعه اپلیکیشن.",
        topics: [
          "Variables و Functions",
          "Conditions و Loops",
          "Arrays و Objects",
          "Async Programming",
          "Git و GitHub",
        ],
        practice: "چند مسئله را با توابع کوچک و قابل تست حل کن.",
        project: "برنامه ساده پیگیری عادت‌ها.",
      },
      {
        title: "JavaScript و TypeScript",
        goal: "آمادگی برای اکوسیستم React Native.",
        topics: [
          "Modern JavaScript",
          "Modules و Promises",
          "Async/Await و Fetch",
          "TypeScript Types",
          "Interfaces و Generics",
        ],
        practice: "داده را از API دریافت و با typeهای دقیق مدل‌سازی کن.",
        project: "اپ کوچک نمایش اطلاعات آب‌وهوا.",
      },
      {
        title: "مبانی اپلیکیشن موبایل",
        goal: "شناخت الگوهای تجربه کاربری موبایل.",
        topics: [
          "Navigation Patterns",
          "Responsive Layout",
          "Touch و Gestures",
          "Platform Differences",
          "App Lifecycle",
        ],
        practice: "جریان صفحات ورود، خانه و جزئیات را روی کاغذ طراحی کن.",
        project: "نمونه اولیه چندصفحه‌ای موبایل.",
      },
      {
        title: "React Native",
        goal: "ساخت رابط بومی با دانش React.",
        topics: [
          "Core Components",
          "Styling و Flexbox",
          "Lists و Forms",
          "Navigation",
          "Platform APIs",
        ],
        practice: "صفحات را با کامپوننت‌های قابل استفاده مجدد بساز.",
        project: "اپلیکیشن فهرست فیلم با صفحه جزئیات.",
      },
      {
        title: "مدیریت وضعیت و داده",
        goal: "مدیریت داده محلی و ارتباط با سرویس‌ها.",
        topics: [
          "State و Context",
          "State Management",
          "API Integration",
          "Local Persistence",
          "Loading و Error States",
        ],
        practice: "قطع اتصال شبکه و بازیابی وضعیت را مدیریت کن.",
        project: "اپلیکیشن یادداشت با ذخیره‌سازی محلی و همگام‌سازی.",
      },
      {
        title: "قابلیت‌های دستگاه و کیفیت",
        goal: "اتصال تجربه اپ به امکانات واقعی دستگاه.",
        topics: [
          "Camera و Media",
          "Permissions",
          "Notifications",
          "Testing و Debugging",
          "Accessibility و Performance",
        ],
        practice: "مجوزها را در حالت ردشدن و پذیرش آزمایش کن.",
        project: "اپ مدیریت هزینه با اعلان یادآوری.",
      },
      {
        title: "ساخت و انتشار",
        goal: "آماده‌سازی نسخه قابل نصب و انتشار اپ.",
        topics: [
          "Build Configurations",
          "App Signing",
          "Environment Config",
          "Store Assets و Metadata",
          "Release و Crash Monitoring",
        ],
        practice: "نسخه آزمایشی را روی دستگاه واقعی نصب و بررسی کن.",
        project: "انتشار نسخه MVP همراه راهنمای نصب و changelog.",
      },
    ],
  },
};

export function getLegacyRoadmapSeed() {
  return tracks.map((track, index) => {
    const detail = roadmapDetails[track.slug];
    return {
      slug: track.slug,
      title: track.title,
      english_title: track.englishTitle,
      description: track.description,
      intro: detail.intro,
      duration: track.duration,
      level: track.level,
      foundations: detail.foundations,
      next_step: detail.nextStep,
      stages: detail.stages,
      featured: track.featured,
      status: "published" as const,
      sort_order: index,
    };
  });
}

export default async function DevelopmentRoadmap() {
  const roadmaps = await getRoadmaps();
  return (
    <section
      id="section-roadmap"
      className="relative mb-16 scroll-mt-24 space-y-7"
    >
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-sky-500/[0.06] blur-[100px]" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-sky-400">
            <Sparkles className="h-4 w-4" />
            <span dir="ltr">LEARNING ROADMAPS</span>
          </div>
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            مسیرت رو از کجا شروع می‌کنی؟
          </h2>
          <p className="max-w-2xl text-xs leading-7 text-slate-400">
            نقشه راه‌های مرحله‌به‌مرحله برای ورود به دنیای توسعه نرم‌افزار؛ از
            اولین قدم تا ساخت پروژه واقعی.
          </p>
        </div>
        <Link
          href="/roadmaps"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-sky-400/20 bg-sky-400/[0.07] px-4 text-xs font-semibold text-sky-300 transition hover:bg-sky-400/15"
        >
          مشاهده همه مسیرها <ArrowLeft className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="relative grid gap-4 lg:grid-cols-3">
        {roadmaps
          .filter((track) => track.featured)
          .map((track, index) => {
            const Icon =
              track.slug === "backend"
                ? Database
                : track.slug === "mobile"
                  ? Smartphone
                  : Code2;
            return (
              <MotionCard key={track.slug} className="h-full">
                <Link
                  href={`/roadmaps/${track.slug}`}
                  className="iso-surface group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.06] p-5 transition hover:-translate-y-1 hover:border-sky-400/25 sm:p-6"
                >
                  <div
                    className={`pointer-events-none absolute -left-10 -top-12 h-36 w-36 rounded-full blur-3xl ${track.slug === "backend" ? "bg-indigo-400/10" : track.slug === "mobile" ? "bg-violet-400/10" : "bg-sky-400/10"}`}
                  />
                  <div className="relative flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-sky-400/15 bg-sky-400/[0.08] text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      dir="ltr"
                      className="font-mono text-[10px] tracking-widest text-slate-600"
                    >
                      TRACK / 0{index + 1}
                    </span>
                  </div>
                  <p
                    dir="ltr"
                    className="relative mt-5 text-[9px] tracking-[0.16em] text-sky-400/80"
                  >
                    {"english_title" in track
                      ? track.english_title
                      : track.englishTitle}
                  </p>
                  <h3 className="relative mt-2 text-base font-bold text-white">
                    {track.title}
                  </h3>
                  <p className="relative mt-3 text-xs leading-7 text-slate-400">
                    {track.description}
                  </p>
                  <div className="relative mt-5 rounded-xl border border-white/[0.05] bg-slate-950/50 p-3">
                    <div className="mb-3 flex items-center justify-between text-[10px] text-slate-500">
                      <span>ایستگاه‌های یادگیری</span>
                      <span>{track.stages.length} مرحله</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {track.stages.map((stage, stageIndex) => (
                        <span
                          key={typeof stage === "string" ? stage : stage.title}
                          title={
                            typeof stage === "string" ? stage : stage.title
                          }
                          className={`h-1.5 flex-1 rounded-full ${stageIndex === 0 ? "bg-sky-400" : "bg-slate-700"}`}
                        />
                      ))}
                    </div>
                    <p className="mt-3 truncate text-[10px] text-slate-400">
                      {track.stages
                        .slice(0, 3)
                        .map((stage) =>
                          typeof stage === "string" ? stage : stage.title,
                        )
                        .join(" ← ")}{" "}
                      و ادامه مسیر...
                    </p>
                  </div>
                  <div className="relative mt-auto flex items-center justify-between pt-5 text-[10px] text-slate-500">
                    <span>
                      {track.duration} · {track.level}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-sky-300 group-hover:gap-2.5">
                      شروع مسیر <ArrowUpLeft className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </MotionCard>
            );
          })}
      </div>
      <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-slate-900/40 px-4 py-3">
        <Terminal className="h-4 w-4 shrink-0 text-sky-400" />
        <p className="text-[11px] leading-6 text-slate-400">
          هر مسیر شامل پیش‌نیازها، موضوعات کلیدی، تمرین و پروژه پیشنهادی است.
          ترتیب مراحل را حفظ کن و با ساخت پروژه، آموخته‌ها را تثبیت کن.
        </p>
      </div>
    </section>
  );
}
