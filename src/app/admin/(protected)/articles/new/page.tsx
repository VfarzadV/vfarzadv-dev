import { createServerSupabaseClient } from "@/lib/supabase/server";
import ArticleForm from "@/components/admin/ArticleForm";

export default async function NewArticlePage() {
  const supabase = await createServerSupabaseClient();

  const [categoriesRes, tagsRes] = await Promise.all([
    supabase.from("categories").select("*").order("name"),
    supabase.from("tags").select("*").order("name"),
  ]);

  return (
    <ArticleForm
      categories={categoriesRes.data ?? []}
      tags={tagsRes.data ?? []}
    />
  );
}