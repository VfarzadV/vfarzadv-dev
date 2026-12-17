import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dev.vfarzadv.ir";
  const supabase = await createServerSupabaseClient();

  const { data: articles } = await supabase
    .from("articles")
    .select("title, slug, excerpt, published_at")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(20);

  const itemsXml = (articles ?? [])
    .map((article) => {
      const link = `${baseUrl}/journal/${article.slug}`;
      const pubDate = article.published_at
        ? new Date(article.published_at).toUTCString()
        : new Date().toUTCString();
      return `<item><title>${escapeXml(
        article.title,
      )}</title><link>${link}</link><guid>${link}</guid><pubDate>${pubDate}</pubDate><description>${escapeXml(
        article.excerpt,
      )}</description></item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>VfarzadV Dev Journal</title><link>${baseUrl}</link><description>مقالات فنی و یادداشت‌های برنامه‌نویسی فرزاد وطن‌دوست</description>${itemsXml}</channel></rss>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
