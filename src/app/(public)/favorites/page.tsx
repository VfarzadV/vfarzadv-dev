import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Bookmark } from "lucide-react";
import FavoriteCollection from "@/components/favorites/FavoriteCollection";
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
  description: string | null;
  href: string;
  createdAt: string;
}

export default async function FavoritesPage() {
  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <div className="iso-surface space-y-5 rounded-3xl p-8 text-center sm:p-12">
          <Bookmark className="mx-auto h-10 w-10 text-sky-400" />

          <h1 className="text-2xl font-bold text-white">علاقه‌مندی‌های شما</h1>

          <p className="text-sm leading-7 text-slate-400">
            برای مشاهده و مدیریت محتواهای ذخیره‌شده، ابتدا وارد حساب کاربری خود
            شوید.
          </p>

          <Link
            href="/login"
            className="iso-button inline-flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 px-5 py-3 text-sm text-sky-300"
          >
            ورود به حساب کاربری
            <ArrowLeft className="h-4 w-4" />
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
      <main className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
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
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <header className="iso-hero space-y-4 rounded-3xl border border-white/[0.07] bg-[#0d1322] p-7 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
          <Bookmark className="h-4 w-4" />
          <span>MY COLLECTION</span>
        </div>

        <h1 className="text-2xl font-extrabold text-white sm:text-4xl">
          علاقه‌مندی‌های من
        </h1>

        <p className="max-w-2xl text-sm leading-7 text-slate-400">
          مقاله‌ها، ابزارها، کامپوننت‌ها و پروژه‌هایی که برای دسترسی سریع‌تر
          ذخیره کرده‌اید.
        </p>

        <p className="text-xs text-slate-500">
          {contentItems.length} مورد ذخیره‌شده
        </p>
      </header>

      <FavoriteCollection items={contentItems} />
    </main>
  );
}
