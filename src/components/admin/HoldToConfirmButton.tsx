"use client";

import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Trash2 } from "lucide-react";

type ActionResult = { error: string | null };

export default function HoldToConfirmButton({
  label,
  onConfirm,
  onError,
}: {
  label: string;
  onConfirm: () => Promise<ActionResult>;
  onError: (message: string) => void;
}) {
  const [holding, setHolding] = useState(false);
  const [isPending, startTransition] = useTransition();
  const timerRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  function clearHold() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setHolding(false);
  }

  function confirm() {
    clearHold();
    startTransition(async () => {
      const result = await onConfirm();
      if (result.error) onError(result.error);
    });
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || isPending) return;
    event.preventDefault();
    event.stopPropagation();
    setHolding(true);
    timerRef.current = window.setTimeout(confirm, 900);
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (event.detail === 0 && window.confirm(`حذف «${label}»؟`)) {
      confirm();
    }
  }

  return (
    <motion.button
      type="button"
      aria-label={`حذف ${label}. برای تأیید نگه دارید`}
      aria-busy={holding || isPending}
      disabled={isPending}
      title="برای حذف، ۰٫۹ ثانیه نگه دارید"
      onPointerDown={handlePointerDown}
      onPointerUp={clearHold}
      onPointerCancel={clearHold}
      onPointerLeave={clearHold}
      onContextMenu={(event) => event.preventDefault()}
      onClick={handleClick}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      className="relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-lg border border-red-400/15 text-red-400 transition-colors hover:bg-red-500/10 disabled:opacity-50"
    >
      <Trash2 className="relative z-10 h-4 w-4" />
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 origin-right bg-red-500/25"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: holding ? 1 : 0 }}
        transition={
          holding
            ? { duration: 0.9, ease: "linear" }
            : { duration: reduceMotion ? 0 : 0.12 }
        }
      />
      <span className="sr-only" role="status" aria-live="polite">
        {isPending ? "در حال حذف..." : holding ? "برای حذف نگه دارید" : ""}
      </span>
    </motion.button>
  );
}
