"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Code2,
  FolderGit2,
  Search,
  Wrench,
  X,
} from "lucide-react";
import FavoriteToggle from "@/components/favorites/FavoriteToggle";

export type FavoriteType = "article" | "project" | "component" | "tool";

export interface FavoriteContent {
  type: FavoriteType;
  slug: string;
  title: string;
  description: string | null;
  href: string;
  createdAt: string;
}

interface FavoriteCollectionProps {
  items: FavoriteContent[];
}

const categories: {
  id: "all" | FavoriteType;
  label: string;
  icon: typeof Bookmark;
}[] = [
  { id: "all", label: "همه موارد", icon: Bookmark },
  { id: "article", label: "مقالات", icon: BookOpen },
  { id: "project", label: "پروژه‌ها", icon: FolderGit2 },
  { id: "component", label: "کامپوننت‌ها", icon: Code2 },
  { id: "tool", label: "ابزارها", icon: Wrench },
];

const typeLabels: Record<FavoriteType, string> = {
  article: "مقاله",
  project: "پروژه",
  component: "کامپوننت",
  tool: "ابزار",
};

const typeIcons = {
  article: BookOpen,
  project: FolderGit2,
  component: Code2,
  tool: Wrench,
};

export default function FavoriteCollection({
  items: initialItems,
}: FavoriteCollectionProps) {
  const [items, setItems] = useState(initialItems);
  const [activeCategory, setActiveCategory] = useState<"all" | FavoriteType>(
    "all",
  );
  const [searchQuery, setSearchQuery] = useState("");

  const counts = useMemo(() => {
    return {
      all: items.length,
      article: items.filter((item) => item.type === "article").length,
      project: items.filter((item) => item.type === "project").length,
      component: items.filter((item) => item.type === "component").length,
      tool: items.filter((item) => item.type === "tool").length,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();

    return items.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.type === activeCategory;

      const matchesSearch =
        !query ||
        item.title.toLocaleLowerCase().includes(query) ||
        (item.description ?? "").toLocaleLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, searchQuery]);

  function handleSavedChange(type: FavoriteType, slug: string, saved: boolean) {
    if (!saved) {
      setItems((current) =>
        current.filter((item) => !(item.type === type && item.slug === slug)),
      );
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isActive
                    ? "border-sky-400/40 bg-sky-400/10 text-sky-300"
                    : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {category.label}
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] tabular-nums ${
                    isActive
                      ? "bg-sky-400/15 text-sky-300"
                      : "bg-slate-800 text-slate-500"
                  }`}
                >
                  {counts[category.id]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="جست‌وجو در علاقه‌مندی‌ها..."
            aria-label="جست‌وجو در علاقه‌مندی‌ها"
            className="w-full rounded-xl border border-slate-800 bg-slate-900/70 py-3 pr-11 pl-11 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/10"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="پاک کردن جست‌وجو"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-500 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          نمایش {filteredItems.length} از {items.length} مورد
        </p>

        {(activeCategory !== "all" || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setSearchQuery("");
            }}
            className="text-xs text-sky-400 transition-colors hover:text-sky-300"
          >
            پاک کردن فیلترها
          </button>
        )}
      </div>

      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredItems.map((item) => {
            const Icon = typeIcons[item.type];

            return (
              <article
                key={`${item.type}-${item.slug}`}
                className="iso-surface space-y-4 rounded-2xl p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs text-sky-300">
                    <Icon className="h-4 w-4" />
                    {typeLabels[item.type]}
                  </span>

                  <span className="text-[11px] text-slate-500">
                    {new Date(item.createdAt).toLocaleDateString("fa-IR")}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-base font-bold text-white">
                    {item.title}
                  </h2>

                  {item.description && (
                    <p className="line-clamp-3 text-xs leading-7 text-slate-400">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-xs text-sky-400 transition-colors hover:text-sky-300"
                  >
                    مشاهده محتوا
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>

                  <FavoriteToggle
                    itemType={item.type}
                    slug={item.slug}
                    initialSaved
                    onSavedChange={(saved) =>
                      handleSavedChange(item.type, item.slug, saved)
                    }
                  />
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="iso-surface space-y-4 rounded-3xl p-10 text-center sm:p-14">
          <Search className="mx-auto h-9 w-9 text-slate-600" />

          <h2 className="text-lg font-bold text-white">
            {items.length === 0
              ? "هنوز چیزی ذخیره نکرده‌اید"
              : "موردی پیدا نشد"}
          </h2>

          <p className="text-sm leading-7 text-slate-400">
            {items.length === 0
              ? "با استفاده از دکمه ذخیره، محتوای موردعلاقه خود را اینجا نگه دارید."
              : "عبارت جست‌وجو یا دسته‌بندی انتخاب‌شده را تغییر دهید."}
          </p>

          {items.length === 0 ? (
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300"
            >
              مشاهده مقالات
              <ArrowLeft className="h-4 w-4" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="text-sm text-sky-400 hover:text-sky-300"
            >
              نمایش همه علاقه‌مندی‌ها
            </button>
          )}
        </div>
      )}
    </section>
  );
}
