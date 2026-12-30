"use client";

import { useEffect, useState, useTransition } from "react";
import {
  BookOpen,
  Bookmark,
  BookmarkCheck,
  CircleDot,
  CircleHelp,
  Layers3,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Wrench,
} from "lucide-react";

import {
  toggleFavoriteSection,
  type FavoriteSectionId,
} from "@/actions/favorite-sections";

const sections: {
  id: FavoriteSectionId;
  label: string;
  icon: typeof Sparkles;
}[] = [
  {
    id: "section-overview",
    label: "معرفی پلتفرم",
    icon: Sparkles,
  },
  {
    id: "section-journal",
    label: "ژورنال فنی",
    icon: BookOpen,
  },
  {
    id: "section-tools",
    label: "ابزارهای توسعه",
    icon: Wrench,
  },
  {
    id: "section-components",
    label: "کامپوننت‌های UI",
    icon: Layers3,
  },
  {
    id: "section-changelog",
    label: "آخرین تغییرات",
    icon: CircleDot,
  },
];

type SectionNavigationProps = {
  initialFavoriteIds: FavoriteSectionId[];
};

export default function SectionNavigation({
  initialFavoriteIds,
}: SectionNavigationProps) {
  const [activeSection, setActiveSection] = useState<FavoriteSectionId>(
    sections[0].id,
  );

  const [expanded, setExpanded] = useState(false);

  const [favoriteIds, setFavoriteIds] =
    useState<FavoriteSectionId[]>(initialFavoriteIds);

  const [feedback, setFeedback] = useState("");

  const [showShortcutHelp, setShowShortcutHelp] = useState(false);

  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]) {
          setActiveSection(visibleEntries[0].target.id as FavoriteSectionId);
        }
      },
      {
        root: null,
        rootMargin: "-18% 0px -66% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    elements.forEach((element) => observer.observe(element));

    const handlePageEnd = () => {
      const atPageEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      if (atPageEnd) {
        setActiveSection(sections[sections.length - 1].id);
      }
    };

    window.addEventListener("scroll", handlePageEnd, { passive: true });

    return () => {
      observer.disconnect();

      window.removeEventListener("scroll", handlePageEnd);
    };
  }, []);

  useEffect(() => {
    function handleKeyboardShortcuts(event: KeyboardEvent) {
      const target = event.target;
      const isEditable =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest(
            "input, textarea, select, [contenteditable='true'], [role='textbox']",
          ));

      if (isEditable) return;

      if (event.key === "Escape" && showShortcutHelp) {
        event.preventDefault();
        setShowShortcutHelp(false);
        return;
      }

      if (
        event.key === "?" &&
        !event.altKey &&
        !event.ctrlKey &&
        !event.metaKey
      ) {
        event.preventDefault();
        setShowShortcutHelp((current) => !current);
        return;
      }

      if (
        event.altKey &&
        !event.ctrlKey &&
        !event.metaKey &&
        /^[0-4]$/.test(event.key)
      ) {
        event.preventDefault();
        const sectionIndex = Number(event.key);
        const section =
          sectionIndex === 0 ? sections[0] : sections[sectionIndex];
        const targetSection = document.getElementById(section.id);

        if (!targetSection) return;

        setActiveSection(section.id);
        targetSection.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "auto"
            : "smooth",
          block: "start",
        });
      }
    }

    window.addEventListener("keydown", handleKeyboardShortcuts);

    return () => {
      window.removeEventListener("keydown", handleKeyboardShortcuts);
    };
  }, [showShortcutHelp]);

  function navigateToSection(id: FavoriteSectionId) {
    const target = document.getElementById(id);

    if (!target) return;

    setActiveSection(id);

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  }

  function handleFavoriteToggle(id: FavoriteSectionId) {
    setFeedback("");

    startTransition(async () => {
      const result = await toggleFavoriteSection(id);

      if (result.error) {
        setFeedback(result.error);
        return;
      }

      setFavoriteIds((current) =>
        result.saved
          ? current.includes(id)
            ? current
            : [...current, id]
          : current.filter((favoriteId) => favoriteId !== id),
      );
    });
  }

  const favoriteSections = sections.filter((section) =>
    favoriteIds.includes(section.id),
  );

  return (
    <>
      <aside
        aria-label="ناوبری و سکشن‌های موردعلاقه صفحه"
        className={`section-navigation fixed left-3 top-1/2 ${
          showShortcutHelp ? "z-[70]" : "z-40"
        } -translate-y-1/2 sm:left-4 ${expanded ? "w-56" : "w-12"}`}
        dir="rtl"
      >
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220]/90 p-1.5 shadow-[0_18px_55px_rgba(2,6,23,0.48)] backdrop-blur-2xl ring-1 ring-white/[0.035]">
          <div className="flex items-center justify-between gap-1 px-0.5 pb-1.5">
            {expanded && (
              <span className="truncate px-2 text-[10px] font-semibold tracking-wide text-slate-400">
                پیمایش صفحه
              </span>
            )}

            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-label={expanded ? "جمع کردن ناوبری" : "باز کردن ناوبری"}
              aria-expanded={expanded}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-slate-400 transition hover:bg-white/[0.07] hover:text-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400"
            >
              {expanded ? (
                <PanelLeftClose className="h-4 w-4" />
              ) : (
                <PanelLeftOpen className="h-4 w-4" />
              )}
            </button>
          </div>

          <nav aria-label="بخش‌های صفحه" className="flex flex-col gap-1">
            {sections.map((section) => {
              const Icon = section.icon;
              const active = activeSection === section.id;
              const favorite = favoriteIds.includes(section.id);

              return (
                <div key={section.id} className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => navigateToSection(section.id)}
                    aria-label={section.label}
                    aria-current={active ? "location" : undefined}
                    title={!expanded ? section.label : undefined}
                    className={`group relative flex min-h-10 min-w-0 flex-1 items-center gap-3 rounded-xl text-right text-xs transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-400 ${
                      expanded ? "px-3" : "w-9 flex-none justify-center px-0"
                    } ${
                      active
                        ? "bg-sky-400/[0.13] text-sky-200 shadow-[inset_0_0_0_1px_rgba(56,189,248,0.16)]"
                        : "text-slate-400 hover:bg-white/[0.06] hover:text-slate-100"
                    }`}
                  >
                    <span
                      className={`absolute right-0 top-2 h-6 w-0.5 rounded-full transition-opacity ${
                        active
                          ? "bg-sky-300 opacity-100"
                          : "bg-transparent opacity-0"
                      }`}
                    />

                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        active
                          ? "text-sky-300"
                          : "text-slate-500 group-hover:text-slate-200"
                      }`}
                    />

                    {expanded && (
                      <span className="min-w-0 flex-1 truncate">
                        {section.label}
                      </span>
                    )}
                  </button>

                  {expanded && (
                    <button
                      type="button"
                      onClick={() => handleFavoriteToggle(section.id)}
                      disabled={isPending}
                      aria-label={
                        favorite
                          ? `حذف ${section.label} از سکشن‌های موردعلاقه`
                          : `افزودن ${section.label} به سکشن‌های موردعلاقه`
                      }
                      aria-pressed={favorite}
                      title={
                        favorite
                          ? "حذف از سکشن‌های موردعلاقه"
                          : "افزودن به سکشن‌های موردعلاقه"
                      }
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400 disabled:cursor-wait disabled:opacity-50 ${
                        favorite
                          ? "text-amber-300 hover:bg-amber-300/10"
                          : "text-slate-600 hover:bg-white/[0.06] hover:text-slate-300"
                      }`}
                    >
                      {favorite ? (
                        <BookmarkCheck className="h-4 w-4" />
                      ) : (
                        <Bookmark className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </nav>

          {expanded && (
            <div className="mt-2 border-t border-white/[0.07] pt-2">
              <div className="mb-2 flex items-center gap-2 px-2 text-[10px] font-semibold text-slate-400">
                <BookmarkCheck className="h-3.5 w-3.5 text-amber-300" />
                سکشن‌های موردعلاقه
                <span className="mr-auto rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] text-slate-400">
                  {favoriteSections.length}
                </span>
              </div>

              {favoriteSections.length ? (
                <div className="flex flex-col gap-1">
                  {favoriteSections.map((section) => {
                    const Icon = section.icon;

                    return (
                      <button
                        key={section.id}
                        type="button"
                        onClick={() => navigateToSection(section.id)}
                        className="flex min-h-8 items-center gap-2 rounded-lg px-2 text-right text-[11px] text-slate-300 transition hover:bg-white/[0.06] hover:text-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-amber-300" />

                        <span className="truncate">{section.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="px-2 py-1 text-[10px] leading-5 text-slate-500">
                  هنوز سکشنی ذخیره نکرده‌اید.
                </p>
              )}

              {feedback && (
                <p
                  role="status"
                  className="mt-2 rounded-lg bg-rose-400/10 px-2 py-1.5 text-[10px] leading-5 text-rose-300"
                >
                  {feedback}
                </p>
              )}
            </div>
          )}

          {!expanded && feedback && (
            <p
              role="status"
              className="mt-1 max-w-40 rounded-lg bg-rose-400/10 p-2 text-[10px] leading-5 text-rose-300"
            >
              {feedback}
            </p>
          )}

          <div className="mt-1.5 border-t border-white/[0.07] pt-1.5">
            <div className="flex h-8 items-center justify-center gap-1">
              <button
                type="button"
                onClick={() => setShowShortcutHelp(true)}
                aria-label="نمایش راهنمای میان‌برهای کیبورد"
                title="میان‌برهای کیبورد (?)"
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-white/[0.06] hover:text-sky-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <CircleHelp className="h-4 w-4" />
              </button>
              {expanded && (
                <span className="text-[9px] text-slate-600">
                  SECTION NAV · FAVORITES
                </span>
              )}
            </div>
          </div>
        </div>
      </aside>
      {showShortcutHelp && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setShowShortcutHelp(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="section-shortcuts-title"
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-slate-900 p-5 text-right shadow-2xl"
            dir="rtl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CircleHelp className="h-5 w-5 text-sky-300" />
                <h2
                  id="section-shortcuts-title"
                  className="text-sm font-bold text-white"
                >
                  میان‌برهای کیبورد
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowShortcutHelp(false)}
                aria-label="بستن راهنما"
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-400 transition hover:bg-white/[0.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="space-y-2">
              {[
                ["Alt + 0", "معرفی پلتفرم"],
                ["Alt + 1", "ژورنال فنی"],
                ["Alt + 2", "ابزارهای توسعه"],
                ["Alt + 3", "کامپوننت‌های UI"],
                ["Alt + 4", "آخرین تغییرات"],
                ["?", "نمایش یا بستن این راهنما"],
                ["Escape", "بستن راهنما"],
              ].map(([shortcut, label]) => (
                <div
                  key={shortcut}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-2.5"
                >
                  <span className="text-xs text-slate-300">{label}</span>
                  <kbd className="shrink-0 rounded-md border border-white/10 bg-slate-950 px-2 py-1 font-mono text-[10px] text-sky-300">
                    {shortcut}
                  </kbd>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[10px] leading-5 text-slate-500">
              میان‌برهای پیمایش هنگام تایپ در فیلدهای ورودی غیرفعال هستند.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
