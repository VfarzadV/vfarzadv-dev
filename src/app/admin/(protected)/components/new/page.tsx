import { createServerSupabaseClient } from "@/lib/supabase/server";
import ComponentForm from "@/components/admin/ComponentForm";

export default async function NewComponentPage() {
  const supabase = await createServerSupabaseClient();

  const [categoriesRes, tagsRes] = await Promise.all([
    supabase.from("categories").select("*").order("name"),
    supabase.from("tags").select("*").order("name"),
  ]);

  return (
    <ComponentForm
      categories={categoriesRes.data ?? []}
      tags={tagsRes.data ?? []}
    />
  );
}