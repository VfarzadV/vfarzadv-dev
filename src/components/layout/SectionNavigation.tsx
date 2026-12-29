"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  CircleDot,
  Layers3,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Wrench,
} from "lucide-react";

const sections = [
  { id: "section-overview", label: "معرفی پلتفرم", icon: Sparkles },
  { id: "section-journal", label: "ژورنال فنی", icon: BookOpen },
  { id: "section-tools", label: "ابزارهای توسعه", icon: Wrench },
  { id: "section-components", label: "کامپوننت‌های UI", icon: Layers3 },
  { id: "section-changelog", label: "آخرین تغییرات", icon: CircleDot },
];

export default function SectionNavigation() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [expanded, setExpanded] = useState(false);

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
          setActiveSection(visibleEntries[0].target.id);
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

  function navigateToSection(id: string) {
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

  return (
    <aside
      aria-label="ناوبری بخش‌های صفحه"
      className={`section-navigation fixed left-3 top-1/2 z-40 -translate-y-1/2 sm:left-4 ${
        expanded ? "w-48" : "w-12"
      }`}
      dir="rtl"
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220]/85 p-1.5 shadow-[0_18px_55px_rgba(2,6,23,0.48)] backdrop-blur-2xl ring-1 ring-white/[0.035]">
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

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => navigateToSection(section.id)}
                aria-label={section.label}
                aria-current={active ? "location" : undefined}
                title={!expanded ? section.label : undefined}
                className={`group relative flex min-h-10 items-center gap-3 rounded-xl text-right text-xs transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-sky-400 ${
                  expanded ? "w-full px-3" : "w-9 justify-center px-0"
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

                {expanded && active && (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.7)]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-1.5 border-t border-white/[0.07] pt-1.5">
          <div className="flex h-6 items-center justify-center text-[9px] text-slate-600">
            {expanded ? (
              "SECTION NAV"
            ) : (
              <span className="h-1 w-1 rounded-full bg-sky-400/70" />
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
