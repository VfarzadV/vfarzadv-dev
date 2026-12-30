import Link from "next/link";
import type { Metadata } from "next";
import { Layers, ArrowLeft, Folder } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { SafeComponentPreview } from "@/components/ui-registry/registry";
import MotionCard from "@/components/motion/MotionCard";
import PageHero from "@/components/layout/PageHero";
import FavoriteToggle from "@/components/favorites/FavoriteToggle";

export const metadata: Metadata = {
  title: "کتابخانه کامپوننت‌های React و Tailwind",
  description:
    "کامپوننت‌های قابل کپی React و TypeScript با پیش‌نمایش زنده و کد آماده Tailwind CSS.",
  alternates: { canonical: "/ui" },
};

export default async function UiLibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolved = await searchParams;
  const activeCategory = resolved.category || "";

  const supabase = await createServerSupabaseClient();

  const [categoriesRes, componentsRes] = await Promise.all([
    supabase.from("categories").select("*").order("name"),
    supabase
      .from("ui_components")
      .select("id, title, slug, description, preview_key, version, category_id")
      .eq("status", "published")
      .order("created_at", { ascending: false }),
  ]);

  const categories = categoriesRes.data ?? [];
  const allComponents = componentsRes.data ?? [];
  const categoryMap = new Map(categories.map((c) => [c.id, c]));

  const filtered = allComponents.filter((item) => {
    if (!activeCategory) return true;
    const cat = item.category_id ? categoryMap.get(item.category_id) : null;
    return cat?.slug === activeCategory;
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: favorites } = user
    ? await supabase
        .from("favorites")
        .select("item_slug")
        .eq("user_id", user.id)
        .eq("item_type", "component")
        .in(
          "item_slug",
          allComponents.map((item) => item.slug),
        )
    : { data: [] };

  const favoriteSlugs = new Set(
    (favorites ?? []).map((favorite) => favorite.item_slug),
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <PageHero
        eyebrow="Component Registry"
        title="کتابخانه کامپوننت‌های UI"
        description="کامپوننت‌های آماده و قابل کپی ساخته شده با React، TypeScript و Tailwind CSS همراه با پیش‌نمایش زنده."
        image="/3d-img/3d-img4.png"
        imageAlt="ساختار ایزومتریک رابط‌ها و کامپوننت‌ها"
      />

      <div className="iso-surface rounded-2xl p-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 ml-2">
          <Folder className="w-3.5 h-3.5 text-sky-400" />
          <span>دسته‌بندی:</span>
        </span>
        <Link
          href="/ui"
          className={`px-3 py-1.5 rounded-xl text-xs border transition-colors ${
            !activeCategory
              ? "bg-sky-400/15 border-sky-400 text-sky-300"
              : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
          }`}
        >
          همه
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/ui?category=${cat.slug}`}
            className={`px-3 py-1.5 rounded-xl text-xs border transition-colors ${
              activeCategory === cat.slug
                ? "bg-sky-400/15 border-sky-400 text-sky-300"
                : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const cat = item.category_id
              ? categoryMap.get(item.category_id)
              : null;

            return (
              <MotionCard
                key={item.id}
                className="iso-surface flex flex-col justify-between overflow-hidden rounded-2xl"
              >
                <div>
                  <div className="h-44 bg-slate-950 border-b border-slate-800 p-4 flex items-center justify-center overflow-hidden">
                    <div className="scale-90 pointer-events-none">
                      <SafeComponentPreview
                        previewKey={item.preview_key}
                        title={item.title}
                        description={item.description}
                      />
                    </div>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>{cat ? cat.name : "UI Component"}</span>
                      <span dir="ltr" className="font-mono text-sky-400">
                        v{item.version}
                      </span>
                    </div>
                    <h2 className="text-base font-bold text-white">
                      {item.title}
                    </h2>
                    <p className="text-xs text-slate-400 leading-6 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <Link
                    href={`/ui/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:underline"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>مشاهده و کپی کد</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Link>

                  <FavoriteToggle
                    key={`${item.slug}-${favoriteSlugs.has(item.slug)}`}
                    itemType="component"
                    slug={item.slug}
                    initialSaved={favoriteSlugs.has(item.slug)}
                    compact
                  />
                </div>
              </MotionCard>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-12 text-center text-sm text-slate-400">
          کامپوننتی در این دسته‌بندی یافت نشد.
        </div>
      )}
    </div>
  );
}
