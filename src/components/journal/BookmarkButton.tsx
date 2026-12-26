"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bookmark, BookmarkCheck } from "lucide-react";
import ParticleBurst from "@/components/motion/ParticleBurst";

interface BookmarkItem {
  slug: string;
  title: string;
}

const STORAGE_KEY = "vfarzadv_bookmarks";
const CHANGE_EVENT = "vfarzadv-bookmarks-change";
const STORAGE_ERROR = "__vfarzadv_storage_unavailable__";

function isBookmarkItem(value: unknown): value is BookmarkItem {
  return (
    typeof value === "object" &&
    value !== null &&
    "slug" in value &&
    typeof value.slug === "string" &&
    "title" in value &&
    typeof value.title === "string"
  );
}

function subscribeToBookmarks(onChange: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY) onChange();
  }
  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readBookmarkSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return STORAGE_ERROR;
  }
}

function getServerBookmarkSnapshot() {
  return "[]";
}

function parseBookmarks(raw: string): {
  items: BookmarkItem[];
  error: string;
} {
  if (raw === STORAGE_ERROR) {
    return {
      items: [],
      error: "نشانک‌ها در این مرورگر قابل‌خواندن نیستند.",
    };
  }
  if (raw === "[]") return { items: [], error: "" };

  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every(isBookmarkItem)) {
      return { items: parsed, error: "" };
    }
  } catch {
    return {
      items: [],
      error: "دادهٔ نشانک‌ها نامعتبر است؛ آن‌ها را از تنظیمات مرورگر پاک کنید.",
    };
  }

  return {
    items: [],
    error: "دادهٔ نشانک‌ها نامعتبر است؛ آن‌ها را از تنظیمات مرورگر پاک کنید.",
  };
}

export default function BookmarkButton({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [burst, setBurst] = useState(0);
  const resetTimer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();
  const snapshot = useSyncExternalStore(
    subscribeToBookmarks,
    readBookmarkSnapshot,
    getServerBookmarkSnapshot,
  );
  const bookmarkState = useMemo(() => parseBookmarks(snapshot), [snapshot]);
  const saved = bookmarkState.items.some((item) => item.slug === slug);
  const [writeError, setWriteError] = useState("");

  useEffect(
    () => () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  function handleToggle() {
    try {
      if (snapshot === STORAGE_ERROR || bookmarkState.error) {
        throw new Error("نشانک‌ها قابل‌خواندن نیستند.");
      }
      const list = bookmarkState.items;
      const exists = list.some((item) => item.slug === slug);
      const next = exists
        ? list.filter((item) => item.slug !== slug)
        : [{ slug, title }, ...list];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CHANGE_EVENT));
      setWriteError("");
      if (!exists) {
        setBurst((current) => current + 1);
        if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
        resetTimer.current = window.setTimeout(() => setBurst(0), 550);
      }
    } catch {
      setWriteError("ذخیرهٔ نشانک ممکن نشد. دسترسی حافظهٔ مرورگر را بررسی کنید.");
    }
  }

  return (
    <span className="relative inline-flex flex-col items-start gap-1">
      <motion.button
        type="button"
        aria-pressed={saved}
        onClick={handleToggle}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        className={`relative inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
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
        <ParticleBurst trigger={burst} />
      </motion.button>
      {(bookmarkState.error || writeError) && (
        <span role="status" className="text-[11px] text-red-400">
          {writeError || bookmarkState.error}
        </span>
      )}
    </span>
  );
}
