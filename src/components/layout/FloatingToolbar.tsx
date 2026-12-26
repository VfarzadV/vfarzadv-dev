"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import ThemeToggle from "@/components/layout/ThemeToggle";

export default function FloatingToolbar() {
  const reduceMotion = useReducedMotion();

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <motion.aside
      aria-label="ابزارهای سریع صفحه"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.24 }}
      className="floating-toolbar fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0d1322]/90 p-2 shadow-2xl backdrop-blur-xl"
    >
      <ThemeToggle />
      <motion.button
        type="button"
        aria-label="رفتن به ابتدای صفحه"
        onClick={scrollToTop}
        whileHover={reduceMotion ? undefined : { y: -2 }}
        whileTap={reduceMotion ? undefined : { scale: 0.9 }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
        className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-sky-400/35 hover:text-sky-300"
      >
        <ArrowUp className="h-4 w-4" />
      </motion.button>
    </motion.aside>
  );
}
