import { notFound } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import ComponentForm from "@/components/admin/ComponentForm";

export default async function EditComponentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();

  const [compRes, categoriesRes, tagsRes, compTagsRes] = await Promise.all([
    supabase.from("ui_components").select("*").eq("id", id).single(),
    supabase.from("categories").select("*").order("name"),
    supabase.from("tags").select("*").order("name"),
    supabase
      .from("component_tags")
      .select("tag_id")
      .eq("component_id", id),
  ]);

  if (!compRes.data) {
    notFound();
  }

  const assignedTagIds = new Set(
    (compTagsRes.data ?? []).map((item) => item.tag_id)
  );
  const selectedTags = (tagsRes.data ?? []).filter((tag) =>
    assignedTagIds.has(tag.id)
  );

  return (
    <ComponentForm
      categories={categoriesRes.data ?? []}
      tags={tagsRes.data ?? []}
      initialData={{
        ...compRes.data,
        tags: selectedTags,
      }}
    />
  );
}