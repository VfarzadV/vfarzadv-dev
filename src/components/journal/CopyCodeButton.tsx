"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 px-2.5 py-1.5 text-xs text-slate-200 transition-colors cursor-pointer"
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
    </button>
  );
}
