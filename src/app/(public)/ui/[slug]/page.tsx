import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import ComponentShowcase from "@/components/ui-registry/ComponentShowcase";
import JsonLd from "@/components/seo/JsonLd";
import FavoriteToggle from "@/components/favorites/FavoriteToggle";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createServerSupabaseClient();
  const { data: item } = await supabase
    .from("ui_components")
    .select("title, slug, description")
    .eq("slug", slug)
    .eq("status", "published")
    .single();
  if (!item) return {};
  return {
    title: item.title,
    description: item.description,
    alternates: { canonical: `/ui/${item.slug}` },
  };
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createServerSupabaseClient();

  const { data: item } = await supabase
    .from("ui_components")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!item) {
    notFound();
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: favorite } = user
    ? await supabase
        .from("favorites")
        .select("id")
        .eq("user_id", user.id)
        .eq("item_type", "component")
        .eq("item_slug", item.slug)
        .maybeSingle()
    : { data: null };

  const [categoryRes, compTagsRes, allTagsRes] = await Promise.all([
    item.category_id
      ? supabase
          .from("categories")
          .select("*")
          .eq("id", item.category_id)
          .single()
      : Promise.resolve({ data: null }),
    supabase
      .from("component_tags")
      .select("tag_id")
      .eq("component_id", item.id),
    supabase.from("tags").select("*"),
  ]);

  const tagIds = new Set((compTagsRes.data ?? []).map((r) => r.tag_id));
  const tags = (allTagsRes.data ?? []).filter((t) => tagIds.has(t.id));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          name: item.title,
          description: item.description,
          codeSampleType: "React and Tailwind CSS component",
          programmingLanguage: ["TypeScript", "React", "Tailwind CSS"],
          inLanguage: "fa-IR",
          isAccessibleForFree: true,
          author: { "@type": "Person", name: "Farzad Vatandoust" },
        }}
      />
      <Link
        href="/ui"
        className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-sky-400 transition-colors"
      >
        <ArrowRight className="w-4 h-4" />
        <span>بازگشت به کتابخانه کامپوننت‌ها</span>
      </Link>

      <header className="iso-hero relative grid min-h-72 overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#0d1322] px-6 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_38%]">
        <div className="relative z-10 flex flex-col justify-center space-y-3">
          {categoryRes.data && (
            <span className="iso-chip w-fit rounded-lg border border-sky-400/20 bg-sky-400/10 px-2.5 py-1 text-xs text-sky-300">
              {categoryRes.data.name}
            </span>
          )}
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
            {item.title}
          </h1>
          <p className="text-sm leading-8 text-slate-400 sm:text-base">
            {item.description}
          </p>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {tags.map((tag) => (
                <span
                  key={tag.id}
                  className="text-xs px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400"
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="relative mt-4 h-48 lg:mt-0 lg:h-full">
          <Image
            src="/3d-img/3d-img4.png"
            alt="ساختار ایزومتریک کامپوننت‌های رابط"
            fill
            sizes="(max-width: 1024px) 80vw, 38vw"
            className="iso-art object-contain"
          />
        </div>
        <FavoriteToggle
          key={`${item.slug}-${Boolean(favorite)}`}
          itemType="component"
          slug={item.slug}
          initialSaved={Boolean(favorite)}
        />
      </header>

      <ComponentShowcase
        previewKey={item.preview_key}
        title={item.title}
        description={item.description}
        code={item.code}
        version={item.version}
      />
    </div>
  );
}
