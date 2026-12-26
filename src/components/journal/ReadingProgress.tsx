"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const reduceMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="fixed top-16 left-0 right-0 z-30 h-0.5 bg-slate-900/80">
      <motion.div
        className="h-full origin-right bg-linear-to-l from-sky-400 to-indigo-500"
        style={{
          scaleX: reduceMotion ? scrollYProgress : smoothProgress,
          transformOrigin: "right",
        }}
      />
    </div>
  );
}
