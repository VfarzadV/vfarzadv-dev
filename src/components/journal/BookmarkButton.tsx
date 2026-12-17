"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";

interface BookmarkItem {
  slug: string;
  title: string;
}

const STORAGE_KEY = "vfarzadv_bookmarks";

export default function BookmarkButton({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const list: BookmarkItem[] = raw ? JSON.parse(raw) : [];
        setSaved(list.some((item) => item.slug === slug));
      } catch {
        setSaved(false);
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [slug]);

  function handleToggle() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const list: BookmarkItem[] = raw ? JSON.parse(raw) : [];
      const exists = list.some((item) => item.slug === slug);
      const next = exists
        ? list.filter((item) => item.slug !== slug)
        : [{ slug, title }, ...list];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSaved(!exists);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
        saved
          ? "bg-sky-400/15 border-sky-400 text-sky-300"
          : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
      }`}
    >
      {saved ? (
        <>
          <BookmarkCheck className="w-4 h-4 text-sky-400" />
          <span>ذخیره‌شده</span>
        </>
      ) : (
        <>
          <Bookmark className="w-4 h-4 text-slate-400" />
          <span>ذخیره مقاله</span>
        </>
      )}
    </button>
  );
}
