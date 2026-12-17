"use client";

import { useState } from "react";
import { Copy, Check, Eye, Code2 } from "lucide-react";
import { SafeComponentPreview } from "@/components/ui-registry/registry";

export default function ComponentShowcase({
  previewKey,
  code,
  version,
}: {
  previewKey: string;
  code: string;
  version: string;
}) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"both" | "preview" | "code">(
    "both",
  );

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
            className={`px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === "both"
                ? "bg-slate-800 text-sky-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ترکیبی
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === "preview"
                ? "bg-slate-800 text-sky-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>پیش‌نمایش</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("code")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
              activeTab === "code"
                ? "bg-slate-800 text-sky-400"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>کد</span>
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
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-3.5 py-2 text-xs hover:opacity-95 transition-opacity cursor-pointer"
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

      {(activeTab === "both" || activeTab === "preview") && (
        <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/30 border border-slate-800 p-8 min-h-[240px] flex items-center justify-center">
          <SafeComponentPreview previewKey={previewKey} />
        </div>
      )}

      {(activeTab === "both" || activeTab === "code") && (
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
      )}
    </div>
  );
}
