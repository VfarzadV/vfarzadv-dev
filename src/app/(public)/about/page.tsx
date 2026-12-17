import Link from "next/link";
import {
  Code2,
  Cpu,
  Layers,
  ExternalLink,
  Terminal,
  BookOpen,
  Wrench,
} from "lucide-react";

const coreStack = [
  "React.js",
  "Next.js (App Router)",
  "TypeScript",
  "Tailwind CSS",
  "Zustand & Redux",
  "TanStack Query",
  "Three.js / R3F",
  "Framer Motion",
  "Supabase & PostgreSQL",
  "Technical SEO & Accessibility",
];

const profiles = [
  { label: "Portfolio (vfarzadv.ir)", href: "https://vfarzadv.ir" },
  { label: "GitHub (@VfarzadV)", href: "https://github.com/VfarzadV" },
  {
    label: "Stack Overflow",
    href: "https://stackoverflow.com/users/33365399/vfarzadv",
  },
  { label: "Medium (@vfarzadv)", href: "https://medium.com/@vfarzadv" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vfarzadv" },
  { label: "Daily.dev", href: "https://app.daily.dev/vfarzadv" },
  { label: "Telegram Channel", href: "https://t.me/vfarzadv_ir" },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <section className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-10 space-y-5">
        <div className="inline-flex items-center gap-2 text-xs text-sky-400 bg-sky-400/10 border border-sky-400/20 px-3 py-1 rounded-full">
          <Terminal className="w-3.5 h-3.5" />
          <span>About VfarzadV Dev</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
          فرزاد وطن‌دوست (Farzad Vatandoust)
        </h1>

        <p className="text-sm sm:text-base text-slate-300 leading-8">
          توسعه‌دهنده فرانت‌اند و طراح رابط کاربری متمرکز بر ساخت
          وب‌اپلیکیشن‌های سریع، مقیاس‌پذیر و بهینه برای موتورهای جستجو با
          استفاده از اکوسیستم مدرن React، Next.js و TypeScript.
        </p>

        <p className="text-sm text-slate-400 leading-8">
          پلتفرم <span className="text-sky-400 font-mono">dev.vfarzadv.ir</span>{" "}
          به‌عنوان فضای تخصصی و آزمایشگاه فنی در کنار سایت شخصی{" "}
          <a
            href="https://vfarzadv.ir"
            target="_blank"
            rel="noreferrer"
            className="text-sky-400 hover:underline"
          >
            vfarzadv.ir
          </a>{" "}
          طراحی شده است تا یادداشت‌های عمیق مهندسی، ابزارهای کاربردی روزمره
          برنامه‌نویسان و کامپوننت‌های آماده UI در یک ساختار یکپارچه در دسترس
          باشند.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <Code2 className="w-5 h-5 text-sky-400" />
          <h2 className="text-sm font-bold text-white">معماری فرانت‌اند</h2>
          <p className="text-xs text-slate-400 leading-6">
            طراحی سیستم‌های ماژولار با تایپ‌سیفتی کامل، رندر ترکیبی SSR/CSR و
            مدیریت وضعیت بهینه.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <Cpu className="w-5 h-5 text-indigo-400" />
          <h2 className="text-sm font-bold text-white">پرفورمنس و سئو فنی</h2>
          <p className="text-xs text-slate-400 leading-6">
            بهینه‌سازی Core Web Vitals، متادیتای پویا، داده‌های ساختاریافته
            JSON-LD و دسترس‌پذیری استاندارد.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-2">
          <Layers className="w-5 h-5 text-emerald-400" />
          <h2 className="text-sm font-bold text-white">
            تجربه کاربری و گرافیک
          </h2>
          <p className="text-xs text-slate-400 leading-6">
            پیاده‌سازی رابط‌های مدرن تیره، انیمیشن‌های روان با Framer Motion و
            تجربه‌های تعاملی Three.js.
          </p>
        </div>
      </section>

      <section className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <h2 className="text-base font-bold text-white">
          تکنولوژی‌ها و ابزارهای اصلی
        </h2>
        <div className="flex flex-wrap gap-2">
          {coreStack.map((item) => (
            <span
              key={item}
              dir="ltr"
              className="text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <h2 className="text-base font-bold text-white">
          حضور در شبکه‌های توسعه‌دهندگان
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {profiles.map((profile) => (
            <a
              key={profile.label}
              href={profile.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 px-4 py-3 text-xs text-slate-200 transition-colors"
            >
              <span dir="ltr" className="font-mono">
                {profile.label}
              </span>
              <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
            </a>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-5 py-2.5 text-sm hover:opacity-95 transition-opacity"
        >
          <BookOpen className="w-4 h-4" />
          <span>مطالعه مقالات</span>
        </Link>

        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white px-5 py-2.5 text-sm transition-colors"
        >
          <Wrench className="w-4 h-4 text-sky-400" />
          <span>ابزارهای برنامه‌نویسی</span>
        </Link>
      </div>
    </div>
  );
}
