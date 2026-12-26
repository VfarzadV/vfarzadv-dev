"use client";

import { useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "vfarzadv-theme";
const CHANGE_EVENT = "vfarzadv-theme-change";
type Theme = "dark" | "light";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function subscribe(onChange: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key !== STORAGE_KEY) return;
    const nextTheme = event.newValue === "light" ? "light" : "dark";
    applyTheme(nextTheme);
    onChange();
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

export default function ThemeToggle() {
  const [storageError, setStorageError] = useState(false);
  const reduceMotion = useReducedMotion();
  const theme = useSyncExternalStore(
    subscribe,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    window.dispatchEvent(new Event(CHANGE_EVENT));

    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  return (
    <>
      <motion.button
        type="button"
        aria-label={theme === "dark" ? "فعال‌کردن تم روشن" : "فعال‌کردن تم تاریک"}
        aria-pressed={theme === "light"}
        onClick={toggleTheme}
        whileTap={reduceMotion ? undefined : { scale: 0.88, rotate: 12 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-sky-400/35 hover:text-sky-300"
      >
        <motion.span
          key={theme}
          initial={reduceMotion ? false : { opacity: 0, rotate: -35, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 360, damping: 22 }}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </motion.span>
      </motion.button>
      <span className="sr-only" role="status" aria-live="polite">
        {storageError ? "تم تغییر کرد اما در این مرورگر ذخیره نشد." : ""}
      </span>
    </>
  );
}
