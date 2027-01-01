import { notFound } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Roadmap } from "@/types/roadmap";
import RoadmapForm from "@/components/admin/RoadmapForm";

export default async function EditRoadmapPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from("roadmaps").select("*").eq("id", id).single();
  if (!data) notFound();
  return <RoadmapForm initialData={data as Roadmap} />;
}
