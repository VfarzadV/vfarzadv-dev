import { notFound } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { DeveloperTool, ToolVersion } from "@/types/tool";
import ToolForm from "@/components/admin/ToolForm";
import ToolCodeEditor from "@/components/admin/ToolCodeEditor";

export default async function EditToolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const { data: tool } = await supabase.from("tools").select("*").eq("id", id).maybeSingle();
  if (!tool) notFound();

  const { data: versions } = await supabase
    .from("tool_versions")
    .select("*")
    .eq("tool_id", id)
    .order("version", { ascending: false });

  const versionList = (versions ?? []) as ToolVersion[];

  return (
    <div className="space-y-6">
      <ToolForm initialData={tool as DeveloperTool} />
      <ToolCodeEditor
        embedded
        tool={tool as DeveloperTool}
        latestVersion={versionList[0] ?? null}
        versions={versionList}
      />
    </div>
  );
}
