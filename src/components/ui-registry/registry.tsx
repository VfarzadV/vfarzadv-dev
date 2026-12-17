"use client";

import type { ComponentType } from "react";
import { Sparkles, ArrowUpRight } from "lucide-react";

function GlassCardPreview() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-700/70 p-6 shadow-xl shadow-sky-400/5">
      <div className="flex items-center justify-between mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 bg-sky-400/10 px-2.5 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Glass Surface</span>
        </span>
        <ArrowUpRight className="w-4 h-4 text-slate-400" />
      </div>
      <h3 className="text-base font-bold text-white">VfarzadV UI Surface</h3>
      <p className="text-xs text-slate-400 mt-1.5 leading-6">
        کارت شیشه‌ای با حاشیه ظریف و عمق بصری هماهنگ با تم تیره.
      </p>
    </div>
  );
}

function GlowButtonPreview() {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 text-slate-950 font-semibold px-5 py-2.5 text-sm shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-opacity"
    >
      <span>Explore Component</span>
    </button>
  );
}

function FallbackPreview() {
  return (
    <div className="rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 text-xs text-slate-400">
      پیش‌نمایش این کلید در Registry ثبت نشده است.
    </div>
  );
}

const COMPONENT_REGISTRY: Record<string, ComponentType> = {
  "glass-card": GlassCardPreview,
  "glow-button": GlowButtonPreview,
};

export const REGISTERED_PREVIEW_KEYS = Object.keys(COMPONENT_REGISTRY);

export function SafeComponentPreview({ previewKey }: { previewKey: string }) {
  const TargetComponent = COMPONENT_REGISTRY[previewKey] ?? FallbackPreview;
  return <TargetComponent />;
}