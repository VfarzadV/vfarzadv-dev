"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Copy, Check, Eye, Code2 } from "lucide-react";
import { SafeComponentPreview } from "@/components/ui-registry/registry";

export default function ComponentShowcase({
  previewKey,
  title,
  description,
  code,
  version,
}: {
  previewKey: string;
  title: string;
  description: string;
  code: string;
  version: string;
}) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"both" | "preview" | "code">(
    "both",
  );
  const reduceMotion = useReducedMotion();

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab("both")}
            className={`relative px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === "both"
                ? "text-sky-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {activeTab === "both" && (
              <motion.span
                layoutId="component-showcase-tab"
                className="absolute inset-0 rounded-lg bg-slate-800"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10">ترکیبی</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === "preview"
                ? "text-sky-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {activeTab === "preview" && (
              <motion.span
                layoutId="component-showcase-tab"
                className="absolute inset-0 rounded-lg bg-slate-800"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <Eye className="relative z-10 w-3.5 h-3.5" />
            <span className="relative z-10">پیش‌نمایش</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("code")}
            className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === "code"
                ? "text-sky-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            {activeTab === "code" && (
              <motion.span
                layoutId="component-showcase-tab"
                className="absolute inset-0 rounded-lg bg-slate-800"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <Code2 className="relative z-10 w-3.5 h-3.5" />
            <span className="relative z-10">کد</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span
            dir="ltr"
            className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400"
          >
            v{version}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-linear-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-3.5 py-2 text-xs hover:opacity-95 transition-opacity cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>کد کپی شد</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>کپی کد</span>
              </>
            )}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
      {(activeTab === "both" || activeTab === "preview") && (
        <motion.div
          key="preview-panel"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.18 }}
        >
        <div className="rounded-2xl bg-linear-to-br from-slate-900 via-slate-950 to-indigo-950/30 border border-slate-800 p-8 min-h-60 flex items-center justify-center">
          <SafeComponentPreview
            previewKey={previewKey}
            title={title}
            description={description}
          />
        </div>
        </motion.div>
      )}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
      {(activeTab === "both" || activeTab === "code") && (
        <motion.div
          key="code-panel"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.18 }}
        >
        <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
          <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <span dir="ltr" className="text-xs font-mono text-sky-400">
              TSX / Tailwind CSS
            </span>
            <span dir="ltr" className="text-[11px] font-mono text-slate-500">
              key: {previewKey}
            </span>
          </div>
          <pre
            dir="ltr"
            className="p-4 text-xs sm:text-sm font-mono text-slate-200 overflow-x-auto leading-6"
          >
            {code}
          </pre>
        </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
