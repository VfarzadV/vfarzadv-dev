import { BookOpen, Layers, FolderGit2, Wrench } from "lucide-react";

interface PlatformStatisticsProps {
  articles: number;
  components: number;
  projects: number;
  tools: number;
}

export default function PlatformStatistics({
  articles,
  components,
  projects,
  tools,
}: PlatformStatisticsProps) {
  const statistics = [
    {
      title: "مقالات منتشرشده",
      value: articles,
      description: "یادداشت‌ها و آموزش‌های فنی",
      icon: BookOpen,
      color: "text-sky-400",
      background: "bg-sky-400/10",
    },
    {
      title: "کامپوننت‌های UI",
      value: components,
      description: "اجزای آماده رابط کاربری",
      icon: Layers,
      color: "text-indigo-400",
      background: "bg-indigo-400/10",
    },
    {
      title: "پروژه‌های منتشرشده",
      value: projects,
      description: "نمونه‌کارها و تجربه‌های عملی",
      icon: FolderGit2,
      color: "text-emerald-400",
      background: "bg-emerald-400/10",
    },
    {
      title: "ابزارهای توسعه",
      value: tools,
      description: "ابزارهای کاربردی برنامه‌نویسان",
      icon: Wrench,
      color: "text-amber-400",
      background: "bg-amber-400/10",
    },
  ];

  return (
    <section className="mb-16 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">آمار پلتفرم</h2>
        <p className="mt-1 text-xs text-slate-400">
          نگاهی به محتوای منتشرشده و امکانات VfarzadV Dev
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className="iso-surface group rounded-2xl border border-white/[0.06] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/20"
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className={`grid h-10 w-10 place-items-center rounded-xl ${item.background}`}
                >
                  <Icon className={`h-5 w-5 ${item.color}`} />
                </div>

                <span
                  dir="ltr"
                  className="font-mono text-2xl font-bold text-white tabular-nums"
                >
                  {item.value.toLocaleString("fa-IR")}
                </span>
              </div>

              <h3 className="mt-5 text-sm font-bold text-slate-200">
                {item.title}
              </h3>

              <p className="mt-1 text-[11px] leading-6 text-slate-500">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
