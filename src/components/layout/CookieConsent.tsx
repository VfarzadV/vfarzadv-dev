"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";

const STORAGE_KEY = "vfarzadv-cookie-consent";
const CHANGE_EVENT = "vfarzadv-cookie-consent";

interface ConsentRecord {
  necessary: true;
  analytics: boolean;
  updatedAt: string;
}

function subscribeToConsent(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readConsent() {
  return window.localStorage.getItem(STORAGE_KEY);
}

function parseConsent(value: string | null): ConsentRecord | null {
  if (!value || value === "pending") return null;

  try {
    const parsed: unknown = JSON.parse(value);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "necessary" in parsed &&
      parsed.necessary === true &&
      "analytics" in parsed &&
      typeof parsed.analytics === "boolean" &&
      "updatedAt" in parsed &&
      typeof parsed.updatedAt === "string"
    ) {
      return parsed as ConsentRecord;
    }
  } catch {
    return null;
  }

  return null;
}

export default function CookieConsent() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [forceOpen, setForceOpen] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);
  const reduceMotion = useReducedMotion();
  const consentValue = useSyncExternalStore(
    subscribeToConsent,
    readConsent,
    () => "pending",
  );
  const consent = useMemo(() => parseConsent(consentValue), [consentValue]);
  const visible = forceOpen || (consentValue !== "pending" && !consent);

  useEffect(() => {
    function openSettings() {
      setDraftAnalytics(consent?.analytics ?? false);
      setSettingsOpen(true);
      setForceOpen(true);
    }

    window.addEventListener("vfarzadv-open-cookie-settings", openSettings);
    return () =>
      window.removeEventListener("vfarzadv-open-cookie-settings", openSettings);
  }, [consent]);

  function save(analytics: boolean) {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        necessary: true,
        analytics,
        updatedAt: new Date().toISOString(),
      }),
    );
    window.dispatchEvent(new Event(CHANGE_EVENT));
    setSettingsOpen(false);
    setForceOpen(false);
  }

  function toggleSettings() {
    if (!settingsOpen) setDraftAnalytics(consent?.analytics ?? false);
    setForceOpen(true);
    setSettingsOpen((open) => !open);
  }

  return (
    <AnimatePresence>
    {visible && <motion.div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-2xl rounded-2xl border border-white/[0.10] bg-[#101827]/95 p-4 shadow-[0_20px_60px_rgba(0,0,0,.45)] backdrop-blur-xl sm:bottom-5 sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-sky-400/20 bg-sky-400/[0.08] text-sky-300">
          <Cookie className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id="cookie-consent-title" className="text-sm font-bold text-white">
                رضایت و تنظیمات کوکی
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-400">
                فقط کوکی‌های ضروری برای ورود و حفظ امنیت فعال هستند. آنالیتیکس اختیاری
                فقط پس از رضایت شما استفاده می‌شود.
              </p>
            </div>
            <button
              type="button"
              aria-label="بستن بنر کوکی‌ها"
              onClick={() => save(false)}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-500 transition hover:bg-white/[0.05] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <AnimatePresence initial={false}>
          {settingsOpen && (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
              className="mt-4 space-y-2 overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-200">کوکی‌های ضروری</p>
                  <p className="mt-1 text-[11px] text-slate-500">برای احراز هویت و امنیت فعال‌اند.</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  همیشه فعال
                </span>
              </div>
              <label className="flex items-center justify-between gap-4 border-t border-white/[0.06] pt-3">
                <span>
                  <span className="block text-xs font-medium text-slate-200">آنالیتیکس اختیاری</span>
                  <span className="mt-1 block text-[11px] text-slate-500">بهبود تجربه و آمار کلی استفاده.</span>
                </span>
                <input
                  type="checkbox"
                  checked={draftAnalytics}
                  onChange={(event) => setDraftAnalytics(event.target.checked)}
                  className="h-4 w-4 accent-sky-400"
                />
              </label>
            </motion.div>
          )}
          </AnimatePresence>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {settingsOpen ? (
              <button
                type="button"
                onClick={() => save(draftAnalytics)}
                className="h-9 rounded-xl bg-sky-400 px-4 text-xs font-bold text-slate-950 transition hover:bg-sky-300"
              >
                ذخیره تنظیمات
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => save(true)}
                  className="h-9 rounded-xl bg-sky-400 px-4 text-xs font-bold text-slate-950 transition hover:bg-sky-300"
                >
                  پذیرش همه
                </button>
                <button
                  type="button"
                  onClick={() => save(false)}
                  className="h-9 rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 text-xs text-slate-200 transition hover:border-slate-500"
                >
                  فقط ضروری‌ها
                </button>
              </>
            )}
            <button
              type="button"
              onClick={toggleSettings}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs text-slate-400 transition hover:bg-white/[0.04] hover:text-white"
            >
              <Settings2 className="h-3.5 w-3.5" />
              تنظیمات
            </button>
            <Link href="/cookies" className="mr-auto text-[11px] text-sky-400 hover:text-sky-300">
              سیاست کوکی‌ها
            </Link>
          </div>
        </div>
      </div>
      </motion.div>}
      </AnimatePresence>
  );
}
