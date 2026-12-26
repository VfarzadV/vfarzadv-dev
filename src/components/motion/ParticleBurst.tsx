"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const particles = [
  { x: -18, y: -16, color: "bg-sky-300" },
  { x: 0, y: -22, color: "bg-indigo-300" },
  { x: 18, y: -15, color: "bg-emerald-300" },
  { x: -22, y: 2, color: "bg-cyan-300" },
  { x: 22, y: 4, color: "bg-violet-300" },
  { x: -12, y: 19, color: "bg-sky-400" },
  { x: 12, y: 20, color: "bg-emerald-400" },
];

export default function ParticleBurst({ trigger }: { trigger: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      <AnimatePresence>
        {trigger > 0 && (
          <motion.span
            key={trigger}
            className="absolute inset-0"
            initial="start"
            animate="burst"
            exit={{ opacity: 0 }}
          >
            {particles.map((particle, index) => (
              <motion.i
                key={index}
                className={`absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full ${particle.color}`}
                variants={{
                  start: { x: 0, y: 0, opacity: 0, scale: 0.3 },
                  burst: {
                    x: reduceMotion ? 0 : particle.x,
                    y: reduceMotion ? 0 : particle.y,
                    opacity: 0,
                    scale: reduceMotion ? 0 : 1,
                  },
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.48,
                  delay: reduceMotion ? 0 : index * 0.018,
                  ease: "easeOut",
                }}
              />
            ))}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
