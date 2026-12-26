"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function LoadingSkeleton({
  variant = "public",
}: {
  variant?: "public" | "admin";
}) {
  const reduceMotion = useReducedMotion();
  const isAdmin = variant === "admin";

  return (
    <div
      role="status"
      aria-label="در حال بارگذاری محتوا"
      aria-busy="true"
      className={`mx-auto w-full space-y-8 px-4 py-10 sm:px-6 ${
        isAdmin ? "max-w-295" : "max-w-6xl"
      }`}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}
        className="space-y-8"
      >
        <div className="skeleton-panel rounded-[28px] p-7 sm:p-10">
          <div className="skeleton-shimmer h-3 w-28 rounded-full" />
          <div className="skeleton-shimmer mt-5 h-9 max-w-xl rounded-xl" />
          <div className="skeleton-shimmer mt-4 h-4 max-w-2xl rounded-lg" />
          <div className="skeleton-shimmer mt-2 h-4 max-w-xl rounded-lg" />
        </div>
        <div className={`grid gap-4 ${isAdmin ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {Array.from({ length: isAdmin ? 5 : 6 }, (_, index) => (
            <motion.div
              key={index}
              className="skeleton-panel rounded-2xl p-5"
              animate={reduceMotion ? undefined : { opacity: [0.55, 1, 0.55] }}
              transition={{
                duration: 1.6,
                delay: reduceMotion ? 0 : index * 0.08,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="skeleton-shimmer h-3 w-20 rounded-full" />
              <div className="skeleton-shimmer mt-4 h-5 w-3/4 rounded-lg" />
              <div className="skeleton-shimmer mt-3 h-3 w-full rounded-full" />
              <div className="skeleton-shimmer mt-2 h-3 w-2/3 rounded-full" />
            </motion.div>
          ))}
        </div>
      </motion.div>
      <span className="sr-only">لطفاً منتظر بمانید…</span>
    </div>
  );
}
