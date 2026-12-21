"use client";

import type { ComponentType } from "react";

export interface ComponentPreviewProps {
  title?: string;
  description?: string;
}

export const COMPONENT_PREVIEW_OPTIONS = [
  { key: "glass-card", label: "کارت شیشه‌ای" },
  { key: "glow-button", label: "دکمه درخشان" },
  { key: "info-alert", label: "اعلان" },
  { key: "profile-card", label: "کارت پروفایل" },
  { key: "metric-card", label: "کارت آماری" },
  { key: "feature-card", label: "کارت معرفی" },
] as const;

export const REGISTERED_PREVIEW_KEYS = COMPONENT_PREVIEW_OPTIONS.map(
  (option) => option.key,
);

function GlassCardPreview({
  title = "کارت شیشه‌ای",
  description = "یک کارت با سطح شیشه‌ای و حاشیهٔ ظریف.",
}: ComponentPreviewProps) {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 shadow-xl shadow-sky-400/5 backdrop-blur-md">
      <span className="inline-flex rounded-full bg-sky-400/10 px-2.5 py-1 text-[10px] font-medium text-sky-300">
        UI COMPONENT
      </span>
      <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
      <p className="mt-1.5 text-xs leading-6 text-slate-400">{description}</p>
    </div>
  );
}

function GlowButtonPreview({
  title = "مشاهدهٔ بیشتر",
}: ComponentPreviewProps) {
  return (
    <button
      type="button"
      className="rounded-xl bg-linear-to-r from-sky-400 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-indigo-500/25 transition-opacity hover:opacity-95"
    >
      {title}
    </button>
  );
}

function InfoAlertPreview({
  title = "عملیات موفق",
  description = "تغییرات با موفقیت ذخیره شدند.",
}: ComponentPreviewProps) {
  return (
    <div className="w-full max-w-sm rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-xs font-bold text-emerald-300">
          ✓
        </span>
        <div>
          <h3 className="text-sm font-semibold text-emerald-200">{title}</h3>
          <p className="mt-1 text-xs leading-5 text-emerald-100/70">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

function ProfileCardPreview({
  title = "نام کاربر",
  description = "طراح محصول و توسعه‌دهندهٔ رابط کاربری",
}: ComponentPreviewProps) {
  return (
    <div className="flex w-full max-w-sm items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-linear-to-br from-sky-400 to-indigo-500 text-sm font-bold text-slate-950">
        UI
      </div>
      <div className="min-w-0">
        <h3 className="truncate text-sm font-bold text-white">{title}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-400">
          {description}
        </p>
      </div>
    </div>
  );
}

function MetricCardPreview({
  title = "بازدیدهای این ماه",
  description = "افزایش ۱۲٪ نسبت به ماه گذشته",
}: ComponentPreviewProps) {
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <p className="text-xs text-slate-400">{title}</p>
      <p dir="ltr" className="mt-3 text-3xl font-bold tracking-tight text-white">
        1,284
      </p>
      <p className="mt-2 text-xs text-emerald-400">{description}</p>
    </div>
  );
}

function FeatureCardPreview({
  title = "شروع سریع",
  description = "ابزارهای موردنیاز برای شروع پروژه در یکجا.",
}: ComponentPreviewProps) {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-indigo-400/10 text-lg text-indigo-300">
        ✦
      </div>
      <h3 className="text-sm font-bold text-white">{title}</h3>
      <p className="mt-1.5 text-xs leading-6 text-slate-400">{description}</p>
      <span className="mt-4 inline-flex text-xs font-medium text-sky-400">
        بیشتر بدانید <span className="mr-1" aria-hidden="true">←</span>
      </span>
    </div>
  );
}

function FallbackPreview() {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs text-slate-400">
      برای این کلید، پیش‌نمایشی در Registry ثبت نشده است.
    </div>
  );
}

const COMPONENT_REGISTRY: Record<
  string,
  ComponentType<ComponentPreviewProps>
> = {
  "glass-card": GlassCardPreview,
  "glow-button": GlowButtonPreview,
  "info-alert": InfoAlertPreview,
  "profile-card": ProfileCardPreview,
  "metric-card": MetricCardPreview,
  "feature-card": FeatureCardPreview,
};

function sourceText(value: string) {
  return `{${JSON.stringify(value)}}`;
}

export function getComponentStarterCode(
  previewKey: string,
  title: string,
  description: string,
) {
  const titleValue = sourceText(title);
  const descriptionValue = sourceText(description);

  switch (previewKey) {
    case "glass-card":
      return `export function GlassCard() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-700/70 bg-slate-900/80 p-6 shadow-xl shadow-sky-400/5 backdrop-blur-md">
      <span className="inline-flex rounded-full bg-sky-400/10 px-2.5 py-1 text-[10px] font-medium text-sky-300">
        UI COMPONENT
      </span>
      <h3 className="mt-4 text-base font-bold text-white">${titleValue}</h3>
      <p className="mt-1.5 text-xs leading-6 text-slate-400">${descriptionValue}</p>
    </div>
  );
}`;
    case "glow-button":
      return `export function GlowButton() {
  return (
    <button
      type="button"
      className="rounded-xl bg-linear-to-r from-sky-400 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-indigo-500/25 transition-opacity hover:opacity-95"
    >
      ${titleValue}
    </button>
  );
}`;
    case "info-alert":
      return `export function InfoAlert() {
  return (
    <div className="w-full max-w-sm rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-xs font-bold text-emerald-300">
          ✓
        </span>
        <div>
          <h3 className="text-sm font-semibold text-emerald-200">${titleValue}</h3>
          <p className="mt-1 text-xs leading-5 text-emerald-100/70">${descriptionValue}</p>
        </div>
      </div>
    </div>
  );
}`;
    case "profile-card":
      return `export function ProfileCard() {
  return (
    <div className="flex w-full max-w-sm items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-linear-to-br from-sky-400 to-indigo-500 text-sm font-bold text-slate-950">
        UI
      </div>
      <div className="min-w-0">
        <h3 className="truncate text-sm font-bold text-white">${titleValue}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-400">${descriptionValue}</p>
      </div>
    </div>
  );
}`;
    case "metric-card":
      return `export function MetricCard() {
  return (
    <div className="w-full max-w-xs rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <p className="text-xs text-slate-400">${titleValue}</p>
      <p dir="ltr" className="mt-3 text-3xl font-bold tracking-tight text-white">
        1,284
      </p>
      <p className="mt-2 text-xs text-emerald-400">${descriptionValue}</p>
    </div>
  );
}`;
    case "feature-card":
      return `export function FeatureCard() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-indigo-400/10 text-lg text-indigo-300">
        ✦
      </div>
      <h3 className="text-sm font-bold text-white">${titleValue}</h3>
      <p className="mt-1.5 text-xs leading-6 text-slate-400">${descriptionValue}</p>
      <span className="mt-4 inline-flex text-xs font-medium text-sky-400">
        بیشتر بدانید <span className="mr-1" aria-hidden="true">←</span>
      </span>
    </div>
  );
}`;
    default:
      return "";
  }
}

export function SafeComponentPreview({
  previewKey,
  title,
  description,
}: ComponentPreviewProps & { previewKey: string }) {
  const TargetComponent = COMPONENT_REGISTRY[previewKey] ?? FallbackPreview;
  return <TargetComponent title={title} description={description} />;
}
