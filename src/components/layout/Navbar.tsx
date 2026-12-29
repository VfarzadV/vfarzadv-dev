"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, ArrowUpLeft, Menu, X, ExternalLink } from "lucide-react";
import { useSearchStore } from "@/lib/search-store";

const navLinks = [
  { href: "/journal", label: "ژورنال" },
  { href: "/tools", label: "ابزارها" },
  { href: "/ui", label: "کامپوننت‌ها" },
  { href: "/projects", label: "پروژه‌ها" },
  { href: "/changelog", label: "تغییرات" },
  { href: "/about", label: "درباره من" },
  { href: "/login", label: "حساب کاربری" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const openSearch = useSearchStore((state) => state.open);
  const reduceMotion = useReducedMotion();
  const mainSiteUrl =
    process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://vfarzadv.ir";

  return (
    <header className="nav-glass sticky top-0 z-40 border-b border-white/[0.07] backdrop-blur-xl">
      <div className="mx-auto flex h-17 max-w-295 items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-7">
          <Link href="/" className="group flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
            <div className="iso-surface grid h-9 w-9 place-items-center rounded-xl border border-sky-400/20 bg-sky-400/10 transition group-hover:border-sky-400/40 group-hover:bg-sky-400/15">
              <Image
                src="/favicon/favicon-96x96.png"
                alt="VfarzadV Dev"
                width={36}
                height={36}
                className="h-full w-full rounded-xl object-cover"
              />
            </div>
            <div className="flex items-baseline gap-1" dir="ltr">
              <span className="text-[15px] font-bold tracking-tight text-white">VfarzadV</span>
              <span className="rounded-md border border-sky-400/20 bg-sky-400/10 px-1.5 py-0.5 font-mono text-[10px] text-sky-300">Dev</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-3 py-2 text-[13px] transition-all ${
                    active
                      ? "text-sky-200"
                      : "text-slate-400 hover:-translate-y-px hover:bg-indigo-400/[0.07] hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="public-nav-active"
                      className="absolute inset-0 rounded-lg bg-sky-400/9"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <motion.button
            type="button"
            onClick={openSearch}
            aria-label="جستجو"
            className="group grid h-10 w-10 place-items-center rounded-full border border-white/8 bg-white/2.5 text-slate-400 transition-all hover:border-sky-400/35 hover:bg-sky-400/9 hover:text-sky-300 sm:h-10 sm:w-auto sm:grid-cols-[20px_1fr] sm:px-3"
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
          >
            <Search className="h-4 w-4 transition-transform group-hover:scale-110" />
            <span className="hidden pr-2 text-xs sm:inline">جستجو</span>
          </motion.button>

          <a
            href={mainSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="group hidden h-10 items-center gap-2 rounded-xl border border-sky-400/20 bg-linear-to-l from-sky-400/13 to-indigo-400/8 px-3.5 text-xs font-semibold text-sky-200 shadow-[0_0_0_rgba(56,189,248,0)] transition-all hover:-translate-y-px hover:border-sky-300/35 hover:shadow-[0_8px_24px_rgba(56,189,248,.10)] md:inline-flex"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>سایت شخصی من</span>
            <ArrowUpLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <motion.button
            type="button"
            aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.07] bg-white/3 text-slate-300 lg:hidden"
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.9, rotate: menuOpen ? -90 : 90 }
            }
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence initial={false}>
      {menuOpen && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.18 }}
          className="overflow-hidden border-t border-white/[0.07] bg-[#0d1322] px-4 py-3 lg:hidden"
        >
          <nav className="mx-auto grid max-w-295 grid-cols-2 gap-1 sm:grid-cols-3">
            {navLinks.map((link) => {
              const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3 py-3 text-sm transition ${
                    active ? "bg-sky-400/9 text-sky-300" : "text-slate-400 hover:bg-white/4 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}
