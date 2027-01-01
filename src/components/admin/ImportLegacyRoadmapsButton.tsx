"use client";

import { useState, useTransition } from "react";
import { Download } from "lucide-react";
import { importLegacyRoadmaps } from "@/actions/roadmaps";

export default function ImportLegacyRoadmapsButton() {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  function runImport() {
    startTransition(async () => {
      const result = await importLegacyRoadmaps();
      setMessage(result.error ?? `${result.imported ?? 0} نقشه راه قدیمی بررسی و منتقل شد.`);
    });
  }

  return <div className="flex flex-wrap items-center gap-3"><button type="button" disabled={pending} onClick={runImport} className="inline-flex h-11 items-center gap-2 rounded-xl border border-indigo-400/20 bg-indigo-400/10 px-4 text-sm font-semibold text-indigo-300 hover:bg-indigo-400/15 disabled:opacity-50"><Download className="h-4 w-4" />{pending ? "در حال انتقال..." : "انتقال مسیرهای قبلی"}</button>{message && <span className="text-xs text-slate-400">{message}</span>}</div>;
}
