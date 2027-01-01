"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  FileText,
  Route,
  Wrench,
  Component,
  FolderKanban,
  History,
  Tags,
  ImageIcon,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ChevronLeft,
  Search,
} from "lucide-react";

const navItems = [
  { href: "/admin/dashboard", label: "داشبورد", icon: LayoutDashboard },
  { href: "/admin/articles", label: "مقالات ژورنال", icon: FileText },
  { href: "/admin/roadmaps", label: "نقشه راه‌ها", icon: Route },
  { href: "/admin/tools", label: "ابزارها", icon: Wrench },
  { href: "/admin/components", label: "کامپوننت‌ها", icon: Component },
  { href: "/admin/projects", label: "پروژه‌ها", icon: FolderKanban },
  { href: "/admin/changelog", label: "تغییرات", icon: History },
  { href: "/admin/tags", label: "دسته‌ها و تگ‌ها", icon: Tags },
  { href: "/admin/media", label: "رسانه‌ها", icon: ImageIcon },
];

export default function AdminShell({
  children,
  email,
  logoutAction,
}: {
  children: React.ReactNode;
  email?: string;
  logoutAction: () => Promise<void>;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const current =
    navItems.find(
      (item) =>
        pathname === item.href || pathname.startsWith(`${item.href}/`),
    ) ?? navItems[0];

  return (
    <div dir="rtl" className="admin-3d min-h-screen bg-[radial-gradient(circle_at_75%_10%,rgba(56,189,248,.05),transparent_22rem)] text-slate-100 lg:flex">
      {menuOpen && (
        <button
          type="button"
          aria-label="بستن منو"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/75 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`iso-surface fixed inset-y-0 right-0 z-50 flex w-70 flex-col border-l border-white/[0.07] bg-[#0d1322]/95 backdrop-blur-xl transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:w-65 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex h-18 items-center justify-between px-5">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-3"
            onClick={() => setMenuOpen(false)}
          >
            <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl border border-sky-400/20 bg-sky-400/10">
              <Image
                src="/favicon/favicon-96x96.png"
                alt=""
                width={36}
                height={36}
                className="h-full w-full object-cover"
              />
            </span>
            <div>
              <p className="text-[13px] font-bold text-white">کنسول مدیریت</p>
              <p className="mt-0.5 text-[10px] tracking-[0.18em] text-slate-500" dir="ltr">
                VFARZADV DEV
              </p>
            </div>
          </Link>
          <button
            type="button"
            aria-label="بستن منو"
            onClick={() => setMenuOpen(false)}
            className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-white/5 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          <p className="mb-3 px-3 text-[10px] font-medium tracking-[0.16em] text-slate-600">
            مدیریت محتوا
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`group flex h-11 items-center gap-3 rounded-xl px-3 text-[13px] transition-all ${
                  active
                    ? "iso-surface bg-sky-400/11 text-sky-300"
                    : "text-slate-400 hover:bg-white/4 hover:text-slate-100"
                }`}
              >
                <span
                  className={`grid h-8 w-8 place-items-center rounded-lg transition-colors ${
                    active
                      ? "bg-sky-400/15"
                      : "bg-white/3 group-hover:bg-white/5"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="flex-1">{item.label}</span>
                {active && <ChevronLeft className="h-3.5 w-3.5 opacity-60" />}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/[0.07] p-3">
          <Link
            href="/"
            target="_blank"
            className="mb-1 flex h-10 items-center gap-3 rounded-xl px-3 text-xs text-slate-400 hover:bg-white/4 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
            مشاهده سایت عمومی
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="flex h-10 w-full items-center gap-3 rounded-xl px-3 text-xs text-slate-400 hover:bg-red-500/8 hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
              خروج از حساب
            </button>
          </form>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-18 items-center justify-between border-b border-white/[0.07] bg-[#080d1a]/85 px-4 backdrop-blur-xl sm:px-7 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="باز کردن منو"
              onClick={() => setMenuOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/8 bg-white/3 text-slate-300 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-sm font-semibold text-white">{current.label}</p>
              <p className="mt-0.5 hidden text-[11px] text-slate-500 sm:block">
                پنل مدیریت VfarzadV
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/search"
              target="_blank"
              aria-label="جستجو"
              className="hidden h-9 w-9 place-items-center rounded-xl border border-white/[0.07] bg-white/3 text-slate-400 hover:text-white sm:grid"
            >
              <Search className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/3 py-1.5 pl-2 pr-1.5">
              <div className="h-7 w-7 overflow-hidden rounded-lg">
                <Image
                  src="/favicon/favicon-96x96.png"
                  alt=""
                  width={28}
                  height={28}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="hidden max-w-42.5 sm:block">
                <p className="truncate text-[11px] text-slate-300" dir="ltr">
                  {email ?? "مدیر سیستم"}
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-7 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-295">{children}</div>
        </main>
      </div>
    </div>
  );
}
