import Link from "next/link";
import type { Metadata } from "next";
import { Wrench, ArrowLeft } from "lucide-react";
import { DEVELOPER_TOOLS } from "@/lib/tools-registry";
import MotionCard from "@/components/motion/MotionCard";
import PageHero from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "ابزارهای آنلاین توسعه‌دهندگان",
  description:
    "ابزارهای رایگان سمت کلاینت برای تبدیل JSON، تولید CSS، پیش‌نمایش سئو و آزمایش کد.",
  alternates: { canonical: "/tools" },
};

export default function ToolsIndexPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHero
        eyebrow="Developer Toolkit"
        title="ابزارهای کاربردی برنامه‌نویسی"
        description="مجموعه ابزارهای سریع و کاملاً کلاینتی برای تبدیل داده‌ها، ساخت استایل‌های Tailwind، بررسی متاتگ‌ها و تست کد."
        image="/3d-img/3d-img6.png"
        imageAlt="فضای ایزومتریک ابزارهای نرم‌افزاری"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DEVELOPER_TOOLS.map((tool) => (
          <MotionCard key={tool.slug} className="h-full">
          <Link
            href={`/tools/${tool.slug}`}
            className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-colors hover:border-sky-400/50"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                  <Wrench className="w-5 h-5 text-sky-400" />
                </div>
                <span
                  dir="ltr"
                  className="text-xs font-mono px-2.5 py-1 rounded-full bg-sky-400/10 text-sky-300 border border-sky-400/20"
                >
                  {tool.badge}
                </span>
              </div>

              <div>
                <h2
                  dir="ltr"
                  className="text-lg font-bold text-white group-hover:text-sky-400 transition-colors"
                >
                  {tool.title}
                </h2>
                <p
                  dir="ltr"
                  className="text-xs font-mono text-slate-500 mt-0.5"
                >
                  {tool.subtitle}
                </p>
              </div>

              <p className="text-xs text-slate-400 leading-6">
                {tool.description}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-medium text-sky-400">
              <span>ورود به ابزار</span>
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>
          </MotionCard>
        ))}
      </div>
    </div>
  );
}
