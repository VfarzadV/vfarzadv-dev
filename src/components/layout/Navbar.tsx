"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Terminal, Search, ArrowUpLeft, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/journal", label: "ژورنال" },
  { href: "/tools", label: "ابزارها" },
  { href: "/ui", label: "کامپوننت‌ها" },
  { href: "/projects", label: "پروژه‌ها" },
  { href: "/changelog", label: "تغییرات" },
  { href: "/about", label: "درباره من" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const mainSiteUrl =
    process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://vfarzadv.ir";

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#080d1a]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="group flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <div className="grid h-9 w-9 place-items-center rounded-xl border border-sky-400/20 bg-sky-400/10 transition group-hover:border-sky-400/40 group-hover:bg-sky-400/15">
              <Terminal className="h-4 w-4 text-sky-300" />
            </div>
            <div className="flex items-baseline gap-1" dir="ltr">
              <span className="text-[15px] font-bold tracking-tight text-white">VfarzadV</span>
              <span className="rounded-md border border-sky-400/20 bg-sky-400/10 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">Dev</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-2 text-[13px] transition ${
                    active
                      ? "bg-sky-400/[0.08] text-sky-300"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/search"
            className="hidden h-9 items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 text-xs text-slate-400 transition hover:border-sky-400/20 hover:text-slate-200 sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5 text-sky-300" />
            <span>جستجو</span>
            <kbd dir="ltr" className="rounded border border-white/[0.07] bg-[#080d1a] px-1.5 py-0.5 font-mono text-[9px] text-slate-500">Ctrl K</kbd>
          </Link>

          <a
            href={mainSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-xl border border-sky-400/20 bg-sky-400/[0.08] px-3.5 text-xs font-medium text-sky-300 transition hover:bg-sky-400/[0.13] md:inline-flex"
          >
            <span>پورتفولیو اصلی</span>
            <ArrowUpLeft className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-slate-300 lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/[0.07] bg-[#0d1322] px-4 py-3 lg:hidden">
          <nav className="mx-auto grid max-w-[1180px] grid-cols-2 gap-1 sm:grid-cols-3">
            {navLinks.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3 py-3 text-sm transition ${
                    active ? "bg-sky-400/[0.09] text-sky-300" : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
