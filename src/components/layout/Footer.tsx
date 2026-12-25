import Link from "next/link";
import Image from "next/image";
import { ArrowUpLeft, Rss } from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/VfarzadV" },
  {
    label: "Stack Overflow",
    href: "https://stackoverflow.com/users/33365399/vfarzadv",
  },
  { label: "Medium", href: "https://medium.com/@vfarzadv" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/vfarzadv" },
  { label: "Daily.dev", href: "https://app.daily.dev/vfarzadv" },
  { label: "Telegram", href: "https://t.me/vfarzadv_ir" },
];

export default function Footer() {
  const mainSiteUrl =
    process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://vfarzadv.ir";

  return (
    <footer className="footer-3d mt-20 border-t border-white/[0.07] bg-[#080d1a]">
      <div className="mx-auto max-w-295 space-y-10 px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <Image
                src="/favicon/favicon-96x96.png"
                alt="VfarzadV Dev"
                width={20}
                height={20}
                className="rounded"
              />
              <span className="font-bold text-white" dir="ltr">
                VfarzadV Dev
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-6 max-w-sm">
              پلتفرم تخصصی توسعه فرانت‌اند، یادداشت‌های مهندسی، ابزارهای تعاملی
              و کتابخانه کامپوننت‌های آماده ساخته شده توسط فرزاد وطن‌دوست.
            </p>
            <div className="pt-1">
              <a
                href={mainSiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-sky-400 hover:underline"
              >
                <span>بازدید از سایت شخصی vfarzadv.ir</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">بخش‌های پلتفرم</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link
                  href="/journal"
                  className="inline-flex transition-all hover:translate-x-1 hover:text-sky-300"
                >
                  ژورنال فنی و مقالات
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="inline-flex transition-all hover:translate-x-1 hover:text-sky-300"
                >
                  ابزارهای برنامه‌نویسی
                </Link>
              </li>
              <li>
                <Link
                  href="/ui"
                  className="inline-flex transition-all hover:translate-x-1 hover:text-sky-300"
                >
                  کتابخانه کامپوننت‌های UI
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="inline-flex transition-all hover:translate-x-1 hover:text-sky-300"
                >
                  پروژه‌ها و نمونه‌کارها
                </Link>
              </li>
              <li>
                <Link
                  href="/changelog"
                  className="inline-flex transition-all hover:translate-x-1 hover:text-sky-300"
                >
                  تاریخچه تغییرات (Changelog)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">
              شبکه‌ها و خوراک
            </h3>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  dir="ltr"
                  className="iso-chip text-xs px-3 py-1.5 rounded-xl bg-white/2.5 border border-white/[0.07] text-slate-300 transition-all hover:-translate-y-1 hover:border-sky-400/30 hover:bg-sky-400/[0.07] hover:text-sky-200"
                >
                  {social.label}
                </a>
              ))}
              <Link
                href="/feed.xml"
                dir="ltr"
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-amber-400 hover:border-amber-400/50 transition-colors"
              >
                <Rss className="w-3.5 h-3.5" />
                <span>RSS</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Farzad Vatandoust (VfarzadV). تمامی حقوق محفوظ است.</p>
          <nav aria-label="صفحات حقوقی" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link href="/privacy" className="transition hover:text-sky-300">حریم خصوصی</Link>
            <Link href="/terms" className="transition hover:text-sky-300">شرایط استفاده</Link>
            <Link href="/cookies" className="transition hover:text-sky-300">کوکی‌ها</Link>
            <Link href="/refund" className="transition hover:text-sky-300">سیاست بازپرداخت</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
