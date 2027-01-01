import { notFound } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import ToolCodeEditor from "@/components/admin/ToolCodeEditor";
import type { DeveloperTool, ToolVersion } from "@/types/tool";

export default async function ToolCodePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const { data: tool } = await supabase.from("tools").select("*").eq("id", id).maybeSingle();
  if (!tool) notFound();

  const { data: versions } = await supabase
    .from("tool_versions")
    .select("*")
    .eq("tool_id", id)
    .order("version", { ascending: false })
    .limit(1);

  return <ToolCodeEditor tool={tool as DeveloperTool} latestVersion={(versions?.[0] as ToolVersion | undefined) ?? null} />;
}
