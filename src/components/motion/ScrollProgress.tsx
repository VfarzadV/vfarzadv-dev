"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-right bg-linear-to-l from-sky-300 via-sky-400 to-indigo-400"
      style={{
        scaleX: reduceMotion ? scrollYProgress : smoothProgress,
        transformOrigin: "right",
      }}
    />
  );
}
