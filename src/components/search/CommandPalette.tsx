"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X, FileText, Wrench, Layers, FolderGit2 } from "lucide-react";
import { DEVELOPER_TOOLS } from "@/lib/tools-registry";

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
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (!open) return null;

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
    setOpen(false);
    setQuery("");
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
    <div
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی سریع سایت"
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleFullSearch}
          className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800"
        >
          <Search className="w-4 h-4 text-sky-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در مقالات، ابزارها، کامپوننت‌ها و پروژه‌ها..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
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
      </div>
    </div>
  );
}
