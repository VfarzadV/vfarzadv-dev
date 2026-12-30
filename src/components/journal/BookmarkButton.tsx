"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bookmark, BookmarkCheck, LoaderCircle } from "lucide-react";
import ParticleBurst from "@/components/motion/ParticleBurst";
import { toggleFavorite } from "@/actions/favorites";

interface BookmarkButtonProps {
  slug: string;
  title: string;
  initialSaved: boolean;
}

export default function BookmarkButton({
  slug,
  initialSaved,
}: BookmarkButtonProps) {
  const [saved, setSaved] = useState(initialSaved);
  const [burst, setBurst] = useState(0);
  const [writeError, setWriteError] = useState("");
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

    setWriteError("");

    startTransition(async () => {
      try {
        const result = await toggleFavorite({
          itemType: "article",
          itemSlug: slug,
        });

        if (result.error) {
          setWriteError(result.error);
          return;
        }

        setSaved(result.saved);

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
        setWriteError("ذخیرهٔ نشانک ممکن نشد. لطفاً دوباره تلاش کنید.");
      }
    });
  }

  return (
    <span className="relative inline-flex flex-col items-start gap-1">
      <motion.button
        type="button"
        aria-pressed={saved}
        aria-label={saved ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
        disabled={isPending}
        onClick={handleToggle}
        whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        className={`relative inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait ${
          saved
            ? "bg-sky-400/15 border-sky-400 text-sky-300"
            : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"
        }`}
      >
        {isPending ? (
          <>
            <LoaderCircle className="w-4 h-4 animate-spin" />
            <span>در حال ذخیره...</span>
          </>
        ) : saved ? (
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

      {writeError && (
        <span role="status" className="text-[11px] text-red-400">
          {writeError}
        </span>
      )}
    </span>
  );
}
