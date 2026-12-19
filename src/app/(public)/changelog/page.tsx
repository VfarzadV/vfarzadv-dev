import { History, Sparkles, Wrench, Bug, FileText } from "lucide-react";
import type { Metadata } from "next";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import MotionCard from "@/components/motion/MotionCard";
import type { ChangeType } from "@/types/database";

const changeTypeMeta: Record<
  ChangeType,
  { label: string; className: string; icon: typeof Sparkles }
> = {
  feature: {
    label: "قابلیت جدید",
    className: "bg-sky-400/10 text-sky-300 border-sky-400/25",
    icon: Sparkles,
  },
  improvement: {
    label: "بهبود",
    className: "bg-indigo-400/10 text-indigo-300 border-indigo-400/25",
    icon: Wrench,
  },
  fix: {
    label: "رفع باگ",
    className: "bg-amber-400/10 text-amber-300 border-amber-400/25",
    icon: Bug,
  },
  content: {
    label: "محتوا",
    className: "bg-emerald-400/10 text-emerald-300 border-emerald-400/25",
    icon: FileText,
  },
};

export const metadata: Metadata = {
  title: "تاریخچه تغییرات VfarzadV Dev",
  description:
    "نسخه‌ها، قابلیت‌های جدید، بهبودها و رفع باگ‌های پلتفرم VfarzadV Dev.",
  alternates: { canonical: "/changelog" },
};

export default async function ChangelogPage() {
  const supabase = await createServerSupabaseClient();

  const { data: logs } = await supabase
    .from("changelogs")
    .select("*")
    .order("released_at", { ascending: false });

  const items = logs ?? [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-xs text-sky-400">
          <History className="w-4 h-4" />
          <span>Release Notes</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">
          تاریخچه تغییرات پلتفرم
        </h1>
        <p className="text-sm text-slate-400 leading-7">
          گزارش شفاف تمام نسخه‌ها، قابلیت‌های جدید، بهبودهای عملکردی و محتوای
          اضافه‌شده به VfarzadV Dev.
        </p>
      </div>

      {items.length > 0 ? (
        <div className="relative border-r border-slate-800 pr-6 space-y-8">
          {items.map((item) => {
            const meta =
              changeTypeMeta[item.change_type as ChangeType] ??
              changeTypeMeta.feature;
            const Icon = meta.icon;
            const dateStr = new Date(item.released_at).toLocaleDateString(
              "fa-IR",
              {
                year: "numeric",
                month: "long",
                day: "numeric",
              },
            );

            return (
              <MotionCard key={item.id} className="relative">
                <span className="w-3 h-3 rounded-full bg-sky-400 ring-4 ring-slate-950 absolute -right-[30px] top-6" />

                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        dir="ltr"
                        className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-white"
                      >
                        {item.version}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full border ${meta.className}`}
                      >
                        <Icon className="w-3 h-3" />
                        <span>{meta.label}</span>
                      </span>
                    </div>

                    <time className="text-xs text-slate-500">{dateStr}</time>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-white">
                    {item.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-400 leading-7 whitespace-pre-line">
                    {item.description}
                  </p>
                </div>
              </MotionCard>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-12 text-center text-sm text-slate-400">
          هنوز موردی در Changelog منتشر نشده است.
        </div>
      )}
    </div>
  );
}
