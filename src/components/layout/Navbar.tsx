import Link from "next/link";
import { Terminal, Search, ArrowUpLeft } from "lucide-react";

const navLinks = [
  { href: "/journal", label: "ژورنال" },
  { href: "/tools", label: "ابزارها" },
  { href: "/ui", label: "کامپوننت‌ها" },
  { href: "/projects", label: "پروژه‌ها" },
  { href: "/changelog", label: "تغییرات" },
  { href: "/about", label: "درباره من" },
];

export default function Navbar() {
  const mainSiteUrl =
    process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://vfarzadv.ir";

  return (
    <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-400/20 to-indigo-500/20 border border-sky-400/30 flex items-center justify-center group-hover:border-sky-400 transition-colors">
              <Terminal className="w-4 h-4 text-sky-400" />
            </div>
            <div className="flex items-center gap-1.5" dir="ltr">
              <span className="font-bold text-white tracking-tight">
                VfarzadV
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-sky-400/10 text-sky-400 border border-sky-400/20">
                Dev
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3 py-2 text-xs text-slate-400 hover:text-slate-200 transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline">جستجو...</span>
            <kbd
              dir="ltr"
              className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-500"
            >
              Ctrl K
            </kbd>
          </Link>

          <a
            href={mainSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400/15 to-indigo-500/15 hover:from-sky-400/25 hover:to-indigo-500/25 border border-sky-400/30 px-3.5 py-2 text-xs font-medium text-sky-300 transition-colors"
          >
            <span>پورتفولیو اصلی</span>
            <ArrowUpLeft className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
