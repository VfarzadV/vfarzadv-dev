"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  duration?: number;
}

export default function AnimatedCounter({
  value,
  duration = 1.6,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);

  const formattedCount = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString("fa-IR"),
  );

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      count.set(value);
      return;
    }

    const controls = animate(count, value, {
      duration,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [isInView, reduceMotion, count, value, duration]);

  return (
    <span
      ref={ref}
      dir="ltr"
      className="inline-flex font-mono tabular-nums"
      aria-label={value.toLocaleString("fa-IR")}
    >
      <motion.span aria-hidden="true">{formattedCount}</motion.span>
    </span>
  );
}
