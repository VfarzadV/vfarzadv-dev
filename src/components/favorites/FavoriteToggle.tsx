"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bookmark, BookmarkCheck, LoaderCircle } from "lucide-react";
import { toggleFavorite } from "@/actions/favorites";
import ParticleBurst from "@/components/motion/ParticleBurst";

type FavoriteType = "article" | "project" | "component" | "tool";

interface FavoriteToggleProps {
  itemType: FavoriteType;
  slug: string;
  initialSaved: boolean;
  compact?: boolean;
  onSavedChange?: (saved: boolean) => void;
}

export default function FavoriteToggle({
  itemType,
  slug,
  initialSaved,
  compact = false,
  onSavedChange,
}: FavoriteToggleProps) {
  const [saved, setSaved] = useState(initialSaved);
  const [error, setError] = useState("");
  const [burst, setBurst] = useState(0);
  const [isPending, startTransition] = useTransition();

  const resetTimer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(
    () => () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    },
    [],
  );

  function handleToggle() {
    if (isPending) return;

    setError("");

    startTransition(async () => {
      try {
        const result = await toggleFavorite({
          itemType,
          itemSlug: slug,
        });

        if (result.error) {
          setError(result.error);
          return;
        }

        setSaved(result.saved);
        onSavedChange?.(result.saved);

        if (result.saved) {
          setBurst((current) => current + 1);

          if (resetTimer.current !== null) {
            window.clearTimeout(resetTimer.current);
          }

          resetTimer.current = window.setTimeout(() => {
            setBurst(0);
            resetTimer.current = null;
          }, 550);
        }
      } catch {
        setError("عملیات ذخیره‌سازی انجام نشد. دوباره تلاش کنید.");
      }
    });
  }

  return (
    <span className="relative inline-flex flex-col items-start gap-1">
      <motion.button
        type="button"
        aria-label={saved ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
        aria-pressed={saved}
        disabled={isPending}
        onClick={handleToggle}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        className={`relative inline-flex items-center justify-center gap-2 rounded-xl border font-medium transition-colors cursor-pointer disabled:cursor-wait disabled:opacity-60 ${
          compact ? "p-2" : "px-3.5 py-2 text-xs"
        } ${
          saved
            ? "border-sky-400/40 bg-sky-400/10 text-sky-300"
            : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-600 hover:text-white"
        }`}
      >
        {isPending ? (
          <LoaderCircle className="h-4 w-4 animate-spin" />
        ) : saved ? (
          <BookmarkCheck className="h-4 w-4 text-sky-400" />
        ) : (
          <Bookmark className="h-4 w-4" />
        )}

        {!compact && (
          <span>
            {isPending
              ? "در حال ذخیره..."
              : saved
                ? "ذخیره‌شده"
                : "افزودن به علاقه‌مندی‌ها"}
          </span>
        )}

        <ParticleBurst trigger={burst} />
      </motion.button>

      {error && (
        <span role="status" className="max-w-48 text-[11px] text-red-400">
          {error}
        </span>
      )}
    </span>
  );
}
