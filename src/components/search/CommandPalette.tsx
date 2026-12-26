"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X, FileText, Wrench, Layers, FolderGit2 } from "lucide-react";
import { DEVELOPER_TOOLS } from "@/lib/tools-registry";
import { useSearchStore } from "@/lib/search-store";

const quickRoutes = [
  { label: "صفحه اصلی", href: "/", group: "مسیرها" },
  { label: "ژورنال فنی", href: "/journal", group: "مسیرها" },
  { label: "ابزارهای برنامه‌نویسی", href: "/tools", group: "مسیرها" },
  { label: "کتابخانه کامپوننت‌ها", href: "/ui", group: "مسیرها" },
  { label: "پروژه‌ها", href: "/projects", group: "مسیرها" },
  { label: "تاریخچه تغییرات", href: "/changelog", group: "مسیرها" },
  { label: "درباره من", href: "/about", group: "مسیرها" },
];

export default function CommandPalette() {
  const open = useSearchStore((state) => state.isOpen);
  const query = useSearchStore((state) => state.query);
  const close = useSearchStore((state) => state.close);
  const toggle = useSearchStore((state) => state.toggle);
  const setQuery = useSearchStore((state) => state.setQuery);
  const reduceMotion = useReducedMotion();
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape") {
        close();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, toggle]);

  const trimmed = query.trim().toLowerCase();

  const matchingTools = DEVELOPER_TOOLS.filter(
    (t) =>
      !trimmed ||
      t.title.toLowerCase().includes(trimmed) ||
      t.description.toLowerCase().includes(trimmed),
  );

  const matchingRoutes = quickRoutes.filter(
    (r) => !trimmed || r.label.toLowerCase().includes(trimmed),
  );

  function navigateTo(href: string) {
    close();
    router.push(href);
  }

  function handleFullSearch(e: React.FormEvent) {
    e.preventDefault();
    const target = query.trim()
      ? `/search?q=${encodeURIComponent(query.trim())}`
      : "/search";
    navigateTo(target);
  }

  return (
    <AnimatePresence>
    {open && (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی سریع سایت"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.16 }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/80 px-4 pt-20 backdrop-blur-sm"
      onClick={close}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.985 }}
        transition={{ duration: reduceMotion ? 0 : 0.18 }}
        className="iso-hero w-full max-w-xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleFullSearch}
          className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800"
        >
          <Search className="w-4 h-4 text-sky-400 shrink-0" />
          <motion.input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در مقالات، ابزارها، کامپوننت‌ها و پروژه‌ها..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
            whileFocus={reduceMotion ? undefined : { scale: 1.005 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
          />
          <button
            type="button"
            aria-label="بستن جستجو"
            onClick={close}
            className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </form>

        <div className="max-h-96 overflow-y-auto p-3 space-y-4">
          {matchingTools.length > 0 && (
            <div className="space-y-1">
              <p className="px-2.5 text-[11px] font-medium text-slate-500">
                ابزارها
              </p>
              {matchingTools.map((tool) => (
                <button
                  key={tool.slug}
                  type="button"
                  onClick={() => navigateTo(`/tools/${tool.slug}`)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-right hover:bg-slate-800/80 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Wrench className="w-4 h-4 text-sky-400" />
                    <span dir="ltr" className="text-xs font-medium text-white">
                      {tool.title}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">ابزار</span>
                </button>
              ))}
            </div>
          )}

          {matchingRoutes.length > 0 && (
            <div className="space-y-1">
              <p className="px-2.5 text-[11px] font-medium text-slate-500">
                صفحات
              </p>
              {matchingRoutes.map((route) => (
                <button
                  key={route.href}
                  type="button"
                  onClick={() => navigateTo(route.href)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-right hover:bg-slate-800/80 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    {route.href.includes("journal") ? (
                      <FileText className="w-4 h-4 text-indigo-400" />
                    ) : route.href.includes("ui") ? (
                      <Layers className="w-4 h-4 text-emerald-400" />
                    ) : route.href.includes("projects") ? (
                      <FolderGit2 className="w-4 h-4 text-sky-400" />
                    ) : (
                      <Search className="w-4 h-4 text-slate-400" />
                    )}
                    <span className="text-xs font-medium text-slate-200">
                      {route.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">رفتن</span>
                </button>
              ))}
            </div>
          )}

          <AnimatePresence initial={false}>
            {trimmed && matchingTools.length === 0 && matchingRoutes.length === 0 && (
              <motion.p
                key="empty-search"
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-4 text-center text-xs text-slate-400"
              >
                نتیجه‌ای پیدا نشد؛ جستجوی کامل را امتحان کنید.
              </motion.p>
            )}
          </AnimatePresence>

          {query.trim() && (
            <button
              type="submit"
              onClick={handleFullSearch}
              className="w-full rounded-xl bg-sky-400/10 border border-sky-400/25 py-2.5 px-3 text-xs font-medium text-sky-300 hover:bg-sky-400/15 transition-colors cursor-pointer"
            >
              جستجوی کامل برای «{query.trim()}» در دیتابیس
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
    )}
    </AnimatePresence>
  );
}
