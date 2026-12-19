import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getToolBySlug } from "@/lib/tools-registry";
import ToolWorkspace from "@/components/tools/ToolWorkspace";
import JsonLd from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.description,
    alternates: { canonical: `/tools/${tool.slug}` },
  };
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 space-y-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: tool.title,
          description: tool.description,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          inLanguage: "fa-IR",
          isAccessibleForFree: true,
          url: `/tools/${tool.slug}`,
          author: { "@type": "Person", name: "Farzad Vatandoust" },
        }}
      />
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-sky-400 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به لیست ابزارها</span>
        </Link>

        <span
          dir="ltr"
          className="text-xs font-mono px-3 py-1 rounded-full bg-sky-400/10 text-sky-300 border border-sky-400/20"
        >
          {tool.badge}
        </span>
      </div>

      <div className="space-y-2">
        <h1
          dir="ltr"
          className="text-2xl sm:text-3xl font-extrabold text-white"
        >
          {tool.title}
        </h1>
        <p className="text-sm text-slate-400 leading-7">{tool.description}</p>
      </div>

      <ToolWorkspace slug={tool.slug} />
    </div>
  );
}
