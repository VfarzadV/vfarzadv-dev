import type { MetadataRoute } from "next";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dev.vfarzadv.ir";
  const supabase = await createServerSupabaseClient();

  const [articlesRes, componentsRes, roadmapsRes, toolsRes] = await Promise.all([
    supabase
      .from("articles")
      .select("slug, updated_at")
      .eq("status", "published"),
    supabase
      .from("ui_components")
      .select("slug, updated_at")
      .eq("status", "published"),
    supabase
      .from("roadmaps")
      .select("slug, updated_at")
      .eq("status", "published"),
    supabase
      .from("tools")
      .select("slug, updated_at")
      .eq("status", "published"),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/journal`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/roadmaps`, lastModified: new Date(), priority: 0.85 },
     { url: `${baseUrl}/tools`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/ui`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/projects`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/changelog`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), priority: 0.4 },
    { url: `${baseUrl}/cookies`, lastModified: new Date(), priority: 0.4 },
    { url: `${baseUrl}/refund`, lastModified: new Date(), priority: 0.4 },
  ];

  const toolRoutes: MetadataRoute.Sitemap = (toolsRes.data ?? []).map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: tool.updated_at ? new Date(tool.updated_at) : new Date(),
    priority: 0.8,
  }));

  const articleRoutes: MetadataRoute.Sitemap = (articlesRes.data ?? []).map(
    (a) => ({
      url: `${baseUrl}/journal/${a.slug}`,
      lastModified: a.updated_at ? new Date(a.updated_at) : new Date(),
      priority: 0.85,
    })
  );

  const componentRoutes: MetadataRoute.Sitemap = (componentsRes.data ?? []).map(
    (c) => ({
      url: `${baseUrl}/ui/${c.slug}`,
      lastModified: c.updated_at ? new Date(c.updated_at) : new Date(),
      priority: 0.75,
    })
  );

  const roadmapRoutes: MetadataRoute.Sitemap = (roadmapsRes.data ?? []).map((roadmap) => ({
    url: `${baseUrl}/roadmaps/${roadmap.slug}`,
    lastModified: roadmap.updated_at ? new Date(roadmap.updated_at) : new Date(),
    priority: 0.8,
  }));

  return [...staticRoutes, ...toolRoutes, ...articleRoutes, ...componentRoutes, ...roadmapRoutes];
}