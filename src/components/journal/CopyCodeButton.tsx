"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import ParticleBurst from "@/components/motion/ParticleBurst";

export default function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [burst, setBurst] = useState(0);
  const resetTimer = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(
    () => () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setError("");
      setBurst((current) => current + 1);
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => {
        setCopied(false);
        setBurst(0);
      }, 2000);
    } catch {
      setError("کپی انجام نشد؛ اجازهٔ دسترسی به کلیپ‌بورد را بررسی کنید.");
    }
  }

  return (
    <span className="relative inline-flex flex-col items-end gap-1">
      <motion.button
        type="button"
        onClick={handleCopy}
        whileTap={reduceMotion ? undefined : { scale: 0.95 }}
        className="relative inline-flex items-center gap-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200 transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span>کپی شد</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-sky-400" />
            <span>کپی کد</span>
          </>
        )}
        <ParticleBurst trigger={burst} />
      </motion.button>
      {error && (
        <span role="alert" className="text-[10px] text-red-400">
          {error}
        </span>
      )}
    </span>
  );
}
