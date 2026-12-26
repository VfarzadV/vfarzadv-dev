"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function FormProgress({ value }: { value: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex items-center gap-3" aria-label={`پیشرفت فرم ${value} درصد`}>
      <div
        role="progressbar"
        aria-label="تکمیل فیلدهای اصلی"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800"
      >
        <motion.div
          className="h-full origin-right rounded-full bg-linear-to-l from-sky-400 to-indigo-400"
          animate={{ scaleX: value / 100 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 220, damping: 26 }
          }
        />
      </div>
      <span className="shrink-0 text-[11px] text-slate-400">
        تکمیل {value}٪
      </span>
    </div>
  );
}
