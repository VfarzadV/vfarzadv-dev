import type { Metadata } from "next";
import Link from "next/link";
import {
  Bookmark,
  BookOpen,
  Code2,
  FolderGit2,
  Wrench,
  ArrowLeft,
} from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { DEVELOPER_TOOLS } from "@/lib/tools-registry";

export const metadata: Metadata = {
  title: "علاقه‌مندی‌های من",
  description: "محتواهای ذخیره‌شده در حساب کاربری شما.",
  robots: {
    index: false,
    follow: false,
  },
};

type FavoriteType = "article" | "project" | "component" | "tool";

interface FavoriteItem {
  item_type: FavoriteType;
  item_slug: string;
  created_at: string;
}

interface FavoriteContent {
  type: FavoriteType;
  slug: string;
  title: string;
  description: string;
  href: string;
  createdAt: string;
}

const typeLabels: Record<FavoriteType, string> = {
  article: "مقاله",
  project: "پروژه",
  component: "کامپوننت",
  tool: "ابزار",
};

const typeIcons = {
  article: BookOpen,
  project: FolderGit2,
  component: Code2,
  tool: Wrench,
};

export default async function FavoritesPage() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        <div className="iso-surface rounded-3xl p-8 sm:p-12 text-center space-y-5">
          <Bookmark className="w-10 h-10 text-sky-400 mx-auto" />
          <h1 className="text-2xl font-bold text-white">علاقه‌مندی‌های شما</h1>
          <p className="text-sm text-slate-400 leading-7">
            برای مشاهده و مدیریت محتواهای ذخیره‌شده، ابتدا وارد حساب کاربری خود
            شوید.
          </p>
          <Link
            href="/login"
            className="iso-button inline-flex items-center gap-2 rounded-xl px-5 py-3 bg-sky-500/10 border border-sky-400/30 text-sky-300 text-sm"
          >
            ورود به حساب کاربری
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      </main>
    );
  }

  const { data: favorites, error } = await supabase
    .from("favorites")
    .select("item_type, item_slug, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        <p className="text-center text-sm text-red-400">
          دریافت علاقه‌مندی‌ها با خطا مواجه شد. لطفاً دوباره تلاش کنید.
        </p>
      </main>
    );
  }

  const rows = (favorites ?? []) as FavoriteItem[];

  const articleSlugs = rows
    .filter((item) => item.item_type === "article")
    .map((item) => item.item_slug);

  const projectSlugs = rows
    .filter((item) => item.item_type === "project")
    .map((item) => item.item_slug);

  const componentSlugs = rows
    .filter((item) => item.item_type === "component")
    .map((item) => item.item_slug);

  const [articlesRes, projectsRes, componentsRes] = await Promise.all([
    articleSlugs.length
      ? supabase
          .from("articles")
          .select("slug, title, excerpt")
          .eq("status", "published")
          .in("slug", articleSlugs)
      : Promise.resolve({ data: [] }),
    projectSlugs.length
      ? supabase
          .from("projects")
          .select("slug, title, description")
          .eq("status", "published")
          .in("slug", projectSlugs)
      : Promise.resolve({ data: [] }),
    componentSlugs.length
      ? supabase
          .from("ui_components")
          .select("slug, title, description")
          .eq("status", "published")
          .in("slug", componentSlugs)
      : Promise.resolve({ data: [] }),
  ]);

  const articles = new Map(
    (articlesRes.data ?? []).map((item) => [item.slug, item]),
  );

  const projects = new Map(
    (projectsRes.data ?? []).map((item) => [item.slug, item]),
  );

  const components = new Map(
    (componentsRes.data ?? []).map((item) => [item.slug, item]),
  );

  const tools = new Map(DEVELOPER_TOOLS.map((item) => [item.slug, item]));

  const contentItems = rows.flatMap<FavoriteContent>((favorite) => {
    const {
      item_type: type,
      item_slug: slug,
      created_at: createdAt,
    } = favorite;

    if (type === "article") {
      const item = articles.get(slug);
      return item
        ? [
            {
              type,
              slug,
              title: item.title,
              description: item.excerpt,
              href: `/journal/${slug}`,
              createdAt,
            },
          ]
        : [];
    }

    if (type === "project") {
      const item = projects.get(slug);
      return item
        ? [
            {
              type,
              slug,
              title: item.title,
              description: item.description,
              href: "/projects",
              createdAt,
            },
          ]
        : [];
    }

    if (type === "component") {
      const item = components.get(slug);
      return item
        ? [
            {
              type,
              slug,
              title: item.title,
              description: item.description,
              href: `/ui/${slug}`,
              createdAt,
            },
          ]
        : [];
    }

    const item = tools.get(slug);

    return item
      ? [
          {
            type,
            slug,
            title: item.title,
            description: item.description,
            href: `/tools/${slug}`,
            createdAt,
          },
        ]
      : [];
  });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <header className="iso-hero rounded-3xl border border-white/[0.07] bg-[#0d1322] p-7 sm:p-10 space-y-4">
        <div className="flex items-center gap-2 text-sky-400 text-xs font-medium">
          <Bookmark className="w-4 h-4" />
          <span>MY COLLECTION</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          علاقه‌مندی‌های من
        </h1>

        <p className="text-sm text-slate-400 leading-7 max-w-2xl">
          مقاله‌ها، ابزارها، کامپوننت‌ها و پروژه‌هایی که برای دسترسی سریع‌تر
          ذخیره کرده‌اید.
        </p>

        <p className="text-xs text-slate-500">
          {contentItems.length} مورد ذخیره‌شده
        </p>
      </header>

      {contentItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contentItems.map((item) => {
            const Icon = typeIcons[item.type];

            return (
              <article
                key={`${item.type}-${item.slug}`}
                className="iso-surface rounded-2xl p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs text-sky-300">
                    <Icon className="w-4 h-4" />
                    {typeLabels[item.type]}
                  </span>

                  <span className="text-[11px] text-slate-500">
                    {new Date(item.createdAt).toLocaleDateString("fa-IR")}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-base font-bold text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-400 leading-7 line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 text-xs text-sky-400 hover:text-sky-300 transition-colors"
                >
                  مشاهده محتوا
                  <ArrowLeft className="w-3.5 h-3.5" />
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="iso-surface rounded-3xl p-10 sm:p-14 text-center space-y-4">
          <Bookmark className="w-9 h-9 text-slate-600 mx-auto" />
          <h2 className="text-lg font-bold text-white">
            هنوز چیزی ذخیره نکرده‌اید
          </h2>
          <p className="text-sm text-slate-400">
            با استفاده از دکمه ذخیره، محتوای موردعلاقه خود را اینجا نگه دارید.
          </p>
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm text-sky-400 hover:text-sky-300"
          >
            مشاهده مقالات
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      )}
    </main>
  );
}
