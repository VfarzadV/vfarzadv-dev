import { notFound } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { DeveloperTool } from "@/types/tool";
import ToolForm from "@/components/admin/ToolForm";

export default async function EditToolPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from("tools").select("*").eq("id", id).single();
  if (!data) notFound();
  return <ToolForm initialData={data as DeveloperTool} />;
}
