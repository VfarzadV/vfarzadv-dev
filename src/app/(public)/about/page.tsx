import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Code2,
  Cpu,
  Layers,
  ExternalLink,
  Terminal,
  BookOpen,
  Wrench,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import MotionCard from "@/components/motion/MotionCard";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "درباره فرزاد وطن‌دوست",
  description:
    "معرفی فرزاد وطن‌دوست، توسعه‌دهنده فرانت‌اند متخصص React، Next.js، TypeScript و مهندسی رابط کاربری.",
  alternates: { canonical: "/about" },
};

const coreStack = [
  "React.js",
  "Next.js (App Router)",
  "TypeScript",
  "Tailwind CSS",
  "Zustand",
  "TanStack Query",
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
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: "درباره فرزاد وطن‌دوست",
          inLanguage: "fa-IR",
          mainEntity: {
            "@type": "Person",
            name: "Farzad Vatandoust",
            alternateName: "فرزاد وطن‌دوست",
            jobTitle: "Frontend Developer",
            url: "https://vfarzadv.ir",
            image: "/mypic.jpg",
          },
        }}
      />
      <PageHero
        eyebrow="About VfarzadV"
        title="فرزاد وطن‌دوست"
        description="توسعه‌دهنده فرانت‌اند و طراح رابط کاربری متمرکز بر ساخت وب‌اپلیکیشن‌های سریع، مقیاس‌پذیر و بهینه برای موتورهای جستجو."
        image="/3d-img/3d-img2.png"
        imageAlt="هسته ایزومتریک فناوری و توسعه نرم‌افزار"
      />
      <section className="grid overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#0d1322] lg:grid-cols-[300px_1fr]">
        <div className="relative min-h-90 overflow-hidden border-b border-white/[0.07] lg:min-h-115 lg:border-b-0 lg:border-l">
          <Image
            src="/mypic.jpg"
            alt="فرزاد وطن‌دوست"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 300px"
            className="object-cover object-[center_24%]"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0d1322] via-transparent to-sky-400/3" />
        </div>
        <div className="flex flex-col justify-center space-y-5 p-7 sm:p-10">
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
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MotionCard className="group rounded-2xl border border-white/[0.07] bg-[#0d1322] p-5 space-y-2 transition-all hover:border-sky-400/25 hover:bg-sky-400/2.5">
          <Code2 className="w-5 h-5 text-sky-400" />
          <h2 className="text-sm font-bold text-white">معماری فرانت‌اند</h2>
          <p className="text-xs text-slate-400 leading-6">
            طراحی سیستم‌های ماژولار با تایپ‌سیفتی کامل، رندر ترکیبی SSR/CSR و
            مدیریت وضعیت بهینه.
          </p>
        </MotionCard>

        <MotionCard className="group rounded-2xl border border-white/[0.07] bg-[#0d1322] p-5 space-y-2 transition-all hover:border-indigo-400/25 hover:bg-indigo-400/2.5">
          <Cpu className="w-5 h-5 text-indigo-400" />
          <h2 className="text-sm font-bold text-white">پرفورمنس و سئو فنی</h2>
          <p className="text-xs text-slate-400 leading-6">
            بهینه‌سازی Core Web Vitals، متادیتای پویا، داده‌های ساختاریافته
            JSON-LD و دسترس‌پذیری استاندارد.
          </p>
        </MotionCard>

        <MotionCard className="group rounded-2xl border border-white/[0.07] bg-[#0d1322] p-5 space-y-2 transition-all hover:border-emerald-400/25 hover:bg-emerald-400/2.5">
          <Layers className="w-5 h-5 text-emerald-400" />
          <h2 className="text-sm font-bold text-white">
            تجربه کاربری و گرافیک
          </h2>
          <p className="text-xs text-slate-400 leading-6">
            پیاده‌سازی رابط‌های مدرن و انیمیشن‌های روان و دسترس‌پذیر با Framer Motion.
          </p>
        </MotionCard>
      </section>

      <section className="rounded-2xl border border-white/[0.07] bg-[#0d1322] p-6 space-y-4">
        <h2 className="text-base font-bold text-white">
          تکنولوژی‌ها و ابزارهای اصلی
        </h2>
        <div className="flex flex-wrap gap-2">
          {coreStack.map((item) => (
            <span
              key={item}
              dir="ltr"
              className="text-xs font-mono px-3 py-1.5 rounded-xl bg-white/2.5 border border-white/[0.07] text-slate-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/25 hover:bg-sky-400/[0.07] hover:text-sky-200"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-white/[0.07] bg-[#0d1322] p-6 space-y-4">
        <h2 className="text-base font-bold text-white">
          حضور در شبکه‌های توسعه‌دهندگان
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {profiles.map((profile) => (
            <MotionCard key={profile.label} className="h-full">
              <a
                href={profile.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full items-center justify-between rounded-xl border border-white/[0.07] bg-white/2.5 px-4 py-3 text-xs text-slate-300 transition-all hover:border-sky-400/25 hover:bg-sky-400/[0.07] hover:text-white"
              >
                <span dir="ltr" className="font-mono">
                  {profile.label}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-sky-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </MotionCard>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 rounded-xl bg-sky-400 text-slate-950 font-bold px-5 py-2.5 text-sm transition-all hover:-translate-y-0.5 hover:bg-sky-300"
        >
          <BookOpen className="w-4 h-4" />
          <span>مطالعه مقالات</span>
        </Link>

        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.035] text-white px-5 py-2.5 text-sm transition-all hover:-translate-y-0.5 hover:border-sky-400/25 hover:bg-sky-400/6"
        >
          <Wrench className="w-4 h-4 text-sky-400" />
          <span>ابزارهای برنامه‌نویسی</span>
        </Link>
      </div>
    </div>
  );
}
