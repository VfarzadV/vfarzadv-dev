
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Braces,
  Palette,
  SearchCheck,
  Accessibility,
  TerminalSquare,
  ArrowLeft,
  Wrench,
  Sparkles,
} from "lucide-react";
import { DEVELOPER_TOOLS } from "@/lib/tools-registry";

const categories = [
  "همه",
  "کدنویسی",
  "CSS و UI",
  "SEO",
  "دسترسی‌پذیری",
] as const;

type Category = (typeof categories)[number];

const categoryBySlug: Record<string, Category> = {
  "json-to-typescript": "کدنویسی",
  "code-playground": "کدنویسی",
  "glass-shadow-generator": "CSS و UI",
  "css-layout-builder": "CSS و UI",
  "css-gradient-generator": "CSS و UI",
  "css-clamp-generator": "CSS و UI",
  "meta-og-preview": "SEO",
  "color-contrast-checker": "دسترسی‌پذیری",
};

const iconByCategory = {
  کدنویسی: Braces,
  "CSS و UI": Palette,
  SEO: SearchCheck,
  "دسترسی‌پذیری": Accessibility,
  همه: TerminalSquare,
};

export default function DeveloperToolkit() {
  const [activeCategory, setActiveCategory] = useState<Category>("همه");
  const [search, setSearch] = useState("");

  const filteredTools = useMemo(() => {
    const query = search.trim().toLowerCase();

    return DEVELOPER_TOOLS.filter((tool) => {
      const category = categoryBySlug[tool.slug] ?? "کدنویسی";

      const matchesCategory =
        activeCategory === "همه" || category === activeCategory;

      const matchesSearch =
        !query ||
        `${tool.title} ${tool.subtitle} ${tool.description} ${tool.badge}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <section className="relative mb-20 space-y-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
            <Sparkles className="h-4 w-4" />
            <span dir="ltr">DEVELOPER TOOLKIT</span>
          </div>

          <h2 className="text-xl font-bold text-white sm:text-2xl">
            جعبه‌ابزار توسعه‌دهندگان
          </h2>

          <p className="max-w-2xl text-sm leading-7 text-slate-400">
            مجموعه‌ای از ابزارهای کاربردی برای کدنویسی، طراحی رابط کاربری،
            بهینه‌سازی و افزایش سرعت توسعه.
          </p>
        </div>

        <Link
          href="/tools"
          className="inline-flex shrink-0 items-center gap-2 text-xs text-sky-400 transition hover:text-sky-300"
        >
          مشاهده همه ابزارها
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="iso-surface rounded-2xl border border-white/[0.06] p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`rounded-xl border px-3.5 py-2 text-xs transition ${
                    isActive
                      ? "border-sky-400/30 bg-sky-400/10 text-sky-300"
                      : "border-white/[0.06] bg-slate-950/50 text-slate-400 hover:border-white/15 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-65">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جست‌وجوی ابزار..."
              aria-label="جست‌وجوی ابزارها"
              className="h-10 w-full rounded-xl border border-white/[0.07] bg-slate-950/70 pr-10 pl-3 text-xs text-white outline-none transition placeholder:text-slate-600 focus:border-sky-400/40"
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
          <span className="text-[11px] text-slate-500">
            ابزارهای قابل استفاده
          </span>

          <span dir="ltr" className="font-mono text-xs text-sky-300">
            {filteredTools.length.toString().padStart(2, "0")} /{" "}
            {DEVELOPER_TOOLS.length.toString().padStart(2, "0")}
          </span>
        </div>
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredTools.map((tool) => {
            const category = categoryBySlug[tool.slug] ?? "کدنویسی";
            const Icon = iconByCategory[category];

            return (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="iso-surface group flex min-h-55 flex-col rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-400/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/15 bg-sky-400/[0.07]">
                    <Icon className="h-5 w-5 text-sky-300" />
                  </div>

                  <span className="rounded-full border border-white/[0.07] bg-slate-950/60 px-2.5 py-1 text-[10px] text-slate-400">
                    {category}
                  </span>
                </div>

                <div className="mt-5 flex-1 space-y-2">
                  <h3
                    dir="ltr"
                    className="text-sm font-bold text-white transition-colors group-hover:text-sky-300"
                  >
                    {tool.title}
                  </h3>

                  <p
                    dir="ltr"
                    className="text-[10px] text-slate-500"
                  >
                    {tool.subtitle}
                  </p>

                  <p className="text-xs leading-6 text-slate-400">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                  <span className="text-[11px] text-sky-400">
                    اجرای ابزار
                  </span>

                  <ArrowLeft className="h-4 w-4 text-sky-400 transition-transform group-hover:-translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/[0.06] bg-slate-900/50 px-5 py-12 text-center">
          <Wrench className="mx-auto h-8 w-8 text-slate-600" />

          <p className="mt-3 text-sm text-slate-300">
            ابزاری با این مشخصات پیدا نشد.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("همه");
            }}
            className="mt-4 text-xs text-sky-400 hover:text-sky-300"
          >
            پاک کردن فیلترها
          </button>
        </div>
      )}
    </section>
  );
}
