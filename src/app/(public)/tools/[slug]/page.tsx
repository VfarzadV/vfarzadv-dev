import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getToolBySlug } from "@/lib/tools-registry";
import ToolWorkspace from "@/components/tools/ToolWorkspace";
import DatabaseToolRuntime from "@/components/tools/DatabaseToolRuntime";
import JsonLd from "@/components/seo/JsonLd";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import FavoriteToggle from "@/components/favorites/FavoriteToggle";
import type { DeveloperTool, ToolVersion } from "@/types/tool";

async function loadTool(slug: string): Promise<DeveloperTool | null> {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.from("tools").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  if (data && !error) return data as DeveloperTool;
  const legacy = getToolBySlug(slug);
  if (!legacy) return null;
  return { ...legacy, id: legacy.slug, tool_key: legacy.slug, status: "published", sort_order: 0, created_at: "", updated_at: "" };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = await loadTool(slug);
  if (!tool) return {};
  return { title: tool.title, description: tool.description, alternates: { canonical: `/tools/${tool.slug}` } };
}

export default async function ToolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = await loadTool(slug);
  if (!tool || (tool.tool_key !== "developer-utilities" && tool.tool_key !== "database-tool" && !getToolBySlug(tool.tool_key))) notFound();

  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: favorite } = user
    ? await supabase.from("favorites").select("id").eq("user_id", user.id).eq("item_type", "tool").eq("item_slug", tool.slug).maybeSingle()
    : { data: null };

  const isDatabaseTool = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(tool.id);
  const { data: publishedVersion } = isDatabaseTool
    ? await supabase.from("tool_versions").select("*").eq("tool_id", tool.id).eq("status", "published").order("version", { ascending: false }).limit(1).maybeSingle()
    : { data: null };

  const version = publishedVersion as ToolVersion | null;

  return (
    <div className="mx-auto max-w-360 px-4 py-10 sm:px-6 space-y-8">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: tool.title, description: tool.description, applicationCategory: "DeveloperApplication", operatingSystem: "Any", inLanguage: "fa-IR", isAccessibleForFree: true, url: `/tools/${tool.slug}`, author: { "@type": "Person", name: "Farzad Vatandoust" } }} />
      <div className="iso-hero relative mb-2 grid min-h-72 overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#0d1322] px-6 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_38%]">
        <div className="relative z-10 flex flex-col justify-center space-y-4">
          <Link href="/tools" className="inline-flex w-fit items-center gap-2 text-xs text-slate-400 transition-colors hover:text-sky-400"><ArrowRight className="w-4 h-4" /><span>بازگشت به لیست ابزارها</span></Link>
          <span dir="ltr" className="iso-chip w-fit rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300">{tool.badge}</span>
          <h1 dir="ltr" className="text-2xl font-extrabold text-white sm:text-3xl">{tool.title}</h1>
          <p className="text-sm leading-7 text-slate-400">{tool.description}</p>
        </div>
        <div className="relative mt-4 h-48 lg:mt-0 lg:h-full"><Image src="/3d-img/3d-img6.png" alt="فضای ایزومتریک ابزارهای نرم‌افزاری" fill sizes="(max-width: 1024px) 80vw, 38vw" className="iso-art object-contain" /></div>
      </div>
      {version ? (
        <DatabaseToolRuntime title={tool.title} htmlCode={version.html_code} cssCode={version.css_code} jsCode={version.js_code} />
      ) : tool.tool_key === "database-tool" ? (
        <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-6 text-sm text-amber-200">این ابزار هنوز نسخه منتشرشده‌ای ندارد.</div>
      ) : (
        <ToolWorkspace slug={tool.tool_key} toolSlug={tool.slug} />
      )}
      <FavoriteToggle key={`${tool.slug}-${Boolean(favorite)}`} itemType="tool" slug={tool.slug} initialSaved={Boolean(favorite && user)} />
    </div>
  );
}
